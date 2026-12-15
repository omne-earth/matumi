# Made by make inventory-sculta from the solid-modelling core itself (its cone); tried by the core,
# every part watertight. Not edited by hand: made again when the core moves.

worldlet "cone" {
  about = "A cone, or a cone with its top cut off, standing"
  core  = "sculta"
  input "base" {
    default = 0.5
    about   = "its base's radius, metres"
  }
  input "top" {
    default = 0
    about   = "its top's radius, metres (0: a point)"
  }
  input "height" {
    default = 1
    about   = "metres"
  }
  input "sides" {
    default = 32
    about   = "how many sides round: fewer, more faceted"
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
cone = cone(${base}, ${top}, ${height}, segs=${sides}) | align_z0(0) | mat("cone", color=(${color[0]}, ${color[1]}, ${color[2]}), metallic=${metallic}, roughness=${roughness})
PIPE
}
