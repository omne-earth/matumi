# A valley among crags: the first world's house, tree, bench and lamp on mountain land, its
# rivers, its woods and its afternoon sky.

sky "afternoon" {
  worldlike = "clouds"
  with      = { cover = 0.4, sun = 28, azimuth = 220 }
}

land "crags" {
  worldlike = "massif"
  with      = { kind = "emerald_crags", size = 200, peak = 30 }
}

water "streams" {
  worldlike = "rivers"
  with      = { lakes = 2 }
}

growth "woods" {
  worldlike = "ecosystem"
  with      = { biome = "alpine_timberline", years = 50, density = 0.8 }
}

thing "home" {
  worldlet = "house"
  at       = [-3, 0]
}

thing "tall-pine" {
  worldlet = "tree"
  at       = [7, -4]
}

thing "bench" {
  worldlet = "bench"
  at       = [2, 4.5]
  turn     = 15
}

thing "lamp" {
  worldlet = "lamp"
  at       = [-1.5, 3.5]
}
