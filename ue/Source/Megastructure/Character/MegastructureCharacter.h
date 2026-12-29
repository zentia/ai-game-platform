#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "MegastructureCharacter.generated.h"

class USpringArmComponent;
class UCameraComponent;
class UInputAction;
struct FInputActionValue;

/**
 * 按 UE6 Templates/TP_ThirdPerson 的第三人称模板接入：
 * SpringArm + FollowCamera、EnhancedInput 的 Move/Look/Jump/MouseLook 绑定，
 * 速度沿用巨构原型（10 / 14 m/s）。
 */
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
	UFUNCTION(BlueprintCallable) void DoMove(float Right, float Forward);
	UFUNCTION(BlueprintCallable) void DoLook(float Yaw, float Pitch);

	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Movement") float RunSpeed = 1000.f;   // 10 m/s
	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Movement") float SprintSpeed = 1400.f; // 14 m/s
	UPROPERTY(BlueprintReadOnly) float CurrentSpeed = 0.f;
	UPROPERTY(BlueprintReadOnly) bool bGrounded = true;
	UPROPERTY(BlueprintReadOnly) bool bSprinting = false;

	UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Components") TObjectPtr<USpringArmComponent> CameraBoom;
	UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Components") TObjectPtr<UCameraComponent> FollowCamera;

protected:
	UPROPERTY(EditAnywhere, Category="Input") TObjectPtr<UInputAction> JumpAction;
	UPROPERTY(EditAnywhere, Category="Input") TObjectPtr<UInputAction> MoveAction;
	UPROPERTY(EditAnywhere, Category="Input") TObjectPtr<UInputAction> LookAction;
	UPROPERTY(EditAnywhere, Category="Input") TObjectPtr<UInputAction> MouseLookAction;

	void Move(const FInputActionValue& Value);
	void Look(const FInputActionValue& Value);
};
