worldlet "bench" {
  about = "A wooden bench: a seat on two legs, a back"
  core  = "sculta"
  input "length" {
    default = 1.8
    about   = "metres"
  }
  input "wood" {
    default = [0.45, 0.30, 0.18]
    about   = "its colour, [r, g, b] from 0 to 1"
  }
  pipe = <<PIPE
bench = box(${length}, 0.45, 0.06) | align_z0(0.42) | add(box(0.08, 0.4, 0.42), at=(${-length / 2 + 0.15}, 0, 0.21)) | add(box(0.08, 0.4, 0.42), at=(${length / 2 - 0.15}, 0, 0.21)) | add(box(${length}, 0.05, 0.4), at=(0, 0.2, 0.68)) | mat("wood", color=(${wood[0]}, ${wood[1]}, ${wood[2]}), roughness=0.7)
PIPE
}
