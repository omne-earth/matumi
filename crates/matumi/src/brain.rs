//! The brain: a hosted model that talks with the visitor and changes the world by changing its code. It acts
//! through two tools, the same every request (abilities.rs): abilities() says what it can do, do({ability, verb,
//! predicate}) does it — the world changed, a change taken back, the world looked at; a core's language read (the
//! corpus, on need: a topic at a time, each staying in the conversation once read) and what a core made looked
//! into; the inventory listed, shown, and added to. Its first prompt is small: whose the world is and how to bear
//! itself, the world's language, what abilities() gives, the inventory's catalogue, each core's own short
//! description of its language. The world's engine reads every change against the inventory, and each thing and
//! aspect added or changed is made by its core before it is applied: an error, with where, is the answer and
//! nothing changes; else the plan is, and the file is the world's.
//!
//! What is the browser's — a thing made by its core, a change drawn, the model asked, the view moved — is the host's:
//! functions the shim hands the core, each answering at once or with a Promise, awaited here.

use crate::abilities::{self, System};
use crate::{Problem, World};
use js_sys::{Array, Function, JSON, Map as JsMap, Object, Promise, Reflect, Uint8Array};
use serde_json::{Map, Value, json};
use std::cell::RefCell;
use std::collections::HashSet;
use std::rc::Rc;
use wasm_bindgen::JsCast;
use wasm_bindgen::prelude::*;
use wasm_bindgen_futures::{JsFuture, future_to_promise};

const ASPECT_ORDER: [&str; 7] = ["land", "water", "cliffs", "roads", "snow", "growth", "sky"];
const CODE: &str = "The world's code now (";

// --- between the core and the host --------------------------------------------------------------------------------

fn to_js(v: &Value) -> JsValue {
    JSON::parse(&v.to_string()).unwrap_or(JsValue::NULL)
}
fn from_js(v: &JsValue) -> Value {
    if v.is_undefined() || v.is_null() {
        return Value::Null;
    }
    JSON::stringify(v).ok().and_then(|s| s.as_string()).and_then(|s| serde_json::from_str(&s).ok()).unwrap_or(Value::Null)
}
fn get(o: &JsValue, k: &str) -> JsValue {
    Reflect::get(o, &JsValue::from_str(k)).unwrap_or(JsValue::UNDEFINED)
}
fn func(o: &JsValue, k: &str) -> Option<Function> {
    get(o, k).dyn_into::<Function>().ok()
}
fn call(f: &Function, args: &[JsValue]) -> Result<JsValue, JsValue> {
    let a = Array::new();
    for x in args {
        a.push(x);
    }
    f.apply(&JsValue::NULL, &a)
}
// (what a host's function gave: at once, or a Promise's)
async fn settle(v: JsValue) -> Result<JsValue, JsValue> {
    if v.is_instance_of::<Promise>() { JsFuture::from(Promise::from(v)).await } else { Ok(v) }
}
async fn call_settled(f: &Function, args: &[JsValue]) -> Result<JsValue, JsValue> {
    settle(call(f, args)?).await
}
// (what went wrong, said: an Error's message, else as it is)
fn said_of(e: &JsValue) -> String {
    if let Some(m) = get(e, "message").as_string() {
        return m;
    }
    e.as_string().unwrap_or_else(|| from_js(e).to_string())
}
// (JSON as JSON.stringify(v, null, 1) says it: a space a level)
fn pretty1(v: &Value) -> String {
    use serde::Serialize;
    let mut out = vec![];
    let mut ser = serde_json::Serializer::with_formatter(&mut out, serde_json::ser::PrettyFormatter::with_indent(b" "));
    let _ = v.serialize(&mut ser);
    String::from_utf8(out).unwrap_or_default()
}
// (a number as JSON.stringify says it: a whole one without its point)
fn num(x: f64) -> Value {
    if x.fract() == 0.0 && x.abs() < 9e15 { json!(x as i64) } else { json!(x) }
}
fn now() -> f64 {
    js_sys::Date::now()
}
fn prob(p: Problem) -> String {
    format!("{}: {}", p.file, p.message)
}
fn clip(s: &str, n: usize) -> String {
    s.chars().take(n).collect()
}
// (a number as JS's toFixed says it: rounded half away from zero)
fn fixed(x: f64, n: usize) -> String {
    let p = 10f64.powi(n as i32);
    format!("{:.*}", n, (x * p).round() / p)
}
fn s(v: &Value) -> &str {
    v.as_str().unwrap_or("")
}
fn truthy_str(v: &Value) -> bool {
    v.as_str().is_some_and(|s| !s.is_empty())
}
/// Bytes as base64 (a picture in a data URL).
pub fn base64(b: &[u8]) -> String {
    const T: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let mut out = String::with_capacity(b.len().div_ceil(3) * 4);
    for c in b.chunks(3) {
        let n = (c[0] as u32) << 16 | (*c.get(1).unwrap_or(&0) as u32) << 8 | *c.get(2).unwrap_or(&0) as u32;
        out.push(T[(n >> 18) as usize & 63] as char);
        out.push(T[(n >> 12) as usize & 63] as char);
        out.push(if c.len() > 1 { T[(n >> 6) as usize & 63] as char } else { '=' });
        out.push(if c.len() > 2 { T[n as usize & 63] as char } else { '=' });
    }
    out
}

// --- the world's text ----------------------------------------------------------------------------------------------

/// Edits applied to a text, all or none: the new text, or what went wrong.
pub fn edited(text: &str, edits: &[Value]) -> Result<String, String> {
    let mut out = text.to_string();
    for (i, e) in edits.iter().enumerate() {
        let (old, new) = (s(&e["old"]), s(&e["new"]));
        if old.is_empty() {
            out = format!("{}\n\n{}\n", out.trim_end(), new.trim());
            continue;
        }
        let Some(at) = out.find(old) else { return Err(format!("edit {}: its old text is not in the file (copy it exactly)", i + 1)) };
        // (found again past its first character: more than once)
        let next = out[at..].char_indices().nth(1).map(|(k, _)| at + k).unwrap_or(out.len());
        if out[next..].contains(old) {
            return Err(format!("edit {}: its old text is in the file more than once (take more of it)", i + 1));
        }
        out = format!("{}{}{}", &out[..at], new, &out[at + old.len()..]);
    }
    Ok(out)
}

/// A block of a world's code, as written: from its opening line — `thing "name" {`, `land "name" {` — to the "}" that
/// closes it at the line's start.
/// Every block of a world's code by its head (`kind "name"`), read in one pass: the first of each head, from its
/// line to the first "}" after it — as block_of finds one, for a world's thousands at once.
pub fn blocks_of(text: &str) -> std::collections::HashMap<String, String> {
    let lines: Vec<&str> = text.split('\n').collect();
    let closes: Vec<usize> = lines.iter().enumerate().filter(|(_, l)| **l == "}").map(|(i, _)| i).collect();
    let mut out = std::collections::HashMap::new();
    for (i, l) in lines.iter().enumerate() {
        if !l.trim_end().ends_with('{') {
            continue;
        }
        let Some(sp) = l.find(" \"") else { continue };
        let Some(q) = l[sp + 2..].find('"') else { continue };
        let head = &l[..sp + 2 + q + 1];
        if out.contains_key(head) {
            continue;
        }
        let k = closes.partition_point(|&c| c <= i);
        if let Some(&end) = closes.get(k) {
            out.insert(head.to_string(), lines[i..=end].join("\n"));
        }
    }
    out
}

pub fn block_of(text: &str, kind: &str, name: &str) -> Option<String> {
    let lines: Vec<&str> = text.split('\n').collect();
    let head = format!("{kind} \"{name}\"");
    let at = lines.iter().position(|l| l.starts_with(&head) && l.trim_end().ends_with('{'))?;
    let end = lines.iter().enumerate().position(|(i, l)| i > at && *l == "}")?;
    Some(lines[at..=end].join("\n"))
}

/// The inventory's catalogue, said: each worldlet and worldlike a line — its kind, its name, its core, what it is,
/// its inputs with their defaults (an input's values, when they are many, its first few and how many).
pub fn catalog_says(catalog: &Value) -> String {
    catalog
        .as_array()
        .into_iter()
        .flatten()
        .map(|w| {
            let inputs = w["inputs"]
                .as_array()
                .into_iter()
                .flatten()
                .map(|i| {
                    let opts = match i["options"].as_array() {
                        Some(o) if !o.is_empty() => {
                            if o.len() > 12 {
                                let first = Value::Array(o[..12].to_vec()).to_string();
                                format!(", one of {}, … {} in all]", &first[..first.len() - 1], o.len())
                            } else {
                                format!(", one of {}", Value::Array(o.clone()))
                            }
                        }
                        _ => String::new(),
                    };
                    let about = s(&i["about"]);
                    format!("{} (default {}{}{})", s(&i["name"]), i["default"], if about.is_empty() { String::new() } else { format!(", {about}") }, opts)
                })
                .collect::<Vec<_>>()
                .join("; ");
            let aspect = if truthy_str(&w["aspect"]) { format!("{}, ", s(&w["aspect"])) } else { String::new() };
            format!("- {} \"{}\" ({}{}): {}{}", s(&w["kind"]), s(&w["name"]), aspect, s(&w["core"]), s(&w["about"]), if inputs.is_empty() { String::new() } else { format!(". Inputs: {inputs}") })
        })
        .collect::<Vec<_>>()
        .join("\n")
}

// (a name of lower-case letters, digits and hyphens, a letter first, 2 to 40 long)
fn a_name(s: &str) -> bool {
    let b = s.as_bytes();
    (2..=40).contains(&b.len()) && b[0].is_ascii_lowercase() && b.iter().all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || *c == b'-')
}
fn a_kept_file(s: &str) -> bool {
    s.strip_prefix("kept-").and_then(|r| r.strip_suffix(".hcl")).is_some_and(|m| !m.is_empty() && m.bytes().all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || c == b'-'))
}
fn a_file(s: &str) -> bool {
    !s.is_empty() && s.bytes().all(|c| c.is_ascii_alphanumeric() || c == b'_' || c == b'.' || c == b'-')
}

// --- the brain's state and its host --------------------------------------------------------------------------------

struct St {
    file: String,
    text: String,
    inventory: String,
    made: World,
    made_v: Value,
    version: u32,
    changes: Vec<Vec<String>>,
    past: Vec<String>,
    ahead: Vec<String>,
    line: Vec<Vec<String>>,
    kept: Vec<Value>,
    seen: Option<String>,
    known: bool,
    unseen: bool,
    gestures: Vec<String>,
    bodies: Option<Vec<String>>,
    read: HashSet<String>,
}

