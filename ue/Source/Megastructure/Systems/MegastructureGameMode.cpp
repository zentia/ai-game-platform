#include "MegastructureGameMode.h"
#include "Character/MegastructureCharacter.h"
#include "Systems/MegastructurePlayerController.h"
#include "UObject/ConstructorHelpers.h"
#include "FootholdCharacter.h"

AMegastructureGameMode::AMegastructureGameMode()
{
	DefaultPawnClass = AMegastructureCharacter::StaticClass();
	PlayerControllerClass = AMegastructurePlayerController::StaticClass();
}

void AMegastructureGameMode::InitGame(const FString& MapName, const FString& Options, FString& ErrorMessage)
{
	Super::InitGame(MapName, Options, ErrorMessage);
	// 启用 Mover + Foothold-Core：现成的 AFootholdCharacter 已带
	// UFootholdMoverComponent(mantle/ledge hang/ladders) + UFootholdComponent。
	// BP 子类已配好 SKM_Als 网格与 IMC_Default/IA_Move/IA_Look/IA_Jump。
	TSoftClassPtr<APawn> FootholdPawn(FSoftObjectPath(
		TEXT("/Game/Characters/BP_MegaFoothold.BP_MegaFoothold_C")));
	if (UClass* Loaded = FootholdPawn.LoadSynchronous())
	{
		DefaultPawnClass = Loaded;
		UE_LOG(LogTemp, Log, TEXT("[megastructure] DefaultPawnClass = %s"), *Loaded->GetName());
	}
	else DefaultPawnClass = AFootholdCharacter::StaticClass();
}
