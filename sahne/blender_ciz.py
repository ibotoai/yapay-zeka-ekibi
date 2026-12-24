"""sahne.py çağırır: hazırlanmış sahneyi Blender içinde kurar ve kareleri çizer."""
import json
import math
import os
import sys
import time

import bpy
from mathutils import Matrix, Vector

J = json.load(open(sys.argv[sys.argv.index("--") + 1], encoding="utf-8"))
K = J["R"] / 6
bpy.context.preferences.edit.keyframe_new_interpolation_type = "LINEAR"
for o in list(bpy.data.objects):
    bpy.data.objects.remove(o, do_unlink=True)
bpy.ops.import_scene.gltf(filepath=J["glb"])
sc = bpy.context.scene
bpy.context.view_layer.update()
ag = {o.name: o for o in sc.objects if o.type == "MESH"}
# ana ışık, dolgu, ortam, ana renk, dolgu rengi, lamba
ISIK = {"gunduz": (1900, 450, .55, (1, .90, .78), (1, .72, .5), 7),
        "sicak": (2100, 300, .28, (1, .74, .48), (1, .55, .35), 9),
        "gece": (260, 90, .05, (.55, .68, 1), (.6, .5, 1), 14)}[J["isik"]]
KARE = range(J["n"] + 1)


def dogrusal(kod):
    c = [int(kod[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x < .04045 else ((x + .055) / 1.055) ** 2.4 for x in c]


def ekran_malzemesi(o, m):
    """Resmi parçanın geniş yüzüne kırparak doldurur, parlaklık girişini döndürür."""
    nt = m.node_tree
    img = bpy.data.images.load(J["ekran"]["resim"])
    co = [o.matrix_world @ v.co for v in o.data.vertices]
    lo, hi = ([f(c[e] for c in co) for e in range(3)] for f in (min, max))
    b = [max(1e-6, h - l) for l, h in zip(lo, hi)]
    yan = b[0] < b[1]
    en = b[1] if yan else b[0]
    dik = b[2] >= min(b[0], b[1]) * .5 and b[2] > .15 * en
    k = (en / (b[2] if dik else b[1])) / (img.size[0] / img.size[1])
    kx, ky = min(k, 1), 1 if k < 1 else 1 / k
    uv = o.data.uv_layers.new(name="ekran")
    for l in o.data.loops:
        c = co[l.vertex_index]
        x = (c[1] - lo[1]) / b[1] if yan and dik else (c[0] - lo[0]) / b[0]
        y = (c[2] - lo[2]) / b[2] if dik else (c[1] - lo[1]) / b[1]
        uv.data[l.index].uv = (.5 + (x - .5) * kx, .5 + (y - .5) * ky)
    nt.nodes.clear()
    t, u = nt.nodes.new("ShaderNodeTexImage"), nt.nodes.new("ShaderNodeUVMap")
    e, c = nt.nodes.new("ShaderNodeEmission"), nt.nodes.new("ShaderNodeOutputMaterial")
    t.image, u.uv_map = img, "ekran"
    nt.links.new(u.outputs[0], t.inputs[0])
    nt.links.new(t.outputs[0], e.inputs[0])
    nt.links.new(e.outputs[0], c.inputs[0])
    return e.inputs[1]


def ahsap(o, nt, p):
    r = p.inputs["Base Color"].default_value[:3]
    d = list(o.dimensions)
    uzun = d.index(max(d))
    tc, mp = nt.nodes.new("ShaderNodeTexCoord"), nt.nodes.new("ShaderNodeMapping")
    ns, rm = nt.nodes.new("ShaderNodeTexNoise"), nt.nodes.new("ShaderNodeValToRGB")
    mp.inputs["Scale"].default_value = [(.25 if e == uzun else 3.5) / K for e in range(3)]
    ns.inputs["Scale"].default_value = 1.6
    ns.inputs["Detail"].default_value = 8
    ns.inputs["Distortion"].default_value = .6
    for el, yer, kat in zip(rm.color_ramp.elements, (.35, .68), (.6, 1.35)):
        el.position, el.color = yer, (*(min(1, x * kat) for x in r), 1)
    nt.links.new(tc.outputs["Object"], mp.inputs[0])
    nt.links.new(mp.outputs[0], ns.inputs[0])
    nt.links.new(ns.outputs[0], rm.inputs[0])
    nt.links.new(rm.outputs[0], p.inputs["Base Color"])


ekranlar = set(J["ekran"]["parca"]) if J["ekran"] else set()
for ad, o in ag.items():
    o.data = o.data.copy()
    o.data.shade_smooth()
    o.data.set_sharp_from_angle(angle=math.radians(40))
    m = o.data.materials[0].copy() if o.data.materials and o.data.materials[0] else bpy.data.materials.new(ad)
    o.data.materials.clear()
    o.data.materials.append(m)
    m.use_nodes = True
    guc = None
    if ad in ekranlar:
        guc, temel = ekran_malzemesi(o, m), 1.15
    else:
        p = next(x for x in m.node_tree.nodes if x.type == "BSDF_PRINCIPLED")
        if p.inputs["Emission Strength"].default_value > 0 and max(p.inputs["Emission Color"].default_value[:3]) > 0:
            guc, temel = p.inputs["Emission Strength"], ISIK[5]
        elif m.name.lower().startswith(("wood", "ahsap")):
            ahsap(o, m.node_tree, p)
    if guc:
        guc.default_value = temel
        for f, v in zip(KARE, J["yan"].get(ad, ())):
            guc.default_value = temel * v + .003
            guc.keyframe_insert("default_value", frame=f)

for ad, L in J["dugum"].items():
    o = ag[ad]
    ilk, onceki = o.matrix_world.copy(), None
    o.rotation_mode = "QUATERNION"
    for f, x in zip(KARE, L):
        yer, don, olc = (Matrix((x[:4], x[4:8], x[8:12], (0, 0, 0, 1))) @ ilk).decompose()
        if onceki is not None:
            don.make_compatible(onceki)
        onceki = don.copy()
        o.location, o.rotation_quaternion, o.scale = yer, don, olc
        for y in ("location", "rotation_quaternion", "scale"):
            o.keyframe_insert(y, frame=f)

# Ortam ışığını oda görüntüsü verir, kameranın gördüğü boşluk düz renktir
w = bpy.data.worlds.new("dunya")
sc.world = w
w.use_nodes = True
n, bag = w.node_tree.nodes, w.node_tree.links
n.clear()
isik, duz = n.new("ShaderNodeBackground"), n.new("ShaderNodeBackground")
yolu, kar, son = n.new("ShaderNodeLightPath"), n.new("ShaderNodeMixShader"), n.new("ShaderNodeOutputWorld")
isik.inputs[1].default_value = ISIK[2]
duz.inputs[0].default_value = (*(c * (.12 if J["isik"] == "gece" else 1) for c in dogrusal(J["renk"])), 1)
hdr = os.path.join(bpy.utils.resource_path("LOCAL"), "datafiles", "studiolights", "world", "interior.exr")
if os.path.exists(hdr):
    env = n.new("ShaderNodeTexEnvironment")
    env.image = bpy.data.images.load(hdr)
    bag.new(env.outputs[0], isik.inputs[0])
bag.new(yolu.outputs["Is Camera Ray"], kar.inputs[0])
bag.new(isik.outputs[0], kar.inputs[1])
bag.new(duz.outputs[0], kar.inputs[2])
bag.new(kar.outputs[0], son.inputs[0])

for ad, yer, guc, boy, renk in (("ana", (-9, -8, 9), ISIK[0], 4, ISIK[3]), ("dolgu", (10, -9, 3), ISIK[1], 7, ISIK[4])):
    d = bpy.data.lights.new(ad, "AREA")
    d.energy, d.size, d.color = guc * K * K, boy * K, renk
    o = bpy.data.objects.new(ad, d)
    sc.collection.objects.link(o)
    o.location = Vector(J["merkez"]) + Vector(yer) * K
    o.rotation_euler = (-Vector(yer)).to_track_quat("-Z", "Y").to_euler()

cd = bpy.data.cameras.new("kamera")
cam, hedef = bpy.data.objects.new("kamera", cd), bpy.data.objects.new("hedef", None)
for o, yol in ((cam, J["kam"]), (hedef, J["bak"])):
    sc.collection.objects.link(o)
    for f, v in zip(KARE, yol):
        o.location = v
        o.keyframe_insert("location", frame=f)
c = cam.constraints.new("TRACK_TO")
c.target, c.track_axis, c.up_axis = hedef, "TRACK_NEGATIVE_Z", "UP_Y"
cd.sensor_fit = "VERTICAL"
cd.sensor_height = 24
cd.lens = 12 / math.tan(math.radians(J["fov"]) / 2)
cd.clip_start, cd.clip_end = J["uzak"] * .01, J["uzak"] * 20
cd.dof.use_dof = True
cd.dof.focus_object = hedef
cd.dof.aperture_fstop = max(.01, cd.lens / 1000 / (2 * J["uzak"] * .0035))
sc.camera = cam

r = sc.render
r.engine = "CYCLES"
r.resolution_x, r.resolution_y, r.resolution_percentage = J["w"], J["h"], J["yuzde"]
r.fps = J["fps"]
r.use_persistent_data = r.use_motion_blur = True
r.motion_blur_shutter = .45
p = bpy.context.preferences.addons["cycles"].preferences
cihaz = None
for t in ("OPTIX", "CUDA", "HIP", "METAL", "ONEAPI"):
    try:
        p.compute_device_type = t
        p.get_devices()
    except Exception:
        continue
    u = [d for d in p.devices if d.type == t]
    if u:
        for d in p.devices:
            d.use = d.type == t
        cihaz = f"{t} {u[0].name}"
        break
sc.cycles.device = "GPU" if cihaz else "CPU"
sc.cycles.samples = J["ornek"] if cihaz else min(J["ornek"], 32)
sc.cycles.use_denoising = True
sc.view_settings.view_transform = "AgX"
sc.view_settings.look = "AgX - Medium High Contrast"
r.image_settings.file_format = "PNG"
print("CIHAZ", cihaz or "islemci (ekran karti yok, yavas)", flush=True)
for f in J["kareler"]:
    t = time.time()
    sc.frame_set(f)
    son = os.path.join(J["yer"], f"k{f:04d}.png")
    r.filepath = son[:-4] + "-yarim.png"
    bpy.ops.render.render(write_still=True)
    os.replace(r.filepath, son)
    print("KARE", f, round(time.time() - t, 2), flush=True)
