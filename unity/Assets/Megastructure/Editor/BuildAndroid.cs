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
            var ndk = GetArg("-ndk");
            if (!string.IsNullOrEmpty(ndk))
            {
                // 定制引擎 AndroidPlayer 未附 NDK；用外部工具链路径
                EditorPrefs.SetString("AndroidNDKRoot", ndk);
                EditorPrefs.SetString("AndroidNdkRootR16b", ndk);
                // 2022.3 的检测走 AndroidExternalToolsSettings.ndkPath，用反射避免
                // 对 UnityEditor.Android.Extensions 的编译期引用（定制引擎程序集名不同）
                var t = System.Type.GetType(
                    "UnityEditor.Android.AndroidExternalToolsSettings, UnityEditor.Android.Extensions");
                try { t?.GetProperty("ndkRootPath")?.SetValue(null, ndk); }
                catch (System.Exception ex) { Debug.LogWarning("[megastructure] ndk path: " + ex.InnerException?.Message); }
            }
            PlayerSettings.productName = "Megastructure (Unity)";
            PlayerSettings.companyName = "DSH";
            PlayerSettings.SetApplicationIdentifier(BuildTargetGroup.Android, "io.dsh.workbuddy");
            PlayerSettings.Android.minSdkVersion = AndroidSdkVersions.AndroidApiLevel23;
            // 定制引擎的 Gradle 模板是 AGP 7.1.2（测试到 compileSdk 32），
            // 自动选最高已安装 platform（37）会导致 "Failed to find Platform SDK"
            PlayerSettings.Android.targetSdkVersion = (AndroidSdkVersions)32;
            PlayerSettings.Android.targetArchitectures = AndroidArchitecture.ARM64;
            PlayerSettings.SetScriptingBackend(BuildTargetGroup.Android, ScriptingImplementation.IL2CPP);
            // Active Input Handling 需在 Editor/PlayerSettings 里设为 Input System Package (New)
            EditorUserBuildSettings.SwitchActiveBuildTarget(BuildTargetGroup.Android, BuildTarget.Android);
            // 定制 Unity 2022.3.5f1 的引用程序集删了 SRP batching API，
            // 官方 URP 包在此引擎上编译不过，因此使用内置渲染管线。
            GraphicsSettings.defaultRenderPipeline = null;
        }

        [MenuItem("Megastructure/Dump Android External Tools")]
        public static void DumpTools()
        {
            foreach (var k in new[] { "AndroidNDKRoot", "AndroidNdkRootR16b", "AndroidSdkRoot", "JdkPath",
                         "NdkUseEmbedded", "AndroidNdkUseEmbedded", "AndroidSDKPath", "AndroidNDKPath" })
                Debug.Log($"[tools] EditorPrefs {k} = '{EditorPrefs.GetString(k)}' / bool {EditorPrefs.GetBool(k, false)}");
            var t = System.Type.GetType("UnityEditor.Android.AndroidExternalToolsSettings, UnityEditor.Android.Extensions");
            Debug.Log("[tools] type=" + (t == null ? "null" : t.FullName));
            if (t == null) return;
            foreach (var pi in t.GetProperties(System.Reflection.BindingFlags.Public | System.Reflection.BindingFlags.Static))
            {
                object v = null;
                try { v = pi.GetValue(null); } catch { }
                Debug.Log($"[tools] {pi.Name} = '{v}'");
            }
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
