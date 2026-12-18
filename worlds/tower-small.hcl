# tower-small: a building made to be walked in and to be held whole in a memory — 3 floors, each a hall with a stair
# and eight rooms of one kind (zen, library, workshop, gallery, kitchen, observatory, music, garden, archive, tea), 24 rooms, 599 things — by make world-building
# (scripts/world/building.mjs), not by hand. Metres from its middle: x along its length (32 m), z across it (24 m);
# a floor every 3.6 m. A floor is one thing (its slab, its walls, its stair); what stands in a room is named by what
# it is and where: <what>-<kind>-room-<a to h>-<floor>f. Each room has one treasure of its own (a material and a
# creature) on a plinth in its middle. The building's door is at the hall's east end, on the ground floor.

sky "fair" {
  worldlike = "weather"
  with      = { biome = "04_temperate_broadleaf", weather = "fair" }
}

ground "lawn" {
  size  = 400
  color = "#5d7a4a"
}

thing "floor-1f" {
  core = "sculta"
  at   = [0, 0]
  pipe = <<PIPE
_slab = box(32, 24, 0.2, at=(0, 0, -0.1))
slab = _slab | mat("stone", color=(0.42, 0.42, 0.44), roughness=0.9)
_walls = union([box(32, 0.2, 3.4, at=(0, 11.9, 1.7)), box(32, 0.2, 3.4, at=(0, -11.9, 1.7)), box(0.2, 24, 3.4, at=(15.9, 0, 1.7)), box(0.2, 24, 3.4, at=(-15.9, 0, 1.7)), box(32, 0.2, 3.4, at=(0, 4, 1.7)), box(32, 0.2, 3.4, at=(0, -4, 1.7)), box(0.2, 8, 3.4, at=(-8, 8, 1.7)), box(0.2, 8, 3.4, at=(-8, -8, 1.7)), box(0.2, 8, 3.4, at=(0, 8, 1.7)), box(0.2, 8, 3.4, at=(0, -8, 1.7)), box(0.2, 8, 3.4, at=(8, 8, 1.7)), box(0.2, 8, 3.4, at=(8, -8, 1.7))])
walls = _walls | cut(union([box(1.4, 0.6, 2.3, at=(-12, 4, 1.15)), box(1.4, 0.6, 2.3, at=(-12, -4, 1.15)), box(3, 0.6, 1.4, at=(-12, 11.9, 1.7)), box(3, 0.6, 1.4, at=(-12, -11.9, 1.7)), box(1.4, 0.6, 2.3, at=(-4, 4, 1.15)), box(1.4, 0.6, 2.3, at=(-4, -4, 1.15)), box(3, 0.6, 1.4, at=(-4, 11.9, 1.7)), box(3, 0.6, 1.4, at=(-4, -11.9, 1.7)), box(1.4, 0.6, 2.3, at=(4, 4, 1.15)), box(1.4, 0.6, 2.3, at=(4, -4, 1.15)), box(3, 0.6, 1.4, at=(4, 11.9, 1.7)), box(3, 0.6, 1.4, at=(4, -11.9, 1.7)), box(1.4, 0.6, 2.3, at=(12, 4, 1.15)), box(1.4, 0.6, 2.3, at=(12, -4, 1.15)), box(3, 0.6, 1.4, at=(12, 11.9, 1.7)), box(3, 0.6, 1.4, at=(12, -11.9, 1.7)), box(0.6, 3, 1.4, at=(-15.9, 0, 1.7)), box(0.6, 2.2, 2.6, at=(15.9, 0, 1.3))])) | mat("plaster", color=(0.86, 0.83, 0.74), roughness=0.85)
treads = union([box(0.32, 2.0, 0.06, at=(-6.85 + i * 0.3, 0, 0.18 * (i + 1) - 0.03)) for i in range(20)]) | mat("oak", color=(0.50, 0.36, 0.22), roughness=0.7)
well = union([box(6.2, 0.1, 3.4, at=(-4, 1.1, 1.7)), box(6.2, 0.1, 3.4, at=(-4, -1.1, 1.7)), box(0.1, 2.3, 3.4, at=(-0.95, 0, 1.7))]) | mat("screen", color=(0.30, 0.31, 0.34), roughness=0.8)
PIPE
}

thing "plinth-of-the-jade-crane-zen-room-a-1f" {
  worldlet = "cylinder"
  at       = [-12, -8]
  on       = "floor-1f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "jade-crane-zen-room-a-1f" {
  worldlet = "icosphere"
  at       = [-12, -8]
  on       = "plinth-of-the-jade-crane-zen-room-a-1f"
  with     = { radius = 0.18, detail = 1, color = [0.3, 0.62, 0.45], roughness = 0.35 }
}

thing "vase-zen-room-a-1f" {
  worldlet = "vase"
  at       = [-10.2, -6.2]
  on       = "floor-1f"
  turn     = 360
}

thing "stone-lantern-zen-room-a-1f-1" {
  worldlet = "cylinder"
  at       = [-10.3, -7.4]
  on       = "floor-1f"
  turn     = 150
  with     = { radius = 0.16, height = 0.96, sides = 6, color = [0.43, 0.43, 0.42] }
}

thing "stone-lantern-zen-room-a-1f-2" {
  worldlet = "cylinder"
  at       = [-15.1, -8.6]
  on       = "floor-1f"
  turn     = 270
  with     = { radius = 0.16, height = 0.97, sides = 6, color = [0.44, 0.44, 0.43] }
}

thing "cushion-zen-room-a-1f-3" {
  worldlet = "cylinder"
  at       = [-13.8, -11]
  on       = "floor-1f"
  turn     = 300
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.41, 0.22], roughness = 0.95 }
}

thing "cushion-zen-room-a-1f-4" {
  worldlet = "cylinder"
  at       = [-12.6, -9.9]
  on       = "floor-1f"
  turn     = 30
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.27, 0.22], roughness = 0.95 }
}

thing "garden-stone-zen-room-a-1f-5" {
  worldlet = "icosphere"
  at       = [-15.1, -5]
  on       = "floor-1f"
  turn     = 240
  with     = { radius = 0.25, detail = 1, color = [0.42, 0.42, 0.41], roughness = 0.95 }
}

thing "stone-lantern-zen-room-a-1f-6" {
  worldlet = "cylinder"
  at       = [-11.4, -11.1]
  on       = "floor-1f"
  turn     = 180
  with     = { radius = 0.16, height = 1.15, sides = 6, color = [0.59, 0.58, 0.57] }
}

thing "tatami-mat-zen-room-a-1f-7" {
  worldlet = "box"
  at       = [-9.1, -8.6]
  on       = "floor-1f"
  turn     = 60
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.71, 0.74, 0.42], roughness = 0.95 }
}

thing "tatami-mat-zen-room-a-1f-8" {
  worldlet = "box"
  at       = [-9, -7.4]
  on       = "floor-1f"
  turn     = 60
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.66, 0.69, 0.42], roughness = 0.95 }
}

thing "cushion-zen-room-a-1f-9" {
  worldlet = "cylinder"
  at       = [-13.9, -7.3]
  on       = "floor-1f"
  turn     = 210
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.41, 0.22], roughness = 0.95 }
}

thing "cushion-zen-room-a-1f-10" {
  worldlet = "cylinder"
  at       = [-15, -11]
  on       = "floor-1f"
  turn     = 150
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.32, 0.22], roughness = 0.95 }
}

thing "stone-lantern-zen-room-a-1f-11" {
  worldlet = "cylinder"
  at       = [-13.9, -5.1]
  on       = "floor-1f"
  turn     = 60
  with     = { radius = 0.16, height = 1.11, sides = 6, color = [0.55, 0.55, 0.53] }
}

thing "garden-stone-zen-room-a-1f-12" {
  worldlet = "icosphere"
  at       = [-13.8, -8.5]
  on       = "floor-1f"
  turn     = 60
  with     = { radius = 0.35, detail = 1, color = [0.55, 0.54, 0.53], roughness = 0.95 }
}

thing "low-table-zen-room-a-1f-13" {
  worldlet = "box"
  at       = [-11.5, -9.7]
  on       = "floor-1f"
  turn     = 150
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.41, 0.29, 0.16] }
}

thing "stone-lantern-zen-room-a-1f-14" {
  worldlet = "cylinder"
  at       = [-13.8, -6.3]
  on       = "floor-1f"
  turn     = 300
  with     = { radius = 0.16, height = 1.03, sides = 6, color = [0.49, 0.49, 0.48] }
}

thing "garden-stone-zen-room-a-1f-15" {
  worldlet = "icosphere"
  at       = [-10.2, -8.7]
  on       = "floor-1f"
  turn     = 330
  with     = { radius = 0.22, detail = 1, color = [0.38, 0.38, 0.38], roughness = 0.95 }
}

thing "incense-jar-on-low-table-zen-room-a-1f-13" {
  worldlet = "revolved"
  at       = [-11.4, -9.8]
  on       = "low-table-zen-room-a-1f-13"
  with     = { profile = "(0.0,0.0),(0.09,0.0),(0.15,0.14),(0.11,0.33),(0.06,0.41),(0.0,0.41)", sides = 14, color = [0.47, 0.47, 0.46] }
}

thing "plinth-of-the-amber-crane-zen-room-b-1f" {
  worldlet = "cylinder"
  at       = [-4, -8]
  on       = "floor-1f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "amber-crane-zen-room-b-1f" {
  worldlet = "icosphere"
  at       = [-4, -8]
  on       = "plinth-of-the-amber-crane-zen-room-b-1f"
  with     = { radius = 0.17, detail = 2, color = [0.85, 0.55, 0.15], roughness = 0.35 }
}

thing "painted-rock-zen-room-b-1f" {
  worldlet = "painted-rock"
  at       = [-7, -6.2]
  on       = "floor-1f"
  turn     = 135
}

thing "cushion-zen-room-b-1f-1" {
  worldlet = "cylinder"
  at       = [-5.9, -10.9]
  on       = "floor-1f"
  turn     = 150
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.41, 0.22], roughness = 0.95 }
}

thing "tatami-mat-zen-room-b-1f-2" {
  worldlet = "box"
  at       = [-7, -8.5]
  on       = "floor-1f"
  turn     = 30
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.67, 0.7, 0.42], roughness = 0.95 }
}

thing "tatami-mat-zen-room-b-1f-3" {
  worldlet = "box"
  at       = [-4.7, -11.1]
  on       = "floor-1f"
  turn     = 210
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.71, 0.73, 0.42], roughness = 0.95 }
}

thing "low-table-zen-room-b-1f-4" {
  worldlet = "box"
  at       = [-7.1, -9.8]
  on       = "floor-1f"
  turn     = 210
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.48, 0.34, 0.2] }
}

thing "cushion-zen-room-b-1f-5" {
  worldlet = "cylinder"
  at       = [-5.8, -8.6]
  on       = "floor-1f"
  turn     = 90
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.34, 0.22], roughness = 0.95 }
}

thing "low-table-zen-room-b-1f-6" {
  worldlet = "box"
  at       = [-0.9, -6.3]
  on       = "floor-1f"
  turn     = 0
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.52, 0.37, 0.22] }
}

thing "garden-stone-zen-room-b-1f-7" {
  worldlet = "icosphere"
  at       = [-2.2, -9.7]
  on       = "floor-1f"
  turn     = 120
  with     = { radius = 0.33, detail = 1, color = [0.52, 0.52, 0.5], roughness = 0.95 }
}

thing "garden-stone-zen-room-b-1f-8" {
  worldlet = "icosphere"
  at       = [-5.7, -9.9]
  on       = "floor-1f"
  turn     = 240
  with     = { radius = 0.29, detail = 1, color = [0.46, 0.46, 0.45], roughness = 0.95 }
}

thing "tatami-mat-zen-room-b-1f-9" {
  worldlet = "box"
  at       = [-5.9, -7.3]
  on       = "floor-1f"
  turn     = 270
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.64, 0.68, 0.42], roughness = 0.95 }
}

thing "tatami-mat-zen-room-b-1f-10" {
  worldlet = "box"
  at       = [-0.9, -11.1]
  on       = "floor-1f"
  turn     = 330
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.67, 0.7, 0.42], roughness = 0.95 }
}

thing "garden-stone-zen-room-b-1f-11" {
  worldlet = "icosphere"
  at       = [-5.9, -5.1]
  on       = "floor-1f"
  turn     = 120
  with     = { radius = 0.41, detail = 1, color = [0.62, 0.61, 0.59], roughness = 0.95 }
}

thing "tatami-mat-zen-room-b-1f-12" {
  worldlet = "box"
  at       = [-2.1, -10.9]
  on       = "floor-1f"
  turn     = 210
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.72, 0.74, 0.42], roughness = 0.95 }
}

thing "low-table-zen-room-b-1f-13" {
  worldlet = "box"
  at       = [-7.1, -7.4]
  on       = "floor-1f"
  turn     = 180
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.43, 0.3, 0.18] }
}

thing "stone-lantern-zen-room-b-1f-14" {
  worldlet = "cylinder"
  at       = [-0.9, -7.4]
  on       = "floor-1f"
  turn     = 330
  with     = { radius = 0.16, height = 1.14, sides = 6, color = [0.58, 0.57, 0.56] }
}

thing "low-table-zen-room-b-1f-15" {
  worldlet = "box"
  at       = [-1, -5.1]
  on       = "floor-1f"
  turn     = 330
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.59, 0.42, 0.25] }
}

thing "cushion-zen-room-b-1f-16" {
  worldlet = "cylinder"
  at       = [-6.9, -10.9]
  on       = "floor-1f"
  turn     = 150
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.4, 0.22], roughness = 0.95 }
}

thing "low-table-zen-room-b-1f-17" {
  worldlet = "box"
  at       = [-7, -4.9]
  on       = "floor-1f"
  turn     = 90
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.55, 0.39, 0.23] }
}

thing "cushion-zen-room-b-1f-18" {
  worldlet = "cylinder"
  at       = [-4.6, -9.8]
  on       = "floor-1f"
  turn     = 300
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.41, 0.22], roughness = 0.95 }
}

thing "tea-bowl-on-low-table-zen-room-b-1f-4" {
  worldlet = "revolved"
  at       = [-7, -9.8]
  on       = "low-table-zen-room-b-1f-4"
  with     = { profile = "(0.0,0.0),(0.07,0.0),(0.16,0.06),(0.17,0.11),(0.0,0.04)", sides = 14, color = [0.5, 0.44, 0.3] }
}

thing "tea-bowl-on-low-table-zen-room-b-1f-6" {
  worldlet = "revolved"
  at       = [-1, -6.2]
  on       = "low-table-zen-room-b-1f-6"
  with     = { profile = "(0.0,0.0),(0.08,0.0),(0.19,0.07),(0.2,0.12),(0.0,0.05)", sides = 14, color = [0.5, 0.49, 0.3] }
}

thing "incense-jar-on-low-table-zen-room-b-1f-13" {
  worldlet = "revolved"
  at       = [-7, -7.4]
  on       = "low-table-zen-room-b-1f-13"
  with     = { profile = "(0.0,0.0),(0.09,0.0),(0.16,0.14),(0.11,0.34),(0.06,0.42),(0.0,0.42)", sides = 14, color = [0.5, 0.5, 0.49] }
}

thing "incense-jar-on-low-table-zen-room-b-1f-15" {
  worldlet = "revolved"
  at       = [-1, -5]
  on       = "low-table-zen-room-b-1f-15"
  with     = { profile = "(0.0,0.0),(0.09,0.0),(0.15,0.14),(0.11,0.32),(0.05,0.41),(0.0,0.41)", sides = 14, color = [0.46, 0.46, 0.45] }
}

thing "tea-bowl-on-low-table-zen-room-b-1f-17" {
  worldlet = "revolved"
  at       = [-7, -5]
  on       = "low-table-zen-room-b-1f-17"
  with     = { profile = "(0.0,0.0),(0.08,0.0),(0.18,0.07),(0.19,0.11),(0.0,0.04)", sides = 14, color = [0.5, 0.47, 0.3] }
}

thing "plinth-of-the-obsidian-crane-zen-room-c-1f" {
  worldlet = "cylinder"
  at       = [4, -8]
  on       = "floor-1f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "obsidian-crane-zen-room-c-1f" {
  worldlet = "icosphere"
  at       = [4, -8]
  on       = "plinth-of-the-obsidian-crane-zen-room-c-1f"
  with     = { radius = 0.19, detail = 1, color = [0.08, 0.08, 0.1], roughness = 0.35 }
}

thing "painted-rock-zen-room-c-1f" {
  worldlet = "painted-rock"
  at       = [7, -7.4]
  on       = "floor-1f"
  turn     = 270
}

thing "garden-stone-zen-room-c-1f-1" {
  worldlet = "icosphere"
  at       = [5.9, -6.3]
  on       = "floor-1f"
  turn     = 270
  with     = { radius = 0.25, detail = 1, color = [0.41, 0.41, 0.41], roughness = 0.95 }
}

thing "stone-lantern-zen-room-c-1f-2" {
  worldlet = "cylinder"
  at       = [5.7, -8.5]
  on       = "floor-1f"
  turn     = 210
  with     = { radius = 0.16, height = 0.92, sides = 6, color = [0.39, 0.39, 0.39] }
}

thing "low-table-zen-room-c-1f-3" {
  worldlet = "box"
  at       = [1.1, -7.3]
  on       = "floor-1f"
  turn     = 300
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.41, 0.29, 0.16] }
}

thing "cushion-zen-room-c-1f-4" {
  worldlet = "cylinder"
  at       = [3.4, -11]
  on       = "floor-1f"
  turn     = 180
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.26, 0.22], roughness = 0.95 }
}

thing "cushion-zen-room-c-1f-5" {
  worldlet = "cylinder"
  at       = [2.2, -5]
  on       = "floor-1f"
  turn     = 330
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.34, 0.22], roughness = 0.95 }
}

thing "low-table-zen-room-c-1f-6" {
  worldlet = "box"
  at       = [4.7, -11.1]
  on       = "floor-1f"
  turn     = 60
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.43, 0.3, 0.18] }
}

thing "stone-lantern-zen-room-c-1f-7" {
  worldlet = "cylinder"
  at       = [1.1, -4.9]
  on       = "floor-1f"
  turn     = 270
  with     = { radius = 0.16, height = 1.04, sides = 6, color = [0.5, 0.49, 0.48] }
}

thing "tatami-mat-zen-room-c-1f-8" {
  worldlet = "box"
  at       = [2.3, -10.9]
  on       = "floor-1f"
  turn     = 330
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.71, 0.73, 0.42], roughness = 0.95 }
}

thing "low-table-zen-room-c-1f-9" {
  worldlet = "box"
  at       = [5.8, -11]
  on       = "floor-1f"
  turn     = 210
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.39, 0.27, 0.15] }
}

thing "low-table-zen-room-c-1f-10" {
  worldlet = "box"
  at       = [5.9, -7.5]
  on       = "floor-1f"
  turn     = 30
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.51, 0.36, 0.22] }
}

thing "low-table-zen-room-c-1f-11" {
  worldlet = "box"
  at       = [0.9, -8.7]
  on       = "floor-1f"
  turn     = 90
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.39, 0.27, 0.16] }
}

thing "garden-stone-zen-room-c-1f-12" {
  worldlet = "icosphere"
  at       = [2.2, -7.4]
  on       = "floor-1f"
  turn     = 270
  with     = { radius = 0.25, detail = 1, color = [0.42, 0.42, 0.42], roughness = 0.95 }
}

thing "garden-stone-zen-room-c-1f-13" {
  worldlet = "icosphere"
  at       = [7, -11.1]
  on       = "floor-1f"
  turn     = 150
  with     = { radius = 0.35, detail = 1, color = [0.55, 0.54, 0.53], roughness = 0.95 }
}