#[derive(Default)]
struct Host {
    makes: Option<Function>,
    makes_aspect: Option<Function>,
    changed: Option<Function>,
    kept: Option<Function>,
    sees: Option<Function>,
    sizes: Option<JsMap>,
    pictures: Option<Array>,
    inspects: Option<Function>,
    body: JsValue,
    opens: Option<Function>,
    worlds: Vec<Value>,
    landmarks: Option<Function>,
    goes: Option<Function>,
    marks: Option<Function>,
}

/// The brain: the world held by the engine, the mind's verbs over it, the first prompt, a turn. Its host the shim's.
#[wasm_bindgen]
pub struct Brain {
    st: Rc<RefCell<St>>,
    host: Rc<RefCell<Host>>,
    sys: Rc<System>,
    cards: Rc<Value>,
}

fn read(st: &St, text: &str, inv: &str) -> Result<(World, Value), String> {
    let files = crate::files_of(inv).map_err(prob)?;
    let invm = crate::inventory(&files).map_err(prob)?;
    let w = crate::resolve(&st.file, text, &invm).map_err(prob)?;
    let v = serde_json::to_value(&w).map_err(|e| e.to_string())?;
    checked(st, w, v)
}
/// A world read elsewhere (a worker's: the engine's answer, as resolveWorld gives it, for this very text, file and
/// inventory) taken as read here would have: where it was not read whole, nothing — read here then, its error its own.
fn read_given(st: &St, answer: &str) -> Option<Result<(World, Value), String>> {
    let a: Value = serde_json::from_str(answer).ok()?;
    if a["ok"] != Value::Bool(true) {
        return None;
    }
    let v = a.get("value")?.clone();
    let w: World = serde_json::from_value(v.clone()).ok()?;
    Some(checked(st, w, v))
}
/// What a world read must be beside the engine's rules: its avatar's gesture and body hers.
fn checked(st: &St, w: World, v: Value) -> Result<(World, Value), String> {
    if let Some(av) = &w.avatar {
        if let Some(g) = &av.gesture
            && !st.gestures.contains(g)
        {
            return Err(format!("avatar \"{}\".gesture: no gesture {} (yours: {})", av.name, g, st.gestures.join(", ")));
        }
        if let Some(b) = &st.bodies
            && !b.contains(&av.body)
        {
            return Err(format!("avatar \"{}\".body: no body {} here", av.name, av.body));
        }
    }
    Ok((w, v))
}
fn catalog_of(inv: &str) -> Result<Value, String> {
    let files = crate::files_of(inv).map_err(prob)?;
    Ok(crate::catalog(&crate::inventory(&files).map_err(prob)?))
}

// (a thing's size kept by its name, as the page's map holds them)
fn sizes_of(host: &Host) -> JsMap {
    host.sizes.clone().unwrap_or_default()
}

/// A text made the world's: read whole by the engine, planned, each thing and aspect it adds or changes made by its
/// core; applied only then. Its answer, for the model.
async fn apply(st: &Rc<RefCell<St>>, host: &Rc<RefCell<Host>>, next: String) -> Result<Value, JsValue> {
    apply_read(st, host, next, None).await
}
async fn apply_read(st: &Rc<RefCell<St>>, host: &Rc<RefCell<Host>>, next: String, given: Option<String>) -> Result<Value, JsValue> {
    let (made2, made2_v, plan_v, before_v) = {
        let s0 = st.borrow();
        let inv = s0.inventory.clone();
        match given.as_deref().and_then(|a| read_given(&s0, a)).unwrap_or_else(|| read(&s0, &next, &inv)) {
            Err(e) => return Ok(json!({ "ok": false, "answer": format!("not applied: {e}. The world's code is unchanged.") })),
            Ok((w, v)) => {
                let plan = crate::plan(&s0.made, &w);
                (w, v, serde_json::to_value(&plan).unwrap_or(json!([])), s0.made_v.clone())
            }
        }
    };
    let plan = plan_v.as_array().cloned().unwrap_or_default();
    let (makes, makes_aspect, changed_fn, sizes, pictures) = {
        let h = host.borrow();
        (h.makes.clone(), h.makes_aspect.clone(), h.changed.clone(), sizes_of(&h), h.pictures.clone())
    };
    // each thing added, or changed in what it is, made by its core first: what it says, the answer; what it made
    // said back (its size, its parts) and, where the core draws it, shown
    let mut made: Vec<(String, bool, Value, String)> = vec![]; // (name, aspect, size, report)
    let mut shown: Vec<(String, JsValue)> = vec![];
    // (each thing of the world by its name, the first of a name: looked up, not searched for, a city's thousands)
    let mut thing_of: std::collections::HashMap<&str, &Value> = std::collections::HashMap::new();
    for x in made2_v["things"].as_array().into_iter().flatten() {
        if let Some(n) = x["name"].as_str() {
            thing_of.entry(n).or_insert(x);
        }
    }
    if let Some(makes) = &makes {
        for c in &plan {
            let changed = c["changed"].as_array().cloned().unwrap_or_default();
            if s(&c["kind"]) != "thing" || s(&c["op"]) == "-" || (s(&c["op"]) == "~" && !changed.iter().any(|f| matches!(s(f), "worldlet" | "with" | "pipe"))) {
                continue;
            }
            let Some(t) = c["name"].as_str().and_then(|n| thing_of.get(n)).map(|x| (*x).clone()) else { continue };
            let own = !truthy_str(&t["worldlet"]);
            let o = Object::new();
            let _ = Reflect::set(&o, &"picture".into(), &JsValue::from_bool(own));
            match call_settled(makes, &[to_js(&t), o.into()]).await {
                Err(err) => {
                    return Ok(json!({ "ok": false, "core": if own { t["core"].clone() } else { Value::Null },
                        "answer": format!("not applied: thing \"{}\" ({}): {}. The world's code is unchanged.", s(&t["name"]), s(&t["core"]), clip(&said_of(&err), 4000)) }));
                }
                Ok(got) => {
                    let png = get(&got, "png");
                    if png.is_instance_of::<Uint8Array>() {
                        shown.push((s(&t["name"]).to_string(), png));
                    }
                    made.push((s(&t["name"]).to_string(), false, from_js(&get(&got, "size")), get(&got, "report").as_string().unwrap_or_else(|| "made".into())));
                }
            }
        }
    }
    // (and each aspect added or changed — or lying on one that was — made by its core, in their order: the land
    // first; what it says, the answer)
    if let Some(makes_aspect) = &makes_aspect {
        let mut leaned = false;
        let aspects = made2_v["aspects"].clone();
        for kind in ASPECT_ORDER {
            let a = aspects.as_array().and_then(|x| x.iter().find(|a| s(&a["aspect"]) == kind)).cloned();
            let named = plan.iter().any(|c| s(&c["kind"]) == kind && s(&c["op"]) != "-");
            let Some(a) = a else { continue };
            if !(named || (leaned && kind != "sky")) {
                continue;
            }
            if kind != "sky" {
                leaned = true;
            }
            match call_settled(makes_aspect, &[to_js(&a), to_js(&aspects)]).await {
                Err(err) => {
                    return Ok(json!({ "ok": false, "core": if truthy_str(&a["worldlike"]) { Value::Null } else { json!("rootcause") },
                        "answer": format!("not applied: {} \"{}\" ({}): {}. The world's code is unchanged.", kind, s(&a["name"]), if truthy_str(&a["worldlike"]) { s(&a["worldlike"]) } else { "its own pipe" }, clip(&said_of(&err), 4000)) }));
                }
                Ok(got) => {
                    if named {
                        let size = from_js(&get(&got, "size"));
                        let report = match size.as_array() {
                            Some(z) if z.len() >= 3 => format!("{} × {} m across, {} m from its lowest to its highest", fixed(z[0].as_f64().unwrap_or(0.0), 0), fixed(z[1].as_f64().unwrap_or(0.0), 0), fixed(z[2].as_f64().unwrap_or(0.0), 1)),
                            _ => format!("the sun at {}°", from_js(&get(&got, "sky"))["sun"]["elevation_deg"].as_f64().unwrap_or(0.0).round()),
                        };
                        made.push((format!("{} \"{}\"", kind, s(&a["name"])), true, Value::Null, report));
                    }
                }
            }
        }
    }
    for (n, aspect, size, _) in &made {
        if !aspect && size.is_array() {
            sizes.set(&JsValue::from_str(n), &to_js(size));
        }
    }
    for c in &plan {
        if s(&c["kind"]) == "thing" && s(&c["op"]) == "-" {
            sizes.delete(&JsValue::from_str(s(&c["name"])));
        }
    }
    if let Some(p) = &pictures {
        for (name, png) in &shown {
            let o = Object::new();
            let _ = Reflect::set(&o, &"name".into(), &JsValue::from_str(name));
            let _ = Reflect::set(&o, &"png".into(), png);
            p.push(&o);
        }
    }
    let lines: Vec<String> = plan
        .iter()
        .map(|c| {
            let changed = c["changed"].as_array().map(|a| a.iter().map(|f| s(f).to_string()).collect::<Vec<_>>()).unwrap_or_default();
            format!("{} {} \"{}\"{}", s(&c["op"]), s(&c["kind"]), s(&c["name"]), if changed.is_empty() { String::new() } else { format!(" ({})", changed.join(", ")) })
        })
        .collect();
    if let Some(f) = &changed_fn {
        call(f, &[to_js(&before_v), to_js(&made2_v), to_js(&plan_v)])?;
    }
    let (before, text, known) = {
        let mut s0 = st.borrow_mut();
        let before = std::mem::replace(&mut s0.text, next);
        s0.made = made2;
        s0.made_v = made2_v;
        s0.version += 1;
        s0.changes.push(lines.clone());
        (before, s0.text.clone(), s0.known)
    };
    let said = made.iter().map(|(n, aspect, _, r)| format!("{}: {}", if *aspect { n.clone() } else { format!("thing \"{n}\"") }, r)).collect::<Vec<_>>().join("\n");
    // (the world's code after it: whole, while the world is small; else what changed alone — each block added or
    // changed as its code now is, each taken away named — the rest as she has it)
    const SMALL: usize = 16384;
    let bytes = text.len();
    let after = if bytes <= SMALL {
        format!("\nThe world's code is now:\n{text}")
    } else {
        let all = blocks_of(&text);
        let blocks: Vec<String> = plan.iter().filter(|c| s(&c["op"]) != "-").filter_map(|c| all.get(&format!("{} \"{}\"", s(&c["kind"]), s(&c["name"]))).cloned()).collect();
        let gone: Vec<String> = plan.iter().filter(|c| s(&c["op"]) == "-").map(|c| format!("{} \"{}\"", s(&c["kind"]), s(&c["name"]))).collect();
        format!(
            "{}{}\n(The rest of the world's code is as it was — {} KB whole{}.)",
            if blocks.is_empty() { String::new() } else { format!("\nWhat changed, its code as it now is:\n{}", blocks.join("\n\n")) },
            if gone.is_empty() { String::new() } else { format!("\nTaken away: {}.", gone.join(", ")) },
            (bytes as f64 / 1024.0).round(),
            if known { ", in your memory" } else { "; not in your memory: more than this brain holds" }
        )
    };
    let shown_names = shown.iter().map(|(n, _)| format!("\"{n}\"")).collect::<Vec<_>>().join(", ");
    Ok(json!({ "ok": true, "plan": lines, "made": said, "before": before,
        "answer": format!("applied. Plan: {}.{}{}{}", if lines.is_empty() { "nothing changed".to_string() } else { lines.join("; ") },
            if said.is_empty() { String::new() } else { format!("\nMade:\n{said}") },
            if shown.is_empty() { String::new() } else { format!("\n(shown to you next: {shown_names})") }, after) }))
}

