Shader "Megastructure/ConcreteTriplanar"
{
    Properties
    {
        _ConcreteTex ("Concrete", 2D) = "white" {}
        _Tile ("Tile (meters)", Float) = 8.0
        _Lightmap ("Lightmap", 2D) = "white" {}
        _Facade ("Facade", 2D) = "white" {}
        _BakeExt ("Lightmap extent", Float) = 700.0
    }
    SubShader
    {
        Tags { "RenderType"="Opaque" "RenderPipeline"="UniversalPipeline" }
        Pass
        {
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #pragma multi_compile _ _MAIN_LIGHT_SHADOWS
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Lighting.hlsl"

            TEXTURE2D(_ConcreteTex); SAMPLER(sampler_ConcreteTex);
            TEXTURE2D(_Lightmap);    SAMPLER(sampler_Lightmap);
            TEXTURE2D(_Facade);      SAMPLER(sampler_Facade);
            float _Tile, _BakeExt;

            UNITY_INSTANCING_BUFFER_START(Props)
                UNITY_DEFINE_INSTANCED_PROP(float4, _InstanceColor)
            UNITY_INSTANCING_BUFFER_END(Props)

            struct Attributes
            {
                float4 positionOS : POSITION;
                float3 normalOS   : NORMAL;
                UNITY_VERTEX_INPUT_INSTANCE_ID
            };
            struct Varyings
            {
                float4 positionCS : SV_POSITION;
                float3 positionWS : TEXCOORD0;
                float3 normalWS   : TEXCOORD1;
                float3 color      : TEXCOORD2;
                UNITY_VERTEX_INPUT_INSTANCE_ID
            };

            Varyings vert(Attributes i)
            {
                Varyings o = (Varyings)0;
                UNITY_SETUP_INSTANCE_ID(i);
                UNITY_TRANSFER_INSTANCE_ID(i, o);
                o.positionWS = TransformObjectToWorld(i.positionOS.xyz);
                o.positionCS = TransformWorldToHClip(o.positionWS);
                o.normalWS = TransformObjectToWorldNormal(i.normalOS);
                o.color = UNITY_ACCESS_INSTANCED_PROP(Props, _InstanceColor).rgb;
                return o;
            }

            half4 frag(Varyings i) : SV_Target
            {
                UNITY_SETUP_INSTANCE_ID(i);
                float3 n = abs(normalize(i.normalWS));
                n /= (n.x + n.y + n.z);
                float3 p = i.positionWS / _Tile;
                half3 tri =
                    SAMPLE_TEXTURE2D(_ConcreteTex, sampler_ConcreteTex, p.yz).rgb * n.x +
                    SAMPLE_TEXTURE2D(_ConcreteTex, sampler_ConcreteTex, p.xz).rgb * n.y +
                    SAMPLE_TEXTURE2D(_ConcreteTex, sampler_ConcreteTex, p.xy).rgb * n.z;
                float2 lmUV = (i.positionWS.xz + _BakeExt) / (2.0 * _BakeExt);
                half3 lm = SAMPLE_TEXTURE2D(_Lightmap, sampler_Lightmap, lmUV).rgb;
                half3 col = i.color * tri * lerp(half3(0.78,0.78,0.78), half3(1.10,1.10,1.10), lm.r);
                Light light = GetMainLight(TransformWorldToShadowCoord(i.positionWS));
                col *= lerp(0.92, 1.14, saturate(dot(normalize(i.normalWS), light.direction)) * 0.5 + 0.5);
                col *= light.shadowAttenuation;
                return half4(col, 1);
            }
            ENDHLSL
        }
    }
}
