//! The page's stage: what lights the world (its sky's sun, or the plain light of a world with none), what a change
//! to the world asks of the page that draws it (which aspects laid again, which things stood again or made again, in
//! what order, the grid sized beforehand, what is new to bring into view), the turn's phase (idle, hearing, thinking,
//! speaking) and the face it asks for, her words cut into sentences as they come, and the memory each part holds as
//! the status sheet says it. The page holds the scene, its lights and its things, and does as these say.

use serde_json::{Value, json};
use wasm_bindgen::prelude::*;

use crate::page::in_order;

/// The aspects in the order they are laid (each may lean on those before it); the sky apart.
const ORDER: [&str; 6] = ["land", "water", "cliffs", "roads", "snow", "growth"];
/// What a thing may change and only be stood again (not made again).
const STANDS: [&str; 8] = ["at", "turn", "on", "lift", "tilt", "scale", "motion", "state"];
/// What is brought into view when it is laid, or laid again.
const FRESH: [&str; 6] = ["land", "water", "cliffs", "roads", "snow", "growth"];

/// Math.round's: halves up (toward +∞), as the page rounded.
fn js_round(x: f64) -> f64 {
    let f = x.floor();
    if x - f >= 0.5 { f + 1.0 } else { f }
}

/// The world's light: from its sky aspect's sun (`sun`, as the sky's maker says it) where it has one, else from its
/// sky's plain settings (`sky`: { sun_elevation, color }). Colours: [r, g, b] (linear, each held to 0..1) or as the
/// page names one (a number or "#rrggbb").
pub fn light_of(sun: Option<&Value>, sky: &Value) -> Value {
    let f = |v: &Value| v.as_f64().unwrap_or(0.0);
    let rgb = |v: &Value, k: f64| -> Value {
        let a: Vec<f64> = v.as_array().map(|a| a.iter().map(|x| (f(x) * k).clamp(0.0, 1.0)).collect()).unwrap_or_default();
        json!(a)
    };
    match sun {
        Some(d) => {
            let to = &d["light_direction_target"];
            json!({
                "sun": rgb(&d["color_srgb"], 1.0),
                "strength": 2.0 * f(&d["sun_strength"]),
                "from": [-f(&to[0]), -f(&to[1]), -f(&to[2])],
                "zenith": rgb(&d["sky_zenith_srgb"], 1.0),
                "ground": rgb(&d["ambient_srgb"], 0.6),
                "ambient": 2.0 * f(&d["ambient_strength"]),
                "background": rgb(&d["sky_horizon_srgb"], 1.0),
                "elevation": js_round(f(&d["elevation_deg"])),
            })
        }
        None => {
            let up = f(&sky["sun_elevation"]).to_radians();
            json!({
                "sun": 0xffffff,
                "strength": 2.2,
                "from": [up.cos() * 0.8, up.sin(), up.cos() * 0.6],
                "zenith": 0xdfefff,
                "ground": 0x3a4a2a,
                "ambient": 0.9,
                "background": sky["color"],
            })
        }
    }
}

