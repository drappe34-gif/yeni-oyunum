using UnityEngine;
using UnityEngine.InputSystem;

namespace Eryndor
{
    [RequireComponent(typeof(CharacterController), typeof(Can), typeof(Envanter))]
    public class TilkiKontrol : MonoBehaviour
    {
        public float hiz = 6, kacisHizi = 13, zipla = 7;
        CharacterController cc; Animator an; Can can;
        InputAction yon, atla, kac, hafif, agir;
        float dikey, kacis, bekleme, komboSuresi;
        int kombo;
        Vector3 bakis = Vector3.forward, dogum;

        void Awake()
        {
            cc = GetComponent<CharacterController>(); can = GetComponent<Can>();
            an = GetComponentInChildren<Animator>(); dogum = transform.position;
            yon = new InputAction("Yon", InputActionType.Value);
            yon.AddCompositeBinding("2DVector").With("Up", "<Keyboard>/w").With("Down", "<Keyboard>/s")
               .With("Left", "<Keyboard>/a").With("Right", "<Keyboard>/d");
            yon.AddBinding("<Gamepad>/leftStick");
            atla = Tus("<Keyboard>/space", "<Gamepad>/buttonSouth");
            kac = Tus("<Keyboard>/leftShift", "<Gamepad>/buttonEast");
            hafif = Tus("<Mouse>/leftButton", "<Gamepad>/buttonWest");
            agir = Tus("<Mouse>/rightButton", "<Gamepad>/buttonNorth");
        }
        static InputAction Tus(string a, string b)
        {
            var i = new InputAction(type: InputActionType.Button, binding: a);
            i.AddBinding(b);
            return i;
        }
        void OnEnable() { yon.Enable(); atla.Enable(); kac.Enable(); hafif.Enable(); agir.Enable(); }
        void OnDisable() { yon.Disable(); atla.Disable(); kac.Disable(); hafif.Disable(); agir.Disable(); }

        void Update()
        {
            if (can.Simdiki == 0) { cc.enabled = false; transform.position = dogum; cc.enabled = true; can.Doldur(); }
            var g = yon.ReadValue<Vector2>();
            var k = Camera.main.transform;
            var ileri = Vector3.ProjectOnPlane(k.forward, Vector3.up).normalized;
            var v = Vector3.ClampMagnitude(ileri * g.y + k.right * g.x, 1);
            if (v.sqrMagnitude > .01f) { bakis = v.normalized; transform.rotation = Quaternion.LookRotation(bakis); }

            bekleme -= Time.deltaTime; kacis -= Time.deltaTime; komboSuresi -= Time.deltaTime;
            if (kac.WasPressedThisFrame() && bekleme <= 0) { kacis = .35f; bekleme = 1.2f; Oynat("Roll"); }
            can.Dokunulmaz = kacis > 0;

            if (cc.isGrounded) dikey = -1;
            if (cc.isGrounded && atla.WasPressedThisFrame()) { dikey = zipla; Oynat("Jump"); }
            dikey -= 20 * Time.deltaTime;

            bool h = hafif.WasPressedThisFrame(), a = agir.WasPressedThisFrame();
            if ((h || a) && kacis <= 0)
            {
                kombo = komboSuresi > 0 ? kombo % 3 + 1 : 1;
                komboSuresi = .8f;
                Oynat(a || kombo == 3 ? "HeavyAttack" : "LightAttack");
                Otorite.Saldir(transform, a || kombo == 3, GetComponent<Envanter>());
            }
            var yatay = kacis > 0 ? bakis * kacisHizi : v * hiz;
            cc.Move((yatay + Vector3.up * dikey) * Time.deltaTime);
            if (an && an.runtimeAnimatorController) an.SetFloat("Speed", v.magnitude);
        }
        void Oynat(string t) { if (an && an.runtimeAnimatorController) an.SetTrigger(t); }
    }
}
