# Made by make inventory-sculta from the solid-modelling core itself (its extrude2d); tried by the core,
# every part watertight. Not edited by hand: made again when the core moves.

worldlet "extruded" {
  about = "An outline drawn on the ground and raised straight up: a wall's plan, a slab, a star, a letter"
  core  = "sculta"
  input "outline" {
    default = "(0,0),(1,0),(1,0.4),(0.4,0.4),(0.4,1),(0,1)"
    about   = "its outline's points, each (x, y), metres, in order round it"
  }
  input "height" {
    default = 0.5
    about   = "metres"
  }
  input "color" {
    default = [0.72, 0.72, 0.72]
    about   = "its colour, [r, g, b] from 0 to 1"
  }
  input "metallic" {
    default = 0
    about   = "how much a metal, from 0 to 1"
  }
  input "roughness" {
    default = 0.6
    about   = "how rough, from 0 (a mirror) to 1 (matt)"
  }
  pipe = <<PIPE
extruded = extrude2d([${outline}], 0, ${height}) | mat("extruded", color=(${color[0]}, ${color[1]}, ${color[2]}), metallic=${metallic}, roughness=${roughness})
PIPE
}
