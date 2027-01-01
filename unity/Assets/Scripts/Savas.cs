using UnityEngine;

namespace Eryndor
{
    public class Can : MonoBehaviour
    {
        public int max = 100;
        public int Simdiki { get; private set; }
        public bool Dokunulmaz { get; set; }
        void Awake() => Simdiki = max;
        // Yalnizca yetkili taraf (Otorite) cagirir.
        public bool Hasar(int n)
        {
            if (Dokunulmaz || Simdiki <= 0 || n <= 0) return false;
            Simdiki = Mathf.Max(0, Simdiki - n);
            var a = GetComponentInChildren<Animator>();
            if (a && a.runtimeAnimatorController) a.SetTrigger("Hit");
            return true;
        }
        public void Doldur() => Simdiki = max;
    }

    // Yerel yetki taklidi. Sunucuya gecince govdeler ag istegine donusur.
    public static class Otorite
    {
        public static void Saldir(Transform kim, bool agir, Envanter env)
        {
            float menzil = agir ? 3.5f : 2.5f;
            foreach (var b in Object.FindObjectsOfType<Boss>())
            {
                var can = b.GetComponent<Can>();
                if (Vector3.Distance(kim.position, b.transform.position) > menzil + 1.5f) continue;
                if (can.Hasar((agir ? 30 : 12) + env.seviye * 2) && can.Simdiki == 0)
                {
                    env.XpEkle(500);
                    env.Ekle("kadim_cekirdek", 1);
                    b.gameObject.SetActive(false);
                }
            }
        }
    }
}
