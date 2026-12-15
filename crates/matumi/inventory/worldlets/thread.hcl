# Made by make inventory-sculta from the solid-modelling core itself (its thread); tried by the core,
# every part watertight. Not edited by hand: made again when the core moves.

worldlet "thread" {
  about = "A screw's thread, standing: a helix round a core"
  core  = "sculta"
  input "core" {
    default = 0.32
    about   = "its core's radius, metres"
  }
  input "crest" {
    default = 0.42
    about   = "its thread's outer radius, metres"
  }
  input "pitch" {
    default = 0.16
    about   = "from one turn to the next, metres"
  }
  input "turns" {
    default = 6
    about   = "how many turns"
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
thread = thread(${core}, ${crest}, ${pitch}, ${turns}) | align_z0(0) | mat("thread", color=(${color[0]}, ${color[1]}, ${color[2]}), metallic=${metallic}, roughness=${roughness})
PIPE
}
