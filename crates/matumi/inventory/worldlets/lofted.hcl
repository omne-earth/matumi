# Made by make inventory-sculta from the solid-modelling core itself (its loft); tried by the core,
# every part watertight. Not edited by hand: made again when the core moves.

worldlet "lofted" {
  about = "A skin drawn through outlines at their heights: a tapering tower, a hull, a body — each section (height, its outline's points)"
  core  = "sculta"
  input "sections" {
    default = "(0, [(-0.5,-0.5),(0.5,-0.5),(0.5,0.5),(-0.5,0.5)]), (0.6, [(-0.4,-0.4),(0.4,-0.4),(0.4,0.4),(-0.4,0.4)]), (1.2, [(-0.15,-0.15),(0.15,-0.15),(0.15,0.15),(-0.15,0.15)])"
    about   = "its sections, lowest first: each (height, [its outline's (x, y) points]), metres"
  }
  input "color" {
    default = [0.72, 0.72, 0.72]
    about   = "its colour, [r, g, b] from 0 to 1"
  }
  input "metallic" {
    default = 0
    about   = "how much a metal, from 0 to 1"
  }
  input "roughness" {
    default = 0.6
    about   = "how rough, from 0 (a mirror) to 1 (matt)"
  }
  pipe = <<PIPE
lofted = loft([${sections}]) | mat("lofted", color=(${color[0]}, ${color[1]}, ${color[2]}), metallic=${metallic}, roughness=${roughness})
PIPE
}
