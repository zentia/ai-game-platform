Shader "Megastructure/PostProcess"
{
    // 内置管线：挂 PostFxSettings.OnRenderImage()，用 Graphics.Blit 做全屏后期。
    Properties
    {
        _MainTex ("Base", 2D) = "white" {}
        _Fade ("Fade", Range(0,1)) = 1
        _Letterbox ("Letterbox", Range(0,1)) = 0
        _Vignette ("Vignette", Range(0,1)) = 0.35
        _Grain ("Grain", Range(0,1)) = 0.06
        _Aberration ("Aberration", Range(0,1)) = 0.15
    }
    SubShader
    {
        ZWrite Off ZTest Always Cull Off
        Pass
        {
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #include "UnityCG.cginc"
            sampler2D _MainTex;
            float _Fade, _Letterbox, _Vignette, _Grain, _Aberration;
            struct appdata { float4 vertex : POSITION; float2 uv : TEXCOORD0; };
            struct v2f { float4 pos : SV_POSITION; float2 uv : TEXCOORD0; };
            v2f vert(appdata v) { v2f o; o.pos = UnityObjectToClipPos(v.vertex); o.uv = v.uv; return o; }
            fixed4 frag(v2f i) : SV_Target
            {
                float2 uv = i.uv, d = uv - 0.5;
                float ab = _Aberration * 0.004 * dot(d, d);
                fixed3 c;
                c.r = tex2D(_MainTex, uv + d * ab).r;
                c.g = tex2D(_MainTex, uv).g;
                c.b = tex2D(_MainTex, uv - d * ab).b;
                c += fixed3(1.0, 0.68, 0.34) * saturate(1.0 - length(d * float2(1,1.6))) * 0.10;
                c *= 1.0 - _Vignette * dot(d, d);
                float g = frac(sin(dot(uv * _Time.y, float2(12.9898, 78.233))) * 43758.5453);
                c += (g - 0.5) * _Grain * 0.12;
                float bar = step(abs(uv.y - 0.5), 0.5 - _Letterbox * 0.09);
                return fixed4(c * _Fade * bar, 1);
            }
            ENDCG
        }
    }
}
