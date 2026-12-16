"""Build the AlfaHost studio model in Blender 5.3. All part dimensions are in mm.

blender --background --factory-startup --python scripts/render-racks.py -- --output coverage --save
"""
import argparse
import math
import sys
from pathlib import Path
from functools import lru_cache

import bmesh
import bpy
from mathutils import Matrix, Vector

parser = argparse.ArgumentParser()
parser.add_argument("--output", type=Path, default=Path("coverage"))
parser.add_argument("--width", type=int, default=1080)
parser.add_argument("--samples", type=int, default=12)
parser.add_argument("--save", action="store_true")
parser.add_argument("--frames", type=int, default=1)
parser.add_argument("--detail", action="store_true")
parser.add_argument("--crop", action="store_true")
args = parser.parse_args(sys.argv[sys.argv.index("--") + 1:])
args.output = args.output.resolve()
args.output.mkdir(parents=True, exist_ok=True)
root = Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
prefs = bpy.context.preferences.addons["cycles"].preferences
for backend in ("OPTIX", "CUDA", "METAL", "HIP"):
    try:
        prefs.compute_device_type = backend
    except TypeError:
        continue
    prefs.refresh_devices()
    if any(d.type == backend for d in prefs.devices):
        for d in prefs.devices:
            d.use = d.type == backend
        scene.cycles.device = "GPU"
        break

scene.cycles.samples = args.samples
scene.cycles.use_denoising = True
scene.cycles.use_adaptive_sampling = False
scene.cycles.max_bounces = 5
scene.cycles.diffuse_bounces = 2
scene.cycles.glossy_bounces = 3
scene.cycles.sample_clamp_indirect = 5
scene.cycles.use_animated_seed = False
scene.render.use_persistent_data = args.frames > 1
scene.render.resolution_percentage = 100
scene.render.resolution_x = args.width
scene.render.resolution_y = round(args.width * 2 / 3)
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGB"
scene.render.image_settings.compression = 12
scene.render.film_transparent = False
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.view_settings.exposure = 0
scene.world = bpy.data.worlds.new("Black studio")
scene.world.color = (.0006, .0006, .0008)

def material(name, color, metal=0, rough=.35, glow=0, grain=False):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*color, 1)
    nodes = m.node_tree.nodes
    surface = nodes.get("Principled BSDF")
    surface.inputs["Base Color"].default_value = (*color, 1)
    surface.inputs["Metallic"].default_value = metal
    surface.inputs["Roughness"].default_value = rough
    if glow:
        surface.inputs["Emission Color"].default_value = (*color, 1)
        surface.inputs["Emission Strength"].default_value = glow
    if grain:
        texture = nodes.new("ShaderNodeTexNoise")
        texture.location = (-640, -200)
        texture.inputs["Scale"].default_value = 420
        texture.inputs["Detail"].default_value = 2
        coord = nodes.new("ShaderNodeTexCoord")
        coord.location = (-880, -200)
        bump = nodes.new("ShaderNodeBump")
        bump.location = (-290, -200)
        bump.inputs["Strength"].default_value = .18
        bump.inputs["Distance"].default_value = .00055
        m.node_tree.links.new(coord.outputs["Object"], texture.inputs["Vector"])
        m.node_tree.links.new(texture.outputs["Fac"], bump.inputs["Height"])
        m.node_tree.links.new(bump.outputs["Normal"], surface.inputs["Normal"])
    return m

