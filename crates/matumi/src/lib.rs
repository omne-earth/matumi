//! The world as code.
//!
//! A world is a file of blocks: what the sky is, what the ground is, and the things on it. A thing
//! names a worldlet of the inventory and sets its inputs; a worldlet (an inventory file) says which
//! core makes it, its inputs with their defaults, and its pipe — the core's own language, as a
//! template the inputs are filled into (`${width / 2}`).
//!
//! ```hcl
//! sky "day" {
//!   sun_elevation = 35
//!   color         = "#9fc4e8"
//! }
//! ground "meadow" { size = 80 }   # (one attribute alone may sit on a block's line)
//! thing "home" {
//!   worldlet = "house"
//!   at       = [-3, 0]          # x, z on the ground, metres
//!   turn     = 0                # degrees about the vertical
//!   with     = { width = 6 }    # the worldlet's inputs
//! }
//! thing "boat" {                # a thing of its own: its shape written in its core's language
//!   core = "sculta"             # (sculta, the default; or rootcause, its pipe binding the thing's name)
//!   pipe = <<PIPE
//! boat = box(3, 1.2, 0.5) | shell(0.06)
//! PIPE
//!   at   = [4, 9]
//! }
//! thing "weathervane" {         # where and how a thing stands, each said or not
//!   worldlet = "lamp"
//!   on       = "home"           # on another thing (its top under [x, z]), not on the land
//!   lift     = 0.5              # metres above where it would stand
//!   tilt     = [0, 10]          # degrees about x, then about z
//!   scale    = 0.5              # its size, times
//!   spin     = 45               # degrees a second about the vertical
//!   bob      = 0.2              # metres up and down, a slow breath
//!   state    = "creating"       # still being made with the visitor (drawn half there); "created" when not said
//! }
//! avatar "guide" {
//!   body    = "Female_Adult_01" # the avatar the page is given (make avatar AVATAR=…)
//!   at      = [0.5, 3]
//!   turn    = 30
//!   gesture = "idle_neutral_01" # the gesture it starts with, one of its own
//! }
//! ```
//!
//! A world's own aspects — its land, and on it its water, cliffs, roads, snow and what grows; its sky —
//! each name a worldlike of the inventory (`land "vale" { worldlike = "massif" with = { … } }`) or hold
//! a pipe of their own, binding the aspect's word (`land "vale" { pipe = <<PIPE … land = … PIPE }`).
//!
//! What it does: the inventory read (`inventory`), a world resolved against it (`resolve`: each
//! thing's pipe rendered with its inputs), two worlds planned against each other (`plan`: what is
//! added, changed, taken away), and the inventory said as a catalogue (`catalog`: the names, what
//! each is, its inputs — what the world's author chooses from). Strict throughout: an attribute,
//! an input or a worldlet that is not known is an error naming where it is, never ignored.

/// The mouth's shapes from the voice's own phonemes (visemes.js, made Rust).
pub mod visemes;
/// The page's own reckonings that are not the browser's (a .glb's triangles, a code's print, round sizes, order).
pub mod page;
/// The two tools of every request: the system's files compiled in, the abilities' registry and its checks.
pub mod abilities;
/// The brain: the world held by the engine, the mind's verbs, the first prompt, a turn — its host the shim's.
pub mod brain;
/// The brains a visitor may give a key for: a request's shape, a streamed answer read whole, a refusal said plainly.
pub mod providers;
/// The grid: the square on the plane and the sphere about the world's middle, their lines and their shading.
pub mod grid;
/// The view's reckonings: its turn and tilt, a turn where it stands or about a point, depth, reach, pace, easing, framing.
pub mod view;
/// The stage: the world's light, what a change asks of the page that draws it, the turn's phase, her sentences, memory.
pub mod stage;
/// The avatar's own reckonings: her face's layers, her moods, her speech's shapes, her life, her gestures' return, her walk, her gaze.
pub mod avatar;
/// The voice's runs of sentences, how far her mouth opens with its sound, her ear's gate.
pub mod voice;
/// Where things stand and how they are drawn together: a footprint, a stand, a gap, a tile, the grid's size and nearness.
pub mod place;
/// The page's words and its keys: the status, a step's row, escaping, the plan's rows, the context's bar, the view's keys.
pub mod ui;
/// A conversation kept and opened again, its address, what she knew going on, and how the page lists her calls and them.
pub mod conversation;

use std::collections::BTreeMap;

use hcl::eval::{Context, Evaluate};
use hcl::{Block, Body, Expression};
use serde::{Deserialize, Serialize};
use serde_json::Value;

/// What went wrong, and where: the file and, where the parser says it, the line and column.
#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct Problem {
    pub file: String,
    pub message: String,
}

fn problem(file: &str, message: impl Into<String>) -> Problem {
    Problem { file: file.to_string(), message: message.into() }
}