thing "tatami-mat-zen-room-c-1f-14" {
  worldlet = "box"
  at       = [6.9, -5]
  on       = "floor-1f"
  turn     = 240
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.68, 0.71, 0.42], roughness = 0.95 }
}

thing "garden-stone-zen-room-c-1f-15" {
  worldlet = "icosphere"
  at       = [2.2, -9.7]
  on       = "floor-1f"
  turn     = 0
  with     = { radius = 0.23, detail = 1, color = [0.39, 0.39, 0.39], roughness = 0.95 }
}

thing "cushion-zen-room-c-1f-16" {
  worldlet = "cylinder"
  at       = [7, -8.7]
  on       = "floor-1f"
  turn     = 180
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.36, 0.22], roughness = 0.95 }
}

thing "garden-stone-zen-room-c-1f-17" {
  worldlet = "icosphere"
  at       = [1.1, -11.1]
  on       = "floor-1f"
  turn     = 180
  with     = { radius = 0.37, detail = 1, color = [0.57, 0.56, 0.54], roughness = 0.95 }
}

thing "incense-jar-on-low-table-zen-room-c-1f-3" {
  worldlet = "revolved"
  at       = [1, -7.4]
  on       = "low-table-zen-room-c-1f-3"
  with     = { profile = "(0.0,0.0),(0.08,0.0),(0.14,0.12),(0.1,0.3),(0.05,0.38),(0.0,0.38)", sides = 14, color = [0.39, 0.39, 0.39] }
}

thing "incense-jar-on-low-table-zen-room-c-1f-6" {
  worldlet = "revolved"
  at       = [4.6, -11]
  on       = "low-table-zen-room-c-1f-6"
  with     = { profile = "(0.0,0.0),(0.09,0.0),(0.15,0.14),(0.11,0.33),(0.06,0.41),(0.0,0.41)", sides = 14, color = [0.47, 0.46, 0.46] }
}

thing "tea-bowl-on-low-table-zen-room-c-1f-9" {
  worldlet = "revolved"
  at       = [5.8, -11]
  on       = "low-table-zen-room-c-1f-9"
  with     = { profile = "(0.0,0.0),(0.06,0.0),(0.15,0.05),(0.16,0.09),(0.0,0.03)", sides = 14, color = [0.5, 0.41, 0.3] }
}

thing "tea-bowl-on-low-table-zen-room-c-1f-10" {
  worldlet = "revolved"
  at       = [5.8, -7.4]
  on       = "low-table-zen-room-c-1f-10"
  with     = { profile = "(0.0,0.0),(0.07,0.0),(0.16,0.06),(0.17,0.1),(0.0,0.04)", sides = 14, color = [0.5, 0.43, 0.3] }
}

thing "incense-jar-on-low-table-zen-room-c-1f-11" {
  worldlet = "revolved"
  at       = [1, -8.6]
  on       = "low-table-zen-room-c-1f-11"
  with     = { profile = "(0.0,0.0),(0.08,0.0),(0.14,0.12),(0.1,0.3),(0.05,0.39),(0.0,0.39)", sides = 14, color = [0.4, 0.4, 0.39] }
}

thing "plinth-of-the-ivory-crane-zen-room-d-1f" {
  worldlet = "cylinder"
  at       = [12, -8]
  on       = "floor-1f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "ivory-crane-zen-room-d-1f" {
  worldlet = "icosphere"
  at       = [12, -8]
  on       = "plinth-of-the-ivory-crane-zen-room-d-1f"
  with     = { radius = 0.16, detail = 2, color = [0.92, 0.9, 0.8], roughness = 0.35 }
}

thing "vase-zen-room-d-1f" {
  worldlet = "vase"
  at       = [9, -6.2]
  on       = "floor-1f"
  turn     = 270
}

thing "tatami-mat-zen-room-d-1f-1" {
  worldlet = "box"
  at       = [13.9, -5.1]
  on       = "floor-1f"
  turn     = 270
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.64, 0.68, 0.42], roughness = 0.95 }
}

thing "low-table-zen-room-d-1f-2" {
  worldlet = "box"
  at       = [15, -9.9]
  on       = "floor-1f"
  turn     = 330
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.44, 0.31, 0.18] }
}

thing "cushion-zen-room-d-1f-3" {
  worldlet = "cylinder"
  at       = [9, -9.8]
  on       = "floor-1f"
  turn     = 60
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.3, 0.22], roughness = 0.95 }
}

thing "stone-lantern-zen-room-d-1f-4" {
  worldlet = "cylinder"
  at       = [12.5, -11]
  on       = "floor-1f"
  turn     = 210
  with     = { radius = 0.16, height = 1.18, sides = 6, color = [0.61, 0.6, 0.58] }
}

thing "stone-lantern-zen-room-d-1f-5" {
  worldlet = "cylinder"
  at       = [14.9, -6.1]
  on       = "floor-1f"
  turn     = 90
  with     = { radius = 0.16, height = 1.03, sides = 6, color = [0.49, 0.48, 0.47] }
}

thing "low-table-zen-room-d-1f-6" {
  worldlet = "box"
  at       = [8.9, -5.1]
  on       = "floor-1f"
  turn     = 90
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.48, 0.34, 0.2] }
}

thing "garden-stone-zen-room-d-1f-7" {
  worldlet = "icosphere"
  at       = [15, -7.3]
  on       = "floor-1f"
  turn     = 330
  with     = { radius = 0.3, detail = 1, color = [0.47, 0.47, 0.46], roughness = 0.95 }
}

thing "cushion-zen-room-d-1f-8" {
  worldlet = "cylinder"
  at       = [10.3, -9.9]
  on       = "floor-1f"
  turn     = 270
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.37, 0.22], roughness = 0.95 }
}

thing "tatami-mat-zen-room-d-1f-9" {
  worldlet = "box"
  at       = [11.5, -9.7]
  on       = "floor-1f"
  turn     = 210
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.7, 0.73, 0.42], roughness = 0.95 }
}

thing "cushion-zen-room-d-1f-10" {
  worldlet = "cylinder"
  at       = [14.9, -8.5]
  on       = "floor-1f"
  turn     = 0
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.31, 0.22], roughness = 0.95 }
}

thing "garden-stone-zen-room-d-1f-11" {
  worldlet = "icosphere"
  at       = [14.9, -5.1]
  on       = "floor-1f"
  turn     = 150
  with     = { radius = 0.27, detail = 1, color = [0.44, 0.43, 0.43], roughness = 0.95 }
}

thing "low-table-zen-room-d-1f-12" {
  worldlet = "box"
  at       = [10.2, -6.3]
  on       = "floor-1f"
  turn     = 150
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.46, 0.33, 0.19] }
}

thing "cushion-zen-room-d-1f-13" {
  worldlet = "cylinder"
  at       = [12.5, -9.9]
  on       = "floor-1f"
  turn     = 180
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.35, 0.22], roughness = 0.95 }
}

thing "garden-stone-zen-room-d-1f-14" {
  worldlet = "icosphere"
  at       = [9, -11]
  on       = "floor-1f"
  turn     = 300
  with     = { radius = 0.22, detail = 1, color = [0.38, 0.38, 0.38], roughness = 0.95 }
}

thing "cushion-zen-room-d-1f-15" {
  worldlet = "cylinder"
  at       = [10.1, -11.1]
  on       = "floor-1f"
  turn     = 330
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.26, 0.22], roughness = 0.95 }
}

thing "low-table-zen-room-d-1f-16" {
  worldlet = "box"
  at       = [9.1, -8.6]
  on       = "floor-1f"
  turn     = 330
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.54, 0.38, 0.23] }
}

thing "tatami-mat-zen-room-d-1f-17" {
  worldlet = "box"
  at       = [10.2, -7.5]
  on       = "floor-1f"
  turn     = 240
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.63, 0.67, 0.42], roughness = 0.95 }
}

thing "tatami-mat-zen-room-d-1f-18" {
  worldlet = "box"
  at       = [15, -11.1]
  on       = "floor-1f"
  turn     = 330
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.67, 0.7, 0.42], roughness = 0.95 }
}

thing "tea-bowl-on-low-table-zen-room-d-1f-2" {
  worldlet = "revolved"
  at       = [15, -9.8]
  on       = "low-table-zen-room-d-1f-2"
  with     = { profile = "(0.0,0.0),(0.09,0.0),(0.2,0.08),(0.21,0.13),(0.0,0.05)", sides = 14, color = [0.49, 0.5, 0.3] }
}

thing "incense-jar-on-low-table-zen-room-d-1f-6" {
  worldlet = "revolved"
  at       = [9, -5]
  on       = "low-table-zen-room-d-1f-6"
  with     = { profile = "(0.0,0.0),(0.09,0.0),(0.16,0.15),(0.11,0.34),(0.06,0.43),(0.0,0.43)", sides = 14, color = [0.52, 0.51, 0.5] }
}

thing "tea-bowl-on-low-table-zen-room-d-1f-12" {
  worldlet = "revolved"
  at       = [10.2, -6.2]
  on       = "low-table-zen-room-d-1f-12"
  with     = { profile = "(0.0,0.0),(0.09,0.0),(0.2,0.08),(0.21,0.13),(0.0,0.05)", sides = 14, color = [0.49, 0.5, 0.3] }
}

thing "incense-jar-on-low-table-zen-room-d-1f-16" {
  worldlet = "revolved"
  at       = [9, -8.6]
  on       = "low-table-zen-room-d-1f-16"
  with     = { profile = "(0.0,0.0),(0.09,0.0),(0.15,0.14),(0.11,0.33),(0.06,0.41),(0.0,0.41)", sides = 14, color = [0.47, 0.47, 0.46] }
}

thing "plinth-of-the-cobalt-crane-zen-room-e-1f" {
  worldlet = "cylinder"
  at       = [-12, 8]
  on       = "floor-1f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "cobalt-crane-zen-room-e-1f" {
  worldlet = "icosphere"
  at       = [-12, 8]
  on       = "plinth-of-the-cobalt-crane-zen-room-e-1f"
  with     = { radius = 0.16, detail = 1, color = [0.12, 0.25, 0.75], roughness = 0.35 }
}

thing "painted-rock-zen-room-e-1f" {
  worldlet = "painted-rock"
  at       = [-9, 11]
  on       = "floor-1f"
  turn     = 135
}

thing "low-table-zen-room-e-1f-1" {
  worldlet = "box"
  at       = [-15, 7.4]
  on       = "floor-1f"
  turn     = 120
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.37, 0.25, 0.14] }
}

thing "low-table-zen-room-e-1f-2" {
  worldlet = "box"
  at       = [-8.9, 9.8]
  on       = "floor-1f"
  turn     = 60
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.43, 0.3, 0.17] }
}

thing "low-table-zen-room-e-1f-3" {
  worldlet = "box"
  at       = [-11.4, 9.8]
  on       = "floor-1f"
  turn     = 30
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.37, 0.26, 0.15] }
}

thing "stone-lantern-zen-room-e-1f-4" {
  worldlet = "cylinder"
  at       = [-10.1, 6.3]
  on       = "floor-1f"
  turn     = 360
  with     = { radius = 0.16, height = 1.11, sides = 6, color = [0.56, 0.55, 0.54] }
}

thing "stone-lantern-zen-room-e-1f-5" {
  worldlet = "cylinder"
  at       = [-9, 8.6]
  on       = "floor-1f"
  turn     = 330
  with     = { radius = 0.16, height = 0.99, sides = 6, color = [0.46, 0.45, 0.45] }
}

thing "low-table-zen-room-e-1f-6" {
  worldlet = "box"
  at       = [-13.8, 8.7]
  on       = "floor-1f"
  turn     = 60
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.54, 0.39, 0.23] }
}

thing "stone-lantern-zen-room-e-1f-7" {
  worldlet = "cylinder"
  at       = [-8.9, 7.5]
  on       = "floor-1f"
  turn     = 360
  with     = { radius = 0.16, height = 1.2, sides = 6, color = [0.63, 0.62, 0.6] }
}

thing "low-table-zen-room-e-1f-8" {
  worldlet = "box"
  at       = [-14.9, 9.9]
  on       = "floor-1f"
  turn     = 180
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.42, 0.29, 0.17] }
}

thing "tatami-mat-zen-room-e-1f-9" {
  worldlet = "box"
  at       = [-10.1, 7.5]
  on       = "floor-1f"
  turn     = 240
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.64, 0.67, 0.42], roughness = 0.95 }
}

thing "low-table-zen-room-e-1f-10" {
  worldlet = "box"
  at       = [-11.3, 11.1]
  on       = "floor-1f"
  turn     = 30
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.6, 0.43, 0.26] }
}

thing "garden-stone-zen-room-e-1f-11" {
  worldlet = "icosphere"
  at       = [-13.9, 9.9]
  on       = "floor-1f"
  turn     = 240
  with     = { radius = 0.26, detail = 1, color = [0.43, 0.43, 0.42], roughness = 0.95 }
}

thing "tatami-mat-zen-room-e-1f-12" {
  worldlet = "box"
  at       = [-9.1, 6.2]
  on       = "floor-1f"
  turn     = 270
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.63, 0.67, 0.42], roughness = 0.95 }
}

thing "cushion-zen-room-e-1f-13" {
  worldlet = "cylinder"
  at       = [-15, 4.9]
  on       = "floor-1f"
  turn     = 180
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.27, 0.22], roughness = 0.95 }
}

thing "garden-stone-zen-room-e-1f-14" {
  worldlet = "icosphere"
  at       = [-15, 8.7]
  on       = "floor-1f"
  turn     = 120
  with     = { radius = 0.34, detail = 1, color = [0.52, 0.52, 0.51], roughness = 0.95 }
}

thing "low-table-zen-room-e-1f-15" {
  worldlet = "box"
  at       = [-13.8, 6.1]
  on       = "floor-1f"
  turn     = 330
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.53, 0.37, 0.22] }
}

thing "tatami-mat-zen-room-e-1f-16" {
  worldlet = "box"
  at       = [-10.1, 11]
  on       = "floor-1f"
  turn     = 330
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.62, 0.66, 0.42], roughness = 0.95 }
}

thing "garden-stone-zen-room-e-1f-17" {
  worldlet = "icosphere"
  at       = [-13.8, 7.3]
  on       = "floor-1f"
  turn     = 240
  with     = { radius = 0.4, detail = 1, color = [0.61, 0.6, 0.58], roughness = 0.95 }
}

thing "incense-jar-on-low-table-zen-room-e-1f-1" {
  worldlet = "revolved"
  at       = [-15, 7.4]
  on       = "low-table-zen-room-e-1f-1"
  with     = { profile = "(0.0,0.0),(0.09,0.0),(0.15,0.14),(0.11,0.33),(0.06,0.41),(0.0,0.41)", sides = 14, color = [0.47, 0.46, 0.46] }
}

thing "incense-jar-on-low-table-zen-room-e-1f-2" {
  worldlet = "revolved"
  at       = [-9, 9.8]
  on       = "low-table-zen-room-e-1f-2"
  with     = { profile = "(0.0,0.0),(0.08,0.0),(0.14,0.12),(0.1,0.3),(0.05,0.38),(0.0,0.38)", sides = 14, color = [0.39, 0.39, 0.39] }
}

thing "tea-bowl-on-low-table-zen-room-e-1f-3" {
  worldlet = "revolved"
  at       = [-11.4, 9.8]
  on       = "low-table-zen-room-e-1f-3"
  with     = { profile = "(0.0,0.0),(0.07,0.0),(0.15,0.06),(0.16,0.1),(0.0,0.03)", sides = 14, color = [0.5, 0.43, 0.3] }
}

thing "incense-jar-on-low-table-zen-room-e-1f-6" {
  worldlet = "revolved"
  at       = [-13.8, 8.6]
  on       = "low-table-zen-room-e-1f-6"
  with     = { profile = "(0.0,0.0),(0.09,0.0),(0.16,0.15),(0.11,0.34),(0.06,0.43),(0.0,0.43)", sides = 14, color = [0.51, 0.51, 0.5] }
}

thing "tea-bowl-on-low-table-zen-room-e-1f-8" {
  worldlet = "revolved"
  at       = [-15, 9.8]
  on       = "low-table-zen-room-e-1f-8"
  with     = { profile = "(0.0,0.0),(0.07,0.0),(0.17,0.06),(0.18,0.11),(0.0,0.04)", sides = 14, color = [0.5, 0.45, 0.3] }
}

thing "tea-bowl-on-low-table-zen-room-e-1f-10" {
  worldlet = "revolved"
  at       = [-11.4, 11]
  on       = "low-table-zen-room-e-1f-10"
  with     = { profile = "(0.0,0.0),(0.06,0.0),(0.14,0.05),(0.15,0.09),(0.0,0.03)", sides = 14, color = [0.5, 0.41, 0.3] }
}

thing "incense-jar-on-low-table-zen-room-e-1f-15" {
  worldlet = "revolved"
  at       = [-13.8, 6.2]
  on       = "low-table-zen-room-e-1f-15"
  with     = { profile = "(0.0,0.0),(0.08,0.0),(0.15,0.13),(0.1,0.31),(0.05,0.4),(0.0,0.4)", sides = 14, color = [0.42, 0.42, 0.42] }
}

thing "plinth-of-the-crimson-crane-zen-room-f-1f" {
  worldlet = "cylinder"
  at       = [-4, 8]
  on       = "floor-1f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "crimson-crane-zen-room-f-1f" {
  worldlet = "icosphere"
  at       = [-4, 8]
  on       = "plinth-of-the-crimson-crane-zen-room-f-1f"
  with     = { radius = 0.17, detail = 2, color = [0.7, 0.08, 0.12], roughness = 0.35 }
}

thing "vase-zen-room-f-1f" {
  worldlet = "vase"
  at       = [-2.2, 5]
  on       = "floor-1f"
  turn     = 225
}

thing "stone-lantern-zen-room-f-1f-1" {
  worldlet = "cylinder"
  at       = [-6.9, 4.9]
  on       = "floor-1f"
  turn     = 360
  with     = { radius = 0.16, height = 0.92, sides = 6, color = [0.4, 0.4, 0.4] }
}

thing "tatami-mat-zen-room-f-1f-2" {
  worldlet = "box"
  at       = [-0.9, 10.9]
  on       = "floor-1f"
  turn     = 120
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.67, 0.7, 0.42], roughness = 0.95 }
}

thing "stone-lantern-zen-room-f-1f-3" {
  worldlet = "cylinder"
  at       = [-5.8, 6.3]
  on       = "floor-1f"
  turn     = 30
  with     = { radius = 0.16, height = 0.92, sides = 6, color = [0.39, 0.39, 0.39] }
}

thing "stone-lantern-zen-room-f-1f-4" {
  worldlet = "cylinder"
  at       = [-7.1, 8.7]
  on       = "floor-1f"
  turn     = 210
  with     = { radius = 0.16, height = 1, sides = 6, color = [0.47, 0.46, 0.46] }
}

thing "stone-lantern-zen-room-f-1f-5" {
  worldlet = "cylinder"
  at       = [-7, 9.8]
  on       = "floor-1f"
  turn     = 90
  with     = { radius = 0.16, height = 1.05, sides = 6, color = [0.5, 0.5, 0.49] }
}

thing "garden-stone-zen-room-f-1f-6" {
  worldlet = "icosphere"
  at       = [-1.1, 5]
  on       = "floor-1f"
  turn     = 60
  with     = { radius = 0.37, detail = 1, color = [0.57, 0.56, 0.55], roughness = 0.95 }
}

thing "low-table-zen-room-f-1f-7" {
  worldlet = "box"
  at       = [-0.9, 8.6]
  on       = "floor-1f"
  turn     = 60
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.49, 0.35, 0.21] }
}