carbon = material("Powder coat • obsidian", (.018,.019,.023), .52, .33, grain=True)
gunmetal = material("Anthracite aluminium", (.072,.076,.084), .76, .32, grain=True)
titanium = material("Machined titanium", (.21,.218,.232), .87, .29)
silver = material("Satin nickel", (.53,.55,.57), .84, .26)
black = material("Anodized black", (.012,.013,.016), .68, .25)
rubber = material("Rubber", (.006,.006,.007), .04, .53)
void = material("Recess", (.001,.001,.001), 0, .94)
red = material("Scarlet enamel", (.51,.002,.009), .4, .265)
fiber = material("Fiber insulation", (.255,.001,.0035), .13, .43)
led = material("Ruby light guide", (1,.002,.006), .24, .24, 3.0)
status = material("Status LED", (1,.005,.009), .1, .21, 7)
white = material("White indicator", (.71,.81,1), .2, .34, 3.1)
label = material("Etched metal", (.62,.63,.66), .32, .39)
floor = material("Studio floor", (.003,.003,.004), .71, .35, grain=True)

def collection(name):
    group = bpy.data.collections.new(name)
    scene.collection.children.link(group)
    return group

studio = collection("Studio • lights and stage")
cabinet = bpy.data.collections.new("19 inch enclosure")
module = bpy.data.collections.new("Shared front assembly")
switch = bpy.data.collections.new("Network switch")

def place(group, name, data, xyz, angles=(0,0,0)):
    obj = bpy.data.objects.new(name, data)
    group.objects.link(obj)
    obj.location = Vector(xyz) / 1000
    obj.rotation_euler = tuple(math.radians(a) for a in angles)
    return obj

def instance(group, name, template, xyz):
    obj = place(group, name, None, xyz)
    obj.instance_type = "COLLECTION"
    obj.instance_collection = template
    obj.empty_display_size = .08
    return obj

