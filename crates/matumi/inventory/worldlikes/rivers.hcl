# Made by make inventory-rootcause from the terrain-and-nature core itself (its water_network); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlike "rivers" {
  about  = "Rivers and lakes: what the land's slopes gather, running down its valleys, falling where it is steep"
  aspect = "water"
  core   = "rootcause"
  export = "water"
  input "rivers" {
    default = 0.035
    about   = "how little a slope must gather to be a river: lower, more rivers"
  }
  input "lakes" {
    default = 6
    about   = "how deep a hollow fills to a lake, metres"
  }
  input "waterfalls" {
    default = 24
    about   = "how steep a river's bed must be to fall, degrees"
  }
  pipe = <<PIPE
water = water_network(terrain="land", river_thresh=${rivers}, lake_height_m=${lakes}, waterfall_deg=${waterfalls})
PIPE
}
