//! The avatar's own reckonings: her face the sum of layers, set every frame — the mouth's shape set by hand, her
//! mood (cross-faded from the last), her speech (the mouth's shapes on a timed track, opening with the sound's
//! loudness), her life (blinks now and then, the eyes' glances, a little at random: a seeded draw) — a gesture played
//! once returning to her rest, her walk (turned toward where she goes, carried at the walk's own pace, then turned as
//! she is told), and her head's turn toward the view, within a neck's reach, eased in. Her figure, its bones, its
//! mixer and its morph targets are the page's (three.js): it sets them as these say. Shapes are found by the end of
//! their names (the face's common names: "aa", "PP", "EyeBlinkLeft"), so an avatar named as most are needs nothing.

use serde_json::Value;
use std::f64::consts::PI;
use wasm_bindgen::prelude::*;

/// The mouth's 15 shapes (visemes).
pub const VISEMES: [&str; 15] = ["sil", "PP", "FF", "TH", "DD", "kk", "CH", "SS", "nn", "RR", "aa", "E", "I", "O", "U"];
/// Each mood's shapes and weights.
pub const MOODS: [(&str, &[(&str, f64)]); 5] = [
    ("neutral", &[]),
    ("smile", &[("MouthSmileLeft", 0.9), ("MouthSmileRight", 0.9), ("CheekSquintLeft", 0.35), ("CheekSquintRight", 0.35), ("EyeSquintLeft", 0.15), ("EyeSquintRight", 0.15)]),
    ("thinking", &[("BrowDownLeft", 0.4), ("BrowOuterUpRight", 0.35), ("MouthFrownLeft", 0.25), ("EyeLookUpLeft", 0.3), ("EyeLookUpRight", 0.3)]),
    ("surprised", &[("BrowInnerUp", 0.8), ("BrowOuterUpLeft", 0.7), ("BrowOuterUpRight", 0.7), ("EyeWideLeft", 0.6), ("EyeWideRight", 0.6), ("JawOpen", 0.25)]),
    ("sad", &[("BrowInnerUp", 0.6), ("BrowDownLeft", 0.2), ("BrowDownRight", 0.2), ("MouthFrownLeft", 0.55), ("MouthFrownRight", 0.55)]),
];
const VOWELS: [&str; 5] = ["aa", "E", "I", "O", "U"];
const NECK: f64 = 40.0 * PI / 180.0;

/// A shape of a track: which, and from when until when (seconds from its start).
#[derive(Clone, Debug, PartialEq)]
pub struct Shape {
    pub shape: String,
    pub at: f64,
    pub until: f64,
}

/// A rough track of a text's mouth's shapes, timed: each letter's shape (two letters first), a vowel longer, a pause
/// at each space and stop.
pub fn track(text: &str) -> Vec<Shape> {
    let pair = |a: char, b: char| match (a, b) {
        ('t', 'h') => Some("TH"),
        ('c', 'h') | ('s', 'h') => Some("CH"),
        ('n', 'g') => Some("nn"),
        ('e', 'e') => Some("I"),
        ('o', 'o') | ('o', 'u') => Some("U"),
        ('p', 'h') => Some("FF"),
        ('q', 'u') => Some("kk"),
        _ => None,
    };
    let letter = |c: char| match c {
        'a' => Some("aa"),
        'e' => Some("E"),
        'i' | 'y' => Some("I"),
        'o' => Some("O"),
        'u' | 'w' => Some("U"),
        'b' | 'm' | 'p' => Some("PP"),
        'f' | 'v' => Some("FF"),
        't' | 'd' => Some("DD"),
        'k' | 'g' | 'c' | 'q' | 'x' => Some("kk"),
        's' | 'z' => Some("SS"),
        'n' | 'l' => Some("nn"),
        'r' => Some("RR"),
        'j' => Some("CH"),
        _ => None,
    };
    let pause = |c: char| match c {
        ' ' => Some(0.06),
        ',' | ';' | ':' => Some(0.25),
        '.' | '!' | '?' => Some(0.4),
        _ => None,
    };
    // (as the page's string: its UTF-16 units, lowered)
    let s: Vec<u16> = text.to_lowercase().encode_utf16().collect();
    let ch = |i: usize| s.get(i).and_then(|&u| char::from_u32(u as u32));
    let (mut out, mut t, mut i) = (vec![], 0.0, 0);
    while i < s.len() {
        let two = match (ch(i), ch(i + 1)) {
            (Some(a), Some(b)) => pair(a, b),
            _ => None,
        };
        let shape = two.or_else(|| ch(i).and_then(letter));
        if let Some(shape) = shape {
            let long = if VOWELS.contains(&shape) { 0.11 } else { 0.07 };
            out.push(Shape { shape: shape.into(), at: t, until: t + long });
            t += long;
        } else if let Some(p) = ch(i).and_then(pause) {
            out.push(Shape { shape: "sil".into(), at: t, until: t + p });
            t += p;
        }
        i += if two.is_some() { 2 } else { 1 };
    }
    out
}

