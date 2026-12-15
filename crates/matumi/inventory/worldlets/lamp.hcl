worldlet "lamp" {
  about = "A street lamp: an iron post, a lantern that glows"
  core  = "sculta"
  input "height" {
    default = 2.6
    about   = "the post, metres"
  }
  input "glow" {
    default = [1.0, 0.85, 0.5]
    about   = "the lantern's light, [r, g, b] from 0 to 1"
  }
  pipe = <<PIPE
post = cyl(0.06, ${height}) | align_z0(0) | mat("iron", color=(0.15, 0.15, 0.15), metallic=0.8, roughness=0.4)
lantern = box(0.3, 0.3, 0.4) | align_z0(${height}) | mat("glow", color=(${glow[0]}, ${glow[1]}, ${glow[2]}), emissive=(${glow[0]}, ${glow[1]}, ${glow[2]}))
PIPE
}
