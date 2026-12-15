# Made by make inventory-sculta from the solid-modelling core itself (its gear); tried by the core,
# every part watertight. Not edited by hand: made again when the core moves.

worldlet "gear" {
  about = "A gear wheel, its teeth cut true, lying flat"
  core  = "sculta"
  input "teeth" {
    default = 16
    about   = "how many teeth"
  }
  input "module" {
    default = 0.05
    about   = "a tooth's size: the wheel's radius is teeth × module / 2, metres"
  }
  input "height" {
    default = 0.1
    about   = "its thickness, metres"
  }
  input "bore" {
    default = 0.1
    about   = "its hole's radius, metres (0: none)"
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
gear = gear(${teeth}, module=${module}, h=${height}, bore=${bore}) | align_z0(0) | mat("gear", color=(${color[0]}, ${color[1]}, ${color[2]}), metallic=${metallic}, roughness=${roughness})
PIPE
}