/// A seeded draw (mulberry32): the same seed, the same draws.
pub struct Draw(u32);
impl Draw {
    pub fn next(&mut self) -> f64 {
        self.0 = self.0.wrapping_add(0x6d2b79f5);
        let mut t = self.0;
        t = (t ^ (t >> 15)).wrapping_mul(t | 1);
        t ^= t.wrapping_add((t ^ (t >> 7)).wrapping_mul(t | 61));
        ((t ^ (t >> 14)) as f64) / 4_294_967_296.0
    }
}

/// Weights by shape's name, in the order they were first set.
#[derive(Clone, Default, Debug)]
struct Weights(Vec<(String, f64)>);
impl Weights {
    fn get(&self, k: &str) -> Option<f64> {
        self.0.iter().find(|(n, _)| n == k).map(|(_, v)| *v)
    }
    fn set(&mut self, k: &str, v: f64) {
        match self.0.iter_mut().find(|(n, _)| n == k) {
            Some(e) => e.1 = v,
            None => self.0.push((k.to_string(), v)),
        }
    }
    fn add(&mut self, k: &str, v: f64) {
        let was = self.get(k).unwrap_or(0.0);
        self.set(k, was + v);
    }
}

struct Speech {
    track: Vec<Shape>,
    at: f64,
    clock: Option<js_sys::Function>,
    gain: Option<js_sys::Function>,
    last: Option<usize>,
}

/// Her face and her gestures' times, on her own clock.
#[wasm_bindgen]
pub struct Face {
    names: Vec<String>,
    found: Vec<(String, Option<usize>)>,
    draw: Draw,
    now: f64,
    mouth: Weights,
    mood: Weights,
    from: Weights,
    mood_at: f64,
    mood_fade: f64,
    mood_name: String,
    speech: Option<Speech>,
    next_blink: f64,
    blink_at: f64,
    next_glance: f64,
    eyes: [f64; 2],
    eyes_to: [f64; 2],
    blinks: u32,
    glances: u32,
    spoken: u32,
    life: bool,
    touched: Vec<usize>,
    lengths: Vec<(String, f64)>,
    walk_name: Option<String>,
    rest: Option<String>,
    back: Option<f64>,
}

impl Face {
    pub fn of(names: Vec<String>, seed: u32, lengths: Vec<(String, f64)>, walk_name: Option<String>) -> Face {
        let mut draw = Draw(seed);
        let next_blink = 1.0 + draw.next() * 3.0;
        Face {
            names,
            found: vec![],
            draw,
            now: 0.0,
            mouth: Weights::default(),
            mood: Weights::default(),
            from: Weights::default(),
            mood_at: 0.0,
            mood_fade: 0.4,
            mood_name: "neutral".into(),
            speech: None,
            next_blink,
            blink_at: -1.0,
            next_glance: 1.0,
            eyes: [0.0, 0.0],
            eyes_to: [0.0, 0.0],
            blinks: 0,
            glances: 0,
            spoken: 0,
            life: true,
            touched: vec![],
            lengths,
            walk_name,
            rest: None,
            back: None,
        }
    }

    /// A shape by its name, or by the end of it, any case ("aa" is "AA_VI_10_aa"): its index among her shapes.
    fn shape(&mut self, name: &str) -> Option<usize> {
        if let Some((_, i)) = self.found.iter().find(|(n, _)| n == name) {
            return *i;
        }
        let low = name.to_lowercase();
        let i = self.names.iter().position(|n| n == name).or_else(|| {
            self.names.iter().position(|n| {
                let l = n.to_lowercase();
                l.ends_with(&format!("_{low}")) || l == low
            })
        });
        self.found.push((name.to_string(), i));
        i
    }
    fn named(&self, i: usize) -> &str {
        &self.names[i]
    }

