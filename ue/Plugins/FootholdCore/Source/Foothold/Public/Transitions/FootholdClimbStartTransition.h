// Copyright (c) 2026 GregOrigin. MIT License: see LICENSE in the plugin root.

#pragma once

#include "CoreMinimal.h"
#include "Transitions/FootholdTransitionBase.h"
#include "FootholdClimbStartTransition.generated.h"

/** Enters Climbing when the pawn faces a wall accepted by the climbing policy. */
UCLASS(Blueprintable, BlueprintType)
class FOOTHOLD_API UFootholdClimbStartTransition : public UFootholdTransitionBase
{
	GENERATED_BODY()

public:
	UFootholdClimbStartTransition();

	virtual FTransitionEvalResult Evaluate_Implementation(const FSimulationTickParams& Params) const override;

	/** How far ahead of the capsule to look for the wall. */
	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Foothold|Climb", meta = (ClampMin = "0", ForceUnits = "cm"))
	float Reach = 35.f;

	/** Move input must point at the wall at least this much (dot product), unless the climb toggle was pressed. */
	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Foothold|Climb", meta = (ClampMin = "0", ClampMax = "1"))
	float MinTowardWall = 0.5f;
};
