namespace Megastructure
{
    /// <summary>
    /// megastructure.gd 常量的 1:1 映射。单位、比例、种子都保持不变，
    /// 保证 Godot 版与 Unity 版生成的是同一张地图（便于逐项对照验收）。
    /// </summary>
    public static class MegastructureConstants
    {
        public const float BodyW = 900.0f;
        public const float BodyH = 430.0f;
        public const float BodyD = 170.0f;
        public const float BodyZ = -260.0f;
        public const int Seg = 7;
        public const float SegW = BodyW / (float)Seg;
        public const float Front = BodyZ + BodyD * 0.5f;

        public const float Duration = 64.0f;
        public const int VegGrassN = 8000;
        public const int BakeN = 256;
        public const float BakeExt = 700.0f;
        public const float BakeH = 512.0f;

        public const float NpcCullR = 150.0f;
        public const float IdleSpeed = 0.12f;
        public const float WalkNominal = 1.6f;
        public const float RunNominal = 2.9f;

        // 模板控制器（selgesel Running.gd）的实际速度尺度
        public const float TpcRunSpeed = 10.0f;
        public const float TpcSprintSpeed = 14.0f;
        public const float TpcAcceleration = 50.0f;

        // 物理：与 Godot 版 _tpc_colliders() 一致
        public const float ColliderBandLo = -0.1f;
        public const float ColliderBandHi = 2.6f;
        public const int InstancingBatchLimit = 1023;
    }
}