thing "low-table-zen-room-f-1f-8" {
  worldlet = "box"
  at       = [-5.8, 8.5]
  on       = "floor-1f"
  turn     = 30
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.52, 0.37, 0.22] }
}

thing "tatami-mat-zen-room-f-1f-9" {
  worldlet = "box"
  at       = [-3.5, 11]
  on       = "floor-1f"
  turn     = 210
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.66, 0.7, 0.42], roughness = 0.95 }
}

thing "low-table-zen-room-f-1f-10" {
  worldlet = "box"
  at       = [-4.5, 11]
  on       = "floor-1f"
  turn     = 210
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.45, 0.32, 0.18] }
}

thing "cushion-zen-room-f-1f-11" {
  worldlet = "cylinder"
  at       = [-1.1, 9.9]
  on       = "floor-1f"
  turn     = 30
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.31, 0.22], roughness = 0.95 }
}

thing "garden-stone-zen-room-f-1f-12" {
  worldlet = "icosphere"
  at       = [-5.7, 9.9]
  on       = "floor-1f"
  turn     = 240
  with     = { radius = 0.41, detail = 1, color = [0.61, 0.6, 0.59], roughness = 0.95 }
}

thing "garden-stone-zen-room-f-1f-13" {
  worldlet = "icosphere"
  at       = [-5.8, 5]
  on       = "floor-1f"
  turn     = 150
  with     = { radius = 0.39, detail = 1, color = [0.59, 0.58, 0.56], roughness = 0.95 }
}

thing "cushion-zen-room-f-1f-14" {
  worldlet = "cylinder"
  at       = [-2.1, 9.8]
  on       = "floor-1f"
  turn     = 270
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.28, 0.22], roughness = 0.95 }
}

thing "garden-stone-zen-room-f-1f-15" {
  worldlet = "icosphere"
  at       = [-6.9, 7.4]
  on       = "floor-1f"
  turn     = 60
  with     = { radius = 0.38, detail = 1, color = [0.58, 0.57, 0.56], roughness = 0.95 }
}

thing "tea-bowl-on-low-table-zen-room-f-1f-7" {
  worldlet = "revolved"
  at       = [-1, 8.6]
  on       = "low-table-zen-room-f-1f-7"
  with     = { profile = "(0.0,0.0),(0.08,0.0),(0.18,0.07),(0.19,0.12),(0.0,0.04)", sides = 14, color = [0.5, 0.47, 0.3] }
}

thing "incense-jar-on-low-table-zen-room-f-1f-8" {
  worldlet = "revolved"
  at       = [-5.8, 8.6]
  on       = "low-table-zen-room-f-1f-8"
  with     = { profile = "(0.0,0.0),(0.08,0.0),(0.15,0.13),(0.1,0.31),(0.05,0.4),(0.0,0.4)", sides = 14, color = [0.42, 0.42, 0.42] }
}

thing "incense-jar-on-low-table-zen-room-f-1f-10" {
  worldlet = "revolved"
  at       = [-4.6, 11]
  on       = "low-table-zen-room-f-1f-10"
  with     = { profile = "(0.0,0.0),(0.09,0.0),(0.15,0.14),(0.11,0.32),(0.05,0.41),(0.0,0.41)", sides = 14, color = [0.46, 0.46, 0.45] }
}

thing "plinth-of-the-silver-crane-zen-room-g-1f" {
  worldlet = "cylinder"
  at       = [4, 8]
  on       = "floor-1f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "silver-crane-zen-room-g-1f" {
  worldlet = "icosphere"
  at       = [4, 8]
  on       = "plinth-of-the-silver-crane-zen-room-g-1f"
  with     = { radius = 0.17, detail = 1, color = [0.75, 0.76, 0.78], metallic = 1.0, roughness = 0.25 }
}

thing "painted-rock-zen-room-g-1f" {
  worldlet = "painted-rock"
  at       = [5.8, 6.2]
  on       = "floor-1f"
  turn     = 135
}

thing "garden-stone-zen-room-g-1f-1" {
  worldlet = "icosphere"
  at       = [2.3, 7.5]
  on       = "floor-1f"
  turn     = 120
  with     = { radius = 0.26, detail = 1, color = [0.43, 0.43, 0.42], roughness = 0.95 }
}

thing "low-table-zen-room-g-1f-2" {
  worldlet = "box"
  at       = [1, 5.1]
  on       = "floor-1f"
  turn     = 120
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.58, 0.42, 0.25] }
}

thing "tatami-mat-zen-room-g-1f-3" {
  worldlet = "box"
  at       = [1, 11.1]
  on       = "floor-1f"
  turn     = 240
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.69, 0.71, 0.42], roughness = 0.95 }
}

thing "cushion-zen-room-g-1f-4" {
  worldlet = "cylinder"
  at       = [1, 7.4]
  on       = "floor-1f"
  turn     = 150
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.36, 0.22], roughness = 0.95 }
}

thing "tatami-mat-zen-room-g-1f-5" {
  worldlet = "box"
  at       = [5.8, 9.9]
  on       = "floor-1f"
  turn     = 360
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.68, 0.71, 0.42], roughness = 0.95 }
}

thing "tatami-mat-zen-room-g-1f-6" {
  worldlet = "box"
  at       = [2.1, 5]
  on       = "floor-1f"
  turn     = 30
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.64, 0.67, 0.42], roughness = 0.95 }
}

thing "cushion-zen-room-g-1f-7" {
  worldlet = "cylinder"
  at       = [4.7, 10.9]
  on       = "floor-1f"
  turn     = 180
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.33, 0.22], roughness = 0.95 }
}

thing "tatami-mat-zen-room-g-1f-8" {
  worldlet = "box"
  at       = [5.9, 7.4]
  on       = "floor-1f"
  turn     = 180
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.7, 0.73, 0.42], roughness = 0.95 }
}

thing "garden-stone-zen-room-g-1f-9" {
  worldlet = "icosphere"
  at       = [7, 4.9]
  on       = "floor-1f"
  turn     = 330
  with     = { radius = 0.24, detail = 1, color = [0.4, 0.4, 0.4], roughness = 0.95 }
}

thing "stone-lantern-zen-room-g-1f-10" {
  worldlet = "cylinder"
  at       = [7.1, 11]
  on       = "floor-1f"
  turn     = 60
  with     = { radius = 0.16, height = 0.97, sides = 6, color = [0.44, 0.44, 0.43] }
}

thing "cushion-zen-room-g-1f-11" {
  worldlet = "cylinder"
  at       = [1, 8.5]
  on       = "floor-1f"
  turn     = 150
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.34, 0.22], roughness = 0.95 }
}

thing "low-table-zen-room-g-1f-12" {
  worldlet = "box"
  at       = [6.9, 9.8]
  on       = "floor-1f"
  turn     = 150
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.54, 0.39, 0.23] }
}

thing "stone-lantern-zen-room-g-1f-13" {
  worldlet = "cylinder"
  at       = [1, 6.2]
  on       = "floor-1f"
  turn     = 270
  with     = { radius = 0.16, height = 1.19, sides = 6, color = [0.63, 0.62, 0.6] }
}

thing "garden-stone-zen-room-g-1f-14" {
  worldlet = "icosphere"
  at       = [7, 8.5]
  on       = "floor-1f"
  turn     = 210
  with     = { radius = 0.28, detail = 1, color = [0.46, 0.45, 0.45], roughness = 0.95 }
}

thing "garden-stone-zen-room-g-1f-15" {
  worldlet = "icosphere"
  at       = [4.6, 9.9]
  on       = "floor-1f"
  turn     = 330
  with     = { radius = 0.29, detail = 1, color = [0.46, 0.46, 0.45], roughness = 0.95 }
}

thing "incense-jar-on-low-table-zen-room-g-1f-2" {
  worldlet = "revolved"
  at       = [1, 5]
  on       = "low-table-zen-room-g-1f-2"
  with     = { profile = "(0.0,0.0),(0.08,0.0),(0.14,0.12),(0.1,0.31),(0.05,0.39),(0.0,0.39)", sides = 14, color = [0.4, 0.4, 0.4] }
}

thing "incense-jar-on-low-table-zen-room-g-1f-12" {
  worldlet = "revolved"
  at       = [7, 9.8]
  on       = "low-table-zen-room-g-1f-12"
  with     = { profile = "(0.0,0.0),(0.09,0.0),(0.15,0.13),(0.11,0.32),(0.05,0.41),(0.0,0.41)", sides = 14, color = [0.45, 0.45, 0.44] }
}

thing "plinth-of-the-golden-crane-zen-room-h-1f" {
  worldlet = "cylinder"
  at       = [12, 8]
  on       = "floor-1f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "golden-crane-zen-room-h-1f" {
  worldlet = "icosphere"
  at       = [12, 8]
  on       = "plinth-of-the-golden-crane-zen-room-h-1f"
  with     = { radius = 0.18, detail = 2, color = [0.9, 0.7, 0.25], metallic = 1.0, roughness = 0.25 }
}

thing "vase-zen-room-h-1f" {
  worldlet = "vase"
  at       = [15, 6.2]
  on       = "floor-1f"
  turn     = 315
}

thing "tatami-mat-zen-room-h-1f-1" {
  worldlet = "box"
  at       = [10.1, 11]
  on       = "floor-1f"
  turn     = 0
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.66, 0.69, 0.42], roughness = 0.95 }
}

thing "tatami-mat-zen-room-h-1f-2" {
  worldlet = "box"
  at       = [10.2, 6.1]
  on       = "floor-1f"
  turn     = 120
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.63, 0.67, 0.42], roughness = 0.95 }
}

thing "tatami-mat-zen-room-h-1f-3" {
  worldlet = "box"
  at       = [9, 7.4]
  on       = "floor-1f"
  turn     = 300
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.62, 0.66, 0.42], roughness = 0.95 }
}

thing "garden-stone-zen-room-h-1f-4" {
  worldlet = "icosphere"
  at       = [11.5, 9.8]
  on       = "floor-1f"
  turn     = 60
  with     = { radius = 0.33, detail = 1, color = [0.52, 0.52, 0.5], roughness = 0.95 }
}

thing "low-table-zen-room-h-1f-5" {
  worldlet = "box"
  at       = [14.9, 8.7]
  on       = "floor-1f"
  turn     = 210
  with     = { width = 1.1, depth = 0.7, height = 0.32, color = [0.49, 0.35, 0.21] }
}

thing "tatami-mat-zen-room-h-1f-6" {
  worldlet = "box"
  at       = [15, 7.4]
  on       = "floor-1f"
  turn     = 240
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.67, 0.7, 0.42], roughness = 0.95 }
}

thing "tatami-mat-zen-room-h-1f-7" {
  worldlet = "box"
  at       = [11.5, 10.9]
  on       = "floor-1f"
  turn     = 180
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.68, 0.71, 0.42], roughness = 0.95 }
}

thing "tatami-mat-zen-room-h-1f-8" {
  worldlet = "box"
  at       = [9, 8.7]
  on       = "floor-1f"
  turn     = 90
  with     = { width = 1.8, depth = 0.9, height = 0.05, color = [0.63, 0.67, 0.42], roughness = 0.95 }
}

thing "cushion-zen-room-h-1f-9" {
  worldlet = "cylinder"
  at       = [12.7, 11.1]
  on       = "floor-1f"
  turn     = 360
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.32, 0.22], roughness = 0.95 }
}

thing "cushion-zen-room-h-1f-10" {
  worldlet = "cylinder"
  at       = [10.1, 9.7]
  on       = "floor-1f"
  turn     = 120
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.28, 0.22], roughness = 0.95 }
}

thing "stone-lantern-zen-room-h-1f-11" {
  worldlet = "cylinder"
  at       = [13.9, 7.3]
  on       = "floor-1f"
  turn     = 30
  with     = { radius = 0.16, height = 1.14, sides = 6, color = [0.58, 0.58, 0.56] }
}

thing "garden-stone-zen-room-h-1f-12" {
  worldlet = "icosphere"
  at       = [15, 10.9]
  on       = "floor-1f"
  turn     = 180
  with     = { radius = 0.32, detail = 1, color = [0.51, 0.5, 0.49], roughness = 0.95 }
}

thing "stone-lantern-zen-room-h-1f-13" {
  worldlet = "cylinder"
  at       = [12.7, 9.7]
  on       = "floor-1f"
  turn     = 120
  with     = { radius = 0.16, height = 1.19, sides = 6, color = [0.63, 0.62, 0.6] }
}

thing "cushion-zen-room-h-1f-14" {
  worldlet = "cylinder"
  at       = [13.8, 5.1]
  on       = "floor-1f"
  turn     = 360
  with     = { radius = 0.3, height = 0.12, sides = 14, color = [0.55, 0.4, 0.22], roughness = 0.95 }
}

thing "stone-lantern-zen-room-h-1f-15" {
  worldlet = "cylinder"
  at       = [10.3, 8.7]
  on       = "floor-1f"
  turn     = 360
  with     = { radius = 0.16, height = 1.13, sides = 6, color = [0.57, 0.57, 0.55] }
}

thing "tea-bowl-on-low-table-zen-room-h-1f-5" {
  worldlet = "revolved"
  at       = [15, 8.6]
  on       = "low-table-zen-room-h-1f-5"
  with     = { profile = "(0.0,0.0),(0.07,0.0),(0.15,0.06),(0.16,0.1),(0.0,0.03)", sides = 14, color = [0.5, 0.42, 0.3] }
}

thing "floor-2f" {
  core = "sculta"
  at   = [0, 0]
  lift = 3.6
  pipe = <<PIPE
_slab = box(32, 24, 0.2, at=(0, 0, -0.1))
slab = _slab | cut(box(5.94, 2.2, 0.6, at=(-3.98, 0, -0.1))) | mat("stone", color=(0.42, 0.42, 0.44), roughness=0.9)
_walls = union([box(32, 0.2, 3.4, at=(0, 11.9, 1.7)), box(32, 0.2, 3.4, at=(0, -11.9, 1.7)), box(0.2, 24, 3.4, at=(15.9, 0, 1.7)), box(0.2, 24, 3.4, at=(-15.9, 0, 1.7)), box(32, 0.2, 3.4, at=(0, 4, 1.7)), box(32, 0.2, 3.4, at=(0, -4, 1.7)), box(0.2, 8, 3.4, at=(-8, 8, 1.7)), box(0.2, 8, 3.4, at=(-8, -8, 1.7)), box(0.2, 8, 3.4, at=(0, 8, 1.7)), box(0.2, 8, 3.4, at=(0, -8, 1.7)), box(0.2, 8, 3.4, at=(8, 8, 1.7)), box(0.2, 8, 3.4, at=(8, -8, 1.7))])
walls = _walls | cut(union([box(1.4, 0.6, 2.3, at=(-12, 4, 1.15)), box(1.4, 0.6, 2.3, at=(-12, -4, 1.15)), box(3, 0.6, 1.4, at=(-12, 11.9, 1.7)), box(3, 0.6, 1.4, at=(-12, -11.9, 1.7)), box(1.4, 0.6, 2.3, at=(-4, 4, 1.15)), box(1.4, 0.6, 2.3, at=(-4, -4, 1.15)), box(3, 0.6, 1.4, at=(-4, 11.9, 1.7)), box(3, 0.6, 1.4, at=(-4, -11.9, 1.7)), box(1.4, 0.6, 2.3, at=(4, 4, 1.15)), box(1.4, 0.6, 2.3, at=(4, -4, 1.15)), box(3, 0.6, 1.4, at=(4, 11.9, 1.7)), box(3, 0.6, 1.4, at=(4, -11.9, 1.7)), box(1.4, 0.6, 2.3, at=(12, 4, 1.15)), box(1.4, 0.6, 2.3, at=(12, -4, 1.15)), box(3, 0.6, 1.4, at=(12, 11.9, 1.7)), box(3, 0.6, 1.4, at=(12, -11.9, 1.7)), box(0.6, 3, 1.4, at=(-15.9, 0, 1.7)), box(0.6, 3, 1.4, at=(15.9, 0, 1.7))])) | mat("plaster", color=(0.78, 0.72, 0.62), roughness=0.85)
treads = union([box(0.32, 2.0, 0.06, at=(-6.85 + i * 0.3, 0, 0.18 * (i + 1) - 0.03)) for i in range(20)]) | mat("oak", color=(0.50, 0.36, 0.22), roughness=0.7)
well = union([box(6.2, 0.1, 3.4, at=(-4, 1.1, 1.7)), box(6.2, 0.1, 3.4, at=(-4, -1.1, 1.7))]) | mat("screen", color=(0.30, 0.31, 0.34), roughness=0.8)
PIPE
}

thing "plinth-of-the-bronze-crane-library-room-a-2f" {
  worldlet = "cylinder"
  at       = [-12, -8]
  on       = "floor-2f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "bronze-crane-library-room-a-2f" {
  worldlet = "icosphere"
  at       = [-12, -8]
  on       = "plinth-of-the-bronze-crane-library-room-a-2f"
  with     = { radius = 0.17, detail = 1, color = [0.6, 0.42, 0.22], metallic = 1.0, roughness = 0.25 }
}

thing "table-lamp-library-room-a-2f" {
  worldlet = "table-lamp"
  at       = [-10.2, -9.8]
  on       = "floor-2f"
  turn     = 45
}

thing "stool-library-room-a-2f-1" {
  worldlet = "cylinder"
  at       = [-10.2, -7.3]
  on       = "floor-2f"
  turn     = 30
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.54, 0.39, 0.23] }
}

thing "bookshelf-library-room-a-2f-2" {
  worldlet = "box"
  at       = [-9.1, -4.9]
  on       = "floor-2f"
  turn     = 240
  with     = { width = 1.6, depth = 0.35, height = 2.05, color = [0.43, 0.31, 0.18] }
}

thing "bookshelf-library-room-a-2f-3" {
  worldlet = "box"
  at       = [-13.8, -9.8]
  on       = "floor-2f"
  turn     = 210
  with     = { width = 1.6, depth = 0.35, height = 2.1, color = [0.45, 0.32, 0.19] }
}

thing "stool-library-room-a-2f-4" {
  worldlet = "cylinder"
  at       = [-9, -6.2]
  on       = "floor-2f"
  turn     = 180
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.55, 0.39, 0.23] }
}

thing "reading-desk-library-room-a-2f-5" {
  worldlet = "box"
  at       = [-12.5, -10.9]
  on       = "floor-2f"
  turn     = 180
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.51, 0.36, 0.21] }
}

thing "reading-desk-library-room-a-2f-6" {
  worldlet = "box"
  at       = [-13.7, -8.6]
  on       = "floor-2f"
  turn     = 330
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.54, 0.39, 0.23] }
}

thing "bookshelf-library-room-a-2f-7" {
  worldlet = "box"
  at       = [-11.3, -10.9]
  on       = "floor-2f"
  turn     = 210
  with     = { width = 1.6, depth = 0.35, height = 2.09, color = [0.45, 0.32, 0.18] }
}

thing "reading-desk-library-room-a-2f-8" {
  worldlet = "box"
  at       = [-9, -7.4]
  on       = "floor-2f"
  turn     = 180
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.48, 0.34, 0.2] }
}

thing "reading-desk-library-room-a-2f-9" {
  worldlet = "box"
  at       = [-13.8, -11]
  on       = "floor-2f"
  turn     = 270
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.47, 0.33, 0.19] }
}

thing "bookshelf-library-room-a-2f-10" {
  worldlet = "box"
  at       = [-9, -9.8]
  on       = "floor-2f"
  turn     = 150
  with     = { width = 1.6, depth = 0.35, height = 2.11, color = [0.46, 0.33, 0.19] }
}

