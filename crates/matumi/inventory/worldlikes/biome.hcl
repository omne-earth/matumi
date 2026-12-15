# Made by make inventory-rootcause from the terrain-and-nature core itself (its biome_world); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlike "biome" {
  about  = "A whole land of one of the Earth's biomes: its relief, its ground, its water and what grows on it, its road — about a kilometre across"
  aspect = "land"
  core   = "rootcause"
  export = "land"
  input "biome" {
    default = "04_temperate_broadleaf"
    about   = "the biome"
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
  input "desert" {
    default = "scrub"
    about   = "of the desert biome, which desert"
    options = ["scrub", "gypsum", "red_outback", "oasis_erg", "sahara_dunes"]
  }
  input "weather" {
    default = "fair"
    about   = "its weather, as its ground shows it"
    options = ["fair", "cloudy", "overcast", "fog_whiteout", "rain_storm", "winter_snow"]
  }
  input "road" {
    default = true
    about   = "a road across it, or none"
  }
  input "seed" {
    default = 42
    about   = "another number, another of its kind"
  }
  pipe = <<PIPE
land = biome_world(biome="${biome}", desert_sub="${desert}", weather="${weather}", road=${road}, size=65, tex_res=256, seed=${seed})
PIPE
}
