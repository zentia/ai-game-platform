#include "MegastructureWorldActor.h"

#include "Components/HierarchicalInstancedStaticMeshComponent.h"
#include "Dom/JsonObject.h"
#include "Engine/StaticMesh.h"
#include "Materials/MaterialInterface.h"
#include "Misc/FileHelper.h"
#include "Misc/Paths.h"
#include "Serialization/JsonReader.h"
#include "Serialization/JsonSerializer.h"
#include "UObject/ConstructorHelpers.h"

namespace
{
	// Godot 版常量，UE 单位 cm（1m = 100cm）
	constexpr double BodyW = 90000.0;
	constexpr double BodyH = 43000.0;
	constexpr double BodyD = 17000.0;
	constexpr double BodyZ = -26000.0;
	constexpr int32 Seg = 7;
	constexpr double SegW = BodyW / static_cast<double>(Seg);
	constexpr double Front = BodyZ + BodyD * 0.5;
	constexpr int32 GrassN = 8000;
	constexpr double ColliderBandLo = -10.0;
	constexpr double ColliderBandHi = 260.0;

	FMegastructureBoxItem MakeItem(const FVector& P, const FVector& S, const FLinearColor& C,
		const FQuat& Q = FQuat::Identity)
	{
		return FMegastructureBoxItem{P, S, Q, C};
	}

	// Config/SceneCatalog.json 是工具侧数据源，不会被 cook 进 APK；
	// 运行时用同一份 6 纪元配色常量表，保证设备上切纪元可用。
	struct FEraPalette { const TCHAR* Id; float R, G, B; };
	constexpr FEraPalette EraPalettes[] = {
		{TEXT("immersive"), 0.36f, 0.42f, 0.52f},
		{TEXT("concrete"),  0.42f, 0.43f, 0.45f},
		{TEXT("tiunque"),   0.28f, 0.45f, 0.52f},
		{TEXT("starsea"),   0.12f, 0.18f, 0.36f},
		{TEXT("dreamcore"), 0.40f, 0.46f, 0.62f},
		{TEXT("honghuang"), 0.46f, 0.30f, 0.22f},
	};
}

AMegastructureWorldActor::AMegastructureWorldActor()
{
	PrimaryActorTick.bCanEverTick = false;
	static ConstructorHelpers::FObjectFinder<UStaticMesh> CubeFinder(
		TEXT("/Engine/BasicShapes/Cube.Cube"));
	CubeMesh = CubeFinder.Object;
}

void AMegastructureWorldActor::BeginPlay()
{
	Super::BeginPlay();
	ApplyEra(ActiveEraId);
}

void AMegastructureWorldActor::ClearChunks()
{
	// 带 MegastructureStaticBody tag 的是 static_body.py 落盘的静态主体，
	// 要留给 GPU Lightmass 烘焙结果，运行时不销毁。
	static const FName StaticBodyTag(TEXT("MegastructureStaticBody"));
	for (UHierarchicalInstancedStaticMeshComponent* C : ConcreteChunks)
		if (IsValid(C) && !C->ComponentHasTag(StaticBodyTag)) C->DestroyComponent();
	for (UHierarchicalInstancedStaticMeshComponent* C : GrassChunks)
		if (IsValid(C)) C->DestroyComponent();
	ConcreteChunks.Reset();
	GrassChunks.Reset();
}

