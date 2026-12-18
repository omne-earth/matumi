# The first world: a homestead on the level green of a gentle land (a tile of it: its level ground about [90, -135]) — a house, a bench and a
# lamp before its door (a house's door faces +z, toward where the view starts), birches, a pine and a
# beech about it, ferns and rocks at their feet, a stream below, under a clear day's sky.

sky "day" {
  sun_elevation = 38
  color         = "#9fc4e8"
}

land "meadow" {
  worldlike = "tile"
  with      = { size = 192, peak = 14, seed = 7 }
}

water "stream" {
  worldlike = "rivers"
  with      = { lakes = 1 }
}

thing "home" {
  worldlet = "house"
  at       = [87, -135]
}

thing "bench" {
  worldlet = "bench"
  at       = [92, -130.5]
  turn     = 15
}

thing "lamp" {
  worldlet = "lamp"
  at       = [88.5, -131.5]
}

thing "birch" {
  worldlet = "tree"
  at       = [97, -138]
  with     = { species = "silver_birch", height = 11, age = 0.8 }
}

thing "young-birch" {
  worldlet = "tree"
  at       = [100, -132]
  turn     = 140
  with     = { species = "silver_birch", height = 6.5, age = 0.5, seed = 9 }
}

thing "pine" {
  worldlet = "tree"
  at       = [77, -142]
  with     = { species = "scots_pine", height = 14 }
}

thing "beech" {
  worldlet = "tree"
  at       = [79, -126]
  with     = { species = "european_beech", height = 12, age = 0.8, seed = 4 }
}

thing "boulder" {
  worldlet = "rock"
  at       = [98.5, -128]
  turn     = 40
  with     = { kind = "granite", size = 1.6, moss = 0.6 }
}

thing "stone" {
  worldlet = "rock"
  at       = [82, -129]
  with     = { kind = "granite", size = 0.8, moss = 0.3, seed = 5 }
}

thing "ferns" {
  worldlet = "understory"
  at       = [99.5, -129]
  with     = { species = "fern", height = 0.7 }
}

thing "more-ferns" {
  worldlet = "understory"
  at       = [81, -127.5]
  turn     = 80
  with     = { species = "fern", height = 0.6, seed = 3 }
}
