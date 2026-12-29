#include "MegastructureGameMode.h"
#include "Character/MegastructureCharacter.h"

AMegastructureGameMode::AMegastructureGameMode()
{
	DefaultPawnClass = AMegastructureCharacter::StaticClass();
}
