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
            // 定制引擎把 Android 支持拆到 UnityEngine/AndroidPlayer，缺少随附的
            // OpenJDK/SDK；允许命令行指定外部工具链，避免依赖 EditorPrefs 手工配置。
            var sdk = GetArg("-androidSdk");
            var jdk = GetArg("-jdk");
            if (!string.IsNullOrEmpty(sdk)) EditorPrefs.SetString("AndroidSdkRoot", sdk);
            if (!string.IsNullOrEmpty(jdk)) EditorPrefs.SetString("JdkPath", jdk);
            PlayerSettings.productName = "Megastructure (Unity)";
            PlayerSettings.companyName = "DSH";
            PlayerSettings.SetApplicationIdentifier(BuildTargetGroup.Android, "io.dsh.workbuddy");
            PlayerSettings.Android.minSdkVersion = AndroidSdkVersions.AndroidApiLevel23;
            PlayerSettings.Android.targetArchitectures = AndroidArchitecture.ARM64;
            PlayerSettings.SetScriptingBackend(BuildTargetGroup.Android, ScriptingImplementation.IL2CPP);
            // Active Input Handling 需在 Editor/PlayerSettings 里设为 Input System Package (New)
            EditorUserBuildSettings.SwitchActiveBuildTarget(BuildTargetGroup.Android, BuildTarget.Android);
            // 定制 Unity 2022.3.5f1 的引用程序集删了 SRP batching API，
            // 官方 URP 包在此引擎上编译不过，因此使用内置渲染管线。
            GraphicsSettings.defaultRenderPipeline = null;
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
