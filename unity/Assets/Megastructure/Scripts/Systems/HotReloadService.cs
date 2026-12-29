using System;
using System.Collections;
using UnityEngine;
using UnityEngine.AddressableAssets;
using UnityEngine.Networking;
using UnityEngine.ResourceManagement.AsyncOperations;

namespace Megastructure
{
    /// <summary>
    /// 替代 Godot 版 boot.gd + three-watch 的「改一个 .gd 就换画面」链。
    /// IL2CPP/AOT 无法热更脚本，所以拆成两层：
    ///   1) 逻辑/参数热更：18082（或任意静态服务）下发 JSON 配置，运行时轮询 __build
    ///      后重新应用参数；
    ///   2) 资产热更：Addressables 远程 catalog 检查更新，热换角色/场景 prefab。
    /// 这两层都不需要重新出 APK，但「新代码」仍需发版。
    /// </summary>
    public sealed class HotReloadService : MonoBehaviour
    {
        [Header("Config hot reload")]
        public string configBase = "http://127.0.0.1:18082/megastructure/";
        public float pollSeconds = 1.5f;

        private string _build = "";
        private static HotReloadService _instance;

        public static void OpenShortcut(string which)
        {
            if (_instance == null) return;
            _instance.StartCoroutine(_instance.FetchShortcut(which));
        }

        private void Awake() => _instance = this;

        private void Start()
        {
            StartCoroutine(Poll());
            Addressables.InitializeAsync();
        }

        private IEnumerator Poll()
        {
            var wait = new WaitForSeconds(pollSeconds);
            while (true)
            {
                yield return wait;
                using var req = UnityWebRequest.Get(configBase + "__build?t=" + DateTimeOffset.UtcNow.ToUnixTimeMilliseconds());
                yield return req.SendWebRequest();
                if (req.result != UnityWebRequest.Result.Success) continue;
                var text = req.downloadHandler.text.Trim();
                if (text.Length == 0 || text == _build) continue;
                _build = text;
                yield return ApplyConfig();
            }
        }

        private IEnumerator ApplyConfig()
        {
            using var req = UnityWebRequest.Get(configBase + "megastructure-config.json");
            yield return req.SendWebRequest();
            if (req.result != UnityWebRequest.Result.Success) yield break;
            var cfg = JsonUtility.FromJson<WorldConfig>(req.downloadHandler.text);
            if (cfg == null) yield break;
#if UNITY_2023_1_OR_NEWER
            var world = FindFirstObjectByType<MegastructureWorld>();
#else
            var world = FindObjectOfType<MegastructureWorld>();
#endif
            if (world == null) yield break;
            world.grassDistanceCull = cfg.grassDistanceCull > 0 ? cfg.grassDistanceCull : world.grassDistanceCull;
            world.enableFrustumCulling = cfg.frustumCulling;
            // 资产侧：远程 catalog 有新版本时才拉，不重复计费/下载
            var handle = Addressables.CheckForCatalogUpdates(false);
            yield return handle;
            if (handle.Status == AsyncOperationStatus.Succeeded && handle.Result.Count > 0)
                Addressables.UpdateCatalogs(handle.Result, false);
            Addressables.Release(handle);
            Debug.Log($"[megastructure-hot] config applied build={_build}");
        }

        private IEnumerator FetchShortcut(string which)
        {
            // 全量 APK 形态：CLI/3000 按钮改为拉起内置面板 URL，不再依赖 proot 的 18081
            using var req = UnityWebRequest.Get(configBase + "shortcut/" + which);
            yield return req.SendWebRequest();
            Debug.Log($"[megastructure-shortcut] {which} -> {req.result}");
        }

        [Serializable]
        private sealed class WorldConfig
        {
            public float grassDistanceCull;
            public bool frustumCulling;
        }
    }
}
