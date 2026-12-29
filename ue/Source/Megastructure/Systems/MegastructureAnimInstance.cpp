#include "MegastructureAnimInstance.h"
#include "GameFramework/Character.h"
#include "GameFramework/CharacterMovementComponent.h"

void UMegastructureAnimInstance::NativeUpdateAnimation(float DeltaSeconds)
{
	Super::NativeUpdateAnimation(DeltaSeconds);
	const ACharacter* Char = Cast<ACharacter>(TryGetPawnOwner());
	if (!Char) return;
	Speed = Char->GetVelocity().Size2D();
	bGrounded = Char->GetCharacterMovement()->IsMovingOnGround();
}