    pub fn set_mouth(&mut self, name: &str, weight: f64) -> Result<(), String> {
        let s = self.shape(name).ok_or_else(|| format!("no mouth's shape {name}"))?;
        let n = self.named(s).to_string();
        self.mouth.set(&n, weight);
        Ok(())
    }

    /// The mood's weights as they are now: the last mood fading into this one.
    fn blend(&self) -> Weights {
        let f = f64::min(1.0, (self.now - self.mood_at) / self.mood_fade);
        let mut out = Weights::default();
        for (k, v) in &self.from.0 {
            out.add(k, v * (1.0 - f));
        }
        for (k, v) in &self.mood.0 {
            out.add(k, v * f);
        }
        out
    }

    pub fn set_mood(&mut self, name: &str, fade: f64) -> Result<(), String> {
        let Some((_, shapes)) = MOODS.iter().find(|(n, _)| *n == name) else {
            return Err(format!("no mood {name} (it has: {})", MOODS.iter().map(|(n, _)| *n).collect::<Vec<_>>().join(", ")));
        };
        self.from = self.blend();
        self.mood_at = self.now;
        self.mood_fade = f64::max(fade, 1e-3);
        let mut m = Weights::default();
        for (k, v) in shapes.iter() {
            if let Some(s) = self.shape(k) {
                let n = self.named(s).to_string();
                m.set(&n, *v);
            }
        }
        self.mood = m;
        self.mood_name = name.into();
        Ok(())
    }

    /// A track played: on her own clock from now, or on a clock given (the sound's own); gain(t), how far the mouth
    /// opens at t. Says when it ends.
    pub fn play(&mut self, track: Vec<Shape>, clock: Option<js_sys::Function>, gain: Option<js_sys::Function>) -> f64 {
        let end = track.last().map(|e| e.until).unwrap_or(0.0);
        self.speech = Some(Speech { track, at: self.now, clock, gain, last: None });
        end
    }
    /// The track playing, grown or cut where it was given (what is said next added to its end).
    pub fn retrack(&mut self, track: Vec<Shape>) {
        if let Some(sp) = &mut self.speech {
            if track.len() < sp.track.len() {
                sp.last = None;
            }
            sp.track = track;
        }
    }

    fn speech_weights(&mut self) -> Weights {
        let mut out = Weights::default();
        let Some(sp) = &self.speech else { return out };
        let call = |f: &js_sys::Function, a: &[JsValue]| -> f64 {
            let r = match a.len() {
                0 => f.call0(&JsValue::NULL),
                _ => f.call1(&JsValue::NULL, &a[0]),
            };
            r.ok().and_then(|v| v.as_f64()).unwrap_or(f64::NAN)
        };
        let t = match &sp.clock {
            Some(c) => call(c, &[]),
            None => self.now - sp.at,
        };
        let open = match &sp.gain {
            Some(g) => call(g, &[JsValue::from_f64(t)]),
            None => 1.0,
        };
        self.speaking_at(t, open, &mut out);
        out
    }
    /// The speech's shapes at t, the mouth open by `open`.
    fn speaking_at(&mut self, t: f64, open: f64, out: &mut Weights) {
        let Some(sp) = &self.speech else { return };
        if sp.track.is_empty() || t > sp.track.last().unwrap().until + 0.1 {
            self.speech = None;
            return;
        }
        let track = sp.track.clone();
        let mut last = sp.last;
        for (i, e) in track.iter().enumerate() {
            if e.shape == "sil" || t < e.at - 0.05 || t > e.until + 0.05 {
                continue;
            }
            // (each shape rising before its time and falling after it: the next one already coming)
            let edge = f64::min(t - (e.at - 0.05), e.until + 0.05 - t) / 0.06;
            let s = self.shape(&e.shape);
            // (the lips' own shapes — a p, an f — are made whatever the loudness; the rest open with the sound)
            let loud = if e.shape == "PP" || e.shape == "FF" { f64::max(open, 0.7) } else { 0.12 + 0.88 * open };
            if let Some(s) = s {
                let n = self.named(s).to_string();
                let v = f64::min(1.0, edge) * (if VOWELS.contains(&e.shape.as_str()) { 0.9 } else { 0.7 }) * loud;
                let was = out.get(&n).unwrap_or(0.0);
                out.set(&n, f64::max(was, v));
            }
            if e.at <= t && t < e.until && last != Some(i) {
                last = Some(i);
                self.spoken += 1;
            }
        }
        if let Some(sp) = &mut self.speech {
            sp.last = last;
        }
    }

