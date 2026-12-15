//! The grid: a square fixed on the world's plane and a sphere about the world's middle, their lines and how each
//! line shows — sub-lines faint, majors more, the edge and the equator most; the plane a neutral grey, the sphere a
//! cool tint (which is which plain at a glance) — and each line fainter the farther it is from the view. The lines
//! are the page's to draw (its three.js objects); what they are, and their colours as the view moves, are here.

use wasm_bindgen::prelude::*;

// (a line's colour and how opaque it is at its nearest: r, g, b, a)
const MINOR: [f32; 4] = [0.78, 0.8, 0.86, 0.22];
const MAJOR: [f32; 4] = [0.9, 0.92, 0.96, 0.62];
const EDGE: [f32; 4] = [0.97, 0.98, 1.0, 0.88];
const S_MINOR: [f32; 4] = [0.55, 0.7, 1.0, 0.24];
const S_MAJOR: [f32; 4] = [0.62, 0.77, 1.0, 0.62];
const S_EDGE: [f32; 4] = [0.72, 0.84, 1.0, 0.88];

/// Lines: each segment's two ends (x, y, z each), and each end's tone (r, g, b, a).
#[derive(Default)]
pub struct Lines {
    pub pos: Vec<f32>,
    pub tones: Vec<f32>,
}
impl Lines {
    fn seg(&mut self, a: [f64; 3], b: [f64; 3], tone: [f32; 4]) {
        self.pos.extend(a.iter().chain(b.iter()).map(|&v| v as f32));
        self.tones.extend(tone.iter().chain(tone.iter()));
    }
}

/// The square on the plane: 50 cells a side, a major line each fifth, its edge the strongest.
pub fn square_of(r: f64) -> Lines {
    let minor = r / 25.0;
    let mut l = Lines::default();
    for i in -25i32..=25 {
        let at = i as f64 * minor;
        let c = if i.abs() == 25 { EDGE } else if i % 5 == 0 { MAJOR } else { MINOR };
        l.seg([at, 0.0, -r], [at, 0.0, r], c);
        l.seg([-r, 0.0, at], [r, 0.0, at], c);
    }
    l
}

/// A half of the sphere — above the plane, or below it: its meridians (the majors pole to pole, the minors short of
/// the poles' crowding) and its latitudes (the equator strongest, where the plane meets it; the majors; the minors
/// between).
pub fn dome_half(r: f64, up: bool) -> Lines {
    const MAJ: f64 = 11.25;
    const MIN: f64 = 2.25;
    const PIECE: f64 = 1.125;
    let at = |lat: f64, lon: f64| {
        let (a, b) = (lat.to_radians(), lon.to_radians());
        [r * a.cos() * b.sin(), r * a.sin(), r * a.cos() * b.cos()]
    };
    let near = |x: f64, step: f64| (x / step - (x / step).round()).abs() < 1e-6;
    let (lo, hi) = if up { (0.0, 90.0) } else { (-90.0, 0.0) };
    let mut l = Lines::default();
    let mut lon = 0.0;
    while lon < 360.0 - 1e-9 {
        let major = near(lon, MAJ);
        let reach = if major { 90.0 } else { 67.5 };
        let c = if major { S_MAJOR } else { S_MINOR };
        let mut lat = f64::max(lo, -reach);
        while lat < f64::min(hi, reach) - 1e-9 {
            l.seg(at(lat, lon), at(lat + PIECE, lon), c);
            lat += PIECE;
        }
        lon += MIN;
    }
    let mut lat = if up { 0.0 } else { -90.0 + MIN };
    while if up { lat < hi - 1e-9 } else { lat < 1e-9 } {
        let c = if lat.abs() < 1e-9 { S_EDGE } else if near(lat, MAJ) { S_MAJOR } else { S_MINOR };
        let mut lon = 0.0;
        while lon < 360.0 - 1e-9 {
            l.seg(at(lat, lon), at(lat, lon + PIECE), c);
            lon += PIECE;
        }
        lat += MIN;
    }
    l
}

