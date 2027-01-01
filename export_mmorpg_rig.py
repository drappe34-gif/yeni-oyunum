r"""blender -b Eryndor_KizilTilki_Model_v3.blend -P export_mmorpg_rig.py -- client\assets\eryndor-fox.glb
.blend kaydedilmez, kemikler degistirilmez."""
import bpy, sys, os
KLIPLER = "Idle Run Sprint Jump Roll LightAttack HeavyAttack CastSkill Hit Mount Emote".split()
out = os.path.abspath(sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "eryndor-fox.glb")
rig = bpy.data.objects.get("RIG_KizilTilki")
if rig is None or rig.type != "ARMATURE":
    sys.exit("HATA: RIG_KizilTilki bulunamadi")
bpy.ops.object.select_all(action="DESELECT")
for o in bpy.context.view_layer.objects:
    if o == rig or o in rig.children_recursive or any(m.type == "ARMATURE" and m.object == rig for m in o.modifiers):
        o.hide_set(False)
        o.select_set(True)
bpy.context.view_layer.objects.active = rig
ad = rig.animation_data or rig.animation_data_create()
ad.action = None
for iz in list(ad.nla_tracks):
    ad.nla_tracks.remove(iz)
eksik = []
for k in KLIPLER:
    a = next((a for a in bpy.data.actions if a.name.lower() in (k.lower(), "kiziltilki_" + k.lower())), None)
    if not a:
        eksik.append(k)
        continue
    iz = ad.nla_tracks.new()
    iz.name = k
    s = iz.strips.new(k, int(a.frame_range[0]), a)
    if getattr(s, "action_slot", 0) is None and a.slots:
        s.action_slot = a.slots[0]
os.makedirs(os.path.dirname(out), exist_ok=True)
ayar = dict(filepath=out, export_format="GLB", use_selection=True, export_skins=True,
            export_animations=True, export_animation_mode="NLA_TRACKS")
izinli = bpy.ops.export_scene.gltf.get_rna_type().properties.keys()
bpy.ops.export_scene.gltf(**{k: v for k, v in ayar.items() if k in izinli})
print("YAZILDI", out, "\nEKSIK:", eksik, "\nMEVCUT:", [a.name for a in bpy.data.actions])
