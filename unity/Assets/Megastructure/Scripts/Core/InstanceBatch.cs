using System.Collections.Generic;
using UnityEngine;
using UnityEngine.Rendering;

namespace Megastructure
{
    /// <summary>
    /// 对应 Godot 的 _emit() + MultiMesh：一批同网格同材质的实例，一次 draw call。
    /// 与 Godot 版不同的是这里显式做了「按空间分块」，让 Unity 的每批
    /// Graphics.DrawMeshInstanced 自带 Bounds 参与视锥剔除（Godot 的 MultiMesh
    /// 是全场一个 AABB，等于没有实例级剔除 —— 换成 Unity 的主要收益之一）。
    /// 每实例颜色走 MaterialPropertyBlock 的 instanced 数组，shader 里用
    /// UNITY_DEFINE_INSTANCED_PROP(float4, _InstanceColor) 读取。
    /// </summary>
    public struct BoxItem
    {
        public Vector3 Position;
        public Vector3 Scale;
        public Quaternion Rotation;
        public Color Color;
    }

    public sealed class InstanceBatch
    {
        private readonly List<BoxItem> _items = new();
        private readonly Dictionary<Vector2Int, List<BoxItem>> _chunks = new();
        private readonly Dictionary<Vector2Int, Matrix4x4[]> _matrices = new();
        private readonly Dictionary<Vector2Int, Vector4[]> _colors = new();
        private readonly Dictionary<Vector2Int, Bounds> _bounds = new();
        private readonly MaterialPropertyBlock _mpb = new();
        private readonly Material _material;
        private readonly Mesh _mesh;
        private readonly float _chunkSize;

        public int Count => _items.Count;
        public int ChunkCount => _chunks.Count;
        public IReadOnlyDictionary<Vector2Int, Bounds> Bounds => _bounds;

        /// <summary>返回与指定世界高度带相交的实例，用于细粒度物理碰撞体筛选。</summary>
        public IEnumerable<BoxItem> GetBandItems(float lo, float hi)
        {
            foreach (var it in _items)
            {
                var basis = Matrix4x4.TRS(it.Position, it.Rotation, it.Scale);
                float hy = 0.5f * (Mathf.Abs(basis.m01) + Mathf.Abs(basis.m11) + Mathf.Abs(basis.m21));
                if (it.Position.y + hy < lo || it.Position.y - hy > hi) continue;
                yield return it;
            }
        }

        public InstanceBatch(Mesh mesh, Material material, float chunkSize = 100f)
        {
            _mesh = mesh;
            _material = material;
            _chunkSize = chunkSize;
        }

        public void Add(in BoxItem item) => _items.Add(item);

        /// <summary>按 XZ 网格分块并预生成矩阵/颜色数组；只在启动或内容变更时调用。</summary>
        public void Bake()
        {
            _chunks.Clear();
            _matrices.Clear();
            _colors.Clear();
            _bounds.Clear();
            foreach (var it in _items)
            {
                var key = new Vector2Int(
                    Mathf.FloorToInt(it.Position.x / _chunkSize),
                    Mathf.FloorToInt(it.Position.z / _chunkSize));
                if (!_chunks.TryGetValue(key, out var list))
                {
                    list = new List<BoxItem>();
                    _chunks[key] = list;
                }
                list.Add(it);
            }
            foreach (var kv in _chunks)
            {
                var list = kv.Value;
                var m = new Matrix4x4[list.Count];
                var c = new Vector4[list.Count];
                var b = new Bounds(list[0].Position, Vector3.zero);
                for (int i = 0; i < list.Count; i++)
                {
                    var it = list[i];
                    m[i] = Matrix4x4.TRS(it.Position, it.Rotation, it.Scale);
                    c[i] = new Vector4(it.Color.r, it.Color.g, it.Color.b, it.Color.a);
                    b.Encapsulate(new Bounds(it.Position, it.Scale));
                }
                // 放大一点，避免旋转实例在边界被过早剔除
                b.Expand(2f);
                _matrices[kv.Key] = m;
                _colors[kv.Key] = c;
                _bounds[kv.Key] = b;
            }
        }

        /// <summary>每帧提交可见分块；distanceCull <= 0 表示不按距离剔除。</summary>
        public void Render(Vector3 cameraPosition, Plane[] frustum, float distanceCull = 0f)
        {
            foreach (var kv in _matrices)
            {
                var b = _bounds[kv.Key];
                if (distanceCull > 0f &&
                    Vector3.Distance(cameraPosition, b.ClosestPoint(cameraPosition)) > distanceCull)
                    continue;
                if (frustum != null && !GeometryUtility.TestPlanesAABB(frustum, b))
                    continue;

                var matrices = kv.Value;
                int done = 0;
                while (done < matrices.Length)
                {
                    int n = Mathf.Min(MegastructureConstants.InstancingBatchLimit, matrices.Length - done);
                    _mpb.Clear();
                    var colors = _colors[kv.Key];
                    if (done == 0 && n == colors.Length)
                    {
                        _mpb.SetVectorArray("_InstanceColor", colors);
                    }
                    else
                    {
                        var slice = new Vector4[n];
                        System.Array.Copy(colors, done, slice, 0, n);
                        _mpb.SetVectorArray("_InstanceColor", slice);
                    }
                    var sliceM = new Matrix4x4[n];
                    System.Array.Copy(matrices, done, sliceM, 0, n);
                    Graphics.DrawMeshInstanced(_mesh, 0, _material, sliceM, n, _mpb,
                        ShadowCastingMode.Off, true, 0, null, LightProbeUsage.Off, null);
                    done += n;
                }
            }
        }
    }
}
