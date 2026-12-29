#pragma once
#include "CoreMinimal.h"
#include "Animation/AnimInstance.h"
#include "MegastructureAnimInstance.generated.h"

/** 对应 AnimationTree / Mecanim Animator：由 AnimBP 状态机消费这些参数。 */
UCLASS()
class MEGASTRUCTURE_API UMegastructureAnimInstance : public UAnimInstance
{
	GENERATED_BODY()
public:
	virtual void NativeUpdateAnimation(float DeltaSeconds) override;
	UPROPERTY(BlueprintReadOnly, Category="Anim") float Speed = 0.f;
	UPROPERTY(BlueprintReadOnly, Category="Anim") bool bGrounded = true;
	UPROPERTY(BlueprintReadOnly, Category="Anim") bool bSwimming = false;
	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Anim") float RunNominal = 1000.f;
};