fn ok_of(r: &Value) -> bool {
    r["ok"] == Value::Bool(true)
}
fn without_applied(r: &Value) -> String {
    s(&r["answer"]).strip_prefix("applied. ").unwrap_or(s(&r["answer"])).to_string()
}

async fn change(st: &Rc<RefCell<St>>, host: &Rc<RefCell<Host>>, edits: &[Value]) -> Result<Value, JsValue> {
    let text = st.borrow().text.clone();
    let next = match edited(&text, edits) {
        Err(e) => return Ok(json!({ "ok": false, "answer": format!("not applied: {e}. The world's code is unchanged.") })),
        Ok(t) => t,
    };
    let r = apply(st, host, next).await?;
    // (a change made: one more to take back; what was taken back before it can be made again no longer)
    if ok_of(&r) {
        let mut s0 = st.borrow_mut();
        s0.past.push(s(&r["before"]).to_string());
        let keep = s0.past.len() - 1;
        s0.line.truncate(keep);
        s0.line.push(r["plan"].as_array().map(|a| a.iter().map(|x| s(x).to_string()).collect()).unwrap_or_default());
        s0.ahead.clear();
    }
    Ok(r)
}
async fn undo(st: &Rc<RefCell<St>>, host: &Rc<RefCell<Host>>) -> Result<Value, JsValue> {
    let Some(was) = st.borrow_mut().past.pop() else { return Ok(json!({ "ok": false, "answer": "nothing to take back: no change stands to be taken back" })) };
    let r = apply(st, host, was.clone()).await?;
    if !ok_of(&r) {
        st.borrow_mut().past.push(was);
        return Ok(r);
    }
    st.borrow_mut().ahead.push(s(&r["before"]).to_string());
    let mut r2 = r.clone();
    r2["answer"] = json!(format!("taken back. {}", without_applied(&r)));
    Ok(r2)
}
async fn redo(st: &Rc<RefCell<St>>, host: &Rc<RefCell<Host>>) -> Result<Value, JsValue> {
    let Some(next) = st.borrow_mut().ahead.pop() else { return Ok(json!({ "ok": false, "answer": "nothing to make again: no change has been taken back since the last one made" })) };
    let r = apply(st, host, next.clone()).await?;
    if !ok_of(&r) {
        st.borrow_mut().ahead.push(next);
        return Ok(r);
    }
    st.borrow_mut().past.push(s(&r["before"]).to_string());
    let mut r2 = r.clone();
    r2["answer"] = json!(format!("made again. {}", without_applied(&r)));
    Ok(r2)
}
fn history(st: &St) -> Value {
    if st.line.is_empty() {
        return json!({ "ok": true, "answer": "no change has been made yet." });
    }
    let lines = st
        .line
        .iter()
        .enumerate()
        .map(|(i, plan)| {
            format!("{}. {}{}", i + 1, if plan.is_empty() { "nothing changed".to_string() } else { plan.join("; ") }, if i + 1 == st.past.len() { "   <- the world stands here" } else if i >= st.past.len() { "   (taken back)" } else { "" })
        })
        .collect::<Vec<_>>()
        .join("\n");
    json!({ "ok": true, "answer": format!("{lines}\n{}; {}.",
        if st.past.is_empty() { "nothing to undo".to_string() } else { format!("undo takes back change {}", st.past.len()) },
        if st.ahead.is_empty() { "nothing to redo".to_string() } else { format!("redo makes change {} again", st.past.len() + 1) }) })
}
fn bundle(st: &St) -> Value {
    json!({ "format": "world", "version": 1, "file": st.file, "world": st.text,
        "kept": st.kept.iter().map(|k| json!({ "name": k["name"], "file": k["file"], "text": k["text"], "about": k["about"], "core": k["core"] })).collect::<Vec<_>>() })
}
/// A world opened from a file's (bundle's): its kept worldlets taken into the inventory, its code read whole by the
/// engine and made the world's as a change is — or what is wrong with it, and nothing changed. What could be taken
/// back or made again begins anew.
/// The inventory a world's file would be read with: this world's, its own kept worldlets added (as open adds them).
fn inventory_with(st: &St, b: &Value) -> String {
    let mut inv: Map<String, Value> = serde_json::from_str(&st.inventory).unwrap_or_default();
    for k in b["kept"].as_array().into_iter().flatten().filter(|k| a_kept_file(s(&k["file"])) && k["text"].is_string()) {
        inv.insert(s(&k["file"]).to_string(), k["text"].clone());
    }
    Value::Object(inv).to_string()
}
async fn open(st: &Rc<RefCell<St>>, host: &Rc<RefCell<Host>>, b: Value, given: Option<String>) -> Result<Value, JsValue> {
    if s(&b["format"]) != "world" || !b["world"].is_string() {
        return Ok(json!({ "ok": false, "answer": "not a world's file (its format is not \"world\")" }));
    }
    let coming: Vec<Value> = b["kept"].as_array().into_iter().flatten().filter(|k| a_kept_file(s(&k["file"])) && k["text"].is_string()).cloned().collect();
    let (had, had_kept) = {
        let s0 = st.borrow();
        (s0.inventory.clone(), s0.kept.clone())
    };
    let mut inv: Map<String, Value> = serde_json::from_str(&had).unwrap_or_default();
    for k in &coming {
        inv.insert(s(&k["file"]).to_string(), k["text"].clone());
    }
    let next_inv = Value::Object(inv).to_string();
    if let Err(e) = catalog_of(&next_inv) {
        return Ok(json!({ "ok": false, "answer": format!("its kept worldlets: {e}") }));
    }
    {
        let mut s0 = st.borrow_mut();
        s0.inventory = next_inv;
        let mut kept: Vec<Value> = had_kept.iter().filter(|h| !coming.iter().any(|k| k["file"] == h["file"])).cloned().collect();
        kept.extend(coming.iter().map(|k| {
            let file = s(&k["file"]);
            json!({ "name": k.get("name").filter(|n| n.is_string()).cloned().unwrap_or_else(|| json!(file.trim_start_matches("kept-").trim_end_matches(".hcl"))),
                "file": file, "text": k["text"], "about": k.get("about").filter(|a| a.is_string()).cloned().unwrap_or(json!("")),
                "core": k.get("core").filter(|c| c.is_string()).cloned().unwrap_or(json!("sculta")) })
        }));
        s0.kept = kept;
    }
    let r = apply_read(st, host, s(&b["world"]).to_string(), given).await?;
    if !ok_of(&r) {
        let mut s0 = st.borrow_mut();
        s0.inventory = had;
        s0.kept = had_kept;
        return Ok(r);
    }
    let kept_now = {
        let mut s0 = st.borrow_mut();
        if a_file(s(&b["file"])) {
            s0.file = s(&b["file"]).to_string();
        }
        s0.past.clear();
        s0.ahead.clear();
        s0.line.clear();
        Value::Array(s0.kept.clone())
    };
    let (kept_fn, pictures) = {
        let h = host.borrow();
        (h.kept.clone(), h.pictures.clone())
    };
    if let Some(p) = pictures {
        p.splice(0, p.length(), &JsValue::UNDEFINED);
        p.set_length(0);
    }
    if let Some(f) = kept_fn {
        call(&f, &[to_js(&kept_now)])?;
    }
    let mut r2 = r.clone();
    r2["answer"] = json!(format!("opened. {}", without_applied(&r)));
    Ok(r2)
}
/// world look: what stands in the world now, as facts.
fn look(st: &St, host: &Host) -> Value {
    let m = &st.made_v;
    let seen = host.sees.as_ref().and_then(|f| call(f, &[]).ok()).map(|v| from_js(&v)).unwrap_or(json!({}));
    let sizes = sizes_of(host);
    let things: Vec<Value> = m["things"]
        .as_array()
        .into_iter()
        .flatten()
        .map(|t| {
            let name = s(&t["name"]);
            let mut o = Map::new();
            o.insert("name".into(), json!(name));
            o.insert("is".into(), json!(if truthy_str(&t["worldlet"]) { s(&t["worldlet"]).to_string() } else { format!("its own ({})", s(&t["core"])) }));
            o.insert("at".into(), t["at"].clone());
            if let Some(h) = seen.get("heights").and_then(|h| h.get(name)) {
                o.insert("stands_at_height".into(), h.clone());
            }
            o.insert("turn".into(), t["turn"].clone());
            if truthy_str(&t["on"]) {
                o.insert("on".into(), t["on"].clone());
            }
            if let Some(sc) = t["scale"].as_f64()
                && sc != 1.0
            {
                o.insert("scale".into(), json!(sc));
            }
            o.insert("state".into(), if t["state"].is_string() { t["state"].clone() } else { json!("created") });
            let z = from_js(&sizes.get(&JsValue::from_str(name)));
            if let Some(z) = z.as_array() {
                o.insert("size_w_d_h".into(), Value::Array(z.iter().map(|x| num((x.as_f64().unwrap_or(0.0) * 100.0).round() / 100.0)).collect()));
            }
            Value::Object(o)
        })
        .collect();
    let aspects: Vec<Value> = m["aspects"]
        .as_array()
        .into_iter()
        .flatten()
        .map(|a| {
            let mut o = Map::new();
            o.insert("aspect".into(), a["aspect"].clone());
            o.insert("name".into(), a["name"].clone());
            o.insert("is".into(), json!(if truthy_str(&a["worldlike"]) { s(&a["worldlike"]) } else { "its own pipe" }));
            if a["with"].as_object().is_some_and(|w| !w.is_empty()) {
                o.insert("with".into(), a["with"].clone());
            }
            Value::Object(o)
        })
        .collect();
    let mut o = Map::new();
    let empty = things.is_empty() && aspects.is_empty();
    o.insert("things".into(), Value::Array(things));
    o.insert("aspects".into(), Value::Array(aspects));
    if !m["sky"].is_null() {
        o.insert("sky".into(), m["sky"].clone());
    }
    if !m["ground"].is_null() {
        o.insert("ground".into(), m["ground"].clone());
    }
    if let Some(l) = seen.get("land").filter(|l| !l.is_null()) {
        o.insert("land".into(), l.clone());
    }
    if empty {
        o.insert("empty".into(), json!("nothing made yet: the grid alone, no sky"));
    }
    if let Some(v) = seen.get("view").filter(|v| !v.is_null()) {
        o.insert("visitor_view".into(), v.clone());
    }
    json!({ "ok": true, "answer": Value::Object(o).to_string() })
}
/// (a worldlet or a worldlike made with its defaults by the engine: its pipe as written, its inputs filled in)
fn pipe_of(st: &St, w: &Value, catalog: &Value) -> Option<String> {
    let land = catalog.as_array()?.iter().find(|x| s(&x["kind"]) == "worldlike" && s(&x["aspect"]) == "land");
    let src = if s(&w["kind"]) == "worldlet" {
        format!("thing \"x\" {{ worldlet = \"{}\" }}\n", s(&w["name"]))
    } else {
        let lead = match land {
            Some(l) if s(&w["aspect"]) != "land" && s(&w["aspect"]) != "sky" => format!("land \"l\" {{ worldlike = \"{}\" }}\n", s(&l["name"])),
            _ => String::new(),
        };
        format!("{lead}{} \"x\" {{ worldlike = \"{}\" }}\n", s(&w["aspect"]), s(&w["name"]))
    };
    let files = crate::files_of(&st.inventory).ok()?;
    let invm = crate::inventory(&files).ok()?;
    let v = serde_json::to_value(crate::resolve("show.hcl", &src, &invm).ok()?).ok()?;
    if s(&w["kind"]) == "worldlet" {
        v["things"].get(0).and_then(|t| t["pipe"].as_str()).map(String::from)
    } else {
        v["aspects"].as_array()?.iter().find(|a| a["aspect"] == w["aspect"]).and_then(|a| a["pipe"].as_str()).map(String::from)
    }
}
fn show(st: &St, names: &[String]) -> Value {
    let catalog = match catalog_of(&st.inventory) {
        Ok(c) => c,
        Err(e) => return json!({ "ok": false, "answer": e }),
    };
    let all: Vec<&Value> = catalog.as_array().into_iter().flatten().collect();
    let unknown: Vec<&String> = names.iter().filter(|n| !all.iter().any(|w| s(&w["name"]) == n.as_str())).collect();
    if !unknown.is_empty() {
        return json!({ "ok": false, "answer": format!("inventory show: not in the inventory: {} (it has: {})", unknown.iter().map(|s| s.as_str()).collect::<Vec<_>>().join(", "), all.iter().map(|w| s(&w["name"])).collect::<Vec<_>>().join(", ")) });
    }
    let parts: Vec<String> = names
        .iter()
        .map(|n| {
            let w = all.iter().find(|x| s(&x["name"]) == n.as_str()).unwrap();
            let pipe = pipe_of(st, w, &catalog);
            let inputs = w["inputs"]
                .as_array()
                .into_iter()
                .flatten()
                .map(|i| {
                    let about = s(&i["about"]);
                    let opts = i["options"].as_array().filter(|o| !o.is_empty()).map(|o| format!("\n      one of: {}", o.iter().map(|x| x.to_string()).collect::<Vec<_>>().join(", "))).unwrap_or_default();
                    format!("  {} = {}{}{}", s(&i["name"]), i["default"], if about.is_empty() { String::new() } else { format!("   # {about}") }, opts)
                })
                .collect::<Vec<_>>()
                .join("\n");
            let aspect = if truthy_str(&w["aspect"]) { format!("{}, ", s(&w["aspect"])) } else { String::new() };
            format!(
                "{} \"{}\" ({}{}): {}\n{}{}",
                s(&w["kind"]),
                s(&w["name"]),
                aspect,
                s(&w["core"]),
                s(&w["about"]),
                if inputs.is_empty() { "it has no inputs\n".to_string() } else { format!("its inputs, each with its default:\n{inputs}\n") },
                pipe.map(|p| format!("its pipe, its defaults filled in:\n{}", p.trim())).unwrap_or_default()
            )
        })
        .collect();
    json!({ "ok": true, "note": names.join(", "), "answer": parts.join("\n\n") })
}
/// inventory keep: a thing of its own kept as a worldlet — its pipe as written, with no inputs — and from then on
/// the inventory's: the engine reads the inventory with it, and the world again, before it is taken.
fn keep(st: &mut St, host: &Host, thing: &str, as_: &str, about: &str) -> Value {
    let Some(t) = st.made_v["things"].as_array().and_then(|a| a.iter().find(|x| s(&x["name"]) == thing)).cloned() else {
        let have = st.made_v["things"].as_array().into_iter().flatten().map(|x| s(&x["name"])).collect::<Vec<_>>().join(", ");
        return json!({ "ok": false, "answer": format!("inventory keep: no thing \"{thing}\" in the world (it has: {have})") });
    };
    if truthy_str(&t["worldlet"]) {
        return json!({ "ok": false, "answer": format!("inventory keep: thing \"{thing}\" is the inventory's \"{}\" already: keep a thing with a pipe of its own", s(&t["worldlet"])) });
    }
    if !a_name(as_) {
        return json!({ "ok": false, "answer": format!("inventory keep: as: a name of lower-case letters, digits and hyphens, a letter first, at most 40 (not \"{as_}\")") });
    }
    if catalog_of(&st.inventory).ok().and_then(|c| c.as_array().cloned()).unwrap_or_default().iter().any(|w| s(&w["name"]) == as_) {
        return json!({ "ok": false, "answer": format!("inventory keep: the inventory has a \"{as_}\" already: another name") });
    }
    // (its pipe in a worldlet's file: a template's marks in it said plainly, its heredoc's end a word it does not hold)
    let plain = |x: &str| x.replace("${", "$${").replace("%{", "%%{");
    let pipe = s(&t["pipe"]).trim_end().to_string();
    let lines: Vec<&str> = pipe.split('\n').collect();
    let mut end = "PIPE".to_string();
    let mut i = 1;
    while lines.iter().any(|l| l.trim() == end) {
        end = format!("PIPE_{i}");
        i += 1;
    }
    let said: String = about.split_whitespace().collect::<Vec<_>>().join(" ").chars().take(240).collect();
    let text = format!(
        "# Kept by the brain: thing \"{thing}\" of {}, as it wrote it.\n\nworldlet {} {{\n  about  = {}\n  core   = {}\n  export = {}\n  pipe = <<{end}\n{}\n{end}\n}}\n",
        st.file,
        json!(as_),
        json!(plain(&said)),
        json!(s(&t["core"])),
        t["export"],
        plain(&lines.join("\n"))
    );
    let name = format!("kept-{as_}.hcl");
    let mut inv: Map<String, Value> = serde_json::from_str(&st.inventory).unwrap_or_default();
    inv.insert(name.clone(), json!(text));
    let next = Value::Object(inv).to_string();
    if let Err(e) = catalog_of(&next) {
        return json!({ "ok": false, "answer": format!("inventory keep: not kept: {e}") });
    }
    if let Err(e) = read(st, &st.text.clone(), &next) {
        return json!({ "ok": false, "answer": format!("inventory keep: not kept: {e}") });
    }
    st.inventory = next;
    st.kept.push(json!({ "name": as_, "file": name, "text": text, "about": said, "core": t["core"] }));
    if let Some(f) = &host.kept {
        let _ = call(f, &[to_js(&Value::Array(st.kept.clone()))]);
    }
    json!({ "ok": true, "note": as_, "answer": format!("kept: worldlet \"{as_}\" ({}): {said}. Any thing may now name it: thing \"<name>\" {{ worldlet = \"{as_}\" at = [x, z] }} — its size, turn and place the thing's own (scale, turn, at).", s(&t["core"])) })
}

