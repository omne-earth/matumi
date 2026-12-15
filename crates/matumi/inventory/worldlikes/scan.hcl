# Made by make inventory-rootcause from the terrain-and-nature core itself (its lidar_csf); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlike "scan" {
  about  = "Land as a laser scan finds it: a small scanned ground, its trees and buildings filtered away by a cloth laid over the points"
  aspect = "land"
  core   = "rootcause"
  export = "land"
  input "cloth" {
    default = 2
    about   = "the cloth's mesh, metres"
  }
  input "rigidity" {
    default = 2
    about   = "how stiff the cloth, 1 to 3"
  }
  input "threshold" {
    default = 0.45
    about   = "how near the cloth a point is ground, metres"
  }
  input "seed" {
    default = 42
    about   = "another number, another of its kind"
  }
  pipe = <<PIPE
land = lidar_csf(demo=true, cloth_m=${cloth}, rigidity=${rigidity}, thresh_m=${threshold}, seed=${seed})
PIPE
}
