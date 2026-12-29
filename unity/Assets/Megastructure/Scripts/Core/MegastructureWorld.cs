using System;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.Rendering;

namespace Megastructure
{
    /// <summary>
    /// 对应 megastructure.gd 的 _world/_ground/_megastructure/_arc/_wall/_emit_grass_instances。
    /// 430m 巨构、退台、竖肋、凹廊横带、窗格矩阵、裙房扶壁、无限墙与 72 根柱列、
    /// 巨环、8000 株草，全部按 XZ 分块做 GPU instancing 并参与视锥/距离剔除。
    /// </summary>
    [ExecuteAlways]
    public sealed class MegastructureWorld : MonoBehaviour
    {
        [Header("Assets")]
        public Mesh unitCube;
        public Material concreteMaterial;
        public Material grassMaterial;
        public Mesh grassQuad;

        [Header("Culling")]
        public float chunkSize = 100f;
        public float grassDistanceCull = 120f;
        public bool enableFrustumCulling = true;

        [Header("Generated")]
        [SerializeField] private int boxCount;
        [SerializeField] private int chunkCount;
        [SerializeField] private int grassCount;

        private readonly List<InstanceBatch> _batches = new();
        private InstanceBatch _grass;
        private readonly Plane[] _frustum = new Plane[6];
        private Camera _mainCamera;
        private readonly List<BoxCollider> _colliders = new();

        public IReadOnlyList<BoxCollider> Colliders => _colliders;

        private void OnEnable() => Build();

        private void OnDisable() => Clear();

        [ContextMenu("Rebuild world")]
        public void Build()
        {
            Clear();
            _mainCamera = Camera.main;
            var rng = new System.Random(7731);
            var concrete = new InstanceBatch(unitCube, concreteMaterial, chunkSize);

            EmitMegastructure(concrete, rng);
            EmitArc(concrete);
            EmitWall(concrete);
            EmitGround(concrete);
            concrete.Bake();
            _batches.Add(concrete);
            boxCount = concrete.Count;
            chunkCount = concrete.ChunkCount;

            // 与 Godot 版 _tpc_colliders() 同思路：只给玩家高度带内的实例建物理盒
            BuildColliders(concrete);

            _grass = new InstanceBatch(grassQuad, grassMaterial, chunkSize);
            EmitGrass(_grass, rng);
            _grass.Bake();
            grassCount = _grass.Count;
        }

        private static BoxItem Item(Vector3 p, Vector3 s, Color c,
            Quaternion q = default) => new()
        {
            Position = p, Scale = s,
            Rotation = q == default ? Quaternion.identity : q,
            Color = c
        };

        private static Color Concrete = new(0.42f, 0.43f, 0.45f, 1f);

        private void EmitMegastructure(InstanceBatch b, System.Random rng)
        {
            const float front = MegastructureConstants.Front;
            for (int s = 0; s < MegastructureConstants.Seg; s++)
            {
                float cx = -MegastructureConstants.BodyW * 0.5f + (s + 0.5f) * MegastructureConstants.SegW;
                float hh = MegastructureConstants.BodyH *
                           (0.52f + 0.48f * Mathf.Sin(Mathf.PI * (s + 0.5f) / MegastructureConstants.Seg));
                var baseCol = Concrete * (float)(0.82 + rng.NextDouble() * 0.26);
                b.Add(Item(new Vector3(cx, hh * 0.5f, MegastructureConstants.BodyZ),
                    new Vector3(MegastructureConstants.SegW - 2f, hh, MegastructureConstants.BodyD), baseCol));

                for (int k = 0; k < 3; k++)
                {
                    float ky = hh + (k + 0.5f) * 11f;
                    float kw = MegastructureConstants.SegW * (0.78f - k * 0.20f);
                    float kd = MegastructureConstants.BodyD * (0.80f - k * 0.16f);
                    b.Add(Item(new Vector3(cx, ky, MegastructureConstants.BodyZ),
                        new Vector3(kw, 11f, kd), baseCol * (0.90f + 0.04f * k)));
                }

                const int ribs = 18;
                for (int r = 0; r < ribs; r++)
                {
                    float rx = cx - MegastructureConstants.SegW * 0.5f +
                               (r + 0.5f) * MegastructureConstants.SegW / ribs;
                    b.Add(Item(new Vector3(rx, hh * 0.5f, front + 1.2f),
                        new Vector3(2.6f, hh, 5f), baseCol * 0.80f));
                }

                int bands = (int)(hh / 26f);
                for (int k = 1; k < bands; k++)
                    b.Add(Item(new Vector3(cx, k * 26f, front + 2f),
                        new Vector3(MegastructureConstants.SegW, 2.2f, 4f), baseCol * 0.55f));

                const int cols = 22;
                int rows = (int)(hh / 16f);
                for (int c = 0; c < cols; c++)
                for (int r = 0; r < rows; r++)
                {
                    float wx = cx - MegastructureConstants.SegW * 0.5f +
                               (c + 0.5f) * MegastructureConstants.SegW / cols;
                    float wy = 9f + r * 16f;
                    if (wy > hh - 8f) continue;
                    double u = rng.NextDouble();
                    var col = new Color(0.035f, 0.045f, 0.055f, 1f);
                    if (u > 0.985) col = new Color(1.40f, 0.78f, 0.36f, 1f);
                    else if (u > 0.94) col = new Color(0.085f, 0.095f, 0.105f, 1f);
                    b.Add(Item(new Vector3(wx, wy, front + 1.5f),
                        new Vector3(MegastructureConstants.SegW / cols * 0.42f, 6.4f, 1.2f), col));
                }

                b.Add(Item(new Vector3(cx + MegastructureConstants.SegW * 0.5f, hh * 0.5f, front + 1f),
                    new Vector3(3.2f, hh, 3f), new Color(0.055f, 0.062f, 0.068f, 1f)));
            }

            for (int s = 0; s < MegastructureConstants.Seg; s++)
            {
                float cx = -MegastructureConstants.BodyW * 0.5f + (s + 0.5f) * MegastructureConstants.SegW;
                b.Add(Item(new Vector3(cx, 4f, front + 34f),
                    new Vector3(MegastructureConstants.SegW * 0.92f, 8f, 70f), Concrete * 0.72f));
                for (int k = 0; k < 4; k++)
                {
                    float bx = cx - MegastructureConstants.SegW * 0.5f +
                               (k + 0.5f) * MegastructureConstants.SegW / 4f;
                    b.Add(Item(new Vector3(bx, 24f, front + 12f),
                        new Vector3(9f, 48f, 24f), Concrete * 0.66f));
                }
            }
        }