/// One input of a worldlet: its name, its default, what it is.
#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct Input {
    pub name: String,
    pub default: Value,
    pub about: String,
    /// the values it may take, when they are a list (a core's presets, its species): another is an error
    #[serde(skip_serializing_if = "Vec::is_empty")]
    pub options: Vec<Value>,
}

/// A worldlet: a thing the world can hold, made by a core from its pipe.
#[derive(Debug, Clone)]
pub struct Worldlet {
    pub name: String,
    pub about: String,
    /// the core that makes it: "sculta" (things), "rootcause" (what grows)
    pub core: String,
    pub inputs: Vec<Input>,
    /// the name its pipe binds the thing to, the one its core exports (its own name, unless said)
    pub export: String,
    /// a worldlike's aspect of the world (land, water, growth, sky); a worldlet, an object, has none
    pub aspect: Option<String>,
    pub file: String,
    pipe: Expression,
}

/// The aspects of a world a worldlike may be: what it is made of, not an object on it.
pub const ASPECTS: [&str; 7] = ["land", "water", "cliffs", "roads", "snow", "growth", "sky"];
// (a world's aspects are made in this order: the land first, what lies on it after — its water, its
// cliffs, its roads, its snow, then what grows, keeping clear of them — the sky last)
/// The aspects a world has by a block of their own (one each at most), each naming a worldlike or
/// holding a pipe of its own (the core's language, binding the aspect's own word: `land = …`); the
/// sky's block names a worldlike, holds a pipe, or says its sun and colour plainly. All but the land
/// lie on the land: a world that has any has a land.
pub const WORLD_ASPECTS: [&str; 6] = ["land", "water", "cliffs", "roads", "snow", "growth"];

/// An aspect of the world, resolved: its worldlike's core and pipe with the inputs filled in.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct Aspect {
    pub aspect: String,
    pub name: String,
    pub worldlike: String,
    pub core: String,
    pub pipe: String,
    pub export: String,
    pub with: BTreeMap<String, Value>,
}

/// The cores a worldlet may name.
pub const CORES: [&str; 2] = ["sculta", "rootcause"];

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct Sky {
    pub name: String,
    pub sun_elevation: f64,
    pub color: String,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct Ground {
    pub name: String,
    pub size: f64,
    pub color: String,
}

/// The longest pipe a thing of its own may have, in characters.
pub const MAX_PIPE: usize = 200_000;

/// A thing of the world, resolved: its worldlet's core and its pipe with the inputs filled in; or,
/// a thing of its own (no worldlet: ""), its core and its pipe as written.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct Thing {
    pub name: String,
    pub worldlet: String,
    pub core: String,
    pub pipe: String,
    /// the name its core exports it by
    pub export: String,
    pub at: [f64; 2],
    pub turn: f64,
    pub with: BTreeMap<String, Value>,
    /// the thing it stands on (its top under [x, z]), not the land
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub on: Option<String>,
    /// metres above where it would stand; degrees about x and z; its size, times
    #[serde(default)]
    pub lift: f64,
    #[serde(default)]
    pub tilt: [f64; 2],
    #[serde(default = "one")]
    pub scale: f64,
    /// its motion: degrees a second about the vertical; metres up and down
    #[serde(default)]
    pub spin: f64,
    #[serde(default)]
    pub bob: f64,
    /// where it stands in its making: "creating" (a first version, still being worked on with the
    /// visitor: drawn half there) or "created" (done; so when not said)
    #[serde(default = "created")]
    pub state: String,
}

fn one() -> f64 {
    1.0
}

fn created() -> String {
    "created".into()
}

/// A thing's states: being made, and made.
pub const STATES: [&str; 2] = ["creating", "created"];

/// How a thing stands and moves (each said or not): its block's attributes beside what it is.
const STANDING: [&str; 7] = ["on", "lift", "tilt", "scale", "spin", "bob", "state"];

/// The world's avatar: its body (an avatar made for the page, by its name), where it stands, how
/// it is turned, the gesture it starts with (one of its own: the page says when it has not).
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct Avatar {
    pub name: String,
    pub body: String,
    pub at: [f64; 2],
    pub turn: f64,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub gesture: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, Default)]
pub struct World {
    pub sky: Option<Sky>,
    pub ground: Option<Ground>,
    /// its aspects made by worldlikes (its land), in the order the world says them
    #[serde(default)]
    pub aspects: Vec<Aspect>,
    pub things: Vec<Thing>,
    /// its avatar, one at most
    #[serde(default)]
    pub avatar: Option<Avatar>,
}

/// One change of a plan: added (+), changed (~, with what changed), taken away (-).
#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct Change {
    pub op: &'static str,
    pub kind: &'static str,
    pub name: String,
    pub changed: Vec<String>,
}

fn label(b: &Block, file: &str) -> Result<String, Problem> {
    match b.labels() {
        [one] => Ok(one.as_str().to_string()),
        _ => Err(problem(file, format!("{}: one name, please (`{} \"<name>\" {{ … }}`)", b.identifier(), b.identifier()))),
    }
}

