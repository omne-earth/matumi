# Made by make inventory-rootcause from the terrain-and-nature core itself (its world_tile); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlike "tile" {
  about  = "One tile of an endless land: the tile east (tx) and north (ty) of the first, each joining its neighbours without a seam; its corner at the world's middle, the tile lying to the east and north of it"
  aspect = "land"
  core   = "rootcause"
  export = "land"
  input "tx" {
    default = 0
    about   = "which tile, counted east"
  }
  input "ty" {
    default = 0
    about   = "which tile, counted north"
  }
  input "size" {
    default = 256
    about   = "metres across"
  }
  input "peak" {
    default = 60
    about   = "the land's height, metres"
  }
  input "azimuth" {
    default = 28
    about   = "the way its ridges run, degrees"
  }
  input "erosion" {
    default = 8
    about   = "how many stages its rivers have worn it"
  }
  input "seed" {
    default = 42
    about   = "another number, another of its kind"
  }
  pipe = <<PIPE
land = world_tile(tx=${tx}, ty=${ty}, size=65, cell_m=${size / 64}, peak_m=${peak}, azimuth=${azimuth}, erode_stages=${erosion}, seed=${seed})
PIPE
}
