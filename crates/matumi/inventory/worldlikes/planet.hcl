# Made by make inventory-rootcause from the terrain-and-nature core itself (its planet_tile); each value one the core
# made when it was tried. Not edited by hand: made again when the core moves.

worldlike "planet" {
  about  = "The land of a place on the Earth: its latitude, longitude and height choose its climate and so its biome — about a kilometre across, the heaviest land to make"
  aspect = "land"
  core   = "rootcause"
  export = "land"
  input "latitude" {
    default = 46
    about   = "degrees north"
  }
  input "longitude" {
    default = 7.5
    about   = "degrees east"
  }
  input "elevation" {
    default = 850
    about   = "metres above the sea"
  }
  input "weather" {
    default = "fair"
    about   = "its weather"
    options = ["fair", "cloudy", "overcast", "fog_whiteout", "rain_storm", "winter_snow"]
  }
  input "seed" {
    default = 42
    about   = "another number, another of its kind"
  }
  pipe = <<PIPE
land = planet_tile(lat=${latitude}, lon=${longitude}, elev_m=${elevation}, weather="${weather}", seed=${seed})
PIPE
}