fn value(e: &Expression, ctx: &Context, file: &str, at: &str) -> Result<Value, Problem> {
    let v = e.evaluate(ctx).map_err(|err| problem(file, format!("{at}: {err}")))?;
    serde_json::to_value(&v).map_err(|err| problem(file, format!("{at}: {err}")))
}

fn number(v: &Value, file: &str, at: &str) -> Result<f64, Problem> {
    v.as_f64().ok_or_else(|| problem(file, format!("{at}: a number, please (not {v})")))
}

fn string(v: &Value, file: &str, at: &str) -> Result<String, Problem> {
    v.as_str().map(str::to_string).ok_or_else(|| problem(file, format!("{at}: a string, please (not {v})")))
}

/// Each attribute of a block, by name, against the names it may have: one it may not is an error.
fn attributes<'a>(body: &'a Body, allowed: &[&str], file: &str, at: &str) -> Result<BTreeMap<String, &'a Expression>, Problem> {
    let mut out = BTreeMap::new();
    for a in body.attributes() {
        if !allowed.contains(&a.key()) {
            return Err(problem(file, format!("{at}: no attribute {:?} here (it may have: {})", a.key(), allowed.join(", "))));
        }
        out.insert(a.key().to_string(), a.expr());
    }
    Ok(out)
}

fn parse(src: &str, file: &str) -> Result<Body, Problem> {
    hcl::parse(src).map_err(|e| problem(file, e.to_string()))
}

/// The inventory: each file (its name, its text) holding worldlets, each a name once.
pub fn inventory(files: &[(String, String)]) -> Result<BTreeMap<String, Worldlet>, Problem> {
    let mut all = BTreeMap::new();
    for (file, src) in files {
        let body = parse(src, file)?;
        if let Some(a) = body.attributes().next() {
            return Err(problem(file, format!("{}: an inventory file holds worldlet blocks alone", a.key())));
        }
        for b in body.blocks() {
            let like = match b.identifier() {
                "worldlet" => false,
                "worldlike" => true,
                other => return Err(problem(file, format!("{other}: an inventory file holds worldlet and worldlike blocks alone"))),
            };
            let name = label(b, file)?;
            let at = format!("{} {name:?}", b.identifier());
            let attrs = attributes(b.body(), if like { &["about", "aspect", "core", "pipe", "export"] } else { &["about", "core", "pipe", "export"] }, file, &at)?;
            let ctx = Context::new();
            let need = |k: &str| attrs.get(k).copied().ok_or_else(|| problem(file, format!("{at}: its {k}, please")));
            let about = string(&value(need("about")?, &ctx, file, &at)?, file, &format!("{at}.about"))?;
            let core = string(&value(need("core")?, &ctx, file, &at)?, file, &format!("{at}.core"))?;
            if !CORES.contains(&core.as_str()) {
                return Err(problem(file, format!("{at}.core: {core:?} is not a core (one of: {})", CORES.join(", "))));
            }
            let pipe = need("pipe")?.clone();
            let aspect = match (like, attrs.get("aspect")) {
                (false, _) => None,
                (true, None) => return Err(problem(file, format!("{at}: its aspect, please (one of: {})", ASPECTS.join(", ")))),
                (true, Some(e)) => {
                    let a = string(&value(e, &ctx, file, &at)?, file, &format!("{at}.aspect"))?;
                    if !ASPECTS.contains(&a.as_str()) {
                        return Err(problem(file, format!("{at}.aspect: {a:?} is not an aspect (one of: {})", ASPECTS.join(", "))));
                    }
                    Some(a)
                }
            };
            let export = match attrs.get("export") { Some(e) => string(&value(e, &ctx, file, &at)?, file, &format!("{at}.export"))?, None => name.clone() };
            let mut inputs = Vec::new();
            for i in b.body().blocks() {
                if i.identifier() != "input" {
                    return Err(problem(file, format!("{at}: no {} block here (input blocks alone)", i.identifier())));
                }
                let iname = label(i, file)?;
                let iat = format!("{at}, input {iname:?}");
                let ia = attributes(i.body(), &["default", "about", "options"], file, &iat)?;
                let default = value(ia.get("default").copied().ok_or_else(|| problem(file, format!("{iat}: its default, please")))?, &ctx, file, &iat)?;
                let about = match ia.get("about") {
                    Some(e) => string(&value(e, &ctx, file, &iat)?, file, &iat)?,
                    None => String::new(),
                };
                let options = match ia.get("options") {
                    Some(e) => match value(e, &ctx, file, &iat)? {
                        Value::Array(v) if !v.is_empty() => v,
                        v => return Err(problem(file, format!("{iat}.options: a list of the values it may take (not {v})"))),
                    },
                    None => Vec::new(),
                };
                if !options.is_empty() && !options.contains(&default) {
                    return Err(problem(file, format!("{iat}: its default {default} is not one of its options")));
                }
                if inputs.iter().any(|x: &Input| x.name == iname) {
                    return Err(problem(file, format!("{iat}: said twice")));
                }
                inputs.push(Input { name: iname, default, about, options });
            }
            if all.contains_key(&name) {
                return Err(problem(file, format!("{at}: another worldlet or worldlike has its name")));
            }
            let w = Worldlet { name: name.clone(), about, core, inputs, export, aspect, file: file.clone(), pipe };
            // (its pipe made with its defaults, here: a worldlet that cannot be made is not one)
            render(&w, &BTreeMap::new())?;
            all.insert(name, w);
        }
    }
    Ok(all)
}