    fn living(&mut self, dt: f64) -> Weights {
        let mut out = Weights::default();
        if !self.life {
            return out;
        }
        // a blink: now and then, a sixth of a second, sometimes two
        if self.now >= self.next_blink {
            self.blink_at = self.now;
            self.blinks += 1;
            self.next_blink = self.now + if self.draw.next() < 0.2 { 0.3 } else { 2.0 + self.draw.next() * 4.0 };
        }
        let b = if self.blink_at >= 0.0 { (self.now - self.blink_at) / 0.16 } else { 1.0 };
        if b < 1.0 {
            for n in ["EyeBlinkLeft", "EyeBlinkRight"] {
                if let Some(s) = self.shape(n) {
                    let n = self.named(s).to_string();
                    out.set(&n, (PI * b).sin());
                }
            }
        }
        // a glance: the eyes somewhere near ahead, or back ahead, every second or few
        if self.now >= self.next_glance {
            self.eyes_to = if self.draw.next() < 0.5 {
                [0.0, 0.0]
            } else {
                let x = (self.draw.next() - 0.5) * 0.8;
                [x, (self.draw.next() - 0.5) * 0.5]
            };
            self.glances += 1;
            self.next_glance = self.now + 1.5 + self.draw.next() * 2.5;
        }
        let k = 1.0 - (-dt * 12.0).exp();
        self.eyes = [self.eyes[0] + (self.eyes_to[0] - self.eyes[0]) * k, self.eyes[1] + (self.eyes_to[1] - self.eyes[1]) * k];
        let [x, y] = self.eyes;
        // (x > 0: toward her left — the left eye out, the right eye in)
        for (n, v) in [("EyeLookOutLeft", x), ("EyeLookInRight", x), ("EyeLookInLeft", -x), ("EyeLookOutRight", -x), ("EyeLookUpLeft", y), ("EyeLookUpRight", y), ("EyeLookDownLeft", -y), ("EyeLookDownRight", -y)] {
            if let Some(s) = self.shape(n)
                && v > 0.0
            {
                let n = self.named(s).to_string();
                out.add(&n, v);
            }
        }
        out
    }

    /// A gesture begun: a gesture played once returns to her rest (the gesture she stood in before) near its end.
    pub fn gestured(&mut self, name: &str, fade: f64, once: bool) {
        let rest = self.rest.clone();
        if once && rest.is_some() && rest.as_deref() != Some(name) {
            let long = self.lengths.iter().find(|(n, _)| n == name).map(|(_, l)| *l).unwrap_or(f64::NAN);
            self.back = Some(self.now + f64::max(0.5, long - fade));
        } else if self.walk_name.as_deref() != Some(name) {
            self.back = None;
            self.rest = Some(name.into());
        }
    }

    /// Her clock moved on: the gesture to return to, when its time has come.
    pub fn step(&mut self, dt: f64) -> Option<String> {
        self.now += dt;
        if let Some(b) = self.back
            && self.now >= b
        {
            self.back = None;
            return self.rest.clone();
        }
        None
    }

    /// Her face's layers summed — the mouth's, the mood's, the speech's, her life's — each shape ever set at most 1:
    /// (shape's index, weight) for each, in the order they were first set.
    pub fn weights(&mut self, dt: f64) -> Vec<(usize, f64)> {
        let layers = [self.mouth.clone(), self.blend(), self.speech_weights(), self.living(dt)];
        let mut sum = Weights::default();
        for layer in &layers {
            for (k, v) in &layer.0 {
                sum.add(k, *v);
            }
        }
        for (k, _) in &sum.0 {
            let i = self.names.iter().position(|n| n == k).unwrap();
            if !self.touched.contains(&i) {
                self.touched.push(i);
            }
        }
        self.touched.iter().map(|&i| (i, f64::min(1.0, sum.get(&self.names[i]).unwrap_or(0.0)))).collect()
    }
}