        private void EmitArc(InstanceBatch b)
        {
            var center = new Vector3(220f, -190f, -1750f);
            const float radius = 980f;
            const int n = 72;
            for (int i = 0; i < n; i++)
            {
                float a = Mathf.PI * (0.12f + 0.76f * i / (n - 1));
                var p = center + new Vector3(Mathf.Cos(a) * radius, Mathf.Sin(a) * radius, 0);
                var tangent = new Vector3(-Mathf.Sin(a), Mathf.Cos(a), 0);
                var q = Quaternion.FromToRotation(Vector3.forward, tangent);
                var c = Color.Lerp(new Color(0.19f, 0.215f, 0.240f, 1f),
                    new Color(0.44f, 0.365f, 0.285f, 1f), i / (float)n);
                b.Add(Item(p, new Vector3(radius * Mathf.PI * 0.76f / n * 1.06f, 26f, 42f), c, q));
                if (i % 3 == 0)
                    b.Add(Item(p - new Vector3(Mathf.Cos(a), Mathf.Sin(a), 0) * 30f,
                        new Vector3(4f, 74f, 46f), new Color(0.13f, 0.15f, 0.16f, 1f), q));
            }
        }

        private void EmitWall(InstanceBatch b)
        {
            b.Add(Item(new Vector3(0, 13f, -70f), new Vector3(2600f, 26f, 14f), Concrete * 0.70f));
            for (int i = 0; i < 72; i++)
            {
                float x = -1300f + i * 36f;
                b.Add(Item(new Vector3(x, 16f, -70f), new Vector3(7f, 32f, 20f), Concrete * 0.86f));
                if (i % 6 == 0)
                    b.Add(Item(new Vector3(x, 33.5f, -70f), new Vector3(2.2f, 1.6f, 2.2f),
                        new Color(1.1f, 0.72f, 0.38f, 1f)));
            }
        }

        private void EmitGround(InstanceBatch b)
        {
            // 荒原地面：Godot 版是一个 6000×4×6000 的盒子 + 程序化草纹理
            b.Add(Item(new Vector3(0, -2.1f, -600f), new Vector3(6000f, 4f, 6000f),
                new Color(0.22f, 0.27f, 0.15f, 1f)));
        }

        /// <summary>
        /// 细粒度碰撞：只给与玩家站立高度带相交的实例建 BoxCollider，
        /// 与 Godot 版 _tpc_colliders() 的 248 个 box 同一筛选规则。
        /// Unity 用 MeshCollider(shared, concave) 也可，但 BoxCollider 对
        /// CharacterController 更稳且可逐块做物理层裁剪。
        /// </summary>
        private void BuildColliders(InstanceBatch b)
        {
            var go = new GameObject("BuildingColliders");
            go.transform.SetParent(transform, false);
            go.isStatic = true;
            // 由生成器重新遍历一遍实例，筛高度带
            foreach (var item in b.GetBandItems(MegastructureConstants.ColliderBandLo,
                         MegastructureConstants.ColliderBandHi))
            {
                var child = new GameObject("Collider");
                child.transform.SetParent(go.transform, false);
                child.transform.SetPositionAndRotation(item.Position, item.Rotation);
                child.transform.localScale = item.Scale;
                var col = child.AddComponent<BoxCollider>();
                col.size = Vector3.one;
                _colliders.Add(col);
            }
        }

        private void EmitGrass(InstanceBatch b, System.Random rng)
        {
            for (int i = 0; i < MegastructureConstants.VegGrassN; i++)
            {
                float x = (float)(rng.NextDouble() * 1400.0 - 700.0);
                float z = (float)(rng.NextDouble() * 1400.0 - 700.0);
                float h = 0.6f + (float)rng.NextDouble() * 0.9f;
                var c = Color.Lerp(new Color(0.20f, 0.32f, 0.10f, 1f),
                    new Color(0.42f, 0.50f, 0.16f, 1f), (float)rng.NextDouble());
                b.Add(Item(new Vector3(x, h * 0.5f, z), new Vector3(0.5f, h, 0.5f), c));
            }
        }

        private void LateUpdate()
        {
            if (_mainCamera == null) _mainCamera = Camera.main;
            if (_mainCamera == null) return;
            Plane[] planes = null;
            if (enableFrustumCulling)
            {
                GeometryUtility.CalculateFrustumPlanes(_mainCamera, _frustum);
                planes = _frustum;
            }
            foreach (var b in _batches) b.Render(_mainCamera.transform.position, planes);
            _grass?.Render(_mainCamera.transform.position, planes, grassDistanceCull);
        }

        private void Clear()
        {
            _batches.Clear();
            _colliders.Clear();
            _grass = null;
            var old = transform.Find("BuildingColliders");
            if (old != null) DestroyImmediate(old.gameObject);
        }
    }
}
