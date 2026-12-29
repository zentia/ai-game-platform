#include "MegastructureGameMode.h"
#include "Character/MegastructureCharacter.h"
#include "Systems/MegastructurePlayerController.h"
#include "UObject/ConstructorHelpers.h"

AMegastructureGameMode::AMegastructureGameMode()
{
	DefaultPawnClass = AMegastructureCharacter::StaticClass();
	PlayerControllerClass = AMegastructurePlayerController::StaticClass();
}

void AMegastructureGameMode::InitGame(const FString& MapName, const FString& Options, FString& ErrorMessage)
{
	Super::InitGame(MapName, Options, ErrorMessage);
	// 插件 Content 在 CDO 构造之后才挂载，必须在这里用软引用加载 ALS 示例角色 BP
	// （已配好 SKM_Als / AB_Als / CS_Als_Default / Mantle 设置）。
	TSoftClassPtr<APawn> AlsPawn(FSoftObjectPath(
		TEXT("/ALS/ALS/Character/B_Als_Character.B_Als_Character_C")));
	if (UClass* Loaded = AlsPawn.LoadSynchronous())
	{
		DefaultPawnClass = Loaded;
		UE_LOG(LogTemp, Log, TEXT("[megastructure] DefaultPawnClass = %s"), *Loaded->GetName());
	}
}
