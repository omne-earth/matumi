# Made by make inventory-rootcause from the terrain-and-nature core itself (its biome_world); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlike "weather" {
  about  = "The sky of a weather over a biome: fair, clouded, overcast, fog, a rain storm, winter's snow — the world's light and its sky's colours"
  aspect = "sky"
  core   = "rootcause"
  export = "sky"
  input "weather" {
    default = "fair"
    about   = "the weather"
    options = ["fair", "cloudy", "overcast", "fog_whiteout", "rain_storm", "winter_snow"]
  }
  input "biome" {
    default = "04_temperate_broadleaf"
    about   = "the biome it is over"
    options = [
      "01_tropical_moist",
      "02_tropical_dry",
      "03_tropical_conifer",
      "04_temperate_broadleaf",
      "05_temperate_conifer",
      "06_boreal_taiga",
      "07_savanna",
      "08_temperate_grassland",
      "09_flooded_grassland",
      "10_montane_grassland",
      "11_tundra",
      "12_mediterranean",
      "13_desert",
      "14_mangroves",
      "15_coastal_headland",
    ]
  }
  pipe = <<PIPE
sky = biome_world(biome="${biome}", weather="${weather}", road=false, size=33, tex_res=64)
PIPE
}
