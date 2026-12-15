# Made by make inventory-rootcause from the terrain-and-nature core itself (its road_network); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlike "roads" {
  about  = "Roads: a way found across the land, climbing no steeper than it may, keeping clear of the water"
  aspect = "roads"
  core   = "rootcause"
  export = "roads"
  input "style" {
    default = "gravel"
    about   = "what it is made of"
    options = ["gravel", "dirt_trail", "cobble", "asphalt"]
  }
  input "width" {
    default = 4.5
    about   = "metres"
  }
  input "grade" {
    default = 12
    about   = "the steepest it climbs, degrees"
  }
  pipe = <<PIPE
roads = road_network(terrain="land", water="water", style="${style}", width_m=${width}, max_grade_deg=${grade}, carve=false)
PIPE
}
