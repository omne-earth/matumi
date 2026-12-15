//! Where things stand and how they are drawn together: a thing's footprint (the columns over its box where it
//! reaches its own bottom), its height on the land (its base at the lowest of the land under its footprint, so no
//! side of it floats on a slope), how far its base is above the land and how far it would float stood at its
//! middle alone; the tile a thing is drawn in and whether it may be (still, plain, made); the grid's size as the
//! world reaches, and how near the view is to each of its parts (what its lines' shading starts from). The page
//! asks its scene (a ray down a column, a box) and does as these say.

use wasm_bindgen::prelude::*;

/// A footprint's columns a side.
pub const COLUMNS: usize = 7;
/// A tile's side, metres.
pub const TILE: f64 = 400.0;

/// The columns over a box (min, max: x, y, z) where its footprint is sought, and how low a column's lowest surface
/// must be to be its foot: [foot, x, z, x, z, …] — 7 by 7, each at its cell's middle.
pub fn columns(min: [f64; 3], max: [f64; 3]) -> Vec<f64> {
    let n = COLUMNS as f64;
    let foot = min[1] + f64::max(0.25, 0.05 * (max[1] - min[1]));
    let mut out = vec![foot];
    for i in 0..COLUMNS {
        for j in 0..COLUMNS {
            out.push(min[0] + ((i as f64 + 0.5) / n) * (max[0] - min[0]));
            out.push(min[2] + ((j as f64 + 0.5) / n) * (max[2] - min[2]));
        }
    }
    out
}

/// A footprint: the columns kept (each its lowest surface's height, NaN where it met nothing) — those at its foot —
/// or its middle where none is: [x, z, …].
pub fn footprint(cols: &[f64], lowest: &[f64], min: [f64; 3], max: [f64; 3]) -> Vec<f64> {
    let foot = cols[0];
    let mut out = vec![];
    for (k, &y) in lowest.iter().enumerate() {
        if !y.is_nan() && y <= foot {
            out.push(cols[1 + 2 * k]);
            out.push(cols[2 + 2 * k]);
        }
    }
    if out.is_empty() {
        out = vec![(min[0] + max[0]) / 2.0, (min[2] + max[2]) / 2.0];
    }
    out
}

/// How high a thing stands on the land: its base at the lowest of the land under its footprint (`grounds`), raised
/// by its lift (its box's bottom `min_y` where it stood at 0).
pub fn stand_y(grounds: &[f64], min_y: f64, lift: f64) -> f64 {
    grounds.iter().copied().fold(f64::INFINITY, f64::min) - min_y + lift
}

/// Measured where it now stands: how far its base is above the land at its footprint (0 on the land), and how far
/// it would float stood at the land's height under its middle alone (`middle`, NaN off the land).
pub fn gaps(grounds: &[f64], min_y: f64, lift: f64, middle: f64) -> [f64; 2] {
    if grounds.is_empty() {
        return [0.0, 0.0];
    }
    let gap = grounds.iter().map(|g| min_y - lift - g).fold(f64::NEG_INFINITY, f64::max);
    let centred = if middle.is_nan() { 0.0 } else { grounds.iter().map(|g| middle - g).fold(f64::NEG_INFINITY, f64::max) };
    [gap, centred]
}

/// A number to a thousandth, as the page says it (Math.round's halves up).
pub fn thousandth(x: f64) -> f64 {
    let y = x * 1000.0;
    let f = y.floor();
    (if y - f >= 0.5 { f + 1.0 } else { f }) / 1000.0
}

/// The tile a place is drawn in: "i,j".
pub fn tile_of(x: f64, z: f64) -> String {
    let k = |v: f64| {
        let f = (v / TILE).floor();
        // (as the page's string of a number: -0 is "0")
        if f == 0.0 { "0".to_string() } else { format!("{f}") }
    };
    format!("{},{}", k(x), k(z))
}

/// Whether a thing is drawn within its tile: batching on, a place, no motion, made (not being made), of plain stuff.
pub fn tiled(on: bool, placed: bool, moves: bool, made: bool, plain: bool) -> bool {
    on && placed && !moves && made && plain
}

/// How much of the grid's circle a world fills: what is drawn reaches 70% of its radius.
pub const FILL: f64 = 0.7;
/// The grid's radius where nothing is drawn: a square a kilometre a side under its dome.
pub const EMPTY: f64 = 500.0;
/// The grid's size as the world reaches (`reach`: how far what is drawn reaches from its middle, either way, or up):
/// the world 70% of its circle, exactly — nothing drawn, a kilometre's square; times its own scale (extend, shrink).
pub fn grid_radius(reach: f64, scale: f64) -> f64 {
    (if reach > 0.0 { reach / FILL } else { EMPTY }) * scale
}

