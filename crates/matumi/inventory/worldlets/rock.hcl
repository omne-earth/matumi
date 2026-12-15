# Made by make inventory-rootcause from the terrain-and-nature core itself (its rock); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlet "rock" {
  about  = "A rock, weathered: its kind's layering and joints, moss on it, partly buried"
  core   = "rootcause"
  export = "rock"
  input "kind" {
    default = "granite"
    about   = "the kind of rock"
    options = ["granite", "sandstone", "limestone", "basalt", "slate", "fjord_overhang"]
  }
  input "size" {
    default = 2
    about   = "metres across"
  }
  input "joints" {
    default = 3
    about   = "how many sets of cracks run through it"
  }
  input "moss" {
    default = 0.45
    about   = "how much moss, from 0 to 1"
  }
  input "burial" {
    default = 0.24
    about   = "how deep it sits in the ground, a part of it from 0 to 1"
  }
  input "seed" {
    default = 42
    about   = "another number, another of its kind"
  }
  pipe = <<PIPE
rock = rock(preset="${kind}", size_m=${size}, joints=${joints}, moss=${moss}, burial=${burial}, seed=${seed})
PIPE
}
