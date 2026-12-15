# Made by make inventory-sculta from the solid-modelling core itself (its arc_tube); tried by the core,
# every part watertight. Not edited by hand: made again when the core moves.

worldlet "arc" {
  about = "A round tube bent along an arc, standing as an arch: a handle, a hoop, a gateway's bow"
  core  = "sculta"
  input "width" {
    default = 0.6
    about   = "half its span, metres"
  }
  input "rise" {
    default = 0.8
    about   = "its height, metres"
  }
  input "start" {
    default = 0
    about   = "where the arc begins, degrees (0 at one foot)"
  }
  input "end" {
    default = 180
    about   = "where it ends, degrees (180 at the other)"
  }
  input "radius" {
    default = 0.05
    about   = "the tube's radius, metres"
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
arc = arc_tube(center=(0, 0, 0), rx=${width}, rz=${rise}, start=${start}, end=${end}, r=${radius}) | align_z0(0) | mat("arc", color=(${color[0]}, ${color[1]}, ${color[2]}), metallic=${metallic}, roughness=${roughness})
PIPE
}