/// The shortest turn from one heading to another (radians), at most `most`.
pub fn yaw_to(from: f64, to: f64, most: f64) -> f64 {
    let d = to - from;
    let d = d.sin().atan2(d.cos());
    from + f64::max(-most, f64::min(most, d))
}

/// A step of her walk to [tx, tz], then her turn to `turn` (radians): [her heading, x, z, what she does] — 0 turning
/// toward where she goes, 1 stepping there (at her walk's pace), 2 there and turning, 3 there and turned.
pub fn walk_step(at: [f64; 3], to: [f64; 2], turn: f64, dt: f64, pace: f64) -> [f64; 4] {
    let [mut x, mut z, mut rot] = at;
    let (dx, dz) = (to[0] - x, to[1] - z);
    let far = dx.hypot(dz);
    let off = |a: f64, b: f64| (a - b).sin().atan2((a - b).cos()).abs();
    if far > 0.05 {
        let heading = dx.atan2(dz);
        rot = yaw_to(rot, heading, dt * 5.0);
        // (she sets off once she faces, near enough, where she goes)
        if off(heading, rot) < 0.8 {
            let step = f64::min(far, pace * dt);
            x += (dx / far) * step;
            z += (dz / far) * step;
            return [rot, x, z, 1.0];
        }
        return [rot, x, z, 0.0];
    }
    rot = yaw_to(rot, turn, dt * 4.0);
    [rot, x, z, if off(turn, rot) < 0.01 { 3.0 } else { 2.0 }]
}

type Quat = [f64; 4];
const IDENTITY: Quat = [0.0, 0.0, 0.0, 1.0];
fn normalize(q: Quat) -> Quat {
    let l = (q[0] * q[0] + q[1] * q[1] + q[2] * q[2] + q[3] * q[3]).sqrt();
    if l == 0.0 {
        return IDENTITY;
    }
    let l = 1.0 / l;
    [q[0] * l, q[1] * l, q[2] * l, q[3] * l]
}
/// The turn from one unit direction to another (as three.js' setFromUnitVectors).
fn from_unit_vectors(a: [f64; 3], b: [f64; 3]) -> Quat {
    let mut r = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + 1.0;
    if r < f64::EPSILON {
        r = 0.0;
        if a[0].abs() > a[2].abs() { normalize([-a[1], a[0], 0.0, r]) } else { normalize([0.0, -a[2], a[1], r]) }
    } else {
        normalize([a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0], r])
    }
}
/// The turn a part of the way from `a` to `b` (as three.js' slerp).
fn slerp(a: Quat, b: Quat, t: f64) -> Quat {
    if t == 0.0 {
        return a;
    }
    if t == 1.0 {
        return b;
    }
    let [x, y, z, w] = a;
    let mut cos = w * b[3] + x * b[0] + y * b[1] + z * b[2];
    let mut q = b;
    if cos < 0.0 {
        q = [-b[0], -b[1], -b[2], -b[3]];
        cos = -cos;
    }
    if cos >= 1.0 {
        return a;
    }
    let sqr = 1.0 - cos * cos;
    if sqr <= f64::EPSILON {
        let s = 1.0 - t;
        return normalize([s * x + t * q[0], s * y + t * q[1], s * z + t * q[2], s * w + t * q[3]]);
    }
    let sin = sqr.sqrt();
    let half = sin.atan2(cos);
    let (ra, rb) = (((1.0 - t) * half).sin() / sin, (t * half).sin() / sin);
    [x * ra + q[0] * rb, y * ra + q[1] * rb, z * ra + q[2] * rb, w * ra + q[3] * rb]
}
/// Her head's turn toward the view, eased in: from `turned` (the turn laid over her gesture's pose last frame), where
/// her head faces (`ahead`) and the way to the view (`to_view`), both unit — within her neck's reach; beyond it behind
/// her, ahead; none at all when she is not to look (`on`).
pub fn gaze_turn(turned: Quat, ahead: [f64; 3], to_view: [f64; 3], on: bool, dt: f64) -> Quat {
    let mut want = IDENTITY;
    if on {
        want = from_unit_vectors(ahead, to_view);
        let angle = 2.0 * f64::min(1.0, want[3].abs()).acos();
        if angle > NECK {
            want = slerp(want, IDENTITY, 1.0 - NECK / angle);
        }
        if angle > PI * 0.75 {
            want = IDENTITY;
        }
    }
    slerp(turned, want, 1.0 - (-dt * 4.0).exp())
}