// --- the mind --------------------------------------------------------------------------------------------------------

fn topics(cards: &Value, ability: &str) -> Value {
    Value::Array(cards[ability].as_array().into_iter().flatten().filter(|c| c["always"] != Value::Bool(true)).map(|c| json!({ "topic": c["topic"], "about": c["about"], "tokens": num((s(&c["text"]).encode_utf16().count() as f64 / 3.3).round()) })).collect())
}
fn world_names(host: &Host) -> Vec<String> {
    host.worlds.iter().map(|w| if w.is_string() { s(w).to_string() } else { s(&w["name"]).to_string() }).collect()
}
fn more_of(cards: &Value, host: &Host) -> impl Fn(&str, &str) -> Option<Map<String, Value>> + use<> {
    let cards = cards.clone();
    let names = world_names(host);
    move |ability: &str, verb: &str| {
        let mut m = Map::new();
        if verb == "learn" {
            m.insert("topics".into(), topics(&cards, ability));
        } else if ability == "world" && verb == "open" {
            m.insert("worlds".into(), json!(names));
        } else {
            return None;
        }
        Some(m)
    }
}
// (a name said loosely: lower case, "the" before it let go, what is not a letter or a digit let go — any letter of
// another script kept)
fn key(x: &str) -> String {
    let l = x.to_lowercase();
    let l = l.strip_prefix("the").filter(|r| r.starts_with(char::is_whitespace)).map(|r| r.trim_start().to_string()).unwrap_or(l);
    l.chars().filter(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || (*c as u32) >= 0xc0).collect()
}
/// A place said: "x,z"; else a landmark, its name said loosely — the closest name first, then one that holds what
/// was said; else a thing of the world by its name.
fn place_of(said: &str, landmarks: &[Value], things: &[Value]) -> Option<Value> {
    let xz: Vec<&str> = said.split(',').map(str::trim).collect();
    if xz.len() == 2
        && let (Ok(x), Ok(z)) = (xz[0].parse::<f64>(), xz[1].parse::<f64>())
    {
        return Some(json!({ "name": format!("{}, {}", xz[0], xz[1]), "at": [x, z] }));
    }
    let k = key(said);
    let l = landmarks.iter().find(|x| key(s(&x["name"])) == k || key(s(&x["local"])) == k).or_else(|| landmarks.iter().find(|x| !k.is_empty() && (key(s(&x["name"])).contains(&k) || key(s(&x["local"])).contains(&k))));
    if let Some(l) = l {
        return Some(json!({ "name": l["name"], "at": l["at"], "thing": if l["thing"].is_null() { Value::Null } else { l["thing"].clone() }, "local": if l["local"].is_null() { Value::Null } else { l["local"].clone() }, "kind": if l["kind"].is_null() { Value::Null } else { l["kind"].clone() } }));
    }
    let t = things.iter().find(|x| key(s(&x["name"])) == k).or_else(|| things.iter().find(|x| !k.is_empty() && key(s(&x["name"])).contains(&k)))?;
    if t["at"].is_null() {
        return None;
    }
    Some(json!({ "name": t["name"], "at": t["at"], "thing": t["name"], "kind": format!("thing:{}", if truthy_str(&t["worldlet"]) { s(&t["worldlet"]) } else { s(&t["core"]) }) }))
}

