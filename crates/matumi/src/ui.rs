//! The page's words and its keys: each part's word in the status sheet and the whole's (failed, loading, ready), a
//! step's row's name, what is written safely into the page (its HTML escaped), the plan's rows (each change and
//! what made it), the context's bar (how full, its colour, what its title says) and the keys that move the view
//! (each one's push or turn, summed). The page sets its elements as these say.

use serde_json::{Map, Value};
use wasm_bindgen::prelude::*;

/// A part's word, by its state (as said, else its state's own: loaded, failed, loading; else idle).
pub fn chip_word(state: &str, said: Option<&str>) -> String {
    if let Some(s) = said {
        return s.into();
    }
    match state {
        "on" => "loaded",
        "bad" => "failed",
        "wait" => "loading",
        _ => "idle",
    }
    .into()
}

/// The whole's state and word from its parts' states: failed where one has, loading where one is, else ready.
pub fn status_whole(states: &[String]) -> [&'static str; 2] {
    if states.iter().any(|s| s == "bad") {
        ["bad", "failed"]
    } else if states.iter().any(|s| s == "wait") {
        ["wait", "loading"]
    } else {
        ["on", "ready"]
    }
}

/// A step's row's name, its own among those there are: "name", else "name (2)", "name (3)", ….
pub fn step_key(name: &str, there: &[String]) -> String {
    let mut key = name.to_string();
    let mut n = 2;
    while there.iter().any(|k| *k == key) {
        key = format!("{name} ({n})");
        n += 1;
    }
    key
}

/// Steps' rows' names as they are given, each its own: the names given kept, and where each name's count goes on
/// from — a city's thousands of steps each named at once, not by searching all before it.
#[wasm_bindgen]
#[derive(Default)]
pub struct Steps {
    given: std::collections::HashSet<String>,
    next: std::collections::HashMap<String, u32>,
}
#[wasm_bindgen]
impl Steps {
    #[wasm_bindgen(constructor)]
    pub fn new() -> Steps {
        Steps::default()
    }
    /// A step's own name: "name", else "name (2)", "name (3)", … — the first not given yet.
    pub fn key(&mut self, name: &str) -> String {
        if self.given.insert(name.to_string()) {
            return name.to_string();
        }
        let mut n = self.next.get(name).copied().unwrap_or(2);
        loop {
            let k = format!("{name} ({n})");
            n += 1;
            if self.given.insert(k.clone()) {
                self.next.insert(name.to_string(), n);
                return k;
            }
        }
    }
}

/// Words written into the page as HTML, safely: & < > " escaped.
pub fn esc(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    for c in s.chars() {
        match c {
            '&' => out.push_str("&amp;"),
            '<' => out.push_str("&lt;"),
            '>' => out.push_str("&gt;"),
            '"' => out.push_str("&quot;"),
            _ => out.push(c),
        }
    }
    out
}

/// The plan's rows (HTML): each change — "+ thing \"bench\" (what changed)" — and what made it (its worldlet, else
/// its own core; an aspect's worldlike; the avatar's body).
pub fn plan_rows(plan: &[Value], made: &Value, cls: &str) -> String {
    let things: std::collections::HashMap<&str, &Value> =
        made["things"].as_array().into_iter().flatten().rev().filter_map(|t| t["name"].as_str().map(|n| (n, t))).collect();
    let str_of = |v: &Value| match v {
        Value::String(s) => Some(s.clone()),
        Value::Null => None,
        v if v.as_bool() == Some(false) => None,
        v => Some(v.to_string()),
    };
    let mut out = String::new();
    for c in plan {
        let kind = c["kind"].as_str().unwrap_or("");
        let name = c["name"].as_str().map(|s| s.to_string()).unwrap_or_else(|| js_str(&c["name"]));
        let by = if kind == "thing" {
            things.get(name.as_str()).map(|t| match t["worldlet"].as_str().filter(|s| !s.is_empty()) {
                Some(w) => w.to_string(),
                None => format!("its own, {}", js_str(&t["core"])),
            })
        } else if kind == "avatar" {
            str_of(&made["avatar"]["body"])
        } else {
            made["aspects"].as_array().into_iter().flatten().find(|a| a["aspect"] == kind).map(|a| match a["worldlike"].as_str().filter(|s| !s.is_empty()) {
                Some(w) => w.to_string(),
                None => "its own".into(),
            })
        };
        let changed: Vec<String> = c["changed"].as_array().into_iter().flatten().map(js_str).collect();
        out += &format!(
            "<tr class=\"{cls}\"><td>{} {kind} \"{}\"{}</td><td>{}</td></tr>",
            js_str(&c["op"]),
            esc(&name),
            if changed.is_empty() { String::new() } else { format!(" <span class=\"dim\">({})</span>", esc(&changed.join(", "))) },
            esc(&by.unwrap_or_default())
        );
    }
    out
}
/// A value as a page's template says it.
fn js_str(v: &Value) -> String {
    match v {
        Value::String(s) => s.clone(),
        Value::Null => "null".into(),
        v => v.to_string(),
    }
}

