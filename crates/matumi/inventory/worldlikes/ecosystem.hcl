# Made by make inventory-rootcause from the terrain-and-nature core itself (its ecosystem); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlike "ecosystem" {
  about  = "What grows over the land: an ecosystem's trees and plants, grown for its years, where its slopes let them, keeping clear of its cliffs and its roads"
  aspect = "growth"
  core   = "rootcause"
  export = "growth"
  input "biome" {
    default = "temperate"
    about   = "the ecosystem"
    options = ["temperate", "alpine_timberline", "tropical", "arid_oasis"]
  }
  input "years" {
    default = 40
    about   = "how long it has grown"
  }
  input "density" {
    default = 1
    about   = "how thick, 1 as the ecosystem grows"
  }
  pipe = <<PIPE
growth = ecosystem(terrain="land", biome="${biome}", years=${years}, density=${density}, cliffs="cliffs", roads="roads")
PIPE
}
