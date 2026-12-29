using UnityEngine;

namespace Megastructure
{
    /// <summary>
    /// 对应模板 Player.tscn 的 AnimationTree（RootState/OnGround/InAir/Jump/Swimming）
    /// 与 states/*.gd 的参数驱动。Unity 侧直接用 Mecanim Animator + Humanoid 骨架：
    /// 角色、蒙皮、动作、状态机都由 Unity 导入管线处理，不再需要本地权重算法。
    /// </summary>
    [RequireComponent(typeof(Animator))]
    public sealed class CharacterAnimation : MonoBehaviour
    {
        public ThirdPersonController controller;
        public Animator animator;

        [Header("Nominal speeds for blend tree")]
        public float walkNominal = 5f;
        public float runNominal = 10f;

        public string CurrentState { get; private set; } = "idle";

        private static readonly int Speed = Animator.StringToHash("Speed");
        private static readonly int Grounded = Animator.StringToHash("Grounded");
        private static readonly int Jump = Animator.StringToHash("Jump");
        private static readonly int Swimming = Animator.StringToHash("Swimming");

        private void Awake()
        {
            if (animator == null) animator = GetComponent<Animator>();
            if (controller == null) controller = GetComponentInParent<ThirdPersonController>();
        }

        private void Update()
        {
            if (animator == null || controller == null) return;
            float v = controller.horizontalVelocity.magnitude;
            animator.SetFloat(Speed, v);
            animator.SetBool(Grounded, controller.IsGrounded);
            animator.SetBool(Swimming, false); // 水体检测由 WaterDetector 接入
            if (!controller.IsGrounded && controller.verticalVelocity > 0f)
                animator.SetTrigger(Jump);
            CurrentState = v >= runNominal * 0.6f ? "run" : v >= 0.5f ? "walk" : "idle";
        }
    }
}
