# Made by make inventory-sculta from the solid-modelling core itself (its guide's recipe "Helical Threaded Hex Bolt", as written); tried by the core,
# every part watertight. Not edited by hand: made again when the core moves.

worldlet "hex-bolt" {
  about = "The core's guide's recipe, as written: Helical Threaded Hex Bolt — bolt 1.40 × 1.21 × 1.34 (scale it to the world)"
  core  = "sculta"
  pipe = <<PIPE
_head = cyl(0.7, 0.4, segs=6, z0=0)
_shank = thread(0.32, 0.42, 0.16, 6) | align_z0(0.38)
bolt = _head | add(_shank)
  | mat("titanium", color=(0.74, 0.78, 0.84), metallic=0.92, roughness=0.22)
PIPE
}
