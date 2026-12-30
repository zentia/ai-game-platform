#pragma once
#include "CoreMinimal.h"
#include "GameFramework/PlayerController.h"
#include "MegastructurePlayerController.generated.h"

class UInputMappingContext;
class UInputAction;
struct FInputActionValue;
class UUserWidget;

/**
 * 按 UE6 TP_ThirdPerson 模板接入 IMC 与触屏控件外观；
 * 输入本身用 C++ 直接轮询触摸状态驱动 Character 的 DoMove/DoLook，
 * 不依赖模板 UI_TouchSimple 的 BPI_TouchInterface 蓝图接口转发。
 */
UCLASS()
class MEGASTRUCTURE_API AMegastructurePlayerController : public APlayerController
{
	GENERATED_BODY()
public:
	AMegastructurePlayerController();
	virtual void BeginPlay() override;
	virtual void SetupInputComponent() override;
	virtual void PlayerTick(float DeltaTime) override;

	UPROPERTY(EditAnywhere, Category="Input") TArray<TObjectPtr<UInputMappingContext>> DefaultMappingContexts;
	UPROPERTY(EditAnywhere, Category="Input") TSubclassOf<UUserWidget> MobileControlsWidgetClass;
	UPROPERTY() TObjectPtr<UUserWidget> MobileControlsWidget;

	/** 摇杆满偏对应的屏幕像素半径。 */
	UPROPERTY(EditAnywhere, Category="Input") float StickRadius = 160.f;

protected:
	void OnAlsLook(const FInputActionValue& Value);

	/** 模板 IA_Move（Axis2D），注入给 FootholdCharacter 自带的 MoveAction 绑定。 */
	UPROPERTY(EditAnywhere, Category="Input") TObjectPtr<UInputAction> MoveInputAction;

	/** ALS 的 IA_Als_Look（Axis2D + InputModifierScaleByDeltaTime）。 */
	UPROPERTY(EditAnywhere, Category="Input") TObjectPtr<UInputAction> AlsLookAction;
	/** 视角灵敏度（度/秒；注入值已含 DeltaTime）。编辑器里可调。 */
	UPROPERTY(EditAnywhere, Category="Input") float LookSpeed = 180.f;
	/** 右半区一帧的滑动像素除以该值再注入 IA_Als_Look（参考模板 Mouse2D 相对增量语义）。 */
	UPROPERTY(EditAnywhere, Category="Input") float LookPixelsPerUnit = 8.f;

private:
	struct FStick
	{
		bool bActive = false;
		int32 TouchIndex = -1;
		FVector2D Origin = FVector2D::ZeroVector;
	};
	FStick MoveStick;
	FStick LookStick;
	float DebugLogAccum = 0.f;
	bool bJumpTouchActive = false;
};