thing "stool-library-room-a-2f-11" {
  worldlet = "cylinder"
  at       = [-15, -7.3]
  on       = "floor-2f"
  turn     = 360
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.38, 0.27, 0.15] }
}

thing "stool-library-room-a-2f-12" {
  worldlet = "cylinder"
  at       = [-13.7, -5.1]
  on       = "floor-2f"
  turn     = 60
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.36, 0.25, 0.14] }
}

thing "bookshelf-library-room-a-2f-13" {
  worldlet = "box"
  at       = [-10.2, -8.5]
  on       = "floor-2f"
  turn     = 180
  with     = { width = 1.6, depth = 0.35, height = 2.06, color = [0.44, 0.31, 0.18] }
}

thing "stool-library-room-a-2f-14" {
  worldlet = "cylinder"
  at       = [-13.8, -7.3]
  on       = "floor-2f"
  turn     = 240
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.44, 0.31, 0.18] }
}

thing "stool-library-room-a-2f-15" {
  worldlet = "cylinder"
  at       = [-10.1, -10.9]
  on       = "floor-2f"
  turn     = 210
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.36, 0.25, 0.14] }
}

thing "stool-library-room-a-2f-16" {
  worldlet = "cylinder"
  at       = [-14.9, -11]
  on       = "floor-2f"
  turn     = 180
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.37, 0.25, 0.14] }
}

thing "bookshelf-library-room-a-2f-17" {
  worldlet = "box"
  at       = [-10.3, -5]
  on       = "floor-2f"
  turn     = 90
  with     = { width = 1.6, depth = 0.35, height = 2.12, color = [0.46, 0.33, 0.19] }
}

thing "bookshelf-library-room-a-2f-18" {
  worldlet = "box"
  at       = [-15.1, -6.3]
  on       = "floor-2f"
  turn     = 270
  with     = { width = 1.6, depth = 0.35, height = 2.09, color = [0.45, 0.32, 0.19] }
}

thing "scroll-case-on-reading-desk-library-room-a-2f-5" {
  worldlet = "cylinder"
  at       = [-12.6, -11]
  on       = "reading-desk-library-room-a-2f-5"
  with     = { radius = 0.05, height = 0.5, sides = 8, color = [0.48, 0.34, 0.2] }
}

thing "globe-on-reading-desk-library-room-a-2f-6" {
  worldlet = "sphere"
  at       = [-13.8, -8.6]
  on       = "reading-desk-library-room-a-2f-6"
  with     = { radius = 0.21, sides = 12, color = [0.3, 0.58, 0.6] }
}

thing "book-on-reading-desk-library-room-a-2f-8" {
  worldlet = "box"
  at       = [-9, -7.4]
  on       = "reading-desk-library-room-a-2f-8"
  with     = { width = 0.22, depth = 0.16, height = 0.06, color = [0.44, 0.15, 0.5] }
}

thing "atlas-on-reading-desk-library-room-a-2f-9" {
  worldlet = "box"
  at       = [-13.8, -11]
  on       = "reading-desk-library-room-a-2f-9"
  with     = { width = 0.42, depth = 0.3, height = 0.06, color = [0.32, 0.18, 0.45] }
}

thing "plinth-of-the-pearl-crane-library-room-b-2f" {
  worldlet = "cylinder"
  at       = [-4, -8]
  on       = "floor-2f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "pearl-crane-library-room-b-2f" {
  worldlet = "icosphere"
  at       = [-4, -8]
  on       = "plinth-of-the-pearl-crane-library-room-b-2f"
  with     = { radius = 0.17, detail = 2, color = [0.9, 0.88, 0.86], roughness = 0.35 }
}

thing "crate-library-room-b-2f" {
  worldlet = "crate"
  at       = [-2.2, -8.6]
  on       = "floor-2f"
  turn     = 45
}

thing "reading-desk-library-room-b-2f-1" {
  worldlet = "box"
  at       = [-5.9, -6.2]
  on       = "floor-2f"
  turn     = 270
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.48, 0.34, 0.2] }
}

thing "reading-desk-library-room-b-2f-2" {
  worldlet = "box"
  at       = [-7, -6.3]
  on       = "floor-2f"
  turn     = 150
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.51, 0.36, 0.21] }
}

thing "reading-desk-library-room-b-2f-3" {
  worldlet = "box"
  at       = [-0.9, -11.1]
  on       = "floor-2f"
  turn     = 90
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.55, 0.39, 0.23] }
}

thing "stool-library-room-b-2f-4" {
  worldlet = "cylinder"
  at       = [-5.7, -9.9]
  on       = "floor-2f"
  turn     = 300
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.57, 0.41, 0.25] }
}

thing "stool-library-room-b-2f-5" {
  worldlet = "cylinder"
  at       = [-2.2, -6.2]
  on       = "floor-2f"
  turn     = 30
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.56, 0.4, 0.24] }
}

thing "reading-desk-library-room-b-2f-6" {
  worldlet = "box"
  at       = [-1, -5.1]
  on       = "floor-2f"
  turn     = 60
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.54, 0.38, 0.23] }
}

thing "bookshelf-library-room-b-2f-7" {
  worldlet = "box"
  at       = [-0.9, -6.1]
  on       = "floor-2f"
  turn     = 270
  with     = { width = 1.6, depth = 0.35, height = 2.03, color = [0.42, 0.3, 0.17] }
}

thing "reading-desk-library-room-b-2f-8" {
  worldlet = "box"
  at       = [-5.9, -8.7]
  on       = "floor-2f"
  turn     = 30
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.46, 0.33, 0.19] }
}

thing "reading-desk-library-room-b-2f-9" {
  worldlet = "box"
  at       = [-4.6, -11]
  on       = "floor-2f"
  turn     = 330
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.54, 0.38, 0.23] }
}

thing "reading-desk-library-room-b-2f-10" {
  worldlet = "box"
  at       = [-2.2, -9.9]
  on       = "floor-2f"
  turn     = 30
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.46, 0.32, 0.19] }
}

thing "bookshelf-library-room-b-2f-11" {
  worldlet = "box"
  at       = [-2.1, -11.1]
  on       = "floor-2f"
  turn     = 240
  with     = { width = 1.6, depth = 0.35, height = 2.14, color = [0.48, 0.34, 0.2] }
}

thing "bookshelf-library-room-b-2f-12" {
  worldlet = "box"
  at       = [-3.3, -9.8]
  on       = "floor-2f"
  turn     = 300
  with     = { width = 1.6, depth = 0.35, height = 2.07, color = [0.44, 0.31, 0.18] }
}

thing "stool-library-room-b-2f-13" {
  worldlet = "cylinder"
  at       = [-1.1, -7.4]
  on       = "floor-2f"
  turn     = 240
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.45, 0.32, 0.19] }
}

thing "bookshelf-library-room-b-2f-14" {
  worldlet = "box"
  at       = [-6.9, -5.1]
  on       = "floor-2f"
  turn     = 150
  with     = { width = 1.6, depth = 0.35, height = 2.06, color = [0.44, 0.31, 0.18] }
}

thing "bookshelf-library-room-b-2f-15" {
  worldlet = "box"
  at       = [-5.7, -7.4]
  on       = "floor-2f"
  turn     = 120
  with     = { width = 1.6, depth = 0.35, height = 2.17, color = [0.49, 0.35, 0.2] }
}

thing "stool-library-room-b-2f-16" {
  worldlet = "cylinder"
  at       = [-7, -7.5]
  on       = "floor-2f"
  turn     = 360
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.49, 0.35, 0.21] }
}

thing "globe-on-reading-desk-library-room-b-2f-1" {
  worldlet = "sphere"
  at       = [-5.8, -6.2]
  on       = "reading-desk-library-room-b-2f-1"
  with     = { radius = 0.21, sides = 12, color = [0.3, 0.56, 0.6] }
}

thing "book-on-reading-desk-library-room-b-2f-2" {
  worldlet = "box"
  at       = [-7, -6.2]
  on       = "reading-desk-library-room-b-2f-2"
  with     = { width = 0.22, depth = 0.16, height = 0.04, color = [0.33, 0.5, 0.15] }
}

thing "atlas-on-reading-desk-library-room-b-2f-3" {
  worldlet = "box"
  at       = [-1, -11]
  on       = "reading-desk-library-room-b-2f-3"
  with     = { width = 0.42, depth = 0.3, height = 0.06, color = [0.45, 0.23, 0.18] }
}

thing "book-on-reading-desk-library-room-b-2f-6" {
  worldlet = "box"
  at       = [-1, -5]
  on       = "reading-desk-library-room-b-2f-6"
  with     = { width = 0.22, depth = 0.16, height = 0.04, color = [0.15, 0.5, 0.16] }
}

thing "book-on-reading-desk-library-room-b-2f-8" {
  worldlet = "box"
  at       = [-5.8, -8.6]
  on       = "reading-desk-library-room-b-2f-8"
  with     = { width = 0.22, depth = 0.16, height = 0.03, color = [0.5, 0.34, 0.15] }
}

thing "atlas-on-reading-desk-library-room-b-2f-9" {
  worldlet = "box"
  at       = [-4.6, -11]
  on       = "reading-desk-library-room-b-2f-9"
  with     = { width = 0.42, depth = 0.3, height = 0.06, color = [0.21, 0.18, 0.45] }
}

thing "atlas-on-reading-desk-library-room-b-2f-10" {
  worldlet = "box"
  at       = [-2.2, -9.8]
  on       = "reading-desk-library-room-b-2f-10"
  with     = { width = 0.42, depth = 0.3, height = 0.06, color = [0.45, 0.18, 0.38] }
}

thing "plinth-of-the-coral-crane-library-room-c-2f" {
  worldlet = "cylinder"
  at       = [4, -8]
  on       = "floor-2f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "coral-crane-library-room-c-2f" {
  worldlet = "icosphere"
  at       = [4, -8]
  on       = "plinth-of-the-coral-crane-library-room-c-2f"
  with     = { radius = 0.2, detail = 1, color = [0.92, 0.45, 0.38], roughness = 0.35 }
}

thing "table-lamp-library-room-c-2f" {
  worldlet = "table-lamp"
  at       = [2.2, -5]
  on       = "floor-2f"
  turn     = 0
}

thing "bookshelf-library-room-c-2f-1" {
  worldlet = "box"
  at       = [5.9, -8.7]
  on       = "floor-2f"
  turn     = 270
  with     = { width = 1.6, depth = 0.35, height = 2.04, color = [0.43, 0.3, 0.17] }
}

thing "stool-library-room-c-2f-2" {
  worldlet = "cylinder"
  at       = [4.7, -9.8]
  on       = "floor-2f"
  turn     = 210
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.46, 0.33, 0.19] }
}

thing "bookshelf-library-room-c-2f-3" {
  worldlet = "box"
  at       = [2.2, -11.1]
  on       = "floor-2f"
  turn     = 300
  with     = { width = 1.6, depth = 0.35, height = 1.96, color = [0.39, 0.27, 0.16] }
}

thing "bookshelf-library-room-c-2f-4" {
  worldlet = "box"
  at       = [2.1, -7.5]
  on       = "floor-2f"
  turn     = 210
  with     = { width = 1.6, depth = 0.35, height = 1.99, color = [0.4, 0.28, 0.16] }
}

thing "reading-desk-library-room-c-2f-5" {
  worldlet = "box"
  at       = [3.3, -11]
  on       = "floor-2f"
  turn     = 120
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.55, 0.39, 0.23] }
}

thing "bookshelf-library-room-c-2f-6" {
  worldlet = "box"
  at       = [6.9, -5.1]
  on       = "floor-2f"
  turn     = 180
  with     = { width = 1.6, depth = 0.35, height = 2.15, color = [0.48, 0.34, 0.2] }
}

thing "bookshelf-library-room-c-2f-7" {
  worldlet = "box"
  at       = [1.1, -9.8]
  on       = "floor-2f"
  turn     = 270
  with     = { width = 1.6, depth = 0.35, height = 2.11, color = [0.46, 0.33, 0.19] }
}

thing "reading-desk-library-room-c-2f-8" {
  worldlet = "box"
  at       = [2.2, -6.1]
  on       = "floor-2f"
  turn     = 120
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.52, 0.37, 0.22] }
}

thing "reading-desk-library-room-c-2f-9" {
  worldlet = "box"
  at       = [7.1, -9.9]
  on       = "floor-2f"
  turn     = 210
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.57, 0.41, 0.24] }
}

thing "bookshelf-library-room-c-2f-10" {
  worldlet = "box"
  at       = [3.5, -9.8]
  on       = "floor-2f"
  turn     = 300
  with     = { width = 1.6, depth = 0.35, height = 1.95, color = [0.38, 0.27, 0.15] }
}

thing "stool-library-room-c-2f-11" {
  worldlet = "cylinder"
  at       = [6.9, -10.9]
  on       = "floor-2f"
  turn     = 60
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.56, 0.4, 0.24] }
}

thing "reading-desk-library-room-c-2f-12" {
  worldlet = "box"
  at       = [1.1, -8.5]
  on       = "floor-2f"
  turn     = 60
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.53, 0.37, 0.22] }
}

thing "stool-library-room-c-2f-13" {
  worldlet = "cylinder"
  at       = [2.2, -8.6]
  on       = "floor-2f"
  turn     = 60
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.57, 0.41, 0.24] }
}

thing "bookshelf-library-room-c-2f-14" {
  worldlet = "box"
  at       = [4.7, -11]
  on       = "floor-2f"
  turn     = 0
  with     = { width = 1.6, depth = 0.35, height = 1.93, color = [0.37, 0.26, 0.15] }
}

thing "stool-library-room-c-2f-15" {
  worldlet = "cylinder"
  at       = [5.7, -11.1]
  on       = "floor-2f"
  turn     = 0
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.43, 0.3, 0.17] }
}

thing "bookshelf-library-room-c-2f-16" {
  worldlet = "box"
  at       = [1, -7.5]
  on       = "floor-2f"
  turn     = 120
  with     = { width = 1.6, depth = 0.35, height = 1.96, color = [0.39, 0.27, 0.15] }
}

thing "stool-library-room-c-2f-17" {
  worldlet = "cylinder"
  at       = [7, -8.5]
  on       = "floor-2f"
  turn     = 180
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.37, 0.26, 0.15] }
}

thing "atlas-on-reading-desk-library-room-c-2f-5" {
  worldlet = "box"
  at       = [3.4, -11]
  on       = "reading-desk-library-room-c-2f-5"
  with     = { width = 0.42, depth = 0.3, height = 0.06, color = [0.45, 0.18, 0.42] }
}

thing "globe-on-reading-desk-library-room-c-2f-8" {
  worldlet = "sphere"
  at       = [2.2, -6.2]
  on       = "reading-desk-library-room-c-2f-8"
  with     = { radius = 0.21, sides = 12, color = [0.3, 0.57, 0.6] }
}

thing "globe-on-reading-desk-library-room-c-2f-9" {
  worldlet = "sphere"
  at       = [7, -9.8]
  on       = "reading-desk-library-room-c-2f-9"
  with     = { radius = 0.26, sides = 12, color = [0.3, 0.39, 0.6] }
}

thing "globe-on-reading-desk-library-room-c-2f-12" {
  worldlet = "sphere"
  at       = [1, -8.6]
  on       = "reading-desk-library-room-c-2f-12"
  with     = { radius = 0.28, sides = 12, color = [0.3, 0.34, 0.6] }
}

thing "plinth-of-the-onyx-crane-library-room-d-2f" {
  worldlet = "cylinder"
  at       = [12, -8]
  on       = "floor-2f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "onyx-crane-library-room-d-2f" {
  worldlet = "icosphere"
  at       = [12, -8]
  on       = "plinth-of-the-onyx-crane-library-room-d-2f"
  with     = { radius = 0.22, detail = 2, color = [0.12, 0.12, 0.13], roughness = 0.35 }
}

thing "table-lamp-library-room-d-2f" {
  worldlet = "table-lamp"
  at       = [10.2, -8.6]
  on       = "floor-2f"
  turn     = 315
}

thing "bookshelf-library-room-d-2f-1" {
  worldlet = "box"
  at       = [12.7, -11.1]
  on       = "floor-2f"
  turn     = 360
  with     = { width = 1.6, depth = 0.35, height = 2.04, color = [0.43, 0.3, 0.17] }
}

thing "reading-desk-library-room-d-2f-2" {
  worldlet = "box"
  at       = [13.7, -6.1]
  on       = "floor-2f"
  turn     = 210
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.53, 0.38, 0.22] }
}

thing "reading-desk-library-room-d-2f-3" {
  worldlet = "box"
  at       = [14.9, -6.2]
  on       = "floor-2f"
  turn     = 120
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.56, 0.4, 0.24] }
}

thing "bookshelf-library-room-d-2f-4" {
  worldlet = "box"
  at       = [13.9, -8.5]
  on       = "floor-2f"
  turn     = 30
  with     = { width = 1.6, depth = 0.35, height = 1.93, color = [0.37, 0.26, 0.15] }
}

thing "bookshelf-library-room-d-2f-5" {
  worldlet = "box"
  at       = [15.1, -7.3]
  on       = "floor-2f"
  turn     = 270
  with     = { width = 1.6, depth = 0.35, height = 2.15, color = [0.48, 0.34, 0.2] }
}

thing "stool-library-room-d-2f-6" {
  worldlet = "cylinder"
  at       = [8.9, -7.4]
  on       = "floor-2f"
  turn     = 90
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.42, 0.3, 0.17] }
}

thing "bookshelf-library-room-d-2f-7" {
  worldlet = "box"
  at       = [15, -4.9]
  on       = "floor-2f"
  turn     = 240
  with     = { width = 1.6, depth = 0.35, height = 2.01, color = [0.41, 0.29, 0.17] }
}

thing "stool-library-room-d-2f-8" {
  worldlet = "cylinder"
  at       = [10.3, -11]
  on       = "floor-2f"
  turn     = 330
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.57, 0.41, 0.25] }
}

thing "bookshelf-library-room-d-2f-9" {
  worldlet = "box"
  at       = [11.3, -9.9]
  on       = "floor-2f"
  turn     = 90
  with     = { width = 1.6, depth = 0.35, height = 2.1, color = [0.46, 0.32, 0.19] }
}

thing "stool-library-room-d-2f-10" {
  worldlet = "cylinder"
  at       = [9.1, -8.7]
  on       = "floor-2f"
  turn     = 180
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.56, 0.4, 0.24] }
}

thing "stool-library-room-d-2f-11" {
  worldlet = "cylinder"
  at       = [10.3, -9.8]
  on       = "floor-2f"
  turn     = 120
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.42, 0.29, 0.17] }
}

thing "stool-library-room-d-2f-12" {
  worldlet = "cylinder"
  at       = [13.7, -11]
  on       = "floor-2f"
  turn     = 270
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.41, 0.29, 0.17] }
}

thing "stool-library-room-d-2f-13" {
  worldlet = "cylinder"
  at       = [8.9, -11]
  on       = "floor-2f"
  turn     = 90
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.49, 0.35, 0.21] }
}

thing "stool-library-room-d-2f-14" {
  worldlet = "cylinder"
  at       = [14.9, -9.7]
  on       = "floor-2f"
  turn     = 30
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.43, 0.31, 0.18] }
}

thing "stool-library-room-d-2f-15" {
  worldlet = "cylinder"
  at       = [15, -11]
  on       = "floor-2f"
  turn     = 60
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.46, 0.33, 0.19] }
}

thing "bookshelf-library-room-d-2f-16" {
  worldlet = "box"
  at       = [12.6, -9.9]
  on       = "floor-2f"
  turn     = 360
  with     = { width = 1.6, depth = 0.35, height = 2.15, color = [0.48, 0.34, 0.2] }
}