/// A worldlet's pipe, its inputs filled in: the defaults, then what a thing sets.
fn render(w: &Worldlet, with: &BTreeMap<String, Value>) -> Result<String, Problem> {
    let mut ctx = Context::new();
    for i in &w.inputs {
        let v = with.get(&i.name).unwrap_or(&i.default);
        let hv: hcl::Value = serde_json::from_value(v.clone()).map_err(|e| problem(&w.file, format!("worldlet {:?}, input {:?}: {e}", w.name, i.name)))?;
        ctx.declare_var(i.name.as_str(), hv);
    }
    let kind = if w.aspect.is_some() { "worldlike" } else { "worldlet" };
    let v = value(&w.pipe, &ctx, &w.file, &format!("{kind} {:?}.pipe", w.name))?;
    string(&v, &w.file, &format!("{kind} {:?}.pipe", w.name))
}

/// A world (its file, its text) resolved against the inventory.
pub fn resolve(file: &str, src: &str, inv: &BTreeMap<String, Worldlet>) -> Result<World, Problem> {
    let body = parse(src, file)?;
    if let Some(a) = body.attributes().next() {
        return Err(problem(file, format!("{}: a world holds sky, ground, {}, thing and avatar blocks alone", a.key(), WORLD_ASPECTS.join(", "))));
    }
    let ctx = Context::new();
    let mut world = World::default();
    for b in body.blocks() {
        let name = label(b, file)?;
        let at = format!("{} {name:?}", b.identifier());
        if b.body().blocks().next().is_some() {
            return Err(problem(file, format!("{at}: no blocks inside it")));
        }
        match b.identifier() {
            "sky" => {
                let a = attributes(b.body(), &["sun_elevation", "color", "worldlike", "with", "pipe"], file, &at)?;
                if world.sky.is_some() || world.aspects.iter().any(|x| x.aspect == "sky") {
                    return Err(problem(file, format!("{at}: a world has one sky")));
                }
                // (a sky of its own: its pipe, binding `sky`, as written)
                if let Some(e) = a.get("pipe") {
                    if a.len() > 1 {
                        return Err(problem(file, format!("{at}: a pipe of its own, or a worldlike (with its inputs), or its sun and colour said plainly — one of them")));
                    }
                    let pipe = own_pipe(e, &ctx, file, &at)?;
                    world.aspects.push(Aspect { aspect: "sky".into(), name, worldlike: String::new(), core: "rootcause".into(), pipe, export: "sky".into(), with: BTreeMap::new() });
                    continue;
                }
                // (a sky made by a worldlike: its sun and colour are the worldlike's, not said here)
                if let Some(e) = a.get("worldlike") {
                    if a.contains_key("sun_elevation") || a.contains_key("color") {
                        return Err(problem(file, format!("{at}: its worldlike says its sun and colour: sun_elevation and color are for a sky said plainly")));
                    }
                    let wname = string(&value(e, &ctx, file, &at)?, file, &format!("{at}.worldlike"))?;
                    let w = inv.get(&wname).filter(|w| w.aspect.as_deref() == Some("sky")).ok_or_else(|| problem(file, format!("{at}.worldlike: {wname:?} is not a worldlike of the sky in the inventory (it has: {})", names_of(inv, Some("sky")))))?;
                    let with = with_of(a.get("with").copied(), w, &ctx, file, &at)?;
                    let pipe = render(w, &with)?;
                    world.aspects.push(Aspect { aspect: "sky".into(), name, worldlike: wname, core: w.core.clone(), pipe, export: w.export.clone(), with });
                    continue;
                }
                if a.contains_key("with") {
                    return Err(problem(file, format!("{at}.with: the inputs of a worldlike; this sky names none")));
                }
                let sun_elevation = match a.get("sun_elevation") { Some(e) => number(&value(e, &ctx, file, &at)?, file, &format!("{at}.sun_elevation"))?, None => 35.0 };
                let color = match a.get("color") { Some(e) => string(&value(e, &ctx, file, &at)?, file, &format!("{at}.color"))?, None => "#9fc4e8".into() };
                world.sky = Some(Sky { name, sun_elevation, color });
            }
            "ground" => {
                let a = attributes(b.body(), &["size", "color"], file, &at)?;
                if world.ground.is_some() {
                    return Err(problem(file, format!("{at}: a world has one ground")));
                }
                let size = match a.get("size") { Some(e) => number(&value(e, &ctx, file, &at)?, file, &format!("{at}.size"))?, None => 80.0 };
                let color = match a.get("color") { Some(e) => string(&value(e, &ctx, file, &at)?, file, &format!("{at}.color"))?, None => "#5b7f45".into() };
                world.ground = Some(Ground { name, size, color });
            }
            "thing" => {
                let allowed: Vec<&str> = ["worldlet", "pipe", "core", "at", "turn", "with"].into_iter().chain(STANDING).collect();
                let a = attributes(b.body(), &allowed, file, &at)?;
                if world.things.iter().any(|t| t.name == name) {
                    return Err(problem(file, format!("{at}: another thing has its name")));
                }
                let xz = at_of(a.get("at").copied(), &ctx, file, &at)?;
                let turn = match a.get("turn") { Some(e) => number(&value(e, &ctx, file, &at)?, file, &format!("{at}.turn"))?, None => 0.0 };
                let st = standing(&a, &ctx, file, &at)?;
                // a thing of its own: its shape written in its core's language, taken as written
                if let Some(e) = a.get("pipe") {
                    if a.contains_key("worldlet") || a.contains_key("with") {
                        return Err(problem(file, format!("{at}: a worldlet (with its inputs) or a pipe of its own, not both")));
                    }
                    let pipe = string(&value(e, &ctx, file, &at)?, file, &format!("{at}.pipe"))?;
                    if pipe.trim().is_empty() || pipe.len() > MAX_PIPE {
                        return Err(problem(file, format!("{at}.pipe: its shape, at most {MAX_PIPE} characters (it has {})", pipe.len())));
                    }
                    let core = match a.get("core") { Some(e) => string(&value(e, &ctx, file, &at)?, file, &format!("{at}.core"))?, None => "sculta".into() };
                    if !CORES.contains(&core.as_str()) {
                        return Err(problem(file, format!("{at}.core: {core:?} is not a core (it may be: {})", CORES.join(", "))));
                    }
                    world.things.push(Thing { export: name.clone(), name, worldlet: String::new(), core, pipe, at: xz, turn, with: BTreeMap::new(), ..st });
                    continue;
                }
                if a.contains_key("core") {
                    return Err(problem(file, format!("{at}.core: a worldlet says its own core; core is for a pipe of its own")));
                }
                let wname = string(&value(a.get("worldlet").copied().ok_or_else(|| problem(file, format!("{at}: its worldlet, or a pipe of its own, please")))?, &ctx, file, &at)?, file, &format!("{at}.worldlet"))?;
                let w = inv.get(&wname).filter(|w| w.aspect.is_none()).ok_or_else(|| problem(file, format!("{at}.worldlet: {wname:?} is not a worldlet of the inventory (it has: {}; or write it a pipe of its own)", names_of(inv, None))))?;
                let with = with_of(a.get("with").copied(), w, &ctx, file, &at)?;
                let pipe = render(w, &with)?;
                world.things.push(Thing { name, worldlet: wname, core: w.core.clone(), pipe, export: w.export.clone(), at: xz, turn, with, ..st });
            }
            "avatar" => {
                let a = attributes(b.body(), &["body", "at", "turn", "gesture"], file, &at)?;
                if world.avatar.is_some() {
                    return Err(problem(file, format!("{at}: a world has one avatar")));
                }
                let body = string(&value(a.get("body").copied().ok_or_else(|| problem(file, format!("{at}: its body, please (an avatar's name)")))?, &ctx, file, &at)?, file, &format!("{at}.body"))?;
                let xz = at_of(a.get("at").copied(), &ctx, file, &at)?;
                let turn = match a.get("turn") { Some(e) => number(&value(e, &ctx, file, &at)?, file, &format!("{at}.turn"))?, None => 0.0 };
                let gesture = match a.get("gesture") { Some(e) => Some(string(&value(e, &ctx, file, &at)?, file, &format!("{at}.gesture"))?), None => None };
                world.avatar = Some(Avatar { name, body, at: xz, turn, gesture });
            }
            aspect if WORLD_ASPECTS.contains(&aspect) => {
                let a = attributes(b.body(), &["worldlike", "with", "pipe"], file, &at)?;
                if world.aspects.iter().any(|x| x.aspect == aspect) {
                    return Err(problem(file, format!("{at}: a world has one {aspect}")));
                }
                // an aspect of its own: its pipe written in the core's language, binding the aspect's word
                if let Some(e) = a.get("pipe") {
                    if a.contains_key("worldlike") || a.contains_key("with") {
                        return Err(problem(file, format!("{at}: a worldlike (with its inputs) or a pipe of its own, not both")));
                    }
                    let pipe = own_pipe(e, &ctx, file, &at)?;
                    world.aspects.push(Aspect { aspect: aspect.to_string(), name, worldlike: String::new(), core: "rootcause".into(), pipe, export: aspect.to_string(), with: BTreeMap::new() });
                    continue;
                }
                let wname = string(&value(a.get("worldlike").copied().ok_or_else(|| problem(file, format!("{at}: its worldlike, or a pipe of its own, please")))?, &ctx, file, &at)?, file, &format!("{at}.worldlike"))?;
                let w = inv.get(&wname).filter(|w| w.aspect.as_deref() == Some(aspect)).ok_or_else(|| problem(file, format!("{at}.worldlike: {wname:?} is not a worldlike of the {aspect} in the inventory (it has: {})", names_of(inv, Some(aspect)))))?;
                let with = with_of(a.get("with").copied(), w, &ctx, file, &at)?;
                let pipe = render(w, &with)?;
                world.aspects.push(Aspect { aspect: aspect.to_string(), name, worldlike: wname, core: w.core.clone(), pipe, export: w.export.clone(), with });
            }
            other => return Err(problem(file, format!("{other}: a world holds sky, ground, {}, thing and avatar blocks alone", WORLD_ASPECTS.join(", ")))),
        }
    }
    // (a thing on another: that one is in the world, and none stands, at last, on itself)
    for t in &world.things {
        let Some(first) = &t.on else { continue };
        let mut seen = vec![t.name.as_str()];
        let mut under = Some(first.as_str());
        while let Some(u) = under {
            let Some(o) = world.things.iter().find(|x| x.name == u) else {
                return Err(problem(file, format!("thing {:?}.on: no thing {u:?} in the world", t.name)));
            };
            if seen.contains(&u) {
                return Err(problem(file, format!("thing {:?}.on: it stands, through {}, on itself", t.name, seen.join(" on "))));
            }
            seen.push(u);
            under = o.on.as_deref();
        }
    }
    // (all but the land and the sky lie on the land)
    if let Some(x) = world.aspects.iter().find(|x| x.aspect != "land" && x.aspect != "sky" && !world.aspects.iter().any(|l| l.aspect == "land")) {
        return Err(problem(file, format!("{} {:?}: lies on the land — a land block, please", x.aspect, x.name)));
    }
    Ok(world)
}

