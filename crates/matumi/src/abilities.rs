//! The two tools of every request, abilities and do: the same for every model and every provider. Each ability is a
//! folder of system/ (_is.json: what it is; then one JSON file a verb: its description and the schema of its
//! predicate, its input); abilities() gives them, do() checks a verb's predicate against its schema and runs the
//! verb. A change to what the model can do is data in a tool's answer, never a change to the request's tools.
//! Nothing is enforced: a call that does not fit fails, its error the verb's own JSON, for the model to call it
//! again.
//!
//! The system's files are compiled into the core (crates/matumi/system/, and the corpus' cards, crates/matumi/corpus/): the
//! prompt, the verbs and the code that runs them always the same build's.

use serde_json::{Map, Value, json};

pub const ABILITIES: &str = "abilities";
pub const DO: &str = "do";

macro_rules! sys {
    ($p:literal) => {
        ($p, include_str!(concat!(env!("CARGO_MANIFEST_DIR"), "/system/", $p)))
    };
}

// (each ability, in the order abilities() gives them, and its verbs: system/<ability>/<verb>.json)
const VERBS: &[(&str, &[&str])] = &[
    ("world", &["change", "undo", "redo", "history", "look", "landmarks", "go", "highlight", "list", "open"]),
    ("sculta", &["learn", "inspect"]),
    ("rootcause", &["learn", "inspect"]),
    ("inventory", &["list", "show", "keep"]),
    ("avatar", &["gesture", "mood"]),
];

// every file of system/ the core holds (each verb's named in VERBS above)
const FILES: &[(&str, &str)] = &[
    sys!("abilities.json"),
    sys!("do.json"),
    sys!("prompt/self.md"),
    sys!("prompt/world.md"),
    sys!("world/_is.json"),
    sys!("world/change.json"),
    sys!("world/undo.json"),
    sys!("world/redo.json"),
    sys!("world/history.json"),
    sys!("world/look.json"),
    sys!("world/landmarks.json"),
    sys!("world/go.json"),
    sys!("world/highlight.json"),
    sys!("world/list.json"),
    sys!("world/open.json"),
    sys!("sculta/_is.json"),
    sys!("sculta/learn.json"),
    sys!("sculta/inspect.json"),
    sys!("rootcause/_is.json"),
    sys!("rootcause/learn.json"),
    sys!("rootcause/inspect.json"),
    sys!("inventory/_is.json"),
    sys!("inventory/list.json"),
    sys!("inventory/show.json"),
    sys!("inventory/keep.json"),
    sys!("avatar/_is.json"),
    sys!("avatar/gesture.json"),
    sys!("avatar/mood.json"),
];

/// The corpus' cards (crates/matumi/corpus/cards.json, made of the two cores' own guides): { sculta: [{ topic, about, text, always }], rootcause: … }.
pub const CARDS: &str = include_str!(concat!(env!("CARGO_MANIFEST_DIR"), "/corpus/cards.json"));

fn file(p: &str) -> &'static str {
    FILES.iter().find(|(k, _)| *k == p).map(|(_, v)| *v).unwrap_or_else(|| panic!("system/{p}: not in the core"))
}
fn json_of(p: &str) -> Value {
    serde_json::from_str(file(p)).unwrap_or_else(|e| panic!("system/{p}: {e}"))
}

/// A verb as its file says it: its name, its description, its predicate's schema.
#[derive(Clone, Debug)]
pub struct Verb {
    pub verb: String,
    pub description: Option<String>,
    pub predicate: Value,
}
/// An ability: its name, what it is, its verbs.
#[derive(Clone, Debug)]
pub struct Ability {
    pub ability: String,
    pub is: Value,
    pub verbs: Vec<Verb>,
}
/// The system: the two tools' own JSON, each ability, the prompt's parts.
#[derive(Clone, Debug)]
pub struct System {
    pub abilities: Value,
    pub do_: Value,
    pub list: Vec<Ability>,
    pub prompt_self: String,
    pub prompt_world: String,
}

/// The system, as the core holds it.
pub fn system() -> System {
    System {
        abilities: json_of("abilities.json"),
        do_: json_of("do.json"),
        list: VERBS
            .iter()
            .map(|(a, verbs)| Ability {
                ability: a.to_string(),
                is: json_of(&format!("{a}/_is.json")),
                verbs: verbs
                    .iter()
                    .map(|v| {
                        let j = json_of(&format!("{a}/{v}.json"));
                        Verb { verb: v.to_string(), description: j.get("description").and_then(Value::as_str).map(String::from), predicate: j.get("predicate").cloned().unwrap_or(json!({})) }
                    })
                    .collect(),
            })
            .collect(),
        prompt_self: file("prompt/self.md").to_string(),
        prompt_world: file("prompt/world.md").to_string(),
    }
}

/// The request's tools, as a chat's API takes them: abilities and do, each its description and its subject's schema.
pub fn specs(s: &System) -> Value {
    Value::Array(
        [(ABILITIES, &s.abilities), (DO, &s.do_)]
            .iter()
            .map(|(name, v)| json!({ "type": "function", "function": { "name": name, "description": v.get("description").and_then(Value::as_str).unwrap_or(""), "parameters": v.get("subject").cloned().unwrap_or(Value::Null) } }))
            .collect(),
    )
}