bool AMegastructureWorldActor::LoadEraPalette()
{
	// 优先用内置表（APK 内可用），Editor 下再尝试读 Config 里的 JSON 便于调参。
	for (const FEraPalette& E : EraPalettes)
	{
		if (ActiveEraId != E.Id) continue;
		EraPalette = FLinearColor(E.R, E.G, E.B, 1.f);
		return true;
	}
	const FString Path = FPaths::Combine(FPaths::ProjectConfigDir(), TEXT("SceneCatalog.json"));
	FString Json;
	if (!FFileHelper::LoadFileToString(Json, *Path)) return false;
	TSharedPtr<FJsonObject> Root;
	const TSharedRef<TJsonReader<>> Reader = TJsonReaderFactory<>::Create(Json);
	if (!FJsonSerializer::Deserialize(Reader, Root) || !Root.IsValid()) return false;
	const TArray<TSharedPtr<FJsonValue>>* Eras = nullptr;
	if (!Root->TryGetArrayField(TEXT("eras"), Eras) || !Eras) return false;
	for (const TSharedPtr<FJsonValue>& V : *Eras)
	{
		const TSharedPtr<FJsonObject> O = V.IsValid() ? V->AsObject() : nullptr;
		if (!O.IsValid() || O->GetStringField(TEXT("id")) != ActiveEraId) continue;
		const TArray<TSharedPtr<FJsonValue>>* Pal = nullptr;
		if (!O->TryGetArrayField(TEXT("palette"), Pal) || !Pal || Pal->Num() < 3) return false;
		EraPalette = FLinearColor(
			(*Pal)[0]->AsNumber(), (*Pal)[1]->AsNumber(), (*Pal)[2]->AsNumber(), 1.f);
		return true;
	}
	return false;
}

void AMegastructureWorldActor::ApplyEra(const FString& EraId)
{
	ActiveEraId = EraId;
	if (!LoadEraPalette())
	{
		UE_LOG(LogTemp, Warning, TEXT("[megastructure] era '%s' not in SceneCatalog.json, keep concrete palette"), *EraId);
		EraPalette = FLinearColor(0.42f, 0.43f, 0.45f, 1.f);
	}
	ClearChunks();
	BuildWorld();
}

/** 细节分块：分块内平均盒体较小（窗格/竖肋/凹廊横带），可远距离剔除。 */
bool AMegastructureWorldActor::IsDetailChunk(const TArray<FMegastructureBoxItem>& Items)
{
	if (Items.IsEmpty()) return false;
	double Sum = 0.0;
	for (const FMegastructureBoxItem& It : Items)
		Sum += It.Scale.X * It.Scale.Y * It.Scale.Z;
	return (Sum / Items.Num()) < 1.0e10; // 窗格/横带/竖肋量级，主体与墙远大于此
}

void AMegastructureWorldActor::BuildWorld()
{
	if (!CubeMesh) return;
	FRandomStream Rng(7731);

	TArray<FMegastructureBoxItem> Concrete;
	EmitMegastructure(Concrete);
	EmitArc(Concrete);
	EmitWall(Concrete);
	EmitGround(Concrete);

	TMap<FIntPoint, TArray<FMegastructureBoxItem>> Chunks;
	for (const FMegastructureBoxItem& It : Concrete)
	{
		const FIntPoint Key(FMath::FloorToInt(It.Position.X / ChunkSize),
			FMath::FloorToInt(It.Position.Y / ChunkSize));
		Chunks.FindOrAdd(Key).Add(It);
	}
	for (const TPair<FIntPoint, TArray<FMegastructureBoxItem>>& Pair : Chunks)
	{
		// 主体已落盘时跳过；细节分块（窗格/竖肋/横带）仍运行时生成
		if (bGenerateBodyAtRuntime || IsDetailChunk(Pair.Value))
			SpawnChunk(Pair.Value, Pair.Key, false, IsDetailChunk(Pair.Value));
	}

	TArray<FMegastructureBoxItem> Grass;
	EmitGrass(Grass);
	TMap<FIntPoint, TArray<FMegastructureBoxItem>> GrassChunkMap;
	for (const FMegastructureBoxItem& It : Grass)
	{
		const FIntPoint Key(FMath::FloorToInt(It.Position.X / ChunkSize),
			FMath::FloorToInt(It.Position.Y / ChunkSize));
		GrassChunkMap.FindOrAdd(Key).Add(It);
	}
	for (const TPair<FIntPoint, TArray<FMegastructureBoxItem>>& Pair : GrassChunkMap)
		SpawnChunk(Pair.Value, Pair.Key, true, false);

	UE_LOG(LogTemp, Log, TEXT("[megastructure] world built: %d concrete, %d grass, %d HISM chunks"),
		Concrete.Num(), Grass.Num(), ConcreteChunks.Num() + GrassChunks.Num());
}

