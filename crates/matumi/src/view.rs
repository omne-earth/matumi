//! The view's reckonings: its turn and tilt and how far it looks, from where it is and what it looks at; it turned where
//! it stands, or carried round a point of its own; how near and far it can see; how far a zoom's step goes; a walk's
//! pace; a flight's easing; and where it is brought to see a world whole, what is new, or a place. The page holds the
//! camera and moves it as these say.

use wasm_bindgen::prelude::*;

type V3 = [f64; 3];

fn sub(a: V3, b: V3) -> V3 {
    [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
}
fn add(a: V3, b: V3) -> V3 {
    [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
}
fn mul(a: V3, k: f64) -> V3 {
    [a[0] * k, a[1] * k, a[2] * k]
}
fn len(a: V3) -> f64 {
    (a[0] * a[0] + a[1] * a[1] + a[2] * a[2]).sqrt()
}
fn unit(a: V3) -> V3 {
    let l = len(a);
    if l == 0.0 { a } else { mul(a, 1.0 / l) }
}
const TILT: f64 = 1.45;

/// Where the view looks, by its turn (yaw) and its tilt (pitch).
pub fn ahead(yaw: f64, pitch: f64) -> V3 {
    [-yaw.sin() * pitch.cos(), pitch.sin(), -yaw.cos() * pitch.cos()]
}
/// The view's turn, tilt and how far it looks, from where it is and what it looks at.
pub fn angles(cam: V3, target: V3) -> [f64; 3] {
    let d = sub(target, cam);
    let focus = len(d).max(1e-4);
    [(-d[0]).atan2(-d[2]), (d[1] / focus).clamp(-1.0, 1.0).asin(), focus]
}
/// The view turned where it stands (its tilt held short of straight up or down): its turn, its tilt, what it now
/// looks at.
pub fn turn(cam: V3, yaw: f64, pitch: f64, focus: f64, dyaw: f64, dpitch: f64) -> [f64; 5] {
    let (y, p) = (yaw + dyaw, (pitch + dpitch).clamp(-TILT, TILT));
    let t = add(mul(ahead(y, p), focus), cam);
    [y, p, t[0], t[1], t[2]]
}
/// The view carried round a point of its own at its distance from it, still looking along its line (what it looks at
/// carried with it, as far as it looked): its turn, its tilt, where it is, what it looks at.
pub fn about(pivot: V3, cam: V3, yaw: f64, pitch: f64, focus: f64, dyaw: f64, dpitch: f64) -> [f64; 8] {
    let r = len(sub(pivot, cam)).max(1e-4);
    let (y, p) = (yaw + dyaw, (pitch + dpitch).clamp(-TILT, TILT));
    let a = ahead(y, p);
    let c = sub(pivot, mul(a, r));
    let t = add(mul(a, focus), c);
    [y, p, c[0], c[1], c[2], t[0], t[1], t[2]]
}
/// How near or far the view may look: from a millimetre to a hundred kilometres (beyond, a GPU's numbers no longer
/// hold the world still).
pub fn reachable(d: f64) -> f64 {
    d.clamp(1e-3, 1e5)
}
/// What the view can see, near and far: a hundredth of how far it looks, and far enough for the grid from wherever
/// it is, never short of the first far.
pub fn depth(focus: f64, from_middle: f64, grid: f64, first_far: f64) -> [f64; 2] {
    [(focus / 100.0).max(1e-4), first_far.max(focus * 50.0).max(from_middle + grid * 1.5)]
}
/// A flight's ease at a part of its time (0 to 1): slow, quick, slow.
pub fn ease(f: f64) -> f64 {
    let f = f.clamp(0.0, 1.0);
    f * f * (3.0 - 2.0 * f)
}
/// A zoom's step: how far toward (or away from) what it looks at — nearly half of the way, never past its reach.
pub fn zoom_step(focus: f64, nearer: bool) -> f64 {
    focus - reachable(if nearer { focus * 0.55 } else { focus / 0.55 })
}
/// A walk's pace for this frame: as large as what the view looks at — a walk's near a pebble, a world's across — at
/// 0.7 of what it was; quicker held down; `over` how high it is above what is under it.
pub fn pace(over: f64, focus: f64, fast: bool, dt: f64) -> f64 {
    f64::max(0.05, f64::max(over.max(1.0).min(focus) * 1.44, focus * 0.9)) * 0.7 * if fast { 2.6 } else { 1.0 } * dt.min(0.1)
}
/// Where the view is brought to take in the grid's whole sphere: from above and to the side, as far as its narrower
/// angle needs.
pub fn frame_grid(radius: f64, fov: f64, aspect: f64) -> V3 {
    let half = (fov.to_radians() / 2.0).min(((fov.to_radians() / 2.0).tan() * aspect).atan());
    mul(unit([0.4, 0.82, 0.82]), (radius / half.sin()) * 1.08)
}
/// The middle of what stands in a world: the middle of its places' footprint ([x, z] each) — its middle where none.
pub fn middle_of(places: &[f64]) -> [f64; 2] {
    if places.len() < 2 {
        return [0.0, 0.0];
    }
    let (mut x0, mut x1, mut z0, mut z1) = (f64::INFINITY, f64::NEG_INFINITY, f64::INFINITY, f64::NEG_INFINITY);
    for p in places.chunks(2) {
        x0 = x0.min(p[0]);
        x1 = x1.max(p[0]);
        z0 = z0.min(p[1]);
        z1 = z1.max(p[1]);
    }
    [(x0 + x1) / 2.0, (z0 + z1) / 2.0]
}
/// Where the view is brought to see a world whole: at the edge of the grid's sphere (just within it), raised `rise`
/// degrees above the ground, from the side.
pub fn at_edge(radius: f64, rise: f64) -> V3 {
    let up = rise.to_radians();
    let side = unit([0.45, 0.0, 0.89]);
    mul(add(mul(side, up.cos()), [0.0, up.sin(), 0.0]), 0.99 * radius)
}
/// Where the view is brought to see what is new — a box's middle and half its diagonal — from the side it looked
/// from, tipped to look down a little, as far as its narrower angle needs.
pub fn frame_on(centre: V3, r: f64, fov: f64, aspect: f64, looking: V3) -> V3 {
    let v = fov.to_radians();
    let h = 2.0 * ((v / 2.0).tan() * aspect).atan();
    let away = reachable((r.max(0.05) / (v.min(h) / 2.0).sin()) * 1.08);
    let mut d = looking;
    if d[1] > -0.3 {
        d[1] = -0.3;
    }
    sub(centre, mul(unit(d), away))
}
/// Where the view is brought to see a place: from the side it looks from (the level way from it to the place),
/// raised `rise` degrees, `away` metres from it.
pub fn toward(target: V3, cam: V3, away: f64, rise: f64) -> V3 {
    let flat = [target[0] - cam[0], 0.0, target[2] - cam[2]];
    let dir = if flat[0] * flat[0] + flat[2] * flat[2] > 1e-12 { unit(flat) } else { [0.0, 0.0, -1.0] };
    let up = rise.to_radians();
    add(sub(target, mul(dir, up.cos() * away)), [0.0, up.sin() * away, 0.0])
}

// --- the shim's -----------------------------------------------------------------------------------------------------

fn v3(a: &[f64]) -> V3 {
    [a.first().copied().unwrap_or(0.0), a.get(1).copied().unwrap_or(0.0), a.get(2).copied().unwrap_or(0.0)]
}
#[wasm_bindgen(js_name = viewAhead)]
pub fn view_ahead(yaw: f64, pitch: f64) -> Vec<f64> {
    ahead(yaw, pitch).to_vec()
}
#[wasm_bindgen(js_name = viewAngles)]
pub fn view_angles(cam: &[f64], target: &[f64]) -> Vec<f64> {
    angles(v3(cam), v3(target)).to_vec()
}
#[wasm_bindgen(js_name = viewTurn)]
pub fn view_turn(cam: &[f64], yaw: f64, pitch: f64, focus: f64, dyaw: f64, dpitch: f64) -> Vec<f64> {
    turn(v3(cam), yaw, pitch, focus, dyaw, dpitch).to_vec()
}
#[allow(clippy::too_many_arguments)]
#[wasm_bindgen(js_name = viewAbout)]
pub fn view_about(pivot: &[f64], cam: &[f64], yaw: f64, pitch: f64, focus: f64, dyaw: f64, dpitch: f64) -> Vec<f64> {
    about(v3(pivot), v3(cam), yaw, pitch, focus, dyaw, dpitch).to_vec()
}
#[wasm_bindgen(js_name = viewReach)]
pub fn view_reach(d: f64) -> f64 {
    reachable(d)
}
#[wasm_bindgen(js_name = viewDepth)]
pub fn view_depth(focus: f64, from_middle: f64, grid: f64, first_far: f64) -> Vec<f64> {
    depth(focus, from_middle, grid, first_far).to_vec()
}
#[wasm_bindgen(js_name = viewEase)]
pub fn view_ease(f: f64) -> f64 {
    ease(f)
}
#[wasm_bindgen(js_name = viewZoomStep)]
pub fn view_zoom_step(focus: f64, nearer: bool) -> f64 {
    zoom_step(focus, nearer)
}
#[wasm_bindgen(js_name = viewPace)]
pub fn view_pace(over: f64, focus: f64, fast: bool, dt: f64) -> f64 {
    pace(over, focus, fast, dt)
}
#[wasm_bindgen(js_name = viewFrameGrid)]
pub fn view_frame_grid(radius: f64, fov: f64, aspect: f64) -> Vec<f64> {
    frame_grid(radius, fov, aspect).to_vec()
}
#[wasm_bindgen(js_name = viewMiddleOf)]
pub fn view_middle_of(places: &[f64]) -> Vec<f64> {
    middle_of(places).to_vec()
}
#[wasm_bindgen(js_name = viewAtEdge)]
pub fn view_at_edge(radius: f64, rise: f64) -> Vec<f64> {
    at_edge(radius, rise).to_vec()
}
#[wasm_bindgen(js_name = viewFrameOn)]
pub fn view_frame_on(centre: &[f64], r: f64, fov: f64, aspect: f64, looking: &[f64]) -> Vec<f64> {
    frame_on(v3(centre), r, fov, aspect, v3(looking)).to_vec()
}
#[wasm_bindgen(js_name = viewToward)]
pub fn view_toward(target: &[f64], cam: &[f64], away: f64, rise: f64) -> Vec<f64> {
    toward(v3(target), v3(cam), away, rise).to_vec()
}

#[cfg(test)]
mod tests {
    use super::*;
    fn near(a: f64, b: f64) -> bool {
        (a - b).abs() < 1e-9
    }

    #[test]
    fn angles_and_ahead_agree() {
        let [y, p, f] = angles([0.0, 0.0, 10.0], [0.0, 0.0, 0.0]);
        assert!(near(f, 10.0) && near(p, 0.0));
        let a = ahead(y, p);
        assert!(near(a[2], -1.0));
    }

    #[test]
    fn about_keeps_its_distance_and_looks_at_its_pivot() {
        let pivot = [1.0, 0.0, -2.0];
        let cam = [1.0, 3.0, 8.0];
        let [y, p, f] = angles(cam, pivot);
        let r = about(pivot, cam, y, p, f, 0.4, -0.1);
        let c = [r[2], r[3], r[4]];
        assert!(near(len(sub(pivot, c)), len(sub(pivot, cam))));
        let t = [r[5], r[6], r[7]];
        // (what it looks at lies on the line to its pivot)
        let a = unit(sub(t, c));
        let b = unit(sub(pivot, c));
        assert!(near(a[0], b[0]) && near(a[1], b[1]) && near(a[2], b[2]));
    }

    #[test]
    fn a_turn_holds_its_tilt_short_of_straight_up() {
        let r = turn([0.0; 3], 0.0, 1.4, 5.0, 0.0, 1.0);
        assert!(near(r[1], TILT));
    }

    #[test]
    fn the_reach_the_depth_and_the_ease() {
        assert_eq!(reachable(1e9), 1e5);
        assert_eq!(reachable(0.0), 1e-3);
        assert_eq!(depth(100.0, 10.0, 25.0, 500.0), [1.0, 5000.0]);
        assert_eq!(ease(0.5), 0.5);
        assert!(near(zoom_step(10.0, true), 4.5));
    }

    #[test]
    fn a_world_is_seen_from_its_spheres_edge() {
        let e = at_edge(100.0, 35.0);
        assert!(near(len(e), 99.0));
        assert!(e[1] > 0.0);
        assert_eq!(middle_of(&[0.0, 0.0, 10.0, -4.0]), [5.0, -2.0]);
    }
}
