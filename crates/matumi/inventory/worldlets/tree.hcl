# Made by make inventory-rootcause from the terrain-and-nature core itself (its tree); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlet "tree" {
  about  = "A tree, grown as its species grows: its trunk, its branches, its leaves or needles"
  core   = "rootcause"
  export = "tree"
  input "species" {
    default = "scots_pine"
    about   = "the kind of tree"
    options = [
      "scots_pine",
      "european_beech",
      "banana",
      "coastal_redwood",
      "silver_birch",
      "japanese_maple",
      "weeping_willow",
      "fern",
      "alpine_shrub",
      "tussock_grass",
      "live_oak",
      "american_elm",
      "norway_spruce",
      "european_larch",
      "southern_magnolia",
      "acacia_umbrella",
      "tropical_palm",
      "mangrove_stilt",
      "tropical_broadleaf",
      "saguaro_cactus",
      "joshua_yucca",
      "creosote_shrub",
      "maquis_shrub",
      "meadow_grass_seedhead",
      "marsh_reed",
      "arctic_sedge",
      "eastern_white_pine",
      "italian_stone_pine",
      "longleaf_pine",
      "loblolly_pine",
      "virginia_pine",
      "shortleaf_pine",
      "austrian_pine",
      "japanese_white_pine",
      "japanese_red_pine",
      "ponderosa_pine",
      "colorado_blue_spruce",
      "white_spruce",
      "serbian_spruce",
      "balsam_fir",
      "fraser_fir",
      "white_fir",
      "korean_fir",
      "cedar_of_lebanon",
      "deodar_cedar",
      "eastern_hemlock",
      "douglas_fir",
      "northern_white_cedar",
      "western_redcedar",
      "eastern_redcedar",
      "hinoki_cypress",
      "japanese_cedar",
      "dawn_redwood",
      "bald_cypress",
      "tamarack",
      "giant_sequoia",
      "sugar_maple",
      "red_maple",
      "silver_maple",
      "boxelder",
      "bigleaf_maple",
      "white_oak",
      "northern_red_oak",
      "pin_oak",
      "bur_oak",
      "willow_oak",
      "river_birch",
      "paper_birch",
      "yellow_birch",
      "american_beech",
      "tulip_tree",
      "cucumber_magnolia",
      "bigleaf_magnolia",
      "flowering_dogwood",
      "eastern_redbud",
      "black_tupelo",
      "american_sweetgum",
      "american_sycamore",
      "honey_locust",
      "kentucky_coffeetree",
      "black_walnut",
      "shagbark_hickory",
      "pecan",
      "american_basswood",
      "american_persimmon",
      "sourwood",
      "sassafras",
      "carolina_silverbell",
      "american_holly",
      "common_hackberry",
      "black_locust",
      "african_tulip_tree",
      "asian_persimmon",
      "black_alder",
      "chinese_parasol_tree",
      "chinese_pistache",
      "cork_oak",
      "english_oak",
      "english_walnut",
      "european_hornbeam",
      "field_maple",
      "golden_rain_tree",
      "horse_chestnut",
      "jacaranda",
      "japanese_pagoda_tree",
      "japanese_snowbell",
      "japanese_zelkova",
      "katsura_tree",
      "kobus_magnolia",
      "kousa_dogwood",
      "littleleaf_linden",
      "loquat",
      "olive",
      "paper_mulberry",
      "paperbark_maple",
      "persian_ironwood",
      "peruvian_pepper_tree",
      "princess_tree",
      "royal_poinciana",
      "snow_gum",
      "strawberry_tree",
      "sweet_cherry",
      "sweet_chestnut",
      "sycamore_maple",
      "weeping_bottlebrush",
      "white_mulberry",
    ]
  }
  input "height" {
    default = 13.5
    about   = "metres"
  }
  input "age" {
    default = 0.85
    about   = "how grown, from 0 (a sapling) to 1 (full)"
  }
  input "season" {
    default = "summer"
    about   = "its leaves' season"
    options = ["summer", "spring", "autumn", "winter"]
  }
  input "seed" {
    default = 42
    about   = "another number, another of its kind"
  }
  pipe = <<PIPE
tree = tree("${species}", height=${height}, age=${age}, season="${season}", seed=${seed})
PIPE
}