void AMegastructureWorldActor::SpawnChunk(const TArray<FMegastructureBoxItem>& Items, const FIntPoint& Key,
	bool bGrass, bool bDetail)
{
	if (Items.IsEmpty()) return;
	auto* Hism = NewObject<UHierarchicalInstancedStaticMeshComponent>(this);
	Hism->SetupAttachment(RootComponent);
	Hism->SetStaticMesh(CubeMesh);
	if (ConcreteMaterial) Hism->SetMaterial(0, ConcreteMaterial);
	Hism->NumCustomDataFloats = 3; // material 用 PerInstanceCustomData 节点读 RGB
	Hism->SetCollisionEnabled(bGrass ? ECollisionEnabled::NoCollision : ECollisionEnabled::QueryAndPhysics);
	// 主体是天然遮挡体，参与硬件遮挡查询；草与细节分块不作为遮挡体。
	Hism->bUseAsOccluder = !bGrass && !bDetail;
	const float EndCull = bGrass ? GrassCullDistance : (bDetail ? DetailCullDistance : 0.f);
	Hism->SetCullDistances(0, EndCull);
	AddInstanceComponent(Hism);
	Hism->RegisterComponent();

	for (int32 i = 0; i < Items.Num(); ++i)
	{
		const FMegastructureBoxItem& It = Items[i];
		const FTransform Xf(It.Rotation, It.Position, It.Scale / 100.0); // Engine Cube 边长 100cm
		const int32 Idx = Hism->AddInstance(Xf, /*bWorldSpace=*/true);
		if (Idx != INDEX_NONE)
		{
			// 6 个纪元只换 palette 参数，不换材质，避免 shader permutation 膨胀
			const FLinearColor C(It.Color.R * EraPalette.R,
				It.Color.G * EraPalette.G, It.Color.B * EraPalette.B, 1.f);
			Hism->SetCustomDataValue(Idx, 0, C.R, false);
			Hism->SetCustomDataValue(Idx, 1, C.G, false);
			Hism->SetCustomDataValue(Idx, 2, C.B, true);
		}
	}
	(bGrass ? GrassChunks : ConcreteChunks).Add(Hism);
}

void AMegastructureWorldActor::EmitMegastructure(TArray<FMegastructureBoxItem>& Items)
{
	for (int32 s = 0; s < Seg; ++s)
	{
		const double Cx = -BodyW * 0.5 + (s + 0.5) * SegW;
		const double Hh = BodyH * (0.52 + 0.48 * FMath::Sin(PI * (s + 0.5) / Seg));
		const FLinearColor Base(0.42f, 0.43f, 0.45f, 1.f);
		Items.Add(MakeItem(FVector(Cx, BodyZ, Hh * 0.5), FVector(SegW - 200.0, BodyD, Hh), Base));

		for (int32 k = 0; k < 3; ++k)
			Items.Add(MakeItem(FVector(Cx, BodyZ, Hh + (k + 0.5) * 1100.0),
				FVector(SegW * (0.78 - k * 0.20), BodyD * (0.80 - k * 0.16), 1100.0), Base * 0.9f));

		const int32 Ribs = 18;
		for (int32 r = 0; r < Ribs; ++r)
		{
			const double Rx = Cx - SegW * 0.5 + (r + 0.5) * SegW / Ribs;
			Items.Add(MakeItem(FVector(Rx, Front + 120.0, Hh * 0.5), FVector(260.0, 500.0, Hh), Base * 0.8f));
		}
		const int32 Bands = static_cast<int32>(Hh / 2600.0);
		for (int32 k = 1; k < Bands; ++k)
			Items.Add(MakeItem(FVector(Cx, Front + 200.0, k * 2600.0), FVector(SegW, 400.0, 220.0), Base * 0.55f));

		const int32 Cols = 22;
		const int32 Rows = static_cast<int32>(Hh / 1600.0);
		for (int32 c = 0; c < Cols; ++c)
		for (int32 r = 0; r < Rows; ++r)
		{
			const double Wy = 900.0 + r * 1600.0;
			if (Wy > Hh - 800.0) continue;
			FLinearColor Col(0.035f, 0.045f, 0.055f, 1.f);
			const float U = static_cast<float>(FRandomStream(7731 + s * 10000 + c * 100 + r).GetFraction());
			if (U > 0.985f) Col = FLinearColor(1.4f, 0.78f, 0.36f, 1.f);
			else if (U > 0.94f) Col = FLinearColor(0.085f, 0.095f, 0.105f, 1.f);
			Items.Add(MakeItem(FVector(Cx - SegW * 0.5 + (c + 0.5) * SegW / Cols, Front + 150.0, Wy),
				FVector(SegW / Cols * 0.42, 120.0, 640.0), Col));
		}
		Items.Add(MakeItem(FVector(Cx + SegW * 0.5, Front + 100.0, Hh * 0.5),
			FVector(320.0, 300.0, Hh), FLinearColor(0.055f, 0.062f, 0.068f, 1.f)));
	}
	for (int32 s = 0; s < Seg; ++s)
	{
		const double Cx = -BodyW * 0.5 + (s + 0.5) * SegW;
		Items.Add(MakeItem(FVector(Cx, Front + 3400.0, 400.0), FVector(SegW * 0.92, 7000.0, 800.0), FLinearColor(0.30f, 0.31f, 0.32f, 1.f)));
		for (int32 k = 0; k < 4; ++k)
			Items.Add(MakeItem(FVector(Cx - SegW * 0.5 + (k + 0.5) * SegW / 4.0, Front + 1200.0, 2400.0),
				FVector(900.0, 2400.0, 4800.0), FLinearColor(0.28f, 0.28f, 0.30f, 1.f)));
	}
}

