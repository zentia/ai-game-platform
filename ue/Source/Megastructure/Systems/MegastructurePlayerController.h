#pragma once
#include "CoreMinimal.h"
#include "GameFramework/PlayerController.h"
#include "MegastructurePlayerController.generated.h"

class UInputMappingContext;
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

	/** 右摇杆满偏时的视角角速度（度/秒）。 */
	UPROPERTY(EditAnywhere, Category="Input") float LookSpeed = 180.f;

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