/// What a change to the world asks of the page: `changes` (the plan), `after` (the world made), how many things are
/// drawn now, from how many they are drawn as tiles, and the grid's scale. Says: the aspects to lay again in order
/// (each { kind, lay }: taken, then laid where the world still has it), whether every thing is stood again (the land
/// laid again), whether the ground or the sky changed, whether many are drawn (counting: the loader shown, what goes
/// taken first, the grid sized first — `grid`, its radius — the view drawn out), whether to draw them as tiles, the
/// things in the order they are drawn (each { name, stand }: stood again only, where it is drawn; else made again),
/// the things that may be stood again after (every one on another; all, the land laid again), the gesture the world's
/// avatar plays, and what is new to be brought into view (things added, aspects laid).
pub fn redraw_of(changes: &Value, after: &Value, drawn: usize, batch_from: usize, scale: f64) -> Value {
    let changes = changes.as_array().cloned().unwrap_or_default();
    let named = |kind: &'static str| changes.iter().filter(move |c| c["kind"] == kind);
    let things = after["things"].as_array().cloned().unwrap_or_default();
    let has_aspect = |kind: &str| after["aspects"].as_array().is_some_and(|a| a.iter().any(|x| x["aspect"] == kind));
    let name_of = |v: &Value| v["name"].as_str().unwrap_or("").to_string();
    let on_of = |v: &Value| v["on"].as_str().unwrap_or("").to_string();

    let mut aspects = Vec::new();
    let (mut restand, mut leaned) = (false, false);
    for kind in ORDER {
        if named(kind).next().is_none() && !(leaned && has_aspect(kind)) {
            continue;
        }
        aspects.push(json!({ "kind": kind, "lay": has_aspect(kind) }));
        leaned = true;
        if kind == "land" {
            restand = true;
        }
    }

    let many: Vec<&Value> = named("thing").collect();
    let counting = many.len() >= 40;
    let gone: Vec<String> = if counting { many.iter().filter(|c| c["op"] == "-").map(|c| name_of(c)).collect() } else { vec![] };
    let grid = if counting {
        let mut far: f64 = 0.0;
        for t in &things {
            if let Some(at) = t["at"].as_array() {
                far = far.max(at.first().and_then(Value::as_f64).unwrap_or(0.0).abs()).max(at.get(1).and_then(Value::as_f64).unwrap_or(0.0).abs());
            }
        }
        // (the same rule as the grid fitted after: the world 70% of its circle — its farthest place, a building's width past it)
        json!(crate::place::grid_radius(far + 30.0, scale))
    } else {
        Value::Null
    };

    // (the things changed, each in its place's order — its support first — as the world now has it)
    // (each thing and each change by its name, the first of a name as a search finds it: a city's thousands looked up
    // at once, not searched for one by one)
    let mut by_name: std::collections::HashMap<String, &Value> = std::collections::HashMap::with_capacity(things.len());
    for x in &things {
        by_name.entry(name_of(x)).or_insert(x);
    }
    let mut change_of: std::collections::HashMap<String, &Value> = std::collections::HashMap::with_capacity(many.len());
    for c in &many {
        change_of.entry(name_of(c)).or_insert(*c);
    }
    let find = |n: &str| by_name.get(n).copied();
    let each: Vec<Value> = many.iter().map(|c| find(&name_of(c)).cloned().unwrap_or_else(|| json!({ "name": c["name"] }))).collect();
    let order = in_order(&each.iter().map(name_of).collect::<Vec<_>>(), &each.iter().map(on_of).collect::<Vec<_>>());
    let steps: Vec<Value> = order
        .into_iter()
        .map(|i| {
            let n = name_of(&each[i]);
            let was = change_of.get(n.as_str()).copied();
            let stand = was.is_some_and(|w| {
                w["op"] == "~"
                    && find(&n).is_some()
                    && w["changed"].as_array().is_some_and(|f| f.iter().all(|x| x.as_str().is_some_and(|x| STANDS.contains(&x))))
            });
            let gone = was.is_none_or(|w| w["op"] == "-") || find(&n).is_none();
            json!({ "name": n, "stand": stand, "gone": gone })
        })
        .collect();
    let all = in_order(&things.iter().map(name_of).collect::<Vec<_>>(), &things.iter().map(on_of).collect::<Vec<_>>());
    let stands: Vec<String> = all.into_iter().filter(|&i| restand || !on_of(&things[i]).is_empty()).map(|i| name_of(&things[i])).collect();

    let av = &after["avatar"];
    let gesture = match av["gesture"].as_str() {
        Some(g) if !g.is_empty() && named("avatar").any(|c| c["op"] == "+" || c["changed"].as_array().is_some_and(|f| f.iter().any(|x| x == "gesture"))) => json!(g),
        _ => Value::Null,
    };
    let fresh_things: Vec<String> = changes.iter().filter(|c| c["kind"] == "thing" && c["op"] == "+").map(name_of).collect();
    let fresh_aspects: Vec<&str> =
        changes.iter().filter(|c| c["op"] != "-").filter_map(|c| c["kind"].as_str()).filter(|k| FRESH.contains(k)).collect();

    json!({
        "aspects": aspects,
        "restand": restand,
        "ground": named("ground").next().is_some(),
        "sky": named("sky").next().is_some(),
        "counting": counting,
        "batch": drawn + many.len() >= batch_from,
        "gone": gone,
        "grid": grid,
        "steps": steps,
        "stands": stands,
        "gesture": gesture,
        "fresh": { "things": fresh_things, "aspects": fresh_aspects },
    })
}

