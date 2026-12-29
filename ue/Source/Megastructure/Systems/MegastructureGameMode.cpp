#include "MegastructureGameMode.h"
#include "Character/MegastructureCharacter.h"
#include "Systems/MegastructurePlayerController.h"

AMegastructureGameMode::AMegastructureGameMode()
{
	DefaultPawnClass = AMegastructureCharacter::StaticClass();
	PlayerControllerClass = AMegastructurePlayerController::StaticClass();
}
