extends SceneTree
"""把 scripts/capture-walking-block.mjs 的中间文件转成 Godot ArrayMesh .res。

    Godot_v4.3-stable_linux.arm64 --headless --path three/walking-block/native \
        --script scripts/wb-import-capture.gd -- --input=build/wb-walking-block.bin [--compress]

生成的 .res 直接进 pck，运行时 load() 即可，无需在手机上解析几十 MB 顶点。
"""

func _init() -> void:
	var input := "build/wb-walking-block.bin"
	var compress := false
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--input="):
			input = a.substr(8)
		elif a == "--compress":
			compress = true
	var f := FileAccess.open(input, FileAccess.READ)
	# --path 指向 native 子工程时相对路径会按 res:// 解析，补一次仓库根目录的尝试
	if f == null and not input.is_absolute_path():
		var root := ProjectSettings.globalize_path("res://").path_join("../../..")
		f = FileAccess.open(root.path_join(input), FileAccess.READ)
	if f == null:
		push_error("打不开 " + input)
		quit(1)
		return
	var d := f.get_buffer(f.get_length())
	f.close()
	var off := 0
	if d.slice(0, 4).get_string_from_ascii() != "WBG1":
		push_error("不是 WBG1 格式")
		quit(1)
		return
	off = 4
	var count := d.decode_u32(off); off += 4
	for _i in range(count):
		var nl := d.decode_u8(off); off += 1
		var name := d.slice(off, off + nl).get_string_from_ascii(); off += nl
		var flags := d.decode_u8(off); off += 1
		var nv := d.decode_u32(off); off += 4
		var ni := d.decode_u32(off); off += 4
		var pos := _floats(d, off, nv * 3); off += nv * 12
		var nor := _floats(d, off, nv * 3); off += nv * 12
		var col := _floats(d, off, nv * 3); off += nv * 12
		var idx := d.slice(off, off + ni * 4).to_int32_array(); off += ni * 4
		var v := PackedVector3Array(); v.resize(nv)
		var n := PackedVector3Array(); n.resize(nv)
		var c := PackedColorArray(); c.resize(nv)
		for k in range(nv):
			v[k] = Vector3(pos[3 * k], pos[3 * k + 1], pos[3 * k + 2])
			n[k] = Vector3(nor[3 * k], nor[3 * k + 1], nor[3 * k + 2])
			c[k] = Color(col[3 * k], col[3 * k + 1], col[3 * k + 2])
		var mesh := ArrayMesh.new()
		var arr := []
		arr.resize(Mesh.ARRAY_MAX)
		arr[Mesh.ARRAY_VERTEX] = v
		arr[Mesh.ARRAY_NORMAL] = n
		arr[Mesh.ARRAY_COLOR] = c
		arr[Mesh.ARRAY_INDEX] = idx
		var fmt := 0
		# 压缩属性会把顶点色量化成 8-bit UNORM（>1 的 HDR 暖光会被截断），只给 lit 组用
		if compress and flags == 2:
			fmt = Mesh.ARRAY_FLAG_COMPRESS_ATTRIBUTES
		mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arr, [], {}, fmt)
		var dest := "res://wb_%s.res" % name
		var e := ResourceSaver.save(mesh, dest)
		print(dest, " verts=", nv, " tris=", ni / 3, " flags=", flags, " compress=", fmt, " err=", e)
		if e != OK:
			quit(1)
			return
	print("size=", off, "/", d.size())
	quit()

func _floats(d: PackedByteArray, off: int, n: int) -> PackedFloat32Array:
	return d.slice(off, off + n * 4).to_float32_array()
