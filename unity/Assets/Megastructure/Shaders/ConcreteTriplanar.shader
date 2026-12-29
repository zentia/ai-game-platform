Shader "Megastructure/ConcreteTriplanar"
{
    Properties
    {
        _ConcreteTex ("Concrete", 2D) = "white" {}
        _Tile ("Tile (meters)", Float) = 8.0
        _Lightmap ("Lightmap", 2D) = "white" {}
        _BakeExt ("Lightmap extent", Float) = 700.0
    }
    SubShader
    {
        Tags { "RenderType"="Opaque" }
        Pass
        {
            Tags { "LightMode"="ForwardBase" }
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #pragma multi_compile_fwdbase
            #include "UnityCG.cginc"
            #include "AutoLight.cginc"

            sampler2D _ConcreteTex, _Lightmap;
            float _Tile, _BakeExt;

            UNITY_INSTANCING_BUFFER_START(Props)
                UNITY_DEFINE_INSTANCED_PROP(float4, _InstanceColor)
            UNITY_INSTANCING_BUFFER_END(Props)

            struct appdata { float4 vertex : POSITION; float3 normal : NORMAL; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct v2f
            {
                float4 pos : SV_POSITION;
                float3 wpos : TEXCOORD0;
                float3 wn : TEXCOORD1;
                float3 col : TEXCOORD2;
                UNITY_VERTEX_INPUT_INSTANCE_ID
            };

            v2f vert(appdata v)
            {
                v2f o;
                UNITY_SETUP_INSTANCE_ID(v);
                UNITY_TRANSFER_INSTANCE_ID(v, o);
                o.pos = UnityObjectToClipPos(v.vertex);
                o.wpos = mul(unity_ObjectToWorld, v.vertex).xyz;
                o.wn = UnityObjectToWorldNormal(v.normal);
                o.col = UNITY_ACCESS_INSTANCED_PROP(Props, _InstanceColor).rgb;
                return o;
            }

            fixed4 frag(v2f i) : SV_Target
            {
                UNITY_SETUP_INSTANCE_ID(i);
                float3 n = abs(normalize(i.wn)); n /= (n.x + n.y + n.z);
                float3 p = i.wpos / _Tile;
                fixed3 tri =
                    tex2D(_ConcreteTex, p.yz).rgb * n.x +
                    tex2D(_ConcreteTex, p.xz).rgb * n.y +
                    tex2D(_ConcreteTex, p.xy).rgb * n.z;
                float2 lmUV = (i.wpos.xz + _BakeExt) / (2.0 * _BakeExt);
                fixed3 lm = tex2D(_Lightmap, lmUV).rgb;
                fixed3 c = i.col * tri * lerp(fixed3(0.78,0.78,0.78), fixed3(1.10,1.10,1.10), lm.r);
                c *= lerp(0.92, 1.14, saturate(dot(normalize(i.wn), _WorldSpaceLightPos0.xyz)) * 0.5 + 0.5);
                return fixed4(c, 1);
            }
            ENDCG
        }
    }
}
