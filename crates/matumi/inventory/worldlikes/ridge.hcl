# Made by make inventory-rootcause from the terrain-and-nature core itself (its uplift_ridge); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlike "ridge" {
  about  = "Raised land: a ridge lifted along its line, then worn by its rivers for its ages, its soil crept, its small relief laid over"
  aspect = "land"
  core   = "rootcause"
  export = "land"
  input "size" {
    default = 250
    about   = "metres across"
  }
  input "peak" {
    default = 60
    about   = "the ridge's height, metres"
  }
  input "azimuth" {
    default = 28
    about   = "the way the ridge runs, degrees"
  }
  input "erosion" {
    default = 0.8
    about   = "how long its rivers have worn it, millions of years (0: not at all)"
  }
  input "creep" {
    default = 300
    about   = "how long its soil has crept, years"
  }
  input "relief" {
    default = 1
    about   = "its small relief, metres"
  }
  input "seed" {
    default = 42
    about   = "another number, another of its kind"
  }
  pipe = <<PIPE
land = uplift_ridge(size=64, cell_m=${size / 64}, peak_m=${peak}, azimuth=${azimuth}, seed=${seed}) | erode_analytical(time_myr=${erosion}, stages=16) | soil_creep(years=${creep}) | detail_zero_drift(amp_m=${relief})
PIPE
}
