# Made by make inventory-rootcause from the terrain-and-nature core itself (its tree); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlet "stand-pine" {
  about  = "A Scots pine as it grows in a stand, drawn up among others: a tall bare trunk, its limbs high — its habit fitted to pines measured by laser"
  core   = "rootcause"
  export = "tree"
  input "limbs" {
    default = 69
    about   = "how many limbs"
  }
  input "crown_base" {
    default = 0.46
    about   = "where its crown begins, a part of its height from 0 to 1"
  }
  input "limb_reach" {
    default = 0.14
    about   = "how far its limbs reach, a part of its height"
  }
  input "limb_pitch" {
    default = 8
    about   = "its limbs' pitch, degrees"
  }
  input "taper" {
    default = 2.04
    about   = "how its wood thins from trunk to twig (the pipe model's exponent)"
  }
  input "safety" {
    default = 1.78
    about   = "how far its trunk is from buckling under its own weight"
  }
  pipe = <<PIPE
tree = tree("scots_pine", form="stand", limbs=${limbs}, crown_base=${crown_base}, limb_reach=${limb_reach}, limb_pitch_deg=${limb_pitch}, pipe_exponent=${taper}, buckling_safety=${safety})
PIPE
}