/// A number to `places` decimals, as toFixed says it: the nearest of its exact value, a tie the larger.
pub fn to_fixed(x: f64, places: usize) -> String {
    if !x.is_finite() {
        return format!("{x}");
    }
    if x < 0.0 {
        let s = to_fixed(-x, places);
        return if s.chars().all(|c| c == '0' || c == '.') { s } else { format!("-{s}") };
    }
    // (a tie: its exact digits past the place a 5 and then nothing)
    let long = format!("{:.*}", places + 40, x);
    let (int, frac) = long.split_once('.').unwrap_or((&long, ""));
    let past = &frac[places.min(frac.len())..];
    if past.starts_with('5') && past[1..].chars().all(|c| c == '0') {
        let digits: String = format!("{int}{}", &frac[..places]);
        let mut n: Vec<u8> = digits.into_bytes();
        let mut i = n.len();
        loop {
            if i == 0 {
                n.insert(0, b'1');
                break;
            }
            i -= 1;
            if n[i] == b'9' {
                n[i] = b'0';
            } else {
                n[i] += 1;
                break;
            }
        }
        let s = String::from_utf8(n).unwrap();
        let cut = s.len() - places;
        return if places == 0 { s } else { format!("{}.{}", &s[..cut], &s[cut..]) };
    }
    format!("{:.*}", places, x)
}

/// A whole number with its thousands marked, as toLocaleString("en") says it ("1,234,567").
pub fn grouped(x: f64) -> String {
    if !x.is_finite() || x.fract() != 0.0 || x.abs() >= 1e21 {
        return format!("{x}");
    }
    let s = format!("{}", x.abs() as u128);
    let mut out = String::new();
    for (i, c) in s.chars().enumerate() {
        if i > 0 && (s.len() - i) % 3 == 0 {
            out.push(',');
        }
        out.push(c);
    }
    if x < 0.0 { format!("-{out}") } else { out }
}

/// The context's bar: how much of what the brain holds it holds (`held` tokens, of `size`): its width ("12.34%"),
/// its colour's name (full past 95%, near past 80%, some, else none), its value (a whole percent) and its title —
/// as its service counted it, or (`reckoned`) as the page reckoned what it will send, before its service has counted.
pub fn context_bar(held: f64, size: Option<f64>, reckoned: bool) -> Value {
    let size = size.filter(|s| *s != 0.0 && !s.is_nan());
    let part = match size {
        Some(s) => f64::min(1.0, held / s),
        None => 0.0,
    };
    let cls = if part >= 0.95 {
        "full"
    } else if part >= 0.8 {
        "near"
    } else if part > 0.0 {
        "some"
    } else {
        ""
    };
    let now = {
        let y = part * 100.0;
        let f = y.floor();
        if y - f >= 0.5 { f + 1.0 } else { f }
    };
    let title = match size {
        Some(s) => format!("context: {}{} of {} tokens ({}%)", if reckoned { "about " } else { "" }, grouped(held), grouped(s), to_fixed(part * 100.0, if part < 0.1 { 1 } else { 0 })),
        None => format!("context: {}{} tokens", if reckoned { "about " } else { "" }, grouped(held)),
    };
    let mut m = Map::new();
    m.insert("width".into(), Value::from(format!("{}%", to_fixed(part * 100.0, 2))));
    m.insert("cls".into(), Value::from(format!("context {cls}")));
    m.insert("now".into(), Value::from(format!("{now}")));
    m.insert("title".into(), Value::from(title));
    m.insert("part".into(), serde_json::Number::from_f64(part).map(Value::Number).unwrap_or(Value::Null));
    Value::Object(m)
}

/// The keys that move the view: each one's push (right, forth, up) or turn (yaw, pitch).
pub fn key_of(code: &str) -> Option<([f64; 3], [f64; 2])> {
    Some(match code {
        "KeyW" => ([0.0, 1.0, 0.0], [0.0, 0.0]),
        "KeyS" => ([0.0, -1.0, 0.0], [0.0, 0.0]),
        "KeyA" => ([-1.0, 0.0, 0.0], [0.0, 0.0]),
        "KeyD" => ([1.0, 0.0, 0.0], [0.0, 0.0]),
        "KeyQ" => ([0.0, 0.0, -1.0], [0.0, 0.0]),
        "KeyE" => ([0.0, 0.0, 1.0], [0.0, 0.0]),
        "ArrowLeft" => ([0.0; 3], [1.0, 0.0]),
        "ArrowRight" => ([0.0; 3], [-1.0, 0.0]),
        "ArrowUp" => ([0.0; 3], [0.0, 1.0]),
        "ArrowDown" => ([0.0; 3], [0.0, -1.0]),
        _ => return None,
    })
}
/// Whether a key turns the view (else it pushes it).
pub fn turns(code: &str) -> bool {
    code.starts_with("Arrow") && key_of(code).is_some()
}
/// How fast the arrows turn the view: radians a second (the mouse's own pace, at 0.8 of what it was).
pub const TURN_RATE: f64 = 1.6 * 0.8;
/// The keys held, summed: [right, forth, up, yaw, pitch].
pub fn keys_held(held: &[String]) -> [f64; 5] {
    let mut s = [0.0; 5];
    for c in held {
        if let Some((m, t)) = key_of(c) {
            if turns(c) {
                s[3] += t[0];
                s[4] += t[1];
            } else {
                s[0] += m[0];
                s[1] += m[1];
                s[2] += m[2];
            }
        }
    }
    s
}

