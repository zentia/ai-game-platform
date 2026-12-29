#include "MegastructurePlayerController.h"
#include "Blueprint/UserWidget.h"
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
		if (MobileControlsWidget) MobileControlsWidget->AddToPlayerScreen(0);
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
