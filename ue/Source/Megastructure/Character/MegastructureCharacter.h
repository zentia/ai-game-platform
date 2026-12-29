#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "MegastructureCharacter.generated.h"

/** 对应模板 Player.gd + Running.gd：CharacterMovementComponent 负责物理/碰撞/贴地。 */
UCLASS()
class MEGASTRUCTURE_API AMegastructureCharacter : public ACharacter
{
	GENERATED_BODY()
public:
	AMegastructureCharacter();
	virtual void Tick(float DeltaSeconds) override;
	virtual void SetupPlayerInputComponent(UInputComponent* PlayerInputComponent) override;

	UFUNCTION(BlueprintCallable) void ApplyMoveInput(FVector2D Axis);
	UFUNCTION(BlueprintCallable) void RequestJump();

	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Movement") float RunSpeed = 1000.f;   // 10 m/s
	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Movement") float SprintSpeed = 1400.f; // 14 m/s
	UPROPERTY(BlueprintReadOnly) float CurrentSpeed = 0.f;
	UPROPERTY(BlueprintReadOnly) bool bGrounded = true;
	UPROPERTY(BlueprintReadOnly) bool bSprinting = false;
};