/// How a thing stands and moves: on (a thing's name), lift, tilt ([about x, about z]), scale (above 0,
/// at most 100), spin, bob (not below 0) — each its default when not said. (The rest of the Thing is
/// filled by its block.)
fn standing(a: &BTreeMap<String, &Expression>, ctx: &Context, file: &str, at: &str) -> Result<Thing, Problem> {
    let num = |k: &str, d: f64| -> Result<f64, Problem> { match a.get(k) { Some(e) => number(&value(e, ctx, file, at)?, file, &format!("{at}.{k}")), None => Ok(d) } };
    let on = match a.get("on") { Some(e) => Some(string(&value(e, ctx, file, at)?, file, &format!("{at}.on"))?), None => None };
    let tilt = match a.get("tilt") {
        Some(e) => {
            let v = value(e, ctx, file, at)?;
            match v.as_array().map(|x| x.iter().map(Value::as_f64).collect::<Option<Vec<_>>>()) {
                Some(Some(x)) if x.len() == 2 => [x[0], x[1]],
                _ => return Err(problem(file, format!("{at}.tilt: [about x, about z], two numbers of degrees (not {v})"))),
            }
        }
        None => [0.0, 0.0],
    };
    let scale = num("scale", 1.0)?;
    if !(scale > 0.0 && scale <= 100.0) {
        return Err(problem(file, format!("{at}.scale: above 0 and at most 100 (not {scale})")));
    }
    let state = match a.get("state") { Some(e) => string(&value(e, ctx, file, at)?, file, &format!("{at}.state"))?, None => created() };
    if !STATES.contains(&state.as_str()) {
        return Err(problem(file, format!("{at}.state: {state:?} is not a state (one of: {})", STATES.join(", "))));
    }
    let bob = num("bob", 0.0)?;
    if bob < 0.0 {
        return Err(problem(file, format!("{at}.bob: metres, not below 0 (not {bob})")));
    }
    Ok(Thing { name: String::new(), worldlet: String::new(), core: String::new(), pipe: String::new(), export: String::new(), at: [0.0, 0.0], turn: 0.0, with: BTreeMap::new(),
        on, lift: num("lift", 0.0)?, tilt, scale, spin: num("spin", 0.0)?, bob, state })
}

