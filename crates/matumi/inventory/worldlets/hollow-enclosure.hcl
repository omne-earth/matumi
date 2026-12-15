# Made by make inventory-sculta from the solid-modelling core itself (its guide's recipe "Beveled Hollow Enclosure", as written); tried by the core,
# every part watertight. Not edited by hand: made again when the core moves.

worldlet "hollow-enclosure" {
  about = "The core's guide's recipe, as written: Beveled Hollow Enclosure — enclosure 3.00 × 2.00 × 1.00 (scale it to the world)"
  core  = "sculta"
  pipe = <<PIPE
enclosure = box(3.0, 2.0, 1.0, z0=0)
  | bevel(vertical, 0.2, segs=3)
  | shell(0.15, open_top=true)
  | mat("anodized_teal", color=(0.18, 0.56, 0.60), metallic=0.7, roughness=0.35)
PIPE
}
