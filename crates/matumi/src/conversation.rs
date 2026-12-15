//! A conversation kept and opened again: whether there is anything of it to keep, its address (/world/<its id>),
//! whether what she knew of the world goes on (the world's code as she was told of it, by its print), the grid's own
//! scale it kept; and how the page lists them — each of her calls a row (what she did, how long it took, refused or
//! not, its arguments and answer, clipped), each conversation a row (its first words, when it was last kept). The
//! database, the address bar and the elements are the page's.

use serde_json::{Value, json};
use wasm_bindgen::prelude::*;

use crate::ui::{esc, grouped};

/// Whether a conversation is kept: only once there is something of it (words said, or a world with things).
pub fn keeps(turns: usize, things: usize) -> bool {
    turns > 0 || things > 0
}

/// A conversation's id as an address holds it (/world/<a UUID>, a slash after it or not), or none.
pub fn id_in(path: &str) -> Option<String> {
    let rest = path.strip_prefix("/world/")?;
    let id = rest.strip_suffix('/').unwrap_or(rest);
    if id.contains('/') || !is_uuid(id) {
        return None;
    }
    Some(id.to_string())
}
/// Whether it is a UUID (lower-case hex, its groups 8-4-4-4-12).
pub fn is_uuid(s: &str) -> bool {
    let groups: Vec<&str> = s.split('-').collect();
    groups.len() == 5
        && groups.iter().zip([8, 4, 4, 4, 12]).all(|(g, n)| g.len() == n && g.bytes().all(|b| b.is_ascii_digit() || (b'a'..=b'f').contains(&b)))
}
/// A conversation's address: /world/<its id>, the page's query and hash kept.
pub fn address_of(id: &str, search: &str, hash: &str) -> String {
    format!("/world/{id}{search}{hash}")
}

/// What she knew of the world, opened again: told of it as it is, and its code in her memory, only where the print
/// kept is the world's print now. [told, known].
pub fn resumes(seen: Option<&str>, known: bool, print_now: Option<&str>) -> [bool; 2] {
    match (seen, print_now) {
        (Some(s), Some(p)) if !s.is_empty() && s == p => [true, known],
        _ => [false, false],
    }
}

/// The grid's own scale, as a conversation kept it (its doubling: a number above 0), else 1.
pub fn grid_scale(grid: &Value) -> f64 {
    match grid["scale"].as_f64() {
        Some(s) if grid.is_object() && s > 0.0 => s,
        _ => 1.0,
    }
}

/// When a conversation was last kept, `secs` ago: now, so many minutes, so many hours; a day or more: nothing (the
/// page says its date).
pub fn when(secs: f64) -> Option<String> {
    let round = |x: f64| {
        let f = x.floor();
        if x - f >= 0.5 { f + 1.0 } else { f }
    };
    if secs < 60.0 {
        Some("now".into())
    } else if secs < 3600.0 {
        Some(format!("{} min", round(secs / 60.0)))
    } else if secs < 86400.0 {
        Some(format!("{} h", round(secs / 3600.0)))
    } else {
        None
    }
}

/// Words clipped to `n` (UTF-16 units, as the page's strings), how long they were said where they were.
pub fn clip(text: &str, n: usize) -> String {
    let u: Vec<u16> = text.encode_utf16().collect();
    if u.len() <= n {
        return text.to_string();
    }
    format!("{}… ({} characters)", String::from_utf16_lossy(&u[..n]), grouped(u.len() as f64))
}

/// One of her calls, as its row: its class (working, ok, bad) and its HTML — what she did (the ability and its verb,
/// or the tool), working or how long it took (refused said), its arguments and, answered, its answer. `args` and
/// `answer` as the page wrote them (JSON, spaced).
pub fn call_row(c: &Value, args: &str, answer: &str) -> [String; 2] {
    let s = |v: &Value| v.as_str().unwrap_or("").to_string();
    let ability = s(&c["ability"]);
    let what = if !ability.is_empty() {
        let verb = s(&c["verb"]);
        if verb.is_empty() { ability } else { format!("{ability} · {verb}") }
    } else {
        match &c["tool"] {
            Value::String(t) => t.clone(),
            Value::Null => "undefined".into(),
            v => v.to_string(),
        }
    };
    let working = truthy(&c["working"]);
    let ok = truthy(&c["ok"]);
    let cls = format!("call {}", if working { "working" } else if ok { "ok" } else { "bad" });
    let ms = match &c["ms"] {
        Value::Null => "undefined".to_string(),
        Value::Number(n) => n.as_f64().map(js_num).unwrap_or_default(),
        v => s(v),
    };
    let small = if working { "working".to_string() } else { format!("{}{ms} ms", if ok { "" } else { "refused · " }) };
    let html = format!(
        "<details><summary><b>{}</b><small>{small}</small></summary><pre>{}</pre>{}</details>",
        esc(&what),
        esc(&clip(args, 4000)),
        if working { String::new() } else { format!("<pre class=\"answer\">{}</pre>", esc(&clip(answer, 4000))) }
    );
    [cls, html]
}
fn truthy(v: &Value) -> bool {
    match v {
        Value::Null => false,
        Value::Bool(b) => *b,
        Value::Number(n) => n.as_f64().is_some_and(|f| f != 0.0 && !f.is_nan()),
        Value::String(s) => !s.is_empty(),
        _ => true,
    }
}
/// A number as the page's template says it (whole ones without a point).
fn js_num(f: f64) -> String {
    if f.fract() == 0.0 && f.abs() < 1e21 { format!("{}", f as i64) } else { format!("{f}") }
}