/// A block's `at`: [x, z] on the ground, two numbers ([0, 0] if not said).
/// A pipe of its own (an aspect's, a sky's), as written: not empty, at most MAX_PIPE characters.
fn own_pipe(e: &Expression, ctx: &Context, file: &str, at: &str) -> Result<String, Problem> {
    let pipe = string(&value(e, ctx, file, at)?, file, &format!("{at}.pipe"))?;
    if pipe.trim().is_empty() || pipe.len() > MAX_PIPE {
        return Err(problem(file, format!("{at}.pipe: its shape, at most {MAX_PIPE} characters (it has {})", pipe.len())));
    }
    Ok(pipe)
}

fn at_of(e: Option<&Expression>, ctx: &Context, file: &str, at: &str) -> Result<[f64; 2], Problem> {
    let pos = match e { Some(e) => value(e, ctx, file, at)?, None => serde_json::json!([0, 0]) };
    match pos.as_array().map(|v| v.iter().map(Value::as_f64).collect::<Option<Vec<_>>>()) {
        Some(Some(v)) if v.len() == 2 => Ok([v[0], v[1]]),
        _ => Err(problem(file, format!("{at}.at: [x, z] on the ground, two numbers (not {pos})"))),
    }
}

/// The inventory's names of an aspect's worldlikes (Some), or of its worldlets (None), said for an error.
fn names_of(inv: &BTreeMap<String, Worldlet>, aspect: Option<&str>) -> String {
    let n: Vec<&str> = inv.values().filter(|w| w.aspect.as_deref() == aspect).map(|w| w.name.as_str()).collect();
    if n.is_empty() { "none".into() } else { n.join(", ") }
}

