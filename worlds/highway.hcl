# A Mediterranean highway: a road through maquis, live oaks and pines, under a fair sky — the land, its road and
# what grows by it one biome of the terrain-and-nature core, its sky that biome's weather.

sky "fair" {
  worldlike = "weather"
  with      = { biome = "12_mediterranean", weather = "fair" }
}

land "coast-road" {
  worldlike = "biome"
  with      = { biome = "12_mediterranean", weather = "fair", road = true }
}
