# Made by make inventory-rootcause from the terrain-and-nature core itself (its snow_field); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlike "snow" {
  about  = "Snow lying on the land: its depth, drifted by the wind"
  aspect = "snow"
  core   = "rootcause"
  export = "snow"
  input "depth" {
    default = 1.4
    about   = "metres"
  }
  input "wind" {
    default = 35
    about   = "where the wind blows from, degrees"
  }
  input "whiteout" {
    default = 0.65
    about   = "how much the air is snow, from 0 to 1"
  }
  input "light" {
    default = 18000
    about   = "the overcast sky's light, lux"
  }
  pipe = <<PIPE
snow = snow_field(terrain="land", depth_m=${depth}, wind_deg=${wind}, whiteout=${whiteout}, overcast_lux=${light})
PIPE
}