/// The turn's phase, one for the whole page, from four facts (each set where it happens: the ear hears speech; a
/// turn is being answered; words of the answer wait to be said or are being said; her voice sounds) — and the face
/// it asks of her: a thinking look while she thinks, her own mood back after.
#[wasm_bindgen]
pub struct Phase {
    hearing: bool,
    answering: bool,
    worded: bool,
    voicing: bool,
    now: &'static str,
    from: &'static str,
    was: String,
}
impl Default for Phase {
    fn default() -> Self {
        Phase { hearing: false, answering: false, worded: false, voicing: false, now: "idle", from: "idle", was: "neutral".into() }
    }
}
impl Phase {
    fn of(&self) -> &'static str {
        if self.voicing || (self.answering && self.worded) {
            "speaking"
        } else if self.answering {
            "thinking"
        } else if self.hearing {
            "hearing"
        } else {
            "idle"
        }
    }
}
#[wasm_bindgen]
impl Phase {
    #[wasm_bindgen(constructor)]
    pub fn new() -> Phase {
        Phase::default()
    }
    #[wasm_bindgen(getter)]
    pub fn now(&self) -> String {
        self.now.into()
    }
    /// A fact set: the phase it comes to, where it changes (else nothing).
    pub fn set(&mut self, fact: &str, on: bool) -> Option<String> {
        match fact {
            "hearing" => self.hearing = on,
            "answering" => self.answering = on,
            "worded" => self.worded = on,
            "voicing" => self.voicing = on,
            _ => return None,
        }
        let to = self.of();
        if to == self.now {
            return None;
        }
        self.from = self.now;
        self.now = to;
        Some(to.into())
    }
    /// Her face on the phase just entered, from the mood she has (`mood`): the one to give her, else nothing.
    pub fn mood(&mut self, mood: &str) -> Option<String> {
        if self.now == "thinking" {
            self.was = mood.into();
            Some("thinking".into())
        } else if self.from == "thinking" && mood == "thinking" {
            Some(if self.was == "thinking" { "neutral".into() } else { self.was.clone() })
        } else {
            None
        }
    }
}

/// Her words said as they come: each sentence the moment it is whole, and, when they are all there, what is left.
/// Reckoned in UTF-16 units, as the page's strings are.
#[wasm_bindgen]
#[derive(Default)]
pub struct Sentences {
    spoken: usize,
}
impl Sentences {
    pub fn cut_of(&mut self, words: &str, all: bool) -> Option<String> {
        let u: Vec<u16> = words.encode_utf16().collect();
        let last = |p: &[u16]| u.windows(p.len()).rposition(|w| w == p).map(|i| i as i64).unwrap_or(-1);
        let end = if all {
            u.len()
        } else {
            let at = [last(&[b'.' as u16, b' ' as u16]), last(&[b'!' as u16, b' ' as u16]), last(&[b'?' as u16, b' ' as u16]), last(&[b'\n' as u16])];
            (at.into_iter().max().unwrap_or(-1) + 1) as usize
        };
        if end <= self.spoken {
            return None;
        }
        let part = String::from_utf16_lossy(&u[self.spoken.min(u.len())..end]);
        self.spoken = end;
        // (as JavaScript's trim: its white space, and the byte-order mark)
        if part.chars().all(|c| c.is_whitespace() || c == '\u{feff}') {
            return None;
        }
        Some(part)
    }
}
#[wasm_bindgen]
impl Sentences {
    #[wasm_bindgen(constructor)]
    pub fn new() -> Sentences {
        Sentences::default()
    }
    /// What is to be said now of `words` (all its words so far): the sentences whole since the last, or with `all`
    /// the rest; nothing when none (or only white space).
    pub fn cut(&mut self, words: &str, all: bool) -> Option<String> {
        self.cut_of(words, all)
    }
}

/// Bytes as megabytes, as the status sheet says them: a tenth under 10 MB, whole above (halves up, as toFixed).
pub fn mb(b: f64) -> String {
    format!("{} MB", to_fixed(b / 1_048_576.0, if b < 10_485_760.0 { 1 } else { 0 }))
}

/// A number as toFixed says it (to 0 or 1 places): the nearest of its exact value, a tie the larger. (Rust's own
/// rounding is the nearest too, but a tie to the even; a tie at a tenth is a quarter or three of a binary number.)
fn to_fixed(x: f64, places: usize) -> String {
    let tie = if places == 0 { x.fract() == 0.5 } else { (x * 4.0).fract() == 0.0 && (x * 10.0).fract() == 0.5 };
    if tie {
        let n = (x * if places == 0 { 1.0 } else { 10.0 }).floor() as u64 + 1;
        return if places == 0 { format!("{n}") } else { format!("{}.{}", n / 10, n % 10) };
    }
    format!("{x:.places$}")
}

/// The memory rows: each part [label, bytes] (bytes null or 0: not loaded, a dash — but where `whole`, said even
/// at none), then their sum ("Total").
pub fn memory_rows(rows: &Value) -> Value {
    let mut sum = 0.0;
    let mut out = Vec::new();
    for r in rows.as_array().into_iter().flatten() {
        let label = r[0].as_str().unwrap_or("");
        let b = r[1].as_f64();
        sum += b.unwrap_or(0.0);
        let shown = match b {
            Some(b) if b > 0.0 || r[2] == true => mb(b),
            _ => "—".into(),
        };
        out.push(json!([label, shown]));
    }
    out.push(json!(["Total", mb(sum)]));
    Value::Array(out)
}

