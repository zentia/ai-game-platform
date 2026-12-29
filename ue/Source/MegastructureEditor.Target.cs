using UnrealBuildTool;
using System.Collections.Generic;

public class MegastructureEditorTarget : TargetRules
{
	public MegastructureEditorTarget(TargetInfo Target) : base(Target)
	{
		Type = TargetType.Editor;
		DefaultBuildSettings = BuildSettingsVersion.V9;
		IncludeOrderVersion = EngineIncludeOrderVersion.Unreal6_0;
		ExtraModuleNames.Add("Megastructure");
	}
}