async fn do_verb(brain: (Rc<RefCell<St>>, Rc<RefCell<Host>>, Rc<System>, Rc<Value>), input: Value) -> Result<Value, JsValue> {
    let (st, host, sys, cards) = brain;
    let more = more_of(&cards, &host.borrow());
    let (ability, verb, p) = match abilities::resolve(&sys, &input, &more) {
        Err(e) => return Ok(json!({ "ok": false, "answer": e })),
        Ok(x) => x,
    };
    let done = run_verb(&st, &host, &cards, &ability, &verb, &p).await?;
    let mut d = done;
    d["ability"] = json!(ability);
    d["verb"] = json!(verb);
    Ok(d)
}

async fn run_verb(st: &Rc<RefCell<St>>, host: &Rc<RefCell<Host>>, cards: &Value, ability: &str, verb: &str, p: &Value) -> Result<Value, JsValue> {
    let landmarks = || -> Vec<Value> { host.borrow().landmarks.as_ref().and_then(|f| call(f, &[]).ok()).map(|v| from_js(&v)).and_then(|v| v.as_array().cloned()).unwrap_or_default() };
    let things = || -> Vec<Value> { st.borrow().made_v["things"].as_array().cloned().unwrap_or_default() };
    let topics_said = |a: &str| topics(cards, a).as_array().into_iter().flatten().map(|t| s(&t["topic"]).to_string()).collect::<Vec<_>>().join(", ");
    // (a change its core refused: where the language is to be read)
    let pointed = |r: Value| -> Value {
        if ok_of(&r) || !truthy_str(&r["core"]) {
            return r;
        }
        let core = s(&r["core"]).to_string();
        let mut r2 = r.clone();
        r2["answer"] = json!(format!("{}\n(the language, to read: do {core} learn — its topics: {})", s(&r["answer"]), topics_said(&core)));
        r2
    };
    Ok(match (ability, verb) {
        ("world", "change") => {
            let edits = p["edits"].as_array().cloned().unwrap_or_default();
            pointed(change(st, host, &edits).await?)
        }
        ("world", "undo") => undo(st, host).await?,
        ("world", "redo") => redo(st, host).await?,
        ("world", "history") => history(&st.borrow()),
        ("world", "look") => look(&st.borrow(), &host.borrow()),
        ("world", "landmarks") => {
            let mut all = landmarks();
            if all.is_empty() {
                let t = things();
                let names = t.iter().take(60).map(|x| s(&x["name"])).collect::<Vec<_>>().join(", ");
                return Ok(json!({ "ok": true, "note": "none", "answer": format!("no landmarks are known of this world{}", if t.is_empty() { String::new() } else { format!(" — its things: {names}{}", if t.len() > 60 { ", …" } else { "" }) }) }));
            }
            let kind = s(&p["kind"]).to_string();
            if !kind.is_empty() {
                all.retain(|l| s(&l["kind"]) == kind || s(&l["kind"]).starts_with(&kind));
            }
            if let Some(near) = p["near"].as_str() {
                let Some(pl) = place_of(near, &landmarks(), &things()) else { return Ok(json!({ "ok": false, "answer": format!("world landmarks: no place \"{near}\" (a landmark's or a thing's name, or \"x,z\")") })) };
                let (px, pz) = (pl["at"][0].as_f64().unwrap_or(0.0), pl["at"][1].as_f64().unwrap_or(0.0));
                for l in all.iter_mut() {
                    let d = ((l["at"][0].as_f64().unwrap_or(0.0) - px).hypot(l["at"][1].as_f64().unwrap_or(0.0) - pz)).round();
                    l["away_m"] = num(d);
                }
                all.sort_by(|a, b| a["away_m"].as_f64().partial_cmp(&b["away_m"].as_f64()).unwrap_or(std::cmp::Ordering::Equal));
            }
            let limit = p["limit"].as_u64().unwrap_or(40) as usize;
            json!({ "ok": true, "note": format!("{} of {}", limit.min(all.len()), all.len()),
                "answer": if all.is_empty() { format!("none{}", if kind.is_empty() { String::new() } else { format!(" of the kind {kind}") }) } else { Value::Array(all.into_iter().take(limit).collect()).to_string() } })
        }
        ("world", "go") => {
            let to = s(&p["to"]);
            let Some(pl) = place_of(to, &landmarks(), &things()) else { return Ok(json!({ "ok": false, "answer": format!("world go: no place \"{to}\" (a landmark's or a thing's name, or \"x,z\"; world landmarks lists them)") })) };
            let goes = host.borrow().goes.clone();
            match goes {
                None => json!({ "ok": false, "answer": "world go: the view is not moved here" }),
                Some(f) => from_js(&call_settled(&f, &[to_js(&pl)]).await?),
            }
        }
        ("world", "highlight") => {
            let marks = host.borrow().marks.clone();
            let Some(f) = marks else { return Ok(json!({ "ok": false, "answer": "world highlight: nothing is marked here" })) };
            let to = p["to"].as_str().unwrap_or("");
            if p["clear"] == Value::Bool(true) || to.is_empty() {
                from_js(&call_settled(&f, &[JsValue::NULL]).await?)
            } else {
                match place_of(to, &landmarks(), &things()) {
                    None => json!({ "ok": false, "answer": format!("world highlight: no place \"{to}\" (a landmark's or a thing's name, or \"x,z\"; world landmarks lists them)") }),
                    Some(pl) => from_js(&call_settled(&f, &[to_js(&pl)]).await?),
                }
            }
        }
        ("world", "list") => {
            let h = host.borrow();
            let held: Vec<Value> = h
                .worlds
                .iter()
                .map(|w| {
                    if w.is_string() {
                        return json!({ "name": w });
                    }
                    let mut o = Map::new();
                    o.insert("name".into(), w["name"].clone());
                    if truthy_str(&w["about"]) {
                        o.insert("about".into(), w["about"].clone());
                    }
                    if let Some(b) = w["bytes"].as_f64().filter(|b| *b > 0.0) {
                        o.insert("code".into(), json!(format!("{} KB", fixed(b / 1024.0, 0))));
                    }
                    if let Some(l) = w["landmarks"].as_u64().filter(|l| *l > 0) {
                        o.insert("landmarks".into(), json!(l));
                    }
                    Value::Object(o)
                })
                .collect();
            json!({ "ok": true, "note": format!("{}", held.len()), "answer": if held.is_empty() { "no worlds here".to_string() } else { Value::Array(held).to_string() } })
        }
        // (a name said loosely — "new york", "NewYork" — taken for the world it means)
        ("world", "open") => {
            let (names, opens) = {
                let h = host.borrow();
                (world_names(&h), h.opens.clone())
            };
            let k = |x: &str| x.to_lowercase().chars().filter(|c| c.is_ascii_alphanumeric()).collect::<String>();
            let name = s(&p["name"]);
            let Some(it) = names.iter().find(|w| k(w) == k(name)).cloned() else { return Ok(json!({ "ok": false, "answer": format!("world open: no world \"{name}\" here (there are: {})", if names.is_empty() { "none".to_string() } else { names.join(", ") }) })) };
            match opens {
                None => json!({ "ok": false, "answer": "world open: worlds are not opened here" }),
                Some(f) => from_js(&call_settled(&f, &[JsValue::from_str(&it)]).await?),
            }
        }
        ("avatar", "gesture") => {
            let body = host.borrow().body.clone();
            if body.is_undefined() || body.is_null() {
                return Ok(json!({ "ok": false, "answer": "avatar gesture: you have no body here" }));
            }
            let mine: Vec<String> = from_js(&get(&body, "gestures")).as_array().into_iter().flatten().map(|g| s(g).to_string()).filter(|g| !g.starts_with("walk")).collect();
            let g = s(&p["gesture"]);
            if !mine.iter().any(|x| x == g) {
                return Ok(json!({ "ok": false, "answer": format!("avatar gesture: no gesture {g} (yours: {})", mine.join(", ")) }));
            }
            if let Some(f) = func(&body, "gesture") {
                let _ = f.call1(&body, &JsValue::from_str(g));
            }
            json!({ "ok": true, "note": g, "answer": format!("made: {g}, once.") })
        }
        ("avatar", "mood") => {
            let body = host.borrow().body.clone();
            if body.is_undefined() || body.is_null() {
                return Ok(json!({ "ok": false, "answer": "avatar mood: you have no body here" }));
            }
            let m = s(&p["mood"]);
            if let Some(f) = func(&body, "mood") {
                let _ = f.call1(&body, &JsValue::from_str(m));
            }
            json!({ "ok": true, "note": m, "answer": format!("your face: {m}.") })
        }
        ("sculta" | "rootcause", "learn") => {
            let have = cards[ability].as_array().cloned().unwrap_or_default();
            let asked: Vec<String> = p["topics"].as_array().into_iter().flatten().map(|t| s(t).to_string()).collect();
            let unknown: Vec<&String> = asked.iter().filter(|t| !have.iter().any(|c| s(&c["topic"]) == t.as_str())).collect();
            if !unknown.is_empty() {
                return Ok(json!({ "ok": false, "answer": format!("{ability} learn: no topic {} (its topics: {})", unknown.iter().map(|s| s.as_str()).collect::<Vec<_>>().join(", "), have.iter().map(|c| s(&c["topic"])).collect::<Vec<_>>().join(", ")) }));
            }
            let mut s0 = st.borrow_mut();
            let parts: Vec<String> = asked
                .iter()
                .map(|t| {
                    let c = have.iter().find(|x| s(&x["topic"]) == t.as_str()).unwrap();
                    let k = format!("{ability}/{t}");
                    let always = c["always"] == Value::Bool(true);
                    if always || s0.read.contains(&k) {
                        return format!("=== {ability}: {t} — you have it already ({}) ===", if always { "it was given you first" } else { "read above, in this conversation" });
                    }
                    s0.read.insert(k);
                    format!("=== {ability}: {t} — {} ===\n{}", s(&c["about"]), s(&c["text"]).trim())
                })
                .collect();
            json!({ "ok": true, "note": asked.join(", "), "answer": parts.join("\n\n") })
        }
        ("sculta", "inspect") => {
            let thing = s(&p["thing"]);
            let t = things().into_iter().find(|x| s(&x["name"]) == thing);
            let Some(t) = t.filter(|t| s(&t["core"]) == "sculta") else {
                let mine = things().iter().filter(|x| s(&x["core"]) == "sculta").map(|x| s(&x["name"]).to_string()).collect::<Vec<_>>();
                return Ok(json!({ "ok": false, "answer": format!("sculta inspect: no thing \"{thing}\" of its core in the world (it has: {})", if mine.is_empty() { "none".to_string() } else { mine.join(", ") }) }));
            };
            let (makes, pictures) = {
                let h = host.borrow();
                (h.makes.clone(), h.pictures.clone())
            };
            let Some(makes) = makes else { return Ok(json!({ "ok": false, "answer": "sculta inspect: its core is not here" })) };
            let o = Object::new();
            let _ = Reflect::set(&o, &"picture".into(), &JsValue::TRUE);
            match call_settled(&makes, &[to_js(&t), o.into()]).await {
                Err(err) => json!({ "ok": false, "answer": format!("sculta inspect: thing \"{thing}\": {}", clip(&said_of(&err), 4000)) }),
                Ok(got) => {
                    let png = get(&got, "png");
                    let has = png.is_instance_of::<Uint8Array>();
                    if has && let Some(p) = &pictures {
                        let pic = Object::new();
                        let _ = Reflect::set(&pic, &"name".into(), &JsValue::from_str(thing));
                        let _ = Reflect::set(&pic, &"png".into(), &png);
                        p.push(&pic);
                    }
                    json!({ "ok": true, "note": thing, "answer": format!("thing \"{thing}\": {}{}\nits pipe:\n{}", get(&got, "report").as_string().unwrap_or_else(|| "made".into()), if has { "\n(shown to you next)" } else { "" }, s(&t["pipe"]).trim()) })
                }
            }
        }
        ("rootcause", "inspect") => {
            let of = s(&p["of"]);
            let detail = p["detail"].clone();
            let made = st.borrow().made_v.clone();
            let aspect = made["aspects"].as_array().and_then(|a| a.iter().find(|x| s(&x["aspect"]) == of)).cloned();
            let thing = made["things"].as_array().and_then(|a| a.iter().find(|x| s(&x["name"]) == of && s(&x["core"]) == "rootcause")).cloned();
            if aspect.is_none() && thing.is_none() {
                let asp = made["aspects"].as_array().into_iter().flatten().map(|a| s(&a["aspect"]).to_string()).collect::<Vec<_>>();
                let th = made["things"].as_array().into_iter().flatten().filter(|x| s(&x["core"]) == "rootcause").map(|x| s(&x["name"]).to_string()).collect::<Vec<_>>();
                return Ok(json!({ "ok": false, "answer": format!("rootcause inspect: no aspect or thing \"{of}\" of its core in the world (aspects: {}; things: {})", if asp.is_empty() { "none".into() } else { asp.join(", ") }, if th.is_empty() { "none".into() } else { th.join(", ") }) }));
            }
            let inspects = host.borrow().inspects.clone();
            let Some(f) = inspects else { return Ok(json!({ "ok": false, "answer": "rootcause inspect: its core is not here" })) };
            let arg = match &aspect {
                Some(a) => json!({ "aspect": a, "all": made["aspects"] }),
                None => json!({ "thing": thing }),
            };
            match call_settled(&f, &[to_js(&arg), to_js(&detail)]).await {
                Err(err) => json!({ "ok": false, "answer": format!("rootcause inspect: {of}: {}", clip(&said_of(&err), 2000)) }),
                Ok(v) => json!({ "ok": true, "note": format!("{of}: {}", detail.as_str().unwrap_or(&detail.to_string())), "answer": clip(&from_js(&v).to_string(), 12000) }),
            }
        }
        ("inventory", "list") => match catalog_of(&st.borrow().inventory) {
            Ok(c) => json!({ "ok": true, "answer": catalog_says(&c) }),
            Err(e) => json!({ "ok": false, "answer": e }),
        },
        ("inventory", "show") => {
            let names: Vec<String> = p["names"].as_array().into_iter().flatten().map(|n| s(n).to_string()).collect();
            show(&st.borrow(), &names)
        }
        ("inventory", "keep") => {
            let h = host.borrow();
            keep(&mut st.borrow_mut(), &h, s(&p["thing"]), s(&p["as"]), &match &p["about"] { Value::String(a) => a.clone(), v => v.to_string() })
        }
        _ => json!({ "ok": false, "answer": format!("{ability} {verb}: not done here") }),
    })
}