// --- the shim's -----------------------------------------------------------------------------------------------------

#[wasm_bindgen(js_name = uiChipWord)]
pub fn chip_word_js(state: &str, said: Option<String>) -> String {
    chip_word(state, said.as_deref())
}
#[wasm_bindgen(js_name = uiStatus)]
pub fn status_js(states: Vec<String>) -> Vec<String> {
    status_whole(&states).iter().map(|s| s.to_string()).collect()
}
#[wasm_bindgen(js_name = uiStepKey)]
pub fn step_key_js(name: &str, there: Vec<String>) -> String {
    step_key(name, &there)
}
#[wasm_bindgen(js_name = uiEsc)]
pub fn esc_js(s: &str) -> String {
    esc(s)
}
#[wasm_bindgen(js_name = uiPlanRows)]
pub fn plan_rows_js(plan: &str, made: &str, cls: &str) -> String {
    let p: Vec<Value> = serde_json::from_str(plan).unwrap_or_default();
    plan_rows(&p, &serde_json::from_str(made).unwrap_or(Value::Null), cls)
}
#[wasm_bindgen(js_name = uiContextBar)]
pub fn context_bar_js(held: f64, size: Option<f64>, reckoned: bool) -> String {
    context_bar(held, size, reckoned).to_string()
}
#[wasm_bindgen(js_name = uiKeyKnown)]
pub fn key_known_js(code: &str) -> bool {
    key_of(code).is_some()
}
#[wasm_bindgen(js_name = uiKeyTurns)]
pub fn key_turns_js(code: &str) -> bool {
    turns(code)
}
#[wasm_bindgen(js_name = uiKeysHeld)]
pub fn keys_held_js(held: Vec<String>) -> Vec<f64> {
    keys_held(&held).to_vec()
}
#[wasm_bindgen(js_name = uiTurnRate)]
pub fn turn_rate_js() -> f64 {
    TURN_RATE
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    #[test]
    fn the_status_and_its_words() {
        assert_eq!(chip_word("on", None), "loaded");
        assert_eq!(status_whole(&["on".into(), "wait".into()]), ["wait", "loading"]);
        assert_eq!(step_key("made x", &["made x".into(), "made x (2)".into()]), "made x (3)");
        let mut s = Steps::new();
        assert_eq!([s.key("a"), s.key("a"), s.key("a (2)"), s.key("a")], ["a", "a (2)", "a (2) (2)", "a (3)"]);
        assert_eq!(esc("<a href=\"x\">&</a>"), "&lt;a href=&quot;x&quot;&gt;&amp;&lt;/a&gt;");
    }

    #[test]
    fn numbers_as_the_page_says_them() {
        assert_eq!(to_fixed(0.125, 2), "0.13");
        assert_eq!(to_fixed(1.005, 2), "1.00");
        assert_eq!(to_fixed(99.995, 2), "100.00");
        assert_eq!(to_fixed(2.5, 0), "3");
        assert_eq!(grouped(1234567.0), "1,234,567");
        let b = context_bar(3_000_000.0, Some(4_000_000.0), false);
        assert_eq!(b["width"], "75.00%");
        assert_eq!(b["title"], "context: 3,000,000 of 4,000,000 tokens (75%)");
        assert_eq!(context_bar(2000.0, None, false)["title"], "context: 2,000 tokens");
        assert_eq!(context_bar(2000.0, None, true)["title"], "context: about 2,000 tokens");
    }

    #[test]
    fn the_plans_rows() {
        let made = json!({ "things": [{ "name": "b", "worldlet": "bench" }], "aspects": [{ "aspect": "land", "worldlike": "" }] });
        let r = plan_rows(&[json!({ "op": "+", "kind": "thing", "name": "b" }), json!({ "op": "~", "kind": "land", "name": "l", "changed": ["size"] })], &made, "new");
        assert_eq!(r, "<tr class=\"new\"><td>+ thing \"b\"</td><td>bench</td></tr><tr class=\"new\"><td>~ land \"l\" <span class=\"dim\">(size)</span></td><td>its own</td></tr>");
    }
}
