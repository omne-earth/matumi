# Made by make inventory-rootcause from the terrain-and-nature core itself (its neural_clouds); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlike "clouds" {
  about  = "The sky: the sun where it stands, the clouds' cover — the world's light and its sky's colours"
  aspect = "sky"
  core   = "rootcause"
  export = "sky"
  input "cover" {
    default = 0.45
    about   = "how cloudy, from 0 to 1"
  }
  input "sun" {
    default = 30
    about   = "the sun's elevation, degrees"
  }
  input "azimuth" {
    default = 130
    about   = "where the sun stands, degrees round from north"
  }
  pipe = <<PIPE
sky = neural_clouds(coverage=${cover}, sun_elev=${sun}, sun_az=${azimuth})
PIPE
}
