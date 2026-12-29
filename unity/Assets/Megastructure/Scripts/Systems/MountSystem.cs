using UnityEngine;

namespace Megastructure
{
    /// <summary>
    /// 对应 megastructure.gd 的 _mount()/_step_mount()/_apply_rider_pose()：
    /// 坐骑跟随玩家位置、按速度切 idle/trot/gallop、上马把角色抬到鞍座。
    /// Godot 版坐骑是程序化 loft + 3000 glb 双链，Unity 侧直接用 prefab + Animator。
    /// </summary>
    public sealed class MountSystem : MonoBehaviour
    {
        public ThirdPersonController player;
        public GameObject mountPrefab;
        public Animator mountAnimator;
        public float saddleY = 1.9f;

        private GameObject _mount;
        private bool _riding;

        public bool IsRiding => _riding;

        public void Toggle()
        {
            _riding = !_riding;
            if (_riding && _mount == null && mountPrefab != null)
                _mount = Instantiate(mountPrefab);
            if (_mount != null) _mount.SetActive(_riding);
        }

        private void LateUpdate()
        {
            if (!_riding || _mount == null || player == null) return;
            var p = player.transform.position;
            _mount.transform.position = p;
            _mount.transform.rotation = player.transform.rotation;
            if (mountAnimator != null)
                mountAnimator.SetFloat("Speed", player.horizontalVelocity.magnitude);
            // 角色抬到鞍座：Mecanim 的 Humanoid 骨架不需要手工改骨骼姿势
            player.transform.position = p + Vector3.up * saddleY;
        }
    }
}
