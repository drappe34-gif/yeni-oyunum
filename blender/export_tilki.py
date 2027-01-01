r"""blender -b Eryndor_KizilTilki_Model_v3.blend -P export_tilki.py -- C:\proje\assets\kizil-tilki.glb
.blend dosyasini KAYDETMEZ; kemik yapisina dokunmaz."""
import bpy, sys, os

out = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else bpy.path.abspath("//kizil-tilki.glb")
rig = bpy.data.objects.get("RIG_KizilTilki")
if rig is None or rig.type != "ARMATURE":
    sys.exit("HATA: RIG_KizilTilki armature bulunamadi")

if bpy.context.object and bpy.context.object.mode != "OBJECT":
    bpy.ops.object.mode_set(mode="OBJECT")
bpy.ops.object.select_all(action="DESELECT")
secim = [rig] + [o for o in rig.children_recursive if o.type in {"MESH", "ARMATURE", "EMPTY"}]
secim += [o for o in bpy.data.objects if o.type == "MESH" and o not in secim
          and any(m.type == "ARMATURE" and m.object == rig for m in o.modifiers)]
for o in secim:
    o.hide_set(False)
    o.select_set(True)
bpy.context.view_layer.objects.active = rig

ad = rig.animation_data or rig.animation_data_create()
ad.action = None
for iz in list(ad.nla_tracks):
    ad.nla_tracks.remove(iz)
eksik = []
for klip in ["Run", "Jump", "Roll", "Slide", "Hit", "Happy"]:
    a = next((a for a in bpy.data.actions if klip.lower() in a.name.lower()), None)
    if a is None:
        eksik.append(klip)
        continue
    iz = ad.nla_tracks.new()
    iz.name = klip
    serit = iz.strips.new(klip, int(a.frame_range[0]), a)
    if hasattr(serit, "action_slot") and serit.action_slot is None and a.slots:
        serit.action_slot = a.slots[0]

ayar = dict(filepath=out, export_format="GLB", use_selection=True, export_animations=True,
            export_skins=True, export_animation_mode="NLA_TRACKS", export_yup=True)
gecerli = bpy.ops.export_scene.gltf.get_rna_type().properties.keys()
os.makedirs(os.path.dirname(out) or ".", exist_ok=True)
bpy.ops.export_scene.gltf(**{k: v for k, v in ayar.items() if k in gecerli})
print("YAZILDI:", out)
print("EKSIK KLIPLER:", eksik or "yok")
print("Mevcut action'lar:", [a.name for a in bpy.data.actions])