thing "reading-desk-library-room-d-2f-17" {
  worldlet = "box"
  at       = [10.1, -6.2]
  on       = "floor-2f"
  turn     = 360
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.46, 0.32, 0.19] }
}

thing "reading-desk-library-room-d-2f-18" {
  worldlet = "box"
  at       = [10.2, -5.1]
  on       = "floor-2f"
  turn     = 0
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.57, 0.41, 0.25] }
}

thing "book-on-reading-desk-library-room-d-2f-2" {
  worldlet = "box"
  at       = [13.8, -6.2]
  on       = "reading-desk-library-room-d-2f-2"
  with     = { width = 0.22, depth = 0.16, height = 0.06, color = [0.23, 0.15, 0.5] }
}

thing "scroll-case-on-reading-desk-library-room-d-2f-3" {
  worldlet = "cylinder"
  at       = [15, -6.2]
  on       = "reading-desk-library-room-d-2f-3"
  with     = { radius = 0.05, height = 0.5, sides = 8, color = [0.47, 0.33, 0.19] }
}

thing "atlas-on-reading-desk-library-room-d-2f-17" {
  worldlet = "box"
  at       = [10.2, -6.2]
  on       = "reading-desk-library-room-d-2f-17"
  with     = { width = 0.42, depth = 0.3, height = 0.06, color = [0.4, 0.18, 0.45] }
}

thing "globe-on-reading-desk-library-room-d-2f-18" {
  worldlet = "sphere"
  at       = [10.2, -5]
  on       = "reading-desk-library-room-d-2f-18"
  with     = { radius = 0.26, sides = 12, color = [0.3, 0.38, 0.6] }
}

thing "plinth-of-the-copper-crane-library-room-e-2f" {
  worldlet = "cylinder"
  at       = [-12, 8]
  on       = "floor-2f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "copper-crane-library-room-e-2f" {
  worldlet = "icosphere"
  at       = [-12, 8]
  on       = "plinth-of-the-copper-crane-library-room-e-2f"
  with     = { radius = 0.17, detail = 1, color = [0.82, 0.47, 0.32], metallic = 1.0, roughness = 0.25 }
}

thing "table-lamp-library-room-e-2f" {
  worldlet = "table-lamp"
  at       = [-12.6, 9.8]
  on       = "floor-2f"
  turn     = 315
}

thing "reading-desk-library-room-e-2f-1" {
  worldlet = "box"
  at       = [-12.6, 10.9]
  on       = "floor-2f"
  turn     = 300
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.54, 0.38, 0.23] }
}

thing "bookshelf-library-room-e-2f-2" {
  worldlet = "box"
  at       = [-15, 10.9]
  on       = "floor-2f"
  turn     = 360
  with     = { width = 1.6, depth = 0.35, height = 2.12, color = [0.47, 0.33, 0.19] }
}

thing "reading-desk-library-room-e-2f-3" {
  worldlet = "box"
  at       = [-13.8, 9.9]
  on       = "floor-2f"
  turn     = 240
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.51, 0.36, 0.21] }
}

thing "stool-library-room-e-2f-4" {
  worldlet = "cylinder"
  at       = [-10.2, 9.7]
  on       = "floor-2f"
  turn     = 270
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.41, 0.29, 0.17] }
}

thing "bookshelf-library-room-e-2f-5" {
  worldlet = "box"
  at       = [-9.1, 4.9]
  on       = "floor-2f"
  turn     = 0
  with     = { width = 1.6, depth = 0.35, height = 1.91, color = [0.37, 0.26, 0.14] }
}

thing "stool-library-room-e-2f-6" {
  worldlet = "cylinder"
  at       = [-9.1, 6.1]
  on       = "floor-2f"
  turn     = 120
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.39, 0.27, 0.15] }
}

thing "stool-library-room-e-2f-7" {
  worldlet = "cylinder"
  at       = [-13.7, 8.7]
  on       = "floor-2f"
  turn     = 330
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.58, 0.41, 0.25] }
}

thing "bookshelf-library-room-e-2f-8" {
  worldlet = "box"
  at       = [-15, 9.9]
  on       = "floor-2f"
  turn     = 60
  with     = { width = 1.6, depth = 0.35, height = 1.93, color = [0.38, 0.26, 0.15] }
}

thing "reading-desk-library-room-e-2f-9" {
  worldlet = "box"
  at       = [-10.2, 6.3]
  on       = "floor-2f"
  turn     = 90
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.51, 0.36, 0.21] }
}

thing "bookshelf-library-room-e-2f-10" {
  worldlet = "box"
  at       = [-11.5, 11.1]
  on       = "floor-2f"
  turn     = 270
  with     = { width = 1.6, depth = 0.35, height = 1.99, color = [0.4, 0.28, 0.16] }
}

thing "reading-desk-library-room-e-2f-11" {
  worldlet = "box"
  at       = [-9.1, 9.8]
  on       = "floor-2f"
  turn     = 240
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.53, 0.38, 0.23] }
}

thing "bookshelf-library-room-e-2f-12" {
  worldlet = "box"
  at       = [-15, 4.9]
  on       = "floor-2f"
  turn     = 300
  with     = { width = 1.6, depth = 0.35, height = 2.12, color = [0.46, 0.33, 0.19] }
}

thing "reading-desk-library-room-e-2f-13" {
  worldlet = "box"
  at       = [-14.9, 6.3]
  on       = "floor-2f"
  turn     = 0
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.49, 0.35, 0.2] }
}

thing "bookshelf-library-room-e-2f-14" {
  worldlet = "box"
  at       = [-11.4, 9.8]
  on       = "floor-2f"
  turn     = 360
  with     = { width = 1.6, depth = 0.35, height = 2.14, color = [0.47, 0.34, 0.2] }
}

thing "bookshelf-library-room-e-2f-15" {
  worldlet = "box"
  at       = [-13.9, 6.3]
  on       = "floor-2f"
  turn     = 90
  with     = { width = 1.6, depth = 0.35, height = 2.2, color = [0.5, 0.36, 0.21] }
}

thing "bookshelf-library-room-e-2f-16" {
  worldlet = "box"
  at       = [-10.2, 10.9]
  on       = "floor-2f"
  turn     = 330
  with     = { width = 1.6, depth = 0.35, height = 2.17, color = [0.49, 0.35, 0.2] }
}

thing "globe-on-reading-desk-library-room-e-2f-1" {
  worldlet = "sphere"
  at       = [-12.6, 11]
  on       = "reading-desk-library-room-e-2f-1"
  with     = { radius = 0.22, sides = 12, color = [0.3, 0.52, 0.6] }
}

thing "atlas-on-reading-desk-library-room-e-2f-3" {
  worldlet = "box"
  at       = [-13.8, 9.8]
  on       = "reading-desk-library-room-e-2f-3"
  with     = { width = 0.42, depth = 0.3, height = 0.06, color = [0.29, 0.18, 0.45] }
}

thing "globe-on-reading-desk-library-room-e-2f-9" {
  worldlet = "sphere"
  at       = [-10.2, 6.2]
  on       = "reading-desk-library-room-e-2f-9"
  with     = { radius = 0.26, sides = 12, color = [0.3, 0.39, 0.6] }
}

thing "scroll-case-on-reading-desk-library-room-e-2f-11" {
  worldlet = "cylinder"
  at       = [-9, 9.8]
  on       = "reading-desk-library-room-e-2f-11"
  with     = { radius = 0.05, height = 0.5, sides = 8, color = [0.59, 0.42, 0.25] }
}

thing "atlas-on-reading-desk-library-room-e-2f-13" {
  worldlet = "box"
  at       = [-15, 6.2]
  on       = "reading-desk-library-room-e-2f-13"
  with     = { width = 0.42, depth = 0.3, height = 0.06, color = [0.3, 0.45, 0.18] }
}

thing "plinth-of-the-emerald-crane-library-room-f-2f" {
  worldlet = "cylinder"
  at       = [-4, 8]
  on       = "floor-2f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "emerald-crane-library-room-f-2f" {
  worldlet = "icosphere"
  at       = [-4, 8]
  on       = "plinth-of-the-emerald-crane-library-room-f-2f"
  with     = { radius = 0.19, detail = 2, color = [0.1, 0.55, 0.3], roughness = 0.35 }
}

thing "crate-library-room-f-2f" {
  worldlet = "crate"
  at       = [-7, 9.8]
  on       = "floor-2f"
  turn     = 135
}

thing "reading-desk-library-room-f-2f-1" {
  worldlet = "box"
  at       = [-5.7, 9.9]
  on       = "floor-2f"
  turn     = 30
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.56, 0.4, 0.24] }
}

thing "bookshelf-library-room-f-2f-2" {
  worldlet = "box"
  at       = [-4.7, 9.7]
  on       = "floor-2f"
  turn     = 240
  with     = { width = 1.6, depth = 0.35, height = 2.03, color = [0.42, 0.3, 0.17] }
}

thing "bookshelf-library-room-f-2f-3" {
  worldlet = "box"
  at       = [-0.9, 9.8]
  on       = "floor-2f"
  turn     = 150
  with     = { width = 1.6, depth = 0.35, height = 2.06, color = [0.43, 0.31, 0.18] }
}

thing "bookshelf-library-room-f-2f-4" {
  worldlet = "box"
  at       = [-3.4, 9.7]
  on       = "floor-2f"
  turn     = 30
  with     = { width = 1.6, depth = 0.35, height = 2.11, color = [0.46, 0.33, 0.19] }
}

thing "bookshelf-library-room-f-2f-5" {
  worldlet = "box"
  at       = [-1, 7.3]
  on       = "floor-2f"
  turn     = 30
  with     = { width = 1.6, depth = 0.35, height = 2.19, color = [0.5, 0.35, 0.21] }
}

thing "bookshelf-library-room-f-2f-6" {
  worldlet = "box"
  at       = [-5.8, 5]
  on       = "floor-2f"
  turn     = 210
  with     = { width = 1.6, depth = 0.35, height = 2.15, color = [0.48, 0.34, 0.2] }
}

thing "stool-library-room-f-2f-7" {
  worldlet = "cylinder"
  at       = [-2.1, 8.6]
  on       = "floor-2f"
  turn     = 60
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.4, 0.28, 0.16] }
}

thing "stool-library-room-f-2f-8" {
  worldlet = "cylinder"
  at       = [-4.6, 10.9]
  on       = "floor-2f"
  turn     = 270
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.36, 0.25, 0.14] }
}

thing "stool-library-room-f-2f-9" {
  worldlet = "cylinder"
  at       = [-1, 8.7]
  on       = "floor-2f"
  turn     = 270
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.46, 0.33, 0.19] }
}

thing "reading-desk-library-room-f-2f-10" {
  worldlet = "box"
  at       = [-7, 10.9]
  on       = "floor-2f"
  turn     = 0
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.56, 0.4, 0.24] }
}

thing "bookshelf-library-room-f-2f-11" {
  worldlet = "box"
  at       = [-3.4, 11]
  on       = "floor-2f"
  turn     = 210
  with     = { width = 1.6, depth = 0.35, height = 2.16, color = [0.48, 0.34, 0.2] }
}

thing "reading-desk-library-room-f-2f-12" {
  worldlet = "box"
  at       = [-5.9, 10.9]
  on       = "floor-2f"
  turn     = 240
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.51, 0.36, 0.21] }
}

thing "reading-desk-library-room-f-2f-13" {
  worldlet = "box"
  at       = [-6.9, 7.3]
  on       = "floor-2f"
  turn     = 180
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.58, 0.41, 0.25] }
}

thing "bookshelf-library-room-f-2f-14" {
  worldlet = "box"
  at       = [-2.3, 7.3]
  on       = "floor-2f"
  turn     = 0
  with     = { width = 1.6, depth = 0.35, height = 2.06, color = [0.44, 0.31, 0.18] }
}

thing "reading-desk-library-room-f-2f-15" {
  worldlet = "box"
  at       = [-7.1, 6.1]
  on       = "floor-2f"
  turn     = 180
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.54, 0.39, 0.23] }
}

thing "stool-library-room-f-2f-16" {
  worldlet = "cylinder"
  at       = [-5.7, 8.7]
  on       = "floor-2f"
  turn     = 150
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.6, 0.43, 0.26] }
}

thing "globe-on-reading-desk-library-room-f-2f-1" {
  worldlet = "sphere"
  at       = [-5.8, 9.8]
  on       = "reading-desk-library-room-f-2f-1"
  with     = { radius = 0.22, sides = 12, color = [0.3, 0.54, 0.6] }
}

thing "globe-on-reading-desk-library-room-f-2f-10" {
  worldlet = "sphere"
  at       = [-7, 11]
  on       = "reading-desk-library-room-f-2f-10"
  with     = { radius = 0.27, sides = 12, color = [0.3, 0.36, 0.6] }
}

thing "globe-on-reading-desk-library-room-f-2f-12" {
  worldlet = "sphere"
  at       = [-5.8, 11]
  on       = "reading-desk-library-room-f-2f-12"
  with     = { radius = 0.28, sides = 12, color = [0.3, 0.34, 0.6] }
}

thing "book-on-reading-desk-library-room-f-2f-13" {
  worldlet = "box"
  at       = [-7, 7.4]
  on       = "reading-desk-library-room-f-2f-13"
  with     = { width = 0.22, depth = 0.16, height = 0.06, color = [0.44, 0.15, 0.5] }
}

thing "globe-on-reading-desk-library-room-f-2f-15" {
  worldlet = "sphere"
  at       = [-7, 6.2]
  on       = "reading-desk-library-room-f-2f-15"
  with     = { radius = 0.2, sides = 12, color = [0.3, 0.59, 0.6] }
}

thing "plinth-of-the-ruby-crane-library-room-g-2f" {
  worldlet = "cylinder"
  at       = [4, 8]
  on       = "floor-2f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "ruby-crane-library-room-g-2f" {
  worldlet = "icosphere"
  at       = [4, 8]
  on       = "plinth-of-the-ruby-crane-library-room-g-2f"
  with     = { radius = 0.18, detail = 1, color = [0.65, 0.05, 0.15], roughness = 0.35 }
}

thing "crate-library-room-g-2f" {
  worldlet = "crate"
  at       = [1, 5]
  on       = "floor-2f"
  turn     = 135
}

thing "bookshelf-library-room-g-2f-1" {
  worldlet = "box"
  at       = [1.1, 7.3]
  on       = "floor-2f"
  turn     = 120
  with     = { width = 1.6, depth = 0.35, height = 1.99, color = [0.4, 0.28, 0.16] }
}

thing "reading-desk-library-room-g-2f-2" {
  worldlet = "box"
  at       = [6.9, 5.1]
  on       = "floor-2f"
  turn     = 60
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.55, 0.39, 0.23] }
}

thing "bookshelf-library-room-g-2f-3" {
  worldlet = "box"
  at       = [7, 9.9]
  on       = "floor-2f"
  turn     = 330
  with     = { width = 1.6, depth = 0.35, height = 2.06, color = [0.44, 0.31, 0.18] }
}

thing "reading-desk-library-room-g-2f-4" {
  worldlet = "box"
  at       = [1, 9.8]
  on       = "floor-2f"
  turn     = 180
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.56, 0.4, 0.24] }
}

thing "reading-desk-library-room-g-2f-5" {
  worldlet = "box"
  at       = [1.1, 6.3]
  on       = "floor-2f"
  turn     = 30
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.53, 0.37, 0.22] }
}

thing "reading-desk-library-room-g-2f-6" {
  worldlet = "box"
  at       = [0.9, 11.1]
  on       = "floor-2f"
  turn     = 120
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.54, 0.38, 0.23] }
}

thing "reading-desk-library-room-g-2f-7" {
  worldlet = "box"
  at       = [5.8, 6.1]
  on       = "floor-2f"
  turn     = 330
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.48, 0.34, 0.2] }
}

thing "reading-desk-library-room-g-2f-8" {
  worldlet = "box"
  at       = [6.9, 8.7]
  on       = "floor-2f"
  turn     = 330
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.47, 0.33, 0.19] }
}

thing "stool-library-room-g-2f-9" {
  worldlet = "cylinder"
  at       = [2.2, 4.9]
  on       = "floor-2f"
  turn     = 60
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.38, 0.26, 0.15] }
}

thing "stool-library-room-g-2f-10" {
  worldlet = "cylinder"
  at       = [3.3, 11]
  on       = "floor-2f"
  turn     = 120
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.56, 0.4, 0.24] }
}

thing "bookshelf-library-room-g-2f-11" {
  worldlet = "box"
  at       = [2.3, 9.7]
  on       = "floor-2f"
  turn     = 0
  with     = { width = 1.6, depth = 0.35, height = 1.95, color = [0.38, 0.27, 0.15] }
}

thing "stool-library-room-g-2f-12" {
  worldlet = "cylinder"
  at       = [2.2, 7.5]
  on       = "floor-2f"
  turn     = 270
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.55, 0.4, 0.24] }
}

thing "stool-library-room-g-2f-13" {
  worldlet = "cylinder"
  at       = [5.9, 9.9]
  on       = "floor-2f"
  turn     = 240
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.4, 0.28, 0.16] }
}

thing "reading-desk-library-room-g-2f-14" {
  worldlet = "box"
  at       = [2.3, 8.5]
  on       = "floor-2f"
  turn     = 360
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.54, 0.39, 0.23] }
}

thing "reading-desk-library-room-g-2f-15" {
  worldlet = "box"
  at       = [5.7, 8.5]
  on       = "floor-2f"
  turn     = 30
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.51, 0.36, 0.21] }
}

thing "globe-on-reading-desk-library-room-g-2f-2" {
  worldlet = "sphere"
  at       = [7, 5]
  on       = "reading-desk-library-room-g-2f-2"
  with     = { radius = 0.21, sides = 12, color = [0.3, 0.56, 0.6] }
}

thing "atlas-on-reading-desk-library-room-g-2f-4" {
  worldlet = "box"
  at       = [1, 9.8]
  on       = "reading-desk-library-room-g-2f-4"
  with     = { width = 0.42, depth = 0.3, height = 0.06, color = [0.19, 0.45, 0.18] }
}

thing "book-on-reading-desk-library-room-g-2f-5" {
  worldlet = "box"
  at       = [1, 6.2]
  on       = "reading-desk-library-room-g-2f-5"
  with     = { width = 0.22, depth = 0.16, height = 0.07, color = [0.5, 0.15, 0.34] }
}

thing "book-on-reading-desk-library-room-g-2f-6" {
  worldlet = "box"
  at       = [1, 11]
  on       = "reading-desk-library-room-g-2f-6"
  with     = { width = 0.22, depth = 0.16, height = 0.06, color = [0.32, 0.15, 0.5] }
}

thing "book-on-reading-desk-library-room-g-2f-7" {
  worldlet = "box"
  at       = [5.8, 6.2]
  on       = "reading-desk-library-room-g-2f-7"
  with     = { width = 0.22, depth = 0.16, height = 0.04, color = [0.23, 0.5, 0.15] }
}

thing "atlas-on-reading-desk-library-room-g-2f-8" {
  worldlet = "box"
  at       = [7, 8.6]
  on       = "reading-desk-library-room-g-2f-8"
  with     = { width = 0.42, depth = 0.3, height = 0.06, color = [0.45, 0.18, 0.2] }
}

thing "scroll-case-on-reading-desk-library-room-g-2f-14" {
  worldlet = "cylinder"
  at       = [2.2, 8.6]
  on       = "reading-desk-library-room-g-2f-14"
  with     = { radius = 0.05, height = 0.5, sides = 8, color = [0.39, 0.28, 0.16] }
}

