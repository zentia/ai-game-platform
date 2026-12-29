#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "MegastructureWorldActor.generated.h"

class UHierarchicalInstancedStaticMeshComponent;

/** 一个程序化盒体实例（UE 单位 cm）。 */
struct FMegastructureBoxItem
{
	FVector Position;
	FVector Scale;
	FQuat Rotation;
	FLinearColor Color;
};

/**
 * 对应 megastructure.gd 的 _megastructure/_arc/_wall/_ground/_emit_grass_instances。
 * 用 HISM（Hierarchical Instanced Static Mesh）按 XZ 100m 分块：
 * UE 的 HISM 自带分层 cluster tree + 视锥/遮挡剔除与自动 LOD，
 * 正是 Godot MultiMesh 做不到、Unity 需要手写分块的那块能力。
 */
UCLASS()
class MEGASTRUCTURE_API AMegastructureWorldActor : public AActor
{
	GENERATED_BODY()

public:
	AMegastructureWorldActor();

	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Megastructure")
	float ChunkSize = 10000.f; // UE 单位为 cm

	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Megastructure|Culling")
	float GrassCullDistance = 12000.f;

	/** 窗格/竖肋/横带等细节分块的剔除距离；主体与无限墙只靠视锥/遮挡剔除。 */
	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Megastructure|Culling")
	float DetailCullDistance = 25000.f;

	/** 只给与玩家站立高度带相交的实例建碰撞（Godot 版 248 个 box 的同一规则）。 */
	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Megastructure")
	bool bBuildFineGrainedCollision = true;

	/** 主体已由 static_body.py 落盘为关卡内静态 HISM 时关掉，运行时只生成细节/草。 */
	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Megastructure")
	bool bGenerateBodyAtRuntime = true;

	/** Config/SceneCatalog.json 里的纪元 id；切纪元只换参数与实例色，不换材质。 */
	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Megastructure|Era")
	FString ActiveEraId = TEXT("concrete");

	/** 主材质需读 PerInstanceCustomData（HISM 的 3 个实例色 float）。 */
	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Megastructure")
	TObjectPtr<UMaterialInterface> ConcreteMaterial;

	UFUNCTION(BlueprintCallable, Category = "Megastructure")
	void BuildWorld();

	/** 读 SceneCatalog.json 取该纪元的 palette，销毁旧 HISM 后按新参数重建。 */
	UFUNCTION(BlueprintCallable, Category = "Megastructure|Era")
	void ApplyEra(const FString& EraId);

protected:
	virtual void BeginPlay() override;

private:
	UPROPERTY()
	TArray<TObjectPtr<UHierarchicalInstancedStaticMeshComponent>> ConcreteChunks;

	UPROPERTY()
	TArray<TObjectPtr<UHierarchicalInstancedStaticMeshComponent>> GrassChunks;

	UPROPERTY()
	TObjectPtr<UStaticMesh> CubeMesh;

	/** 当前纪元配色，乘到每个实例的 PerInstanceCustomData 颜色上。 */
	FLinearColor EraPalette = FLinearColor::White;

	void ClearChunks();
	bool LoadEraPalette();
	static bool IsDetailChunk(const TArray<FMegastructureBoxItem>& Items);

	void EmitMegastructure(TArray<FMegastructureBoxItem>& Items);
	void EmitArc(TArray<FMegastructureBoxItem>& Items);
	void EmitWall(TArray<FMegastructureBoxItem>& Items);
	void EmitGround(TArray<FMegastructureBoxItem>& Items);
	void EmitGrass(TArray<FMegastructureBoxItem>& Items);
	void SpawnChunk(const TArray<FMegastructureBoxItem>& Items, const FIntPoint& Key,
		bool bGrass, bool bDetail);
};
