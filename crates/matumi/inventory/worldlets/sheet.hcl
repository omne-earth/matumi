# Made by make inventory-sculta from the solid-modelling core itself (its sheet); tried by the core,
# every part watertight. Not edited by hand: made again when the core moves.

worldlet "sheet" {
  about = "A surface drawn through a grid of points and given a thickness: a cloth, a canopy, a curved roof, a sail"
  core  = "sculta"
  input "rows" {
    default = "[(-1,-1,0.5),(0,-1,0.7),(1,-1,0.5)], [(-1,0,0.7),(0,0,1.0),(1,0,0.7)], [(-1,1,0.5),(0,1,0.7),(1,1,0.5)]"
    about   = "its grid's rows, each [its points (x, y, z)], metres"
  }
  input "thickness" {
    default = 0.03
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
sheet = sheet([${rows}], t=${thickness}) | mat("sheet", color=(${color[0]}, ${color[1]}, ${color[2]}), metallic=${metallic}, roughness=${roughness})
PIPE
}
