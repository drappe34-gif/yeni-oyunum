"""blender -b <model.blend> -P blender/export_eryndor.py
GLB (web) ve FBX (Unity) yazar. .blend kaydedilmez, kemikler degistirilmez."""
import bpy, os, sys

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GLB = os.path.join(KOK, "assets", "kizil-tilki.glb")
FBX = os.path.join(KOK, "unity", "Assets", "Art", "KizilTilki.fbx")
KLIPLER = "Idle Run Jump Roll Slide LightAttack HeavyAttack Hit Happy".split()

rig = bpy.data.objects.get("RIG_KizilTilki")
if rig is None or rig.type != "ARMATURE":
    sys.exit("HATA: RIG_KizilTilki armature bulunamadi")
bpy.ops.object.select_all(action="DESELECT")
for o in bpy.context.view_layer.objects:
    if o == rig or o in rig.children_recursive or any(
            m.type == "ARMATURE" and m.object == rig for m in o.modifiers):
        o.hide_set(False)
        o.select_set(True)
bpy.context.view_layer.objects.active = rig

ad = rig.animation_data or rig.animation_data_create()
ad.action = None
for iz in list(ad.nla_tracks):
    ad.nla_tracks.remove(iz)
eksik = []
for k in KLIPLER:
    a = next((a for a in bpy.data.actions
              if a.name.lower() == k.lower() or a.name.lower().endswith("_" + k.lower())), None)
    if a is None:
        eksik.append(k)
        continue
    iz = ad.nla_tracks.new()
    iz.name = k
    s = iz.strips.new(k, int(a.frame_range[0]), a)
    s.name = k
    if getattr(s, "action_slot", 0) is None and a.slots:
        s.action_slot = a.slots[0]

def aktar(op, **ayar):
    izinli = op.get_rna_type().properties.keys()
    os.makedirs(os.path.dirname(ayar["filepath"]), exist_ok=True)
    op(**{k: v for k, v in ayar.items() if k in izinli})
    print("YAZILDI:", ayar["filepath"])

aktar(bpy.ops.export_scene.gltf, filepath=GLB, export_format="GLB", use_selection=True,
      export_skins=True, export_animations=True, export_animation_mode="NLA_TRACKS")
aktar(bpy.ops.export_scene.fbx, filepath=FBX, use_selection=True, object_types={"ARMATURE", "MESH"},
      add_leaf_bones=False, bake_anim=True, bake_anim_use_nla_strips=True,
      bake_anim_use_all_actions=False, apply_scale_options="FBX_SCALE_ALL",
      path_mode="COPY", embed_textures=True)
print("EKSIK KLIPLER:", eksik or "yok")
print("MEVCUT ACTION:", [a.name for a in bpy.data.actions])