thing "book-on-reading-desk-library-room-g-2f-15" {
  worldlet = "box"
  at       = [5.8, 8.6]
  on       = "reading-desk-library-room-g-2f-15"
  with     = { width = 0.22, depth = 0.16, height = 0.04, color = [0.5, 0.42, 0.15] }
}

thing "plinth-of-the-sapphire-crane-library-room-h-2f" {
  worldlet = "cylinder"
  at       = [12, 8]
  on       = "floor-2f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "sapphire-crane-library-room-h-2f" {
  worldlet = "icosphere"
  at       = [12, 8]
  on       = "plinth-of-the-sapphire-crane-library-room-h-2f"
  with     = { radius = 0.19, detail = 2, color = [0.1, 0.2, 0.6], roughness = 0.35 }
}

thing "crate-library-room-h-2f" {
  worldlet = "crate"
  at       = [9, 6.2]
  on       = "floor-2f"
  turn     = 315
}

thing "reading-desk-library-room-h-2f-1" {
  worldlet = "box"
  at       = [8.9, 9.9]
  on       = "floor-2f"
  turn     = 270
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.53, 0.38, 0.23] }
}

thing "bookshelf-library-room-h-2f-2" {
  worldlet = "box"
  at       = [10.1, 9.7]
  on       = "floor-2f"
  turn     = 360
  with     = { width = 1.6, depth = 0.35, height = 2.18, color = [0.49, 0.35, 0.21] }
}

thing "stool-library-room-h-2f-3" {
  worldlet = "cylinder"
  at       = [15.1, 11]
  on       = "floor-2f"
  turn     = 90
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.6, 0.43, 0.26] }
}

thing "bookshelf-library-room-h-2f-4" {
  worldlet = "box"
  at       = [9.1, 4.9]
  on       = "floor-2f"
  turn     = 180
  with     = { width = 1.6, depth = 0.35, height = 2.13, color = [0.47, 0.33, 0.2] }
}

thing "reading-desk-library-room-h-2f-5" {
  worldlet = "box"
  at       = [10.3, 6.1]
  on       = "floor-2f"
  turn     = 270
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.55, 0.4, 0.24] }
}

thing "stool-library-room-h-2f-6" {
  worldlet = "cylinder"
  at       = [12.5, 9.8]
  on       = "floor-2f"
  turn     = 300
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.53, 0.38, 0.23] }
}

thing "reading-desk-library-room-h-2f-7" {
  worldlet = "box"
  at       = [9, 8.6]
  on       = "floor-2f"
  turn     = 90
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.53, 0.38, 0.23] }
}

thing "bookshelf-library-room-h-2f-8" {
  worldlet = "box"
  at       = [15, 4.9]
  on       = "floor-2f"
  turn     = 210
  with     = { width = 1.6, depth = 0.35, height = 2.06, color = [0.44, 0.31, 0.18] }
}

thing "bookshelf-library-room-h-2f-9" {
  worldlet = "box"
  at       = [8.9, 7.3]
  on       = "floor-2f"
  turn     = 120
  with     = { width = 1.6, depth = 0.35, height = 2.14, color = [0.48, 0.34, 0.2] }
}

thing "bookshelf-library-room-h-2f-10" {
  worldlet = "box"
  at       = [13.7, 7.4]
  on       = "floor-2f"
  turn     = 120
  with     = { width = 1.6, depth = 0.35, height = 2.06, color = [0.44, 0.31, 0.18] }
}

thing "stool-library-room-h-2f-11" {
  worldlet = "cylinder"
  at       = [15.1, 6.3]
  on       = "floor-2f"
  turn     = 90
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.56, 0.4, 0.24] }
}

thing "reading-desk-library-room-h-2f-12" {
  worldlet = "box"
  at       = [10.3, 7.5]
  on       = "floor-2f"
  turn     = 30
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.53, 0.38, 0.23] }
}

thing "bookshelf-library-room-h-2f-13" {
  worldlet = "box"
  at       = [15.1, 8.7]
  on       = "floor-2f"
  turn     = 150
  with     = { width = 1.6, depth = 0.35, height = 1.99, color = [0.4, 0.28, 0.16] }
}

thing "reading-desk-library-room-h-2f-14" {
  worldlet = "box"
  at       = [13.7, 4.9]
  on       = "floor-2f"
  turn     = 120
  with     = { width = 1.3, depth = 0.7, height = 0.75, color = [0.47, 0.33, 0.19] }
}

thing "stool-library-room-h-2f-15" {
  worldlet = "cylinder"
  at       = [13.8, 8.6]
  on       = "floor-2f"
  turn     = 180
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.39, 0.27, 0.16] }
}

thing "bookshelf-library-room-h-2f-16" {
  worldlet = "box"
  at       = [11.4, 9.7]
  on       = "floor-2f"
  turn     = 150
  with     = { width = 1.6, depth = 0.35, height = 1.96, color = [0.39, 0.27, 0.15] }
}

thing "stool-library-room-h-2f-17" {
  worldlet = "cylinder"
  at       = [8.9, 11]
  on       = "floor-2f"
  turn     = 330
  with     = { radius = 0.2, height = 0.45, sides = 10, color = [0.43, 0.3, 0.17] }
}

thing "book-on-reading-desk-library-room-h-2f-1" {
  worldlet = "box"
  at       = [9, 9.8]
  on       = "reading-desk-library-room-h-2f-1"
  with     = { width = 0.22, depth = 0.16, height = 0.06, color = [0.47, 0.15, 0.5] }
}

thing "book-on-reading-desk-library-room-h-2f-5" {
  worldlet = "box"
  at       = [10.2, 6.2]
  on       = "reading-desk-library-room-h-2f-5"
  with     = { width = 0.22, depth = 0.16, height = 0.06, color = [0.48, 0.15, 0.5] }
}

thing "globe-on-reading-desk-library-room-h-2f-7" {
  worldlet = "sphere"
  at       = [9, 8.6]
  on       = "reading-desk-library-room-h-2f-7"
  with     = { radius = 0.23, sides = 12, color = [0.3, 0.51, 0.6] }
}

thing "atlas-on-reading-desk-library-room-h-2f-12" {
  worldlet = "box"
  at       = [10.2, 7.4]
  on       = "reading-desk-library-room-h-2f-12"
  with     = { width = 0.42, depth = 0.3, height = 0.06, color = [0.3, 0.18, 0.45] }
}

thing "book-on-reading-desk-library-room-h-2f-14" {
  worldlet = "box"
  at       = [13.8, 5]
  on       = "reading-desk-library-room-h-2f-14"
  with     = { width = 0.22, depth = 0.16, height = 0.04, color = [0.44, 0.5, 0.15] }
}

thing "floor-3f" {
  core = "sculta"
  at   = [0, 0]
  lift = 7.2
  pipe = <<PIPE
_slab = box(32, 24, 0.2, at=(0, 0, -0.1))
slab = _slab | cut(box(5.94, 2.2, 0.6, at=(-3.98, 0, -0.1))) | mat("stone", color=(0.42, 0.42, 0.44), roughness=0.9)
_walls = union([box(32, 0.2, 3.4, at=(0, 11.9, 1.7)), box(32, 0.2, 3.4, at=(0, -11.9, 1.7)), box(0.2, 24, 3.4, at=(15.9, 0, 1.7)), box(0.2, 24, 3.4, at=(-15.9, 0, 1.7)), box(32, 0.2, 3.4, at=(0, 4, 1.7)), box(32, 0.2, 3.4, at=(0, -4, 1.7)), box(0.2, 8, 3.4, at=(-8, 8, 1.7)), box(0.2, 8, 3.4, at=(-8, -8, 1.7)), box(0.2, 8, 3.4, at=(0, 8, 1.7)), box(0.2, 8, 3.4, at=(0, -8, 1.7)), box(0.2, 8, 3.4, at=(8, 8, 1.7)), box(0.2, 8, 3.4, at=(8, -8, 1.7))])
walls = _walls | cut(union([box(1.4, 0.6, 2.3, at=(-12, 4, 1.15)), box(1.4, 0.6, 2.3, at=(-12, -4, 1.15)), box(3, 0.6, 1.4, at=(-12, 11.9, 1.7)), box(3, 0.6, 1.4, at=(-12, -11.9, 1.7)), box(1.4, 0.6, 2.3, at=(-4, 4, 1.15)), box(1.4, 0.6, 2.3, at=(-4, -4, 1.15)), box(3, 0.6, 1.4, at=(-4, 11.9, 1.7)), box(3, 0.6, 1.4, at=(-4, -11.9, 1.7)), box(1.4, 0.6, 2.3, at=(4, 4, 1.15)), box(1.4, 0.6, 2.3, at=(4, -4, 1.15)), box(3, 0.6, 1.4, at=(4, 11.9, 1.7)), box(3, 0.6, 1.4, at=(4, -11.9, 1.7)), box(1.4, 0.6, 2.3, at=(12, 4, 1.15)), box(1.4, 0.6, 2.3, at=(12, -4, 1.15)), box(3, 0.6, 1.4, at=(12, 11.9, 1.7)), box(3, 0.6, 1.4, at=(12, -11.9, 1.7)), box(0.6, 3, 1.4, at=(-15.9, 0, 1.7)), box(0.6, 3, 1.4, at=(15.9, 0, 1.7))])) | mat("plaster", color=(0.66, 0.66, 0.64), roughness=0.85)
PIPE
}

thing "plinth-of-the-quartz-crane-workshop-room-a-3f" {
  worldlet = "cylinder"
  at       = [-12, -8]
  on       = "floor-3f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "quartz-crane-workshop-room-a-3f" {
  worldlet = "icosphere"
  at       = [-12, -8]
  on       = "plinth-of-the-quartz-crane-workshop-room-a-3f"
  with     = { radius = 0.17, detail = 1, color = [0.88, 0.82, 0.86], roughness = 0.35 }
}

thing "barrel-workshop-room-a-3f" {
  worldlet = "barrel"
  at       = [-9, -11]
  on       = "floor-3f"
  turn     = 270
}

thing "tool-chest-workshop-room-a-3f-1" {
  worldlet = "box"
  at       = [-14.9, -8.6]
  on       = "floor-3f"
  turn     = 330
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.14, 0.45, 0.33], metallic = 0.4, roughness = 0.5 }
}

thing "tool-chest-workshop-room-a-3f-2" {
  worldlet = "box"
  at       = [-13.8, -8.6]
  on       = "floor-3f"
  turn     = 240
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.45, 0.18, 0.14], metallic = 0.4, roughness = 0.5 }
}

thing "anvil-workshop-room-a-3f-3" {
  worldlet = "box"
  at       = [-14.9, -11.1]
  on       = "floor-3f"
  turn     = 60
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "anvil-workshop-room-a-3f-4" {
  worldlet = "box"
  at       = [-10.1, -9.9]
  on       = "floor-3f"
  turn     = 270
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "anvil-workshop-room-a-3f-5" {
  worldlet = "box"
  at       = [-10.3, -6.1]
  on       = "floor-3f"
  turn     = 300
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "anvil-workshop-room-a-3f-6" {
  worldlet = "box"
  at       = [-11.5, -9.7]
  on       = "floor-3f"
  turn     = 60
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "workbench-workshop-room-a-3f-7" {
  worldlet = "box"
  at       = [-15.1, -7.5]
  on       = "floor-3f"
  turn     = 300
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.42, 0.29, 0.17] }
}

thing "workbench-workshop-room-a-3f-8" {
  worldlet = "box"
  at       = [-13.9, -10.9]
  on       = "floor-3f"
  turn     = 210
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.46, 0.32, 0.19] }
}

thing "workbench-workshop-room-a-3f-9" {
  worldlet = "box"
  at       = [-10.2, -8.5]
  on       = "floor-3f"
  turn     = 60
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.45, 0.32, 0.18] }
}

thing "pipe-length-workshop-room-a-3f-10" {
  worldlet = "pipe"
  at       = [-8.9, -4.9]
  on       = "floor-3f"
  turn     = 90
  with     = { outer = 0.12, inner = 0.08, height = 1.11, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "pipe-length-workshop-room-a-3f-11" {
  worldlet = "pipe"
  at       = [-15, -5]
  on       = "floor-3f"
  turn     = 360
  with     = { outer = 0.09, inner = 0.06, height = 0.79, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "tool-chest-workshop-room-a-3f-12" {
  worldlet = "box"
  at       = [-11.3, -10.9]
  on       = "floor-3f"
  turn     = 60
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.45, 0.3, 0.14], metallic = 0.4, roughness = 0.5 }
}

thing "pipe-length-workshop-room-a-3f-13" {
  worldlet = "pipe"
  at       = [-13.7, -7.4]
  on       = "floor-3f"
  turn     = 240
  with     = { outer = 0.08, inner = 0.05, height = 0.66, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "anvil-workshop-room-a-3f-14" {
  worldlet = "box"
  at       = [-10.1, -7.5]
  on       = "floor-3f"
  turn     = 330
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "anvil-workshop-room-a-3f-15" {
  worldlet = "box"
  at       = [-14.9, -6.3]
  on       = "floor-3f"
  turn     = 300
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "steel-drum-workshop-room-a-3f-16" {
  worldlet = "cylinder"
  at       = [-15, -9.9]
  on       = "floor-3f"
  turn     = 330
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.27, 0.25, 0.5], metallic = 0.8, roughness = 0.4 }
}

thing "workbench-workshop-room-a-3f-17" {
  worldlet = "box"
  at       = [-9, -8.7]
  on       = "floor-3f"
  turn     = 60
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.37, 0.26, 0.15] }
}

thing "anvil-workshop-room-a-3f-18" {
  worldlet = "box"
  at       = [-10.1, -5]
  on       = "floor-3f"
  turn     = 120
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "oil-can-on-tool-chest-workshop-room-a-3f-1" {
  worldlet = "cone"
  at       = [-15, -8.6]
  on       = "tool-chest-workshop-room-a-3f-1"
  with     = { base = 0.09, top = 0.02, height = 0.26, sides = 10, color = [0.5, 0.34, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "flywheel-on-tool-chest-workshop-room-a-3f-2" {
  worldlet = "torus"
  at       = [-13.8, -8.6]
  on       = "tool-chest-workshop-room-a-3f-2"
  with     = { radius = 0.26, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "oil-can-on-workbench-workshop-room-a-3f-7" {
  worldlet = "cone"
  at       = [-15, -7.4]
  on       = "workbench-workshop-room-a-3f-7"
  with     = { base = 0.08, top = 0.02, height = 0.21, sides = 10, color = [0.5, 0.26, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "flywheel-on-workbench-workshop-room-a-3f-8" {
  worldlet = "torus"
  at       = [-13.8, -11]
  on       = "workbench-workshop-room-a-3f-8"
  with     = { radius = 0.35, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-workbench-workshop-room-a-3f-9" {
  worldlet = "torus"
  at       = [-10.2, -8.6]
  on       = "workbench-workshop-room-a-3f-9"
  with     = { radius = 0.32, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-tool-chest-workshop-room-a-3f-12" {
  worldlet = "torus"
  at       = [-11.4, -11]
  on       = "tool-chest-workshop-room-a-3f-12"
  with     = { radius = 0.32, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-workbench-workshop-room-a-3f-17" {
  worldlet = "torus"
  at       = [-9, -8.6]
  on       = "workbench-workshop-room-a-3f-17"
  with     = { radius = 0.29, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "plinth-of-the-ebony-crane-workshop-room-b-3f" {
  worldlet = "cylinder"
  at       = [-4, -8]
  on       = "floor-3f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "ebony-crane-workshop-room-b-3f" {
  worldlet = "icosphere"
  at       = [-4, -8]
  on       = "plinth-of-the-ebony-crane-workshop-room-b-3f"
  with     = { radius = 0.18, detail = 2, color = [0.1, 0.08, 0.07], roughness = 0.35 }
}

thing "barrel-workshop-room-b-3f" {
  worldlet = "barrel"
  at       = [-2.2, -6.2]
  on       = "floor-3f"
  turn     = 315
}

thing "workbench-workshop-room-b-3f-1" {
  worldlet = "box"
  at       = [-5.7, -10.9]
  on       = "floor-3f"
  turn     = 150
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.42, 0.29, 0.17] }
}

thing "workbench-workshop-room-b-3f-2" {
  worldlet = "box"
  at       = [-7, -5]
  on       = "floor-3f"
  turn     = 0
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.42, 0.3, 0.17] }
}

thing "steel-drum-workshop-room-b-3f-3" {
  worldlet = "cylinder"
  at       = [-1, -11]
  on       = "floor-3f"
  turn     = 30
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.25, 0.31, 0.5], metallic = 0.8, roughness = 0.4 }
}

thing "workbench-workshop-room-b-3f-4" {
  worldlet = "box"
  at       = [-6.9, -11.1]
  on       = "floor-3f"
  turn     = 90
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.36, 0.25, 0.14] }
}

thing "anvil-workshop-room-b-3f-5" {
  worldlet = "box"
  at       = [-5.7, -9.7]
  on       = "floor-3f"
  turn     = 0
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "workbench-workshop-room-b-3f-6" {
  worldlet = "box"
  at       = [-4.6, -9.7]
  on       = "floor-3f"
  turn     = 240
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.4, 0.28, 0.16] }
}

thing "tool-chest-workshop-room-b-3f-7" {
  worldlet = "box"
  at       = [-3.5, -9.9]
  on       = "floor-3f"
  turn     = 120
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.14, 0.45, 0.33], metallic = 0.4, roughness = 0.5 }
}

thing "steel-drum-workshop-room-b-3f-8" {
  worldlet = "cylinder"
  at       = [-4.6, -10.9]
  on       = "floor-3f"
  turn     = 270
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.32, 0.25, 0.5], metallic = 0.8, roughness = 0.4 }
}

thing "workbench-workshop-room-b-3f-9" {
  worldlet = "box"
  at       = [-3.5, -10.9]
  on       = "floor-3f"
  turn     = 180
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.46, 0.32, 0.19] }
}

thing "anvil-workshop-room-b-3f-10" {
  worldlet = "box"
  at       = [-1.1, -5]
  on       = "floor-3f"
  turn     = 120
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "pipe-length-workshop-room-b-3f-11" {
  worldlet = "pipe"
  at       = [-1.1, -9.8]
  on       = "floor-3f"
  turn     = 180
  with     = { outer = 0.1, inner = 0.07, height = 0.87, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "tool-chest-workshop-room-b-3f-12" {
  worldlet = "box"
  at       = [-2.2, -7.5]
  on       = "floor-3f"
  turn     = 90
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.25, 0.45, 0.14], metallic = 0.4, roughness = 0.5 }
}

thing "steel-drum-workshop-room-b-3f-13" {
  worldlet = "cylinder"
  at       = [-0.9, -8.7]
  on       = "floor-3f"
  turn     = 300
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.25, 0.33, 0.5], metallic = 0.8, roughness = 0.4 }
}

thing "anvil-workshop-room-b-3f-14" {
  worldlet = "box"
  at       = [-2.3, -5.1]
  on       = "floor-3f"
  turn     = 90
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "steel-drum-workshop-room-b-3f-15" {
  worldlet = "cylinder"
  at       = [-6.9, -6.3]
  on       = "floor-3f"
  turn     = 210
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.5, 0.25, 0.45], metallic = 0.8, roughness = 0.4 }
}

