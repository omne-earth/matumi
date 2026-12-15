worldlet "house" {
  about = "A small house: hollow walls with a door and two windows cut through, a gable roof, a chimney, the door and the panes in their openings"
  core  = "sculta"
  input "width" {
    default = 6
    about   = "along its front, metres"
  }
  input "depth" {
    default = 4.5
    about   = "front to back, metres"
  }
  input "height" {
    default = 3
    about   = "its walls, metres"
  }
  input "roof_height" {
    default = 1.9
    about   = "the roof's ridge above the walls, metres"
  }
  input "walls" {
    default = [0.88, 0.82, 0.70]
    about   = "the walls' colour, [r, g, b] from 0 to 1"
  }
  input "roof" {
    default = [0.62, 0.24, 0.16]
    about   = "the roof's colour, [r, g, b] from 0 to 1"
  }
  pipe = <<PIPE
walls = box(${width}, ${depth}, ${height}) | align_z0(0) | shell(0.2, open_top=true) | cut(box(1.0, 1, 2.1), at=(0, ${-depth / 2}, 1.05)) | cut(box(1.0, 1, 1.0), at=(${-width * 0.3}, ${-depth / 2}, ${height * 0.53})) | cut(box(1.0, 1, 1.0), at=(${width * 0.3}, ${-depth / 2}, ${height * 0.53})) | mat("plaster", color=(${walls[0]}, ${walls[1]}, ${walls[2]}))
roof = extrude2d([(${-width / 2 - 0.5}, 0), (${width / 2 + 0.5}, 0), (0, ${roof_height})], ${-depth / 2 - 0.35}, ${depth / 2 + 0.35}) | rot(90, 0, 0) | move(0, 0, ${height}) | mat("tiles", color=(${roof[0]}, ${roof[1]}, ${roof[2]}), roughness=0.8)
chimney = box(0.6, 0.6, 1.6) | align_z0(${height + 0.6}) | move(${width * 0.28}, ${depth * 0.22}, 0) | mat("brick", color=(0.5, 0.3, 0.25))
door = box(0.9, 0.08, 2.0) | align_z0(0) | move(0, ${-depth / 2 + 0.05}, 0) | mat("wood", color=(0.42, 0.26, 0.14))
panes = box(0.9, 0.04, 0.9, at=(${-width * 0.3}, ${-depth / 2 + 0.05}, ${height * 0.53})) | add(box(0.9, 0.04, 0.9), at=(${width * 0.3}, ${-depth / 2 + 0.05}, ${height * 0.53})) | mat("glass", color=(0.55, 0.7, 0.8), metallic=0.3, roughness=0.1)
PIPE
}
