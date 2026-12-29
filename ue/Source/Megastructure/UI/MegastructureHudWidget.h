#pragma once
#include "CoreMinimal.h"
#include "Blueprint/UserWidget.h"
#include "MegastructureHudWidget.generated.h"

class UTextBlock;
class UButton;

/** 对应 _camera_and_hud()：fps / 速度 / 摇杆量 / 状态 + CLI、3000 常驻按钮。 */
UCLASS()
class MEGASTRUCTURE_API UMegastructureHudWidget : public UUserWidget
{
	GENERATED_BODY()
public:
	virtual void NativeTick(const FGeometry& MyGeometry, float DeltaTime) override;

	UPROPERTY(meta=(BindWidgetOptional)) TObjectPtr<UTextBlock> DiagText;
	UPROPERTY(meta=(BindWidgetOptional)) TObjectPtr<UTextBlock> StateText;
	UPROPERTY(meta=(BindWidgetOptional)) TObjectPtr<UButton> CliButton;
	UPROPERTY(meta=(BindWidgetOptional)) TObjectPtr<UButton> ThreeKButton;

	UPROPERTY(BlueprintReadOnly) float Speed = 0.f;
	UPROPERTY(BlueprintReadOnly) FString AnimState = TEXT("idle");

	UFUNCTION() void OnCliClicked();
	UFUNCTION() void OnThreeKClicked();
protected:
	virtual void NativeConstruct() override;
private:
	float Accum = 0.f;
	int32 Frames = 0;
	float Fps = 0.f;
};
