@tool
extends SceneTree

# 编译期几何扫描：只读遍历工程内所有 .tscn，统计每帧潜在提交量、给出
# LOD 阈值与可 instancing 的分组数据，写 JSON 供资产编译器打包。
# 用法：godot --headless --path <project> --script res://asset_compile_geometry.gd
# （由 godot-asset-compiler.py 临时拷到工程根，运行后删除）

const OUT := "res://.godot/asset_compile_geometry.json"

func _mesh_tris(mesh: Mesh) -> int:
	var n := 0
	if mesh == null: return 0
	for s in range(mesh.get_surface_count()):
		var a := mesh.surface_get_arrays(s)
		if a.is_empty(): continue
		var idx = a[Mesh.ARRAY_INDEX]
		if idx != null and idx is PackedInt32Array:
			n += int(idx.size() / 3)
		elif a[Mesh.ARRAY_VERTEX] != null:
			n += int(a[Mesh.ARRAY_VERTEX].size() / 3)
	return n

func _walk(node: Node, scene: String, prefix: String, meshes: Array, groups: Dictionary) -> void:
	if node is MeshInstance3D:
		var mi := node as MeshInstance3D
		var m := mi.mesh
		var tris := _mesh_tris(m)
		var mat := ""
		if m != null and m.get_surface_count() > 0:
			var sm := mi.get_active_material(0)
			if sm != null: mat = str(sm.get_instance_id())
		var item := {
			"scene": scene, "path": prefix + "/" + String(mi.name),
			"tris": tris, "surfaces": (m.get_surface_count() if m != null else 0),
			"mesh_id": (str(m.get_instance_id()) if m != null else ""),
			"material_id": mat,
			"visibility_begin": mi.visibility_range_begin,
			"visibility_end": mi.visibility_range_end,
		}
		meshes.append(item)
		var key: String = str(item["mesh_id"]) + "|" + str(mat)
		if not groups.has(key): groups[key] = []
		groups[key].append({"path": item["path"], "tris": tris,
			"transform": str(mi.transform)})
	elif node is MultiMeshInstance3D:
		var mm := node as MultiMeshInstance3D
		var rec := {"scene": scene, "path": prefix + "/" + String(mm.name), "multimesh": true,
			"instances": (mm.multimesh.instance_count if mm.multimesh != null else 0)}
		meshes.append(rec)
	for c in node.get_children():
		_walk(c, scene, prefix + "/" + String(c.name), meshes, groups)

func _tscn_paths(dir: String, out: Array) -> void:
	var d := DirAccess.open(dir)
	if d == null: return
	d.list_dir_begin()
	var f := d.get_next()
	while f != "":
		if f.begins_with("."):
			f = d.get_next(); continue
		var p := dir.path_join(f)
		if d.current_is_dir():
			if f != ".godot": _tscn_paths(p, out)
		elif f.ends_with(".tscn"):
			out.append(p)
		f = d.get_next()
	d.list_dir_end()

func _init() -> void:
	var paths: Array = []
	_tscn_paths("res://", paths)
	var meshes: Array = []
	var groups: Dictionary = {}
	for p in paths:
		var res := load(p)
		if res != null and res is PackedScene:
			var n := (res as PackedScene).instantiate()
			_walk(n, p, p, meshes, groups)
			n.free()
	var instancing: Array = []
	var total_tris := 0
	var mesh_instances := 0
	for m in meshes:
		if m.get("multimesh") == true: continue
		total_tris += int(m["tris"])
		mesh_instances += 1
	for key in groups:
		var g: Array = groups[key]
		if g.size() > 1:
			instancing.append({"key": key, "count": g.size(),
				"tris_each": g[0]["tris"], "members": g})
	# LOD 建议：按三角形数给屏幕空间 visibility_range 阈值（保守，仅数据不改场景）
	var lod: Array = []
	for m in meshes:
		if m.get("multimesh") == true: continue
		var t := int(m["tris"])
		if t >= 1000:
			lod.append({"path": m["path"], "tris": t,
				"suggest_visibility_end": clampf(2000.0 / sqrt(float(t)) * 10.0, 20.0, 400.0)})
	var out := {
		"scenes": paths.size(), "mesh_instances": mesh_instances,
		"total_tris": total_tris, "instancing_groups": instancing,
		"lod_candidates": lod,
		"note": "编译期只读分析；LOD 阈值与 instancing 分组是数据产物，运行时消费待接入",
	}
	var f := FileAccess.open(OUT, FileAccess.WRITE)
	if f != null:
		f.store_string(JSON.stringify(out, "\t"))
		f.close()
	print("[asset-compile-geometry] scenes=%d meshes=%d tris=%d groups=%d lod=%d" % [
		paths.size(), mesh_instances, total_tris, instancing.size(), lod.size()])
	quit()