thing "pipe-length-workshop-room-b-3f-16" {
  worldlet = "pipe"
  at       = [-2.3, -10.9]
  on       = "floor-3f"
  turn     = 330
  with     = { outer = 0.11, inner = 0.07, height = 0.98, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "flywheel-on-workbench-workshop-room-b-3f-1" {
  worldlet = "torus"
  at       = [-5.8, -11]
  on       = "workbench-workshop-room-b-3f-1"
  with     = { radius = 0.35, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-workbench-workshop-room-b-3f-2" {
  worldlet = "torus"
  at       = [-7, -5]
  on       = "workbench-workshop-room-b-3f-2"
  with     = { radius = 0.36, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "oil-can-on-workbench-workshop-room-b-3f-4" {
  worldlet = "cone"
  at       = [-7, -11]
  on       = "workbench-workshop-room-b-3f-4"
  with     = { base = 0.07, top = 0.02, height = 0.19, sides = 10, color = [0.5, 0.22, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "oil-can-on-workbench-workshop-room-b-3f-6" {
  worldlet = "cone"
  at       = [-4.6, -9.8]
  on       = "workbench-workshop-room-b-3f-6"
  with     = { base = 0.09, top = 0.02, height = 0.23, sides = 10, color = [0.5, 0.29, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "oil-can-on-tool-chest-workshop-room-b-3f-7" {
  worldlet = "cone"
  at       = [-3.4, -9.8]
  on       = "tool-chest-workshop-room-b-3f-7"
  with     = { base = 0.1, top = 0.02, height = 0.27, sides = 10, color = [0.5, 0.36, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "flywheel-on-workbench-workshop-room-b-3f-9" {
  worldlet = "torus"
  at       = [-3.4, -11]
  on       = "workbench-workshop-room-b-3f-9"
  with     = { radius = 0.29, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "oil-can-on-tool-chest-workshop-room-b-3f-12" {
  worldlet = "cone"
  at       = [-2.2, -7.4]
  on       = "tool-chest-workshop-room-b-3f-12"
  with     = { base = 0.09, top = 0.02, height = 0.25, sides = 10, color = [0.5, 0.33, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "plinth-of-the-turquoise-crane-workshop-room-c-3f" {
  worldlet = "cylinder"
  at       = [4, -8]
  on       = "floor-3f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "turquoise-crane-workshop-room-c-3f" {
  worldlet = "icosphere"
  at       = [4, -8]
  on       = "plinth-of-the-turquoise-crane-workshop-room-c-3f"
  with     = { radius = 0.21, detail = 1, color = [0.2, 0.7, 0.68], roughness = 0.35 }
}

thing "peg-rack-workshop-room-c-3f" {
  worldlet = "peg-rack"
  at       = [5.8, -9.8]
  on       = "floor-3f"
  turn     = 315
}

thing "tool-chest-workshop-room-c-3f-1" {
  worldlet = "box"
  at       = [2.3, -9.8]
  on       = "floor-3f"
  turn     = 240
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.14, 0.44, 0.45], metallic = 0.4, roughness = 0.5 }
}

thing "workbench-workshop-room-c-3f-2" {
  worldlet = "box"
  at       = [5.7, -11.1]
  on       = "floor-3f"
  turn     = 330
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.4, 0.28, 0.16] }
}

thing "anvil-workshop-room-c-3f-3" {
  worldlet = "box"
  at       = [7.1, -9.7]
  on       = "floor-3f"
  turn     = 120
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "steel-drum-workshop-room-c-3f-4" {
  worldlet = "cylinder"
  at       = [5.8, -7.5]
  on       = "floor-3f"
  turn     = 120
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.5, 0.25, 0.49], metallic = 0.8, roughness = 0.4 }
}

thing "pipe-length-workshop-room-c-3f-5" {
  worldlet = "pipe"
  at       = [2.3, -11]
  on       = "floor-3f"
  turn     = 180
  with     = { outer = 0.1, inner = 0.07, height = 0.86, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "anvil-workshop-room-c-3f-6" {
  worldlet = "box"
  at       = [2.1, -6.2]
  on       = "floor-3f"
  turn     = 300
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "workbench-workshop-room-c-3f-7" {
  worldlet = "box"
  at       = [1, -7.5]
  on       = "floor-3f"
  turn     = 300
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.47, 0.34, 0.2] }
}

thing "workbench-workshop-room-c-3f-8" {
  worldlet = "box"
  at       = [2.3, -8.6]
  on       = "floor-3f"
  turn     = 120
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.41, 0.29, 0.17] }
}

thing "workbench-workshop-room-c-3f-9" {
  worldlet = "box"
  at       = [3.5, -9.7]
  on       = "floor-3f"
  turn     = 30
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.45, 0.32, 0.19] }
}

thing "anvil-workshop-room-c-3f-10" {
  worldlet = "box"
  at       = [5.8, -8.5]
  on       = "floor-3f"
  turn     = 270
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "anvil-workshop-room-c-3f-11" {
  worldlet = "box"
  at       = [7.1, -7.4]
  on       = "floor-3f"
  turn     = 300
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "steel-drum-workshop-room-c-3f-12" {
  worldlet = "cylinder"
  at       = [5.8, -6.1]
  on       = "floor-3f"
  turn     = 330
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.25, 0.4, 0.5], metallic = 0.8, roughness = 0.4 }
}

thing "workbench-workshop-room-c-3f-13" {
  worldlet = "box"
  at       = [2.2, -7.5]
  on       = "floor-3f"
  turn     = 360
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.41, 0.29, 0.17] }
}

thing "tool-chest-workshop-room-c-3f-14" {
  worldlet = "box"
  at       = [1.1, -9.7]
  on       = "floor-3f"
  turn     = 270
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.45, 0.14, 0.14], metallic = 0.4, roughness = 0.5 }
}

thing "workbench-workshop-room-c-3f-15" {
  worldlet = "box"
  at       = [3.5, -10.9]
  on       = "floor-3f"
  turn     = 270
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.41, 0.29, 0.17] }
}

thing "oil-can-on-tool-chest-workshop-room-c-3f-1" {
  worldlet = "cone"
  at       = [2.2, -9.8]
  on       = "tool-chest-workshop-room-c-3f-1"
  with     = { base = 0.09, top = 0.02, height = 0.24, sides = 10, color = [0.5, 0.31, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "flywheel-on-workbench-workshop-room-c-3f-2" {
  worldlet = "torus"
  at       = [5.8, -11]
  on       = "workbench-workshop-room-c-3f-2"
  with     = { radius = 0.27, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-workbench-workshop-room-c-3f-7" {
  worldlet = "torus"
  at       = [1, -7.4]
  on       = "workbench-workshop-room-c-3f-7"
  with     = { radius = 0.28, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-workbench-workshop-room-c-3f-8" {
  worldlet = "torus"
  at       = [2.2, -8.6]
  on       = "workbench-workshop-room-c-3f-8"
  with     = { radius = 0.3, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "oil-can-on-workbench-workshop-room-c-3f-9" {
  worldlet = "cone"
  at       = [3.4, -9.8]
  on       = "workbench-workshop-room-c-3f-9"
  with     = { base = 0.1, top = 0.02, height = 0.27, sides = 10, color = [0.5, 0.36, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "flywheel-on-workbench-workshop-room-c-3f-13" {
  worldlet = "torus"
  at       = [2.2, -7.4]
  on       = "workbench-workshop-room-c-3f-13"
  with     = { radius = 0.36, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-tool-chest-workshop-room-c-3f-14" {
  worldlet = "torus"
  at       = [1, -9.8]
  on       = "tool-chest-workshop-room-c-3f-14"
  with     = { radius = 0.27, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "oil-can-on-workbench-workshop-room-c-3f-15" {
  worldlet = "cone"
  at       = [3.4, -11]
  on       = "workbench-workshop-room-c-3f-15"
  with     = { base = 0.08, top = 0.02, height = 0.22, sides = 10, color = [0.5, 0.27, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "plinth-of-the-saffron-crane-workshop-room-d-3f" {
  worldlet = "cylinder"
  at       = [12, -8]
  on       = "floor-3f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "saffron-crane-workshop-room-d-3f" {
  worldlet = "icosphere"
  at       = [12, -8]
  on       = "plinth-of-the-saffron-crane-workshop-room-d-3f"
  with     = { radius = 0.21, detail = 2, color = [0.92, 0.62, 0.12], roughness = 0.35 }
}

thing "barrel-workshop-room-d-3f" {
  worldlet = "barrel"
  at       = [9, -8.6]
  on       = "floor-3f"
  turn     = 180
}

thing "pipe-length-workshop-room-d-3f-1" {
  worldlet = "pipe"
  at       = [9.1, -6.1]
  on       = "floor-3f"
  turn     = 30
  with     = { outer = 0.13, inner = 0.09, height = 1.29, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "anvil-workshop-room-d-3f-2" {
  worldlet = "box"
  at       = [13.9, -8.6]
  on       = "floor-3f"
  turn     = 180
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "anvil-workshop-room-d-3f-3" {
  worldlet = "box"
  at       = [11.3, -11]
  on       = "floor-3f"
  turn     = 210
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "tool-chest-workshop-room-d-3f-4" {
  worldlet = "box"
  at       = [13.8, -11]
  on       = "floor-3f"
  turn     = 360
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.43, 0.45, 0.14], metallic = 0.4, roughness = 0.5 }
}

thing "workbench-workshop-room-d-3f-5" {
  worldlet = "box"
  at       = [13.8, -7.4]
  on       = "floor-3f"
  turn     = 300
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.43, 0.3, 0.18] }
}

thing "pipe-length-workshop-room-d-3f-6" {
  worldlet = "pipe"
  at       = [14.9, -6.2]
  on       = "floor-3f"
  turn     = 30
  with     = { outer = 0.11, inner = 0.08, height = 1.01, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "workbench-workshop-room-d-3f-7" {
  worldlet = "box"
  at       = [12.7, -10.9]
  on       = "floor-3f"
  turn     = 300
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.36, 0.25, 0.14] }
}

thing "tool-chest-workshop-room-d-3f-8" {
  worldlet = "box"
  at       = [11.4, -9.7]
  on       = "floor-3f"
  turn     = 90
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.45, 0.39, 0.14], metallic = 0.4, roughness = 0.5 }
}

thing "steel-drum-workshop-room-d-3f-9" {
  worldlet = "cylinder"
  at       = [15, -9.9]
  on       = "floor-3f"
  turn     = 60
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.5, 0.25, 0.43], metallic = 0.8, roughness = 0.4 }
}

thing "anvil-workshop-room-d-3f-10" {
  worldlet = "box"
  at       = [9, -5]
  on       = "floor-3f"
  turn     = 300
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "anvil-workshop-room-d-3f-11" {
  worldlet = "box"
  at       = [9, -9.9]
  on       = "floor-3f"
  turn     = 150
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "steel-drum-workshop-room-d-3f-12" {
  worldlet = "cylinder"
  at       = [10.3, -7.4]
  on       = "floor-3f"
  turn     = 300
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.47, 0.25, 0.5], metallic = 0.8, roughness = 0.4 }
}

thing "workbench-workshop-room-d-3f-13" {
  worldlet = "box"
  at       = [13.8, -9.7]
  on       = "floor-3f"
  turn     = 270
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.42, 0.29, 0.17] }
}

thing "anvil-workshop-room-d-3f-14" {
  worldlet = "box"
  at       = [10.2, -5]
  on       = "floor-3f"
  turn     = 360
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "steel-drum-workshop-room-d-3f-15" {
  worldlet = "cylinder"
  at       = [9, -7.5]
  on       = "floor-3f"
  turn     = 30
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.5, 0.25, 0.46], metallic = 0.8, roughness = 0.4 }
}

thing "workbench-workshop-room-d-3f-16" {
  worldlet = "box"
  at       = [10.2, -8.7]
  on       = "floor-3f"
  turn     = 0
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.37, 0.26, 0.14] }
}

thing "anvil-workshop-room-d-3f-17" {
  worldlet = "box"
  at       = [10.2, -11]
  on       = "floor-3f"
  turn     = 330
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "workbench-workshop-room-d-3f-18" {
  worldlet = "box"
  at       = [14.9, -5]
  on       = "floor-3f"
  turn     = 150
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.4, 0.28, 0.16] }
}

thing "oil-can-on-tool-chest-workshop-room-d-3f-4" {
  worldlet = "cone"
  at       = [13.8, -11]
  on       = "tool-chest-workshop-room-d-3f-4"
  with     = { base = 0.08, top = 0.02, height = 0.22, sides = 10, color = [0.5, 0.27, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "oil-can-on-workbench-workshop-room-d-3f-5" {
  worldlet = "cone"
  at       = [13.8, -7.4]
  on       = "workbench-workshop-room-d-3f-5"
  with     = { base = 0.08, top = 0.02, height = 0.22, sides = 10, color = [0.5, 0.27, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "oil-can-on-workbench-workshop-room-d-3f-7" {
  worldlet = "cone"
  at       = [12.6, -11]
  on       = "workbench-workshop-room-d-3f-7"
  with     = { base = 0.1, top = 0.02, height = 0.26, sides = 10, color = [0.5, 0.35, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "oil-can-on-tool-chest-workshop-room-d-3f-8" {
  worldlet = "cone"
  at       = [11.4, -9.8]
  on       = "tool-chest-workshop-room-d-3f-8"
  with     = { base = 0.08, top = 0.02, height = 0.22, sides = 10, color = [0.5, 0.26, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "oil-can-on-workbench-workshop-room-d-3f-13" {
  worldlet = "cone"
  at       = [13.8, -9.8]
  on       = "workbench-workshop-room-d-3f-13"
  with     = { base = 0.09, top = 0.02, height = 0.26, sides = 10, color = [0.5, 0.35, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "flywheel-on-workbench-workshop-room-d-3f-16" {
  worldlet = "torus"
  at       = [10.2, -8.6]
  on       = "workbench-workshop-room-d-3f-16"
  with     = { radius = 0.37, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "oil-can-on-workbench-workshop-room-d-3f-18" {
  worldlet = "cone"
  at       = [15, -5]
  on       = "workbench-workshop-room-d-3f-18"
  with     = { base = 0.08, top = 0.02, height = 0.22, sides = 10, color = [0.5, 0.27, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "plinth-of-the-jade-stag-workshop-room-e-3f" {
  worldlet = "cylinder"
  at       = [-12, 8]
  on       = "floor-3f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "jade-stag-workshop-room-e-3f" {
  worldlet = "icosphere"
  at       = [-12, 8]
  on       = "plinth-of-the-jade-stag-workshop-room-e-3f"
  with     = { radius = 0.17, detail = 1, color = [0.3, 0.62, 0.45], roughness = 0.35 }
}

thing "barrel-workshop-room-e-3f" {
  worldlet = "barrel"
  at       = [-9, 7.4]
  on       = "floor-3f"
  turn     = 315
}

thing "workbench-workshop-room-e-3f-1" {
  worldlet = "box"
  at       = [-8.9, 6.1]
  on       = "floor-3f"
  turn     = 60
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.36, 0.25, 0.14] }
}

thing "tool-chest-workshop-room-e-3f-2" {
  worldlet = "box"
  at       = [-15.1, 6.1]
  on       = "floor-3f"
  turn     = 210
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.22, 0.45, 0.14], metallic = 0.4, roughness = 0.5 }
}

thing "tool-chest-workshop-room-e-3f-3" {
  worldlet = "box"
  at       = [-9, 9.8]
  on       = "floor-3f"
  turn     = 300
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.45, 0.33, 0.14], metallic = 0.4, roughness = 0.5 }
}

thing "pipe-length-workshop-room-e-3f-4" {
  worldlet = "pipe"
  at       = [-15, 8.6]
  on       = "floor-3f"
  turn     = 330
  with     = { outer = 0.13, inner = 0.09, height = 1.31, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "tool-chest-workshop-room-e-3f-5" {
  worldlet = "box"
  at       = [-10.1, 8.5]
  on       = "floor-3f"
  turn     = 330
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.22, 0.45, 0.14], metallic = 0.4, roughness = 0.5 }
}

thing "pipe-length-workshop-room-e-3f-6" {
  worldlet = "pipe"
  at       = [-13.8, 8.6]
  on       = "floor-3f"
  turn     = 30
  with     = { outer = 0.08, inner = 0.05, height = 0.64, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "steel-drum-workshop-room-e-3f-7" {
  worldlet = "cylinder"
  at       = [-8.9, 11]
  on       = "floor-3f"
  turn     = 90
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.5, 0.25, 0.38], metallic = 0.8, roughness = 0.4 }
}

thing "steel-drum-workshop-room-e-3f-8" {
  worldlet = "cylinder"
  at       = [-8.9, 5]
  on       = "floor-3f"
  turn     = 330
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.25, 0.3, 0.5], metallic = 0.8, roughness = 0.4 }
}

thing "tool-chest-workshop-room-e-3f-9" {
  worldlet = "box"
  at       = [-8.9, 8.5]
  on       = "floor-3f"
  turn     = 240
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.25, 0.45, 0.14], metallic = 0.4, roughness = 0.5 }
}

thing "pipe-length-workshop-room-e-3f-10" {
  worldlet = "pipe"
  at       = [-10.3, 5]
  on       = "floor-3f"
  turn     = 210
  with     = { outer = 0.08, inner = 0.05, height = 0.61, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "steel-drum-workshop-room-e-3f-11" {
  worldlet = "cylinder"
  at       = [-13.8, 11.1]
  on       = "floor-3f"
  turn     = 150
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.3, 0.25, 0.5], metallic = 0.8, roughness = 0.4 }
}

thing "pipe-length-workshop-room-e-3f-12" {
  worldlet = "pipe"
  at       = [-13.8, 9.7]
  on       = "floor-3f"
  turn     = 240
  with     = { outer = 0.14, inner = 0.1, height = 1.35, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "workbench-workshop-room-e-3f-13" {
  worldlet = "box"
  at       = [-10.3, 10.9]
  on       = "floor-3f"
  turn     = 180
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.41, 0.28, 0.16] }
}

thing "steel-drum-workshop-room-e-3f-14" {
  worldlet = "cylinder"
  at       = [-13.7, 6.3]
  on       = "floor-3f"
  turn     = 210
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.25, 0.38, 0.5], metallic = 0.8, roughness = 0.4 }
}

thing "steel-drum-workshop-room-e-3f-15" {
  worldlet = "cylinder"
  at       = [-14.9, 9.7]
  on       = "floor-3f"
  turn     = 120
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.5, 0.25, 0.5], metallic = 0.8, roughness = 0.4 }
}

thing "workbench-workshop-room-e-3f-16" {
  worldlet = "box"
  at       = [-12.6, 11]
  on       = "floor-3f"
  turn     = 150
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.47, 0.33, 0.19] }
}

thing "workbench-workshop-room-e-3f-17" {
  worldlet = "box"
  at       = [-11.4, 9.8]
  on       = "floor-3f"
  turn     = 60
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.42, 0.29, 0.17] }
}

thing "anvil-workshop-room-e-3f-18" {
  worldlet = "box"
  at       = [-15, 11]
  on       = "floor-3f"
  turn     = 270
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-workbench-workshop-room-e-3f-1" {
  worldlet = "torus"
  at       = [-9, 6.2]
  on       = "workbench-workshop-room-e-3f-1"
  with     = { radius = 0.35, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "oil-can-on-tool-chest-workshop-room-e-3f-2" {
  worldlet = "cone"
  at       = [-15, 6.2]
  on       = "tool-chest-workshop-room-e-3f-2"
  with     = { base = 0.08, top = 0.02, height = 0.21, sides = 10, color = [0.5, 0.26, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "oil-can-on-tool-chest-workshop-room-e-3f-3" {
  worldlet = "cone"
  at       = [-9, 9.8]
  on       = "tool-chest-workshop-room-e-3f-3"
  with     = { base = 0.09, top = 0.02, height = 0.23, sides = 10, color = [0.5, 0.3, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "flywheel-on-tool-chest-workshop-room-e-3f-5" {
  worldlet = "torus"
  at       = [-10.2, 8.6]
  on       = "tool-chest-workshop-room-e-3f-5"
  with     = { radius = 0.34, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-tool-chest-workshop-room-e-3f-9" {
  worldlet = "torus"
  at       = [-9, 8.6]
  on       = "tool-chest-workshop-room-e-3f-9"
  with     = { radius = 0.35, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-workbench-workshop-room-e-3f-13" {
  worldlet = "torus"
  at       = [-10.2, 11]
  on       = "workbench-workshop-room-e-3f-13"
  with     = { radius = 0.34, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "oil-can-on-workbench-workshop-room-e-3f-16" {
  worldlet = "cone"
  at       = [-12.6, 11]
  on       = "workbench-workshop-room-e-3f-16"
  with     = { base = 0.08, top = 0.02, height = 0.21, sides = 10, color = [0.5, 0.25, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "oil-can-on-workbench-workshop-room-e-3f-17" {
  worldlet = "cone"
  at       = [-11.4, 9.8]
  on       = "workbench-workshop-room-e-3f-17"
  with     = { base = 0.07, top = 0.02, height = 0.18, sides = 10, color = [0.5, 0.2, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "plinth-of-the-amber-stag-workshop-room-f-3f" {
  worldlet = "cylinder"
  at       = [-4, 8]
  on       = "floor-3f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "amber-stag-workshop-room-f-3f" {
  worldlet = "icosphere"
  at       = [-4, 8]
  on       = "plinth-of-the-amber-stag-workshop-room-f-3f"
  with     = { radius = 0.19, detail = 2, color = [0.85, 0.55, 0.15], roughness = 0.35 }
}

thing "barrel-workshop-room-f-3f" {
  worldlet = "barrel"
  at       = [-5.8, 5]
  on       = "floor-3f"
  turn     = 270
}

thing "pipe-length-workshop-room-f-3f-1" {
  worldlet = "pipe"
  at       = [-5.8, 6.2]
  on       = "floor-3f"
  turn     = 360
  with     = { outer = 0.09, inner = 0.06, height = 0.72, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "pipe-length-workshop-room-f-3f-2" {
  worldlet = "pipe"
  at       = [-7.1, 10.9]
  on       = "floor-3f"
  turn     = 0
  with     = { outer = 0.1, inner = 0.06, height = 0.8, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "steel-drum-workshop-room-f-3f-3" {
  worldlet = "cylinder"
  at       = [-4.5, 11.1]
  on       = "floor-3f"
  turn     = 330
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.29, 0.25, 0.5], metallic = 0.8, roughness = 0.4 }
}

thing "pipe-length-workshop-room-f-3f-4" {
  worldlet = "pipe"
  at       = [-3.4, 11.1]
  on       = "floor-3f"
  turn     = 270
  with     = { outer = 0.11, inner = 0.08, height = 1.04, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "anvil-workshop-room-f-3f-5" {
  worldlet = "box"
  at       = [-2.1, 6.2]
  on       = "floor-3f"
  turn     = 240
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "pipe-length-workshop-room-f-3f-6" {
  worldlet = "pipe"
  at       = [-2.2, 5.1]
  on       = "floor-3f"
  turn     = 300
  with     = { outer = 0.09, inner = 0.06, height = 0.73, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "anvil-workshop-room-f-3f-7" {
  worldlet = "box"
  at       = [-1.1, 7.5]
  on       = "floor-3f"
  turn     = 330
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "tool-chest-workshop-room-f-3f-8" {
  worldlet = "box"
  at       = [-1.1, 9.7]
  on       = "floor-3f"
  turn     = 240
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.42, 0.45, 0.14], metallic = 0.4, roughness = 0.5 }
}

thing "workbench-workshop-room-f-3f-9" {
  worldlet = "box"
  at       = [-7.1, 7.4]
  on       = "floor-3f"
  turn     = 270
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.47, 0.33, 0.19] }
}

thing "anvil-workshop-room-f-3f-10" {
  worldlet = "box"
  at       = [-2.2, 8.5]
  on       = "floor-3f"
  turn     = 0
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "steel-drum-workshop-room-f-3f-11" {
  worldlet = "cylinder"
  at       = [-6.9, 4.9]
  on       = "floor-3f"
  turn     = 300
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.47, 0.25, 0.5], metallic = 0.8, roughness = 0.4 }
}

thing "anvil-workshop-room-f-3f-12" {
  worldlet = "box"
  at       = [-5.8, 10.9]
  on       = "floor-3f"
  turn     = 210
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "steel-drum-workshop-room-f-3f-13" {
  worldlet = "cylinder"
  at       = [-7.1, 6.2]
  on       = "floor-3f"
  turn     = 0
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.5, 0.25, 0.43], metallic = 0.8, roughness = 0.4 }
}

thing "pipe-length-workshop-room-f-3f-14" {
  worldlet = "pipe"
  at       = [-4.6, 9.7]
  on       = "floor-3f"
  turn     = 120
  with     = { outer = 0.14, inner = 0.1, height = 1.35, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "tool-chest-workshop-room-f-3f-15" {
  worldlet = "box"
  at       = [-3.3, 9.9]
  on       = "floor-3f"
  turn     = 0
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.3, 0.45, 0.14], metallic = 0.4, roughness = 0.5 }
}

thing "pipe-length-workshop-room-f-3f-16" {
  worldlet = "pipe"
  at       = [-1.1, 8.6]
  on       = "floor-3f"
  turn     = 240
  with     = { outer = 0.13, inner = 0.09, height = 1.25, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "tool-chest-workshop-room-f-3f-17" {
  worldlet = "box"
  at       = [-5.9, 8.5]
  on       = "floor-3f"
  turn     = 90
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.31, 0.45, 0.14], metallic = 0.4, roughness = 0.5 }
}

thing "flywheel-on-tool-chest-workshop-room-f-3f-8" {
  worldlet = "torus"
  at       = [-1, 9.8]
  on       = "tool-chest-workshop-room-f-3f-8"
  with     = { radius = 0.3, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-workbench-workshop-room-f-3f-9" {
  worldlet = "torus"
  at       = [-7, 7.4]
  on       = "workbench-workshop-room-f-3f-9"
  with     = { radius = 0.37, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "oil-can-on-tool-chest-workshop-room-f-3f-15" {
  worldlet = "cone"
  at       = [-3.4, 9.8]
  on       = "tool-chest-workshop-room-f-3f-15"
  with     = { base = 0.09, top = 0.02, height = 0.25, sides = 10, color = [0.5, 0.33, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "oil-can-on-tool-chest-workshop-room-f-3f-17" {
  worldlet = "cone"
  at       = [-5.8, 8.6]
  on       = "tool-chest-workshop-room-f-3f-17"
  with     = { base = 0.1, top = 0.02, height = 0.28, sides = 10, color = [0.5, 0.37, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "plinth-of-the-obsidian-stag-workshop-room-g-3f" {
  worldlet = "cylinder"
  at       = [4, 8]
  on       = "floor-3f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "obsidian-stag-workshop-room-g-3f" {
  worldlet = "icosphere"
  at       = [4, 8]
  on       = "plinth-of-the-obsidian-stag-workshop-room-g-3f"
  with     = { radius = 0.17, detail = 1, color = [0.08, 0.08, 0.1], roughness = 0.35 }
}

thing "barrel-workshop-room-g-3f" {
  worldlet = "barrel"
  at       = [5.8, 8.6]
  on       = "floor-3f"
  turn     = 135
}

thing "tool-chest-workshop-room-g-3f-1" {
  worldlet = "box"
  at       = [7, 8.5]
  on       = "floor-3f"
  turn     = 150
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.14, 0.43, 0.45], metallic = 0.4, roughness = 0.5 }
}

thing "workbench-workshop-room-g-3f-2" {
  worldlet = "box"
  at       = [5.7, 11]
  on       = "floor-3f"
  turn     = 120
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.4, 0.28, 0.16] }
}

thing "pipe-length-workshop-room-g-3f-3" {
  worldlet = "pipe"
  at       = [1, 9.8]
  on       = "floor-3f"
  turn     = 90
  with     = { outer = 0.11, inner = 0.08, height = 1.01, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "pipe-length-workshop-room-g-3f-4" {
  worldlet = "pipe"
  at       = [4.5, 9.8]
  on       = "floor-3f"
  turn     = 300
  with     = { outer = 0.14, inner = 0.1, height = 1.39, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "workbench-workshop-room-g-3f-5" {
  worldlet = "box"
  at       = [3.4, 9.7]
  on       = "floor-3f"
  turn     = 60
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.46, 0.33, 0.19] }
}

thing "steel-drum-workshop-room-g-3f-6" {
  worldlet = "cylinder"
  at       = [2.2, 8.6]
  on       = "floor-3f"
  turn     = 120
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.25, 0.27, 0.5], metallic = 0.8, roughness = 0.4 }
}

thing "workbench-workshop-room-g-3f-7" {
  worldlet = "box"
  at       = [1, 7.4]
  on       = "floor-3f"
  turn     = 330
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.46, 0.32, 0.19] }
}

thing "tool-chest-workshop-room-g-3f-8" {
  worldlet = "box"
  at       = [2.1, 5.1]
  on       = "floor-3f"
  turn     = 150
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.14, 0.45, 0.44], metallic = 0.4, roughness = 0.5 }
}

thing "pipe-length-workshop-room-g-3f-9" {
  worldlet = "pipe"
  at       = [6.9, 7.4]
  on       = "floor-3f"
  turn     = 90
  with     = { outer = 0.1, inner = 0.07, height = 0.86, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "tool-chest-workshop-room-g-3f-10" {
  worldlet = "box"
  at       = [2.2, 11.1]
  on       = "floor-3f"
  turn     = 210
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.14, 0.45, 0.19], metallic = 0.4, roughness = 0.5 }
}

thing "workbench-workshop-room-g-3f-11" {
  worldlet = "box"
  at       = [3.5, 11.1]
  on       = "floor-3f"
  turn     = 0
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.37, 0.26, 0.14] }
}

thing "workbench-workshop-room-g-3f-12" {
  worldlet = "box"
  at       = [2.2, 7.5]
  on       = "floor-3f"
  turn     = 60
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.39, 0.27, 0.15] }
}

thing "tool-chest-workshop-room-g-3f-13" {
  worldlet = "box"
  at       = [5.9, 7.5]
  on       = "floor-3f"
  turn     = 300
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.45, 0.15, 0.14], metallic = 0.4, roughness = 0.5 }
}

thing "steel-drum-workshop-room-g-3f-14" {
  worldlet = "cylinder"
  at       = [6.9, 6.2]
  on       = "floor-3f"
  turn     = 30
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.5, 0.25, 0.37], metallic = 0.8, roughness = 0.4 }
}

thing "pipe-length-workshop-room-g-3f-15" {
  worldlet = "pipe"
  at       = [7.1, 9.8]
  on       = "floor-3f"
  turn     = 150
  with     = { outer = 0.1, inner = 0.07, height = 0.88, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "flywheel-on-tool-chest-workshop-room-g-3f-1" {
  worldlet = "torus"
  at       = [7, 8.6]
  on       = "tool-chest-workshop-room-g-3f-1"
  with     = { radius = 0.31, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-workbench-workshop-room-g-3f-2" {
  worldlet = "torus"
  at       = [5.8, 11]
  on       = "workbench-workshop-room-g-3f-2"
  with     = { radius = 0.32, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-workbench-workshop-room-g-3f-5" {
  worldlet = "torus"
  at       = [3.4, 9.8]
  on       = "workbench-workshop-room-g-3f-5"
  with     = { radius = 0.36, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-workbench-workshop-room-g-3f-7" {
  worldlet = "torus"
  at       = [1, 7.4]
  on       = "workbench-workshop-room-g-3f-7"
  with     = { radius = 0.26, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "oil-can-on-tool-chest-workshop-room-g-3f-8" {
  worldlet = "cone"
  at       = [2.2, 5]
  on       = "tool-chest-workshop-room-g-3f-8"
  with     = { base = 0.1, top = 0.02, height = 0.26, sides = 10, color = [0.5, 0.35, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "flywheel-on-tool-chest-workshop-room-g-3f-10" {
  worldlet = "torus"
  at       = [2.2, 11]
  on       = "tool-chest-workshop-room-g-3f-10"
  with     = { radius = 0.26, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-workbench-workshop-room-g-3f-11" {
  worldlet = "torus"
  at       = [3.4, 11]
  on       = "workbench-workshop-room-g-3f-11"
  with     = { radius = 0.35, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-workbench-workshop-room-g-3f-12" {
  worldlet = "torus"
  at       = [2.2, 7.4]
  on       = "workbench-workshop-room-g-3f-12"
  with     = { radius = 0.38, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-tool-chest-workshop-room-g-3f-13" {
  worldlet = "torus"
  at       = [5.8, 7.4]
  on       = "tool-chest-workshop-room-g-3f-13"
  with     = { radius = 0.28, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "plinth-of-the-ivory-stag-workshop-room-h-3f" {
  worldlet = "cylinder"
  at       = [12, 8]
  on       = "floor-3f"
  with     = { radius = 0.28, height = 0.7, sides = 14, color = [0.86, 0.85, 0.82] }
}

thing "ivory-stag-workshop-room-h-3f" {
  worldlet = "icosphere"
  at       = [12, 8]
  on       = "plinth-of-the-ivory-stag-workshop-room-h-3f"
  with     = { radius = 0.18, detail = 2, color = [0.92, 0.9, 0.8], roughness = 0.35 }
}

thing "peg-rack-workshop-room-h-3f" {
  worldlet = "peg-rack"
  at       = [10.2, 11]
  on       = "floor-3f"
  turn     = 90
}

thing "pipe-length-workshop-room-h-3f-1" {
  worldlet = "pipe"
  at       = [14.9, 8.7]
  on       = "floor-3f"
  turn     = 120
  with     = { outer = 0.14, inner = 0.1, height = 1.35, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "anvil-workshop-room-h-3f-2" {
  worldlet = "box"
  at       = [13.9, 9.7]
  on       = "floor-3f"
  turn     = 210
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "pipe-length-workshop-room-h-3f-3" {
  worldlet = "pipe"
  at       = [14.9, 9.9]
  on       = "floor-3f"
  turn     = 90
  with     = { outer = 0.1, inner = 0.06, height = 0.83, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "anvil-workshop-room-h-3f-4" {
  worldlet = "box"
  at       = [9, 10.9]
  on       = "floor-3f"
  turn     = 30
  with     = { width = 0.6, depth = 0.25, height = 0.3, color = [0.2, 0.2, 0.22], metallic = 0.9, roughness = 0.5 }
}

thing "workbench-workshop-room-h-3f-5" {
  worldlet = "box"
  at       = [14.9, 6.3]
  on       = "floor-3f"
  turn     = 240
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.43, 0.3, 0.18] }
}

thing "workbench-workshop-room-h-3f-6" {
  worldlet = "box"
  at       = [11.4, 11.1]
  on       = "floor-3f"
  turn     = 60
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.41, 0.28, 0.16] }
}

thing "steel-drum-workshop-room-h-3f-7" {
  worldlet = "cylinder"
  at       = [10.2, 8.7]
  on       = "floor-3f"
  turn     = 330
  with     = { radius = 0.3, height = 0.88, sides = 16, color = [0.25, 0.32, 0.5], metallic = 0.8, roughness = 0.4 }
}

thing "tool-chest-workshop-room-h-3f-8" {
  worldlet = "box"
  at       = [10.2, 7.3]
  on       = "floor-3f"
  turn     = 270
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.45, 0.32, 0.14], metallic = 0.4, roughness = 0.5 }
}

thing "pipe-length-workshop-room-h-3f-9" {
  worldlet = "pipe"
  at       = [9.1, 9.8]
  on       = "floor-3f"
  turn     = 60
  with     = { outer = 0.09, inner = 0.05, height = 0.68, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "tool-chest-workshop-room-h-3f-10" {
  worldlet = "box"
  at       = [13.7, 4.9]
  on       = "floor-3f"
  turn     = 360
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.34, 0.45, 0.14], metallic = 0.4, roughness = 0.5 }
}

thing "pipe-length-workshop-room-h-3f-11" {
  worldlet = "pipe"
  at       = [11.3, 9.9]
  on       = "floor-3f"
  turn     = 90
  with     = { outer = 0.1, inner = 0.07, height = 0.87, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "pipe-length-workshop-room-h-3f-12" {
  worldlet = "pipe"
  at       = [8.9, 8.5]
  on       = "floor-3f"
  turn     = 30
  with     = { outer = 0.12, inner = 0.08, height = 1.15, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "tool-chest-workshop-room-h-3f-13" {
  worldlet = "box"
  at       = [14.9, 5]
  on       = "floor-3f"
  turn     = 330
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.21, 0.45, 0.14], metallic = 0.4, roughness = 0.5 }
}

thing "tool-chest-workshop-room-h-3f-14" {
  worldlet = "box"
  at       = [10.1, 9.7]
  on       = "floor-3f"
  turn     = 270
  with     = { width = 0.8, depth = 0.5, height = 0.5, color = [0.14, 0.45, 0.36], metallic = 0.4, roughness = 0.5 }
}

thing "workbench-workshop-room-h-3f-15" {
  worldlet = "box"
  at       = [13.9, 7.5]
  on       = "floor-3f"
  turn     = 270
  with     = { width = 1.8, depth = 0.8, height = 0.9, color = [0.37, 0.26, 0.14] }
}

thing "pipe-length-workshop-room-h-3f-16" {
  worldlet = "pipe"
  at       = [15.1, 11]
  on       = "floor-3f"
  turn     = 60
  with     = { outer = 0.12, inner = 0.08, height = 1.07, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "pipe-length-workshop-room-h-3f-17" {
  worldlet = "pipe"
  at       = [9, 7.5]
  on       = "floor-3f"
  turn     = 240
  with     = { outer = 0.1, inner = 0.06, height = 0.83, color = [0.55, 0.57, 0.6], metallic = 1.0, roughness = 0.35 }
}

thing "flywheel-on-workbench-workshop-room-h-3f-5" {
  worldlet = "torus"
  at       = [15, 6.2]
  on       = "workbench-workshop-room-h-3f-5"
  with     = { radius = 0.29, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-workbench-workshop-room-h-3f-6" {
  worldlet = "torus"
  at       = [11.4, 11]
  on       = "workbench-workshop-room-h-3f-6"
  with     = { radius = 0.37, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-tool-chest-workshop-room-h-3f-8" {
  worldlet = "torus"
  at       = [10.2, 7.4]
  on       = "tool-chest-workshop-room-h-3f-8"
  with     = { radius = 0.3, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-tool-chest-workshop-room-h-3f-10" {
  worldlet = "torus"
  at       = [13.8, 5]
  on       = "tool-chest-workshop-room-h-3f-10"
  with     = { radius = 0.28, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "oil-can-on-tool-chest-workshop-room-h-3f-13" {
  worldlet = "cone"
  at       = [15, 5]
  on       = "tool-chest-workshop-room-h-3f-13"
  with     = { base = 0.07, top = 0.02, height = 0.18, sides = 10, color = [0.5, 0.2, 0.2], metallic = 0.7, roughness = 0.4 }
}

thing "flywheel-on-tool-chest-workshop-room-h-3f-14" {
  worldlet = "torus"
  at       = [10.2, 9.8]
  on       = "tool-chest-workshop-room-h-3f-14"
  with     = { radius = 0.33, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}

thing "flywheel-on-workbench-workshop-room-h-3f-15" {
  worldlet = "torus"
  at       = [13.8, 7.4]
  on       = "workbench-workshop-room-h-3f-15"
  with     = { radius = 0.35, tube = 0.05, sides = 14, color = [0.3, 0.3, 0.32], metallic = 0.9, roughness = 0.5 }
}
