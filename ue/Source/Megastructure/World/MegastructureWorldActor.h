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

	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Megastructure")
	float GrassCullDistance = 12000.f;

	/** 只给与玩家站立高度带相交的实例建碰撞（Godot 版 248 个 box 的同一规则）。 */
	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Megastructure")
	bool bBuildFineGrainedCollision = true;

	UFUNCTION(BlueprintCallable, Category = "Megastructure")
	void BuildWorld();

protected:
	virtual void BeginPlay() override;

private:
	UPROPERTY()
	TArray<TObjectPtr<UHierarchicalInstancedStaticMeshComponent>> ConcreteChunks;

	UPROPERTY()
	TArray<TObjectPtr<UHierarchicalInstancedStaticMeshComponent>> GrassChunks;

	UPROPERTY()
	TObjectPtr<UStaticMesh> CubeMesh;

	UPROPERTY()
	TObjectPtr<UMaterialInterface> ConcreteMaterial;

	void EmitMegastructure(TArray<FMegastructureBoxItem>& Items);
	void EmitArc(TArray<FMegastructureBoxItem>& Items);
	void EmitWall(TArray<FMegastructureBoxItem>& Items);
	void EmitGround(TArray<FMegastructureBoxItem>& Items);
	void EmitGrass(TArray<FMegastructureBoxItem>& Items);
	void SpawnChunk(const TArray<FMegastructureBoxItem>& Items, const FIntPoint& Key,
		bool bGrass, const TArray<FMegastructureBoxItem>* BandItems = nullptr);
};
