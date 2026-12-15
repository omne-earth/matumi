# Made by make inventory-sculta from the solid-modelling core itself (its sweep); tried by the core,
# every part watertight. Not edited by hand: made again when the core moves.

worldlet "swept" {
  about = "A flat outline carried along a curved path, tapering and twisting as it goes: a horn, a moulding, a tendril, a tusk"
  core  = "sculta"
  input "outline" {
    default = "(-0.1,-0.1),(0.1,-0.1),(0.1,0.1),(-0.1,0.1)"
    about   = "the outline carried, its (x, y) points, metres"
  }
  input "path" {
    default = "(0,0,0),(0,0,1),(0.8,0,1.6),(1.6,0,1.0)"
    about   = "the path's points it bends through, each (x, y, z), metres"
  }
  input "taper" {
    default = 0.4
    about   = "its size at the path's end, times its size at the start"
  }
  input "twist" {
    default = 0
    about   = "how far it turns along the path, degrees"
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
swept = sweep([${outline}], bezier([${path}]), scale_end=${taper}, twist=${twist}) | mat("swept", color=(${color[0]}, ${color[1]}, ${color[2]}), metallic=${metallic}, roughness=${roughness})
PIPE
}
