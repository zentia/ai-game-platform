using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.Rendering;
using UnityEngine.UI;
using Megastructure;

namespace Megastructure.Editor
{
    /// <summary>
    /// 在 Editor 下生成 Main 场景，避免手写 .unity YAML。
    /// 菜单：Megastructure/Create Main Scene；也供 BuildAndroid 命令行调用。
    /// </summary>
    public static class CreateMainScene
    {
        public const string ScenePath = "Assets/Scenes/Main.unity";

        [MenuItem("Megastructure/Create Main Scene")]
        public static void Create()
        {
            var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);

            var world = new GameObject("MegastructureWorld").AddComponent<MegastructureWorld>();
            world.unitCube = CreateUnitCube();
            world.concreteMaterial = new Material(Shader.Find("Megastructure/ConcreteTriplanar"));
            world.grassMaterial = new Material(Shader.Find("Megastructure/GrassInstanced"));
            world.grassQuad = CreateGrassQuad();
            SaveMesh(world.unitCube, "Assets/Megastructure/Resources/UnitCube.asset");
            SaveMesh(world.grassQuad, "Assets/Megastructure/Resources/GrassQuad.asset");
            SaveMat(world.concreteMaterial, "Assets/Megastructure/Resources/Concrete.mat");
            SaveMat(world.grassMaterial, "Assets/Megastructure/Resources/Grass.mat");

            // 光照：对应 Godot 的 DirectionalLight3D + 2 splits / 60m
            var sun = new GameObject("Sun").AddComponent<Light>();
            sun.type = LightType.Directional;
            sun.intensity = 1.15f;
            sun.shadows = LightShadows.Soft;
            sun.transform.rotation = Quaternion.Euler(28f, -40f, 0f);
            sun.shadowBias = 0.05f;
            sun.shadowNormalBias = 0.8f;

            // 相机 + 玩家
            var cam = new GameObject("Main Camera", typeof(Camera), typeof(AudioListener));
            cam.tag = "MainCamera";
            var orbit = cam.AddComponent<OrbitCamera>();
            var post = cam.AddComponent<PostFxSettings>();
            post.postMaterial = new Material(Shader.Find("Megastructure/PostProcess"));
            SaveMat(post.postMaterial, "Assets/Megastructure/Resources/PostProcess.mat");

            var player = new GameObject("Player", typeof(CharacterController));
            var cc = player.GetComponent<CharacterController>();
            cc.height = 1.8f; cc.radius = 0.35f; cc.center = new Vector3(0, 0.9f, 0);
            player.transform.position = new Vector3(14f, 0f, -20f);
            var controller = player.AddComponent<ThirdPersonController>();
            orbit.target = player.transform;
            controller.orbitCamera = orbit;

            // uGUI：摇杆 + HUD + CLI/3000 按钮
            var canvasGo = new GameObject("HUD", typeof(Canvas), typeof(CanvasScaler), typeof(GraphicRaycaster));
            var canvas = canvasGo.GetComponent<Canvas>();
            canvas.renderMode = RenderMode.ScreenSpaceOverlay;
            var scaler = canvasGo.GetComponent<CanvasScaler>();
            scaler.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize;
            scaler.referenceResolution = new Vector2(2400, 1080);
            if (FindFirstObjectByTypeSafe<UnityEngine.EventSystems.EventSystem>() == null)
                new GameObject("EventSystem", typeof(UnityEngine.EventSystems.EventSystem),
                    typeof(UnityEngine.InputSystem.UI.InputSystemUIInputModule));

            var ring = MakeRect(canvasGo.transform, "MoveStick", new Vector2(200, 200), new Vector2(400, 400));
            var indicator = MakeRect(ring, "Indicator", Vector2.zero, new Vector2(128, 128));
            indicator.GetComponent<Image>().color = new Color(0, 0.76f, 1f, 0.65f);
            var joystick = ring.gameObject.AddComponent<VirtualJoystick>();
            joystick.ring = ring; joystick.indicator = indicator;
            controller.joystick = joystick;

            var diag = MakeText(canvasGo.transform, "Diag", new Vector2(20, -20));
            var state = MakeText(canvasGo.transform, "State", new Vector2(20, -60));
            var cli = MakeButton(canvasGo.transform, "CLI", new Vector2(-230, -30));
            var threeK = MakeButton(canvasGo.transform, "3000", new Vector2(-120, -30));
            var hud = canvasGo.AddComponent<HudController>();
            hud.diagText = diag; hud.stateText = state;
            hud.cliButton = cli; hud.threeKButton = threeK;
            hud.player = controller; hud.joystick = joystick;

