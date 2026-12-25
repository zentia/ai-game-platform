extends Node
# 运行时几何消费器：由 godot-asset-compiler.py 在编译期生成（内联编译数据），
# 通过临时 autoload 接线；原工程不受影响，导出后编译期恢复。

const DATA = __ASSET_GEOMETRY_DATA__

func _tris(m: Mesh) -> int:
	var n := 0
	if m == null: return 0
	for i in range(m.get_surface_count()):
		var a := m.surface_get_arrays(i)
		if a.is_empty(): continue
		var idx = a[Mesh.ARRAY_INDEX]
		if idx != null: n += int(idx.size() / 3)
		elif a[Mesh.ARRAY_VERTEX] != null: n += int(a[Mesh.ARRAY_VERTEX].size() / 3)
	return n

func _collect(n: Node, out: Array) -> void:
	if n is MeshInstance3D: out.append(n)
	for c in n.get_children(): _collect(c, out)

func _ready() -> void:
	await get_tree().process_frame
	var root := get_tree().current_scene
	if root == null:
		print("[asset-geometry-runtime] no current scene")
		return
	var nodes: Array = []
	_collect(root, nodes)
	var applied := 0
	var candidates: Array = DATA.get("lod_candidates", [])
	for c in candidates:
		var want := int(c["tris"])
		for mi in nodes:
			var m := (mi as MeshInstance3D).mesh
			if _tris(m) != want: continue
			(mi as GeometryInstance3D).visibility_range_end = float(c["suggest_visibility_end"])
			applied += 1
	print("[asset-geometry-runtime] applied=%d lod_candidates=%d runtime_meshes=%d meshes=%d tris=%d instancing_groups=%d" % [
		applied, candidates.size(), nodes.size(), int(DATA.get("mesh_instances", 0)),
		int(DATA.get("total_tris", 0)), (DATA.get("instancing_groups", []) as Array).size()])
