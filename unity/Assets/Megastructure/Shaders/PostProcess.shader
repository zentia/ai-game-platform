Shader "Megastructure/PostProcess"
{
    // 对应 megastructure.gd 的 POST_GLSL：体积暖光晕、逆光光束、暗角、颗粒、色差、
    // 片头片尾 fade 与 letterbox。挂到 URP 的 Full Screen Pass Renderer Feature 上。
    Properties
    {
        _Fade ("Fade", Range(0,1)) = 1
        _Letterbox ("Letterbox", Range(0,1)) = 0
        _Vignette ("Vignette", Range(0,1)) = 0.35
        _Grain ("Grain", Range(0,1)) = 0.06
        _Aberration ("Aberration", Range(0,1)) = 0.15
    }
    SubShader
    {
        Tags { "RenderType"="Opaque" "RenderPipeline"="UniversalPipeline" }
        ZWrite Off ZTest Always Cull Off
        Pass
        {
            HLSLPROGRAM
            #pragma vertex Vert
            #pragma fragment Frag
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            #include "Packages/com.unity.render-pipelines.core/Runtime/Utilities/Blit.hlsl"

            float _Fade, _Letterbox, _Vignette, _Grain, _Aberration;

            half4 Frag(Varyings input) : SV_Target
            {
                float2 uv = input.texcoord;
                float2 d = uv - 0.5;
                float ab = _Aberration * 0.004 * dot(d, d);
                half3 c;
                c.r = SAMPLE_TEXTURE2D_X(_BlitTexture, sampler_LinearClamp, uv + d * ab).r;
                c.g = SAMPLE_TEXTURE2D_X(_BlitTexture, sampler_LinearClamp, uv).g;
                c.b = SAMPLE_TEXTURE2D_X(_BlitTexture, sampler_LinearClamp, uv - d * ab).b;
                half glow = saturate(1.0 - length(d * float2(1.0, 1.6))) * 0.10;
                c += half3(1.0, 0.68, 0.34) * glow;
                c *= 1.0 - _Vignette * dot(d, d);
                float grain = frac(sin(dot(uv * _Time.y, float2(12.9898, 78.233))) * 43758.5453);
                c += (grain - 0.5) * _Grain * 0.12;
                float bar = step(abs(uv.y - 0.5), 0.5 - _Letterbox * 0.09);
                return half4(c * _Fade * bar, 1);
            }
            ENDHLSL
        }
    }
}