/// How near the view (`c`) is to the grid's parts, its radius `r`: [the sphere's surface, the square (its edge, or the
/// plane under the view), how far each line's light reaches].
pub fn grid_nearest(c: [f64; 3], r: f64) -> [f64; 3] {
    let out = (c[0] * c[0] + c[1] * c[1] + c[2] * c[2]).sqrt();
    let sx = f64::max(0.0, c[0].abs() - r);
    let sz = f64::max(0.0, c[2].abs() - r);
    [(out - r).abs(), (sx * sx + c[1] * c[1] + sz * sz).sqrt(), r * 0.9]
}

// --- the shim's -----------------------------------------------------------------------------------------------------

#[wasm_bindgen(js_name = placeColumns)]
pub fn columns_js(min: &[f64], max: &[f64]) -> Vec<f64> {
    columns([min[0], min[1], min[2]], [max[0], max[1], max[2]])
}
#[wasm_bindgen(js_name = placeFootprint)]
pub fn footprint_js(cols: &[f64], lowest: &[f64], min: &[f64], max: &[f64]) -> Vec<f64> {
    footprint(cols, lowest, [min[0], min[1], min[2]], [max[0], max[1], max[2]])
}
#[wasm_bindgen(js_name = placeStand)]
pub fn stand_js(grounds: &[f64], min_y: f64, lift: f64) -> f64 {
    stand_y(grounds, min_y, lift)
}
#[wasm_bindgen(js_name = placeGaps)]
pub fn gaps_js(grounds: &[f64], min_y: f64, lift: f64, middle: f64) -> Vec<f64> {
    gaps(grounds, min_y, lift, middle).to_vec()
}
#[wasm_bindgen(js_name = placeThousandth)]
pub fn thousandth_js(x: f64) -> f64 {
    thousandth(x)
}
#[wasm_bindgen(js_name = placeTile)]
pub fn tile_js(x: f64, z: f64) -> String {
    tile_of(x, z)
}
#[wasm_bindgen(js_name = placeTiled)]
pub fn tiled_js(on: bool, placed: bool, moves: bool, made: bool, plain: bool) -> bool {
    tiled(on, placed, moves, made, plain)
}
#[wasm_bindgen(js_name = placeGridRadius)]
pub fn grid_radius_js(reach: f64, scale: f64) -> f64 {
    grid_radius(reach, scale)
}
#[wasm_bindgen(js_name = placeGridNearest)]
pub fn grid_nearest_js(x: f64, y: f64, z: f64, r: f64) -> Vec<f64> {
    grid_nearest([x, y, z], r).to_vec()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_footprint_and_its_stand() {
        let c = columns([0.0, 0.0, 0.0], [7.0, 10.0, 14.0]);
        assert_eq!(c.len(), 1 + 2 * 49);
        assert_eq!(c[0], 0.5);
        assert_eq!((c[1], c[2]), (0.5, 1.0));
        let mut lowest = vec![f64::NAN; 49];
        lowest[0] = 0.0;
        assert_eq!(footprint(&c, &lowest, [0.0, 0.0, 0.0], [7.0, 10.0, 14.0]), vec![0.5, 1.0]);
        assert_eq!(footprint(&c, &[f64::NAN; 49], [0.0, 0.0, 0.0], [7.0, 10.0, 14.0]), vec![3.5, 7.0]);
        assert_eq!(stand_y(&[2.0, 1.5, 3.0], -0.2, 0.1), 1.8);
        assert_eq!(gaps(&[1.0, 2.0], 2.0, 0.0, 1.5), [1.0, 0.5]);
    }

    #[test]
    fn tiles_and_the_grid() {
        assert_eq!(tile_of(-1.0, 399.0), "-1,0");
        assert_eq!(tile_of(-0.0, 800.0), "0,2");
        assert!(!tiled(true, true, false, false, true));
        assert_eq!(grid_radius(7.0, 1.0), 10.0);
        assert_eq!(grid_radius(0.0, 2.0), 1000.0);
        assert_eq!(grid_nearest([30.0, 4.0, 0.0], 25.0)[1], (25.0f64 + 16.0).sqrt());
        assert_eq!(thousandth(0.0125), 0.013);
    }
}
