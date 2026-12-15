## The world's language (HCL)

A world file holds these blocks, each named once; a file with none is an empty world.

### sky "<name>"

Either plainly, sun_elevation (degrees) and color ("#rrggbb"); or made, worldlike (a sky's worldlike) and
with = { its inputs }; or a pipe of its own binding sky.

### ground "<name>"

A flat ground, where the world has no land: size (metres), color.

### land, water, cliffs, roads, snow, growth "<name>"

The world's own aspects, one of each at most. Either worldlike (one of the inventory's, of that aspect) and
with = { its inputs }, or a pipe of its own in rootcause's language binding the aspect's word:

    land "hills" { pipe = <<PIPE ... land = uplift_ridge(...) | erode_analytical(...) ... PIPE }

All but the land lie on the land (their pipes say terrain="land").

### thing "<name>"

Where it stands: at = [x, z] (metres), turn (degrees about the vertical).

How it stands, each if wanted:
- on = "<another thing>": on its top under [x, z] (on a roof, a table).
- lift: metres above that, only for what truly hangs or floats (a cloud, a lantern on a wire, a bird); never
  to set a thing on the ground.
- tilt = [about x, about z] (degrees), scale (times its size), spin (degrees a second), bob (metres up and
  down).
- state = "creating" while it is still being made with the visitor (drawn half there), "created" once it is
  right (so when not said).

What it is, either:
- worldlet (one of the inventory's) and with = { its inputs }; or
- a shape of its own: pipe = <<PIPE ... PIPE in its core's language, and core = "sculta" (the default: made
  things) or "rootcause" (what grows and lies about). A rootcause pipe binds the thing's own name, so that
  name is of letters, digits and underscores, no hyphens:

      thing "old_birch" { core = "rootcause" ... old_birch = tree("silver_birch", ...) }

### Rules

- One attribute per line inside a block (a block on one line may hold a single attribute).
- Strings in double quotes.
- Colours of things are [r, g, b] from 0 to 1 where the inventory says so.
- A thing's name is its own: two things never share one.
- An input with options takes one of them.

### Where things are

- The world's middle is [0, 0]; +x is to the right as the view first looks, +z toward the viewer, -z away
  (north); a house's door faces +z.
- world look says where the visitor's view stands and what it looks at: make things where they can see them.
- The floor is the grid's plane, at height 0. Everything rests on it (or on the land, where there is one)
  unless it truly floats: a thing stands at its at with its base on the floor (or the land) there, of
  itself, whatever its pipe's own height. So place things with the floor in mind: their at where there is
  room on it, their size to it, nothing lifted to stand.

### Inside a pipe

- The core's own axes: Z is up, metres. Build the thing standing on z = 0 and centred on its x and y
  (align_z0(0)); the world stands it at its at.
- In sculta, every binding is a part of the thing (each drawn); a helper's name starts with _ (_leg = ...: not
  drawn on its own).
- In rootcause, the binding named as the thing (an aspect: its word) is what is made.
- A pipe that fails, or a sculta solid that is not closed (watertight), is refused with the core's words:
  mend it and try again.
