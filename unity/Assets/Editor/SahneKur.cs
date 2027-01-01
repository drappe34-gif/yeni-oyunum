using System.Linq;
using Cinemachine;
using UnityEditor;
using UnityEditor.Animations;
using UnityEditor.SceneManagement;
using UnityEngine;

namespace Eryndor
{
    public static class SahneKur
    {
        const string FBX = "Assets/Art/KizilTilki.fbx";

        [MenuItem("Eryndor/Sahne Kur")]
        static void Kur()
        {
            var sahne = EditorSceneManager.NewScene(NewSceneSetup.DefaultGameObjects);
            Blok("Zemin", PrimitiveType.Cube, new Vector3(0, -.5f, 0), new Vector3(40, 1, 40));
            Blok("Tapinak", PrimitiveType.Cube, new Vector3(0, 3, 18), new Vector3(12, 6, 3));
            Blok("Selale", PrimitiveType.Cube, new Vector3(10, 4, 18), new Vector3(3, 10, .5f));
            for (int i = -3; i <= 3; i++)
                Blok("Sutun", PrimitiveType.Cylinder, new Vector3(i * 2, 2, 15), new Vector3(.6f, 2, .6f));

            var oyuncu = new GameObject("KizilTilki", typeof(CharacterController), typeof(TilkiKontrol));
            var cc = oyuncu.GetComponent<CharacterController>();
            cc.center = Vector3.up; cc.height = 2;
            var model = AssetDatabase.LoadAssetAtPath<GameObject>(FBX);
            var gorsel = model ? (GameObject)PrefabUtility.InstantiatePrefab(model)
                               : GameObject.CreatePrimitive(PrimitiveType.Capsule);
            gorsel.transform.SetParent(oyuncu.transform, false);
            if (!model) { Object.DestroyImmediate(gorsel.GetComponent<Collider>()); gorsel.transform.localPosition = Vector3.up; }
            else (gorsel.GetComponent<Animator>() ?? gorsel.AddComponent<Animator>()).runtimeAnimatorController = Denetleyici();

            var boss = Blok("KadimMuhafiz", PrimitiveType.Sphere, new Vector3(0, 1.5f, 10), Vector3.one * 3);
            boss.AddComponent<Boss>();
            boss.GetComponent<Can>().max = 400;

            Camera.main.gameObject.AddComponent<CinemachineBrain>();
            var vc = new GameObject("VCam").AddComponent<CinemachineVirtualCamera>();
            vc.Follow = oyuncu.transform; vc.LookAt = oyuncu.transform;
            var tp = vc.AddCinemachineComponent<CinemachineTransposer>();
            tp.m_BindingMode = CinemachineTransposer.BindingMode.WorldSpace;
            tp.m_FollowOffset = new Vector3(0, 6, -9);
            vc.AddCinemachineComponent<CinemachineComposer>();

            if (!AssetDatabase.IsValidFolder("Assets/Scenes")) AssetDatabase.CreateFolder("Assets", "Scenes");
            EditorSceneManager.SaveScene(sahne, "Assets/Scenes/SelaleTapinagi.unity");
            EditorBuildSettings.scenes = new[] { new EditorBuildSettingsScene("Assets/Scenes/SelaleTapinagi.unity", true) };
        }

        static GameObject Blok(string ad, PrimitiveType t, Vector3 yer, Vector3 olcek)
        {
            var g = GameObject.CreatePrimitive(t);
            g.name = ad; g.transform.position = yer; g.transform.localScale = olcek;
            return g;
        }

        static AnimatorController Denetleyici()
        {
            var c = AnimatorController.CreateAnimatorControllerAtPath("Assets/Art/Tilki.controller");
            var klipler = AssetDatabase.LoadAllAssetsAtPath(FBX).OfType<AnimationClip>()
                .Where(k => !k.name.StartsWith("__")).ToArray();
            AnimationClip Bul(string ad) => klipler.FirstOrDefault(k => k.name.Split('|').Last() == ad);
            var m = c.layers[0].stateMachine;
            c.AddParameter("Speed", AnimatorControllerParameterType.Float);
            var idle = m.AddState("Idle"); idle.motion = Bul("Idle"); m.defaultState = idle;
            var run = m.AddState("Run"); run.motion = Bul("Run");
            var git = idle.AddTransition(run); git.hasExitTime = false; git.AddCondition(AnimatorConditionMode.Greater, .1f, "Speed");
            var dur = run.AddTransition(idle); dur.hasExitTime = false; dur.AddCondition(AnimatorConditionMode.Less, .1f, "Speed");
            foreach (var ad in new[] { "Jump", "Roll", "LightAttack", "HeavyAttack", "Hit" })
            {
                c.AddParameter(ad, AnimatorControllerParameterType.Trigger);
                var s = m.AddState(ad); s.motion = Bul(ad);
                var gir = m.AddAnyStateTransition(s); gir.hasExitTime = false; gir.duration = .08f;
                gir.AddCondition(AnimatorConditionMode.If, 0, ad);
                var cik = s.AddTransition(idle); cik.hasExitTime = true; cik.exitTime = .9f;
            }
            return c;
        }
    }
}
