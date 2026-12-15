# Made by make inventory-rootcause from the terrain-and-nature core itself (its uplift_ridge); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlike "terrace" {
  about  = "A ridge with a place levelled on it for a building: a pad cut into the slope and filled, its banks aged — at the world's middle unless said"
  aspect = "land"
  core   = "rootcause"
  export = "land"
  input "size" {
    default = 250
    about   = "metres across"
  }
  input "peak" {
    default = 60
    about   = "the ridge's height, metres"
  }
  input "pad_x" {
    default = 0
    about   = "the pad's middle, metres east of the world's middle"
  }
  input "pad_y" {
    default = 0
    about   = "the pad's middle, metres north of the world's middle (north is -z)"
  }
  input "pad_width" {
    default = 28
    about   = "the pad's width, metres"
  }
  input "pad_length" {
    default = 20
    about   = "the pad's length, metres"
  }
  input "pad_turn" {
    default = 18
    about   = "the pad turned, degrees"
  }
  input "bank" {
    default = 32
    about   = "its cut banks' slope, degrees"
  }
  input "age" {
    default = 120
    about   = "how long since it was cut, years: its banks softened"
  }
  input "seed" {
    default = 42
    about   = "another number, another of its kind"
  }
  pipe = <<PIPE
land = uplift_ridge(size=64, cell_m=${size / 64}, peak_m=${peak}, seed=${seed}) | erode_analytical(time_myr=0.8, stages=16) | stamp_pad(x=${pad_x}, y=${pad_y}, width_m=${pad_width}, length_m=${pad_length}, yaw_deg=${pad_turn}, cut_slope=${bank}, age_years=${age})
PIPE
}
