# How this world uses the core: what a pipe binds, what leans on what, what is drawn, how large each land is

Things. A thing with core = "rootcause" is one binding named as the thing; the world draws that binding and stands it at the thing's at. The core's names are of letters, digits and underscores (no hyphens), so such a thing's name is too. Trees, plants, leaves and rocks are things:

```rootcause
old_birch = tree("silver_birch", age=0.8, height=10.0, season="autumn", seed=5)
```

A thing may be at most 24 MB as made: a large old broadleaf or spruce can be more (a live oak at 16 m, a Norway spruce at 15 m); a lower age or height, or another species, is lighter.

Aspects. The world's land, water, cliffs, roads, snow, growth and sky are one binding each, named by the aspect's own word. They are made in that order in one core, so each may lean on those before it by their words: terrain="land", water="water", cliffs="cliffs", roads="roads". A name that is not there is passed over, so the same pipe serves with or without it.

```rootcause
land = uplift_ridge(size=64, cell_m=3.0, peak_m=40.0, seed=42) | erode_analytical(time_myr=0.8, stages=16) | soil_creep(years=300.0)
water = water_network(terrain="land", river_thresh=0.035, lake_height_m=2.0)
cliffs = extract_cliffs(terrain="land", lithology="limestone", min_slope=36.0)
roads = road_network(terrain="land", water="water", style="gravel", width_m=4.0, carve=false)
snow = snow_field(terrain="land", depth_m=0.6)
growth = ecosystem(terrain="land", biome="temperate", years=40, density=1.0, cliffs="cliffs", roads="roads")
sky = neural_clouds(coverage=0.4, sun_elev=30.0, sun_az=130.0)
```

In a world's file each is its own block — land "hills" { pipe = <<PIPE … PIPE } — holding only its own binding.

The sky. Its binding must have a sky to describe: neural_clouds(…), biome_world(…) (its weather) or planet_tile(…). The world takes its sun's direction, colour and strength and the sky's colours from it.

What is drawn. The plain mesh of each binding, with its materials. The stages for other engines — auto_rig, wind, lods, impostor, target — are taken by the core and change nothing seen here. Positions come from the world: a thing stands on the land at its at, at the land's height there.

Sizes, as made.
- uplift_ridge, desert_dunes, import_heightmap: size × cell_m metres across, the world's middle at their middle.
- world_tile: size × cell_m across with its corner at the world's middle, lying east (+x) and north (-z) of it: things stand at x from 0 to its width, z from minus its width to 0. Gentle, green, with shallow valleys: good level ground.
- alpine_massif: world_m across, the world's middle at its middle — where its crag stands (emerald_crags, every seed tried, some 25 m high whatever peak_m is asked below that). Level ground is out on its skirt, not at its middle.
- biome_world: about 960 m across whatever its size (size is its grid's fineness); planet_tile about 1100 m. Both are whole lands with their own ground, water and growth, and the heaviest to make and draw.
- lidar_csf: a 64 m scanned patch.
- water_network fills hollows to lake_height_m: on gentle land a small value (0.5 to 2) keeps the ground dry.
