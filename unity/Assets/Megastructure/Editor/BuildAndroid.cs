using System;
using System.IO;
using UnityEditor;
using UnityEditor.Build.Reporting;
using UnityEngine;
using UnityEngine.Rendering;

namespace Megastructure.Editor
{
    /// <summary>
    /// 全量 APK 形态的出包入口（取代 Godot 的 --main-pack + Gradle 化构建链）。
    /// 命令行：Unity -batchmode -quit -projectPath unity \
    ///   -executeMethod Megastructure.Editor.BuildAndroid.Build \
    ///   -buildTarget Android -out build/megastructure-unity.apk
    /// </summary>
    public static class BuildAndroid
    {
        [MenuItem("Megastructure/Build Android APK")]
        public static void Build()
        {
            Configure();
            if (!File.Exists(CreateMainScene.ScenePath))
                CreateMainScene.Create();

            string outPath = GetArg("-out") ?? "build/megastructure-unity.apk";
            Directory.CreateDirectory(Path.GetDirectoryName(outPath) ?? ".");
            var options = new BuildPlayerOptions
            {
                scenes = new[] { CreateMainScene.ScenePath },
                locationPathName = outPath,
                target = BuildTarget.Android,
                options = BuildOptions.None
            };
            var report = BuildPipeline.BuildPlayer(options);
            if (report.summary.result != BuildResult.Succeeded)
                throw new Exception("[megastructure] build failed: " + report.summary.result);
            Debug.Log($"[megastructure] APK -> {outPath} ({report.summary.totalSize} bytes)");
        }

        private static void Configure()
        {
            PlayerSettings.productName = "Megastructure (Unity)";
            PlayerSettings.companyName = "DSH";
            PlayerSettings.SetApplicationIdentifier(BuildTargetGroup.Android, "io.dsh.workbuddy");
            PlayerSettings.Android.minSdkVersion = AndroidSdkVersions.AndroidApiLevel23;
            PlayerSettings.Android.targetArchitectures = AndroidArchitecture.ARM64;
            PlayerSettings.SetScriptingBackend(NamedBuildTarget.Android, ScriptingImplementation.IL2CPP);
            PlayerSettings.activeInputHandler = 1; // 1 = Input System Package (New)
            EditorUserBuildSettings.SwitchActiveBuildTarget(BuildTargetGroup.Android, BuildTarget.Android);
            // URP：默认使用项目里的 UniversalRenderPipelineAsset
            GraphicsSettings.defaultRenderPipeline =
                AssetDatabase.LoadAssetAtPath<UnityEngine.Rendering.RenderPipelineAsset>(
                    "Assets/Settings/URP.asset");
        }

        private static string GetArg(string name)
        {
            var args = Environment.GetCommandLineArgs();
            for (int i = 0; i < args.Length - 1; i++)
                if (args[i] == name) return args[i + 1];
            return null;
        }
    }
}