/// A block's `with`: the worldlet's (or worldlike's) inputs it sets, each one it has, each of its
/// options where it has them.
fn with_of(e: Option<&Expression>, w: &Worldlet, ctx: &Context, file: &str, at: &str) -> Result<BTreeMap<String, Value>, Problem> {
    let mut with = BTreeMap::new();
    let Some(e) = e else { return Ok(with) };
    let wname = &w.name;
    let v = value(e, ctx, file, at)?;
    let obj = v.as_object().ok_or_else(|| problem(file, format!("{at}.with: an object of {wname:?}'s inputs (not {v})")))?;
    for (k, v) in obj {
        let Some(input) = w.inputs.iter().find(|i| &i.name == k) else {
            return Err(problem(file, format!("{at}.with: {wname:?} has no input {k:?} (it has: {})", w.inputs.iter().map(|i| i.name.as_str()).collect::<Vec<_>>().join(", "))));
        };
        if !input.options.is_empty() && !input.options.contains(v) {
            let shown: Vec<String> = input.options.iter().take(12).map(Value::to_string).collect();
            let more = input.options.len().saturating_sub(12);
            return Err(problem(file, format!("{at}.with.{k}: {v} is not one of {wname:?}'s ({}{})", shown.join(", "), if more > 0 { format!(", and {more} more") } else { String::new() })));
        }
        with.insert(k.clone(), v.clone());
    }
    Ok(with)
}

/// What it takes to go from one world to another: each thing added, changed (with what changed),
/// or taken away; the sky and the ground changed or not.
pub fn plan(before: &World, after: &World) -> Vec<Change> {
    let mut out = Vec::new();
    let fields = |a: &Thing, b: &Thing| {
        let mut f = Vec::new();
        if a.worldlet != b.worldlet { f.push("worldlet".into()); }
        if a.with != b.with { f.push("with".into()); }
        if a.at != b.at { f.push("at".into()); }
        if a.turn != b.turn { f.push("turn".into()); }
        if a.on != b.on { f.push("on".into()); }
        if a.lift != b.lift { f.push("lift".into()); }
        if a.tilt != b.tilt { f.push("tilt".into()); }
        if a.scale != b.scale { f.push("scale".into()); }
        if a.spin != b.spin || a.bob != b.bob { f.push("motion".into()); }
        if a.state != b.state { f.push("state".into()); }
        if a.pipe != b.pipe && !f.iter().any(|x| x == "worldlet" || x == "with") { f.push("pipe".into()); }
        f
    };
    if before.sky != after.sky {
        out.push(Change { op: if before.sky.is_none() { "+" } else if after.sky.is_none() { "-" } else { "~" }, kind: "sky", name: after.sky.as_ref().or(before.sky.as_ref()).map(|s| s.name.clone()).unwrap_or_default(), changed: vec![] });
    }
    if before.ground != after.ground {
        out.push(Change { op: if before.ground.is_none() { "+" } else if after.ground.is_none() { "-" } else { "~" }, kind: "ground", name: after.ground.as_ref().or(before.ground.as_ref()).map(|g| g.name.clone()).unwrap_or_default(), changed: vec![] });
    }
    for b in &after.aspects {
        match before.aspects.iter().find(|a| a.aspect == b.aspect) {
            None => out.push(Change { op: "+", kind: aspect_kind(&b.aspect), name: b.name.clone(), changed: vec![] }),
            Some(a) => {
                let mut f = Vec::new();
                if a.worldlike != b.worldlike { f.push("worldlike".into()); }
                if a.with != b.with { f.push("with".into()); }
                if a.name != b.name { f.push("name".into()); }
                if a.pipe != b.pipe && !f.iter().any(|x| x == "worldlike" || x == "with") { f.push("pipe".into()); }
                if !f.is_empty() { out.push(Change { op: "~", kind: aspect_kind(&b.aspect), name: b.name.clone(), changed: f }); }
            }
        }
    }
    for a in &before.aspects {
        if !after.aspects.iter().any(|b| b.aspect == a.aspect) {
            out.push(Change { op: "-", kind: aspect_kind(&a.aspect), name: a.name.clone(), changed: vec![] });
        }
    }
    for b in &after.things {
        match before.things.iter().find(|a| a.name == b.name) {
            None => out.push(Change { op: "+", kind: "thing", name: b.name.clone(), changed: vec![] }),
            Some(a) => {
                let f = fields(a, b);
                if !f.is_empty() {
                    out.push(Change { op: "~", kind: "thing", name: b.name.clone(), changed: f });
                }
            }
        }
    }
    for a in &before.things {
        if !after.things.iter().any(|b| b.name == a.name) {
            out.push(Change { op: "-", kind: "thing", name: a.name.clone(), changed: vec![] });
        }
    }
    match (&before.avatar, &after.avatar) {
        (None, Some(b)) => out.push(Change { op: "+", kind: "avatar", name: b.name.clone(), changed: vec![] }),
        (Some(a), None) => out.push(Change { op: "-", kind: "avatar", name: a.name.clone(), changed: vec![] }),
        (Some(a), Some(b)) => {
            let mut f = Vec::new();
            if a.name != b.name { f.push("name".into()); }
            if a.body != b.body { f.push("body".into()); }
            if a.at != b.at { f.push("at".into()); }
            if a.turn != b.turn { f.push("turn".into()); }
            if a.gesture != b.gesture { f.push("gesture".into()); }
            if !f.is_empty() { out.push(Change { op: "~", kind: "avatar", name: b.name.clone(), changed: f }); }
        }
        (None, None) => {}
    }
    out
}

