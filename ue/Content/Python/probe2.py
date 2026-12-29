import unreal
names = ['SkyAtmosphere','SkyLight','DirectionalLight','PostProcessVolume',
 'MaterialExpressionWorldPosition','MaterialExpressionNoise','MaterialExpressionComponentMask',
 'MaterialExpressionMultiply','MaterialExpressionLinearInterpolate','MaterialExpressionPerInstanceCustomData',
 'MaterialExpressionAppendVector','MaterialExpressionConstant3Vector','MaterialExpressionConstant',
 'MaterialExpressionTextureSample','MaterialExpressionPixelNormalWS','MaterialExpressionAbs',
 'MaterialExpressionDotProduct','MaterialExpressionDivide','MaterialExpressionAdd']
for n in names:
    print('[p2]', n, hasattr(unreal, n))
sl = unreal.SkyLight
print('[p2] SkyLightComponent props', [p for p in ['intensity','real_time_capture','source_type','mobility'] ])
