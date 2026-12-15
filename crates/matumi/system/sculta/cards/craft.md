# The craft of things that look real in this world: parts and their joins, organic forms, variation, materials — each example made by the core

A thing is its pipe's named parts, drawn together. Build it standing on z = 0, centred on x and y, in metres at its real size (a chair's seat 0.45 m up, a door 2 m, a barrel 0.9 m). The world places, turns and scales it.

Parts
- One part, one material: `name = shape | mat("oak", color=(r,g,b), roughness=…)`. A helper starts with `_` and is not drawn.
- A part is one solid. Pieces of one part must overlap a little (0.02 or more) and be joined (`add`, `union([...])`); pieces that do not touch are flagged FLOATING_SHELL — join them or give each its own name.
- Parts of different materials must touch without sharing volume, or the lint says PART_INTERSECTION. Cut the neighbour out of the part that meets it: keep the neighbour as a helper, then `| cut(_neighbour)`.
- The lint and the four views come back after each change: mend what they show before saying it is done.

Organic and turned forms
- `revolve` a profile of many (radius, height) points for anything turned or swelling: barrels, pots, trunks, domes. Begin and end the profile on the axis (r = 0) to close it yourself.
- `sphere | scale(sx, sy, sz)` for bodies, heads, boulders; `subsurf(1)` rounds a faceted form; `loft` through outlines for hulls and limbs; `sweep` along a `bezier` path for horns, tusks, handles (do sculta learn curves).
- Never leave a living thing boxy: a body is a scaled sphere or a loft, a limb a tapering cylinder or sweep.

Variation
- Repeat with comprehensions and `rand(i, seed)`: real pickets, stones, tiles and planks differ a little in height, turn and place. A row of identical boxes reads as a toy.

Materials
- Colours are display sRGB from 0 to 1; real surfaces are muted (wood 0.35–0.6, stone 0.4–0.6, never pure 1 or 0).
- Rough things: wood, stone, cloth, wool `roughness` 0.7–1.0, `metallic` 0. Metals: `metallic` 0.9–1.0, `roughness` 0.2–0.5 (wrought iron dark and rougher). Glass and water: `transmission`, `alpha` (do sculta learn transparency). Lamps: `emissive`.

A barrel: staves turned on a lathe, iron hoops that hug them (each hoop its own part, the staves cut out of it):

```sculta
_staves = revolve([(0.0,0.0),(0.30,0.00),(0.345,0.14),(0.375,0.32),(0.385,0.45),(0.375,0.58),(0.345,0.76),(0.30,0.90),(0.0,0.90)], segs=24)
def hoop(r, z) = torus(r, 0.014, segs=48) | move(0, 0, z) | cut(_staves) | mat("iron", color=(0.20, 0.20, 0.22), metallic=0.9, roughness=0.5)
staves = _staves | mat("oak", color=(0.50, 0.36, 0.22), roughness=0.8)
hoop_a = hoop(0.347, 0.14)
hoop_b = hoop(0.377, 0.32)
hoop_c = hoop(0.377, 0.58)
hoop_d = hoop(0.347, 0.76)
```

A picket fence: posts, rails and pickets one part of weathered wood, each picket overlapping the rails, their heights varied:

```sculta
_posts = [box(0.09, 0.09, 1.1, at=(i * 1.2, 0, 0.55)) for i in range(4)]
_rails = [box(3.7, 0.04, 0.08, at=(1.8, 0, z)) for z in [0.35, 0.85]]
_pickets = [box(0.07, 0.03, 0.85 + 0.06 * rand(i, 3), at=(0.15 + i * 0.15, -0.028, 0.47 + 0.03 * rand(i, 3))) for i in range(24)]
fence = union(_posts + _rails + _pickets) | move(-1.8, 0, 0)
  | mat("weathered_wood", color=(0.55, 0.50, 0.44), roughness=0.9)
```

A sheep: a woolly body (a scaled sphere, rounded), a dark head and four legs meeting it without sharing its volume:

```sculta
_wool = sphere(0.5, segs=24) | scale(1.2, 0.8, 0.75) | align_z0(0.38) | subsurf(1)
def leg(x, y) = cyl(0.045, 0.5, segs=12, at=(x, y, 0.25)) | cut(_wool) | mat("dark", color=(0.16, 0.14, 0.13), roughness=0.8)
wool = _wool | mat("wool", color=(0.88, 0.86, 0.80), roughness=1.0)
head = sphere(0.17, segs=16) | scale(1.35, 0.85, 0.9) | move(0.66, 0, 0.82) | cut(_wool)
  | mat("dark", color=(0.16, 0.14, 0.13), roughness=0.8)
leg_a = leg(0.36, 0.2)
leg_b = leg(0.36, -0.2)
leg_c = leg(-0.36, 0.2)
leg_d = leg(-0.36, -0.2)
```
