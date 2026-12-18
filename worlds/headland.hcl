# A coastal headland: basalt sea cliffs over an ocean, under a fair sky of cumulus — the land, its water and what
# grows on it one biome of the terrain-and-nature core, its sky that biome's weather.

sky "fair" {
  worldlike = "weather"
  with      = { biome = "15_coastal_headland", weather = "fair" }
}

land "headland" {
  worldlike = "biome"
  with      = { biome = "15_coastal_headland", weather = "fair", road = false }
}
