// Copyright (c) 2026 GregOrigin. MIT License: see LICENSE in the plugin root.

#include "Modes/FootholdClimbMode.h"
#include "FootholdBlackboard.h"
#include "FootholdInputReader.h"
#include "FootholdSharedSettings.h"
#include "Components/PrimitiveComponent.h"
#include "MoverComponent.h"
#include "MoverDataModelTypes.h"
#include "FootholdTypes.h"
#include "MoveLibrary/MovementUtils.h"
#include "MoverSimulationTypes.h"

#include UE_INLINE_GENERATED_CPP_BY_NAME(FootholdClimbMode)

UFootholdClimbMode::UFootholdClimbMode()
{
	GameplayTags.AddTag(Foothold_Climbing);
}

void UFootholdClimbMode::GenerateMove_Implementation(const FMoverSimContext& SimContext,
	const FMoverTickStartData& StartState, const FMoverTimeStep& TimeStep, FProposedMove& OutProposedMove) const
{
	OutProposedMove = FProposedMove();
}

void UFootholdClimbMode::Leave(const FSimulationTickParams& Params, FMoverTickEndData& OutputState, const FVector& Velocity) const
{
	UMoverComponent* Mover = GetMoverComponent();
	FFootholdBlackboardUtils::SetCooldown(Mover ? Mover->GetSimBlackboard_Mutable() : nullptr,
		FootholdBlackboard::ClimbCooldownUntilMs, Params.TimeStep, RegrabDelay);
	ExitToAir(Params, OutputState, Velocity);
}

bool UFootholdClimbMode::TryMantleOffTop(const FSimulationTickParams& Params, const FFootholdSyncState& State,
	FMoverTickEndData& OutputState) const
{
	UMoverComponent* Mover = GetMoverComponent();
	if (!Mover || !Mover->FindMovementModeByName(FootholdModeNames::Mantle) || !FootholdSettings
		|| State.TimeInMode < 0.3f)
	{
		return false;
	}

	const FFootholdQueryContext Ctx = MakeContext(Params);
	const float HandReach = FootholdSettings->HandReachAboveCenter;
	const FFootholdLedge Ledge = UFootholdTraceLibrary::FindLedge(Ctx, -State.SurfaceNormal,
		HandReach - 30.f, HandReach + 90.f, WallReach);
	// Only the real top of the wall: an edge below hand height is a ledge we are still climbing past.
	if (!Ledge.bValid || !Ledge.bCanStand || Ledge.EdgePoint.Z < Ctx.Location.Z + HandReach)
	{
		return false;
	}

	FFootholdBlackboardUtils::SetPendingLedge(Mover->GetSimBlackboard_Mutable(), Params.TimeStep,
		FootholdModeNames::Mantle, Ledge);
	USceneComponent* Updated = UMovementUtils::GetMovingComponentSet(Params.SimContext).UpdatedComponent.Get();
	CommitHold(Params, OutputState, FVector::ZeroVector, Updated ? Updated->GetComponentQuat() : FQuat::Identity);
	FFootholdSyncState& Out = WriteFoothold(OutputState, &State);
	Out.Timer = 0.f;
	ExitTo(OutputState, FootholdModeNames::Mantle, Params.TimeStep.StepMs);
	return true;
}

void UFootholdClimbMode::SimulationTick_Implementation(const FSimulationTickParams& Params, FMoverTickEndData& OutputState)
{
	USceneComponent* Updated = UMovementUtils::GetMovingComponentSet(Params.SimContext).UpdatedComponent.Get();
	if (!Updated || !FootholdSettings)
	{
		return;
	}

	const float DeltaSeconds = GetDeltaSeconds(Params);
	const FVector Up = GetUp();
	const FFootholdQueryContext Ctx = MakeContext(Params);
	const FFootholdSyncState* StartFoothold = GetStartFoothold(Params.StartState);
	FFootholdSyncState State;

	if (IsContinuing(StartFoothold))
	{
		State = *StartFoothold;
	}
	else
	{
		// Ctx.Forward is the pawn's facing (toward the wall it walked into);
		// -Ctx.Forward would probe behind and drop the hold on the very first tick.
		const FVector Search = StartFoothold && !StartFoothold->SurfaceNormal.IsNearlyZero()
			? -StartFoothold->SurfaceNormal : Ctx.Forward;
		const FFootholdWallHit Entry = UFootholdTraceLibrary::FindWall(Ctx, Search, WallReach);
		if (!Entry.bHit || !Entry.bClimbable)
		{
			Leave(Params, OutputState, FVector::ZeroVector);
			return;
		}
		State.Kind = EFootholdKind::Climb;
		State.SurfaceNormal = Entry.FlatNormal;
		State.AnchorLocation = Entry.Location;
		State.TravelDirection = FVector::VectorPlaneProject(FVector::CrossProduct(Up, Entry.FlatNormal), Up).GetSafeNormal();
		State.AnchorComponent = Entry.Component;
		if (Entry.Component.IsValid())
		{
			State.AnchorComponentLocation = Entry.Component->GetComponentLocation();
		}
	}

	// The wall moved or disappeared: the hold breaks.
	const FFootholdWallHit Wall = UFootholdTraceLibrary::FindWall(Ctx, -State.SurfaceNormal, WallReach);
	if (!Wall.bHit || !Wall.bClimbable)
	{
		Leave(Params, OutputState, FVector::ZeroVector);
		return;
	}

	const FVector Input = FVector::VectorPlaneProject(FFootholdInputReader::GetMoveInput(Params.StartState), Up);
	if (WantsDrop(Params.StartState, State.SurfaceNormal) || IsCrouchHeld(Params.StartState))
	{
		Leave(Params, OutputState, State.SurfaceNormal * DropPushSpeed);
		return;
	}

	if (TryMantleOffTop(Params, State, OutputState))
	{
		return;
	}

	// Sideways along the wall, and pushing toward the wall climbs upward.
	const FVector Along = FVector::VectorPlaneProject(Input, State.SurfaceNormal);
	const float Toward = FMath::Max(0.f, FVector::DotProduct(Input, -State.SurfaceNormal));
	FVector Delta = (Along + Up * Toward).GetClampedToMaxSize(1.f) * ClimbSpeed * DeltaSeconds;

	// Keep the capsule WallGap off the wall while moving.
	const FVector Target = Wall.Location + Wall.FlatNormal * (Ctx.CapsuleRadius + FootholdSettings->WallGap);
	Delta += FVector::VectorPlaneProject(Target - Updated->GetComponentLocation(), Up);

	CommitMove(Params, OutputState, Delta, MakeFacing(-Wall.FlatNormal));

	FFootholdSyncState& Out = WriteFoothold(OutputState, &State);
	Out.Kind = EFootholdKind::Climb;
	Out.SurfaceNormal = Wall.FlatNormal;
	Out.AnchorLocation = Wall.Location;
	Out.TravelDirection = State.TravelDirection;
	Out.TimeInMode = State.TimeInMode + DeltaSeconds;
	Out.AnchorComponent = Wall.Component;
	if (Wall.Component.IsValid())
	{
		Out.AnchorComponentLocation = Wall.Component->GetComponentLocation();
	}
}