// --- the shim's -----------------------------------------------------------------------------------------------------

fn shapes_of(v: &Value) -> Vec<Shape> {
    v.as_array()
        .into_iter()
        .flatten()
        .map(|e| Shape { shape: e["shape"].as_str().unwrap_or("").into(), at: e["at"].as_f64().unwrap_or(f64::NAN), until: e["until"].as_f64().unwrap_or(f64::NAN) })
        .collect()
}
fn shapes_json(t: &[Shape]) -> String {
    Value::Array(t.iter().map(|e| serde_json::json!({ "shape": e.shape, "at": e.at, "until": e.until })).collect()).to_string()
}

#[wasm_bindgen]
impl Face {
    /// Her face over her shapes' names (JSON), drawn from `seed`; her gestures' lengths (JSON { name: seconds }) and
    /// her walk's name.
    #[wasm_bindgen(constructor)]
    pub fn new(names: &str, seed: u32, lengths: &str, walk_name: Option<String>) -> Face {
        let names: Vec<String> = serde_json::from_str(names).unwrap_or_default();
        let lengths: Vec<(String, f64)> = serde_json::from_str::<serde_json::Map<String, Value>>(lengths)
            .map(|m| m.into_iter().map(|(k, v)| (k, v.as_f64().unwrap_or(f64::NAN))).collect())
            .unwrap_or_default();
        Face::of(names, seed, lengths, walk_name)
    }
    pub fn mouth(&mut self, name: &str, weight: f64) -> Result<(), JsError> {
        self.set_mouth(name, weight).map_err(|e| JsError::new(&e))
    }
    #[wasm_bindgen(js_name = setMood)]
    pub fn set_mood_js(&mut self, name: &str, fade: f64) -> Result<(), JsError> {
        self.set_mood(name, fade).map_err(|e| JsError::new(&e))
    }
    /// A track (JSON [{ shape, at, until }]) played; its end said.
    pub fn speak(&mut self, track: &str, clock: Option<js_sys::Function>, gain: Option<js_sys::Function>) -> f64 {
        self.play(shapes_of(&serde_json::from_str(track).unwrap_or(Value::Null)), clock, gain)
    }
    #[wasm_bindgen(js_name = retrack)]
    pub fn retrack_js(&mut self, track: &str) {
        self.retrack(shapes_of(&serde_json::from_str(track).unwrap_or(Value::Null)));
    }
    #[wasm_bindgen(js_name = gesture)]
    pub fn gestured_js(&mut self, name: &str, fade: f64, once: bool) {
        self.gestured(name, fade, once);
    }
    /// Her clock moved on by dt: the gesture to return to, when it is time.
    #[wasm_bindgen(js_name = step)]
    pub fn step_js(&mut self, dt: f64) -> Option<String> {
        self.step(dt)
    }
    /// Her face's weights now: [index, weight, …] (each shape's index among her names).
    #[wasm_bindgen(js_name = weights)]
    pub fn weights_js(&mut self, dt: f64) -> Vec<f64> {
        self.weights(dt).into_iter().flat_map(|(i, w)| [i as f64, w]).collect()
    }
    #[wasm_bindgen(getter)]
    pub fn speaking(&self) -> bool {
        self.speech.is_some()
    }
    #[wasm_bindgen(getter)]
    pub fn spoken(&self) -> u32 {
        self.spoken
    }
    #[wasm_bindgen(getter)]
    pub fn blinks(&self) -> u32 {
        self.blinks
    }
    #[wasm_bindgen(getter)]
    pub fn glances(&self) -> u32 {
        self.glances
    }
    #[wasm_bindgen(getter = mood)]
    pub fn mood_now(&self) -> String {
        self.mood_name.clone()
    }
    #[wasm_bindgen(getter)]
    pub fn life(&self) -> bool {
        self.life
    }
    #[wasm_bindgen(setter)]
    pub fn set_life(&mut self, on: bool) {
        self.life = on;
    }
    #[wasm_bindgen(getter)]
    pub fn rest(&self) -> Option<String> {
        self.rest.clone()
    }
}