            canvasGo.AddComponent<HotReloadService>();
            canvasGo.AddComponent<NpcSystem>().player = player.transform;
            canvasGo.AddComponent<MountSystem>().player = controller;

            Directory.CreateDirectory("Assets/Scenes");
            EditorSceneManager.SaveScene(scene, ScenePath);
            AssetDatabase.SaveAssets();
            Debug.Log("[megastructure] Main scene created at " + ScenePath);
        }

        private static T FindFirstObjectByTypeSafe<T>() where T : Object
        {
#if UNITY_2023_1_OR_NEWER
            return Object.FindFirstObjectByType<T>();
#else
            return Object.FindObjectOfType<T>();
#endif
        }

        private static Mesh CreateUnitCube()
        {
            var m = new Mesh { name = "UnitCube" };
            m.vertices = new[]
            {
                new Vector3(-.5f,-.5f,-.5f), new Vector3(.5f,-.5f,-.5f), new Vector3(.5f,.5f,-.5f), new Vector3(-.5f,.5f,-.5f),
                new Vector3(-.5f,-.5f,.5f),  new Vector3(.5f,-.5f,.5f),  new Vector3(.5f,.5f,.5f),  new Vector3(-.5f,.5f,.5f)
            };
            m.triangles = new[]
            {
                0,2,1, 0,3,2, 4,5,6, 4,6,7, 0,4,7, 0,7,3,
                1,2,6, 1,6,5, 0,1,5, 0,5,4, 3,7,6, 3,6,2
            };
            m.RecalculateNormals();
            m.RecalculateBounds();
            return m;
        }

        private static Mesh CreateGrassQuad()
        {
            var m = new Mesh { name = "GrassQuad" };
            m.vertices = new[]
            {
                new Vector3(-.5f,0,0), new Vector3(.5f,0,0),
                new Vector3(-.5f,1,0), new Vector3(.5f,1,0)
            };
            m.triangles = new[] { 0, 2, 1, 1, 2, 3 };
            m.RecalculateNormals();
            m.RecalculateBounds();
            return m;
        }

        private static void SaveMesh(Mesh m, string path)
        {
            Directory.CreateDirectory(Path.GetDirectoryName(path));
            AssetDatabase.CreateAsset(m, path);
        }

        private static void SaveMat(Material m, string path)
        {
            Directory.CreateDirectory(Path.GetDirectoryName(path));
            AssetDatabase.CreateAsset(m, path);
        }

        private static RectTransform MakeRect(Transform parent, string name, Vector2 anchored, Vector2 size)
        {
            var go = new GameObject(name, typeof(RectTransform), typeof(Image));
            var rt = go.GetComponent<RectTransform>();
            rt.SetParent(parent, false);
            rt.anchorMin = rt.anchorMax = new Vector2(anchored.x < 0 ? 1 : 0, anchored.y < 0 ? 1 : 0);
            rt.pivot = new Vector2(0.5f, 0.5f);
            rt.anchoredPosition = anchored;
            rt.sizeDelta = size;
            return rt;
        }

        private static Text MakeText(Transform parent, string name, Vector2 pos)
        {
            var go = new GameObject(name, typeof(RectTransform), typeof(Text));
            var rt = go.GetComponent<RectTransform>();
            rt.SetParent(parent, false);
            rt.anchorMin = rt.anchorMax = new Vector2(0, 1);
            rt.anchoredPosition = pos;
            rt.sizeDelta = new Vector2(600, 40);
            var t = go.GetComponent<Text>();
            t.font = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");
            t.fontSize = 22; t.color = Color.white;
            return t;
        }

        private static Button MakeButton(Transform parent, string label, Vector2 pos)
        {
            var go = new GameObject(label, typeof(RectTransform), typeof(Image), typeof(Button));
            var rt = go.GetComponent<RectTransform>();
            rt.SetParent(parent, false);
            rt.anchorMin = rt.anchorMax = new Vector2(1, 1);
            rt.anchoredPosition = pos;
            rt.sizeDelta = new Vector2(100, 60);
            var txt = MakeText(rt, "Label", Vector2.zero);
            txt.text = label;
            txt.alignment = TextAnchor.MiddleCenter;
            txt.rectTransform.anchorMin = txt.rectTransform.anchorMax = new Vector2(0.5f, 0.5f);
            txt.rectTransform.anchoredPosition = Vector2.zero;
            return go.GetComponent<Button>();
        }
    }
}
