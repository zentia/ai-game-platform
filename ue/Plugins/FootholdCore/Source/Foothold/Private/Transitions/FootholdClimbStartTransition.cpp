// Copyright (c) 2026 GregOrigin. MIT License: see LICENSE in the plugin root.

#include "Transitions/FootholdClimbStartTransition.h"
#include "FootholdBlackboard.h"
#include "FootholdInputReader.h"
#include "FootholdTypes.h"
#include "MoverSimulationTypes.h"

#include UE_INLINE_GENERATED_CPP_BY_NAME(FootholdClimbStartTransition)

UFootholdClimbStartTransition::UFootholdClimbStartTransition()
{
	TargetMode = FootholdModeNames::Climbing;
	AllowedFromModes.Add(DefaultModeNames::Walking);
	AllowedFromModes.Add(DefaultModeNames::Falling);
	AllowedFromModes.Add(FootholdModeNames::LedgeHang);
}

FTransitionEvalResult UFootholdClimbStartTransition::Evaluate_Implementation(const FSimulationTickParams& Params) const
{
	if (!CanFire(Params) || FFootholdBlackboardUtils::IsCoolingDown(Params.SimBlackboard,
		FootholdBlackboard::ClimbCooldownUntilMs, Params.TimeStep))
	{
		return FTransitionEvalResult::NoTransition;
	}

	const FVector Intent = GetPlanarIntent(Params, /*bUseFacingWithoutInput*/ true);
	if (Intent.IsNearlyZero())
	{
		return FTransitionEvalResult::NoTransition;
	}

	const FFootholdWallHit Wall = UFootholdTraceLibrary::FindWall(MakeContext(Params), Intent, Reach);
	if (!Wall.bHit || !Wall.bClimbable)
	{
		return FTransitionEvalResult::NoTransition;
	}

	const FFootholdInputs* Inputs = FFootholdInputReader::GetFootholdInputs(Params.StartState);
	const bool bRequested = Inputs && Inputs->bClimbTogglePressed;
	if (!bRequested && FVector::DotProduct(Intent.GetSafeNormal(), -Wall.FlatNormal) < MinTowardWall)
	{
		return FTransitionEvalResult::NoTransition;
	}
	return FTransitionEvalResult(TargetMode);
}
