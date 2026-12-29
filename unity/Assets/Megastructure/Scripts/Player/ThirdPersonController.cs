using UnityEngine;
using UnityEngine.InputSystem;

namespace Megastructure
{
    /// <summary>
    /// 对应 selgesel 模板 Player.gd + states/Running.gd 的核心：
    /// CharacterController 代替 CharacterBody3D.move_and_slide()，
    /// horizontalVelocity 按加速度逼近目标速度，跳跃/蹲/冲刺由 Input System 驱动。
    /// 动画参数交给 CharacterAnimation（Mecanim）而不是手搓 AnimationTree。
    /// </summary>
    [RequireComponent(typeof(CharacterController))]
    public sealed class ThirdPersonController : MonoBehaviour
    {
        [Header("Movement (template Running.gd)")]
        public float moveSpeed = 10f;
        public float sprintSpeed = 14f;
        public float acceleration = 50f;
        public float turnSpeed = 10f;
        public float jumpSpeed = 8f;
        public float gravity = 50f;

        [Header("Input")]
        public VirtualJoystick joystick;
        public OrbitCamera orbitCamera;

        [Header("State")]
        public Vector3 horizontalVelocity { get; private set; }
        public float verticalVelocity { get; private set; }
        public bool IsSprinting { get; private set; }
        public bool IsGrounded => _cc != null && _cc.isGrounded;

        private CharacterController _cc;
        private Transform _cameraTransform;

        private void Awake()
        {
            _cc = GetComponent<CharacterController>();
            _cameraTransform = orbitCamera != null ? orbitCamera.transform : Camera.main.transform;
        }

        private void Update()
        {
            Vector2 stick = joystick != null ? joystick.Value : Vector2.zero;
            IsSprinting = Keyboard.current != null && Keyboard.current.leftShiftKey.isPressed;

            // 与 PlayerState.set_horizontal_movement 一致：摇杆向量转到相机朝向
            var raw = new Vector3(stick.x, 0f, stick.y);
            float camYaw = _cameraTransform != null ? _cameraTransform.eulerAngles.y * Mathf.Deg2Rad : 0f;
            var dir = Quaternion.Euler(0f, camYaw * Mathf.Rad2Deg, 0f) * raw;
            float target = IsSprinting ? sprintSpeed : moveSpeed;
            var wanted = Vector3.ClampMagnitude(dir, 1f) * target;
            horizontalVelocity = Vector3.MoveTowards(horizontalVelocity, wanted, acceleration * Time.deltaTime);

            if (horizontalVelocity.sqrMagnitude > 0.01f)
            {
                var look = Quaternion.LookRotation(horizontalVelocity.normalized, Vector3.up);
                transform.rotation = Quaternion.Slerp(transform.rotation, look, turnSpeed * Time.deltaTime);
            }

            if (_cc.isGrounded)
            {
                verticalVelocity = -0.01f;
                if (Keyboard.current != null && Keyboard.current.spaceKey.wasPressedThisFrame)
                    verticalVelocity = jumpSpeed;
            }
            else verticalVelocity -= gravity * Time.deltaTime;

            _cc.Move((horizontalVelocity + Vector3.up * verticalVelocity) * Time.deltaTime);
        }
    }
}
