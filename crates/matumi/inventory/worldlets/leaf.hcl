# Made by make inventory-rootcause from the terrain-and-nature core itself (its leaf); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlet "leaf" {
  about  = "A single leaf, its veins and its edge: small — scale it to be seen"
  core   = "rootcause"
  export = "leaf"
  input "kind" {
    default = "beech"
    about   = "whose leaf"
    options = ["beech", "oak", "maple", "birch", "tropical"]
  }
  input "margin" {
    default = "serrate"
    about   = "its edge"
    options = ["serrate", "lobed", "dentate", "crenate", "entire"]
  }
  input "seed" {
    default = 42
    about   = "another number, another of its kind"
  }
  pipe = <<PIPE
leaf = leaf(preset="${kind}", margin="${margin}", seed=${seed})
PIPE
}
