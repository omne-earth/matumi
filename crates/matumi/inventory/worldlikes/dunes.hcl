# Made by make inventory-rootcause from the terrain-and-nature core itself (its desert_dunes); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlike "dunes" {
  about  = "Desert land: dunes of a form, shaped by the wind, rippled, sized to the world"
  aspect = "land"
  core   = "rootcause"
  export = "land"
  input "form" {
    default = "barchan"
    about   = "the dunes' form"
    options = ["barchan", "transverse", "linear", "star"]
  }
  input "size" {
    default = 128
    about   = "metres across"
  }
  input "wind" {
    default = 20
    about   = "where the wind blows from, degrees"
  }
  input "ripples" {
    default = 0.06
    about   = "its ripples' height, metres (0: none)"
  }
  input "seed" {
    default = 42
    about   = "another number, another of its kind"
  }
  pipe = <<PIPE
land = desert_dunes(preset="${form}", size=64, cell_m=${size / 64}, wind_deg=${wind}, seed=${seed}) | ripples_pde(steps=60, amp_m=${ripples}, wind_deg=${wind})
PIPE
}
