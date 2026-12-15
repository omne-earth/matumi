# Made by make inventory-rootcause from the terrain-and-nature core itself (its extract_cliffs); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlike "cliffs" {
  about  = "Cliffs: the land's steepest faces made rock of a kind — bedded, cracked, mossed"
  aspect = "cliffs"
  core   = "rootcause"
  export = "cliffs"
  input "rock" {
    default = "limestone"
    about   = "the cliffs' rock"
    options = ["granite", "sandstone", "limestone", "basalt", "slate", "fjord_overhang"]
  }
  input "slope" {
    default = 36
    about   = "how steep a face must be to be a cliff, degrees"
  }
  input "count" {
    default = 5
    about   = "how many cliffs at most"
  }
  input "size" {
    default = 18
    about   = "a cliff's size, metres"
  }
  input "joints" {
    default = 3
    about   = "how many sets of cracks"
  }
  input "burial" {
    default = 0.38
    about   = "how deep they sit in the land, from 0 to 1"
  }
  input "moss" {
    default = 0.35
    about   = "how much moss, from 0 to 1"
  }
  pipe = <<PIPE
cliffs = extract_cliffs(terrain="land", lithology="${rock}", min_slope=${slope}, max_cliffs=${count}, size_m=${size}, joints=${joints}, burial=${burial}, moss=${moss})
PIPE
}