/// Lines' colours from where the view is: each end's tone, as opaque as it is at its nearest, falling away past the
/// nearest part of what it belongs to (`nearest`, metres) over `reach` — so the near side is bright, the far side
/// faint — mixed toward the sky behind it (the page's lines are not blended: their opacity is their colour's mix).
pub fn shade(pos: &[f32], tones: &[f32], out: &mut [f32], view: [f64; 3], nearest: f64, reach: f64, sky: [f64; 3]) {
    let n = pos.len() / 3;
    for v in 0..n {
        let d = (((pos[3 * v] as f64 - view[0]).powi(2) + (pos[3 * v + 1] as f64 - view[1]).powi(2) + (pos[3 * v + 2] as f64 - view[2]).powi(2)).sqrt() - nearest).max(0.0);
        let f = f64::max(0.1, 1.0 / (1.0 + (d / reach).powf(1.6)));
        let a = tones[4 * v + 3] as f64 * f;
        for k in 0..3 {
            out[3 * v + k] = (sky[k] + (tones[4 * v + k] as f64 - sky[k]) * a) as f32;
        }
    }
}

// --- the shim's -----------------------------------------------------------------------------------------------------

/// Lines as the page takes them: { pos, tones } (typed arrays).
fn lines_js(l: Lines) -> JsValue {
    let o = js_sys::Object::new();
    let _ = js_sys::Reflect::set(&o, &"pos".into(), &js_sys::Float32Array::from(l.pos.as_slice()).into());
    let _ = js_sys::Reflect::set(&o, &"tones".into(), &js_sys::Float32Array::from(l.tones.as_slice()).into());
    o.into()
}
#[wasm_bindgen(js_name = gridSquare)]
pub fn grid_square_js(r: f64) -> JsValue {
    lines_js(square_of(r))
}
#[wasm_bindgen(js_name = gridDomeHalf)]
pub fn grid_dome_half_js(r: f64, up: bool) -> JsValue {
    lines_js(dome_half(r, up))
}
/// shadeLines: `out` (the lines' colour buffer) written from where the view is.
#[allow(clippy::too_many_arguments)]
#[wasm_bindgen(js_name = gridShade)]
pub fn grid_shade_js(pos: &[f32], tones: &[f32], out: &mut [f32], x: f64, y: f64, z: f64, nearest: f64, reach: f64, r: f64, g: f64, b: f64) {
    shade(pos, tones, out, [x, y, z], nearest, reach, [r, g, b]);
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_square_has_its_lines_and_its_edge() {
        let s = square_of(25.0);
        assert_eq!(s.pos.len(), 51 * 2 * 2 * 3);
        assert_eq!(s.tones.len(), 51 * 2 * 2 * 4);
        // (its first line, at the edge: the edge's tone)
        assert_eq!(&s.tones[0..4], &EDGE);
        assert_eq!(s.pos[0], -25.0);
    }

    #[test]
    fn the_sphere_halves_meet_at_the_equator_and_lie_on_it() {
        let up = dome_half(10.0, true);
        let down = dome_half(10.0, false);
        assert!(!up.pos.is_empty() && !down.pos.is_empty());
        for p in up.pos.chunks(3).chain(down.pos.chunks(3)) {
            let r = ((p[0] as f64).powi(2) + (p[1] as f64).powi(2) + (p[2] as f64).powi(2)).sqrt();
            assert!((r - 10.0).abs() < 1e-3);
        }
        assert!(up.pos.chunks(3).all(|p| p[1] >= -1e-4));
        assert!(down.pos.chunks(3).all(|p| p[1] <= 1e-4));
    }

    #[test]
    fn a_line_fades_toward_the_sky_with_distance() {
        let pos = [0.0f32, 0.0, 0.0, 1000.0, 0.0, 0.0];
        let tones = [1.0f32, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0];
        let mut out = [0.0f32; 6];
        shade(&pos, &tones, &mut out, [0.0, 0.0, 0.0], 0.0, 10.0, [0.0, 0.0, 0.0]);
        assert!((out[0] - 1.0).abs() < 1e-6);
        assert!(out[3] < 0.2 && out[3] >= 0.1 - 1e-6);
    }
}
