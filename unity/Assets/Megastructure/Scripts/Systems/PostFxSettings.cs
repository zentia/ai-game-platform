using UnityEngine;

namespace Megastructure
{
    /// <summary>内置渲染管线的全屏后期入口，对应 Godot 版 POST_GLSL。</summary>
    [RequireComponent(typeof(Camera))]
    public sealed class PostFxSettings : MonoBehaviour
    {
        public Material postMaterial;
        [Range(0, 1)] public float fade = 1f;
        [Range(0, 1)] public float letterbox = 0f;

        private void OnRenderImage(RenderTexture src, RenderTexture dst)
        {
            if (postMaterial == null) { Graphics.Blit(src, dst); return; }
            postMaterial.SetFloat("_Fade", fade);
            postMaterial.SetFloat("_Letterbox", letterbox);
            Graphics.Blit(src, dst, postMaterial);
        }
    }
}
