# Made by make inventory-rootcause from the terrain-and-nature core itself (its import_heightmap); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlike "heightmap" {
  about  = "Land from a measured place: the heights of a real mountain or canyon, sized to the world"
  aspect = "land"
  core   = "rootcause"
  export = "land"
  input "place" {
    default = "matterhorn"
    about   = "the place measured"
    options = ["matterhorn", "grand_canyon"]
  }
  input "size" {
    default = 250
    about   = "metres across"
  }
  input "height" {
    default = 80
    about   = "its highest point, metres"
  }
  pipe = <<PIPE
land = import_heightmap(demo="${place}", size=64, cell_m=${size / 64}, min_z_m=0.0, max_z_m=${height})
PIPE
}
