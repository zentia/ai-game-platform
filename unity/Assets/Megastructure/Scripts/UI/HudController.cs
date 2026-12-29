using UnityEngine;
using UnityEngine.UI;

namespace Megastructure
{
    /// <summary>
    /// 对应 megastructure.gd 的 _camera_and_hud() / _hud()：
    /// fps、动画状态、实测速度、摇杆量、加速档、CLI / 3000 两个常驻快捷按钮。
    /// </summary>
    public sealed class HudController : MonoBehaviour
    {
        public Text diagText;
        public Text stateText;
        public Button cliButton;
        public Button threeKButton;
        public ThirdPersonController player;
        public VirtualJoystick joystick;
        public CharacterAnimation animation;

        private float _accum;
        private int _frames;
        private float _fps;

        private void Start()
        {
            if (cliButton != null) cliButton.onClick.AddListener(() => OpenShortcut("cli"));
            if (threeKButton != null) threeKButton.onClick.AddListener(() => OpenShortcut("3000"));
        }

        private void Update()
        {
            _accum += Time.unscaledDeltaTime;
            _frames++;
            if (_accum >= 0.5f)
            {
                _fps = _frames / _accum;
                _accum = 0f;
                _frames = 0;
            }
            if (diagText != null)
            {
                float speed = player != null ? player.horizontalVelocity.magnitude : 0f;
                float stick = joystick != null ? joystick.Value.magnitude : 0f;
                diagText.text = $"{_fps:0} fps · {speed:0.00} m/s · stick={stick:0.00}";
            }
            if (stateText != null && animation != null)
                stateText.text = animation.CurrentState;
        }

        private static void OpenShortcut(string which)
        {
            // 全量 APK 形态下不再有 18081 CLI Web UI；这里保留按钮语义，
            // 由 HotReloadService 决定是否拉起内置 WebView 或远程面板。
            HotReloadService.OpenShortcut(which);
        }
    }
}
