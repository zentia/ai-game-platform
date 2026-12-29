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
	DefaultPawnClass = AFootholdCharacter::StaticClass();
	UE_LOG(LogTemp, Log, TEXT("[megastructure] DefaultPawnClass = FootholdCharacter"));
}
