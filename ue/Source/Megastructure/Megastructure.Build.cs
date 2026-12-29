using UnrealBuildTool;

public class Megastructure : ModuleRules
{
	public Megastructure(ReadOnlyTargetRules Target) : base(Target)
	{
		PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;
		PublicDependencyModuleNames.AddRange(new string[]
		{
			"Core", "CoreUObject", "Engine", "InputCore", "EnhancedInput",
			"UMG", "Slate", "SlateCore", "Json", "HTTP"
		});
		PrivateDependencyModuleNames.AddRange(new string[] { });
	}
}
