# Made by make inventory-sculta from the solid-modelling core itself (its guide's recipe "Brushed-Steel 5-Hole Mounting Flange", as written); tried by the core,
# every part watertight. Not edited by hand: made again when the core moves.

worldlet "mounting-flange" {
  about = "The core's guide's recipe, as written: Brushed-Steel 5-Hole Mounting Flange — flange 4.00 × 2.00 × 0.40 (scale it to the world)"
  core  = "sculta"
  pipe = <<PIPE
flange = box(4, 2, 0.4)
  | mat("brushed_steel", color=(0.55, 0.68, 0.85), metallic=0.9, roughness=0.25)
  | cut(cyl(0.5, 1.0))
  | cut(cyl(0.25, 1.0), at=[(-1.4,-0.5,0), (-1.4,0.5,0), (1.4,-0.5,0), (1.4,0.5,0)])
section(flange, 0.0)
PIPE
}