/// A verb's JSON as abilities() says it: its name, its description, its predicate's schema — and what `more` gives
/// of it besides (a learn's topics, as they stand now).
fn verb_json(ability: &str, v: &Verb, more: &dyn Fn(&str, &str) -> Option<Map<String, Value>>) -> Value {
    let mut o = Map::new();
    o.insert("verb".into(), json!(v.verb));
    if let Some(d) = &v.description {
        o.insert("description".into(), json!(d));
    }
    o.insert("predicate".into(), v.predicate.clone());
    if let Some(m) = more(ability, &v.verb) {
        o.extend(m);
    }
    Value::Object(o)
}

/// What abilities() gives: each ability, what it is, its verbs. The same abilities give the same bytes.
pub fn abilities_of(s: &System, more: &dyn Fn(&str, &str) -> Option<Map<String, Value>>) -> Value {
    json!({ "abilities": s.list.iter().map(|a| {
        let mut o = Map::new();
        o.insert("ability".into(), json!(a.ability));
        if let Some(d) = a.is.get("description") { o.insert("description".into(), d.clone()); }
        o.insert("verbs".into(), Value::Array(a.verbs.iter().map(|v| verb_json(&a.ability, v, more)).collect()));
        Value::Object(o)
    }).collect::<Vec<_>>() })
}

/// do()'s input, checked: (ability, verb, predicate) — or why not, then the verb's JSON (where there is a verb), for
/// the model to call it again.
pub fn resolve(s: &System, input: &Value, more: &dyn Fn(&str, &str) -> Option<Map<String, Value>>) -> Result<(String, String, Value), String> {
    let text = |k: &str| input.get(k).and_then(Value::as_str).filter(|v| !v.is_empty()).map(String::from);
    let (Some(ability), Some(verb)) = (text("ability"), text("verb")) else {
        return Err("do needs an ability and a verb, as abilities() gives them".into());
    };
    let a = s.list.iter().find(|x| x.ability == ability);
    let Some(v) = a.and_then(|a| a.verbs.iter().find(|x| x.verb == verb)) else {
        let all = s.list.iter().map(|x| format!("{}: {}", x.ability, x.verbs.iter().map(|y| y.verb.as_str()).collect::<Vec<_>>().join(", "))).collect::<Vec<_>>().join("; ");
        return Err(format!("{ability} {verb}: no such verb; abilities() gives them ({all})"));
    };
    let predicate = input.get("predicate").cloned().filter(|p| !p.is_null()).unwrap_or(json!({}));
    if let Some(no) = check(&v.predicate, &predicate, "predicate") {
        let mut j = Map::new();
        j.insert("ability".into(), json!(ability));
        if let Value::Object(o) = verb_json(&ability, v, more) {
            j.extend(o);
        }
        return Err(format!("{no}\n{}", Value::Object(j)));
    }
    Ok((ability, verb, predicate))
}

// (two JSON values the same, as JSON.stringify would say them: a number by its value, 1 and 1.0 alike)
fn same(a: &Value, b: &Value) -> bool {
    match (a, b) {
        (Value::Number(x), Value::Number(y)) => x.as_f64() == y.as_f64(),
        (Value::Array(x), Value::Array(y)) => x.len() == y.len() && x.iter().zip(y).all(|(p, q)| same(p, q)),
        (Value::Object(x), Value::Object(y)) => x.len() == y.len() && x.iter().all(|(k, v)| y.get(k).is_some_and(|w| same(v, w))),
        _ => a == b,
    }
}
// (a JSON value said as the page would: JSON.stringify's, a whole number without its point)
fn said(v: &Value) -> String {
    match v {
        Value::Number(n) if n.as_f64().is_some_and(|f| f.fract() == 0.0 && f.abs() < 1e15) => format!("{}", n.as_f64().unwrap() as i64),
        _ => v.to_string(),
    }
}