/// A conversation's row in the list: its first words (untitled where none) and when it was last kept.
pub fn conversation_row(title: Option<&str>, when: &str) -> String {
    let t = title.filter(|t| !t.is_empty()).unwrap_or("untitled");
    format!("<span>{}</span><small>{}</small>", esc(t), esc(when))
}

// --- the shim's -----------------------------------------------------------------------------------------------------

#[wasm_bindgen(js_name = convKeeps)]
pub fn keeps_js(turns: usize, things: usize) -> bool {
    keeps(turns, things)
}
#[wasm_bindgen(js_name = convIdIn)]
pub fn id_in_js(path: &str) -> Option<String> {
    id_in(path)
}
#[wasm_bindgen(js_name = convAddress)]
pub fn address_js(id: &str, search: &str, hash: &str) -> String {
    address_of(id, search, hash)
}
#[wasm_bindgen(js_name = convResumes)]
pub fn resumes_js(seen: Option<String>, known: bool, print_now: Option<String>) -> Vec<u8> {
    resumes(seen.as_deref(), known, print_now.as_deref()).iter().map(|b| *b as u8).collect()
}
#[wasm_bindgen(js_name = convGridScale)]
pub fn grid_scale_js(grid: &str) -> f64 {
    grid_scale(&serde_json::from_str(grid).unwrap_or(Value::Null))
}
#[wasm_bindgen(js_name = convWhen)]
pub fn when_js(secs: f64) -> Option<String> {
    when(secs)
}
#[wasm_bindgen(js_name = convCallRow)]
pub fn call_row_js(c: &str, args: &str, answer: &str) -> Vec<String> {
    call_row(&serde_json::from_str(c).unwrap_or(json!({})), args, answer).to_vec()
}
#[wasm_bindgen(js_name = convRow)]
pub fn conversation_row_js(title: Option<String>, when: &str) -> String {
    conversation_row(title.as_deref(), when)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_conversations_address() {
        let id = "0b6a3e2c-1d4f-4a8b-9c7d-112233445566";
        assert_eq!(id_in(&format!("/world/{id}")).as_deref(), Some(id));
        assert_eq!(id_in(&format!("/world/{id}/")).as_deref(), Some(id));
        assert_eq!(id_in("/world/"), None);
        assert_eq!(id_in("/world/0B6A3E2C-1D4F-4A8B-9C7D-112233445566"), None);
        assert_eq!(address_of(id, "?world=x.hcl", ""), format!("/world/{id}?world=x.hcl"));
        assert!(!keeps(0, 0) && keeps(1, 0));
    }

    #[test]
    fn what_she_knew_goes_on() {
        assert_eq!(resumes(Some("ab:3"), true, Some("ab:3")), [true, true]);
        assert_eq!(resumes(Some("ab:3"), true, Some("cd:3")), [false, false]);
        assert_eq!(grid_scale(&json!({ "scale": 2 })), 2.0);
        assert_eq!(grid_scale(&json!({ "scale": -1 })), 1.0);
        assert_eq!(when(30.0).as_deref(), Some("now"));
        assert_eq!(when(150.0).as_deref(), Some("3 min"));
        assert_eq!(when(90000.0), None);
    }

    #[test]
    fn her_calls_as_rows() {
        let [cls, html] = call_row(&json!({ "ability": "world", "verb": "change", "ok": false, "ms": 12 }), "{}", "no <b>");
        assert_eq!(cls, "call bad");
        assert_eq!(html, "<details><summary><b>world · change</b><small>refused · 12 ms</small></summary><pre>{}</pre><pre class=\"answer\">no &lt;b&gt;</pre></details>");
        assert_eq!(clip("abcdef", 3), "abc… (6 characters)");
        assert_eq!(conversation_row(None, "now"), "<span>untitled</span><small>now</small>");
    }
}
