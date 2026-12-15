# Made by make inventory-sculta from the solid-modelling core itself (its icosphere); tried by the core,
# every part watertight. Not edited by hand: made again when the core moves.

worldlet "icosphere" {
  about = "A ball of equal triangles, with no poles, resting on the ground: at little detail, a faceted stone"
  core  = "sculta"
  input "radius" {
    default = 0.5
    about   = "metres"
  }
  input "detail" {
    default = 2
    about   = "how finely its triangles are split"
    options = [0, 1, 2, 3, 4, 5]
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
icosphere = icosphere(${radius}, subdiv=${detail}) | align_z0(0) | mat("icosphere", color=(${color[0]}, ${color[1]}, ${color[2]}), metallic=${metallic}, roughness=${roughness})
PIPE
}