@lru_cache(None)
def solid(dims, finish, bevel, segments):
    """Reuse machined parts across bays. Actual beveled geometry catches grazing light."""
    bm = bmesh.new()
    if len(dims) == 3:
        bmesh.ops.create_cube(bm, size=1, matrix=Matrix.Diagonal((*dims,1)))
    else:
        radius, height = dims
        bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segments,
                              radius1=radius, radius2=radius, depth=height)
    if bevel:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel, segments=3, affect="EDGES")
    bm.transform(Matrix.Scale(.001, 4))
    mesh = bpy.data.meshes.new(finish.name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(finish)
    return mesh

def box(group, name, xyz, dims, finish, radius=0, angles=(0,0,0)):
    return place(group, name, solid(dims, finish, radius, 0), xyz, angles)

def pin(group, name, xyz, radius, height, finish, angles=(90,0,0), edge=0, sides=24):
    return place(group, name, solid((radius,height), finish, edge, sides), xyz, angles)

def loom(group, name, points, radius, finish, closed=False):
    wire = bpy.data.curves.new(name, "CURVE")
    wire.dimensions = "3D"
    wire.resolution_u = 8
    wire.bevel_depth = radius / 1000
    wire.bevel_resolution = 3
    wire.use_fill_caps = True
    spline = wire.splines.new("BEZIER")
    spline.bezier_points.add(len(points)-1)
    spline.use_cyclic_u = closed
    for pt, xyz in zip(spline.bezier_points, points):
        pt.co = Vector(xyz)/1000
        pt.handle_left_type = pt.handle_right_type = "AUTO"
    wire.materials.append(finish)
    place(group, name, wire, (0,0,0))

def legend(group, text, xyz, size, finish):
    font = bpy.data.curves.new(text, "FONT")
    font.body = text
    font.align_y = "CENTER"
    font.space_character = 1.12
    font.size = size / 1000
    font.extrude = .0003
    font.materials.append(finish)
    place(group, text, font, xyz, (90,0,0))

def wolf():
    # Build the raised side badge from the supplied vector mark.
    bpy.ops.import_curve.svg(filepath=str(root / "public/icon.svg"))
    mark = next(obj for obj in scene.objects if obj.type == "CURVE")
    bpy.context.view_layer.update()
    bound = [Vector(v) for v in mark.bound_box]
    center = (bound[0]+bound[6])*.5
    scale = .355/(bound[6].x-bound[0].x)
    mark.data.transform(Matrix.Scale(scale,4) @ Matrix.Translation(-center))
    mark.data.resolution_u = 5
    mark.data.extrude = .00085
    mark.data.bevel_depth = .00026
    mark.data.bevel_resolution = 2
    mark.data.materials.clear()
    mark.data.materials.append(material("Brushed silver badge", (.43,.44,.47), .44, .41))
    mark.matrix_world = Matrix.Translation((.313,-.011,.86)) @ Matrix.Rotation(math.pi/2,4,"Z") @ Matrix.Rotation(math.pi/2,4,"X")
    mark.name = "AlfaHost • cast wolf"
    for group in list(mark.users_collection):
        group.objects.unlink(mark)
    main.objects.link(mark)

# A 2U chassis, two banks of removable disks, a deep intake and handles.
box(module, "Shadow gap", (0,-376,0), (470,16,96), void, 3)
box(module, "Brushed face", (0,-387,0), (462,13,91), gunmetal, 3)
for x in (-204,204):
    box(module, "Mounting ear", (x,-396,0), (36,13,96), titanium, 3)
    box(module, "Handle", (x,-419,0), (12,13,75), black, 4)
    for z in (-33,33):
        pin(module, "Grip fastener", (x,-426,z), 3.8, 2, titanium, edge=.5)
        pin(module, "Hex", (x,-427,z), 2.4, 2, void, sides=6)
    for z in (-32,32):
        box(module, "Handle foot", (x,-408,z), (12,24,11), black, 2)
for x in (-135,-51):
    for z in (-20,20):
        box(module, "Drive bay", (x,-395,z), (81,14,37), rubber, 2)
        box(module, "Drive sled", (x,-404,z), (74,11,30), carbon, 2)
        box(module, "Release", (x-29,-410,z), (9,5,26), titanium, 1.5)
        for k in range(7):
            box(module, "Vent slot", (x-15+k*6,-410,z), (3,3,18), void, .7)
        pin(module, "LED", (x+30,-411,z), 1.7, 2, status if z>0 else white)
box(module, "Intake", (80,-396,0), (158,15,78), void, 3)
for i in range(25):
    box(module, "Heat sink fin", (8+6*i,-401,0), (2,15,71), black, .6)
for z in (-19,19):
    box(module, "Guard", (81,-409,z), (153,4,2), gunmetal, .65)
box(module, "Badge", (114,-411,0), (62,3,17), black, 1)
legend(module, "ALFAHOST", (91,-413,0), 7.7, label)
for x in (-184, 155):
    for z in (-39,39):
        pin(module, "Fastener", (x,-395,z), 3, 5, titanium, edge=.5)
        pin(module, "Hex", (x,-398,z), 1.8, 1, void, sides=6)
pin(module, "Button bezel", (174,-398,19), 9, 9, silver, edge=1.5)
pin(module, "Button", (174,-403,19), 7, 4, black)
pin(module, "LED", (174,-406,19), 3.6, 3, led)
box(module, "Status", (174,-399,-17), (8,5,22), black, 1)
box(module, "Status LED", (174,-403,-13), (4,3,10), status, 1)

box(switch, "Switch", (0,-184,0), (488,405,70), titanium, 3)
for row in (-13,13):
    for k in range(16):
        x = -202 + k*25
        box(switch, "Port", (x,-390,row), (24,10,21), black, 1)
        box(switch, "Socket", (x,-396,row), (19,3,15), void)
        box(switch, "Contact", (x,-398,row-5), (10,2,2), titanium)
        if k%4 != 2:
            box(switch, "Link", (x+8,-397,row+8), (3,2,2), white if k%5 else led)
for x in (194,215):
    for z in (-14,14):
        box(switch, "Optical port", (x,-389,z), (18,14,20), black, 2)
        box(switch, "Optical insert", (x,-399,z), (14,8,15), rubber)

def patch_switch(name, ports):
    assembly = bpy.data.collections.new(name)
    instance(assembly, "Switch", switch, (0,0,0))
    for k in ports:
        side = -1 if k < 8 else 1
        x = -202+k*25
        box(assembly, "Cable boot", (x,-411,13), (15,33,12), rubber, 2)
        loom(assembly, "Patch lead", [(x,-423,13),(x+side*7,-450-k%3*8,-7),
             (x+side*44,-454-k%3*7,-35-k%3*10),(side*216,-439,-48-k%3*12),
             (side*252,-409,-39-k%3*11),(side*251,-325,-115)], 3.9, fiber if k%3!=1 else rubber)
    return assembly

dual = patch_switch("Dual harness", (0,1,2,9,10,11))
left_feed = patch_switch("Left harness", (3,4,5,6))
right_feed = patch_switch("Right harness", (9,10,11,12))

# Enclosure with a recessed door, separated uprights, feet and roof grilles.
box(cabinet, "Backplate", (0,395,820), (570,12,1490), void, 3)
box(cabinet, "Lower frame", (0,0,81), (624,850,98), carbon, 15)
box(cabinet, "Canopy", (0,0,1565), (624,850,93), carbon, 13)
box(cabinet, "Roof trim", (0,0,1610), (607,828,13), gunmetal, 6)
box(cabinet, "Recessed roof", (0,0,1617), (565,782,5), black, 2)
for x in (-282,282):
    box(cabinet, "Side liner", (x,15,820), (10,733,1490), void, 2)
    for y in (-391,391):
        pin(cabinet, "Foot", (x,y,19), 29, 38, rubber, (0,0,0), 4)
        box(cabinet, "Extruded corner", (x,y,822), (63,69,1446), carbon, 11)
    box(cabinet, "Brushed rail", (x,-427,827), (40,11,1386), gunmetal, 4)
    for z in (155,1493):
        pin(cabinet, "Bolt", (x,-434,z), 7, 5, titanium, edge=1)
        pin(cabinet, "Hex", (x,-437,z), 4, 2, void, sides=6)
    box(cabinet, "Light channel", (x,-433,826), (10,6,1296), black, 2)
    box(cabinet, "Ruby diffuser", (x,-437,826), (4,3,1284), red, 1)
    box(cabinet, "Power strip", (x,-438,1391), (5,4,150), led, 1)
    box(cabinet, "Mounting rail", (x*.86,-375,823), (27,33,1440), gunmetal, 4)
    for j in range(41):
        box(cabinet, "Rack nut", (x*.86,-392,155+33*j), (11,4,12), rubber, 1)
    s = 1 if x>0 else -1
    box(cabinet, "Door rim", (s*298,0,821), (17,744,1428), black, 6)
    box(cabinet, "Side panel", (s*305,0,826), (14,698,1348), carbon, 6)
    for z in (239,1406):
        for i in range(7):
            box(cabinet, "Vent louver", (s*313,0,z+16*i-48), (8,482,8), black, 3)
    for y in (-315,315):
        for z in (184,1467):
            pin(cabinet, "Panel fastener", (s*312,y,z), 8, 6, gunmetal, (0,90,0), 1.5)
            pin(cabinet, "Hex", (s*316,y,z), 4, 2, void, (0,90,0), sides=6)
fans = bpy.data.collections.new("Twin exhaust fans")
for x in (-124,124):
    pin(fans, "Fan well", (x,0,1620), 109, 6, void, (0,0,0), 1, 64)
    pin(fans, "Rotor", (x,0,1625), 33, 6, black, (0,0,0), 2)
    for k in range(6):
        a = math.tau*k/6
        box(fans, "Fan blade", (x+56*math.cos(a),56*math.sin(a),1625),
            (73,37,5), gunmetal, 2, (0,0,k*60+32))
    for r in range(26,110,12):
        loom(fans, "Finger guard", [(x+r*math.cos(j*math.pi/6),r*math.sin(j*math.pi/6),1631)
             for j in range(12)], 2.4, black, True)
    for a in (45,-45):
        box(fans, "Guard anchor", (x,0,1634), (239,6,5), gunmetal, 2, (0,0,a))
instance(cabinet, "Rear exhaust", fans, (0,131,0))
grille = bpy.data.collections.new("Slotted roof grille")
box(grille, "Intake surround", (0,0,1621), (484,230,8), carbon, 3)
box(grille, "Intake recess", (0,0,1626), (464,212,5), void, 2)
for y in range(-90,91,30):
    box(grille, "Louver", (0,y,1631), (460,8,7), carbon, 1)
legend(cabinet, "ALFAHOST", (-230,-427,1566), 41, label)
box(cabinet, "Control pane", (167,-426,1566), (145,8,42), black, 4)
for k in range(5):
    box(cabinet, "Link indicator", (119+14*k,-431,1567), (7,3,12), white if k==1 else led, 1)
pin(cabinet, "Power", (211,-432,1567), 12, 4, titanium, edge=1)
pin(cabinet, "Power LED", (211,-435,1567), 6, 3, led)
box(cabinet, "Lower intake", (0,-425,80), (487,6,51), void, 4)
box(cabinet, "Recessed light", (0,-392,34), (499,12,6), led, 2)
for x in range(-231,232,9):
    box(cabinet, "Intake fin", (x,-429,80), (3,7,48), gunmetal, 1)
def make_tray(kind):
    """Open service drawer with side runners, a fan wall and a different board per bay."""
    tray = bpy.data.collections.new(kind.upper() + " • sliding assembly")
    instance(tray, "Front", module, (0,0,0))
    box(tray, "Base", (0,5,-45), (478,755,10), gunmetal, 2)
    box(tray, "PCB", (0,0,-34), (444,722,10), black, 2)
    box(tray, "Back", (0,376,0), (478,12,98), gunmetal, 2)
    for sign in (-1,1):
        x = sign*233
        box(tray, "Sidewall", (x,5,-3), (10,751,94), gunmetal, 2)
        box(tray, "Slide channel", (x+sign*7,5,-2), (7,718,40), black, 2)
        box(tray, "Ball bearing rail", (x+sign*10,58,-1), (6,610,21), titanium, 2)
        box(tray, "Release latch", (x+sign*11,-285,0), (7,57,20), red, 2)
        box(tray, "Extraction tab", (sign*204,-426,0), (12,5,42), red, 1)
        for y in range(-173,300,110):
            pin(tray, "Rail rivet", (x+sign*13,y,0), 5, 3, silver, (0,90,0), 1)
    for x in range(-180,181,90):
        box(tray, "Fan shroud", (x,-320,4), (86,69,80), carbon, 4)
        for y in range(-343,-292,9):
            box(tray, "Fan vent", (x,y,44), (70,4,2), void)
        box(tray, "Fan lock", (x,-351,45), (42,6,3), red, 1)
    for x in (-118,118):
        if kind == "cpu":
            box(tray, "CPU socket", (x,-86,-16), (173,246,27), titanium, 4)
            for dx in range(-72,73,8):
                box(tray, "Cooler fin", (x+dx,-86,18), (4,231,58), silver, 1)
            for y in (-163,-10):
                box(tray, "Cooler brace", (x,y,48), (157,11,3), gunmetal, 1)
            box(tray, "Heat pipe", (x,-87,48), (159,14,4), red, 1)
        elif kind == "ram":
            for i in range(-3,4):
                dx = x + 26*i
                box(tray, "DIMM slot", (dx,-82,-18), (19,275,21), gunmetal, 1)
                box(tray, "Memory", (dx,-82,15), (10,260,48), carbon, 1)
                box(tray, "Heat spreader", (dx,-82,39), (12,263,7), red if i%2 else titanium, 2)
                for y in (-218,54):
                    box(tray, "Ejector", (dx,y,-1), (16,13,39), silver, 2)
        else:
            for y in (-183,-68,47):
                box(tray, "U.2 SSD", (x,y,8), (179,102,61), titanium, 5)
                box(tray, "Drive cover", (x,y,38), (164,91,5), carbon, 2)
                box(tray, "Drive marking", (x-49,y,42), (23,65,2), red)
                for dx in range(0,68,10):
                    box(tray, "Heat spreader", (x+dx,y,42), (5,68,5), gunmetal, 1)
        box(tray, "Power module", (x,246,5), (202,225,75), carbon, 5)
    return tray

standard = bpy.data.collections.new("Closed module")
box(standard, "Chassis", (0,5,0), (490,755,100), gunmetal, 3)
instance(standard, "Front", module, (0,0,0))

# The rear nodes use the same rack rails but carry different equipment.
storage = bpy.data.collections.new("Disk shelf")
box(storage, "Disk enclosure", (0,-8,0), (486,786,99), gunmetal, 4)
for i in range(10):
    x = -189 + 42*i
    box(storage, "Vertical caddy", (x,-405,0), (39,18,87), black, 3)
    box(storage, "Drive latch", (x,-416,-12), (31,7,48), titanium, 2)
    box(storage, "Recessed grip", (x,-420,-9), (19,3,33), rubber, 1)
    box(storage, "Drive light", (x,-415,29), (8,4,4), led if i%4 else white, 1)
for x in (-226,226):
    box(storage, "Shelf handle", (x,-415,0), (15,32,78), gunmetal, 4)

vent = bpy.data.collections.new("Vented blanking panel")
box(vent, "Bezel", (0,-388,0), (484,31,96), gunmetal, 3)
box(vent, "Opening", (0,-404,0), (425,6,78), void, 2)
for z in range(-30,31,15):
    box(vent, "Air guide", (0,-412,z), (423,14,6), gunmetal, 2, (24,0,0))
for x in (-224,224):
    pin(vent, "Captive screw", (x,-405,0), 5, 6, titanium, edge=1)

levels = {9: "cpu", 5: "ram", 1: "nvme"}
slides = {}

def build_rack(title, roof, upper, lower, bays):
    group = bpy.data.collections.new(title)
    instance(group, "Cabinet", cabinet, (0,0,0))
    instance(group, "Front roof panel", roof, (0,-173,0))
    instance(group, "ToR A", lower, (0,0,1397))
    instance(group, "ToR B", upper, (0,0,1481))
    for k in range(11):
        instance(group, "Bay %02d" % (k+1), bays.get(k, standard), (0,0,184+k*112))
    return group

main = build_rack("AlfaHost • primary", fans, dual, dual,
                  {k: make_tray(name) for k, name in levels.items()})
for k, name in levels.items():
    slides[name] = main.objects["Bay %02d" % (k+1)]
left = build_rack("AlfaHost • storage", grille, switch, right_feed,
                  {8: storage, 5: storage, 1: storage})
right = build_rack("AlfaHost • network", fans, left_feed, right_feed,
                   {9: vent, 6: dual, 2: vent})
wolf()
instance(studio, "Left node", left, (-1190, 160, 0))
instance(studio, "Right node", right, (373, 1320, 0))
instance(studio, "Main node", main, (355,-590,0))
box(studio, "Stage", (0,0,-36), (160000,160000,72), floor)
for i in range(3):
    loom(studio, "Optical fiber", [(-1190,25,11),(-1250-i*34,-607,9),(-815,-885-i*30,8),
        (-350,-915-i*23,8),(-147,-863-i*29,8), (250,-810-i*26,7)], 7, fiber if i==1 else rubber)
    loom(studio, "Optical fiber", [(534,-592,10),(926,-509-i*37,8),(1140+i*32,-143,9),
        (1250+i*31,140,9),(1095,680-i*25,8),(465,1220,8)], 7, fiber if i==2 else rubber)

def light(name, xyz, target, power, shape, color=(1,1,1)):
    data = bpy.data.lights.new(name, "AREA")
    data.shape = "RECTANGLE"
    data.energy = power
    data.size, data.size_y = shape
    data.color = color
    ob = place(studio, name, data, (0,0,0))
    ob.location = xyz
    ob.rotation_euler = (Vector(target)-ob.location).to_track_quat("-Z","Y").to_euler()
    return ob

light("Key softbox", (-1.6,-3.6,4.1),(0,-.7,1), 340, (3,1.4), (.94,.96,1))
light("Vertical strip", (2.6,-3.1,2.4),(.45,-1,.86), 195, (.48,2.65))
light("Top rim", (-1.1,1.7,3.8),(0,0,1.1), 340, (3,.75), (.85,.89,1))
light("Side rim", (2.6,2.9,2.4),(.5,0,.7), 90, (1.4,1.7), (.87,.89,1))
light("Red edge", (.91,.26,.70),(.74,-.45,.68), 3, (.55,1.23), (1,.002,.006)).data.shape = "ELLIPSE"
light("Badge softbox", (2.34,-.6,1.02),(.6,-.6,1.0), 24, (1.24,2.3))
light("Low edge", (-.66,-1.69,.43),(-.02,-.26,.30), 5, (.05,.64), (1,.004,.008))
for x,y in ((.355,-.981),(-1.19,-.231),(.373,.929)):
    light("Under cabinet", (x,y,.028),(x,y-.05,0), .54, (.46,.018), (1,.001,.005))
light("Red spill", (-.29,-.44,.68),(-.74,-.3,.7), 8, (.12,1.12), (1,.003,.008))
light("Red bounce", (.08,-2.45,.12),(.42,-.8,.35), 3, (2.5,.1), (1,.003,.004))

cam = place(studio, "Studio camera", bpy.data.cameras.new("Product lens"), (0,0,0))
scene.camera = cam
cam.data.lens = 49
cam.data.clip_start = .05
cam.data.clip_end = 48

def aim_camera():
    yaw = math.radians(32)
    pitch = math.radians(19)
    focus, distance = Vector((0, 0, .57)), 6.05
    if args.detail:
        focus, distance, pitch, yaw = Vector((.36,-1,1.03)), 1.22, .17, .50
    cam.location = focus + distance * Vector((math.sin(yaw)*math.cos(pitch), -math.cos(yaw)*math.cos(pitch), math.sin(pitch)))
    cam.rotation_euler = (focus-cam.location).to_track_quat("-Z","Y").to_euler()

aim_camera()
scene.render.fps = 30
scene.frame_end = 31
for name, slide in slides.items():
    for frame, position in [(1, 0), (31, -.62)]:
        slide.location.y = position
        slide.keyframe_insert(data_path="location", index=1, frame=frame)
    slide.location.y = 0
scene.frame_set(1)
if args.crop:
    scene.render.use_border = True
    scene.render.use_crop_to_border = True
    scene.render.border_min_x = .22
    scene.render.border_max_x = .52
    scene.render.border_min_y = 0
    scene.render.border_max_y = .68
if args.save:
    scene.render.filepath = "//AlfaHost.png"
    for area in bpy.context.screen.areas:
        if area.type == "VIEW_3D":
            view = area.spaces.active
            view.overlay.show_overlays = False
            view.region_3d.view_perspective = "CAMERA"
            view.shading.color_type = "MATERIAL"
            view.shading.show_cavity = True
    bpy.ops.wm.save_as_mainfile(filepath=str(args.output / "AlfaHost.blend"), compress=True)
for f in range(args.frames):
    frame = round(30*f/(args.frames-1))+1 if args.frames > 1 else 1
    scene.frame_set(frame)
    scene.render.filepath = str(args.output / ("rack-%03d.png" % f))
    bpy.ops.render.render(write_still=True)
