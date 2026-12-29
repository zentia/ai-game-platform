#pragma once
#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"
#include "MegastructureGameMode.generated.h"

UCLASS()
class MEGASTRUCTURE_API AMegastructureGameMode : public AGameModeBase
{
	GENERATED_BODY()
public:
	AMegastructureGameMode();
	virtual void InitGame(const FString& MapName, const FString& Options, FString& ErrorMessage) override;
};