/// One turn: what the visitor said, answered — the model asked, each call it makes done and its answer given back,
/// until it speaks without acting (at most `rounds` times).
///
/// The world's code comes to her whole whenever the world has changed but by her — first, opened, a file the visitor
/// opened — with what is known of it (its .info: its map, its landmarks); then any copy of it she held before is let
/// go. A world larger than her brain holds (`window`, tokens: its code more than half of it) comes as what is known
/// of it and what it holds alone. Else a line: how many things, and whether its code is in her memory as it is.
async fn turn(brain: (Rc<RefCell<St>>, Rc<RefCell<Host>>, Rc<System>, Rc<Value>), o: JsValue) -> Result<Value, JsValue> {
    let (st, host, sys, cards) = brain.clone();
    let ask = func(&o, "ask").ok_or_else(|| JsValue::from_str("turn: no ask"))?;
    let heard = func(&o, "heard");
    let counted = func(&o, "counted");
    let called = func(&o, "called");
    let said = get(&o, "said").as_string().unwrap_or_default();
    let prompt = get(&o, "prompt").as_string().unwrap_or_default();
    let key_ = get(&o, "key").as_string().unwrap_or_else(|| "matumi".into());
    let effort = get(&o, "effort").as_string().unwrap_or_else(|| "medium".into());
    let rounds = get(&o, "rounds").as_f64().map(|r| r as usize).unwrap_or(16);
    let info = from_js(&get(&o, "info"));
    let window = get(&o, "window").as_f64().filter(|w| *w > 0.0);
    let mut history: Vec<Value> = from_js(&get(&o, "history")).as_array().cloned().unwrap_or_default();

    // (about how many tokens its code is: world code runs near three characters a token)
    let fits = |text: &str| window.is_none_or(|w| (text.len() as f64 / 3.0) <= w / 2.0);
    let (fresh, file, text, m0, known) = {
        let mut s0 = st.borrow_mut();
        let fresh = s0.seen.as_deref() != Some(s0.text.as_str());
        if fresh {
            s0.known = fits(&s0.text);
        }
        (fresh, s0.file.clone(), s0.text.clone(), s0.made_v.clone(), s0.known)
    };
    let let_go = |m: &mut Value, note: &str| {
        let Some(c) = m["content"].as_str() else { return };
        if !c.starts_with(CODE) {
            return;
        }
        if m["role"] == "user" {
            if let Some(i) = c.find("\nThe visitor says: ") {
                m["content"] = json!(format!("({note})\nThe visitor says: {}", &c[i + "\nThe visitor says: ".len()..]));
            }
        } else if m["role"] == "tool" {
            m["content"] = json!(format!("({note})"));
        }
    };
    if fresh {
        for m in history.iter_mut() {
            let_go(m, "The world's code as it was then: let go — the world has changed since.");
        }
    }
    let kb = (text.len() as f64 / 1024.0).round();
    let mut holds = Map::new();
    holds.insert("things".into(), json!(m0["things"].as_array().map(|a| a.len()).unwrap_or(0)));
    holds.insert("aspects".into(), Value::Array(m0["aspects"].as_array().into_iter().flatten().map(|a| a["aspect"].clone()).collect()));
    if !m0["sky"].is_null() {
        holds.insert("sky".into(), json!(true));
    }
    holds.insert("code".into(), json!(format!("{kb} KB")));
    let holds = Value::Object(holds);
    let known_of = if info.is_object() {
        let mut k = info.as_object().cloned().unwrap();
        let marks = k.remove("landmarks").and_then(|l| l.as_array().cloned()).unwrap_or_default();
        k.insert("landmarks".into(), json!(marks.len()));
        if !marks.is_empty() {
            k.insert("the_first".into(), Value::Array(marks.iter().take(12).map(|l| l["name"].clone()).collect()));
        }
        Some(Value::Object(k))
    } else {
        None
    };
    let memory = if known { "its code is in your memory, as it is".to_string() } else { format!("its code is not in your memory ({kb} KB: more than this brain holds)") };
    let things_n = m0["things"].as_array().map(|a| a.len()).unwrap_or(0);
    let what = |k: &Value| format!("What is known of it:\n{}\n", pretty1(k));
    let user = json!({ "role": "user", "content": if fresh && known {
        format!("{CODE}{file}, {kb} KB, {things_n} things):\n{text}\n{}world look, world landmarks and world go tell and show you its parts.\nThe visitor says: {said}",
            known_of.as_ref().map(what).unwrap_or_default())
    } else if fresh {
        format!("The world now ({file}) — what is known of it:\n{}\n{}{memory}; world look, world landmarks and world go tell and show you its parts.\nThe visitor says: {said}",
            pretty1(&known_of.clone().unwrap_or_else(|| json!({ "file": file, "holds": holds }))),
            if known_of.is_some() { format!("It holds: {holds}\n") } else { String::new() })
    } else {
        format!("(The world: {things_n} things; {memory}.)\nThe visitor says: {said}")
    } });
    let mut messages: Vec<Value> = vec![json!({ "role": "system", "content": prompt })];
    messages.extend(history);
    messages.push(user);
    let tools = abilities::specs(&sys);
    let mut says: Vec<String> = vec![];
    let (mut tried, mut did, mut times, mut usage) = (vec![], vec![], vec![], vec![]);
    let mut cut = false;
    for _ in 0..rounds {
        let t = now();
        let said0 = says.join(" ");
        let body = json!({ "messages": messages, "tools": tools, "reasoning_effort": effort, "max_tokens": 64000, "prompt_cache_key": key_,
            "stream": true, "stream_options": { "include_usage": true } });
        // (its words as they come, told on with the turn's before them)
        let heard2 = heard.clone();
        let on_words = Closure::<dyn FnMut(JsValue)>::new(move |w: JsValue| {
            if let Some(h) = &heard2 {
                let words = w.as_string().unwrap_or_default();
                let _ = h.call1(&JsValue::NULL, &JsValue::from_str(format!("{said0} {words}").trim()));
            }
        });
        let d = from_js(&call_settled(&ask, &[to_js(&body), on_words.as_ref().clone()]).await?);
        drop(on_words);
        times.push(num((now() - t).round()));
        // (what the service counted, as it said it: the prompt, how much of it cached, the thinking, the answer, all it holds)
        let u = &d["usage"];
        let count = if d["counted"].is_object() {
            d["counted"].clone()
        } else {
            json!({ "prompt": u["prompt_tokens"], "cached": num(u["prompt_tokens_details"]["cached_tokens"].as_f64().unwrap_or(0.0)), "reasoning": num(u["completion_tokens_details"]["reasoning_tokens"].as_f64().unwrap_or(0.0)), "out": u["completion_tokens"],
                "held": if u["prompt_tokens"].is_null() { Value::Null } else { num(u["prompt_tokens"].as_f64().unwrap_or(0.0) + u["completion_tokens"].as_f64().unwrap_or(0.0)) } })
        };
        usage.push(count.clone());
        if let Some(f) = &counted {
            let _ = f.call1(&JsValue::NULL, &to_js(&count));
        }
        let m = d["choices"][0]["message"].clone();
        if !m.is_object() {
            return Err(JsValue::from(js_sys::Error::new(&format!("the brain answered nothing: {}", clip(&d.to_string(), 300)))));
        }
        let calls = m["tool_calls"].as_array().cloned().unwrap_or_default();
        let content = m["content"].as_str().unwrap_or("").to_string();
        // (it ran out of room before it said or did anything: said so, not taken for an answer)
        if s(&d["choices"][0]["finish_reason"]) == "length" && content.is_empty() && calls.is_empty() {
            cut = true;
            break;
        }
        messages.push(m.clone());
        // (a round's words whole: told so, to be said to their end at once — what it does next may take long)
        if !content.is_empty() {
            says.push(content);
            if let Some(h) = &heard {
                let _ = h.call2(&JsValue::NULL, &JsValue::from_str(says.join(" ").trim()), &JsValue::TRUE);
            }
        }
        if calls.is_empty() {
            break;
        }
        for c in calls {
            let name = s(&c["function"]["name"]).to_string();
            let args: Value = serde_json::from_str(c["function"]["arguments"].as_str().filter(|a| !a.is_empty()).unwrap_or("{}")).unwrap_or(Value::Null);
            let began = now();
            let id = c["id"].clone();
            if let Some(f) = &called {
                let _ = f.call1(&JsValue::NULL, &to_js(&json!({ "id": id, "tool": name, "ability": args["ability"].as_str().unwrap_or(""), "verb": args["verb"].as_str().unwrap_or(""), "args": args, "working": true })));
            }
            let r2 = if name == abilities::ABILITIES {
                let more = more_of(&cards, &host.borrow());
                json!({ "ok": true, "ability": abilities::ABILITIES, "verb": "", "answer": abilities::abilities_of(&sys, &more).to_string() })
            } else if name != abilities::DO {
                json!({ "ok": false, "answer": format!("no tool {name}: the tools are {} and {}", abilities::ABILITIES, abilities::DO) })
            } else if args.is_null() {
                json!({ "ok": false, "answer": "not done: its arguments are not JSON" })
            } else {
                do_verb(brain.clone(), args.clone()).await?
            };
            let ability = r2["ability"].as_str().or(args["ability"].as_str()).unwrap_or(&name).to_string();
            let verb = r2["verb"].as_str().or(args["verb"].as_str()).unwrap_or("").to_string();
            if ability == "world" && matches!(verb.as_str(), "change" | "undo" | "redo") {
                tried.push(json!({ "edits": args["predicate"]["edits"], "ok": r2["ok"], "plan": r2["plan"], "made": r2["made"],
                    "answer": if ok_of(&r2) { json!(format!("applied: {}", r2["plan"].as_array().map(|a| a.iter().map(|x| s(x).to_string()).collect::<Vec<_>>().join("; ")).unwrap_or_default())) } else { r2["answer"].clone() } }));
            }
            did.push(json!({ "ability": ability, "verb": verb, "ok": r2["ok"], "note": r2["note"].as_str().unwrap_or("") }));
            if let Some(f) = &called {
                let _ = f.call1(&JsValue::NULL, &to_js(&json!({ "id": id, "tool": name, "ability": if name == abilities::ABILITIES { "".to_string() } else { ability.clone() }, "verb": verb, "args": args, "ok": r2["ok"], "answer": r2["answer"], "ms": num((now() - began).round()) })));
            }
            // (a world she opened: its code given her at once, in the open's own answer — every copy before let go —
            // so she reads and changes it in the same turn; one larger than her brain holds, what the page said alone)
            let mut content = r2["answer"].clone();
            if ability == "world" && verb == "open" && ok_of(&r2) {
                let (file2, text2) = {
                    let s0 = st.borrow();
                    (s0.file.clone(), s0.text.clone())
                };
                if fits(&text2) {
                    for m in messages.iter_mut() {
                        let_go(m, "The world's code as it was then: let go — another world was opened since.");
                    }
                    let n = st.borrow().made_v["things"].as_array().map(|a| a.len()).unwrap_or(0);
                    content = json!(format!("{CODE}{file2}, {} KB, {n} things):\n{text2}\n({})", (text2.len() as f64 / 1024.0).round(), s(&r2["answer"])));
                    let mut s0 = st.borrow_mut();
                    s0.unseen = false;
                    s0.known = true;
                }
            }
            messages.push(json!({ "role": "tool", "tool_call_id": id, "content": content }));
        }
        // (what it made, shown: each sculta thing from four sides, after the tools' answers)
        let pictures = host.borrow().pictures.clone();
        if let Some(p) = pictures
            && p.length() > 0
        {
            let shown: Vec<JsValue> = p.iter().collect();
            p.set_length(0);
            let mut content = vec![json!({ "type": "text", "text": format!("What you made, drawn from four sides (front, right, top, iso): {}. Look: if it is not what you meant, mend it.", shown.iter().map(|x| format!("\"{}\"", get(x, "name").as_string().unwrap_or_default())).collect::<Vec<_>>().join(", ")) })];
            for x in &shown {
                let png = Uint8Array::new(&get(x, "png")).to_vec();
                content.push(json!({ "type": "image_url", "image_url": { "url": format!("data:image/png;base64,{}", base64(&png)) } }));
            }
            messages.push(json!({ "role": "user", "content": content }));
        }
    }
    // (the world as she has it told at the turn's end, her own changes in it — but a world she opened, of which she
    // has been told nothing yet: told with the next turn)
    {
        let mut s0 = st.borrow_mut();
        s0.seen = if s0.unseen { None } else { Some(s0.text.clone()) };
        if s0.unseen {
            s0.known = false;
        }
        s0.unseen = false;
    }
    Ok(json!({ "says": says, "tried": tried, "did": did, "times": times, "usage": usage, "cut": cut, "history": messages[1..].to_vec() }))
}

