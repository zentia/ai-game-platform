#include "MegastructurePlayerController.h"
#include "Blueprint/UserWidget.h"
#include "GameFramework/Character.h"
#include "EnhancedInputSubsystems.h"
#include "Engine/LocalPlayer.h"
#include "InputMappingContext.h"
#include "UObject/ConstructorHelpers.h"

AMegastructurePlayerController::AMegastructurePlayerController()
{
	static ConstructorHelpers::FObjectFinder<UInputMappingContext> DefaultIMC(
		TEXT("/Game/Input/IMC_Default.IMC_Default"));
	static ConstructorHelpers::FObjectFinder<UInputMappingContext> MouseLookIMC(
		TEXT("/Game/Input/IMC_MouseLook.IMC_MouseLook"));
	if (DefaultIMC.Succeeded()) DefaultMappingContexts.Add(DefaultIMC.Object);
	if (MouseLookIMC.Succeeded()) DefaultMappingContexts.Add(MouseLookIMC.Object);

	static ConstructorHelpers::FObjectFinder<UInputMappingContext> AlsIMC(
		TEXT("/ALS/ALS/Data/Input/IMC_Als_Default.IMC_Als_Default"));
	if (AlsIMC.Succeeded()) DefaultMappingContexts.Add(AlsIMC.Object);

	static ConstructorHelpers::FClassFinder<UUserWidget> TouchWidget(
		TEXT("/Game/Input/Touch/UI_TouchSimple"));
	if (TouchWidget.Succeeded()) MobileControlsWidgetClass = TouchWidget.Class;
}

void AMegastructurePlayerController::BeginPlay()
{
	Super::BeginPlay();
#if PLATFORM_ANDROID
	if (IsLocalPlayerController() && MobileControlsWidgetClass)
	{
		MobileControlsWidget = CreateWidget<UUserWidget>(this, MobileControlsWidgetClass);
		if (MobileControlsWidget)
		{
			MobileControlsWidget->AddToPlayerScreen(0);
			// 只作外观：整棵 Widget 树都不参与命中测试，触摸穿透到
			// PlayerController 的 GetInputTouchState 轮询（含右上跳跃按钮区域）。
			MobileControlsWidget->SetVisibility(ESlateVisibility::HitTestInvisible);
		}
	}
#endif
}

void AMegastructurePlayerController::SetupInputComponent()
{
	Super::SetupInputComponent();
	if (!IsLocalPlayerController()) return;
	if (UEnhancedInputLocalPlayerSubsystem* Sub =
		ULocalPlayer::GetSubsystem<UEnhancedInputLocalPlayerSubsystem>(GetLocalPlayer()))
	{
		for (UInputMappingContext* Ctx : DefaultMappingContexts)
			if (Ctx) Sub->AddMappingContext(Ctx, 0);
	}
}

void AMegastructurePlayerController::PlayerTick(float DeltaTime)
{
	Super::PlayerTick(DeltaTime);
#if PLATFORM_ANDROID
	int32 W = 0, H = 0;
	GetViewportSize(W, H);
	if (W <= 0 || H <= 0) return;

	ACharacter* Char = Cast<ACharacter>(GetPawn());
	if (!Char) return;

	// 每个触摸点：按下时按屏幕左右半屏归属移动/视角摇杆，记录原点；
	// 抬起时释放；持续按下时按偏移比例驱动角色。
	bool bSeen[10] = {};
	FVector2D MoveAxis = FVector2D::ZeroVector, LookAxis = FVector2D::ZeroVector;
	bool bJumpSeen = false;
	float FirstX = -1.f, FirstY = -1.f;
	for (int32 i = 0; i < 10; ++i)
	{
		float X = 0.f, Y = 0.f;
		bool bPressed = false;
		GetInputTouchState((ETouchIndex::Type)i, X, Y, bPressed);
		if (!bPressed) continue;
		bSeen[i] = true;
		if (FirstX < 0.f) { FirstX = X; FirstY = Y; }

		// 模板 UI_TouchSimple 右上角的跳跃按钮区域（Widget 设为 SelfHitTestInvisible 后
		// 由控制器自己识别触摸）：短按触发 ALS 角色的 Jump。
		if (X > W * 0.90f && Y > H * 0.50f && Y < H * 0.65f)
		{
			bJumpSeen = true;
			if (!bJumpTouchActive)
			{
				bJumpTouchActive = true;
				Char->Jump();
				UE_LOG(LogTemp, Log, TEXT("[megastructure-jump] triggered at (%.0f,%.0f)"), X, Y);
			}
			continue;
		}

		FStick& S = (X < W * 0.5f) ? MoveStick : LookStick;
		if (!S.bActive || S.TouchIndex != i)
		{
			if (!S.bActive)
			{
				S.bActive = true;
				S.TouchIndex = i;
				S.Origin = FVector2D(X, Y);
			}
			else continue; // 该摇杆已有触点
		}

		const FVector2D Delta = FVector2D(X, Y) - S.Origin;
		const FVector2D Axis = Delta.GetClampedToMaxSize(StickRadius) / StickRadius;
		if (&S == &MoveStick)
		{
			// 屏幕 Y 向下，前进取负；X 为右移
			MoveAxis = FVector2D(Axis.X, -Axis.Y);
			const FRotator Yaw(0.f, GetControlRotation().Yaw, 0.f);
			Char->AddMovementInput(FRotationMatrix(Yaw).GetUnitAxis(EAxis::X), MoveAxis.Y);
			Char->AddMovementInput(FRotationMatrix(Yaw).GetUnitAxis(EAxis::Y), MoveAxis.X);
		}
		else
		{
			LookAxis = Axis;
			Char->AddControllerYawInput(Axis.X * 2.0f);
			Char->AddControllerPitchInput(-Axis.Y * 2.0f);
		}
	}

	if (!bJumpSeen) bJumpTouchActive = false;
	if (MoveStick.bActive && !bSeen[MoveStick.TouchIndex]) MoveStick = FStick();
	if (LookStick.bActive && !bSeen[LookStick.TouchIndex]) LookStick = FStick();

	DebugLogAccum += DeltaTime;
	if (DebugLogAccum >= 0.5f)
	{
		DebugLogAccum = 0.f;
		if (MoveStick.bActive || LookStick.bActive || FirstX >= 0.f)
			UE_LOG(LogTemp, Log, TEXT("[megastructure-touch] vp=%dx%d first=(%.0f,%.0f) move=(%.2f,%.2f) look=(%.2f,%.2f) speed=%.1f"),
				W, H, FirstX, FirstY, MoveAxis.X, MoveAxis.Y, LookAxis.X, LookAxis.Y, Char->GetVelocity().Size2D());
	}
#endif
}
