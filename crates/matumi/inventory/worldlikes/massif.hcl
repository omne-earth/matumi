# Made by make inventory-rootcause from the terrain-and-nature core itself (its alpine_massif); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlike "massif" {
  about  = "Mountain land: a massif of peaks and valleys, eroded, snow above its snowline, sized to the world"
  aspect = "land"
  core   = "rootcause"
  export = "land"
  input "kind" {
    default = "emerald_crags"
    about   = "the massif's kind"
    options = ["jagged_peaks", "volcanic_ridge", "emerald_crags"]
  }
  input "detail" {
    default = "fast"
    about   = "how finely it is made: hero and cinema finer, and slower"
    options = ["fast", "hero", "cinema"]
  }
  input "size" {
    default = 200
    about   = "metres across"
  }
  input "peak" {
    default = 30
    about   = "the highest peak, metres"
  }
  input "snowline" {
    default = 0.44
    about   = "where its snow begins, a part of its height from 0 to 1"
  }
  input "texture" {
    default = 512
    about   = "its ground's picture, pixels across"
    options = [256, 512, 1024]
  }
  input "seed" {
    default = 42
    about   = "another number, another of its kind"
  }
  pipe = <<PIPE
land = alpine_massif(preset="${kind}", detail="${detail}", size=64, tex_res=${texture}, world_m=${size}, peak_m=${peak}, snowline=${snowline}, seed=${seed})
PIPE
}
