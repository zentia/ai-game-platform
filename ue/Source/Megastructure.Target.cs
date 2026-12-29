using UnrealBuildTool;
using System.Collections.Generic;

public class MegastructureTarget : TargetRules
{
	public MegastructureTarget(TargetInfo Target) : base(Target)
	{
		Type = TargetType.Game;
		DefaultBuildSettings = BuildSettingsVersion.V9;
		IncludeOrderVersion = EngineIncludeOrderVersion.Unreal6_0;
		ExtraModuleNames.Add("Megastructure");
	}
}
