#pragma once
#include "CoreMinimal.h"
#include "GameFramework/PlayerController.h"
#include "MegastructurePlayerController.generated.h"

class UInputMappingContext;
class UUserWidget;

/** 按 UE6 TP_ThirdPerson 模板：本地玩家添加 IMC，移动端生成触摸摇杆 Widget。 */
UCLASS()
class MEGASTRUCTURE_API AMegastructurePlayerController : public APlayerController
{
	GENERATED_BODY()
public:
	AMegastructurePlayerController();
	virtual void BeginPlay() override;
	virtual void SetupInputComponent() override;

	UPROPERTY(EditAnywhere, Category="Input") TArray<TObjectPtr<UInputMappingContext>> DefaultMappingContexts;
	UPROPERTY(EditAnywhere, Category="Input") TSubclassOf<UUserWidget> MobileControlsWidgetClass;
	UPROPERTY() TObjectPtr<UUserWidget> MobileControlsWidget;
};
