Shader "Megastructure/GrassInstanced"
{
    Properties { _Wind ("Wind", Float) = 0.35 }
    SubShader
    {
        Tags { "RenderType"="Opaque" }
        Cull Off
        Pass
        {
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #include "UnityCG.cginc"
            float _Wind;
            UNITY_INSTANCING_BUFFER_START(Props)
                UNITY_DEFINE_INSTANCED_PROP(float4, _InstanceColor)
            UNITY_INSTANCING_BUFFER_END(Props)
            struct appdata { float4 vertex : POSITION; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct v2f { float4 pos : SV_POSITION; float3 col : TEXCOORD0; UNITY_VERTEX_INPUT_INSTANCE_ID };
            v2f vert(appdata v)
            {
                v2f o;
                UNITY_SETUP_INSTANCE_ID(v);
                UNITY_TRANSFER_INSTANCE_ID(v, o);
                float3 w = mul(unity_ObjectToWorld, v.vertex).xyz;
                w.x += sin(_Time.y * 1.6 + w.z * 0.15) * _Wind * v.vertex.y;
                o.pos = UnityWorldToClipPos(w);
                o.col = UNITY_ACCESS_INSTANCED_PROP(Props, _InstanceColor).rgb;
                return o;
            }
            fixed4 frag(v2f i) : SV_Target
            {
                UNITY_SETUP_INSTANCE_ID(i);
                return fixed4(i.col, 1);
            }
            ENDCG
        }
    }
}
