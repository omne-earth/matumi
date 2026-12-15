# Made by make inventory-rootcause from the terrain-and-nature core itself (its understory); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlet "understory" {
  about  = "A low plant: a fern, a shrub, a tussock of grass"
  core   = "rootcause"
  export = "plant"
  input "species" {
    default = "fern"
    about   = "the kind of plant"
    options = ["fern", "alpine_shrub", "tussock_grass"]
  }
  input "height" {
    default = 0.8
    about   = "metres"
  }
  input "age" {
    default = 0.85
    about   = "how grown, from 0 to 1"
  }
  input "season" {
    default = "summer"
    about   = "its season"
    options = ["summer", "spring", "autumn", "winter"]
  }
  input "seed" {
    default = 42
    about   = "another number, another of its kind"
  }
  pipe = <<PIPE
plant = understory(species="${species}", age=${age}, height=${height}, season="${season}", seed=${seed})
PIPE
}
