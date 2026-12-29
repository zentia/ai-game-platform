#include "MegastructureCharacter.h"
#include "Camera/CameraComponent.h"
#include "Components/CapsuleComponent.h"
#include "Components/SkeletalMeshComponent.h"
#include "Engine/SkeletalMesh.h"
#include "EnhancedInputComponent.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "GameFramework/Controller.h"
#include "GameFramework/SpringArmComponent.h"
#include "InputAction.h"
#include "InputActionValue.h"
#include "UObject/ConstructorHelpers.h"

AMegastructureCharacter::AMegastructureCharacter()
{
	PrimaryActorTick.bCanEverTick = true;
	GetCapsuleComponent()->InitCapsuleSize(35.f, 90.f);

	bUseControllerRotationPitch = false;
	bUseControllerRotationYaw = false;
	bUseControllerRotationRoll = false;

	auto* Move = GetCharacterMovement();
	Move->MaxWalkSpeed = RunSpeed;
	Move->MaxAcceleration = 5000.f;   // 50 m/s^2
	Move->JumpZVelocity = 800.f;
	Move->GravityScale = 5.f;
	Move->bOrientRotationToMovement = true;
	Move->RotationRate = FRotator(0.f, 600.f, 0.f);
	Move->BrakingDecelerationWalking = 2000.f;
	Move->MinAnalogWalkSpeed = 20.f;

	// 模板的第三人称角色网格由派生蓝图设置；这里用引擎自带 SkeletalCube 作可见占位，
	// 后续导入 Mannequin / 6 纪元 AI glb 后替换。
	static ConstructorHelpers::FObjectFinder<USkeletalMesh> BodyMesh(
		TEXT("/Engine/EngineMeshes/SkeletalCube.SkeletalCube"));
	if (BodyMesh.Succeeded())
	{
		GetMesh()->SetSkeletalMesh(BodyMesh.Object);
		GetMesh()->SetRelativeLocation(FVector(0.f, 0.f, -90.f));
		GetMesh()->SetRelativeScale3D(FVector(0.9f));
	}

	// 模板的第三人称相机：SpringArm 跟随、可用 PawnControlRotation 转镜头
	CameraBoom = CreateDefaultSubobject<USpringArmComponent>(TEXT("CameraBoom"));
	CameraBoom->SetupAttachment(RootComponent);
	CameraBoom->TargetArmLength = 700.f;   // 巨构尺度大，镜头拉远一些
	CameraBoom->bUsePawnControlRotation = true;
	FollowCamera = CreateDefaultSubobject<UCameraComponent>(TEXT("FollowCamera"));
	FollowCamera->SetupAttachment(CameraBoom, USpringArmComponent::SocketName);
	FollowCamera->bUsePawnControlRotation = false;

	// 模板 Input Actions：放在 /Game/Input/Actions/
	static ConstructorHelpers::FObjectFinder<UInputAction> JumpFinder(TEXT("/Game/Input/Actions/IA_Jump.IA_Jump"));
	static ConstructorHelpers::FObjectFinder<UInputAction> MoveFinder(TEXT("/Game/Input/Actions/IA_Move.IA_Move"));
	static ConstructorHelpers::FObjectFinder<UInputAction> LookFinder(TEXT("/Game/Input/Actions/IA_Look.IA_Look"));
	static ConstructorHelpers::FObjectFinder<UInputAction> MouseLookFinder(TEXT("/Game/Input/Actions/IA_MouseLook.IA_MouseLook"));
	JumpAction = JumpFinder.Object;
	MoveAction = MoveFinder.Object;
	LookAction = LookFinder.Object;
	MouseLookAction = MouseLookFinder.Object;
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
	if (UEnhancedInputComponent* E = Cast<UEnhancedInputComponent>(PlayerInputComponent))
	{
		if (JumpAction)
		{
			E->BindAction(JumpAction, ETriggerEvent::Started, this, &ACharacter::Jump);
			E->BindAction(JumpAction, ETriggerEvent::Completed, this, &ACharacter::StopJumping);
		}
		if (MoveAction) E->BindAction(MoveAction, ETriggerEvent::Triggered, this, &AMegastructureCharacter::Move);
		if (LookAction) E->BindAction(LookAction, ETriggerEvent::Triggered, this, &AMegastructureCharacter::Look);
		if (MouseLookAction) E->BindAction(MouseLookAction, ETriggerEvent::Triggered, this, &AMegastructureCharacter::Look);
	}
	else
	{
		UE_LOG(LogTemp, Error, TEXT("[megastructure] EnhancedInputComponent missing; check DefaultInput.ini"));
	}
}

void AMegastructureCharacter::Move(const FInputActionValue& Value)
{
	const FVector2D V = Value.Get<FVector2D>();
	DoMove(V.X, V.Y);
}

void AMegastructureCharacter::Look(const FInputActionValue& Value)
{
	const FVector2D V = Value.Get<FVector2D>();
	DoLook(V.X, V.Y);
}

void AMegastructureCharacter::ApplyMoveInput(FVector2D Axis) { DoMove(Axis.X, Axis.Y); }

void AMegastructureCharacter::DoMove(float Right, float Forward)
{
	if (Controller == nullptr) return;
	const FRotator Yaw(0.f, Controller->GetControlRotation().Yaw, 0.f);
	AddMovementInput(FRotationMatrix(Yaw).GetUnitAxis(EAxis::X), Forward);
	AddMovementInput(FRotationMatrix(Yaw).GetUnitAxis(EAxis::Y), Right);
}

void AMegastructureCharacter::DoLook(float Yaw, float Pitch)
{
	AddControllerYawInput(Yaw);
	AddControllerPitchInput(Pitch);
}

void AMegastructureCharacter::RequestJump() { Jump(); }