/// The mouth's 15 shapes.
#[wasm_bindgen(js_name = avatarVisemes)]
pub fn visemes_js() -> Vec<String> {
    VISEMES.iter().map(|s| s.to_string()).collect()
}
/// The moods' names.
#[wasm_bindgen(js_name = avatarMoods)]
pub fn moods_js() -> Vec<String> {
    MOODS.iter().map(|(n, _)| n.to_string()).collect()
}
/// A rough track of a text: JSON [{ shape, at, until }].
#[wasm_bindgen(js_name = avatarTrack)]
pub fn track_js(text: &str) -> String {
    shapes_json(&track(text))
}
/// A step of her walk: [heading, x, z, what she does].
#[allow(clippy::too_many_arguments)]
#[wasm_bindgen(js_name = avatarWalk)]
pub fn walk_js(x: f64, z: f64, rot: f64, tx: f64, tz: f64, turn: f64, dt: f64, pace: f64) -> Vec<f64> {
    walk_step([x, z, rot], [tx, tz], turn, dt, pace).to_vec()
}
/// Her head's eased turn toward the view: [x, y, z, w].
#[wasm_bindgen(js_name = avatarGaze)]
pub fn gaze_js(turned: &[f64], ahead: &[f64], to_view: &[f64], on: bool, dt: f64) -> Vec<f64> {
    gaze_turn([turned[0], turned[1], turned[2], turned[3]], [ahead[0], ahead[1], ahead[2]], [to_view[0], to_view[1], to_view[2]], on, dt).to_vec()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_rough_track_of_a_text() {
        let t = track("Hi, the cat.");
        let shapes: Vec<&str> = t.iter().map(|e| e.shape.as_str()).collect();
        assert_eq!(shapes, ["I", "sil", "sil", "TH", "E", "sil", "kk", "aa", "DD", "sil"]);
        assert!((t.last().unwrap().until - (0.11 + 0.25 + 0.06 + 0.07 + 0.11 + 0.06 + 0.07 + 0.11 + 0.07 + 0.4)).abs() < 1e-12);
    }

    #[test]
    fn her_face_blinks_and_her_moods_fade() {
        let names: Vec<String> = ["EyeBlinkLeft", "EyeBlinkRight", "MouthSmileLeft", "MouthSmileRight", "AA_VI_10_aa"].iter().map(|s| s.to_string()).collect();
        let mut f = Face::of(names, 1, vec![], None);
        f.set_mood("smile", 0.4).unwrap();
        let mut seen = 0.0f64;
        for _ in 0..600 {
            f.step(1.0 / 60.0);
            for (i, w) in f.weights(1.0 / 60.0) {
                if i == 0 {
                    seen = seen.max(w);
                }
            }
        }
        assert!(f.blinks > 0 && seen > 0.5);
        assert!(f.set_mood("grim", 0.4).unwrap_err().contains("it has: neutral, smile"));
        assert_eq!(f.shape("aa"), Some(4));
    }

    #[test]
    fn she_walks_there_and_turns() {
        let (mut at, mut code) = ([0.0, 0.0, 0.0], 0.0);
        for _ in 0..2000 {
            let r = walk_step(at, [3.0, 4.0], 1.0, 1.0 / 60.0, 1.2);
            at = [r[1], r[2], r[0]];
            code = r[3];
            if code == 3.0 {
                break;
            }
        }
        assert_eq!(code, 3.0);
        assert!(((at[0] - 3.0).powi(2) + (at[1] - 4.0).powi(2)).sqrt() <= 0.05 && (at[2] - 1.0).abs() < 0.01);
    }

    #[test]
    fn her_head_turns_within_reach() {
        let mut q = IDENTITY;
        for _ in 0..600 {
            q = gaze_turn(q, [0.0, 0.0, 1.0], [1.0, 0.0, 0.0], true, 1.0 / 60.0);
        }
        let angle = 2.0 * q[3].abs().min(1.0).acos();
        assert!((angle - NECK).abs() < 1e-6);
        let behind = gaze_turn(IDENTITY, [0.0, 0.0, 1.0], [0.0, 0.0, -1.0], true, 10.0);
        assert!((behind[3] - 1.0).abs() < 1e-9);
    }
}
