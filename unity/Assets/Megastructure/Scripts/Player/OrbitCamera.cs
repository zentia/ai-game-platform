using UnityEngine;
using UnityEngine.InputSystem;

namespace Megastructure
{
    /// <summary>对应模板 ControllableCamera.gd 的 GimbalH/GimbalV/Camera3D 双云台 + 缩放。</summary>
    public sealed class OrbitCamera : MonoBehaviour
    {
        public Transform target;
        public float distance = 7f;
        public float minDistance = 2f;
        public float maxDistance = 7f;
        public float heightOffset = 1.6f;
        public float sensitivity = 0.25f;
        public float smoothing = 8f;

        private float _yaw;
        private float _pitch = 12f;
        private int _lookPointer = -1;
        private Vector2 _last;

        private void LateUpdate()
        {
            if (target == null) return;
            HandleLook();
            var rot = Quaternion.Euler(_pitch, _yaw, 0f);
            var wanted = target.position + Vector3.up * heightOffset - rot * Vector3.forward * distance;
            transform.position = Vector3.Lerp(transform.position, wanted, smoothing * Time.deltaTime);
            transform.rotation = Quaternion.LookRotation(
                (target.position + Vector3.up * heightOffset - transform.position).normalized, Vector3.up);
        }

        private void HandleLook()
        {
            var touch = Touchscreen.current;
            if (touch == null) return;
            foreach (var t in touch.touches)
            {
                // 左半屏且非摇杆区域才转镜头（与 MobileControls.gd 的触摸占用判断一致）
                if (t.press.wasPressedThisFrame && t.position.ReadValue().x > Screen.width * 0.4f)
                    _lookPointer = t.touchId.ReadValue();
                if (t.touchId.ReadValue() != _lookPointer) continue;
                var p = t.position.ReadValue();
                if (t.press.wasPressedThisFrame) _last = p;
                else
                {
                    var d = p - _last;
                    _yaw += d.x * sensitivity;
                    _pitch = Mathf.Clamp(_pitch - d.y * sensitivity, -20f, 60f);
                    _last = p;
                }
                if (t.press.wasReleasedThisFrame) _lookPointer = -1;
            }
        }

        public void Zoom(float delta) =>
            distance = Mathf.Clamp(distance + delta, minDistance, maxDistance);
    }
}
