# Made by make inventory-sculta from the solid-modelling core itself (its pipe); tried by the core,
# every part watertight. Not edited by hand: made again when the core moves.

worldlet "pipe" {
  about = "A hollow cylinder, standing: a pipe, a well's wall, a barrel's stave ring"
  core  = "sculta"
  input "outer" {
    default = 0.5
    about   = "its outer radius, metres"
  }
  input "inner" {
    default = 0.4
    about   = "its inner radius, metres"
  }
  input "height" {
    default = 1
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
pipe = pipe(${outer}, ${inner}, ${height}) | align_z0(0) | mat("pipe", color=(${color[0]}, ${color[1]}, ${color[2]}), metallic=${metallic}, roughness=${roughness})
PIPE
}