/// A voice's or an ear's core by its model's name: its first word, small (kokoro, piper, parakeet).
pub fn core_name(model: &str) -> String {
    model.split(['-', '_']).next().unwrap_or("").to_lowercase()
}

// --- the shim's -----------------------------------------------------------------------------------------------------

#[wasm_bindgen(js_name = stageLight)]
pub fn stage_light_js(sun: &str, sky: &str) -> String {
    let sun: Option<Value> = if sun.is_empty() { None } else { serde_json::from_str(sun).ok() };
    light_of(sun.as_ref(), &serde_json::from_str(sky).unwrap_or(Value::Null)).to_string()
}
#[wasm_bindgen(js_name = stageRedraw)]
pub fn stage_redraw_js(changes: &str, after: &str, drawn: usize, batch_from: usize, scale: f64) -> String {
    let p = |s: &str| serde_json::from_str(s).unwrap_or(Value::Null);
    redraw_of(&p(changes), &p(after), drawn, batch_from, scale).to_string()
}
#[wasm_bindgen(js_name = memoryRows)]
pub fn memory_rows_js(rows: &str) -> String {
    memory_rows(&serde_json::from_str(rows).unwrap_or(Value::Null)).to_string()
}
#[wasm_bindgen(js_name = memoryMb)]
pub fn mb_js(b: f64) -> String {
    mb(b)
}
#[wasm_bindgen(js_name = memoryCore)]
pub fn core_name_js(model: &str) -> String {
    core_name(model)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn megabytes_as_the_sheet_says_them() {
        assert_eq!(mb(0.0), "0.0 MB");
        assert_eq!(mb(262_144.0), "0.3 MB"); // (a quarter: halves up)
        assert_eq!(mb(10_485_759.0), "10.0 MB");
        assert_eq!(mb(10_485_760.0), "10 MB");
        assert_eq!(mb(1.5 * 1_048_576.0 * 20.0), "30 MB");
        let rows = memory_rows(&json!([["gpu", 0, true], ["world", null], ["sculta", 1_048_576]]));
        assert_eq!(rows, json!([["gpu", "0.0 MB"], ["world", "—"], ["sculta", "1.0 MB"], ["Total", "1.0 MB"]]));
        assert_eq!(core_name("Kokoro-82M_int8"), "kokoro");
    }

    #[test]
    fn sentences_said_as_they_are_whole() {
        let mut s = Sentences::new();
        assert_eq!(s.cut_of("Hello there", false), None);
        assert_eq!(s.cut_of("Hello there. How", false).as_deref(), Some("Hello there."));
        assert_eq!(s.cut_of("Hello there. How are you? ", false).as_deref(), Some(" How are you?"));
        assert_eq!(s.cut_of("Hello there. How are you? ", true), None); // (white space alone)
        assert_eq!(s.cut_of("Hello there. How are you? Fine", true).as_deref(), Some("Fine"));
    }

    #[test]
    fn the_phase_and_her_face() {
        let mut p = Phase::new();
        assert_eq!(p.set("answering", true).as_deref(), Some("thinking"));
        assert_eq!(p.mood("happy").as_deref(), Some("thinking"));
        assert_eq!(p.set("worded", true).as_deref(), Some("speaking"));
        assert_eq!(p.mood("thinking").as_deref(), Some("happy"));
        assert_eq!(p.set("worded", true), None);
    }

    #[test]
    fn a_world_drawn_again_in_order() {
        let changes = json!([{ "kind": "land", "op": "~" }, { "kind": "thing", "op": "+", "name": "lamp" }, { "kind": "thing", "op": "~", "name": "bench", "changed": ["at"] }]);
        let after = json!({ "aspects": [{ "aspect": "land" }, { "aspect": "water" }], "things": [{ "name": "lamp", "on": "bench" }, { "name": "bench", "at": [3, -4] }] });
        let r = redraw_of(&changes, &after, 10, 200, 1.0);
        assert_eq!(r["aspects"], json!([{ "kind": "land", "lay": true }, { "kind": "water", "lay": true }]));
        assert_eq!(r["restand"], true);
        assert_eq!(r["steps"], json!([{ "name": "bench", "stand": true, "gone": false }, { "name": "lamp", "stand": false, "gone": false }]));
        assert_eq!(r["stands"], json!(["bench", "lamp"]));
        assert_eq!(r["fresh"], json!({ "things": ["lamp"], "aspects": ["land"] }));
        assert_eq!(r["counting"], false);
        assert_eq!(r["grid"], Value::Null);
    }
}
