#include "MegastructureCharacter.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "Components/CapsuleComponent.h"

AMegastructureCharacter::AMegastructureCharacter()
{
	PrimaryActorTick.bCanEverTick = true;
	GetCapsuleComponent()->InitCapsuleSize(35.f, 90.f);
	auto* Move = GetCharacterMovement();
	Move->MaxWalkSpeed = RunSpeed;
	Move->MaxAcceleration = 5000.f;   // 50 m/s^2
	Move->JumpZVelocity = 800.f;
	Move->GravityScale = 5.f;
	Move->bOrientRotationToMovement = true;
	Move->RotationRate = FRotator(0.f, 600.f, 0.f);
	bUseControllerRotationYaw = false;
}

void AMegastructureCharacter::Tick(float DeltaSeconds)
{
	Super::Tick(DeltaSeconds);
	CurrentSpeed = GetVelocity().Size2D();
	bGrounded = GetCharacterMovement()->IsMovingOnGround();
	GetCharacterMovement()->MaxWalkSpeed = bSprinting ? SprintSpeed : RunSpeed;
}

void AMegastructureCharacter::SetupPlayerInputComponent(UInputComponent* PlayerInputComponent)
{
	Super::SetupPlayerInputComponent(PlayerInputComponent);
	PlayerInputComponent->BindAction("Jump", IE_Pressed, this, &AMegastructureCharacter::RequestJump);
}

void AMegastructureCharacter::ApplyMoveInput(FVector2D Axis)
{
	if (Controller == nullptr || Axis.IsNearlyZero()) return;
	const FRotator Yaw(0.f, Controller->GetControlRotation().Yaw, 0.f);
	const FVector Forward = FRotationMatrix(Yaw).GetUnitAxis(EAxis::X);
	const FVector Right = FRotationMatrix(Yaw).GetUnitAxis(EAxis::Y);
	AddMovementInput(Forward, Axis.Y);
	AddMovementInput(Right, Axis.X);
}

void AMegastructureCharacter::RequestJump() { Jump(); }
