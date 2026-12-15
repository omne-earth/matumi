# Made by make inventory-sculta from the solid-modelling core itself (its revolve); tried by the core,
# every part watertight. Not edited by hand: made again when the core moves.

worldlet "revolved" {
  about = "A shape turned on a lathe: a profile of (radius, height) points spun about the upright — a vase, a bowl, a baluster, a dome"
  core  = "sculta"
  input "profile" {
    default = "(0.30,0.00),(0.42,0.30),(0.22,0.75),(0.30,0.95)"
    about   = "its profile's points, each (radius, height), metres: an open profile is closed to the axis"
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
revolved = revolve([${profile}], segs=${sides}) | align_z0(0) | mat("revolved", color=(${color[0]}, ${color[1]}, ${color[2]}), metallic=${metallic}, roughness=${roughness})
PIPE
}
