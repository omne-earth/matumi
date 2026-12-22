# A broadleaf forest: silver birch and beech over ferns and leaf litter, under a fair sky — the land and what grows
# on it one biome of the terrain-and-nature core, its sky that biome's weather.

sky "fair" {
  worldlike = "weather"
  with      = { biome = "04_temperate_broadleaf", weather = "fair" }
}

land "forest" {
  worldlike = "biome"
  with      = { biome = "04_temperate_broadleaf", weather = "fair", road = false }
}
