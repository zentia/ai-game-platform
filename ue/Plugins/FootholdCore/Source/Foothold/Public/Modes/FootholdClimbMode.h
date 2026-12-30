// Copyright (c) 2026 GregOrigin. MIT License: see LICENSE in the plugin root.

#pragma once

#include "CoreMinimal.h"
#include "Modes/FootholdModeBase.h"
#include "FootholdClimbMode.generated.h"

/**
 * Free climbing on a steep wall accepted by UFootholdSharedSettings::ClimbPolicy.
 * The capsule is held WallGap off the wall, facing it; move input along the wall
 * climbs sideways and pushing toward the wall climbs up. At the top it mantles off,
 * a drop/jump/crouch lets go, and a lost wall falls back to the air mode.
 */
UCLASS(Blueprintable, BlueprintType)
class FOOTHOLD_API UFootholdClimbMode : public UFootholdModeBase
{
	GENERATED_BODY()

public:
	UFootholdClimbMode();

	virtual EFootholdKind GetFootholdKind() const override { return EFootholdKind::Climb; }

	virtual void GenerateMove_Implementation(const FMoverSimContext& SimContext, const FMoverTickStartData& StartState,
		const FMoverTimeStep& TimeStep, FProposedMove& OutProposedMove) const override;
	virtual void SimulationTick_Implementation(const FSimulationTickParams& Params, FMoverTickEndData& OutputState) override;

	/** Climb speed at full input. */
	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Foothold|Climb", meta = (ClampMin = "0", ForceUnits = "cm/s"))
	float ClimbSpeed = 120.f;

	/** How far ahead of the capsule to look for the wall each tick. */
	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Foothold|Climb", meta = (ClampMin = "0", ForceUnits = "cm"))
	float WallReach = 60.f;

	/** Speed away from the wall when letting go. */
	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Foothold|Climb", meta = (ClampMin = "0", ForceUnits = "cm/s"))
	float DropPushSpeed = 150.f;

	/** After letting go, climb starts wait this long. */
	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Foothold|Climb", meta = (ClampMin = "0", ForceUnits = "s"))
	float RegrabDelay = 0.4f;

protected:
	void Leave(const FSimulationTickParams& Params, FMoverTickEndData& OutputState, const FVector& Velocity) const;
	bool TryMantleOffTop(const FSimulationTickParams& Params, const FFootholdSyncState& State, FMoverTickEndData& OutputState) const;
};