/// `v` against the JSON schema `s` (the parts system/ uses: type, enum, required, properties, additionalProperties,
/// items, the bounds): None, or the first place it does not fit.
pub fn check(s: &Value, v: &Value, at: &str) -> Option<String> {
    if let Some(e) = s.get("enum").and_then(Value::as_array)
        && !e.iter().any(|x| same(x, v))
    {
        return Some(format!("{at}: {} is not one of {}", said(v), Value::Array(e.clone())));
    }
    let bounded = |x: f64| -> Option<String> {
        let lo = s.get("minimum").and_then(Value::as_f64);
        let hi = s.get("maximum").and_then(Value::as_f64);
        if lo.is_some_and(|l| x < l) || hi.is_some_and(|h| x > h) { Some(format!("{at}: {} is out of its bounds", said(v))) } else { None }
    };
    match s.get("type").and_then(Value::as_str) {
        Some("object") => {
            let Value::Object(o) = v else { return Some(format!("{at}: not an object")) };
            for r in s.get("required").and_then(Value::as_array).into_iter().flatten().filter_map(Value::as_str) {
                if !o.contains_key(r) {
                    return Some(format!("{at}.{r}: missing"));
                }
            }
            for (k, x) in o {
                match s.get("properties").and_then(|p| p.get(k)) {
                    Some(p) => {
                        if let Some(no) = check(p, x, &format!("{at}.{k}")) {
                            return Some(no);
                        }
                    }
                    None if s.get("additionalProperties") == Some(&Value::Bool(false)) => return Some(format!("{at}.{k}: not an input of this verb")),
                    None => {}
                }
            }
            None
        }
        Some("string") => {
            let Value::String(t) = v else { return Some(format!("{at}: not a string")) };
            match s.get("maxLength").and_then(Value::as_u64) {
                Some(n) if t.chars().count() as u64 > n => Some(format!("{at}: longer than {n} characters")),
                _ => None,
            }
        }
        Some("integer") => match v.as_f64() {
            Some(f) if f.fract() == 0.0 => bounded(f),
            _ => Some(format!("{at}: not a whole number")),
        },
        Some("number") => match v.as_f64() {
            Some(f) if f.is_finite() => bounded(f),
            _ => Some(format!("{at}: not a number")),
        },
        Some("boolean") => if v.is_boolean() { None } else { Some(format!("{at}: not true or false")) },
        Some("array") => {
            let Value::Array(a) = v else { return Some(format!("{at}: not a list")) };
            let lo = s.get("minItems").and_then(Value::as_u64);
            let hi = s.get("maxItems").and_then(Value::as_u64);
            if lo.is_some_and(|l| (a.len() as u64) < l) || hi.is_some_and(|h| a.len() as u64 > h) {
                return Some(format!("{at}: {} items, out of its bounds", a.len()));
            }
            if let Some(items) = s.get("items") {
                for (i, x) in a.iter().enumerate() {
                    if let Some(no) = check(items, x, &format!("{at}[{i}]")) {
                        return Some(no);
                    }
                }
            }
            None
        }
        _ => None,
    }
}

/// The system as the core holds it (JSON: its abilities and their verbs) — what a check reads of it.
#[wasm_bindgen::prelude::wasm_bindgen(js_name = systemJson)]
pub fn system_json() -> String {
    let s = system();
    json!({ "list": s.list.iter().map(|a| json!({ "ability": a.ability, "is": a.is, "verbs": a.verbs.iter().map(|v| json!({ "verb": v.verb, "description": v.description, "predicate": v.predicate })).collect::<Vec<_>>() })).collect::<Vec<_>>() }).to_string()
}

#[cfg(test)]
mod tests {
    use super::*;
    fn none(_: &str, _: &str) -> Option<Map<String, Value>> {
        None
    }

    #[test]
    fn every_verb_file_is_in_the_core_and_reads() {
        let s = system();
        assert_eq!(s.list.len(), VERBS.len());
        for a in &s.list {
            for v in &a.verbs {
                assert!(v.predicate.is_object(), "{} {}: its predicate", a.ability, v.verb);
            }
        }
        assert!(s.prompt_self.contains("{name}"));
        let tools = specs(&s);
        assert_eq!(tools[0]["function"]["name"], "abilities");
        assert_eq!(tools[1]["function"]["name"], "do");
    }

    #[test]
    fn the_cards_are_in_the_core() {
        let c: Value = serde_json::from_str(CARDS).unwrap();
        assert!(c["sculta"].as_array().is_some_and(|a| !a.is_empty()));
        assert!(c["rootcause"].as_array().is_some_and(|a| !a.is_empty()));
    }

    #[test]
    fn a_call_is_checked_against_its_verbs_schema() {
        let s = system();
        assert!(resolve(&s, &json!({ "ability": "world", "verb": "go", "predicate": { "to": "the bench" } }), &none).is_ok());
        let e = resolve(&s, &json!({ "ability": "world", "verb": "go", "predicate": {} }), &none).unwrap_err();
        assert!(e.starts_with("predicate.to: missing"), "{e}");
        let e = resolve(&s, &json!({ "ability": "world", "verb": "fly" }), &none).unwrap_err();
        assert!(e.contains("no such verb"), "{e}");
        let e = resolve(&s, &json!({ "ability": "world", "verb": "go", "predicate": { "to": "x", "far": 1 } }), &none).unwrap_err();
        assert!(e.starts_with("predicate.far: not an input of this verb"), "{e}");
    }

    #[test]
    fn a_schema_holds_its_types_and_bounds() {
        let s = json!({ "type": "integer", "minimum": 1, "maximum": 400 });
        assert!(check(&s, &json!(40), "limit").is_none());
        assert!(check(&s, &json!(40.0), "limit").is_none());
        assert_eq!(check(&s, &json!(0), "limit").unwrap(), "limit: 0 is out of its bounds");
        assert_eq!(check(&s, &json!(1.5), "limit").unwrap(), "limit: not a whole number");
        let e = json!({ "enum": ["a", 1] });
        assert!(check(&e, &json!(1.0), "x").is_none());
        assert!(check(&e, &json!("b"), "x").is_some());
    }
}
