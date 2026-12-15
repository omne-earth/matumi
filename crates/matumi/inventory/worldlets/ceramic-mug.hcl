# Made by make inventory-sculta from the solid-modelling core itself (its guide's recipe "Ceramic Mug (Shell + Arc Handle)", as written); tried by the core,
# every part watertight. Not edited by hand: made again when the core moves.

worldlet "ceramic-mug" {
  about = "The core's guide's recipe, as written: Ceramic Mug — mug 1.31 × 1.00 × 1.00 (scale it to the world)"
  core  = "sculta"
  pipe = <<PIPE
_body = cyl(0.5, 1.0, segs=32, z0=0) | shell(0.08, open_top=true)
_handle = arc_tube(center=(0.48, 0, 0.5), rx=0.26, rz=0.28, start=-85, end=85, r=0.065)
mug = _body | add(_handle)
  | mat("terracotta", color=(0.72, 0.36, 0.24), metallic=0.0, roughness=0.72)
PIPE
}