// --- the shim's: the brain made, asked, its world read ---------------------------------------------------------------

fn promise<F>(f: F) -> Promise
where
    F: std::future::Future<Output = Result<Value, JsValue>> + 'static,
{
    future_to_promise(async move { f.await.map(|v| JsValue::from_str(&v.to_string())) })
}

#[wasm_bindgen]
impl Brain {
    /// The brain over a world: { file, text, inventory (its files as JSON), gestures, bodies, makes, makesAspect,
    /// changed, kept, sees, sizes (a Map), pictures (an Array) }. Throws what the engine says of the world.
    #[wasm_bindgen(constructor)]
    pub fn new(o: JsValue) -> Result<Brain, JsValue> {
        let gestures: Vec<String> = from_js(&get(&o, "gestures")).as_array().into_iter().flatten().map(|g| s(g).to_string()).collect();
        let bodies: Option<Vec<String>> = from_js(&get(&o, "bodies")).as_array().map(|a| a.iter().map(|g| s(g).to_string()).collect());
        let mut st = St {
            file: get(&o, "file").as_string().unwrap_or_default(),
            text: get(&o, "text").as_string().unwrap_or_default(),
            inventory: get(&o, "inventory").as_string().unwrap_or_else(|| "{}".into()),
            made: World::default(),
            made_v: Value::Null,
            version: 0,
            changes: vec![],
            past: vec![],
            ahead: vec![],
            line: vec![],
            kept: vec![],
            seen: None,
            known: false,
            unseen: false,
            gestures,
            bodies,
            read: HashSet::new(),
        };
        let (w, v) = read(&st, &st.text.clone(), &st.inventory.clone()).map_err(|e| JsValue::from(js_sys::Error::new(&e)))?;
        st.made = w;
        st.made_v = v;
        let host = Host {
            makes: func(&o, "makes"),
            makes_aspect: func(&o, "makesAspect"),
            changed: func(&o, "changed"),
            kept: func(&o, "kept"),
            sees: func(&o, "sees"),
            sizes: get(&o, "sizes").dyn_into::<JsMap>().ok(),
            pictures: get(&o, "pictures").dyn_into::<Array>().ok(),
            ..Default::default()
        };
        Ok(Brain { st: Rc::new(RefCell::new(st)), host: Rc::new(RefCell::new(host)), sys: Rc::new(abilities::system()), cards: Rc::new(serde_json::from_str(abilities::CARDS).unwrap_or(json!({}))) })
    }
    /// The mind's own: { makes, inspects, body, opens, worlds, landmarks, goes, marks }.
    #[wasm_bindgen(js_name = setMind)]
    pub fn set_mind(&self, o: JsValue) {
        let mut h = self.host.borrow_mut();
        if let Some(f) = func(&o, "makes") {
            h.makes = Some(f);
        }
        h.inspects = func(&o, "inspects");
        h.body = get(&o, "body");
        h.opens = func(&o, "opens");
        h.worlds = from_js(&get(&o, "worlds")).as_array().cloned().unwrap_or_default();
        h.landmarks = func(&o, "landmarks");
        h.goes = func(&o, "goes");
        h.marks = func(&o, "marks");
    }
    fn parts(&self) -> (Rc<RefCell<St>>, Rc<RefCell<Host>>, Rc<System>, Rc<Value>) {
        (self.st.clone(), self.host.clone(), self.sys.clone(), self.cards.clone())
    }
    #[wasm_bindgen(getter)]
    pub fn text(&self) -> String {
        self.st.borrow().text.clone()
    }
    #[wasm_bindgen(getter)]
    pub fn file(&self) -> String {
        self.st.borrow().file.clone()
    }
    #[wasm_bindgen(getter)]
    pub fn inventory(&self) -> String {
        self.st.borrow().inventory.clone()
    }
    /// How many times the world has changed: what the shim keeps its read of `made` by.
    #[wasm_bindgen(getter)]
    pub fn version(&self) -> u32 {
        self.st.borrow().version
    }
    #[wasm_bindgen(js_name = madeJson)]
    pub fn made_json(&self) -> String {
        self.st.borrow().made_v.to_string()
    }
    #[wasm_bindgen(js_name = keptJson)]
    pub fn kept_json(&self) -> String {
        Value::Array(self.st.borrow().kept.clone()).to_string()
    }
    #[wasm_bindgen(js_name = changesJson)]
    pub fn changes_json(&self) -> String {
        json!(self.st.borrow().changes).to_string()
    }
    #[wasm_bindgen(getter)]
    pub fn seen(&self) -> Option<String> {
        self.st.borrow().seen.clone()
    }
    #[wasm_bindgen(setter)]
    pub fn set_seen(&self, v: Option<String>) {
        self.st.borrow_mut().seen = v;
    }
    #[wasm_bindgen(getter)]
    pub fn known(&self) -> bool {
        self.st.borrow().known
    }
    #[wasm_bindgen(setter)]
    pub fn set_known(&self, v: bool) {
        self.st.borrow_mut().known = v;
    }
    #[wasm_bindgen(getter)]
    pub fn unseen(&self) -> bool {
        self.st.borrow().unseen
    }
    #[wasm_bindgen(setter)]
    pub fn set_unseen(&self, v: bool) {
        self.st.borrow_mut().unseen = v;
    }
    /// The inventory's catalogue (JSON); throws what the engine says.
    #[wasm_bindgen(js_name = catalogJson)]
    pub fn catalog_json(&self) -> Result<String, JsValue> {
        catalog_of(&self.st.borrow().inventory).map(|c| c.to_string()).map_err(|e| JsValue::from(js_sys::Error::new(&e)))
    }
    #[wasm_bindgen(js_name = bundleJson)]
    pub fn bundle_json(&self) -> String {
        bundle(&self.st.borrow()).to_string()
    }
    /// A world's file opened (its bundle as JSON): a Promise of the answer (JSON).
    pub fn open(&self, b: &str) -> Promise {
        let (st, host, _, _) = self.parts();
        let b: Value = serde_json::from_str(b).unwrap_or(Value::Null);
        promise(async move { open(&st, &host, b, None).await })
    }
    /// A world's file opened, its world read elsewhere already (`read`: the engine's answer for its text, read with
    /// `inventoryWith` and this world's file name): a Promise of the answer, as open's.
    #[wasm_bindgen(js_name = openRead)]
    pub fn open_read(&self, b: &str, read: String) -> Promise {
        let (st, host, _, _) = self.parts();
        let b: Value = serde_json::from_str(b).unwrap_or(Value::Null);
        promise(async move { open(&st, &host, b, Some(read)).await })
    }
    /// The inventory a world's file (JSON) would be read with: this world's, its kept worldlets added.
    #[wasm_bindgen(js_name = inventoryWith)]
    pub fn inventory_with_js(&self, b: &str) -> String {
        let b: Value = serde_json::from_str(b).unwrap_or(Value::Null);
        inventory_with(&self.st.borrow(), &b)
    }
    /// The world changed (its edits as JSON): a Promise of the answer.
    pub fn change(&self, edits: &str) -> Promise {
        let (st, host, _, _) = self.parts();
        let e: Value = serde_json::from_str(edits).unwrap_or(json!([]));
        promise(async move { change(&st, &host, e.as_array().map(|a| a.as_slice()).unwrap_or(&[])).await })
    }
    pub fn undo(&self) -> Promise {
        let (st, host, _, _) = self.parts();
        promise(async move { undo(&st, &host).await })
    }
    pub fn redo(&self) -> Promise {
        let (st, host, _, _) = self.parts();
        promise(async move { redo(&st, &host).await })
    }
    #[wasm_bindgen(js_name = historyJson)]
    pub fn history_json(&self) -> String {
        history(&self.st.borrow()).to_string()
    }
    #[wasm_bindgen(js_name = lookJson)]
    pub fn look_json(&self) -> String {
        look(&self.st.borrow(), &self.host.borrow()).to_string()
    }
    /// The request's tools (JSON).
    #[wasm_bindgen(js_name = toolsJson)]
    pub fn tools_json(&self) -> String {
        abilities::specs(&self.sys).to_string()
    }
    /// What abilities() gives now (JSON).
    #[wasm_bindgen(js_name = abilitiesJson)]
    pub fn abilities_json(&self) -> String {
        let more = more_of(&self.cards, &self.host.borrow());
        abilities::abilities_of(&self.sys, &more).to_string()
    }
    /// do(): its input (JSON) checked, its verb done — a Promise of the answer (JSON).
    #[wasm_bindgen(js_name = do)]
    pub fn do_(&self, input: &str) -> Promise {
        let parts = self.parts();
        let input: Value = serde_json::from_str(input).unwrap_or(Value::Null);
        promise(async move { do_verb(parts, input).await })
    }
    /// The first prompt, the same bytes every turn: who she is (her name), the world's language, what abilities()
    /// gives, the inventory's catalogue, each core's own description of its language, her gestures.
    pub fn prompt(&self, name: &str, gestures: &str) -> Result<String, JsValue> {
        let gestures: Vec<String> = serde_json::from_str(gestures).unwrap_or_default();
        let always: Vec<String> = ["sculta", "rootcause"]
            .iter()
            .flat_map(|ability| {
                self.cards[*ability].as_array().cloned().unwrap_or_default().into_iter().filter(|c| c["always"] == Value::Bool(true)).map(move |c| format!("{} (more of it: do {ability} learn):\n{}", s(&c["about"]), s(&c["text"]).trim())).collect::<Vec<_>>()
            })
            .collect();
        let catalog = self.catalog_json()?;
        let catalog: Value = serde_json::from_str(&catalog).unwrap_or(json!([]));
        Ok(format!(
            "{}\n\n{}\n\nWhat abilities() gives now:\n{}\n\nThe inventory (the ready-made: name one in a thing or an aspect and it is made; do inventory show for one whole — every value its inputs may take, and its pipe as written):\n{}\n\n{}\n\nYour gestures (do avatar gesture): {}.",
            self.sys.prompt_self.trim().replace("{name}", name),
            self.sys.prompt_world.trim(),
            self.abilities_json(),
            catalog_says(&catalog),
            always.join("\n\n"),
            gestures.iter().filter(|g| !g.starts_with("walk")).cloned().collect::<Vec<_>>().join(", ")
        ))
    }
    /// One turn: { ask, said, prompt, history, key, heard, counted, called, info, rounds, effort } — a Promise of its
    /// answer (JSON: says, tried, did, times, usage, cut, history).
    pub fn turn(&self, o: JsValue) -> Promise {
        let parts = self.parts();
        promise(async move { turn(parts, o).await })
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn edits_apply_all_or_none() {
        let t = "a\nb\nc\n";
        assert_eq!(edited(t, &[json!({ "old": "b", "new": "B" })]).unwrap(), "a\nB\nc\n");
        assert!(edited(t, &[json!({ "old": "x", "new": "y" })]).unwrap_err().contains("not in the file"));
        assert!(edited("aa", &[json!({ "old": "a", "new": "b" })]).unwrap_err().contains("more than once"));
        assert_eq!(edited("a\n\n", &[json!({ "old": "", "new": " z " })]).unwrap(), "a\n\nz\n");
    }

    #[test]
    fn a_block_is_from_its_head_to_its_close() {
        let t = "sky \"d\" {\n  x = 1\n}\n\nthing \"a\" {\n  at = [0, 0]\n}\n";
        assert_eq!(block_of(t, "thing", "a").unwrap(), "thing \"a\" {\n  at = [0, 0]\n}");
        assert!(block_of(t, "thing", "b").is_none());
        let all = blocks_of(t);
        assert_eq!(all.get("thing \"a\"").cloned(), block_of(t, "thing", "a"));
        // (a world read elsewhere and sent as JSON is the world read here: every real world, whole)
        {
            let dir = format!("{}/inventory", env!("CARGO_MANIFEST_DIR"));
            let mut files = vec![];
            for kind in ["worldlets", "worldlikes"] {
                for e in std::fs::read_dir(format!("{dir}/{kind}")).unwrap() {
                    let p = e.unwrap().path();
                    files.push((p.file_name().unwrap().to_string_lossy().into_owned(), std::fs::read_to_string(&p).unwrap()));
                }
            }
            let inv = crate::inventory(&files).unwrap();
            for w in ["first", "valley", "kyoto", "new-york", "paris"] {
                let Ok(text) = std::fs::read_to_string(format!("{}/../../worlds/{w}.hcl", env!("CARGO_MANIFEST_DIR"))) else { continue };
                let here = crate::resolve(&format!("{w}.hcl"), &text, &inv).unwrap();
                let sent = serde_json::to_string(&serde_json::to_value(&here).unwrap()).unwrap();
                let there: crate::World = serde_json::from_value(serde_json::from_str(&sent).unwrap()).unwrap();
                assert!(there == here, "{w}: not the same world once sent");
            }
        }
        // (and over the real worlds, every block the same as block_of finds it)
        for w in ["first", "valley", "kyoto", "new-york", "paris"] {
            let Ok(text) = std::fs::read_to_string(format!("{}/../../worlds/{w}.hcl", env!("CARGO_MANIFEST_DIR"))) else { continue };
            let all = blocks_of(&text);
            // (a city's every 200th: the slow reading's own cost is its length again for each)
            let every = if text.len() > 100_000 { 200 } else { 1 };
            for (head, block) in all.iter().step_by(every) {
                let (kind, rest) = head.split_once(' ').unwrap();
                assert_eq!(Some(block.clone()), block_of(&text, kind, rest.trim_matches('"')), "{w}: {head}");
            }
            assert!(!all.is_empty() || text.trim().is_empty(), "{w}: no blocks");
        }
    }

    #[test]
    fn a_place_is_a_point_a_landmark_or_a_thing() {
        let marks = vec![json!({ "name": "Grand Central Terminal", "at": [1, 2], "kind": "tourism:attraction" }), json!({ "name": "Kiyomizu-dera", "local": "清水寺", "at": [3, 4] })];
        let things = vec![json!({ "name": "bench", "at": [5, 6], "worldlet": "bench" })];
        assert_eq!(place_of("10, -2", &marks, &things).unwrap()["at"], json!([10.0, -2.0]));
        assert_eq!(place_of("grand central", &marks, &things).unwrap()["name"], "Grand Central Terminal");
        assert_eq!(place_of("清水寺", &marks, &things).unwrap()["name"], "Kiyomizu-dera");
        assert_eq!(place_of("the bench", &marks, &things).unwrap()["thing"], "bench");
        assert!(place_of("nowhere", &marks, &things).is_none());
    }

    #[test]
    fn base64_is_as_btoa_says_it() {
        assert_eq!(base64(b""), "");
        assert_eq!(base64(b"f"), "Zg==");
        assert_eq!(base64(b"fo"), "Zm8=");
        assert_eq!(base64(b"foo"), "Zm9v");
        assert_eq!(base64(b"foobar"), "Zm9vYmFy");
    }

    #[test]
    fn names_kept_and_files_are_held_to_their_forms() {
        assert!(a_name("oak-barrel"));
        assert!(!a_name("Oak"));
        assert!(!a_name("a"));
        assert!(a_kept_file("kept-oak-barrel.hcl"));
        assert!(!a_kept_file("kept-.hcl"));
        assert!(a_file("new-york.hcl"));
        assert!(!a_file("a/b.hcl"));
    }
}
