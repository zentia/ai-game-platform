using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.UI;
using UnityEngine.InputSystem;

namespace Megastructure
{
    /// <summary>
    /// 对应模板 ui/VirtualThumbStick.gd + MobileControls.gd 的移动摇杆。
    /// 使用 uGUI + IPointerDownHandler，不依赖 Godot 的 Control 节点树。
    /// </summary>
    public sealed class VirtualJoystick : MonoBehaviour, IPointerDownHandler,
        IDragHandler, IPointerUpHandler
    {
        public RectTransform ring;
        public RectTransform indicator;
        public float maxRadius = 150f;
        public float deadZone = 0.08f;

        public Vector2 Value { get; private set; }
        public int TouchId { get; private set; } = -1;

        private Vector2 _origin;

        public void OnPointerDown(PointerEventData e)
        {
            TouchId = e.pointerId;
            _origin = e.position;
            UpdateDrag(e.position);
        }

        public void OnDrag(PointerEventData e)
        {
            if (e.pointerId != TouchId) return;
            UpdateDrag(e.position);
        }

        public void OnPointerUp(PointerEventData e)
        {
            if (e.pointerId != TouchId) return;
            TouchId = -1;
            Value = Vector2.zero;
            if (indicator != null) indicator.anchoredPosition = Vector2.zero;
        }

        private void UpdateDrag(Vector2 p)
        {
            var v = Vector2.ClampMagnitude(p - _origin, maxRadius);
            Value = v.magnitude < deadZone * maxRadius ? Vector2.zero : v / maxRadius;
            if (indicator != null)
                indicator.anchoredPosition = v * (ring != null ? ring.rect.width * 0.5f / maxRadius : 1f);
        }
    }
}
