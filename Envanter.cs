using System.Collections.Generic;
using UnityEngine;

namespace Eryndor
{
    public class Envanter : MonoBehaviour
    {
        public int seviye = 1, xp;
        public readonly Dictionary<string, int> esyalar = new Dictionary<string, int>();
        public void XpEkle(int n)
        {
            xp += Mathf.Max(0, n);
            while (xp >= seviye * 100) { xp -= seviye * 100; seviye++; }
        }
        public void Ekle(string id, int adet)
        {
            esyalar.TryGetValue(id, out var v);
            esyalar[id] = v + adet;
        }
        void OnGUI()
        {
            var c = GetComponent<Can>();
            GUI.Box(new Rect(10, 10, 260, 25), $"Can {c.Simdiki}/{c.max}  Sv {seviye}  XP {xp}");
        }
    }
}
