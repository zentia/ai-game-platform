using System.Collections.Generic;
using UnityEngine;

namespace Megastructure
{
    /// <summary>
    /// 对应 megastructure.gd 的 _spawn_npcs()/_step_npcs()/_update_halos()：
    /// 站街 NPC 用 prefab 实例化，按 NPC_CULL_R 做距离剔除并停掉 Animator，
    /// 名牌只在近处显示。Godot 版「一份 GLB 解析结果 duplicate(0) 六棵 AnimationTree」
    /// 的相位问题在 Unity 里由各自 Animator 状态机自然解决。
    /// </summary>
    public sealed class NpcSystem : MonoBehaviour
    {
        public GameObject npcPrefab;
        public Transform player;
        public int count = 6;
        public float cullRadius = 150f;
        public float talkRadius = 3.5f;

        private readonly List<Npc> _npcs = new();

        private sealed class Npc
        {
            public GameObject Root;
            public Animator Animator;
            public GameObject Label;
            public float Phase;
        }

        private void Start()
        {
            for (int i = 0; i < count; i++)
            {
                var go = Instantiate(npcPrefab);
                go.transform.SetParent(transform, false);
                go.transform.position = new Vector3(-18f + i * 7f, 0f, 12f + i * 2f);
                var n = new Npc
                {
                    Root = go,
                    Animator = go.GetComponentInChildren<Animator>(),
                    Phase = i * 0.37f,
                    Label = go.transform.Find("Label")?.gameObject
                };
                _npcs.Add(n);
            }
        }

        private void Update()
        {
            if (player == null) return;
            foreach (var n in _npcs)
            {
                float d = Vector3.Distance(player.position, n.Root.transform.position);
                bool visible = d < cullRadius;
                if (n.Root.activeSelf != visible) n.Root.SetActive(visible);
                if (!visible) continue;
                if (n.Animator != null)
                {
                    n.Animator.enabled = true;
                    n.Animator.SetFloat("Phase", n.Phase);
                }
                if (n.Label != null) n.Label.SetActive(d < talkRadius * 4f);
            }
        }
    }
}
