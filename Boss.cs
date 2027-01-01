using System.Collections;
using UnityEngine;

namespace Eryndor
{
    [RequireComponent(typeof(Can))]
    public class Boss : MonoBehaviour
    {
        public float yaricap = 4;
        public int vurus = 25;
        IEnumerator Start()
        {
            var hedef = FindObjectOfType<TilkiKontrol>();
            while (hedef)
            {
                yield return new WaitForSeconds(2);
                if (Vector3.Distance(transform.position, hedef.transform.position) > 18) continue;
                var yer = new Vector3(hedef.transform.position.x, .05f, hedef.transform.position.z);
                var uyari = GameObject.CreatePrimitive(PrimitiveType.Cylinder);
                Destroy(uyari.GetComponent<Collider>());
                uyari.transform.position = yer;
                uyari.transform.localScale = new Vector3(yaricap * 2, .02f, yaricap * 2);
                uyari.GetComponent<Renderer>().material.color = Color.red;
                yield return new WaitForSeconds(1.2f);
                var fark = hedef.transform.position - yer; fark.y = 0;
                if (fark.magnitude < yaricap) hedef.GetComponent<Can>().Hasar(vurus);
                Destroy(uyari);
            }
        }
    }
}
