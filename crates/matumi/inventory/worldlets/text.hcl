# Made by make inventory-sculta from the solid-modelling core itself (its text3d); tried by the core,
# every part watertight. Not edited by hand: made again when the core moves.

worldlet "text" {
  about = "Words as solid letters, standing upright and facing the visitor: a sign's lettering"
  core  = "sculta"
  input "text" {
    default = "matumi"
    about   = "the words"
  }
  input "height" {
    default = 0.5
    about   = "a letter's height, metres"
  }
  input "depth" {
    default = 0.1
    about   = "the letters' thickness, metres"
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
text = text3d("${text}", height=${height}, depth=${depth}) | rot(90, 0, 0) | align_z0(0) | mat("text", color=(${color[0]}, ${color[1]}, ${color[2]}), metallic=${metallic}, roughness=${roughness})
PIPE
}