/// (a plan's kind for an aspect: its own name, as a static word)
fn aspect_kind(aspect: &str) -> &'static str {
    ASPECTS.iter().find(|a| **a == aspect).copied().unwrap_or("aspect")
}

/// The inventory as its catalogue: each worldlet's name, what it is, its core, its inputs.
pub fn catalog(inv: &BTreeMap<String, Worldlet>) -> Value {
    Value::Array(
        inv.values()
            .map(|w| match &w.aspect {
                None => serde_json::json!({ "kind": "worldlet", "name": w.name, "about": w.about, "core": w.core, "inputs": w.inputs }),
                Some(a) => serde_json::json!({ "kind": "worldlike", "aspect": a, "name": w.name, "about": w.about, "core": w.core, "inputs": w.inputs }),
            })
            .collect(),
    )
}

// --- the page's: JSON in, JSON out ({ "ok": true, … } or { "ok": false, "problem": … }) ----------

fn files_of(json: &str) -> Result<Vec<(String, String)>, Problem> {
    let m: BTreeMap<String, String> = serde_json::from_str(json).map_err(|e| problem("inventory", e.to_string()))?;
    Ok(m.into_iter().collect())
}

fn answer(r: Result<Value, Problem>) -> String {
    match r {
        Ok(v) => serde_json::json!({ "ok": true, "value": v }).to_string(),
        Err(p) => serde_json::json!({ "ok": false, "problem": p }).to_string(),
    }
}

/// A world resolved: its file's name and text, and the inventory's files ({ name: text }).
#[wasm_bindgen::prelude::wasm_bindgen(js_name = resolveWorld)]
pub fn resolve_world(file: &str, src: &str, inventory_files: &str) -> String {
    answer((|| {
        let inv = inventory(&files_of(inventory_files)?)?;
        let w = resolve(file, src, &inv)?;
        serde_json::to_value(w).map_err(|e| problem(file, e.to_string()))
    })())
}

/// The plan from one resolved world to another (each as resolveWorld gave it).
#[wasm_bindgen::prelude::wasm_bindgen(js_name = planWorlds)]
pub fn plan_worlds(before: &str, after: &str) -> String {
    answer((|| {
        let a: World = serde_json::from_str(before).map_err(|e| problem("before", e.to_string()))?;
        let b: World = serde_json::from_str(after).map_err(|e| problem("after", e.to_string()))?;
        serde_json::to_value(plan(&a, &b)).map_err(|e| problem("plan", e.to_string()))
    })())
}

/// The inventory as it is shipped, compiled into the core (crates/matumi/inventory: build.rs).
pub mod shipped {
    include!(concat!(env!("OUT_DIR"), "/inventory.rs"));
}

/// The shipped inventory's files as the engine takes them: { "<name>.hcl": text } (worldlets, then worldlikes).
#[wasm_bindgen::prelude::wasm_bindgen(js_name = inventoryShipped)]
pub fn inventory_shipped() -> String {
    let m: serde_json::Map<String, serde_json::Value> = shipped::SHIPPED.iter().map(|(f, t)| (f.to_string(), serde_json::Value::from(*t))).collect();
    serde_json::Value::Object(m).to_string()
}

/// The inventory's catalogue.
#[wasm_bindgen::prelude::wasm_bindgen(js_name = inventoryCatalog)]
pub fn inventory_catalog(inventory_files: &str) -> String {
    answer(files_of(inventory_files).and_then(|f| inventory(&f)).map(|inv| catalog(&inv)))
}

#[cfg(test)]
mod tests;