void AMegastructureWorldActor::EmitArc(TArray<FMegastructureBoxItem>& Items)
{
	const FVector Center(22000.0, -175000.0, -19000.0);
	constexpr double Radius = 98000.0;
	constexpr int32 N = 72;
	for (int32 i = 0; i < N; ++i)
	{
		const double A = PI * (0.12 + 0.76 * i / (N - 1));
		const FVector P = Center + FVector(FMath::Cos(A) * Radius, 0, -FMath::Sin(A) * Radius);
		Items.Add(MakeItem(P, FVector(Radius * PI * 0.76 / N * 1.06, 4200.0, 2600.0),
			FLinearColor::LerpUsingHSV(FLinearColor(0.19f, 0.215f, 0.24f), FLinearColor(0.44f, 0.365f, 0.285f), i / (float)N)));
	}
}

void AMegastructureWorldActor::EmitWall(TArray<FMegastructureBoxItem>& Items)
{
	Items.Add(MakeItem(FVector(0, -7000.0, 1300.0), FVector(260000.0, 1400.0, 2600.0), FLinearColor(0.29f, 0.30f, 0.31f, 1.f)));
	for (int32 i = 0; i < 72; ++i)
	{
		const double X = -130000.0 + i * 3600.0;
		Items.Add(MakeItem(FVector(X, -7000.0, 1600.0), FVector(700.0, 2000.0, 3200.0), FLinearColor(0.36f, 0.37f, 0.39f, 1.f)));
	}
}

void AMegastructureWorldActor::EmitGround(TArray<FMegastructureBoxItem>& Items)
{
	Items.Add(MakeItem(FVector(0, -60000.0, -210.0), FVector(600000.0, 600000.0, 400.0), FLinearColor(0.22f, 0.27f, 0.15f, 1.f)));
}

void AMegastructureWorldActor::EmitGrass(TArray<FMegastructureBoxItem>& Items)
{
	FRandomStream Rng(991);
	for (int32 i = 0; i < GrassN; ++i)
	{
		const double X = Rng.FRandRange(-700.0, 700.0) * 100.0;
		const double Y = Rng.FRandRange(-700.0, 700.0) * 100.0;
		const double H = Rng.FRandRange(60.0, 150.0);
		const FLinearColor C = FLinearColor::LerpUsingHSV(FLinearColor(0.20f, 0.32f, 0.10f),
			FLinearColor(0.42f, 0.50f, 0.16f), Rng.GetFraction());
		Items.Add(MakeItem(FVector(X, Y, H * 0.5), FVector(50.0, 50.0, H), C));
	}
}
