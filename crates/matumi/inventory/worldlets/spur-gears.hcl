# Made by make inventory-sculta from the solid-modelling core itself (its guide's recipe "Meshing Spur Gears (Single-Call Parametric Assembly)", as written); tried by the core,
# every part watertight. Not edited by hand: made again when the core moves.

worldlet "spur-gears" {
  about = "The core's guide's recipe, as written: Meshing Spur Gears — pinion 28.00 × 28.00 × 8.00; wheel 51.71 × 51.71 × 8.00 (scale it to the world)"
  core  = "sculta"
  pipe = <<PIPE
units("mm")
m = 2.0
z1 = 12
z2 = 24
h = 8.0
cd = m * (z1 + z2) / 2

def ring(n, r, z=0) = [(r * cos(2 * pi * i / n), r * sin(2 * pi * i / n), z) for i in range(n)]

_hole = cyl(2.5, h + 4)
pinion = gear(z1, module=m, h=h, bore=3, z0=0)
  | mat("steel", color=(0.62, 0.68, 0.76), metallic=0.9, roughness=0.25)
wheel = gear(z2, module=m, h=h, bore=4, z0=0)
  | cut(_hole, at=ring(6, 13, h / 2))
  | rot(0, 0, 180 / z2)
  | move(cd, 0, 0)
  | mat("brass", color=(0.82, 0.66, 0.28), metallic=0.88, roughness=0.28)
PIPE
}
