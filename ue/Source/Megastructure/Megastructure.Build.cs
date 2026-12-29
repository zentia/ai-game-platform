using UnrealBuildTool;

public class Megastructure : ModuleRules
{
	public Megastructure(ReadOnlyTargetRules Target) : base(Target)
	{
		PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;
		// 让 "World/..."、"Character/..." 这类模块内相对 include 可解析
		PublicIncludePaths.Add(ModuleDirectory);
		PublicDependencyModuleNames.AddRange(new string[]
		{
			"Core", "CoreUObject", "Engine", "InputCore", "EnhancedInput",
			"UMG", "Slate", "SlateCore", "Json", "HTTP", "ALS", "Foothold"
		});
		PrivateDependencyModuleNames.AddRange(new string[] { });
	}
}
