#include "MegastructureHudWidget.h"
#include "Components/TextBlock.h"
#include "Components/Button.h"
#include "GameFramework/Character.h"
#include "Kismet/GameplayStatics.h"

void UMegastructureHudWidget::NativeConstruct()
{
	Super::NativeConstruct();
	if (CliButton) CliButton->OnClicked.AddDynamic(this, &UMegastructureHudWidget::OnCliClicked);
	if (ThreeKButton) ThreeKButton->OnClicked.AddDynamic(this, &UMegastructureHudWidget::OnThreeKClicked);
}

void UMegastructureHudWidget::NativeTick(const FGeometry& MyGeometry, float DeltaTime)
{
	Super::NativeTick(MyGeometry, DeltaTime);
	Accum += DeltaTime;
	++Frames;
	if (Accum >= 0.5f) { Fps = Frames / Accum; Accum = 0.f; Frames = 0; }
	const ACharacter* P = Cast<ACharacter>(UGameplayStatics::GetPlayerCharacter(this, 0));
	Speed = P ? P->GetVelocity().Size2D() / 100.f : 0.f;
	AnimState = Speed >= 6.f ? TEXT("run") : Speed >= 0.5f ? TEXT("walk") : TEXT("idle");
	if (DiagText)
		DiagText->SetText(FText::FromString(FString::Printf(TEXT("%.0f fps  |  %.2f m/s"), Fps, Speed)));
	if (StateText) StateText->SetText(FText::FromString(AnimState));
}

void UMegastructureHudWidget::OnCliClicked() { UE_LOG(LogTemp, Log, TEXT("[megastructure] CLI shortcut")); }
void UMegastructureHudWidget::OnThreeKClicked() { UE_LOG(LogTemp, Log, TEXT("[megastructure] 3000 shortcut")); }
