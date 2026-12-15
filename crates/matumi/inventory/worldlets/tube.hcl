# Made by make inventory-sculta from the solid-modelling core itself (its tube); tried by the core,
# every part watertight. Not edited by hand: made again when the core moves.

worldlet "tube" {
  about = "A round tube along a path of points: a rail, a pipe run, a rope, a branch"
  core  = "sculta"
  input "path" {
    default = "(0,0,0.05),(0,0,1),(0.5,0,1.5),(1.2,0,1.5)"
    about   = "its path's points, each (x, y, z), metres"
  }
  input "radius" {
    default = 0.05
    about   = "metres"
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
tube = tube([${path}], r=${radius}) | mat("tube", color=(${color[0]}, ${color[1]}, ${color[2]}), metallic=${metallic}, roughness=${roughness})
PIPE
}
