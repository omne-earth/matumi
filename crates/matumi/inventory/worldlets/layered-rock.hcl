# Made by make inventory-rootcause from the terrain-and-nature core itself (its rock); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlet "layered-rock" {
  about  = "A rock of beds laid down and tilted: its strata's strike and dip, their undercut, cracked, mossed, buried, of a stone of the core's materials"
  core   = "rootcause"
  export = "rock"
  input "kind" {
    default = "sandstone"
    about   = "the kind of rock"
    options = ["granite", "sandstone", "limestone", "basalt", "slate", "fjord_overhang"]
  }
  input "size" {
    default = 3
    about   = "metres across"
  }
  input "strike" {
    default = 65
    about   = "the way its beds run, degrees"
  }
  input "dip" {
    default = 34
    about   = "how steeply its beds tilt, degrees"
  }
  input "bed" {
    default = 0.62
    about   = "a bed's thickness, metres"
  }
  input "undercut" {
    default = 0.58
    about   = "how far the soft beds are worn back, from 0 to 1"
  }
  input "joints" {
    default = 3
    about   = "how many sets of cracks"
  }
  input "moss" {
    default = 0.55
    about   = "how much moss, from 0 to 1"
  }
  input "bury" {
    default = 0.3
    about   = "how deep it sits in the ground, from 0 to 1"
  }
  input "material" {
    default = "red_sandstone"
    about   = "its stone, one of the core's materials"
    options = [
      "alpine_granite",
      "helvetic_limestone",
      "red_sandstone",
      "columnar_basalt",
      "fjord_moss",
      "scots_pine_bark",
      "beech_bark",
      "beech_foliage_summer",
      "saharan_sand",
      "alpine_powder_snow",
      "weathered_concrete",
    ]
  }
  input "seed" {
    default = 42
    about   = "another number, another of its kind"
  }
  pipe = <<PIPE
rock = rock(preset="${kind}", size_m=${size}, seed=${seed}) | strata(strike=${strike}, dip=${dip}, bed_m=${bed}, undercut=${undercut}) | fractures(joints=${joints}) | moss(amount=${moss}) | bury(depth=${bury}) | material("${material}")
PIPE
}
