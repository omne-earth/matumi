// matumi's shim (shim.js): the one JavaScript file beside her core (pkg/matumi_bg.wasm and its glue, pkg/matumi.js), holding
// every browser dependence the core has, and the page's way in — as threers ships threejs-shim.js beside its own.
// What is not the browser is the core's (Rust); what is, is here. It is imported by the page and, in Node, by the
// checks: nothing of a browser's is touched as it loads.

import init, * as core from "./pkg/matumi.js";
// (the core by a name no section shadows: the voice's and the ear's loaders hold cores of their own named core)
const MATUMI = core;
// (her body's core, a core of its own: her face, her gaze, her walk, the store of her gestures — not the world's)
import initRocketbox, * as ROCKETBOX from "../rocketbox/pkg/rocketbox.js";
import { AnimationClip, AnimationMixer, Box3, Quaternion, QuaternionKeyframeTrack, Vector3, VectorKeyframeTrack } from "../threers/threejs-shim.js";

let ready = null;
/// Her body's core made ready, once, beside the world's: its wasm beside its glue (in Node, read from its file).
let bodyIs = null, bodyExports = null;
const bodyReady = () => bodyIs ??= (async () => {
  const at = new URL("../rocketbox/pkg/rocketbox_bg.wasm", import.meta.url);
  const node = typeof process !== "undefined" && !!process.versions?.node && typeof window === "undefined" && typeof WorkerGlobalScope === "undefined";
  bodyExports = await initRocketbox({ module_or_path: node ? await (await import("node:fs/promises")).readFile(at) : at });
  return bodyExports;
})();
/// The core made ready, once (asked again: the same): `arg` its wasm — nothing (beside this file, in pkg/), a URL,
/// its bytes, a compiled module, or { module_or_path } as wasm-bindgen takes it. Its exports' memory is said back
/// (what the core holds: the status sheet's measure).
export function initMatumi(arg) {
  if (ready) return ready;
  const opts = arg && typeof arg === "object" && !(arg instanceof URL) && !(arg instanceof WebAssembly.Module) && !ArrayBuffer.isView(arg) && !(arg instanceof ArrayBuffer)
    ? { ...arg }
    : { module_or_path: arg ?? new URL("./pkg/matumi_bg.wasm", import.meta.url) };
  ready = Promise.all([init(opts), bodyReady()]).then(([exports]) => { Object.assign(PROVIDERS, JSON.parse(core.providersJson())); return exports; }).catch((e) => { ready = null; throw e; });
  return ready;
}

// the world's engine (JSON in, JSON out: { ok, value } or { ok: false, problem })
export const resolveWorld = (...a) => core.resolveWorld(...a);
export const planWorlds = (...a) => core.planWorlds(...a);
export const inventoryCatalog = (...a) => core.inventoryCatalog(...a);
/// The inventory as it is shipped, compiled into the core: its files as the engine takes them, as JSON.
export const inventoryShipped = () => core.inventoryShipped();

// the mouth's shapes from the voice's phonemes (the core's visemes): the same names and shapes visemes.js had
/// A sentence's IPA as its units.
export const unitsOf = (ipa) => JSON.parse(core.visemeUnits(ipa));
/// A sound's loudness and its quiet runs.
export const silencesOf = (pcm, rate, { step = 0.01, least = 0.09, under = 0.045 } = {}) => JSON.parse(core.visemeSilences(pcm, rate, step, least, under));
/// A sentence's track over its sound: on the voice's own times where they are given.
export const trackOf = (ipa, pcm, rate, { times = null } = {}) => JSON.parse(core.visemeTrack(ipa, pcm, rate, times ? JSON.stringify(times) : ""));
/// How open the mouth is at each step of a track.
export const openness = (track, step, length) => Array.from(core.visemeOpenness(JSON.stringify(track), step, length));
/// How far the mouth opens for the sound's loudness.
export const gainOf = (loud, peak) => core.visemeGain(loud, peak);

// the page's own reckonings (the core's page): a thing's triangles from its .glb, a code's print, round sizes, order
/// A thing's triangles read from its own .glb: each part { pos, nrm, idx, color, rough, metal }, or null where it is
/// not plain (drawn apart then, as it is).
export const rawOf = (bytes) => core.glbParts(bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes));
/// A world's code's print (FNV-1a over its UTF-16 units, and its length), or null for no code.
export const printOf = (text) => (typeof text === "string" ? core.printOf(text) : null);
/// A size rounded up to a round one (1, 1.5, 2, 2.5, 3, 4, 5, 6, 8 of a power of ten).
export const roundUp = (v) => core.roundUp(v);
/// Things in the order they are placed: each thing's supports first.
export const inOrder = (things) => Array.from(core.inOrderOf(JSON.stringify(things.map((t) => t.name)), JSON.stringify(things.map((t) => t.on ?? ""))), (i) => things[i]);

// the brain (the core's): the same worldOf, mindOf, system and turn the page had — the world held by the engine,
// the mind's verbs, the first prompt, a turn — each over the core's Brain, its host what is handed here
const BRAIN = Symbol("brain");
/// The system as the core holds it: its abilities and their verbs (what a check reads of it). `read` is no longer
/// asked: the system's files are compiled into the core.
export const loadSystem = async () => JSON.parse(core.systemJson());
/// The world held by the engine (as brain.js's worldOf): { inventory (its files as JSON), file, text, gestures,
/// bodies, makes, makesAspect, sizes (a Map), changed, kept, sees }.
export function worldOf({ inventory, file, text, gestures = [], bodies = null, makes, makesAspect, sizes = new Map(), changed, kept, sees }) {
  const pictures = [];
  const b = new core.Brain({ inventory, file, text, gestures, bodies, makes, makesAspect, sizes, pictures, changed, kept, sees });
  // (the world as the engine made it, read again only when it has changed)
  let made = null, at = -1;
  const answer = async (p) => JSON.parse(await p);
  return {
    [BRAIN]: b,
    sizes,
    pictures,
    get file() { return b.file; },
    get text() { return b.text; },
    get inventory() { return b.inventory; },
    get made() { if (at !== b.version) { made = JSON.parse(b.madeJson()); at = b.version; } return made; },
    get kept() { return JSON.parse(b.keptJson()); },
    get changes() { return JSON.parse(b.changesJson()); },
    get seen() { return b.seen ?? undefined; },
    set seen(v) { b.seen = typeof v === "string" ? v : undefined; },
    get known() { return b.known; },
    set known(v) { b.known = !!v; },
    get unseen() { return b.unseen; },
    set unseen(v) { b.unseen = !!v; },
    catalog: () => JSON.parse(b.catalogJson()),
    bundle: () => JSON.parse(b.bundleJson()),
    // (a world's file opened: in a page, its world read by the reader's worker — a city's megabytes read off the
    // page's thread — and taken as read; in Node, read here)
    open: async (bundle) => {
      const text = JSON.stringify(bundle);
      if (!readsApart()) return answer(b.open(text));
      const read = await readApart(b.file, typeof bundle?.world === "string" ? bundle.world : "", b.inventoryWith(text));
      return answer(b.openRead(text, read));
    },
    change: ({ edits }) => answer(b.change(JSON.stringify(edits ?? []))),
    undo: () => answer(b.undo()),
    redo: () => answer(b.redo()),
    history: () => JSON.parse(b.historyJson()),
    look: () => JSON.parse(b.lookJson()),
  };
}
/// The mind's two tools over a world (as brain.js's mindOf): { world, makes, inspects, body, opens, worlds,
/// landmarks, goes, marks } — its system and its corpus' cards the core's own.
export function mindOf({ world, makes, inspects, dash = null, body = null, opens = null, worlds = [], landmarks = () => [], goes = null, marks = null, pin = null, selected = null, model = null }) {
  const b = world[BRAIN];
  b.setMind({ makes, inspects, dash, body, opens, worlds, landmarks, goes, marks, pin, selected, model });
  return {
    [BRAIN]: b,
    tools: JSON.parse(b.toolsJson()),
    abilities: () => JSON.parse(b.abilitiesJson()),
    do: async (input) => JSON.parse(await b.do(JSON.stringify(input))),
  };
}
/// The first prompt (as brain.js's system): { name, gestures, mind }.
export const system = ({ name, gestures = [], mind }) => mind[BRAIN].prompt(name, JSON.stringify(gestures));
/// One turn (as brain.js's turn): { ask, mind, world, prompt, history, said, key, heard, counted, called, info,
/// rounds, effort } — its words, what it tried and did, the times, what was counted, the history after it.
export async function turn({ world, ask, prompt, history = [], said, key, heard, counted, called, info = null, rounds, effort, window = null }) {
  return JSON.parse(await world[BRAIN].turn({ ask, prompt, history, said, key, heard, counted, called, info, rounds, effort, window }));
}

// the brains a visitor may give a key for (the core's providers): how each is asked — the request shaped and its
// streamed answer read whole by the core; the request sent, its bytes read and a busy service waited on here
/// The providers: each its name, its model, where its key is kept, its efforts, how much it holds where known
/// (filled in as the core is made ready).
export const PROVIDERS = {};
/// A chat's messages as the Messages API takes them.
export const toAnthropic = (messages) => JSON.parse(core.toAnthropic(JSON.stringify(messages)));
/// A request made again while the service is busy (HTTP 429, 529) or the connection fails: each wait its Retry-After,
/// or 15 s more each time; waiting(seconds) told first.
async function patiently(post, waiting, tries = 6) {
  for (let i = 0; ; i++) {
    let r = null;
    try { r = await post(); } catch (err) { if (i >= tries) throw err; }
    if (r && ((r.status !== 429 && r.status !== 529) || i >= tries)) return r;
    const secs = Number(r?.headers.get("retry-after")) || 15 * (i + 1);
    waiting?.(secs);
    await new Promise((ok) => setTimeout(ok, secs * 1000));
  }
}
/// An answer streamed, read whole by the core as its bytes come: its words told to `heard` as they grow.
async function readWhole(response, kind, heard) {
  const stream = new core.Stream(kind), reader = response.body.getReader(), dec = new TextDecoder();
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      const words = stream.push(dec.decode(value, { stream: true }));
      if (words !== undefined) heard?.(words);
    }
    return { failed: stream.failed, answer: JSON.parse(stream.answer()) };
  } finally { stream.free(); }
}
/// A Chat Completions answer streamed, read whole (as providers.js's readStream).
export const readStream = async (response, heard) => (await readWhole(response, "chat", heard)).answer;
const browser = () => typeof window !== "undefined";
/// A provider asked: ask(body, heard) for a provider's name — its key, its model (its own unless said), the fetch to
/// use, waiting(seconds) told when it is busy.
/// A service's own list of its models, by the address it is asked at: asked with its key. { ok, status, models }
/// — whether it answered (its address reached, its key taken), and the models it names. Anthropic and SubQ each as
/// they are asked; any other as the OpenAI standard says: the list beside its chat completions.
export async function serviceReach(address, key, { fetch: f = fetch } = {}) {
  const provider = core.providerOf(String(address ?? ""));
  if (!provider) return { ok: false, status: 0, models: [], provider: null };
  const u = new URL(address);
  const list = provider === "anthropic" ? `${u.origin}/v1/models` : /\/chat\/completions\/?$/.test(u.pathname) ? `${u.origin}${u.pathname.replace(/\/chat\/completions\/?$/, "/models")}` : `${u.origin}/v1/models`;
  const headers = provider === "anthropic" ? { "x-api-key": key, "anthropic-version": "2023-06-01", ...(browser() ? { "anthropic-dangerous-direct-browser-access": "true" } : {}) } : { Authorization: `Bearer ${key}` };
  try {
    const r = await f(list, { headers });
    let models = [];
    if (r.ok) { try { const j = await r.json(); models = (Array.isArray(j?.data) ? j.data : Array.isArray(j) ? j : []).map((m) => String(m?.id ?? m?.name ?? "")).filter(Boolean); } catch { /* (it answered: no list read) */ } }
    return { ok: r.ok, status: r.status, models, provider };
  } catch { return { ok: false, status: 0, models: [], provider }; }
}
/// (think: false — the service asked with no word of how hard to think, for a model that does not reason.
/// unthought: told when a service refused that word and was asked again without it.)
export function askOf(provider, { key, model, url: address, fetch: f = fetch, waiting, think = true, unthought } = {}) {
  const p = PROVIDERS[provider];
  if (!p) throw new Error(`no provider ${provider} (there are: ${Object.keys(PROVIDERS).join(", ")})`);
  const anthropic = provider === "anthropic", name = p.name;
  // (its address: the visitor's where it is this provider's — any address, for a service of the OpenAI standard —
  // else the provider's own)
  const url = address && core.providerOf(address) === provider ? address : core.providerAddress(provider);
  if (!url) throw new Error("no address to ask: give the service's Chat Completions URL with its key");
  const headers = anthropic
    ? { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json", ...(browser() ? { "anthropic-dangerous-direct-browser-access": "true" } : {}) }
    : { Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
  return async (body, heard) => {
    // (no model is taken for the one who asks: none said, nothing is asked)
    if (!(model || p.model)) throw new Error(`${name}: no model is said. Say the model with the key`);
    // (how hard to think is said only to a model that reasons: left out where the visitor said so — and where the
    // service refuses the word, it is asked once more without it, and the page told)
    const bare = ({ reasoning_effort: _, ...rest }) => rest, effort = think !== false && !!body.reasoning_effort;
    const send = async (b) => {
      try { return await patiently(() => f(url, { method: "POST", headers, body: core.requestOf(provider, JSON.stringify(b), model || p.model) }), waiting); }
      catch (e) { if (e?.name === "AbortError") throw e; throw new Error(`${name} could not be reached, or closed the connection: try again`); }
    };
    let r = await send(effort ? body : bare(body));
    if (!r.ok) {
      const text = await r.text().catch(() => "");
      if (effort && r.status === 400 && /reason|effort|thinking|output_config/i.test(text)) { try { unthought?.(); } catch { /* (the page's own) */ } r = await send(bare(body)); if (!r.ok) throw new Error(core.refusalOf(name, r.status, await r.text().catch(() => ""))); }
      else throw new Error(core.refusalOf(name, r.status, text));
    }
    let got;
    try { got = await readWhole(r, anthropic ? "anthropic" : "chat", heard); }
    catch (e) { if (e?.name === "AbortError") throw e; throw new Error(`${name} closed the connection while answering: try again`); }
    if (got.failed) throw new Error(`${name}: ${got.failed}`);
    return got.answer;
  };
}
/// How much a provider's model holds, in tokens: asked of the service where it says (Anthropic's model: its
/// max_input_tokens), else what is known of it; null when neither.
export async function windowOf(provider, { key, model, fetch: f = fetch } = {}) {
  const p = PROVIDERS[provider];
  if (provider === "anthropic" && key) {
    try {
      if (!(model || p.model)) return p.window ?? null;
      const r = await f(`https://api.anthropic.com/v1/models/${encodeURIComponent(model || p.model)}`, { headers: { "x-api-key": key, "anthropic-version": "2023-06-01",
        ...(browser() ? { "anthropic-dangerous-direct-browser-access": "true" } : {}) } });
      if (r.ok) { const n = (await r.json()).max_input_tokens; if (Number.isFinite(n) && n > 0) return n; }
    } catch { /* (not said: what is known of it, below) */ }
  }
  return p?.window ?? null;
}

// the grid (the core's): the square on the plane and the sphere's halves — their lines and tones — and their colours
// from where the view is
/// The square on the plane, its half-side r: { pos, tones }.
export const squareLines = (r) => core.gridSquare(r);
/// A half of the sphere of radius r, above the plane or below it: { pos, tones }.
export const domeHalf = (r, up) => core.gridDomeHalf(r, up);
/// Lines' colours (out: their colour buffer) from the view's place: fainter past their nearest part, toward the sky.
export const shadeLines = (pos, tones, out, [x, y, z], nearest, reach, [r, g, b]) => core.gridShade(pos, tones, out, x, y, z, nearest, reach, r, g, b);

// many things drawn as few (the core's): each plain thing's triangles kept by its name; a tile's things joined where
// they stand; a thing's shell for its glow
/// A thing's triangles kept by its name, from its .glb: whether it is plain (kept).
export const partsKeep = (name, bytes) => core.partsKeep(name, bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes));
/// A thing's triangles let go.
export const partsDrop = (name) => core.partsDrop(name);
/// A tile's things joined where they stand (each one's matrix, 16 numbers): [{ pos, nrm, idx, color, rough, metal }].
export const partsJoin = (names, matrices) => core.partsJoin(JSON.stringify(names), matrices);
/// A thing's shell where it stands, pushed out `out` metres: { pos, nrm, idx }, or null.
export const partsShell = (name, matrix, out) => core.partsShell(name, matrix, out);

// the view's reckonings (the core's): the page holds the camera and moves it as these say
const arr = (v) => Float64Array.from(v);
export const viewAhead = (yaw, pitch) => Array.from(core.viewAhead(yaw, pitch));
export const viewAngles = (cam, target) => Array.from(core.viewAngles(arr(cam), arr(target)));
export const viewTurn = (cam, yaw, pitch, focus, dyaw, dpitch) => Array.from(core.viewTurn(arr(cam), yaw, pitch, focus, dyaw, dpitch));
export const viewAbout = (pivot, cam, yaw, pitch, focus, dyaw, dpitch) => Array.from(core.viewAbout(arr(pivot), arr(cam), yaw, pitch, focus, dyaw, dpitch));
export const viewReach = (d) => core.viewReach(d);
export const viewDepth = (focus, fromMiddle, grid, firstFar) => Array.from(core.viewDepth(focus, fromMiddle, grid, firstFar));
export const viewEase = (f) => core.viewEase(f);
export const viewZoomStep = (focus, nearer) => core.viewZoomStep(focus, nearer);
export const viewPace = (over, focus, fast, dt) => core.viewPace(over, focus, !!fast, dt);
export const viewFrameGrid = (radius, fov, aspect) => Array.from(core.viewFrameGrid(radius, fov, aspect));
export const viewMiddleOf = (places) => Array.from(core.viewMiddleOf(arr(places)));
export const viewAtEdge = (radius, rise) => Array.from(core.viewAtEdge(radius, rise));
export const viewFrameOn = (centre, r, fov, aspect, looking) => Array.from(core.viewFrameOn(arr(centre), r, fov, aspect, arr(looking)));
export const viewToward = (target, cam, away, rise) => Array.from(core.viewToward(arr(target), arr(cam), away, rise));

// the stage (the core's): the world's light, what a change asks of the page, the turn's phase, her sentences as they
// come, the memory each part holds
/// The world's light from its sky's sun (as the sky's maker says it), else its plain sky: { sun, strength, from,
/// zenith, ground, ambient, background, elevation? } — colours [r, g, b] (linear) or as the page names one.
export const lightOf = (sun, sky) => JSON.parse(core.stageLight(sun ? JSON.stringify(sun) : "", JSON.stringify(sky ?? null)));
/// What a change asks of the page that draws it: { aspects, restand, ground, sky, counting, batch, gone, grid, steps,
/// stands, gesture, fresh }.
export const redrawOf = (changes, after, drawn, batchFrom, scale) => JSON.parse(core.stageRedraw(JSON.stringify(changes), JSON.stringify(after), drawn, batchFrom, scale));
/// The turn's phase from its four facts: set(fact, on) → the phase come to, or nothing; mood(hers) → her face.
export const phaseOf = () => new core.Phase();
/// Her words cut into sentences as they come: cut(words, all) → what to say now, or nothing.
export const sentencesOf = () => new core.Sentences();
/// The status sheet's memory rows: [[label, bytes, whole?]] → [[label, said]], their Total last.
export const memoryRows = (rows) => JSON.parse(core.memoryRows(JSON.stringify(rows)));
export const memoryMb = (b) => core.memoryMb(b);
export const memoryCore = (model) => core.memoryCore(String(model));

// the avatar (the core's): her face's layers, a gesture's return to rest, her walk's steps and her head's turn; her
// figure, its bones, its mixer and its morph targets the page's (three.js), set as these say
/// Her face over her shapes' names, drawn from `seed`: mouth, setMood, speak, retrack, gesture, step, weights.
export const faceOf = (names, seed, lengths, walkName) => new ROCKETBOX.Face(JSON.stringify(names), seed >>> 0, JSON.stringify(lengths ?? {}), walkName ?? undefined);
/// A rough track of a text's mouth's shapes, timed: [{ shape, at, until }].
export const roughTrack = (text) => JSON.parse(ROCKETBOX.avatarTrack(String(text)));
/// A step of her walk: [heading, x, z, what she does — 0 turning, 1 stepping, 2 there and turning, 3 there and turned].
export const walkStep = (x, z, rot, tx, tz, turn, dt, pace) => Array.from(ROCKETBOX.avatarWalk(x, z, rot, tx, tz, turn, dt, pace));
/// Her head's eased turn toward the view: [x, y, z, w].
export const gazeTurn = (turned, ahead, toView, on, dt) => Array.from(ROCKETBOX.avatarGaze(Float64Array.from(turned), Float64Array.from(ahead), Float64Array.from(toView), !!on, dt));
/// The mouth's 15 shapes, and the moods' names.
export const avatarVisemes = () => ROCKETBOX.avatarVisemes();
export const avatarMoods = () => ROCKETBOX.avatarMoods();

// the voice and the ear (the core's): a run of sentences one track, her mouth's opening with its sound, the ear's gate
/// Her voice's runs: place(now, startAt, endsAt, track, loud, peak, step) → { fresh, shapes }; openAt(t); stop().
export function runsOf() {
  const r = new core.Runs();
  return { place: (now, startAt, endsAt, track, loud, peak, step) => JSON.parse(r.place(now, startAt, endsAt, JSON.stringify(track), Float64Array.from(loud), peak, step)), openAt: (t) => r.openAt(t), stop: () => r.stop(), get origin() { return r.origin; } };
}
/// Her ear's gate, shut `after` ms past her speaking: tick(now, shut) → whether it is open, where that changed.
export const gateOf = (after) => new core.Gate(after);
/// A voice's short name ("en_US-ljspeech-high": "ljspeech").
export const voiceLabel = (voice) => core.voiceLabel(String(voice));

// --- the browser's database (IndexedDB): conversations kept across reloads --------------------------------------------

export const { openStore, newId } = (() => {
  // matumi's database in the visitor's browser (IndexedDB, "matumi"): what the page keeps across reloads, the
  // browser's own, nothing of it sent anywhere.
  //   conversations  each conversation, keyed by its id (a UUID): { id, at (made), updated, title (the visitor's
  //                  first words), bundle (its world), chat (its words as the page shows them), history (what the
  //                  brain was told and said, its pictures with it), view, grid }
  //   meta           what the page needs beside them: "current" (the open conversation's id)
  // The page keeps a conversation whole, each time, as one write.

  const NAME = "matumi", VERSION = 1;
  const done = (req) => new Promise((ok, no) => { req.onsuccess = () => ok(req.result); req.onerror = () => no(req.error); });

  /// The database opened (made, the first time). Its API: conversations' get, put, all (newest first), and the meta's
  /// get and set; persist(): the browser asked, once, to keep the site's storage.
  async function openStore() {
    const req = indexedDB.open(NAME, VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains("conversations")) db.createObjectStore("conversations", { keyPath: "id" }).createIndex("updated", "updated");
      if (!db.objectStoreNames.contains("meta")) db.createObjectStore("meta");
    };
    const db = await done(req);
    const store = (name, mode = "readonly") => db.transaction(name, mode).objectStore(name);
    return {
      conversations: {
        get: (id) => done(store("conversations").get(id)),
        put: (c) => done(store("conversations", "readwrite").put(c)),
        all: async () => (await done(store("conversations").getAll())).sort((a, b) => (b.updated ?? 0) - (a.updated ?? 0)),
        /// One taken away whole: its record (its world, its words, its history, its pictures) gone from the database.
        delete: (id) => done(store("conversations", "readwrite").delete(id)),
      },
      meta: {
        get: (key) => done(store("meta").get(key)),
        set: (key, value) => done(store("meta", "readwrite").put(value, key)),
        delete: (key) => done(store("meta", "readwrite").delete(key)),
      },
      async persist() {
        try { if (!(await this.meta.get("persisted"))) await this.meta.set("persisted", (await navigator.storage?.persist?.()) ?? false); } catch {}
      },
    };
  }

  /// A conversation's new id.
  const newId = () => crypto.randomUUID();
  return { openStore, newId };
})();

// --- a thing made by its core (sculta, rootcause), as .glb — the same in the page and in Node -------------------------

export const { MAX_BYTES, glbSize, makeThing, ASPECT_ORDER, aspectsOf, inspectThing } = (() => {
  // A thing made by its core, from its pipe, as .glb — the same in the page and in Node: sculta's
  // every part held watertight (its strict solids), rootcause's thing exported by the name its pipe
  // binds; whatever is made held to MAX_BYTES. An error says what the core said. What was made is
  // also said back: its size in metres (width × depth × height), sculta's parts (each one's size and
  // triangles), its warnings and its craftsmanship lint; and, where the core draws it, a picture of it
  // from four sides (sculta's quad: front, right, top, iso) — what the brain is shown of its work.
  const MAX_BYTES = 48 * 1024 * 1024;

  const m = (v) => Number(v).toFixed(2).replace(/\.?0+$/, "");
  const dims = ([w, d, h]) => `${m(w)} × ${m(d)} × ${m(h)} m`;

  /// A .glb's size: its positions' bounds, every mesh's (glTF is Y-up): [width (x), depth (z), height (y)].
  function glbSize(bytes) {
    const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const doc = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + v.getUint32(12, true))));
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (const mesh of doc.meshes ?? []) for (const p of mesh.primitives) {
      const a = doc.accessors[p.attributes.POSITION];
      if (!a?.min || !a?.max) continue;
      for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], a.min[i]); hi[i] = Math.max(hi[i], a.max[i]); }
    }
    return Number.isFinite(lo[0]) ? [hi[0] - lo[0], hi[2] - lo[2], hi[1] - lo[1]] : [0, 0, 0];
  }

  /// cores: { sculta, rootcause } (each loaded, or a function loading it); thing: { name, core, pipe,
  /// export }; picture: a picture made too (sculta's). Its bytes, its size, what is said of it, its picture.
  async function makeThing(cores, thing, { picture = false } = {}) {
    const core = typeof cores[thing.core] === "function" ? await cores[thing.core]() : cores[thing.core];
    if (!core) throw new Error(`no core ${thing.core}`);
    let bytes, report = "", png = null, moves = false, smart = null;
    if (thing.core === "sculta") {
      // (made in sculta's worker where the core is one — the page's — or in place: the checks', in Node)
      const made = core.make ? await core.make(thing.pipe, picture) : scultaMade(core, thing.pipe, picture);
      const parts = made.parts;
      bytes = made.bytes; png = made.png;
      const tris = parts.reduce((n, [, p]) => n + (p.tris ?? 0), 0);
      report = `${parts.length} part${parts.length === 1 ? "" : "s"}, ${tris} triangles: ${parts.slice(0, 40).map(([n, p]) => `${n} ${p.size ? dims([p.size[0], p.size[1], p.size[2]]) : ""} (${p.tris} tris)`).join("; ")}${parts.length > 40 ? `; and ${parts.length - 40} more` : ""}`;
      if (made.warnings.length) report += `. Warnings: ${made.warnings.join("; ")}`;
      if (made.lint) report += `. Lint: ${made.lint}`;
    } else {
      // (the terrain-and-nature core: in the page a worker's client, each of its answers awaited; in Node the core itself)
      await core.eval(thing.pipe);
      // (a thing its pipe gave wind — wind(mode="skinned", …) after a rig — is taken with its wind: its skin, its
      // bones and their sway in time (the core's wind_glb); any other, its mesh)
      try { const said = await core.inspect(thing.export, "summary"); moves = (said?.summary ?? said)?.wind_max_sway_m != null; } catch { moves = false; }
      if (moves) { try { bytes = await core.exportBytes(thing.export, "wind_glb"); } catch { moves = false; } }
      if (!moves) bytes = await core.exportBytes(thing.export, "glb");
      // (a thing its pipe gave a SmartImposter — smart_impostor(…) — is taken with it: its manifest and its three
      // atlases (colour and cover, normals and translucence, the two depths), what its one box is drawn from afar)
      try {
        const manifest = new TextDecoder().decode(await core.exportBytes(thing.export, "smart_impostor_json"));
        smart = { manifest, albedo: await core.exportBytes(thing.export, "smart_impostor_albedo_png"), normal: await core.exportBytes(thing.export, "smart_impostor_normal_png"), depth: await core.exportBytes(thing.export, "smart_impostor_depth_png") };
      } catch { smart = null; }
    }
    if (!bytes?.length) throw new Error("it made nothing");
    // (a thing of the terrain-and-nature core that is too large whole — an old broadleaf's hundreds of thousands
    // of triangles — is taken at the core's own next level of detail that fits, and its report says so)
    if (bytes.length > MAX_BYTES && thing.core === "rootcause" && !moves) {
      const whole = bytes.length;
      for (const level of ["lod1_glb", "lod2_glb", "lod3_glb"]) {
        let lighter = null;
        try { lighter = await core.exportBytes(thing.export, level); } catch { lighter = null; }
        if (lighter?.length && lighter.length <= MAX_BYTES) { bytes = lighter; report += `${report ? "; " : ""}whole it is ${(whole / 1e6).toFixed(0)} MB, more than the page draws (${Math.round(MAX_BYTES / 1048576)} MB): it is drawn at the core's level of detail ${level[3]} (${(lighter.length / 1e6).toFixed(1)} MB). A lower age or height, or another species, gives a lighter thing drawn whole`; break; }
      }
    }
    if (bytes.length > MAX_BYTES) throw new Error(`too large: ${(bytes.length / 1e6).toFixed(1)} MB made, ${MAX_BYTES / 1e6} MB at most`);
    const size = glbSize(bytes);
    return { bytes, size, report: `${dims(size)} (width × depth × height)${report ? `; ${report}` : ""}${moves ? "; it sways in the wind (its wind is drawn)" : ""}${smart ? "; from afar it is drawn as its SmartImposter (one box)" : ""}`, png, moves, smart };
  }

  /// The order a world's aspects are made in: the land first, what lies on it after — its water, its cliffs, its
  /// roads, its snow, then what grows (keeping clear of them) — the sky apart.
  const ASPECT_ORDER = ["land", "water", "cliffs", "roads", "snow", "growth", "sky"];

  /// A world's aspects made by the terrain-and-nature core (one of its own: a world's aspects lean on one another
  /// by the words they bind — land, water, cliffs, roads — so they are made in order, in one core, apart from the
  /// things'). core: the core, or a function loading it. Gives make(aspect, all): the aspect ({ aspect, pipe,
  /// export }) of a world whose aspects are `all`, made — what it leans on made first, each made again only when
  /// it or what it leans on has changed — as { bytes } (.glb), or { sky } (the sky's description). An error says
  /// what the core said.
  function aspectsOf(core) {
    const bound = new Map(), kept = new Map();
    async function make(aspect, all = [aspect]) {
      const rc = typeof core === "function" ? await core() : core;
      if (!rc) throw new Error("no core rootcause");
      const of = (k) => all.find((a) => a.aspect === k);
      // (an aspect taken away, the core holding it still: begun again, so nothing leans on what is gone)
      if ([...bound.keys()].some((k) => !of(k))) { await rc.reset(); bound.clear(); }
      // (an aspect's key: its pipe, and the pipes of those made before it that it may lean on)
      const key = (k) => ASPECT_ORDER.slice(0, ASPECT_ORDER.indexOf(k) + 1).filter((x) => k === "sky" ? x === "sky" : x !== "sky").map((x) => of(x)?.pipe ?? "").join("\n\u0000");
      const ensure = async (k) => { const a = of(k); if (a && bound.get(k) !== key(k)) { await rc.eval(a.pipe); bound.set(k, key(k)); } };
      if (aspect.aspect !== "sky") for (const k of ASPECT_ORDER.slice(0, ASPECT_ORDER.indexOf(aspect.aspect))) if (k !== "sky") await ensure(k);
      await ensure(aspect.aspect);
      const k = `${aspect.aspect}\n${key(aspect.aspect)}`;
      if (!kept.has(k)) {
        if (aspect.aspect === "sky") {
          let sky = JSON.parse(new TextDecoder().decode(await rc.exportBytes(aspect.export, "sky_json", "three_js")));
          // (a sun asked lower than the sky's maker gives — neural_clouds holds it at 5 degrees — is given all the same:
          // the same sun and clouds as the core's other sky, a biome's weather, which goes down to night. What was
          // asked is what is drawn; the sky says that it was made so.)
          const asked = /sun_elev\s*=\s*(-?[0-9.]+)/.exec(aspect.pipe ?? ""), want = asked ? Number(asked[1]) : null;
          if (want !== null && Number.isFinite(want) && want < (sky?.sun?.elevation_deg ?? want) - 0.6) {
            const az = Number(/sun_az\s*=\s*(-?[0-9.]+)/.exec(aspect.pipe)?.[1] ?? 180), cover = Number(/coverage\s*=\s*([0-9.]+)/.exec(aspect.pipe)?.[1] ?? 0.3);
            const weather = cover > 0.75 ? "overcast" : cover > 0.45 ? "cloudy" : "fair";
            try {
              await rc.eval(`_sky_low = biome_world(biome="04_temperate_broadleaf", weather="${weather}", sun_elev=${Math.max(want, -12)}, sun_az=${az}, road=false, size=33, tex_res=64)`);
              const low = JSON.parse(new TextDecoder().decode(await rc.exportBytes("_sky_low", "sky_json", "three_js")));
              if (low?.sun?.light_direction_target) { low.made_as = `a biome's ${weather} weather, for a sun at ${low.sun.elevation_deg} degrees (its own maker holds the sun at ${sky.sun.elevation_deg} or more)`; sky = low; }
            } catch { /* (the sky as its own maker gave it) */ }
          }
          if (!sky?.sun?.light_direction_target) throw new Error("its sky says no sun (a sky's pipe binds sky to what has a sky: neural_clouds, biome_world, planet_tile)");
          kept.set(k, { sky });
        } else {
          const bytes = await rc.exportBytes(aspect.export, "glb");
          if (!bytes?.length) throw new Error("it made nothing");
          // (what grows on it, where the core placed any: each plant's species, place, height and turn — asked for
          // three.js, the page's own axes; an aspect with none is refused this, and has none)
          let plants = null;
          try { plants = JSON.parse(new TextDecoder().decode(await rc.exportBytes(aspect.export, "instances_json", "three_js"))); } catch { plants = null; }
          // (a land's heights, where it is a terrain: its grid of points in metres — the core's height_r16 over its
          // range — with the grid's spacing and origin; what its sea's depth is reckoned from)
          let heights = null;
          if (aspect.aspect === "land") try {
            const t = await rc.inspect(aspect.export, "terrain"), raw = await rc.exportBytes(aspect.export, "height_r16");
            const [lo, hi] = t.elevation_range_m, n = t.grid[0], u = new Uint16Array(raw.buffer, raw.byteOffset, raw.byteLength >> 1);
            if (u.length === n * t.grid[1] && n === t.grid[1]) heights = { n, cell: t.cell_size_m, origin: t.origin_xy_m, metres: Float32Array.from(u, (v) => lo + (v / 65535) * (hi - lo)) };
          } catch { heights = null; }
          // (and, of a land the core baked a colour for: its splat map — which material lies where — and what it is)
          let splat = null, kind = "";
          if (aspect.aspect === "land") { try { splat = await rc.exportBytes(aspect.export, "splat_png"); kind = String((await rc.inspect(aspect.export, "summary"))?.summary?.species ?? ""); } catch { splat = null; } }
          kept.set(k, { bytes, size: glbSize(bytes), plants: plants?.instances?.length ? plants : null, heights, splat, kind });
        }
        // (only what the world holds now is kept: each aspect's latest)
        for (const old of [...kept.keys()]) if (old !== k && old.startsWith(`${aspect.aspect}\n`)) kept.delete(old);
      }
      return kept.get(k);
    }
    /// What the core says of an aspect it made, by a detail (its inspect: summary, terrain, water, road, geology,
    /// ecology, atmosphere): the aspect made first, as the world has it.
    make.inspect = async (aspect, all, detail) => {
      await make(aspect, all);
      const rc = typeof core === "function" ? await core() : core;
      return rc.inspect(aspect.export, detail);
    };
    /// What the core says of itself, by a detail that names nothing (species, spec, gbnf, materials, jolteon, list).
    make.inspectWhole = async (detail) => {
      const rc = typeof core === "function" ? await core() : core;
      return rc.inspect(null, detail);
    };
    return make;
  }

  /// What the terrain-and-nature core says of a thing it made, by a detail (its inspect: summary, biomech, lods,
  /// geology, …): the thing made (its pipe) in the things' core, then asked.
  async function inspectThing(cores, thing, detail) {
    const core = typeof cores[thing.core] === "function" ? await cores[thing.core]() : cores[thing.core];
    if (thing.core !== "rootcause" || !core) throw new Error(`no core rootcause for thing "${thing.name}"`);
    await core.eval(thing.pipe);
    return core.inspect(thing.export, detail);
  }
  return { MAX_BYTES, glbSize, makeThing, ASPECT_ORDER, aspectsOf, inspectThing };
})();

// --- the avatar's figure (three.js), set as her face's reckonings say -------------------------------------------------

export const { track, avatarOf } = (() => {
  // An avatar in the page: its gestures (its animations) played by a mixer, one cross-faded into the
  // next; its face (its morph targets) the sum of layers, set every frame —
  //   mouth   a shape set by hand (mouth(shape, weight))
  //   mood    a few of the face's shapes, cross-faded from one mood to the next (mood(name))
  //   speech  the mouth's shapes on a timed track (speak(track); say(text): a rough track of a text)
  //   life    blinks, now and then, and the eyes' glances, a little at random (life(on))
  // and its head turned toward the visitor's view, within a neck's reach; and its walking (goTo): turned
  // toward where it goes, its walk played in place while it is carried there at the walk's own pace
  // (its feet not sliding), on the ground under it, then turned as it is told and at rest. Its shapes are found by the
  // end of their names (the face's common names: "aa", "PP", "EyeBlinkLeft", "MouthSmileLeft"), so
  // an avatar whose shapes are named as most are needs nothing of its own.

  // (her face's reckonings — its layers, her moods, her speech's shapes, her life's blinks and glances, a gesture's
  // return to rest, her walk's steps and her head's turn — are the matumi core's (its avatar); here, her figure as
  // three.js holds it, set as they say)

  /// A rough track of a text's mouth's shapes, timed: [{ shape, at, until }] in seconds from its start.
  const track = (text) => roughTrack(text);

  /// The avatar's controls, over its glTF (its scene, its animations), seen by `camera`.
  function avatarOf(gltf, camera, more = null) {
    const figure = gltf.scene;
    const skinned = [];
    figure.traverse((o) => { if (o.isSkinnedMesh) skinned.push(o); });
    const faces = skinned.filter((o) => o.morphTargetDictionary && Object.keys(o.morphTargetDictionary).length);
    const names = Object.keys(faces[0]?.morphTargetDictionary ?? {});
    // (each shape's place in each face's morph targets, by its index among her names)
    const slots = faces.map((f) => names.map((n) => f.morphTargetDictionary[n]));
    const mixer = new AnimationMixer(figure);
    const actions = Object.fromEntries(gltf.animations.map((c) => [c.name, mixer.clipAction(c)]));
    // (how far she reaches to each side over all her gestures: each gesture stepped through once, her bones'
    // farthest places to the left and the right, with a hand's flesh more — what her place in the view leaves room for)
    let reach = null;
    try {
      const bones = [], p = new Vector3(); let lo = Infinity, hi = -Infinity;
      figure.traverse((o) => { if (o.isBone) bones.push(o); });
      for (const c of gltf.animations) {
        if (/^walk/.test(c.name)) continue;
        const a = actions[c.name]; a.reset(); a.play();
        for (let k = 0; k <= 8; k++) { mixer.setTime((c.duration * k) / 8); figure.updateMatrixWorld(true); for (const b of bones) { b.getWorldPosition(p); lo = Math.min(lo, p.x); hi = Math.max(hi, p.x); } }
        a.stop();
      }
      mixer.setTime(0); figure.updateMatrixWorld(true);
      if (Number.isFinite(lo)) reach = [lo - 0.07, hi + 0.07];
    } catch { reach = null; }
    let head = null;
    figure.traverse((o) => { if (!head && o.isBone && /head$/i.test(o.name)) head = o; });
    // (the head's rest, as the avatar was made: what "facing ahead" is for it)
    figure.updateMatrixWorld(true);
    const restInverse = head ? head.getWorldQuaternion(new Quaternion()).invert() : null;
    const restFigure = figure.getWorldQuaternion(new Quaternion());
    const figureTurn = new Quaternion();

    const state = { gesture: null, mood: "neutral", blinks: 0, glances: 0, spoken: 0, speaking: false, life: true, gaze: true };
    // walking: its walk (the first gesture named walk…), its pace (the clip's own, kept by the build)
    const walkName = Object.keys(actions).find((n) => /^walk/.test(n)) ?? null;
    // (her face, the core's: drawn from a seed of this visit's own)
    // (and the gestures her core holds — more: { names: [{ name, duration }], clip: (name) => a Promise of its tracks }
    // — each made an action of hers the first time it is asked for)
    const lengths = { ...Object.fromEntries((more?.names ?? []).map((g) => [g.name, g.duration])), ...Object.fromEntries(gltf.animations.map((c) => [c.name, c.duration])) };
    // (a bone's name as her file's tracks say it)
    const boneNames = new Map();
    for (const c of gltf.animations) for (const t of c.tracks ?? []) { const dot = t.name.lastIndexOf("."); boneNames.set(t.name.slice(0, dot).replace(/[\s_]/g, ""), t.name.slice(0, dot)); }
    const clipOf = (c) => new AnimationClip(c.name, c.duration, c.tracks.map((t) => {
      const bone = boneNames.get(t.bone.replace(/[\s_]/g, "")) ?? t.bone.replace(/\s/g, "_");
      return t.path === "rotation" ? new QuaternionKeyframeTrack(`${bone}.quaternion`, t.times, t.values) : new VectorKeyframeTrack(`${bone}.position`, t.times, t.values);
    }));
    let asked = null;
    const face = faceOf(names, (Math.random() * 4294967296) >>> 0, lengths, walkName);
    const told = () => { state.mood = face.mood; state.blinks = face.blinks; state.glances = face.glances; state.spoken = face.spoken; state.speaking = face.speaking; state.life = face.life; };
    let playing = null;
    let turned = [0, 0, 0, 1];

    // (a gesture played once returns to its rest, the gesture it stood in before: its idle)
    const gesture = (name, fade = 0.4, once = false) => {
      asked = name;
      // (one her core holds: fetched from it, made hers, then played — if no other was asked meanwhile)
      if (!actions[name] && more && lengths[name] !== undefined) {
        more.clip(name).then((c) => { actions[name] ??= mixer.clipAction(clipOf(c)); if (asked === name) gesture(name, fade, once); }).catch((e) => { state.fault = String(e?.message ?? e); });
        return;
      }
      const next = actions[name];
      if (!next) throw new Error(`no gesture ${name} (it has: ${Object.keys(lengths).join(", ")})`);
      next.reset().play();
      if (playing && playing !== next) playing.crossFadeTo(next, fade, false);
      playing = next;
      state.gesture = name;
      face.gesture(name, fade, once);
    };
    const mouth = (name, weight) => face.mouth(name, weight);
    const mood = (name, fade = 0.4) => { face.setMood(name, fade); told(); };
    // (her face set shape by shape: { shape: 0..1 }, held like a mood)
    const ownFace = (shapes, fade = 0.4) => { face.setFace(JSON.stringify(shapes ?? {}), fade); told(); };
    // (a track played: on this avatar's own clock from now, or on a clock given — the sound's own, seconds from its
    // start, so the mouth keeps the sound's time; gain(t): how far the mouth opens at t, from 0 to 1 — the sound's
    // loudness — where given. A track may grow while it plays: what is said next, added to its end — given to the
    // core again as it grows)
    let speech = null;
    const speak = (t, { clock = null, gain = null } = {}) => { speech = { track: t, sent: t.length }; const end = face.speak(JSON.stringify(t), clock ?? undefined, gain ?? undefined); state.speaking = true; return end; };
    const say = (text) => speak(track(text));

    // its head toward the view: the turn from where it faces to the camera, within the neck's reach,
    // eased in; laid over the gesture's own pose of it, every frame
    const ahead = new Vector3(), toView = new Vector3(), at = new Vector3(), want = new Quaternion(), q = new Quaternion(), parent = new Quaternion();
    // (where its head faces: the figure's ahead, +z, as it stood when made, turned as its head has
    // turned since)
    function facing(out) {
      head.getWorldQuaternion(q).multiply(restInverse);
      return out.set(0, 0, 1).applyQuaternion(restFigure).applyQuaternion(q);
    }
    // (where her chest faces, the same way: her head turns to the view only while her body faces it — turned
    // away in a dance, her head goes with her body, not over her shoulder)
    let chest = null;
    figure.traverse((o) => { if (o.isBone && /spine2$/i.test(o.name)) chest = o; });
    figure.traverse((o) => { if (!chest && o.isBone && /spine1?$/i.test(o.name)) chest = o; });
    const chestRest = chest ? chest.getWorldQuaternion(new Quaternion()).invert() : null, chestAhead = new Vector3(), qc = new Quaternion();
    const bodyFaces = () => {
      if (!chest) return true;
      chest.getWorldQuaternion(qc).multiply(chestRest);
      return chestAhead.set(0, 0, 1).applyQuaternion(restFigure).applyQuaternion(qc).dot(toView) > 0.34;   // (within 70 degrees)
    };
    // (the head's pose as the gesture last set it: a held gesture may not set it again, and the turn
    // is laid over that pose, never over itself)
    const posed = new Quaternion(), ours = new Quaternion(), bow = new Quaternion(), BOW_Q = new URLSearchParams(globalThis.location?.search ?? ""), BOW_AXIS = new Vector3(...(BOW_Q.get("bowaxis") ?? "0,0,1").split(",").map(Number)), BOW = Number(BOW_Q.get("bow") ?? 0.5), WAKE = 2;
    let waking = 0;
    function gazing(dt) {
      if (!head) return;
      if (head.quaternion.equals(ours)) head.quaternion.copy(posed);
      else posed.copy(head.quaternion);
      figure.updateMatrixWorld(true);
      head.getWorldPosition(at);
      toView.copy(camera.position).sub(at).normalize();
      facing(ahead);
      // (the turn toward the view, within the neck's reach, eased in — beyond its reach behind it, ahead: the core's)
      turned = gazeTurn(turned, ahead.toArray(), toView.toArray(), state.gaze && bodyFaces(), dt);
      want.set(...turned);
      // its head's world turn, the eased one laid over it, made its own again
      head.getWorldQuaternion(q).premultiply(want);
      head.parent.getWorldQuaternion(parent).invert();
      head.quaternion.copy(parent.multiply(q));
      // (waking: her head bowed at first, coming up to the view over two seconds, eased — at first sight and each
      // time she is shown again)
      if (waking < WAKE) { waking += dt; const k = Math.min(1, waking / WAKE), left = 1 - k * k * (3 - 2 * k); head.quaternion.multiply(bow.setFromAxisAngle(BOW_AXIS, BOW * left)); }
      ours.copy(head.quaternion);
      head.updateMatrixWorld(true);
    }

    // every frame: the gesture moved on, the head turned, the face's layers summed and set
    function tick(dt) {
      const due = face.step(dt);
      if (due) gesture(due);
      walking(dt);
      mixer.update(dt);
      gazing(dt);
      // (a track grown or cut since it was given: given again)
      if (speech && speech.track.length !== speech.sent) { speech.sent = speech.track.length; face.retrack(JSON.stringify(speech.track)); }
      const w = face.weights(dt);
      for (let j = 0; j < w.length; j += 2) for (let f = 0; f < faces.length; f++) {
        const i = slots[f][w[j]];
        if (i !== undefined) faces[f].morphTargetInfluences[i] = w[j + 1];
      }
      told();
      if (!state.speaking) speech = null;
    }
    // (the angle, in degrees, from where the figure faces and from where its head faces, to the view)
    const gaze = () => {
      if (!head) return null;
      head.getWorldPosition(at);
      toView.copy(camera.position).sub(at).normalize();
      figure.getWorldQuaternion(figureTurn);
      const body = new Vector3(0, 0, 1).applyQuaternion(figureTurn);
      const deg = (v) => Math.round((Math.acos(Math.max(-1, Math.min(1, v.dot(toView)))) * 180) / Math.PI);
      return { body: deg(body), head: deg(facing(ahead)) };
    };
    const bounds = () => skinned.map((o) => { const b = new Box3().setFromObject(o, true); return [b.min.toArray(), b.max.toArray()]; });
    const pace = gltf.animations.find((c) => c.name === walkName)?.userData?.speed ?? 1.2;
    let walk = null;
    /// Walk to [x, z] (groundAt(x, z): the height there), then turn to `turn` degrees; then(): when there.
    const goTo = (x, z, turn, groundAt, then) => { walk = { to: [x, z], turn: (turn * Math.PI) / 180, groundAt, then }; state.walking = true; };
    // (each step the core's: turning toward where it goes, stepping there, there and turning, there and turned)
    function walking(dt) {
      if (!walk) return;
      const p = figure.position;
      const [rot, x, z, does] = walkStep(p.x, p.z, figure.rotation.y, walk.to[0], walk.to[1], walk.turn, dt, pace);
      if (does === 1 && walkName && state.gesture !== walkName) gesture(walkName, 0.3);
      if (does >= 2 && walkName && state.gesture === walkName) gesture(face.rest ?? walkName, 0.4);
      figure.rotation.y = rot;
      if (does === 1) {
        p.x = x;
        p.z = z;
        try { p.y = walk.groundAt(p.x, p.z); } catch { /* (off the land: kept at its height) */ }
      }
      if (does === 3) {
        const then = walk.then;
        walk = null;
        state.walking = false;
        then?.();
      }
    }
    const hold = (on) => { mixer.timeScale = on ? 0 : 1; };
    const life = (on) => { face.life = !!on; state.life = !!on; };
    // (waking: her head as it is when she is first seen — not yet turned to the view — so it turns to the view
    // again, eased, as it did then)
    const wake = () => { turned = [0, 0, 0, 1]; waking = 0; };
    return { figure, head, skinned, reach, wake, shapes: names.length, gestures: [...new Set([...Object.keys(actions), ...Object.keys(lengths)])], state,
      gesture, mouth, mood, face: ownFace, speak, say, life, hold, bounds, gaze, tick, goTo, walkName };
  }
  return { track, avatarOf };
})();

// --- the voice's cores loaded and asked (the page's worker and Node) --------------------------------------------------

export const { loadMouth } = (() => {
  // The mouth's voice, loaded and asked — the same in the page's worker and in Node (a check): the text core (a
  // sentence's phonemes in the voice's own language, their ids), the phonemizer it calls for each run of text
  // (espeak-ng in WebAssembly), and the voice's core (a Kokoro or a Piper voice on burn in WebAssembly) with its weights,
  // taken in pieces as they come. A sentence in; its samples, their rate and its phonemes (IPA, its punctuation
  // kept) out — the phonemes are what the mouth's shapes are made of (the matumi core's visemes), the very ones the voice read.
  // Its files are the folder's that make mouth-models copied in, named by its mouth.json.

  /// base: the folder's URL (its modules imported from it); bytes(name): a file of it whole; pieces(name, each): a
  /// file of it a piece at a time (each(bytes), in order: the weights, never whole here); threads: its pool's size
  /// (0: none; not said: the device's, as its pool reckons); tell(step): each step said as it is done.
  async function loadMouth({ base, bytes, pieces, threads, tell = () => {} }) {
    const said = JSON.parse(new TextDecoder().decode(await bytes("mouth.json")));
    const kokoro = said.model === "kokoro";
    const T = await import(new URL(said.text, base).href);
    await T.default({ module_or_path: await WebAssembly.compile(await bytes(said.textWasm)) });
    tell("the text core");
    const { phonemize } = await import(new URL(said.phonemizer, base).href);
    const { start } = await import(new URL(said.threads, base).href);
    const core = await start(new URL(said.core, base).href, await WebAssembly.compile(await bytes(said.wasm)), tell, threads);
    tell("the voice's core");
    // (its memory: the voice's core's, its threads' the same; the text core's)
    const memories = [(await core.default()).memory, (await T.default()).memory];
    const configText = new TextDecoder().decode(await bytes(said.config)), config = JSON.parse(configText);
    // the model's own: its text's ids, its reader, how it reads a sentence (Kokoro: in its voice's style, the
    // style's table's row for the sentence's length; Piper: its voice's scales). Its ids: a lead-in, then each
    // phoneme the model knows — Piper's each followed by a pad — then a tail; `known`: the phonemes it has ids for
    let ids, reader, read, rate, lang, known, step, styleOf = async () => undefined;
    if (kokoro) {
      const tokens = new T.Tokenizer(configText), b = await bytes(said.style);
      const styles = new Float32Array(b.buffer, b.byteOffset, b.byteLength / 4);
      reader = core.Reader.begin();
      ids = (ipa) => tokens.ids(ipa);
      // (another voice's style, by its file's name beside this one's — "am_adam": am_adam.bin — read once, kept;
      // where there is no such file, its own)
      const others = new Map();
      styleOf = async (name) => { if (!name) return styles; if (!others.has(name)) { let t = styles; try { const o = await bytes(`${String(name).replace(/[^A-Za-z0-9_-]/g, "")}.bin`); if (o?.byteLength >= 1024) t = new Float32Array(o.buffer, o.byteOffset, Math.floor(o.byteLength / 4)); } catch { /* (not here: her own) */ } others.set(name, t); } return others.get(name); };
      read = (is, speed, table = styles) => { const row = 256 * Math.min(Math.max(is.length - 2, 0), table.length / 256 - 1); return reader.read_timed(is, table.slice(row, row + 256), speed); };
      rate = said.rate; lang = said.accent === "b" ? "en-gb" : "en-us"; known = new Set(Object.keys(config.vocab)); step = 1;
    } else {
      const text = new T.PiperText(configText);
      reader = core.Voice.begin();
      ids = (ipa) => text.ids(ipa);
      read = (is, speed) => reader.read_timed(is, text.scales(speed));
      rate = text.rate(); lang = text.lang(); known = new Set(Object.keys(config.phoneme_id_map)); step = 2;
    }
    await pieces(said.weights, (piece) => reader.piece(piece));
    reader.ready();
    tell("the voice's weights");
    // (how it reads a sentence's times, its phonemes known: the matumi core's — made ready here, in the voice's worker)
    await initMatumi();
    const timing = new MATUMI.Timing(JSON.stringify([...known]), step);
    // (its espeak-ng loaded: the first run of text)
    await phonemize("hello", lang);
    tell("the phonemizer");
    const phonemes = (sentence) => (kokoro ? T.phonemes(sentence, said.accent, phonemize) : T.piper_phonemes(sentence, lang, phonemize));
    return {
      model: said.model ?? "piper", voice: said.voice, dtype: said.dtype, rate, lang,
      /// The bytes its cores hold now (their WebAssembly memories: the weights, what reading a sentence takes).
      memory: () => memories.reduce((n, m) => n + (m?.buffer?.byteLength ?? 0), 0),
      /// A sentence said: its samples (Float32Array), their rate, its phonemes (IPA), and its times (seconds, the
      /// voice's own: its frames, each `hop` samples): `{ lead, each, tail }` — each codepoint of the IPA its own
      /// (one the model has no id for: none) — or null where its ids do not fit its IPA.
      async say(sentence, speed = 1, style = null) {
        const ipa = await phonemes(sentence);
        const is = ids(ipa);
        const timed = read(is, speed, await styleOf(style));
        const pcm = timed.samples, hop = timed.hop, frames = Float64Array.from(timed.frames);
        timed.free();
        // (its times, each phoneme's, and its samples never past full scale: the matumi core's)
        const times = JSON.parse(timing.times(frames, hop, rate, ipa));
        MATUMI.voiceLimit(pcm);
        return { pcm, rate, ipa, times };
      },
    };
  }
  return { loadMouth };
})();

// --- the ear's cores loaded and asked (the page's worker and Node) ----------------------------------------------------

export const { loadEar } = (() => {
  // The ear, loaded and asked — the same in the page's worker and in Node (a check): the dictation core (a
  // microphone's sound cut at its pauses into pieces, each a 16 kHz WAV: no model) and the ear's core (Parakeet
  // Realtime EOU on burn in WebAssembly) with its weights, its encoder's taken in pieces as they come. A piece in;
  // its words and where its utterance ends out. Its files are the folder's that make ear-models copied in, named
  // by its ear.json.

  /// base: the folder's URL (its modules imported from it); bytes(name): a file of it whole; pieces(name, each): a
  /// file of it a piece at a time (the encoder's weights, never whole here); threads: its pool's size (0: none; not
  /// said: the device's); tell(step): each step said as it is done.
  async function loadEar({ base, bytes, pieces, threads, tell = () => {} }) {
    const text = (b) => new TextDecoder().decode(b);
    const said = JSON.parse(text(await bytes("ear.json")));
    const L = await import(new URL(said.live, base).href);
    await L.default({ module_or_path: await WebAssembly.compile(await bytes(said.liveWasm)) });
    tell("the dictation core");
    const { start } = await import(new URL(said.threads, base).href);
    const core = await start(new URL(said.core, base).href, await WebAssembly.compile(await bytes(said.wasm)), tell, threads);
    tell("the ear's core");
    // (its memory: the ear's core's, its threads' the same; the dictation core's)
    const memories = [(await core.default()).memory, (await L.default()).memory];
    const hearer = core.Hearer.begin(await bytes(said.features), await bytes(said.decoder), text(await bytes(said.vocab)));
    await pieces(said.encoder, (piece) => hearer.piece(piece));
    hearer.ready();
    tell("the ear's weights");
    return {
      model: said.model, dtype: said.dtype,
      /// The bytes its cores hold now (their WebAssembly memories).
      memory: () => memories.reduce((n, m) => n + (m?.buffer?.byteLength ?? 0), 0),
      /// A microphone's sound, at its own rate (Hz): push(samples) gives, in order, each step's level ({ db,
      /// speaking }) and each piece cut at its pause ({ wav }); stop() what is left as its last piece, or null.
      live: (rate) => new L.SttLive(rate),
      /// A piece (a WAV, 16 kHz, mono) heard: { text, end, encode, decode } — its words; end: where its utterance
      /// ends (seconds), or null where the speaker has not ended; the seconds its encoder and its decoder took.
      hear: (wav) => JSON.parse(hearer.words(wav)),
    };
  }
  return { loadEar };
})();

// --- the workers, started from Blob URLs that import this shim (so they come from wherever it does) -----------------

// A large file, kept: one whose address names its revision (…/resolve/<a commit's 40 digits>/…: what is there never
// changes) is put in the browser's own store of responses (Cache Storage) when it has come whole, and read from
// there from then on. Its host says of it "do not store" and sends the browser on to an address that changes, so
// the browser's cache never holds it and each visit fetched it all again. Any other address: fetched as it is.
const KEPT_FILES = "matumi-files-1";
const keptFetch = async (url) => {
  if (!/\/resolve\/[0-9a-f]{40}\//.test(url) || typeof caches === "undefined") return fetch(url);
  let store = null;
  try { store = await caches.open(KEPT_FILES); const have = await store.match(url); if (have) return have; } catch { store = null; }
  const r = await fetch(url);
  if (store && r.status === 200) store.put(url, r.clone()).catch(() => {});
  return r;
};
// (and what it kept of another revision, let go: the files' host as the page's settings now say it)
const keptOnly = async (base) => {
  if (typeof caches === "undefined") return;
  try { const store = await caches.open(KEPT_FILES); for (const k of await store.keys()) if (!base || !k.url.startsWith(base)) await store.delete(k); } catch {}
};

function serveMouth(base, files = base) {
  // The mouth's worker: the voice made off the page's thread (mouth-core.js: the text core, the phonemizer, the
  // voice's core with its pool of threads, its weights) — loaded once, then each sentence said in its turn: its
  // samples (given over, not copied), their rate, its phonemes, how long the voice held each. Its files are the page's own server's
  // (/models/mouth/: what make mouth-models copied in).

  // (its files — its weights, its cores' wasm, its voices' styles — from where the page's settings say, a host of
  // large files; its scripts always the page's own: a host of files may not serve them as scripts)
  const got = async (name) => { const r = await keptFetch(files + name); if (!r.ok) throw new Error(`the mouth's ${name}: ${r.status}`); return r; };
  const bytes = async (name) => new Uint8Array(await (await got(name)).arrayBuffer());
  // (a file a piece at a time, as it comes: how far it has come told to the page)
  const pieces = async (name, each) => {
    const r = await got(name), total = Number(r.headers.get("content-length")) || 0, reader = r.body.getReader();
    // (told to the page when the percent changes, not at each piece: a fast line brings many thousands of pieces)
    for (let done = 0, said = -1; ;) {
      const { done: over, value } = await reader.read();
      if (over) break;
      each(value);
      done += value.length;
      const now = total ? Math.floor((100 * done) / total) : Math.floor(done / (4 << 20));
      if (now !== said) { said = now; self.postMessage({ type: "progress", done, total }); }
    }
  };
  let mouth = null, loading = null, turn = Promise.resolve();
  self.onmessage = ({ data }) => {
    // (what it holds, said at once: not waiting its turn behind what it is saying)
    if (data.type === "memory") { self.postMessage({ type: "memory", bytes: mouth?.memory() ?? 0, model: mouth?.model ?? null }); return; }
    // (one at a time, in the order asked: the phonemizer and the voice are each one, not re-entered)
    turn = turn.then(async () => {
      if (data.type === "load") {
        try {
          mouth ??= await (loading ??= loadMouth({ base, bytes, pieces, threads: data.threads, tell: (step) => self.postMessage({ type: "step", step }) }));
          self.postMessage({ type: "loaded", voice: mouth.voice, dtype: mouth.dtype, rate: mouth.rate, isolated: self.crossOriginIsolated === true });
        } catch (e) { loading = null; self.postMessage({ type: "failed", message: String(e?.message ?? e) }); }
      } else if (data.type === "say") {
        try {
          if (!mouth) throw new Error("the voice is not loaded");
          const t = performance.now();
          const { pcm, rate, ipa, times } = await mouth.say(data.text, data.speed ?? 1, data.style ?? null);
          self.postMessage({ type: "said", id: data.id, pcm, rate, ipa, times, ms: Math.round(performance.now() - t) }, [pcm.buffer]);
        } catch (e) { self.postMessage({ type: "said", id: data.id, error: String(e?.message ?? e) }); }
      }
    });
  };
}

function serveEar(base, files = base) {
  // The ear's worker: the visitor heard off the page's thread (ear-core.js: the dictation core, the ear's core with
  // its pool of threads, its weights) — loaded once; then a microphone's samples, come straight from the sound's
  // thread over a port the page hands on, cut at their pauses into pieces, each piece heard: its words and whether
  // its utterance has ended. Shut (the avatar speaking, the brain at work), it hears nothing and keeps nothing.
  // Its files are the page's own server's (/models/ear/: what make ear-models copied in).

  const got = async (name) => { const r = await keptFetch(files + name); if (!r.ok) throw new Error(`the ear's ${name}: ${r.status}`); return r; };
  const bytes = async (name) => new Uint8Array(await (await got(name)).arrayBuffer());
  const pieces = async (name, each) => {
    const r = await got(name), total = Number(r.headers.get("content-length")) || 0, reader = r.body.getReader();
    // (told to the page when the percent changes, not at each piece: a fast line brings many thousands of pieces)
    for (let done = 0, said = -1; ;) {
      const { done: over, value } = await reader.read();
      if (over) break;
      each(value);
      done += value.length;
      const now = total ? Math.floor((100 * done) / total) : Math.floor(done / (4 << 20));
      if (now !== said) { said = now; self.postMessage({ type: "progress", done, total }); }
    }
  };
  let ear = null, loading = null, live = null, port = null, rate = 0, open = true;
  // a piece heard: its words, whether its utterance ended, how long it is and how long hearing it took
  const hear = (wav) => {
    const t = performance.now();
    try {
      const h = ear.hear(wav);
      self.postMessage({ type: "heard", text: h.text, end: h.end, secs: (wav.length - 44) / 32000, ms: Math.round(performance.now() - t) });
    } catch (e) { self.postMessage({ type: "failed", message: String(e?.message ?? e) }); }
  };
  const fresh = () => { live?.free(); live = rate ? ear.live(rate) : null; };
  self.onmessage = async ({ data }) => {
    if (data.type === "load") {
      try {
        ear ??= await (loading ??= loadEar({ base, bytes, pieces, threads: data.threads, tell: (step) => self.postMessage({ type: "step", step }) }));
        self.postMessage({ type: "loaded", model: ear.model, dtype: ear.dtype, isolated: self.crossOriginIsolated === true });
      } catch (e) { loading = null; self.postMessage({ type: "failed", message: String(e?.message ?? e) }); }
    } else if (data.type === "port") {
      // a microphone's samples from here on: its rate, the port they come over
      port?.close();
      port = data.port;
      rate = data.rate;
      fresh();
      // (a floor of noise under the microphone's sound, at -60 dB: the dictation core judges a voice against the
      // room's own level, and a clean microphone gives it none — the browser's noise suppression leaves exact
      // silence between words, against which it marks no voice at all, and in a very quiet room the smallest sound
      // is a voice. With the floor a voice at -40 dB is heard and a sound at -55 dB is not; a noisy room is as it was.)
      const FLOOR = Math.pow(10, -60 / 20) * Math.sqrt(3);
      port.onmessage = ({ data }) => {
        if (!live || !open) return;
        const samples = new Float32Array(data.length);
        for (let i = 0; i < data.length; i++) samples[i] = data[i] + (Math.random() * 2 - 1) * FLOOR;
        for (const h of live.push(samples)) {
          if (h.wav) hear(h.wav);
          else self.postMessage({ type: "level", db: h.db, speaking: h.speaking });
        }
      };
    } else if (data.type === "memory") {
      self.postMessage({ type: "memory", bytes: ear?.memory() ?? 0, model: ear?.model ?? null });
    } else if (data.type === "gate") {
      // shut: what was being heard let go, unheard; opened: heard afresh
      if (open && !data.open) { live?.stop(); fresh(); self.postMessage({ type: "level", db: -100, speaking: false }); }
      open = !!data.open;
    } else if (data.type === "stop") {
      // the listening over: what is left heard as its last piece
      const wav = live && open ? live.stop() : null;
      live?.free();
      live = null;
      rate = 0;
      port?.close();
      port = null;
      if (wav) hear(wav);
      self.postMessage({ type: "stopped" });
    }
  };
}

/// A worker's side (in the worker this shim was imported into): the voice's ("mouth"), the ear's, its models' folder
/// `base` — or the reader's: worlds read by the core, off the page's thread.
/// A thing made whole by sculta, in a session of its own: its parts (every binding but a helper's, "_name"), each
/// held watertight; its scene's .glb; its warnings; its lint where it is not clean; its picture where asked — every
/// part of it together, the scene's.
function scultaMade(core, pipe, picture, assets = null) {
  const s = core.createSession();
  try {
    // (a mesh the visitor brought in, where the script loads it: given to this session too)
    for (const [name, bytes] of assets ?? []) if (pipe.includes(`"${name}"`)) s.insertAsset(name, bytes);
    const out = s.eval(pipe);
    const parts = Object.entries(out?.parts ?? {}).filter(([n]) => !n.startsWith("_"));
    const leaky = parts.filter(([, p]) => p.watertight === false).map(([n]) => n);
    if (leaky.length) throw new Error(`not watertight: ${leaky.join(", ")} (sculta makes solids: close it)`);
    const bytes = s.exportSceneBytes("glb");
    let lint = "", png = null;
    try { const l = s.lint(); if (l && !l.clean) lint = String(l.text ?? "").slice(0, 1500); } catch { /* (lint is advice; its absence is not an error) */ }
    if (picture) { try { png = s.exportScenePngBytes(512, "quad"); } catch { png = null; } }
    return { parts, bytes, warnings: out?.warnings ?? [], lint, png };
  } finally {
    s.free();
  }
}
/// The modelling core's worker: sculta off the page's thread. It holds the engine and its sessions, each by a name
/// and lasting till freed (the dashboard's scene is one). Asked { id, method, session, args }: "make" (a thing made
/// whole, in a session of its own), an engine's word (spec, specTopic), or a session's own method by its name — the
/// answer { id, value }, bytes handed over, or { id, error }. An engine that trapped is made again, its sessions
/// gone, and the answer says so. Asked { matumi: "memory" }, it says how many bytes the engine holds.
async function serveSculta(base) {
  const { loadSculta } = await import(new URL("edge.mjs", base).href);
  const module = await WebAssembly.compile(await (await fetch(new URL("sculta.wasm", base))).arrayBuffer());
  let engine = await loadSculta(module, { fresh: true });
  const sessions = new Map();
  // (the meshes brought in — a file's name and its bytes, a script's load("name"): held here beside the engine, so
  // each session has them — one made later, a thing's own, one made after the engine was made again)
  const assets = new Map();
  const SESSION = new Set(["eval", "inspect", "inspectPart", "syncStatus", "lint", "tx", "exportBytes", "exportSceneBytes", "exportScenePngBytes", "exportViewPngBytes", "exportSceneSvg", "invariants", "features", "setUnit", "insertAsset", "markRendered", "canMarkRendered"]);
  self.addEventListener("message", async ({ data }) => {
    if (data?.matumi === "memory") return self.postMessage({ matumi: "memory", n: data.n, bytes: engine?.memory?.buffer?.byteLength ?? 0 });
    if (data?.id === undefined) return;
    try {
      if (!engine || engine._trapped) { sessions.clear(); engine = await loadSculta(module, { fresh: true }); }
      let value;
      if (data.method === "make") value = scultaMade(engine, data.args[0], data.args[1], assets);
      else if (data.method === "asset") { const [name, bytes] = data.args; assets.set(name, bytes); for (const s of sessions.values()) s.insertAsset(name, bytes); value = [...assets.keys()]; }
      else if (data.method === "spec" || data.method === "specTopic") value = engine[data.method](...data.args);
      else if (data.method === "free") { sessions.get(data.session)?.free(); sessions.delete(data.session); value = true; }
      else if (data.method === "sessions") value = [...sessions.keys()];
      else if (SESSION.has(data.method)) {
        if (!sessions.has(data.session)) { const s = engine.createSession(); for (const [name, bytes] of assets) s.insertAsset(name, bytes); sessions.set(data.session, s); }
        // (a scene emptied loses its meshes: a script that loads one is given it again first)
        if (data.method === "eval") for (const [name, bytes] of assets) if (String(data.args[0]).includes(`"${name}"`)) sessions.get(data.session).insertAsset(name, bytes);
        value = sessions.get(data.session)[data.method](...data.args);
      } else throw new Error(`sculta's worker has no "${data.method}"`);
      const bytes = [];
      if (value instanceof Uint8Array) bytes.push(value.buffer);
      else if (value && typeof value === "object") for (const v of Object.values(value)) if (v instanceof Uint8Array) bytes.push(v.buffer);
      self.postMessage({ id: data.id, value }, bytes);
    } catch (e) {
      const trapped = !!engine?._trapped;
      if (trapped) sessions.clear();
      self.postMessage({ id: data.id, error: String(e?.message ?? e), trapped });
    }
  });
  self.postMessage({ matumi: "ready" });
}
/// Her body's worker: her core off the page's thread, holding the pack of her gestures. Asked { id, load: url }, it
/// takes the pack and says how many gestures it holds; asked { id, clip: name }, it gives that gesture's tracks,
/// their arrays handed over; asked { matumi: "memory" }, how many bytes the core holds.
async function serveRocketbox(base) {
  const glue = await import(new URL("pkg/rocketbox.js", base).href);
  const exports = await glue.default({ module_or_path: new URL("pkg/rocketbox_bg.wasm", base) });
  let clips = null;
  self.addEventListener("message", async ({ data }) => {
    if (data?.matumi === "memory") return self.postMessage({ matumi: "memory", n: data.n, bytes: exports.memory.buffer.byteLength });
    if (data?.id === undefined) return;
    try {
      if (data.load) {
        const r = await fetch(data.load);
        if (!r.ok) throw new Error(`her gestures' pack: ${r.status}`);
        clips = new glue.Clips(new Uint8Array(await r.arrayBuffer()));
        return self.postMessage({ id: data.id, value: { gestures: JSON.parse(clips.list()).length, bytes: clips.bytes } });
      }
      if (!clips) throw new Error("her gestures are not loaded yet");
      const clip = clips.clip(data.clip);
      self.postMessage({ id: data.id, value: clip }, clip.tracks.flatMap((t) => [t.times.buffer, t.values.buffer]));
    } catch (e) { self.postMessage({ id: data.id, error: String(e?.message ?? e) }); }
  });
  self.postMessage({ matumi: "ready" });
}
export function serveWorker(role, base, files = base) {
  if (role === "mouth") serveMouth(base, files);
  else if (role === "ear") serveEar(base, files);
  else if (role === "reader") serveReader();
  else if (role === "rootcause") serveRootcause(base);
  else if (role === "sculta") serveSculta(base);
  else if (role === "rocketbox") serveRocketbox(base);
  else throw new Error(`no worker ${role}`);
}
/// The terrain-and-nature core's worker: its own (rootcause's worker.mjs, found in `base` beside its rootcause.mjs),
/// run as it is — with one thing added: asked { matumi: "memory" }, it says how many bytes its core holds (the core
/// its worker made is kept as it is made). It says { matumi: "ready" } once its worker's own script listens.
async function serveRootcause(base) {
  const { RootcauseWasm } = await import(new URL("rootcause.mjs", base).href);
  let held = null;
  const init = RootcauseWasm.init;
  RootcauseWasm.init = async function (...given) { held = await init.apply(this, given); return held; };
  self.addEventListener("message", ({ data }) => { if (data?.matumi === "memory") self.postMessage({ matumi: "memory", n: data.n, bytes: held?._exports?.memory?.buffer?.byteLength ?? 0 }); });
  await import(new URL("worker.mjs", base).href);
  self.postMessage({ matumi: "ready" });
}
function serveReader() {
  // each world asked for read by the engine (its file's name, its text, its inventory) and its answer sent back
  self.onmessage = async ({ data }) => {
    try { await initMatumi(); self.postMessage({ id: data.id, answer: core.resolveWorld(data.file, data.text, data.inventory) }); }
    catch (e) { self.postMessage({ id: data.id, answer: JSON.stringify({ ok: false, problem: { file: data.file, message: String(e?.message ?? e) } }) }); }
  };
}
// (the reader's worker: made once, when a world is first read; in Node, none — worlds read in place)
const readsApart = () => typeof window !== "undefined" && typeof Worker !== "undefined";
let reader = null, readId = 0;
const readWaits = new Map();
function readApart(file, text, inventory) {
  if (!reader) {
    reader = workerOf("reader");
    reader.onmessage = ({ data }) => { const ok = readWaits.get(data.id); readWaits.delete(data.id); ok?.(data.answer); };
    reader.onerror = (e) => { e.preventDefault?.(); for (const ok of readWaits.values()) ok("{}"); readWaits.clear(); reader = null; };
  }
  return new Promise((ok) => { const id = ++readId; readWaits.set(id, ok); reader.postMessage({ id, file, text, inventory }); });
}
// (how many threads a core's pool made, as its steps said it — "7 threads up" — and, where none, whether the page was
// isolated: shared memory, threads, need it)
/// A core's pool of threads: the core's own choice (every thread of the device but one), unless the address asks
/// another (?threads=voice,ear — a measure's).
const poolOf = (which) => {
  const given = new URLSearchParams(globalThis.location?.search ?? "").get("threads"), asked = (given ?? "").split(",").map(Number), i = which === "voice" ? 0 : 1;
  return given && Number.isInteger(asked[i]) && asked[i] >= 0 ? asked[i] : undefined;
};
const threadsSaid = (steps, isolated) => {
  const n = Math.max(0, ...(steps ?? []).map((s) => Number(/^(\d+) threads up$/.exec(s)?.[1] ?? 0)));
  return n ? `${n} threads` : isolated ? "1 thread" : "1 thread, not isolated";
};
/// A worker of this shim's started: its role, its models' folder (the page's /models/<role>/).
// (where the voice's and the ear's files are fetched from: the page's own server (/models/<role>/), unless its
// settings say another — a host of large files, on a static site: settings.json's "files", an https address. Their
// scripts are always the page's own.)
let filesBase = null;
const modelsAt = (role) => { const code = new URL(`/models/${role}/`, location.href).href; return { code, files: filesBase ? `${filesBase.replace(/\/?$/, "/")}models/${role}/` : code }; };
function workerOf(role, base = modelsAt(role).code, name = role) {
  return new Worker(workerSrc(role, base, role === "mouth" || role === "ear" ? modelsAt(role).files : base), { type: "module", name });
}
const workerSrc = (role, base, files = base) => URL.createObjectURL(new Blob([`import { serveWorker } from ${JSON.stringify(import.meta.url)};\nserveWorker(${JSON.stringify(role)}, ${JSON.stringify(base)}, ${JSON.stringify(files)});\n`], { type: "text/javascript" }));
/// How many bytes a rootcause worker's core holds (asked of it; what it last said where it is busy and does not answer
/// within a second; null where it never has).
let memoryAsked = 0;
const coreBytes = (worker) => new Promise((ok) => {
  const n = ++memoryAsked;
  const heard = ({ data }) => { if (data?.matumi !== "memory" || data.n !== n) return; worker.removeEventListener("message", heard); worker.matumiBytes = data.bytes; ok(data.bytes); };
  worker.addEventListener("message", heard);
  worker.postMessage({ matumi: "memory", n });
  setTimeout(() => { worker.removeEventListener("message", heard); ok(worker.matumiBytes ?? null); }, 1000);
});
// (the ear's tap: its processor, run on the sound's own thread, added from a Blob URL)
const EAR_TAP = '// The microphone\'s samples, taken on the sound\'s own thread (an AudioWorklet) and handed on in runs of 2048 over\n// a port the page gives it — to the ear\'s worker, never read by the page itself.\nclass EarTap extends AudioWorkletProcessor {\n  constructor() {\n    super();\n    this.out = null;\n    this.run = new Float32Array(2048);\n    this.n = 0;\n    this.port.onmessage = ({ data }) => { if (data.port) this.out = data.port; };\n  }\n  process(inputs) {\n    const sound = inputs[0]?.[0];\n    if (!sound || !this.out) return true;\n    for (let i = 0; i < sound.length;) {\n      const k = Math.min(sound.length - i, this.run.length - this.n);\n      this.run.set(sound.subarray(i, i + k), this.n);\n      this.n += k;\n      i += k;\n      if (this.n === this.run.length) { this.out.postMessage(this.run.slice()); this.n = 0; }\n    }\n    return true;\n  }\n}\nregisterProcessor("ear-tap", EarTap);';
const earTapUrl = () => URL.createObjectURL(new Blob([EAR_TAP], { type: "text/javascript" }));

// --- the voice in the page: what she says spoken aloud, her mouth in its time -----------------------------------------

export const { mouthOf } = (() => {
  // The avatar's voice in the page: what it says spoken aloud (a Piper voice, made in a worker: mouth-worker.js)
  // and its mouth moved in the sound's own time. Each sentence, as the brain's words give it whole, is made into
  // sound — its samples and its phonemes — and played after the one before it; its phonemes are made the mouth's
  // track over those very samples (the matumi core's visemes) and played by the avatar on the sound's own clock, the mouth
  // opening with the sound's loudness: shut in its silences, whatever the track reckons.
  // The voice's models are the page's server's (/models/mouth/: copied in by hand); where they are not, there is
  // no voice (there(): false) and the page mouths its words silently, as before.

  /// avatar: avatar.js' (speak(track, { clock, gain })); told(state, word): the voice's state said (wait, on, bad,
  /// "": loading, loaded, failed, none); sounds(on): told when it begins to have something to say (a sentence asked,
  /// being made or sounding) and when it has no more. Gives load, say, stop, mute, there, and its state (what a
  /// check reads).
  /// Its state is one word (state.phase), reckoned in one place (sync) from what is so, and told when it changes
  /// (phased(phase)) — the page's button and a check read that word, nothing else:
  ///   none      no voice here (its models are not the server's)
  ///   loading   its worker, its core, its weights being loaded
  ///   priming   loaded, its first sentence being made and thrown away: the core's first making is slow, and that
  ///             slowness is spent here, as the page opens, not on her first answer
  ///   ready     it can speak at once
  ///   making    a sentence is being made into sound, none sounding
  ///   speaking  her sound is playing
  ///   muted     silenced by the visitor (loaded or not)
  ///   failed    it could not be loaded, or a sentence could not be made
  function mouthOf({ avatar, told = () => {}, sounds = () => {}, phased = () => {} }) {
    const state = { there: null, loaded: false, primed: false, failed: null, muted: false, voice: null, said: 0, sounding: false, last: null, steps: [], phase: "loading" };
    let worker = null, loading = null, ctx = null, out = null, id = 0, generation = 0, endsAt = 0, run = null, chain = Promise.resolve();
    // (a run of sentences one track, and how far her mouth opens with its sound: the core's)
    const runs = runsOf();
    const asked = new Map(), sources = new Set();
    // (what it has to say: sentences asked and not yet played, and those sounding — told when it begins and ends)
    let waiting = 0, voiced = false;
    // (voicing: while her sound plays — not while a sentence is still being made, which may take a while: her body moves
    // as her voice is heard, and not before; state.making says a sentence is being made)
    const voicing = () => { const on = sources.size > 0; state.sounding = on; state.making = waiting > 0; if (on !== voiced) { voiced = on; state.voicing = on; sounds(on); } sync(); };
    // (the one place its state's word is reckoned: from what is so, in this order)
    const sync = () => {
      const p = state.there === false ? "none" : state.failed ? "failed" : state.muted ? "muted" : !state.loaded ? "loading" : !state.primed ? "priming" : sources.size > 0 ? "speaking" : waiting > 0 ? "making" : "ready";
      if (p !== state.phase) { state.phase = p; try { phased(p); } catch { /* (the page's own to mend) */ } }
    };

    /// Whether the voice's models are here (asked of the server once).
    const there = () => (state.there ??= fetch(`${modelsAt("mouth").files}mouth.json`, { method: "HEAD" }).then((r) => r.ok, () => false).then((ok) => { state.there = ok; if (!ok) told("", "none"); sync(); return ok; }));
    /// The voice loaded (once): its worker, its core, its weights — and primed: a short sentence made and thrown
    /// away, so the first one she says is made as fast as the rest.
    const load = () => (loading ??= new Promise((ok, no) => {
      told("wait", "loading");
      worker = workerOf("mouth");
      worker.onerror = (e) => { e.preventDefault?.(); state.failed = e.message || "the voice's worker did not start"; told("bad", "failed"); sync(); no(new Error(state.failed)); };
      worker.onmessage = ({ data }) => {
        if (data.type === "step") state.steps.push(data.step);
        else if (data.type === "progress") told("wait", data.total ? `loading ${Math.round((100 * data.done) / data.total)}%` : "loading");
        else if (data.type === "loaded") { Object.assign(state, { loaded: true, voice: data.voice, dtype: data.dtype, isolated: data.isolated }); onWord = `${voiceLabel(data.voice)} · ${threadsSaid(state.steps, data.isolated)}`; told("wait", "warming up"); sync();
          const t0 = performance.now();
          made("Hello there.").catch(() => null).then(() => { state.primed = true; state.primedMs = Math.round(performance.now() - t0); told("on", onWord); sync(); ok(); }); }
        else if (data.type === "memory") { for (const w of memoryWaits.splice(0)) w(data); }
        else if (data.type === "failed") { state.failed = data.message; told("bad", "failed"); sync(); no(new Error(data.message)); }
        else if (data.type === "said") { const a = asked.get(data.id); asked.delete(data.id); if (a) (data.error ? a.no(new Error(data.error)) : a.ok(data)); }
      };
      worker.postMessage({ type: "load", threads: poolOf("voice") });
    }));
    const made = (text, style = null) => new Promise((ok, no) => { const n = ++id; asked.set(n, { ok, no }); worker.postMessage({ type: "say", id: n, text, style }); });
    /// A line's sound in another voice (its style's name: a file beside her own, else her own voice), made — not
    /// said by her: { pcm, rate }. And a sound played as it is, by no mouth: when it starts and how long it is.
    const sound = async (text, style) => { await load(); return made(text, style); };
    const aloud = (pcm, rate) => { const c = wake(), buffer = c.createBuffer(1, pcm.length, rate); buffer.copyToChannel(pcm, 0); const source = c.createBufferSource(), plain = c.createGain(); plain.gain.value = 1; source.buffer = buffer; source.connect(plain).connect(c.destination); const at = c.currentTime + 0.08; source.start(at); return { secs: buffer.duration, running: c.state === "running" }; };
    /// The sound's way out, made (or woken) in a visitor's own gesture: a browser gives no sound before one.
    const wake = () => {
      // (asked for the buffer a player wants, not the smallest one: her voice is not an instrument. With the
      // smallest buffer a busy machine starves the sound — it goes robotic and stutters.)
      if (!ctx) { ctx = new AudioContext({ latencyHint: "playback" }); out = ctx.createGain(); out.gain.value = state.muted ? 0 : 1; out.connect(ctx.destination); }
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    };
    // a sentence's sound played after what is playing, its track laid on the avatar's mouth on the sound's own clock
    const play = ({ pcm, rate, ipa, times, ms }) => {
      const c = wake();
      const buffer = c.createBuffer(1, pcm.length, rate);
      buffer.copyToChannel(pcm, 0);
      const source = c.createBufferSource();
      source.buffer = buffer;
      source.connect(out);
      const startAt = Math.max(c.currentTime + 0.06, endsAt);
      source.start(startAt);
      endsAt = startAt + buffer.duration;
      sources.add(source);
      source.onended = () => { sources.delete(source); voicing(); dropsSaid(); };
      voicing();
      const { track, sound, pauses, timed } = trackOf(ipa, pcm, rate, { times });
      // (what is heard is what left the page a little before: the mouth kept to what is heard)
      const late = () => (Number.isFinite(c.outputLatency) ? c.outputLatency : 0);
      // (one track a run of sentences: the next one's shapes added to it, where its sound starts; a new run once the last has ended)
      const placed = runs.place(c.currentTime, startAt, endsAt, track, sound.loud, sound.peak, sound.step);
      if (placed.fresh || !run) {
        run = { track: placed.shapes };
        const mine = run, origin = startAt;
        avatar.speak(mine.track, { clock: () => c.currentTime - late() - origin, gain: (t) => (run === mine ? runs.openAt(t) : 0) });
      } else run.track.push(...placed.shapes);
      state.said++;
      state.last = { ipa, secs: Math.round(buffer.duration * 100) / 100, made: ms, shapes: track.length, pauses, timed, startAt, peak: sound.peak };
    };
    // (how often the sound itself was starved since the page opened — the browser's own count of the times it had
    // to fill in for sound that did not come in time, a click or a stutter each: said on the voice's tile when it
    // grows, so a glitch that is heard can be told from one that is not there)
    let onWord = "", drops = 0;
    const dropsSaid = () => {
      const n = ctx?.playoutStats?.fallbackFramesEvents;
      state.drops = Number.isFinite(n) ? n : null;
      state.droppedMs = ctx?.playoutStats ? Math.round(ctx.playoutStats.fallbackFramesDuration) : null;
      if (Number.isFinite(n) && n !== drops && onWord) { drops = n; told("on", `${onWord} · ${n} drop${n === 1 ? "" : "s"}`); }
    };
    /// A sentence said: made in its turn, played after the one before. (Stopped or muted meanwhile: not played.)
    const say = (text) => {
      const mine = generation;
      wake();
      waiting++;
      voicing();
      chain = chain.then(async () => {
        if (mine !== generation || state.muted || !text.trim()) return;
        await load();
        const sound = await made(text);
        if (mine === generation && !state.muted) play(sound);
      }).catch((e) => { state.failed = String(e?.message ?? e); told("bad", "failed"); sync(); }).finally(() => { waiting = Math.max(0, waiting - 1); voicing(); });
      return chain;
    };
    /// What is being said, and what waits to be, ended: the sound cut, the mouth shut.
    const stop = () => {
      generation++;
      for (const s of sources) { try { s.stop(); } catch { /* (ended already) */ } }
      sources.clear();
      endsAt = 0;
      if (run) { run.track.length = 0; run = null; }
      runs.stop();
      waiting = 0;
      voicing();
    };
    /// The voice silenced, or let speak again.
    const mute = (on) => { state.muted = !!on; if (out) out.gain.value = on ? 0 : 1; if (on) stop(); sync(); };
    /// Whether a sentence would be spoken aloud now.
    const speaks = () => state.there === true && !state.muted && !state.failed;
    /// What its worker's cores hold now ({ bytes, model }), or null where it is not loaded (asked, answered at once).
    const memoryWaits = [];
    const memory = () => (worker && state.loaded ? new Promise((ok) => { memoryWaits.push(ok); worker.postMessage({ type: "memory" }); setTimeout(() => ok(null), 3000); }) : Promise.resolve(null));
    return { state, memory, there, load, say, sound, aloud, stop, mute, wake, speaks, clock: () => (ctx ? { time: ctx.currentTime, state: ctx.state } : null) };
  }
  return { mouthOf };
})();

// --- the visitor heard in the page: the microphone, the ear's worker, her gate ----------------------------------------

export const { earOf } = (() => {
  // The visitor heard in the page: the microphone's sound taken on the sound's own thread (ear-tap.js), handed
  // to the ear's worker (ear-worker.js), cut there at its pauses and each piece heard — its words, and whether the
  // speaker's turn has ended (the model's own end-of-utterance). The page is told the words as they come and when
  // the turn is over. While the avatar speaks or the brain works the ear is shut: it never hears the avatar's own
  // voice as the visitor's. Its models are the page's server's (/models/ear/: copied in by hand); where they are
  // not, there is no ear (there(): false).

  /// told(state, word): the ear's state said (wait, on, bad, "": loading, loaded, failed, none); heard(text, ended):
  /// a piece's words, and whether the speaker's turn has ended; level(speaking): whether speech is being heard now;
  /// shut(): whether the ear must not hear now (the avatar speaking, the brain at work).
  function earOf({ told = () => {}, heard = () => {}, level = () => {}, shut = () => false }) {
    const state = { there: null, loaded: false, failed: null, listening: false, speaking: false, open: true, pieces: 0, last: null, steps: [] };
    let worker = null, loading = null, ctx = null, stream = null, node = null, gate = null;

    /// Whether the ear's models are here (asked of the server once).
    const there = () => (state.there ??= fetch(`${modelsAt("ear").files}ear.json`, { method: "HEAD" }).then((r) => r.ok, () => false).then((ok) => { state.there = ok; if (!ok) told("", "none"); return ok; }));
    /// The ear loaded (once): its worker, its core, its weights.
    const load = () => (loading ??= new Promise((ok, no) => {
      told("wait", "loading");
      worker = workerOf("ear");
      worker.onerror = (e) => { e.preventDefault?.(); state.failed = e.message || "the ear's worker did not start"; told("bad", "failed"); no(new Error(state.failed)); };
      worker.onmessage = ({ data }) => {
        if (data.type === "step") state.steps.push(data.step);
        else if (data.type === "progress") told("wait", data.total ? `loading ${Math.round((100 * data.done) / data.total)}%` : "loading");
        else if (data.type === "loaded") { Object.assign(state, { loaded: true, model: data.model, dtype: data.dtype, isolated: data.isolated }); told("on", `loaded · ${threadsSaid(state.steps, data.isolated)}`); ok(); }
        else if (data.type === "memory") { for (const w of memoryWaits.splice(0)) w(data); }
        else if (data.type === "failed") { state.failed = data.message; told("bad", "failed"); no(new Error(data.message)); }
        else if (data.type === "level") { if (state.speaking !== data.speaking) { state.speaking = data.speaking; level(data.speaking); } }
        else if (data.type === "heard") { state.pieces++; state.last = { text: data.text, ended: data.end !== null && data.end !== undefined, secs: Math.round(data.secs * 100) / 100, ms: data.ms }; if (data.text) heard(data.text, state.last.ended); }
      };
      worker.postMessage({ type: "load", threads: poolOf("ear") });
    }));
    /// Listening begun, in a visitor's own gesture (a browser gives a microphone to one): the microphone asked for,
    /// its sound handed to the worker. Throws what the browser said where it gives none.
    const start = async () => {
      if (state.listening) return;
      stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      try {
        await load();
        // (the microphone's too: a larger buffer, which a busy machine does not starve — words were lost to it)
        ctx = new AudioContext({ latencyHint: "playback" });
        await ctx.audioWorklet.addModule(earTapUrl());
        node = new AudioWorkletNode(ctx, "ear-tap", { numberOfInputs: 1, numberOfOutputs: 1, channelCount: 1 });
        ctx.createMediaStreamSource(stream).connect(node);
        // (a node is run when it leads somewhere: to the way out, at no loudness)
        const quiet = ctx.createGain();
        quiet.gain.value = 0;
        node.connect(quiet).connect(ctx.destination);
        const channel = new MessageChannel();
        node.port.postMessage({ port: channel.port1 }, [channel.port1]);
        worker.postMessage({ type: "port", port: channel.port2, rate: ctx.sampleRate }, [channel.port2]);
        state.open = true;
        worker.postMessage({ type: "gate", open: true });
        // (shut while the avatar speaks or the brain works, and a moment after: a room's echo of its voice — the core's gate)
        const g = gateOf(350);
        gate = setInterval(() => {
          const open = g.tick(performance.now(), !!shut());
          if (open !== undefined) { state.open = open; worker.postMessage({ type: "gate", open }); }
        }, 100);
        state.listening = true;
      } catch (e) { stop(); throw e; }
    };
    /// Listening ended: the microphone given back; what was being said heard as its last piece.
    function stop() {
      clearInterval(gate);
      gate = null;
      worker?.postMessage({ type: "stop" });
      for (const t of stream?.getTracks() ?? []) t.stop();
      stream = null;
      node?.disconnect();
      node = null;
      ctx?.close().catch(() => {});
      ctx = null;
      if (state.speaking) { state.speaking = false; level(false); }
      state.listening = false;
    }
    /// What its worker's cores hold now ({ bytes, model }), or null where it is not loaded (asked, answered at once).
    const memoryWaits = [];
    const memory = () => (worker && state.loaded ? new Promise((ok) => { memoryWaits.push(ok); worker.postMessage({ type: "memory" }); setTimeout(() => ok(null), 3000); }) : Promise.resolve(null));
    /// A sound heard in the microphone's place (an agent's line, piped in): its samples given to the ear as a
    /// microphone's are, in the sound's own time, with a second of quiet after them so its end is heard. The ear
    /// is as if listening while it lasts — shut while she speaks or thinks, as with a microphone. No microphone
    /// is asked for. Resolves when the samples are all given.
    let piped = null;
    const pipe = async (pcm, rate) => {
      if (stream) throw new Error("the microphone is listening: stop it, then pipe a sound in");
      await load();
      if (!piped) {
        const channel = new MessageChannel();
        worker.postMessage({ type: "port", port: channel.port2, rate }, [channel.port2]);
        state.open = true; worker.postMessage({ type: "gate", open: true });
        const g = gateOf(350);
        gate = setInterval(() => { const open = g.tick(performance.now(), !!shut()); if (open !== undefined) { state.open = open; worker.postMessage({ type: "gate", open }); } }, 100);
        piped = { port: channel.port1, rate }; state.listening = true; state.piped = true;
      }
      const all = new Float32Array(pcm.length + Math.round(rate * 1.4)); all.set(pcm, Math.round(rate * 0.1));
      const step = Math.round(rate / 50), t0 = performance.now();
      for (let i = 0, n = 0; i < all.length; i += step, n++) {
        piped.port.postMessage(all.slice(i, i + step));
        const due = t0 + (n + 1) * 20 - performance.now(); if (due > 1) await new Promise((r) => setTimeout(r, due));
      }
    };
    const unpipe = () => { if (!piped) return; piped.port.close(); piped = null; state.piped = false; stop(); };
    return { state, memory, there, load, start, stop, pipe, unpipe };
  }
  return { earOf };
})();

// --- the page: mounted on its document — its markup the page's own (index.html), all else here -------------------

/// The world in the page, mounted on its markup: the renderer and its scene, the world as code made and drawn, the
/// view in the visitor's hands, the avatar, her voice and her ear, the brain and its conversations, the status
/// sheet. Its cores beside this one (threers, sculta, rootcause) taken from where this shim is; what the page says of
/// itself on window.matumiWorld (and the rest a check reads: matumiAvatar, matumiMouth, matumiEar, matumiBrain,
/// matumiConversation, matumiShadows).
let rocketboxWorker = null;
export async function mountMatumi(document = globalThis.document) {
  const { initThreers, WebGLRenderer, Scene, PerspectiveCamera, GLTFLoader, DirectionalLight, HemisphereLight, Mesh, PlaneGeometry, MeshStandardMaterial, Color, Raycaster, Vector3, Box3, Euler, Quaternion, Group, PMREMGenerator, RoomEnvironment, BufferGeometry, Float32BufferAttribute, LineSegments, LineBasicMaterial, SphereGeometry, ShaderMaterial, FogExp2, BackSide, DoubleSide, InstancedMesh, Matrix4, CylinderGeometry, TorusGeometry, MeshBasicMaterial, DataTexture, BoxGeometry , EffectComposer, RenderPass, UnrealBloomPass, OutputPass, PointLight, Vector2, WebGLRenderTarget, OrthographicCamera, GLTFExporter} = await import(new URL("../threers/threejs-shim.js", import.meta.url).href);
  const { RootcauseWasm } = await import(new URL("../rootcause/rootcause.mjs", import.meta.url).href);
  // what the page says of itself (a check reads it): each step's time, the frames drawn, the things,
  // the avatar, the plan, an error
  const world = window.matumiWorld = { ready: false, error: null, steps: {}, frames: 0, things: [], plan: [] };
  const $ = (id) => document.getElementById(id);
  // The workspace beside the world, the open conversation's: the biome window's scene and the model window's (each
  // its script), and the things of the world that are hidden. Kept with the conversation in the browser's
  // database, opened with it, and given whole in the world's download. kept(): keep it now (set where the
  // conversation's keeping is made).
  const BIOME_EMPTY = 'units("m"); seed(42); target("three_js");\n';
  const scenes = window.matumiScenes = { biome: "", model: "", hidden: new Set(), kept: () => {} };
  // (the window that was shown when the page was left is shown at once as the page opens, plain till its own
  // scene is drawn — not the world's grid for a moment first, then the window)
  { const named = { biome: "rootcause", model: "sculta", world: "world" }[location.pathname.split("/").filter(Boolean)[1]];
    if (named) localStorage.setItem("matumi.window", named);
    const kept = localStorage.getItem("matumi.window"), stage = document.querySelector(".stage");
    if (kept === "sculta") { $("model").hidden = false; $("model").classList.add("waiting"); stage?.classList.add("dashed"); }
    if (kept === "rootcause") { $("biome").hidden = false; $("biome").classList.add("waiting"); stage?.classList.add("dashed"); }
    if (kept === "sculta" || kept === "rootcause") for (const b of $("tabs")?.querySelectorAll("button") ?? []) b.setAttribute("aria-pressed", String(b.dataset.tab === kept)); }
  // the status: a pill in the head (ready, loading, failed) that opens its sheet — each part a tile (its word, its
  // state: "<word>: <state>" its title too), the plan and the timings folded beneath them
  $("status").addEventListener("click", () => $("status-sheet").showModal());
  // (a narrow screen: the status, the key and the relay are behind one button — a pill it opens under itself, shut
  // by a second press, by a press elsewhere, or when one of the three is pressed)
  if ($("menu") && $("tools")) {
    const menu = $("menu"), tools = $("tools"), open = (on) => { tools.classList.toggle("open", on); menu.setAttribute("aria-expanded", String(on)); };
    menu.addEventListener("click", () => open(!tools.classList.contains("open")));
    tools.addEventListener("click", (e) => { if (e.target.closest("button")) open(false); });
    document.addEventListener("pointerdown", (e) => { if (tools.classList.contains("open") && !e.target.closest("#tools") && !e.target.closest("#menu")) open(false); }, true);
  }
  const chip = (core, state, said) => {
    const el = $(`chip-${core}`);
    const word = MATUMI.uiChipWord(state, said ?? undefined);
    el.className = `tile ${state}`;
    el.title = `${el.dataset.what}: ${word}`;
    el.querySelector("small").textContent = word;
    const all = [...document.querySelectorAll("#status-sheet .tile")];
    // (the whole's state and word from its parts': the core's)
    const whole = MATUMI.uiStatus(all.map((t) => (t.classList.contains("bad") ? "bad" : t.classList.contains("wait") ? "wait" : "on")));
    $("status").className = `pill ${whole[0]}`;
    $("status").title = `status: ${whole[1]}`;
    $("status").setAttribute("aria-label", `status: ${whole[1]}`);
  };
  // the help: how the view is moved, said at the world's foot only while its button is on
  $("help").addEventListener("click", () => { const on = $("keys").hidden; $("keys").hidden = !on; $("help").classList.toggle("on", on); $("help").setAttribute("aria-expanded", String(on)); });
  // (a step's row: <verb> <what made it — a worldlet, a worldlike, a core> <its kind>, the name it has
  // in the world in its title)
  let stepKeys = null;
  async function step(name, f, about = "") {
    const t = performance.now();
    const r = await f();
    const ms = Math.round(performance.now() - t);
    // (its own name among the steps: the core's, which keeps the names it gave)
    stepKeys ??= new MATUMI.Steps();
    const key = stepKeys.key(name);
    world.steps[key] = ms;
    $("steps").insertAdjacentHTML("beforeend", `<tr${about ? ` title="${esc(about)}"` : ""}><td>${esc(name)}</td><td>${ms} ms</td></tr>`);
    return r;
  }
  // (a step timed when the world is first made; once it is drawn, a change is made untimed)
  const timed = (name, f, about) => (world.ready ? f() : step(name, f, about));
  const bytesOf = async (url) => new Uint8Array(await (await fetch(url)).arrayBuffer());
  const answer = (json) => { const a = JSON.parse(json); if (!a.ok) throw new Error(`${a.problem.file}: ${a.problem.message}`); return a.value; };
  const esc = (s) => MATUMI.uiEsc(String(s));

  try {
    // the world, as code: its file (?world=<file>, first.hcl if not said) resolved by the engine against
    // the inventory — each thing its worldlet's pipe, its inputs filled in — and planned from nothing
    const params = new URLSearchParams(location.search);
    const file = params.get("world") || "empty.hcl";
    const worldCore = await step("loaded matumi core", () => initMatumi());
    // (the inventory the core's own, compiled into it)
    const src = await fetch(`/worlds/${file}`).then((r) => r.text()), shipped = inventoryShipped();
    // (the inventory: what is shipped and, with it, what this visitor's brain kept — the worldlets it made of its
    // own things, held in this browser; left out whole if the engine does not take the inventory with them)
    const KEPT = "matumi.kept";
    let inventory = shipped;
    try {
      const kept = JSON.parse(localStorage.getItem(KEPT) ?? "[]");
      if (kept.length) {
        const withKept = JSON.stringify({ ...JSON.parse(shipped), ...Object.fromEntries(kept.map((k) => [k.file, k.text])) });
        if (JSON.parse(inventoryCatalog(withKept)).ok) inventory = withKept; else localStorage.removeItem(KEPT);
      }
    } catch { localStorage.removeItem(KEPT); }
    const plan = await step(`read ${file} world`, () => {
      const made = answer(resolveWorld(file, src, inventory));
      world.made = made;
      return answer(planWorlds(JSON.stringify({ sky: null, ground: null, things: [] }), JSON.stringify(made)));
    });
    world.plan = plan;
    // (the plan's rows: each change, and what makes it; a later plan's rows put first, marked new)
    // (the plan's rows: each change, what made it — the core's, written as the page shows them)
    const rows = (p, made, cls = "") => MATUMI.uiPlanRows(JSON.stringify(p), JSON.stringify(made), cls);
    $("plan").innerHTML = rows(plan, world.made);
    chip("world", "on");
    // (a world with no ground said: none drawn, the grid alone; with no sky said: no sky — the page's own dark behind
    // the world, its light a plain one from above)
    const SKY = { sun_elevation: 40, color: "#0f1115" };
    let groundIs = world.made.ground ?? null;

    // threers: the renderer, its scene, the ground
    const canvas = $("world");
    const threersCore = await step("loaded threers core", () => initThreers());
    // (the backend: ?backend=webgpu|webgl2 to choose; auto prefers WebGPU, WebGL2 where it is not)
    const backend = params.get("backend") || "auto";
    const renderer = await step("made threers renderer", () => WebGLRenderer.create(canvas, { antialias: true, backend, lazy: true }));
    world.backend = renderer.backend;
    // (its antialiasing as the renderer settled it: how many samples a pixel — 1 is none; ?aa=off|fast|high asks another)
    // (the "high" level made gentler: the kit's own strength blurs a still view. A lighter history and half the
    // jitter's span keep the edges smooth and the surfaces sharp; ?taa=feedback,jitter asks another)
    { const [f, j] = (params.get("taa") || "0.7,0.5").split(",").map(Number); renderer.setTaaStrength?.(f, j); }
    { const want = params.get("aa"); if (want) renderer.antialiasLevel = want; world.antialias = { samples: renderer.msaa, level: renderer.antialiasLevel }; window.matumiAntialias = (level) => { renderer.antialiasLevel = level; world.antialias = { samples: renderer.msaa, level: renderer.antialiasLevel }; return world.antialias; }; }
    // the memory each part holds, said in the status sheet while its fold is open (again every 5 s): what the renderer
    // holds on the GPU, each core's own memory (the voice's and the ear's asked of their workers), the page's
    // JavaScript, and all of them added
    {
      let timer = null;
      const show = () => {
        // (each part's bytes, said by the core — a dash for one not loaded — and the whole, at the foot)
        const parts = [];
        try {
          const g = renderer.info?.memory;
          if (g) parts.push(["gpu", g.geometryBytes ?? 0, true]);
          // (each core's own memory — its WebAssembly memory, what it holds now — one not loaded yet a dash)
          const memOf = (c) => (c?.memory ?? c?._exports?.memory ?? c?.engine?.memory)?.buffer?.byteLength;
          const made = (() => { try { return loaded; } catch { return {}; } })();
          for (const [name, b] of [["threers", memOf(threersCore)], ["world", memOf(worldCore)], ["sculta", made.sculta?.worker ? made.sculta.worker.matumiBytes : memOf(made.sculta)]]) parts.push([name, b ?? null]);
          // (rootcause: a row for each of its cores — the world's land, sky and things, the dashboard's scene and
          // pictures — each asked of its worker; none made yet, one row and a dash)
          if (rootBytes.size) for (const [name, b] of rootBytes) parts.push([`rootcause ${name}`, b ?? null]);
          else parts.push(["rootcause", null]);
          parts.push(["rocketbox", (rocketboxWorker?.matumiBytes ?? 0) + (bodyExports?.memory?.buffer?.byteLength ?? 0) || null]);
          for (const part of ["voice", "ear"]) { const c = cores.get(part); parts.push(c ? [c[0], c[1], true] : [part, null]); }
          if (performance.memory) parts.push(["heap", performance.memory.usedJSHeapSize, true]);
        } catch {}
        const rows = memoryRows(parts);
        world.memory = Object.fromEntries(rows);
        $("memory").innerHTML = rows.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join("");
      };
      // (the voice's and the ear's cores, asked of their workers: by their models' names — kokoro, piper, parakeet)
      const cores = new Map(), rootBytes = new Map();
      const askCores = () => {
        try {
          const workers = [...(() => { try { return [...rootcauseLive].map(([role, c]) => [role, c.worker]); } catch { return []; } })(), ...(window.matumiDash?.workers?.() ?? [])];
          for (const name of [...rootBytes.keys()]) if (!workers.some(([n]) => n === name)) rootBytes.delete(name);
          for (const [name, w] of workers) { if (!rootBytes.has(name)) rootBytes.set(name, w.matumiBytes ?? null); coreBytes(w).then((b) => { rootBytes.set(name, b); show(); }); }
          try { showCores(); } catch { /* (not made yet) */ }
          try { if (rocketboxWorker) coreBytes(rocketboxWorker).then(show); } catch { /* (not made yet) */ }
          // (sculta's, asked of its worker)
          try { if (loaded.sculta?.worker) coreBytes(loaded.sculta.worker).then(show); } catch { /* (not made yet) */ }
          for (const [part, of] of [["voice", mouth], ["ear", ear]]) of?.memory?.().then((m) => { if (m?.model) cores.set(part, [memoryCore(m.model), m.bytes]); else cores.delete(part); show(); });
        } catch { /* (not made yet) */ }
      };
      const measure = () => { askCores(); show(); };
      $("memory-fold").addEventListener("toggle", (e) => {
        clearInterval(timer);
        if (!e.target.open) return;
        measure();
        timer = setInterval(() => { if ($("status-sheet").open) measure(); }, 5000);
      });
    }
    // (drawn at the screen's own pixels, to twice the page's at most: sharp on a dense screen)
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    // (threers names WebGL2 "gl": said as visitors know it)
    const said = { gl: "WebGL2", webgl2: "WebGL2", webgpu: "WebGPU" }[world.backend] ?? world.backend;
    chip("gpu", "on", said);
    const fit = () => {
      renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
      camera.aspect = canvas.clientWidth / canvas.clientHeight;
      camera.updateProjectionMatrix();
    };
    const scene = new Scene();
    const camera = new PerspectiveCamera(45, 1, 0.1, 500);
    camera.position.set(20, 9, 26);
    camera.lookAt(0, 4, 0);
    fit();
    new ResizeObserver(fit).observe(canvas);
    // (the world's ground, where it says one)
    const ground = new Mesh(new PlaneGeometry(1, 1), new MeshStandardMaterial({ color: new Color(groundIs?.color ?? "#5b7f45") }));
    ground.rotation.x = -Math.PI / 2;
    ground.scale.set(groundIs?.size ?? 1, groundIs?.size ?? 1, 1);
    scene.add(ground);
    // what the view may show beside the world itself, each its toggle's (kept in this browser): the grid and the grid's
    // dome, at first both shown
    // (both shown as every page opens; turned off, only for the visit — what an older page kept of them let go)
    const shows = { grid: true, dome: true };
    window.matumiShows = { on: () => { shows.grid = true; shows.dome = true; try { showFloor(); for (const b of document.querySelectorAll('button[data-view="grid"], button[data-view="dome"]')) b.setAttribute("aria-pressed", "true"); } catch { /* (not made yet) */ } } };
    localStorage.removeItem("matumi.shows");
    delete shows.axes;
    delete shows.floor;
    // the grid: a square on the world's plane, its middle the world's, and a sphere about that middle — the plane through
    // its equator, the square's edges holding it — both fixed in the world, so the sphere's curve is seen from wherever
    // the view is; one size for both (a radius, at first 25 m), doubled by "extend". One density on both: a major line a
    // fifth of the radius apart (on the sphere, 32 meridians and a latitude each 11.25°: within 2% of it along its
    // surface), four fainter lines between majors — the sphere's stopping short of its poles, where meridians crowd. As if
    // translucent (threers draws a line a pixel wide without blending: its opacity mixed into its colour against the sky
    // behind it); neither writes depth, so their lines lie together
    let gridRadius = 25, gridSquare = null, gridDome = null;
    const skyRgb = () => { const bg = scene.background?.isColor ? scene.background : null; return bg ? [bg.r, bg.g, bg.b] : [0.06, 0.07, 0.08]; };
    // (each line's colour and how opaque it is: the core's — sub-lines faint, majors more, the edge and equator most; the
    // plane a neutral grey, the sphere a cool tint)
    const linesOf = (pos, tones) => {
      const geo = new BufferGeometry(), colour = new Float32BufferAttribute(new Float32Array(pos.length), 3);
      geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
      geo.setAttribute("color", colour);
      const l = new LineSegments(geo, new LineBasicMaterial({ vertexColors: true, toneMapped: false, depthWrite: false }));
      l.renderOrder = 1;
      l.userData.pos = Float32Array.from(pos);
      l.userData.tones = Float32Array.from(tones);
      l.userData.colour = colour;
      l.frustumCulled = false;
      return l;
    };
    // (fainter the farther from the view, toward the sky behind: the core's shading, written into the lines' colours)
    const shadeOf = (l, nearest, reach, sky) => {
      const { x, y, z } = camera.position;
      shadeLines(l.userData.pos, l.userData.tones, l.userData.colour.array, [x, y, z], nearest, reach, sky);
      l.userData.colour.needsUpdate = true;
    };
    // (the square and the sphere: the core's lines, drawn here — the sphere's two halves apart, above the plane and below
    // it: inside it, the one on the view's side drawn, as if the plane were a floor; outside it, or where the plane is
    // not shown, both)
    const squareOf = (r) => { const { pos, tones } = squareLines(r); return linesOf(pos, tones); };
    const domeOf = (r) => {
      const d = new Group();
      for (const up of [true, false]) { const { pos, tones } = domeHalf(r, up); d.userData[up ? "up" : "down"] = linesOf(pos, tones); }
      d.add(d.userData.up, d.userData.down);
      return d;
    };

    // (shaded again when the view has moved a twentieth of its distance to them, or they were laid again)
    let shadedFrom = null;
    const shadeGrid = (force = false) => {
      if (!gridSquare || !gridDome) return;
      const c = camera.position, far = c.length() + gridRadius;
      if (!force && shadedFrom && c.distanceTo(shadedFrom) < far * 0.05) return;
      shadedFrom = c.clone();
      const sky = skyRgb(), out = c.length();
      // (the nearest part of each: the sphere's, its surface; the square's, its edge or the plane under the view)
      const [toSphere, toSquare, lit] = MATUMI.placeGridNearest(c.x, c.y, c.z, gridRadius);
      for (const h of [gridDome.userData.up, gridDome.userData.down]) shadeOf(h, toSphere, lit, sky);
      shadeOf(gridSquare, toSquare, lit, sky);
    };
    // (the grid sized as the world is: half again past how far what is drawn — its things, its aspects — reaches
    // along either way from the world's middle (east-west or north-south, the farther; its height), 25 m at the least
    // — half again past that reach takes in its corners too, at a round size (1, 2.5 or 5 of a power of ten: its lines at round
    // spacings); "extend" doubles it. Fitted again after every change: it grows and shrinks with the world)
    let gridScale = 1;
    const reachOf = () => {
      let r = 0;
      for (const o of [...drawn.things.values(), ...drawn.aspects.values()]) {
        if (!o) continue;
        const b = new Box3().setFromObject(o);
        if (b.isEmpty()) continue;
        // (the sphere about the world's middle that holds it: as far as its farthest corner)
        r = Math.max(r, Math.hypot(Math.max(Math.abs(b.min.x), Math.abs(b.max.x)), Math.max(Math.abs(b.min.y), Math.abs(b.max.y)), Math.max(Math.abs(b.min.z), Math.abs(b.max.z))));
      }
      return r;
    };
    const fitGrid = () => {
      const want = MATUMI.placeGridRadius(reachOf(), gridScale);
      if (want !== gridRadius) { gridRadius = want; layGrid(); }
    };
    // (the view drawn back to take in the whole of the grid's sphere — everything in it — from above and to the side)
    const frameGrid = () => {
      flyTo(new Vector3(...viewFrameGrid(gridRadius, camera.fov, camera.aspect)), new Vector3(0, 0, 0), 0.9);
    };
    // (the view brought to the grid's dome's edge — just within it — raised 35° above the ground, at a slant, looking
    // at the middle of what stands in the world: the footprint of their places)
    const VIEW_RISE = 35;
    const frameThings = (things, rise = VIEW_RISE) => {
      const [mx, mz] = viewMiddleOf(Float64Array.from(things.filter((t) => t.at).flatMap((t) => [t.at[0], t.at[1]])));
      const middle = new Vector3(mx, 0, mz);
      // (at the land's height there, where the world has land: looked at, not into)
      const ground = floorAt(middle.x, middle.z);
      if (ground !== null) middle.y = ground;
      // (from a little past what stands in the world — 1.4 times as far as it reaches — not from the dome's edge,
      // which is twice as far: the world fills the view as it opens)
      const reach = reachOf(), from = reach > 0 ? Math.min(gridRadius, reach / 0.7) : gridRadius;
      flyTo(new Vector3(...viewAtEdge(from, rise)), middle, 0.9);
    };
    // (once the view has come to rest: its flight ended, or taken back by the visitor)
    // (before the page draws a frame at a time — a conversation restored as the page is made — there is no flight: the
    // view set where it was going at once, nothing waited on)
    let looping = false;
    const flown = () => new Promise((done) => {
      if (!looping && flight) { camera.position.copy(flight.to); view.target.copy(flight.target); view.update(); flight = null; }
      const wait = () => (flight ? requestAnimationFrame(wait) : done());
      wait();
    });
    // (the square and the dome laid again: at a new size, or under a new sky)
    const layGrid = () => {
      if (gridSquare) scene.remove(gridSquare);
      if (gridDome) scene.remove(gridDome);
      gridSquare = squareOf(gridRadius);
      gridDome = domeOf(gridRadius);
      gridSquare.visible = shows.grid;
      gridDome.visible = shows.dome;
      scene.add(gridSquare, gridDome);
      world.grid = { radius: gridRadius, side: 2 * gridRadius, major: gridRadius / 5, cell: gridRadius / 25 };
      shadeGrid(true);
    };

    let land = null;
    // (the world's ground drawn where it says one and no land lies in its place)
    const showFloor = () => { ground.visible = !!groundIs && !land; if (gridSquare) gridSquare.visible = shows.grid; if (gridDome) gridDome.visible = shows.dome; world.shows = { ...shows, groundDrawn: ground.visible }; };
    showFloor();
    chip("threers", "on");

    // the makers: each core loaded when a part of the world first needs it
    const loader = new GLTFLoader();
    const makers = {
      // (sculta in a worker of its own: what it makes, and its dashboard's scene, never on the page's thread. Its
      // client: call(method, session, ...args), make(pipe, picture); a trap said once in the chat — the engine is
      // made again, its sessions gone)
      sculta: async () => {
        const worker = workerOf("sculta", new URL("../sculta/", import.meta.url).href, "sculta");
        const waits = new Map(); let asked = 0;
        await new Promise((ok, no) => { const heard = ({ data }) => { if (data?.matumi === "ready") { worker.removeEventListener("message", heard); ok(); } }; worker.addEventListener("message", heard); worker.addEventListener("error", (e) => no(new Error(`sculta's worker: ${e.message ?? "it did not start"}`)), { once: true }); });
        worker.addEventListener("message", ({ data }) => {
          const w = data?.id !== undefined && waits.get(data.id); if (!w) return;
          waits.delete(data.id);
          if (data.error !== undefined) { if (data.trapped) { world.scultaTraps = (world.scultaTraps ?? 0) + 1; note("sculta's engine stopped on that and was made again: its dashboard's scene is empty", "bad"); } w.no(new Error(data.error)); }
          else w.ok(data.value);
        });
        const call = (method, session = "", ...args) => new Promise((ok, no) => { const id = ++asked; waits.set(id, { ok, no }); worker.postMessage({ id, method, session, args }); });
        world.sculta = { worker: true };
        // (the meshes the visitor brought in before, kept in the browser's database: given to the worker again,
        // so a world's thing that loads one is made after a reload as it was)
        try { const store = await openStore(); for (const name of (await store.meta.get("assets")) ?? []) { const bytes = await store.meta.get(`asset:${name}`); if (bytes) await call("asset", "", name, bytes); } } catch { /* (no database: the meshes of this visit alone) */ }
        /// A mesh brought in (.glb, .obj, .stl) under a name a script loads it by: to the worker, and kept.
        const bring = async (name, bytes) => {
          await call("asset", "", name, bytes);
          try { const store = await openStore(); await store.meta.set(`asset:${name}`, bytes); await store.meta.set("assets", [...new Set([...((await store.meta.get("assets")) ?? []), name])]); } catch { /* (not kept: there this visit) */ }
        };
        return { worker, call, bring, make: (pipe, picture) => call("make", "", pipe, picture) };
      },
      rootcause: async () => rootcauseCore("things"),
    };
    // The terrain-and-nature core, a core for each of what it makes apart, each in a worker of its own (rootcause's
    // own worker and its own client), none on the page's thread: the land's (the land and all that lies on it — its
    // water, cliffs, roads, snow and growth lean on it by name, so they are one core's), the sky's, the things' (trees,
    // rocks, each species of what grows). Made when first asked; made at once, they work at once.
    const rootcauseCores = new Map(), rootcauseBase = new URL("../rootcause/", import.meta.url).href;
    let rootcauseBytes = null;
    const rootcauseCore = (role) => {
      if (!rootcauseCores.has(role)) rootcauseCores.set(role, (async () => {
        const [{ RootcauseWorkerClient }, bytes] = await Promise.all([import(new URL("rootcause-worker.mjs", rootcauseBase).href), (rootcauseBytes ??= bytesOf(new URL("rootcause_wasm.wasm", rootcauseBase).href))]);
        const worker = workerOf("rootcause", rootcauseBase, `rootcause: ${role}`);
        await new Promise((ok, no) => { const heard = ({ data }) => { if (data?.matumi === "ready") { worker.removeEventListener("message", heard); ok(); } }; worker.addEventListener("message", heard); worker.addEventListener("error", (e) => no(new Error(`rootcause's ${role} core: ${e.message ?? "its worker did not start"}`)), { once: true }); });
        const client = new RootcauseWorkerClient(worker, null);
        // (its core made of the bytes the page holds: the client's own first call, as its create() makes it)
        await client._call("init", [bytes]);
        client.role = role; client.worker = worker;
        return client;
      })().then((c) => { rootcauseLive.set(role, c); showCores(); return c; }));
      return rootcauseCores.get(role);
    };
    const rootcauseLive = new Map();
    // (how many of its cores are at work: the world's, and the dashboard's — on the status pill, a number)
    const showCores = () => {
      const n = rootcauseLive.size + (window.matumiDash?.cores?.() ?? 0), b = $("status-cores");
      b.textContent = n ? `${n} core${n === 1 ? "" : "s"}` : ""; b.hidden = !n;
      world.cores = { world: [...rootcauseLive.keys()], dashboard: window.matumiDash?.cores?.() ?? 0, said: b.textContent };
    };
    window.matumiCores = { show: showCores, live: rootcauseLive };
    const loaded = {};
    const coreOf = async (name) => {
      if (!loaded[name]) { loaded[name] = await timed(`loaded ${name} core`, makers[name]); chip(name, "on"); }
      return loaded[name];
    };
    // (an aspect made by makers.js, in a terrain-and-nature core of the aspects' own — they lean on one another by
    // the words they bind, so they are made in their order, apart from the things'; a thing made by makers.js —
    // sculta's solids held watertight — each kept by what it is, so what the brain's tool has made already is
    // drawn from what it made)
    const aspectCore = (role) => async () => { const fresh = !rootcauseCores.has(role); const c = fresh ? await timed(`loaded rootcause core (the ${role}'s)`, () => rootcauseCore(role)) : await rootcauseCore(role); chip("rootcause", "on"); return c; };
    const makeLand = aspectsOf(aspectCore("land")), makeSky = aspectsOf(aspectCore("sky"));
    const makeAspect = (a, all) => (a.aspect === "sky" ? makeSky : makeLand)(a, all);
    makeAspect.inspect = (a, all, detail) => (a.aspect === "sky" ? makeSky : makeLand).inspect(a, all, detail);
    makeAspect.inspectWhole = (detail) => makeLand.inspectWhole(detail);
    // (each thing's size, by its name: what the brain places by)
    const built = new Map(), sizes = new Map();
    const makes = async (t, { picture = false } = {}) => {
      const k = `${t.core}\n${t.export}\n${t.pipe}`;
      if (!built.has(k) || (picture && !built.get(k).png)) built.set(k, await makeThing({ sculta: () => coreOf("sculta"), rootcause: () => coreOf("rootcause") }, t, { picture }));
      return built.get(k);
    };
    // (glass and water — a material that lets light through. It bends what is behind it: the renderer's
    // transmission (its "blend": the view behind, captured, read where the bent ray leaves — its "refract" was
    // seen to bend nothing here on WebGL2), the light's path through it as long as the part is thick (its smallest
    // measure — a ball bends as a lens, a pane hardly), since the core's file says no thickness and with none
    // nothing bends. ?glass= says the mode: blend, refract, glass (thin: seen through, nothing bent), oit.)
    const GLASS = new URLSearchParams(location.search).get("glass") || "blend";
    const glassOf = (root, mode = GLASS) => {
      root.traverse((o) => {
        if (!o.isMesh) return;
        for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
          if (!(m?.transmission > 0)) continue;
          if (m.transparencyMode !== mode) m.transparencyMode = mode;
          if (mode !== "glass" && !(m.thickness > 0)) { o.geometry.computeBoundingBox?.(); const b = o.geometry.boundingBox; if (b) m.thickness = Math.max(0.001, Math.min(b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z)); }
        }
      });
      return root;
    };
    // (what a drawn thing's parts are made of and how they hang together — each mesh: its node and its parent's
    // name, its mesh (shared by instances), its material's name and kind, how it is seen through, its vertices'
    // colours: what a test holds the drawing to)
    const stuffsOf = (root) => { const out = []; root?.traverse((o) => { const m = o.isMesh && o.material; if (m) out.push({ node: o.name, parent: o.parent?.name ?? "", mesh: o.geometry?.uuid, name: m.name ?? "", type: m.type, transparent: !!m.transparent, opacity: m.opacity, transmission: m.transmission ?? 0, thickness: m.thickness ?? 0, ior: m.ior, mode: m.transparencyMode, side: m.side, colours: !!(o.geometry?.attributes?.color && m.vertexColors), uvs: !!o.geometry?.attributes?.uv, tangents: !!o.geometry?.attributes?.tangent, image: !!m.map }); }); return out; };
    world.stuffsOf = (name) => stuffsOf(drawn.things.get(name));
    // (a hot surface — a part whose material's name begins with "plasma": its glow drawn through a grain, the
    // mottled surface of a sun, a star, a lava. The core makes shape and one colour for each part, no picture; the
    // picture is made here, once: cells of brighter and darker, redder where darker, from noise taken in 3D on a
    // ball so nothing stretches at its poles. The part is given UVs around its middle — the turn around it folded
    // in two, so no seam where it would close.)
    let plasmaGrain = null;
    const grainOf = () => {
      if (plasmaGrain) return plasmaGrain;
      const W = 1024, H = 512, data = new Uint8Array(W * H * 4);
      const hash = (x, y, z) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
      // (cells: how far a point is from the nearest of the cells' middles — bright in a cell, dark in the lanes between)
      const cells = (x, y, z) => {
        const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z); let a = 9, b = 9;
        for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) {
          const cx = xi + i, cy = yi + j, cz = zi + k, dx = cx + hash(cx, cy, cz) - x, dy = cy + hash(cy, cz, cx + 7) - y, dz = cz + hash(cz, cx, cy + 13) - z, d = dx * dx + dy * dy + dz * dz;
          if (d < a) { b = a; a = d; } else if (d < b) b = d;
        }
        return Math.sqrt(b) - Math.sqrt(a);
      };
      for (let v = 0; v < H; v++) {
        const phi = ((v + 0.5) / H) * Math.PI, sp = Math.sin(phi), y = Math.cos(phi);
        for (let u = 0; u < W; u++) {
          const th = ((u + 0.5) / W) * Math.PI, x = sp * Math.cos(th), z = sp * Math.sin(th);
          const fine = Math.min(1, cells(x * 22, y * 22, z * 22) * 2.2), wide = Math.min(1, cells(x * 6 + 31, y * 6 + 31, z * 6 + 31) * 1.6);
          const n = Math.min(1, 0.25 + 0.6 * fine + 0.25 * wide), o = (v * W + u) * 4;
          data[o] = Math.round(255 * Math.min(1, 0.62 + 0.42 * n)); data[o + 1] = Math.round(255 * (0.22 + 0.74 * n)); data[o + 2] = Math.round(255 * (0.08 + 0.6 * n * n)); data[o + 3] = 255;
        }
      }
      plasmaGrain = new DataTexture(data, W, H); plasmaGrain.colorSpace = "srgb"; plasmaGrain.needsUpdate = true;
      return plasmaGrain;
    };
    const plasmaOf = (root) => {
      root.traverse((o) => {
        if (!o.isMesh || !/^plasma/i.test(o.material?.name ?? "") || o.userData.plasma) return;
        const g = o.geometry, at = g.attributes?.position; if (!at) return;
        g.computeBoundingBox?.(); const c = g.boundingBox.getCenter(new Vector3()), uv = new Float32Array(at.count * 2);
        for (let i = 0; i < at.count; i++) {
          const x = at.getX(i) - c.x, y = at.getY(i) - c.y, z = at.getZ(i) - c.z, r = Math.hypot(x, y, z) || 1;
          uv[2 * i] = Math.abs(Math.atan2(z, x)) / Math.PI; uv[2 * i + 1] = Math.acos(Math.max(-1, Math.min(1, y / r))) / Math.PI;
        }
        g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
        try { o.material.emissiveMap = grainOf(); o.material.map = grainOf(); o.material.needsUpdate = true; o.userData.plasma = true; } catch { /* (no picture: its glow plain, as the core made it) */ }
      });
      return root;
    };
    const scenery = async (glb, glass = GLASS) => plasmaOf(glassOf((await loader.parseAsync(glb.buffer.slice(glb.byteOffset, glb.byteOffset + glb.byteLength), "")).scene, glass));

    // what the world is drawn as, by name: each thing, each aspect laid (land, water, growth), the
    // avatar — each made again, or taken away, when a plan names it
    const drawn = { things: new Map(), aspects: new Map() };
    const down = new Raycaster(new Vector3(), new Vector3(0, -1, 0));
    // (past the land's edge, its edge carried out: the height of the land at the nearest of its edge — a thing set
    // there stands as at the edge, the grid fitted out to take it in)
    // (a land's ground: where its core names its parts' materials — a biome's land holds its nearest trees too — the
    // parts whose material is the terrain's or the water's; else all of it. The height under a point is the ground's,
    // never a crown's; and what of the land is not its ground is in the way of one who walks.)
    const groundOf = (obj) => (obj.userData.ground ??= (() => {
      const all = [], ground = [];
      obj.traverse((o) => { if (!o.isMesh) return; all.push(o); const n = (Array.isArray(o.material) ? o.material[0] : o.material)?.name ?? ""; if (/_terrain_mat$|_water$/.test(n)) ground.push(o); });
      return ground.length ? { ground, rest: all.filter((o) => !ground.includes(o)) } : { ground: all, rest: [] };
    })());
    const heightAt = (x, z, name) => {
      if (!land) return 0;
      const ground = groundOf(land).ground;
      down.set(new Vector3(x, 10000, z), new Vector3(0, -1, 0));
      const hit = down.intersectObjects(ground, false)[0];
      if (hit) return hit.point.y;
      const b = (land.userData.box ??= new Box3().setFromObject(land)), inset = 0.25;
      const ex = Math.min(Math.max(x, b.min.x + inset), b.max.x - inset), ez = Math.min(Math.max(z, b.min.z + inset), b.max.z - inset);
      down.set(new Vector3(ex, 10000, ez), new Vector3(0, -1, 0));
      const edge = down.intersectObjects(ground, false)[0];
      if (!edge) throw new Error(`thing "${name}" at [${x}, ${z}] is not over the land, nor near its edge`);
      return edge.point.y;
    };

    // an aspect laid (made by its worldlike's core): the land under everything, in the flat ground's
    // place; what lies on it (water, growth) after it
    world.aspectsMade = [];
    // (shadows: what stands casts them and takes them; what lies flat — the land, water, roads, snow — takes them)
    const shade = (obj, cast) => obj.traverse((o) => { if (o.isMesh) { o.castShadow = cast; o.receiveShadow = true; } });
    // What grows on an aspect, drawn: each plant the core placed (its instances: species, place, height, turn) as its
    // species' own mesh, made once by the core at the height its plants average, at the core's own levels of detail:
    // whole within 35 m of the view (these alone cast the sun's shadows), its first lighter level out to 140 m, its
    // second beyond, however far. The far level lies in squares of 160 m, made as the aspect is laid; the near and
    // middle levels in squares of 40 m, each made when the view first comes within reach of it (a few a frame). A
    // species whose levels are all heavy is drawn near only. (Far off, the core means its impostors: till they are
    // drawn here, its second level stands in.)
    const plantLooks = new Vector3();
    const PLANTS = { fine: 40, coarse: 160, near: 35, mid: 140, shade: 60, wholeAtMost: 20000, lightAtMost: 3000, nearAtMost: Number(new URLSearchParams(location.search).get("nearAtMost") ?? 150000), cull: new URLSearchParams(location.search).get("cull") !== "off", aFrame: 3, only: null, impostors: false };
    // (a species' impostors — the kit's Tangram cards — are the far ring's where the renderer lets the page fill a
    // custom shader's map slots (this project's patch of it: patches/threers/0001); ?impostors=off keeps the lighter
    // meshes)
    PLANTS.impostors = typeof ShaderMaterial.prototype.setMap === "function" && new URLSearchParams(location.search).get("impostors") !== "off";
    const UNDER = new Set(["fern", "alpine_shrub", "tussock_grass", "maquis_shrub"]);
    const speciesMade = new Map();
    // (the impostors' materials drawn now, each with how its block is reckoned: set again when the sky changes)
    const impostorsLit = new Set();
    // (a picture's bytes — a .png — as floats, four a texel, row by row from the top: a custom shader's storage slot,
    // the one way a picture reaches it on WebGL2 as on WebGPU; its colours made linear where it is a colour's picture,
    // as a sampler would)
    const floatsOf = async (png, colour, type = "image/png") => {
      try {
        const bmp = await createImageBitmap(new Blob([png], { type }), { premultiplyAlpha: "none" });
        const c = new OffscreenCanvas(bmp.width, bmp.height).getContext("2d", { willReadFrequently: true }); c.drawImage(bmp, 0, 0);
        const data = c.getImageData(0, 0, bmp.width, bmp.height).data, out = new Float32Array(data.length);
        for (let i = 0; i < data.length; i += 4) { out[i] = (colour ? LINEAR[data[i]] : data[i]) / 255; out[i + 1] = (colour ? LINEAR[data[i + 1]] : data[i + 1]) / 255; out[i + 2] = (colour ? LINEAR[data[i + 2]] : data[i + 2]) / 255; out[i + 3] = data[i + 3] / 255; }
        return { floats: out, width: bmp.width, height: bmp.height };
      } catch { return null; }
    };
    // (a picture's bytes — a .png — as a texture for a custom shader's map slot: its rows from the top, filtered
    // between texels, never repeated in mipmaps; a colour's picture decoded from sRGB by the GPU)
    // (a .png's own bytes, undone here: 8 bits a channel, grey, grey with alpha, RGB or RGBA, not interlaced — as the
    // core writes them. A canvas gives a picture's colours times its alpha: a splat map whose alpha is its snow, an
    // atlas whose alpha is its cut-out, come back dark or black from one.)
    const pngOf = async (bytes) => {
      const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      if (v.getUint32(0) !== 0x89504e47) throw new Error("not a .png");
      let at = 8, width = 0, height = 0, kind = 6; const parts = [];
      while (at < bytes.length) {
        const n = v.getUint32(at), name = String.fromCharCode(...bytes.subarray(at + 4, at + 8));
        if (name === "IHDR") { width = v.getUint32(at + 8); height = v.getUint32(at + 12); kind = bytes[at + 17]; if (bytes[at + 16] !== 8 || bytes[at + 20] !== 0 || ![0, 2, 4, 6].includes(kind)) throw new Error("a .png of a kind not read here"); }
        else if (name === "IDAT") parts.push(bytes.subarray(at + 8, at + 8 + n));
        else if (name === "IEND") break;
        at += 12 + n;
      }
      const raw = new Uint8Array(await new Response(new Blob(parts).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer());
      const ch = [1, 0, 3, 0, 2, 0, 4][kind], row = width * ch, out = new Uint8Array(width * height * 4), line = new Uint8Array(row), prev = new Uint8Array(row);
      for (let y = 0; y < height; y++) {
        const f = raw[y * (row + 1)], src = raw.subarray(y * (row + 1) + 1, (y + 1) * (row + 1));
        for (let i = 0; i < row; i++) {
          const a = i >= ch ? line[i - ch] : 0, b = prev[i], c = i >= ch ? prev[i - ch] : 0;
          let p = 0;
          if (f === 1) p = a; else if (f === 2) p = b; else if (f === 3) p = (a + b) >> 1;
          else if (f === 4) { const pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c); p = pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
          line[i] = (src[i] + p) & 255;
        }
        for (let x = 0; x < width; x++) {
          const o = (y * width + x) * 4, i = x * ch;
          if (ch <= 2) { out[o] = out[o + 1] = out[o + 2] = line[i]; out[o + 3] = ch === 2 ? line[i + 1] : 255; }
          else { out[o] = line[i]; out[o + 1] = line[i + 1]; out[o + 2] = line[i + 2]; out[o + 3] = ch === 4 ? line[i + 3] : 255; }
        }
        prev.set(line);
      }
      return { data: out, width, height };
    };
    const textureOf = async (png, colour, { type = "image/png", mips = false } = {}) => {
      try {
        // (a .png's bytes undone here, its colours as they are; another picture — a .jpg, a bitmap — through a canvas)
        if ((png instanceof Uint8Array) && type === "image/png") {
          const { data, width, height } = await pngOf(png);
          const t = new DataTexture(data, width, height);
          t.flipY = false; t.generateMipmaps = mips; t.magFilter = 1006; t.minFilter = mips ? 1008 : 1006; t.wrapS = 1000; t.wrapT = 1000; t.colorSpace = colour ? "srgb" : ""; t.needsUpdate = true;
          return t;
        }
        const bmp = png instanceof Uint8Array || png instanceof ArrayBuffer ? await createImageBitmap(new Blob([png], { type }), { premultiplyAlpha: "none" }) : png;
        const c = new OffscreenCanvas(bmp.width, bmp.height).getContext("2d", { willReadFrequently: true }); c.drawImage(bmp, 0, 0);
        const t = new DataTexture(new Uint8Array(c.getImageData(0, 0, bmp.width, bmp.height).data.buffer), bmp.width, bmp.height);
        t.flipY = false; t.generateMipmaps = mips; t.magFilter = 1006; t.minFilter = mips ? 1008 : 1006; t.wrapS = 1000; t.wrapT = 1000; t.colorSpace = colour ? "srgb" : ""; t.needsUpdate = true;
        return t;
      } catch { return null; }
    };
    // (a species' impostors of some plants, drawn as the kit's world composer draws its forest — rootcause-threers:
    // its instanced Tangram shaders in WGSL — two passes: the Tangram cards, and one triangle (Far1) for a tree under
    // 18 px; each tree's corners vertices of one mesh, carrying its foot, its scale, its yaw and its tint)
    const impostorsOf = (made, list, placeOf, sink = null) => {
      const out = [];
      for (const pass of [0, 1]) {
        const corners = MATUMI.kitImpostorCorners(pass), per = corners.length / 2, index = MATUMI.kitImpostorIndices(pass);
        const position = new Float32Array(list.length * per * 3), normal = new Float32Array(list.length * per * 3), uv = new Float32Array(list.length * per * 2), color = new Float32Array(list.length * per * 3), indices = new Uint32Array(list.length * index.length);
        list.forEach((i, n) => {
          const p = placeOf(i), sc = (i.height_m ?? made.mean) / made.height, yaw = ((i.yaw_deg ?? 0) * Math.PI) / 180;
          // (its tint: a little lighter or darker, a little warmer, by its own number — the same each time)
          const h = Math.abs(Math.sin((i.id ?? n) * 12.9898 + 78.233) * 43758.5453) % 1, h2 = Math.abs(Math.sin((i.id ?? n) * 39.3468 + 11.135) * 24634.6345) % 1;
          const v = 0.84 + h * 0.30, warm = h2 * 0.14, tint = [Math.min(1.2, v + warm), Math.min(1.2, v), Math.max(0.7, v - warm * 0.6)];
          for (let k = 0; k < per; k++) {
            const at = n * per + k;
            position.set([p[0], p[1], p[2]], at * 3); normal.set([sc, yaw, 0], at * 3); color.set(tint.map((x) => x * 0.5), at * 3); uv.set([corners[k * 2], corners[k * 2 + 1]], at * 2);
          }
          for (let k = 0; k < index.length; k++) indices[n * index.length + k] = n * per + index[k];
        });
        const geometry = new BufferGeometry();
        geometry.setAttribute("position", new Float32BufferAttribute(position, 3)); geometry.setAttribute("normal", new Float32BufferAttribute(normal, 3));
        geometry.setAttribute("uv", new Float32BufferAttribute(uv, 2)); geometry.setAttribute("color", new Float32BufferAttribute(color, 3));
        geometry.setIndex([...indices]);
        const i = made.impostor;
        const given = () => MATUMI.kitImpostor(i.crop[0], i.crop[1], i.radius, i.side, pass, 0, i.albedo.image.width, i.albedo.image.height, sink ? sink.sky : skyNow, sink ? sink.day : dayNow);
        const material = new ShaderMaterial({ fragment: MATUMI.kitImpostorFragment(), vertex: MATUMI.kitImpostorVertex(), uniforms: given(), storage0: i.lut, maps: [i.albedo, i.normal], side: DoubleSide });
        if (!sink) impostorsLit.add({ material, given });
        const mesh = new Mesh(geometry, material);
        mesh.frustumCulled = false; mesh.castShadow = false; mesh.receiveShadow = false; mesh.userData.impostor = { pass, of: made.impostor, trees: list.length };
        out.push(mesh);
      }
      return out;
    };
    const trisOf = (obj) => { let t = 0; obj.traverse((o) => { if (o.isMesh && o.geometry) t += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; }); return Math.round(t); };
    const speciesOf = (species, height) => {
      const key = `${species}\n${height.toFixed(1)}`;
      if (!speciesMade.has(key)) speciesMade.set(key, (async () => {
        const rc = await coreOf("rootcause"), name = `sp_${species}`.replace(/[^a-z0-9_]/g, "_");
        const tries = UNDER.has(species) ? ["understory", "tree"] : ["tree", "understory"];
        let said;
        for (const maker of tries) {
          try { await rc.eval(`${name} = ${maker}(species="${species}", age=0.75, height=${height.toFixed(2)}, seed=7)`); said = null; break; } catch (e) { said = e; }
        }
        if (said) throw said;
        const level = async (format) => {
          try {
            const obj = await scenery(await rc.exportBytes(name, format, "three_js"));
            obj.traverse((o) => { if (o.isMesh) for (const m of Array.isArray(o.material) ? o.material : [o.material]) if (m?.alphaTest > 0) m.side = DoubleSide; });
            obj.updateMatrixWorld(true);
            return { obj, tris: trisOf(obj) };
          } catch { return null; }
        };
        const whole = await level("glb"), l1 = await level("lod1_glb"), l2 = await level("lod2_glb");
        // (and its impostor, as the kit's world composer bakes one: 64 views of the plant, each a cell of an atlas —
        // its colour and its normals — with the Tangram lookup that cuts each view's card close; a species the core
        // bakes none for has none, and its lighter level is its far one)
        let impostor = null;
        if (PLANTS.impostors) try {
            const imp = `${name}_imp`;
            let baked = null;
            for (const maker of tries) { try { await rc.eval(`${imp} = ${maker}(species="${species}", age=0.75, height=${height.toFixed(2)}, seed=7) | impostor(views=64, cell_px=64, proxy="tangram6", parallax=true, coverage_mips=true)`); baked = maker; break; } catch { /* (the next maker) */ } }
            if (baked) {
              const about = await rc.inspect(imp, "impostor");
              const [lut, albedo, normal] = [await rc.exportBytes(imp, "impostor_tangram_lut"), await rc.exportBytes(imp, "impostor_albedo_png"), await rc.exportBytes(imp, "impostor_normal_png")];
              impostor = { radius: about.bounds_radius ?? 7.2, crop: about.crop_aspect ?? [0.72, 1.0], side: about.grid_side ?? 8, lut: Float32Array.from(lut, (b) => b / 255), albedo: await textureOf(albedo, true), normal: await textureOf(normal, false) };
              if (!impostor.albedo || !impostor.normal || lut.length !== 6 * 896 * 4) impostor = null;
            }
        } catch { impostor = null; }
        const tall = new Box3().setFromObject(whole.obj), h = Math.max(tall.max.y - tall.min.y, 0.01);
        // (near the view a plant is always whole: its lighter levels are made for distance — a live oak's, seen from
        // a step away, was shards; the few plants within the near ring are light enough whole. The middle: its first
        // lighter level, or its second where the first is still heavy)
        // (but a species too heavy whole — an old live oak is 364,000 triangles, and a few of them near the view
        // were millions each frame: walking among them stuttered — is drawn near at its first lighter level)
        const near = whole.tris > PLANTS.nearAtMost && l1 ? l1 : whole;
        const mid = [l1, l2].find((l) => l && l.tris <= PLANTS.wholeAtMost) ?? l2 ?? l1 ?? whole;
        const far = [l2, l1].find((l) => l && l.tris <= PLANTS.lightAtMost) ?? null;
        return { species, height: h, near, mid, far, impostor, tris: { whole: whole.tris, l1: l1?.tris ?? null, l2: l2?.tris ?? null } };
      })());
      return speciesMade.get(key);
    };
    const plantsOf = async (doc, by) => {
      const group = new Group(); group.name = "plants";
      const of = new Map();
      for (const i of doc.instances) { if (!of.has(i.species)) of.set(i.species, []); of.get(i.species).push(i); }
      const said = { plants: doc.instances.length, species: {}, skipped: {} };
      const m = new Matrix4(), q = new Quaternion(), up = new Vector3(0, 1, 0), at = new Vector3(), sc = new Vector3();
      const placeOf = (i) => i.position ?? i.position_m;
      // (a square's plants of one species at one level, as instanced meshes — one for each part of the species' mesh)
      const meshesOf = (made, level, list, casts) => {
        const out = [];
        level.obj.traverse((o) => {
          if (!o.isMesh) return;
          const mesh = new InstancedMesh(o.geometry, o.material, list.length);
          list.forEach((i, n) => {
            const p = placeOf(i), s = (i.height_m ?? made.mean) / made.height;
            q.setFromAxisAngle(up, ((i.yaw_deg ?? 0) * Math.PI) / 180);
            m.compose(at.set(p[0], p[1], p[2]), q, sc.set(s, s, s)).multiply(o.matrixWorld);
            mesh.setMatrixAt(n, m);
          });
          mesh.instanceMatrix.needsUpdate = true;
          mesh.frustumCulled = false; mesh.castShadow = casts; mesh.receiveShadow = true;
          out.push(mesh);
        });
        return out;
      };
      const coarse = new Map();
      const squareOf = (p, size) => `${Math.floor(p[0] / size)},${Math.floor(p[2] / size)}`;
      for (const [species, list] of of) {
        const mean = list.reduce((a, i) => a + (i.height_m ?? 1), 0) / list.length;
        let made;
        try { made = await timed(`made ${species} (${list.length} of ${by})`, () => speciesOf(species, mean), `plants of ${by}`); }
        catch (e) { said.skipped[species] = String(e?.message ?? e).slice(0, 120); continue; }
        made = { ...made, mean };
        said.species[species] = { plants: list.length, height: Math.round(mean * 10) / 10, near: made.near.tris, mid: made.mid.tris, far: made.impostor && PLANTS.impostors ? "impostor" : made.far?.tris ?? null, ...made.tris };
        for (const i of list) {
          const p = placeOf(i), kc = squareOf(p, PLANTS.coarse);
          if (!coarse.has(kc)) { const [tx, tz] = kc.split(",").map(Number); coarse.set(kc, { x: (tx + 0.5) * PLANTS.coarse, z: (tz + 0.5) * PLANTS.coarse, y: p[1], far: new Group(), fine: new Map(), species: new Map() }); }
          const c = coarse.get(kc), kf = squareOf(p, PLANTS.fine);
          if (!c.species.has(species)) c.species.set(species, { made, list: [] });
          c.species.get(species).list.push(i);
          if (!c.fine.has(kf)) { const [tx, tz] = kf.split(",").map(Number); c.fine.set(kf, { x: (tx + 0.5) * PLANTS.fine, z: (tz + 0.5) * PLANTS.fine, y: p[1], species: new Map(), near: null, mid: null }); }
          const f = c.fine.get(kf);
          if (!f.species.has(species)) f.species.set(species, { made, list: [] });
          f.species.get(species).list.push(i);
        }
      }
      for (const c of coarse.values()) {
        for (const { made, list } of c.species.values()) {
          if (made.impostor && PLANTS.impostors) c.far.add(...impostorsOf(made, list, placeOf));
          else if (made.far) c.far.add(...meshesOf(made, made.far, list, false));
        }
        c.far.visible = false; group.add(c.far);
        c.fine = [...c.fine.values()];
      }
      said.squares = { coarse: coarse.size, fine: [...coarse.values()].reduce((a, c) => a + c.fine.length, 0) };
      // (each tree's foot, for one on foot: [x, z, its trunk's round — by its height], in squares of 8 m; what grows
      // under the trees — ferns, grass, shrubs — is walked through)
      const trunks = new Map();
      for (const i of doc.instances) {
        if (UNDER.has(i.species) || ["ground", "shrub"].includes(i.stratum)) continue;
        const p = placeOf(i), k = `${Math.floor(p[0] / 8)},${Math.floor(p[2] / 8)}`;
        if (!trunks.has(k)) trunks.set(k, []);
        trunks.get(k).push([p[0], p[2], Math.max(0.2, (i.height_m ?? 8) * 0.024)]);
      }
      group.userData.all = doc.instances;
      group.userData.trunks = trunks; said.trunks = [...trunks.values()].reduce((a, l) => a + l.length, 0);
      group.userData.coarse = [...coarse.values()]; group.userData.said = said;
      // (a fine square's near and middle plants, made when first wanted)
      group.userData.make = (f) => {
        f.near = new Group(); f.mid = new Group();
        for (const { made, list } of f.species.values()) { f.near.add(...meshesOf(made, made.near, list, true)); f.mid.add(...meshesOf(made, made.mid, list, false)); }
        f.near.visible = false; f.mid.visible = false; group.add(f.near, f.mid);
      };
      return group;
    };
    // (each frame: a far square wholly past the middle ring shows its far plants; one within reach shows its fine
    // squares' — whole inside the near ring, the middle level outside it — each fine square made when first wanted,
    // a few a frame, the far plants standing in till all of its square's are made)
    const showPlants = () => {
      let budget = PLANTS.aFrame;
      const away = (t, size) => Math.hypot(camera.position.x - t.x, camera.position.z - t.z, camera.position.y - t.y) - size * 0.71;
      // (a square of plants the view does not look at is not drawn: every square was, whichever way the view
      // looked — a thousand meshes a frame from the ground of a biome's land, the page's whole thread. A square is
      // in the view where its ball — its half-diagonal and its tallest plant's height — reaches into the view's
      // cone; one within the shadows' reach is kept, for what it casts into the view.)
      const looks = camera.getWorldDirection(plantLooks), cone = Math.atan(Math.tan((camera.fov * Math.PI) / 360) * Math.hypot(1, camera.aspect)) + 0.05;
      const seen = (t, size) => {
        const dx = t.x - camera.position.x, dy = t.y - camera.position.y, dz = t.z - camera.position.z, d = Math.hypot(dx, dy, dz), r = size * 0.71 + 30;
        if (d <= r + PLANTS.shade) return true;
        return Math.acos(Math.max(-1, Math.min(1, (dx * looks.x + dy * looks.y + dz * looks.z) / d))) <= cone + Math.asin(Math.min(1, r / d));
      };
      for (const obj of drawn.aspects.values()) {
        const plants = obj.userData.plants, squares = plants?.userData.coarse; if (!squares) continue;
        const off = PLANTS.only === "none";
        for (const c of squares) {
          const within = away(c, PLANTS.coarse) < PLANTS.mid;
          let waiting = 0;
          for (const f of c.fine) {
            if (within && !f.near) { if (budget > 0) { plants.userData.make(f); budget--; } else { waiting++; continue; } }
            if (!f.near) continue;
            const near = within && away(f, PLANTS.fine) < PLANTS.near;
            const inView = PLANTS.cull ? seen(f, PLANTS.fine) : true;
            const showNear = near && inView && !off && PLANTS.only !== "far" && PLANTS.only !== "mid", showMid = within && !near && inView && !off && PLANTS.only !== "far" && PLANTS.only !== "near";
            if (f.near.visible !== showNear) f.near.visible = showNear;
            if (f.mid.visible !== showMid) f.mid.visible = showMid;
            // (the middle ring's plants within 60 m cast the sun's shadows too: a view from a tree's height saw a
            // forest with no shadow under it)
            const casts = showMid && away(f, PLANTS.fine) < PLANTS.shade;
            if (f.casts !== casts) { f.casts = casts; for (const m of f.mid.children) m.castShadow = casts; }
          }
          const showFar = (!within || waiting > 0) && (PLANTS.cull ? seen(c, PLANTS.coarse) : true) && !off && PLANTS.only !== "near" && PLANTS.only !== "mid";
          if (c.far.visible !== showFar) c.far.visible = showFar;
        }
      }
    };
    // (for a check, a measure: the plants' rings shown or not, how many are drawn)
    window.matumiPlantsAll = () => [...drawn.aspects.values()].flatMap((o) => o.userData.plants?.userData.all ?? []);
    window.matumiPlants = {
      only: (which) => { PLANTS.only = which ?? null; },
      count: () => {
        const n = { meshes: 0, tris: 0, near: 0, mid: 0, far: 0, made: 0 };
        const add = (g, ring) => { if (!g?.visible) return; for (const m of g.children) { n.meshes++; const each = m.count ?? 1; n.tris += ((m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3) * each; n[ring] += m.userData.impostor ? m.userData.impostor.trees : each; if (m.userData.impostor) n.impostors = (n.impostors ?? 0) + m.userData.impostor.trees; } };
        for (const obj of drawn.aspects.values()) for (const c of obj.userData.plants?.userData.coarse ?? []) { add(c.far, "far"); for (const f of c.fine) { if (f.near) n.made++; add(f.near, "near"); add(f.mid, "mid"); } }
        n.tris = Math.round(n.tris); return n;
      },
    };
    // A water the core made, drawn as its kit draws one (rootcause-threers: the kit's threejs_water.glsl in WGSL): each
    // of its meshes given the kit's flowmap material — ripples carried along the flow its second UVs hold, the sky
    // mirrored by Fresnel, the sun's sparkle, foam on rapids — its baked colour map handed over as the renderer's 3D
    // slot one layer deep (its bytes made linear, as a sampler would). Its time moves each frame; the sun and the
    // sky's colours are the world's sky's where it has one, the kit's own where not.
    const waters = [], oceans = [];
    let skyNow = "", waterTime = 0, dayNow = 1;
    const LINEAR = Uint8Array.from({ length: 256 }, (_, i) => { const c = i / 255; return Math.round((c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4) * 255); });
    // (a .glb's base colour maps, by their materials' names: each picture read from the file itself — the renderer
    // keeps a loaded texture's pixels to itself — as floats for a storage slot)
    const mapsOf = async (glb) => {
      const maps = new Map();
      try {
        const view = new DataView(glb.buffer, glb.byteOffset, glb.byteLength), n = view.getUint32(12, true);
        const doc = JSON.parse(new TextDecoder().decode(glb.subarray(20, 20 + n))), bin = glb.subarray(20 + n + 8);
        for (const m of doc.materials ?? []) {
          const t = doc.textures?.[m.pbrMetallicRoughness?.baseColorTexture?.index], image = doc.images?.[t?.source], v = doc.bufferViews?.[image?.bufferView];
          if (!v) continue;
          const map = await floatsOf(bin.subarray(v.byteOffset ?? 0, (v.byteOffset ?? 0) + v.byteLength), true, image.mimeType ?? "image/png");
          if (map) maps.set(m.name ?? "", map);
        }
      } catch { /* (a water with no map read is drawn with the kit's own colour) */ }
      return maps;
    };
    // (sink: another scene's own — its waters and oceans, its sky, its day, its time; with none, the world's)
    const waterOf = async (obj, glb, sink = null) => {
      let meshes = 0, mapped = 0, flows = 0;
      const maps = await mapsOf(glb);
      obj.traverse((o) => {
        if (!o.isMesh) return;
        const was = Array.isArray(o.material) ? o.material[0] : o.material, map = maps.get(was?.name ?? "") ?? null;
        const material = new ShaderMaterial({ fragment: MATUMI.kitWaterFragment(), uniforms: MATUMI.kitWater(0, map?.width ?? 0, map?.height ?? 0, sink ? sink.sky : skyNow, sink ? sink.day : dayNow), ...(map ? { storage0: map.floats } : {}) });
        o.material = material; o.castShadow = false;
        (sink ? sink.waters : waters).push({ material, size: [map?.width ?? 0, map?.height ?? 0], obj });
        meshes++; if (map) mapped++; if (o.geometry.attributes.uv1 || o.geometry.attributes.uv2) flows++;
      });
      if (sink) sink.water = { meshes, mapped, flows }; else world.water = { meshes, mapped, flows };
    };
    // A land's own sea (a biome's: the part of its mesh whose material is its water's), drawn as the core's own
    // renderer draws an ocean (rootcause-threers: its eval_ocean_surface and its water's shading in WGSL): six bands
    // of waves, ripples, whitecaps, surf at the shore, the sky mirrored, the sun's glitter. Its depth from the land's
    // height grid — whose rows' order is found by trying both against the land's own mesh at a few places.
    const oceanOf = (obj, heights, sink = null) => {
      const seas = [];
      obj.traverse((o) => { if (o.isMesh && /_water$/.test((Array.isArray(o.material) ? o.material[0] : o.material)?.name ?? "")) seas.push(o); });
      if (!seas.length) return;
      const level = new Box3().setFromObject(seas[0]).max.y;
      let north = false, off = null;
      if (heights) {
        const at = (x, z, fromNorth) => { const { n, cell, origin, metres } = heights; const fx = Math.min(n - 1.001, Math.max(0, (x - origin[0]) / cell)), fy = Math.min(n - 1.001, Math.max(0, (-z - origin[1]) / cell)); const row = (r) => (fromNorth ? n - 1 - r : r), ix = Math.floor(fx), iy = Math.floor(fy), tx = fx - ix, ty = fy - iy; const h = (i, j) => metres[row(j) * n + i]; return (h(ix, iy) * (1 - tx) + h(ix + 1, iy) * tx) * (1 - ty) + (h(ix, iy + 1) * (1 - tx) + h(ix + 1, iy + 1) * tx) * ty; };
        const half = (heights.n - 1) * heights.cell * 0.3, places = [[half, half * 0.4], [-half * 0.7, half], [half * 0.2, -half], [-half, -half * 0.5], [half * 0.6, -half * 0.3], [0, half * 0.8]];
        const ground = groundOf(obj).ground.filter((g) => !seas.includes(g));
        const err = [false, true].map((fromNorth) => places.reduce((sum, [x, z]) => { down.set(new Vector3(x, 10000, z), new Vector3(0, -1, 0)); const hit = down.intersectObjects(ground, false)[0]; return hit ? sum + Math.abs(hit.point.y - at(x, z, fromNorth)) : sum; }, 0) / places.length);
        north = err[1] < err[0]; off = Math.round(Math.min(...err) * 100) / 100;
      }
      const given = () => MATUMI.kitOcean(sink ? sink.time : waterTime, sink ? sink.sky : skyNow, level, heights?.n ?? 0, heights?.cell ?? 1, heights?.origin[0] ?? 0, heights?.origin[1] ?? 0, north, 42, sink ? sink.day : dayNow);
      for (const o of seas) {
        const material = new ShaderMaterial({ fragment: MATUMI.kitOceanFragment(), uniforms: given(), ...(heights ? { storage0: heights.metres } : {}) });
        o.material = material; o.castShadow = false;
        (sink ? sink.oceans : oceans).push({ material, obj, given });
      }
      { const said = { seas: seas.length, level: Math.round(level * 100) / 100, grid: heights?.n ?? 0, rowsFromNorth: north, off }; if (sink) sink.ocean = said; else world.ocean = said; }
    };
    // A biome land's ground, sharp at the feet (rootcause-threers: ground.wgsl): the land's baked colour and normals,
    // read from its .glb; the core's splat map; and four of the core's scanned material sets (its kit's assets/pbr,
    // CC0) in one atlas — where the renderer lets the page fill a custom shader's map slots. ?ground=plain keeps the
    // land's own material.
    const tilesMade = new Map();
    const tilesOf = (slots) => {
      const key = slots.map((x) => x[0]).join();
      if (!tilesMade.has(key)) tilesMade.set(key, (async () => {
        // (one atlas, 1024 by 512: its left half the four sets' colours, two by two; its right half, cell for cell,
        // their normals' x and y, their roughness and their occlusion — each set's own pictures, their bytes as they are)
        const W = 1024, H = 512, data = new Uint8Array(W * H * 4), mean = [];
        const picture = async (slot, file) => pngOf(new Uint8Array(await (await fetch(new URL(`../rootcause/kit/assets/pbr/${slot}/${file}`, import.meta.url).href)).arrayBuffer()));
        for (const [i, [slot]] of slots.entries()) {
          const [colour, normal, arm] = await Promise.all([picture(slot, "albedo.png"), picture(slot, "nor_gl.png"), picture(slot, "arm.png")]);
          if ([colour, normal, arm].some((p) => p.width !== 256 || p.height !== 256)) throw new Error(`the set ${slot} is not 256 by 256`);
          const x0 = (i % 2) * 256, y0 = (i >> 1) * 256; let r = 0, g = 0, b = 0;
          for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
            const k = (y * 256 + x) * 4, o = ((y0 + y) * W + x0 + x) * 4, o2 = o + 512 * 4;
            data[o] = colour.data[k]; data[o + 1] = colour.data[k + 1]; data[o + 2] = colour.data[k + 2]; data[o + 3] = 255;
            data[o2] = normal.data[k]; data[o2 + 1] = normal.data[k + 1]; data[o2 + 2] = arm.data[k + 1]; data[o2 + 3] = arm.data[k];
            r += LINEAR[colour.data[k]]; g += LINEAR[colour.data[k + 1]]; b += LINEAR[colour.data[k + 2]];
          }
          mean.push(r / 65536 / 255, g / 65536 / 255, b / 65536 / 255);
        }
        const atlas = new DataTexture(data, W, H);
        atlas.flipY = false; atlas.generateMipmaps = false; atlas.magFilter = 1006; atlas.minFilter = 1006; atlas.wrapS = 1000; atlas.wrapT = 1000; atlas.colorSpace = ""; atlas.needsUpdate = true;
        return { atlas, mean };
      })());
      return tilesMade.get(key);
    };
    const groundOfLand = async (obj, glb, made, sink = null) => {
      if (!made.splat || typeof ShaderMaterial.prototype.setMap !== "function" || new URLSearchParams(location.search).get("ground") === "plain") return;
      const view = new DataView(glb.buffer, glb.byteOffset, glb.byteLength), n = view.getUint32(12, true);
      const doc = JSON.parse(new TextDecoder().decode(glb.subarray(20, 20 + n))), bin = glb.subarray(20 + n + 8);
      const m = (doc.materials ?? []).find((x) => /_terrain_mat$/.test(x.name ?? "")); if (!m) return;
      const image = (index) => { const im = doc.images?.[doc.textures?.[index]?.source], v = doc.bufferViews?.[im?.bufferView]; return v ? [bin.subarray(v.byteOffset ?? 0, (v.byteOffset ?? 0) + v.byteLength), im.mimeType ?? "image/png"] : null; };
      const colour = image(m.pbrMetallicRoughness?.baseColorTexture?.index), normal = image(m.normalTexture?.index);
      if (!colour || !normal) return;
      const slots = JSON.parse(MATUMI.kitGroundSlots(made.kind)), q = new URLSearchParams(location.search);
      const [base, splat, nrm, tiles] = await Promise.all([textureOf(colour[0], true, { type: colour[1], mips: true }), textureOf(made.splat, false, { mips: true }), textureOf(normal[0], false, { type: normal[1], mips: true }), tilesOf(slots)]);
      if (!base || !splat || !nrm || !tiles.atlas) return;
      const uniforms = MATUMI.kitGround(Float64Array.from(slots, (x) => x[1]), Float64Array.from(tiles.mean), Number(q.get("groundNear") ?? 20), Number(q.get("groundFar") ?? 110), 0.92, Number(q.get("groundStrength") ?? 1), Number(q.get("groundLight") ?? 1), Number(q.get("groundSky") ?? 1), Number(q.get("groundShow") ?? 0), Number(q.get("env") ?? 0.6));
      let meshes = 0;
      obj.traverse((o) => {
        if (!o.isMesh || !/_terrain_mat$/.test((Array.isArray(o.material) ? o.material[0] : o.material)?.name ?? "")) return;
        const material = new ShaderMaterial({ fragment: MATUMI.kitGroundFragment(), uniforms, maps: [base, splat, tiles.atlas, nrm] });
        material.name = (Array.isArray(o.material) ? o.material[0] : o.material).name; o.userData.plainMaterial = o.material; o.material = material; meshes++;
      });
      { const said = { meshes, sets: slots.map((x) => x[0]), kind: made.kind }; if (sink) sink.ground = said; else world.ground = said; }
    };
    const layAspect = async (a, all) => {
      const by = a.worldlike || "its own";
      const made = await timed(`made ${by} ${a.aspect}`, () => makeAspect(a, all), `${a.aspect} "${a.name}"`);
      const glb = made.bytes;
      // (what grows, where the core placed plants: they are drawn, each its species; and then a growth's own mesh —
      // a stand-in shape for each plant — is not)
      let obj;
      if (made.plants && a.aspect === "growth") obj = new Group();
      else obj = await timed(`laid ${by} ${a.aspect}`, () => scenery(glb), `${a.aspect} "${a.name}"`);
      shade(obj, !["land", "water", "roads", "snow"].includes(a.aspect));
      if (a.aspect === "land") { try { await groundOfLand(obj, glb, made); } catch (e) { world.ground = { error: String(e?.message ?? e) }; } }
      if (a.aspect === "land") { try { oceanOf(obj, made.heights); } catch (e) { world.ocean = { error: String(e?.message ?? e) }; } }
      if (a.aspect === "water") { try { await waterOf(obj, glb); } catch (e) { world.water = { error: String(e?.message ?? e) }; } }
      if (made.plants) {
        // (beside the aspect, not within it: the land's height under a point is the land's, never a crown's)
        try { const plants = await plantsOf(made.plants, `${a.aspect} "${a.name}"`); scene.add(plants); obj.userData.plants = plants;
          // (a land that holds its own copies of its nearest plants — a biome's does — shows them no longer: each
          // plant is drawn once, from the core's list; its copies' leaf cards were drawn as whole squares)
          if (a.aspect === "land") { const g = groundOf(obj); for (const o of g.rest) o.visible = false; (world.plants ??= {}).hidden = g.rest.length; g.rest = []; } (world.plants ??= {})[a.aspect] = plants.userData.said; }
        catch (e) { (world.plants ??= {})[a.aspect] = { error: String(e?.message ?? e) }; if (a.aspect === "growth") obj.add(await scenery(glb)); }
      }
      scene.add(obj);
      drawn.aspects.set(a.aspect, obj);
      if (a.aspect === "land") {
        land = obj;
        showFloor();
        world.land = { name: a.name, worldlike: by, bytes: glb.length };
      } else world.aspectsMade.push({ aspect: a.aspect, name: a.name, worldlike: by, bytes: glb.length });
      return obj;
    };
    const takeAspect = (kind) => {
      const obj = drawn.aspects.get(kind);
      if (obj) { scene.remove(obj); if (obj.userData.plants) scene.remove(obj.userData.plants); for (let i = waters.length - 1; i >= 0; i--) if (waters[i].obj === obj) waters.splice(i, 1); for (let i = oceans.length - 1; i >= 0; i--) if (oceans[i].obj === obj) oceans.splice(i, 1); }
      drawn.aspects.delete(kind);
      if (kind === "land") { land = null; world.land = null; showFloor(); }
      world.aspectsMade = world.aspectsMade.filter((x) => x.aspect !== kind);
    };

    // a thing made by its core (its worldlet's pipe, or its own), handed over as .glb, standing at
    // [x, z] on the land (or the ground) — or on the thing it names, on that one's top under [x, z] —
    // raised by its lift, turned about the vertical, tilted, sized; spinning and bobbing as it says
    const rad = (d) => ((d ?? 0) * Math.PI) / 180;
    const stand = (obj, at, turn, name) => {
      const y = heightAt(at[0], at[1], name);
      obj.position.set(at[0], y, at[1]);
      obj.rotation.y = rad(turn);
      return y;
    };
    const onTop = (under, x, z) => {
      down.set(new Vector3(x, 10000, z), new Vector3(0, -1, 0));
      const hit = down.intersectObject(under, true)[0];
      return hit ? hit.point.y : new Box3().setFromObject(under).max.y;
    };
    // (a thing still being made — state "creating" — is drawn half there: seen through; made, it is whole)
    const sketch = (obj, creating) => obj.traverse((o) => {
      if (!o.isMesh) return;
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
        if (!m) continue;
        if (m.userData.whole === undefined) m.userData.whole = { transparent: !!m.transparent, opacity: m.opacity ?? 1, depthWrite: m.depthWrite !== false };
        m.transparent = creating || m.userData.whole.transparent;
        // (what gives light is seen through less: at 0.42 a sun's sketch is a dull disc with no glow)
        const lit = m.emissive ? Math.max(m.emissive.r, m.emissive.g, m.emissive.b) * (m.emissiveIntensity ?? 1) >= 0.5 : false;
        m.opacity = creating ? (lit ? 0.85 : 0.42) * m.userData.whole.opacity : m.userData.whole.opacity;
        m.depthWrite = creating ? false : m.userData.whole.depthWrite;
        m.needsUpdate = true;
      }
    });
    const moving = new Map();
    // (a thing's footprint: where it reaches its own bottom — of a grid of columns over its box, those whose lowest
    // surface is at its foot: a house's walls, a tree's trunk, not its crown; its middle where none is found)
    const through = new Raycaster(new Vector3(), new Vector3(0, -1, 0));
    // (the columns and which are its foot the core's; each column's lowest surface the scene's)
    const feet = (obj, box) => {
      const min = Float64Array.of(box.min.x, box.min.y, box.min.z), max = Float64Array.of(box.max.x, box.max.y, box.max.z);
      const cols = MATUMI.placeColumns(min, max), lowest = new Float64Array((cols.length - 1) / 2);
      for (let k = 0; k < lowest.length; k++) {
        through.set(new Vector3(cols[1 + 2 * k], box.max.y + 1, cols[2 + 2 * k]), new Vector3(0, -1, 0));
        const hits = through.intersectObject(obj, true);
        lowest[k] = hits.length ? hits[hits.length - 1].point.y : NaN;
      }
      const at = MATUMI.placeFootprint(cols, lowest, min, max), out = [];
      for (let k = 0; k < at.length; k += 2) out.push([at[k], at[k + 1]]);
      return out;
    };
    // (the land's heights under that footprint, where the land is)
    const footing = (obj, box) => feet(obj, box).map(([px, pz]) => { try { return heightAt(px, pz, "a footprint"); } catch { return null; } }).filter((g) => g !== null);
    const standThing = (obj, t) => {
      sketch(obj, t.state === "creating");
      { const said = world.things.find((x) => x.name === t.name); if (said) said.state = t.state ?? "created"; }
      obj.scale.setScalar(t.scale ?? 1);
      obj.rotation.order = "YXZ";
      obj.rotation.set(rad(t.tilt?.[0]), rad(t.turn), rad(t.tilt?.[1]));
      const under = t.on ? drawn.things.get(t.on) : null;
      // (on the land: its base set at the lowest of the land under its footprint — its corners and its middle — so
      // no side of it floats on a slope, the uphill side set into it; on another thing: that one's top)
      let y;
      if (under) y = onTop(under, t.at[0], t.at[1]) + (t.lift ?? 0);
      else {
        obj.position.set(t.at[0], 0, t.at[1]);
        obj.updateMatrixWorld(true);
        const box = new Box3().setFromObject(obj), grounds = footing(obj, box);
        if (!grounds.length) heightAt(t.at[0], t.at[1], t.name);
        y = MATUMI.placeStand(Float64Array.from(grounds), box.min.y, t.lift ?? 0);
      }
      obj.position.set(t.at[0], y, t.at[1]);
      // (how far its base is above the land at its footprint, measured where it now stands: 0 on the land)
      if (!under) {
        obj.updateMatrixWorld(true);
        const box = new Box3().setFromObject(obj), grounds = footing(obj, box);
        const said = world.things.find((x) => x.name === t.name);
        // (and how far it would float, stood at the land's height under its middle alone: both the core's)
        let middle = NaN; try { middle = heightAt(t.at[0], t.at[1], t.name); } catch { /* (off the land) */ }
        const [gap, centred] = MATUMI.placeGaps(Float64Array.from(grounds), box.min.y, t.lift ?? 0, middle);
        if (said) { said.gap = MATUMI.placeThousandth(gap); said.centred = MATUMI.placeThousandth(centred); }
        obj.userData.gap = gap;
        obj.userData.centred = centred;
      }
      if (t.spin || t.bob) moving.set(t.name, { obj, y, turn: rad(t.turn), spin: rad(t.spin), bob: t.bob ?? 0 });
      else moving.delete(t.name);
      return y;
    };
    // (what stands on another placed after it: each thing's supports first)
    const winds = new Map();
    // (the things with a SmartImposter: each its mesh, its box, and how far the view stands when the box takes its place)
    const smarts = new Map();
    const smartDrop = (name) => { const sm = smarts.get(name); if (!sm) return; scene.remove(sm.stand); impostorsLit.delete(sm.lit); smarts.delete(name); };
    const placeThing = async (t) => {
      await coreOf(t.core);
      const got = await timed(`made ${t.worldlet || t.name} thing`, () => makes(t), `thing "${t.name}"${t.worldlet ? "" : ` (its own, ${t.core})`}`);
      const glb = got.bytes;
      sizes.set(t.name, got.size);
      // (a thing with wind: its sway played, on and on — the kit's way: a mixer on its skin; such a thing is no still
      // thing, so it is not joined into a tile)
      winds.delete(t.name);
      let obj;
      if (got.moves) {
        const gltf = await timed(`placed ${t.worldlet || t.name} thing`, () => loader.parseAsync(glb.buffer.slice(glb.byteOffset, glb.byteOffset + glb.byteLength), ""), `thing "${t.name}"`);
        obj = plasmaOf(glassOf(gltf.scene));
        if (gltf.animations?.length) { const mixer = new AnimationMixer(obj); mixer.clipAction(gltf.animations[0]).play(); winds.set(t.name, mixer); }
      } else obj = await timed(`placed ${t.worldlet || t.name} thing`, () => scenery(glb), `thing "${t.name}"`);
      const y = standThing(obj, t);
      shade(obj, true);
      glowOf(t.name, obj);
      // (a thing with a SmartImposter: its one box, standing where it stands, shown in its place once the view is
      // far from it — the kit's ray-marcher, rootcause-threers' smart.wgsl; where the renderer has the map slots)
      smartDrop(t.name);
      if (got.smart && typeof ShaderMaterial.prototype.setMap === "function") try {
        const [albedo, normal, depth] = await Promise.all([textureOf(got.smart.albedo, false), textureOf(got.smart.normal, false), textureOf(got.smart.depth, false)]);
        if (albedo && normal && depth) {
          const [sx, sy, sz, cx, cy, cz] = MATUMI.kitSmartBox(got.smart.manifest), yaw = obj.rotation.y, scale = obj.scale.x;
          const given = () => MATUMI.kitSmart(got.smart.manifest, skyNow, dayNow, obj.position.x, obj.position.y, obj.position.z, yaw, scale, albedo.image.width, albedo.image.height);
          const material = new ShaderMaterial({ fragment: MATUMI.kitSmartFragment(), uniforms: given(), maps: [albedo, normal, depth], side: BackSide });
          const box = new Mesh(new BoxGeometry(sx, sy, sz), material); box.position.set(cx, cy, cz); box.frustumCulled = false; box.castShadow = false; box.receiveShadow = false;
          const stand = new Group(); stand.position.copy(obj.position); stand.rotation.y = yaw; stand.scale.setScalar(scale); stand.add(box); stand.visible = false; scene.add(stand);
          const lit = { material, given }; impostorsLit.add(lit);
          smarts.set(t.name, { obj, stand, lit, from: Math.max(45, Math.max(sx, sy, sz) * scale * 4) });
        }
      } catch (e) { world.smartError = String(e?.message ?? e); }
      // (its triangles kept by the core, by its name, where it is plain: what its tile is joined from, its glow made of)
      obj.userData.plain = winds.has(t.name) || smarts.has(t.name) ? null : partsKeep(t.name, glb);
      drawn.things.set(t.name, obj);
      enbatch(t, obj);
      world.things = world.things.filter((x) => x.name !== t.name);
      world.things.push({ name: t.name, worldlet: t.worldlet, bytes: glb.length, y: Math.round(y * 100) / 100, state: t.state ?? "created", gap: MATUMI.placeThousandth(obj.userData.gap ?? 0), centred: MATUMI.placeThousandth(obj.userData.centred ?? 0), on: t.on ?? null });
      chip(t.core, "on");
    };
    // many things drawn as few: once a world holds BATCH_FROM things or more, each still thing of plain stuff (no
    // picture on it, nothing seen through, no motion, made) is drawn within its tile's meshes — its triangles moved
    // to where it stands, joined with its tile's others of the same stuff: a few hundred draws where there were
    // thousands. The thing itself is kept, out of the scene, for what is asked of it (where it stands, what is under
    // the view's middle, the grid's measure); a tile is joined again when one of its things comes, goes or moves
    const BATCH_FROM = 200, TILE = 400;
    const batch = { on: false, of: new Map(), tiles: new Map(), dirty: new Set(), meshes: new Map() };
    // (a thing's triangles read from its own .glb: each part's positions, normals, indices and its stuff's colour,
    // roughness and metal — or null where it is not plain: a picture on it, something seen through, a part placed by
    // a transform of its own, a skin, a motion; drawn apart then, as it is)
    const tileOf = (t) => MATUMI.placeTile(t.at[0], t.at[1]);
    const unbatch = (name) => { const k = batch.of.get(name); if (k === undefined) return; batch.of.delete(name); batch.tiles.get(k)?.delete(name); batch.dirty.add(k); };
    // (a thing put in its tile, or kept apart in the scene where it is not of plain, still stuff: said which)
    const enbatch = (t, obj) => {
      unbatch(t.name);
      if (!MATUMI.placeTiled(batch.on, !!t.at, !!(t.spin || t.bob), (t.state ?? "created") === "created", !!obj.userData.plain)) { if (!obj.parent) scene.add(obj); return false; }
      const k = tileOf(t);
      batch.of.set(t.name, k);
      if (!batch.tiles.has(k)) batch.tiles.set(k, new Set());
      batch.tiles.get(k).add(t.name);
      batch.dirty.add(k);
      // (seen on its own till its tile is joined again: a world being drawn seen as it grows)
      if (!obj.parent) scene.add(obj);
      return true;
    };
    const batchedMeshes = () => [...batch.meshes.values()].flat();
    // (a thing or an aspect of the world hidden by the visitor, in the workspace's list: there, not drawn. Held each
    // frame — a thing drawn again by a change is still hidden — and out of its tile while it is.)
    const hiddenHeld = () => {
      for (const name of scenes.hidden) {
        const obj = drawn.things.get(name) ?? drawn.aspects.get(name);
        if (obj && obj.visible) { unbatch(name); obj.visible = false; for (const l of glows.get(name) ?? []) l.visible = false; }
      }
    };
    const hideThing = (name, on) => {
      if (on) scenes.hidden.add(name);
      else if (scenes.hidden.delete(name)) {
        const obj = drawn.things.get(name) ?? drawn.aspects.get(name), t = world.made?.things?.find((x) => x.name === name);
        if (obj) { obj.visible = true; if (t && drawn.things.has(name)) enbatch(t, obj); }
        for (const l of glows.get(name) ?? []) l.visible = true;
      }
      scenes.kept();
    };
    window.matumiWorkspace = { hide: (name, on = true) => hideThing(String(name), !!on), hidden: () => [...scenes.hidden] };
    // (each tile changed joined again: its things' triangles, where they stand, by their stuff)
    const flushBatches = () => {
      for (const k of batch.dirty) {
        for (const m of batch.meshes.get(k) ?? []) { scene.remove(m); m.geometry?.dispose?.(); m.material?.dispose?.(); }
        batch.meshes.delete(k);
        const names0 = batch.tiles.get(k);
        if (!names0?.size) { batch.tiles.delete(k); continue; }
        // (its things where they stand: each one's matrix, joined by the core — one set of triangles a stuff)
        const names = [], matrices = [];
        for (const name of names0) {
          const obj = drawn.things.get(name);
          if (!obj?.userData.plain) continue;
          if (obj.parent) scene.remove(obj);
          obj.updateMatrixWorld(true);
          names.push(name);
          matrices.push(...obj.matrixWorld.elements);
        }
        const meshes = [];
        for (const m of partsJoin(names, Float64Array.from(matrices))) {
          if (!m.idx.length) continue;
          const geo = new BufferGeometry();
          geo.setAttribute("position", new Float32BufferAttribute(m.pos, 3));
          geo.setAttribute("normal", new Float32BufferAttribute(m.nrm, 3));
          geo.setIndex(m.idx);
          const mesh = new Mesh(geo, new MeshStandardMaterial({ color: new Color().setRGB(m.color[0], m.color[1], m.color[2]), roughness: m.rough, metalness: m.metal }));
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          mesh.userData.tile = k;
          scene.add(mesh);
          meshes.push(mesh);
        }
        batch.meshes.set(k, meshes);
      }
      batch.dirty.clear();
      world.batched = { on: batch.on, things: batch.of.size, tiles: batch.meshes.size, meshes: batchedMeshes().length };
    };
    // (batching begun: every thing drawn so far put in its tile)
    const batchAll = (things) => {
      if (batch.on) return;
      batch.on = true;
      for (const t of things) { const obj = drawn.things.get(t.name); if (obj) enbatch(t, obj); }
    };
    // What gives light. A thing's part whose material gives light (emissive, by its strength) is a light of the
    // world: a light at the part's middle, of its colour, reaching as far as it is strong and large — and, while any
    // such thing stands, the view drawn with a bloom, so what is brighter than white spreads its light into the
    // picture as a lens and an eye see it. None stands: the view is drawn as it was, with no pass more.
    const glows = new Map();
    let bloom = null;
    const glowDrop = (name) => { for (const l of glows.get(name) ?? []) scene.remove(l); glows.delete(name); world.glows = [...glows.keys()]; };
    const glowOf = (name, obj) => {
      glowDrop(name);
      const lights = [];
      obj.updateMatrixWorld(true);
      obj.traverse((o) => {
        const m = Array.isArray(o.material) ? o.material[0] : o.material;
        if (!o.isMesh || !m?.emissive) return;
        const power = Math.max(m.emissive.r, m.emissive.g, m.emissive.b) * (m.emissiveIntensity ?? 1);
        if (power < 0.5) return;
        const b = new Box3().setFromObject(o), size = b.getSize(new Vector3()), r = Math.max(size.x, size.y, size.z) / 2;
        const light = new PointLight(m.emissive.clone(), power * r * r * Number(params.get("glow") || 3), r * 40, 2);
        b.getCenter(light.position); light.castShadow = false; scene.add(light); lights.push(light);
      });
      if (lights.length) glows.set(name, lights);
      world.glows = [...glows.keys()];
    };
    const drawWorld = () => {
      if (!glows.size || params.get("bloom") === "off") return renderer.render(scene, camera);
      const w = canvas.width, h = canvas.height;
      if (!bloom || bloom.w !== w || bloom.h !== h) {
        const composer = new EffectComposer(renderer);
        composer.addPass(new RenderPass(scene, camera));
        const [strength, radius, threshold] = (params.get("bloom") || "0.45,0.4,1.4").split(",").map(Number);
        composer.addPass(new UnrealBloomPass(new Vector2(w, h), strength, radius, threshold));
        composer.addPass(new OutputPass());
        bloom = { composer, w, h };
      }
      bloom.composer.render();
    };
    const takeThing = (name) => {
      glowDrop(name);
      unbatch(name);
      partsDrop(name);
      const obj = drawn.things.get(name);
      if (obj) scene.remove(obj);
      drawn.things.delete(name);
      moving.delete(name);
      sizes.delete(name);
      world.things = world.things.filter((x) => x.name !== name);
    };

    // the sky's light: when a worldlike makes it, its description (sky_json) — the sun's direction,
    // colour and strength, the sky's colours; a sky said plainly: its sun's elevation and its colour
    const hemi = new HemisphereLight(new Color(0xdfefff), new Color(0x3a4a2a), 0.9);
    const sunLight = new DirectionalLight(new Color(0xffffff), 2.2);
    // (the sun casts shadows: its map fitted to the view, out to a reach that keeps them sharp near it)
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.fitView = 90;
    ground.receiveShadow = true;
    scene.add(hemi, sunLight);
    window.matumiShadows = (on) => { sunLight.castShadow = !!on; world.shadows = !!on; return world.shadows; };
    world.shadows = true;
    let reach = 40;
    // (the sky drawn behind the world — but while the grid's dome is shown: then the plain dark of an empty world
    // behind it, the dome's lines clear against it; the sky's light on the world either way)
    let skyIsNow = new Color(SKY.color), skySaid = false;
    const paintSky = () => {
      // (a sky the world says — made by the core, or plainly its colour — is drawn behind the grid's dome too: only a
      // world that says none has the plain dark there. A plain sky changed while the dome was shown changed nothing
      // the visitor saw.)
      scene.background = shows.dome && !skySaid ? new Color(SKY.color) : skyIsNow;
      world.skyHidden = !!shows.dome && !skySaid;
      layGrid();
    };
    // a sky the terrain-and-nature core made: its kit's physical sky (rootcause-threers: the kit's rootcause_sky.mjs in
    // the core, its threejs_sky.glsl in WGSL) — a dome about the eye, drawn behind the world, its clouds carried by
    // its wind; and, as the kit's rig sets them, the sun's light, the sky's light, the mist, the film's tone (ACES,
    // 1.05). A world with no such sky: the dome taken away, the tone the page's own.
    const srgb = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    let skyRig = null, worldTone = [0, 1], plainRoom = null;
    const physicalSky = (description) => {
      if (!description) {
        if (skyRig) { scene.remove(skyRig.mesh); skyRig = null; scene.fog = null; scene.environment = null; worldTone = [0, 1]; renderer.toneMapping = 0; renderer.toneMappingExposure = 1; world.sky = null; }
        // (a world with no sky has nothing around it for a metal to mirror, and a metal is drawn black: a plain
        // room stands in as what is around, dim, till a sky is made — ?env= says how strong)
        if (!scene.environment) { try { plainRoom ??= new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture; scene.environment = plainRoom; scene.environmentIntensity = Number(new URLSearchParams(location.search).get("env") ?? 0.25); } catch { /* (no room: as before) */ } }
        return null;
      }
      const rig = JSON.parse(MATUMI.kitSky(JSON.stringify(description)));
      // (the sky's own exposure is a camera's, metered to its light: 4 at noon, 10 with the sun at 5 degrees, 248 with
      // it 8 degrees under — so a dusk and a night were drawn as bright as a day. The page's eye does not meter: the
      // exposure is held to a day's (6 at most), and by as much as it was held, the sun's lamp, the sky's light and
      // the surroundings are dimmed: a low sun is a dim world, a sun gone under is night.)
      const metered = rig.block[5], DAY = 6;
      rig.daylight = Math.min(1, DAY / Math.max(metered, 1e-3));
      // (what lights the world is never less than a sixth of a day's: a night one can walk in, not a black page)
      rig.lit = Math.max(rig.daylight, 0.16);
      rig.block[5] = Math.min(metered, DAY);
      if (!skyRig) {
        const material = new ShaderMaterial({ fragment: MATUMI.kitSkyFragment(), uniforms: rig.block, side: BackSide, depthWrite: false });
        const mesh = new Mesh(new SphereGeometry(rig.radius, 32, 20), material);
        mesh.name = "RootcausePhysicalSky"; mesh.frustumCulled = false; mesh.renderOrder = -1000; mesh.castShadow = false; mesh.receiveShadow = false;
        scene.add(mesh);
        skyRig = { mesh, material, time: 0 };
      } else skyRig.material.setUniforms(rig.block);
      skyRig.at = rig.time_at; skyRig.time = rig.block[rig.time_at]; skyRig.radius = rig.radius;
      // (the sky as the world's surroundings too — what its water and its wet stone mirror: the same dome, alone in a
      // scene of its own, taken into a cube about the middle and made the world's environment. Beyond the kit, whose
      // rig lights the world but gives it nothing to mirror: without this a biome's ocean is black.)
      try {
        // (taken without the sun's own disk and glare — floats 3 and 4 of the sky's block, its angular radius and its
        // visibility: the sun's light is the sun's lamp's; its disk in what is mirrored, a few texels forty-five times
        // as bright as the sky, was thin white lines along every crease of a wet or smooth ground)
        const sunless = Float32Array.from(rig.block); sunless[3] = 1e-6; sunless[4] = 0;
        const around = new Scene(), dome = new Mesh(new SphereGeometry(50, 32, 20), new ShaderMaterial({ fragment: MATUMI.kitSkyFragment(), uniforms: sunless, side: BackSide, depthWrite: false }));
        around.add(dome);
        const tone = [renderer.toneMapping, renderer.toneMappingExposure];
        renderer.toneMapping = 0;
        scene.environment = new PMREMGenerator(renderer).fromScene(around, 0, 0.1, 100).texture;
        // (what the surroundings add to every surface, held low: they are for what mirrors — water, wet stone; at
        // their whole strength they lit the ground so much that the sun's shadows could not be seen on it)
        scene.environmentIntensity = Number(new URLSearchParams(location.search).get("env") ?? 0.6) * rig.lit;
        world.daylight = Math.round(rig.daylight * 1000) / 1000;
        [renderer.toneMapping, renderer.toneMappingExposure] = tone;
        world.skyMirrored = true;
      } catch (e) { world.skyMirrored = String(e?.message ?? e); }
      scene.fog = rig.fog ? new FogExp2(new Color().setRGB(...rig.fog.color_srgb.map(srgb)), rig.fog.density) : null;
      worldTone = [4, rig.tone_mapping.exposure]; renderer.toneMapping = 4; renderer.toneMappingExposure = rig.tone_mapping.exposure;
      world.sky = { physical: true, fog: !!rig.fog, sun: rig.sun.intensity, uniforms: Object.keys(rig.uniforms).length, exposure: Math.round(rig.block[5] * 10) / 10, metered: Math.round(metered * 10) / 10, daylight: Math.round(rig.daylight * 1000) / 1000 };
      return rig;
    };
    const light = async (made) => {
      const skyIs = made.aspects?.find((x) => x.aspect === "sky");
      let l;
      if (skyIs) {
        const d = (await timed(`made ${skyIs.worldlike || "its own"} sky`, () => makeAspect(skyIs, made.aspects), `sky "${skyIs.name}"`)).sky;
        const rig = physicalSky(d);
        skyNow = JSON.stringify(d); dayNow = Math.max(rig.daylight, 0.12);
        for (const o of oceans) o.material.setUniforms(o.given());
      for (const m of impostorsLit) m.material.setUniforms(m.given());
        for (const m of impostorsLit) m.material.setUniforms(m.given());
        for (const w of waters) w.material.setUniforms(MATUMI.kitWater(waterTime, w.size[0], w.size[1], skyNow, dayNow));
        // (the lights as the kit's rig says them: the sun where its direction is — as far out as this world's
        // shadows reach, the kit's own 160 m at least — its colour linear, its strength; the sky's light its ambient
        // colour over its ground's)
        const far = Math.max(reach, 160) / 160;
        sunLight.position.set(...rig.sun.position.map((x) => x * far));
        sunLight.color.setRGB(...rig.sun.color_linear);
        // (its strength: the kit's rig dims the sun by how much of its disk the clouds hide from where the sky was
        // made — one number for the whole world, which under a fair sky's cumulus left a forest with no shadow at all.
        // The core's own renderer shades by the clouds' shadows place by place, not so: here the sun, while it is up,
        // has its strength whole)
        sunLight.intensity = (d.sun.elevation_deg ?? 30) < -0.5 ? 0 : Math.max(rig.sun.intensity, (d.sun.sun_strength ?? 1) * 2.6) * rig.lit;
        hemi.color.setRGB(...rig.hemi.color_srgb.map(srgb));
        hemi.groundColor.setRGB(...rig.hemi.ground_linear);
        hemi.intensity = rig.hemi.intensity * rig.lit;
        skyIsNow = new Color().setRGB(...(d.sun.sky_horizon_srgb ?? [0.7, 0.78, 0.88]).map(srgb));
        skySaid = true;
        paintSky();
        world.aspectsMade = world.aspectsMade.filter((x) => x.aspect !== "sky");
        world.aspectsMade.push({ aspect: "sky", name: skyIs.name, worldlike: skyIs.worldlike || "its own", sun: lightOf(d.sun).elevation });
        return;
      }
      // (a sky said plainly: its sun's elevation and its colour)
      physicalSky(null);
      skyNow = ""; dayNow = 1;
      for (const o of oceans) o.material.setUniforms(o.given());
      for (const w of waters) w.material.setUniforms(MATUMI.kitWater(waterTime, w.size[0], w.size[1], "", dayNow));
      l = lightOf(null, made.sky ?? SKY);
      world.aspectsMade = world.aspectsMade.filter((x) => x.aspect !== "sky");
      // (its colours as the core says them: [r, g, b] linear, or as the page names one)
      for (const k of ["sun", "zenith", "ground", "background"]) l[k] = Array.isArray(l[k]) ? new Color().setRGB(...l[k]) : new Color(l[k]);
      skyIsNow = l.background;
      skySaid = !!made.sky;
      paintSky();
      hemi.color.copy(l.zenith);
      hemi.groundColor.copy(l.ground);
      hemi.intensity = l.ambient;
      sunLight.color.copy(l.sun);
      sunLight.intensity = l.strength;
      sunLight.position.set(l.from[0] * reach, l.from[1] * reach, l.from[2] * reach);
    };

    // the land first (the view framed to it), what lies on it, the sky's light, then each thing
    const landIs = world.made.aspects?.find((a) => a.aspect === "land");
    let lookAt = [0, 4, 0], farthest = 120;
    if (landIs) {
      await layAspect(landIs, world.made.aspects);
      const box = new Box3().setFromObject(land), across = Math.max(box.max.x - box.min.x, box.max.z - box.min.z);
      world.land.across = Math.round(across);
      camera.position.set(across * 0.45, box.max.y + across * 0.25, across * 0.6);
      lookAt = [0, (box.min.y + box.max.y) / 2, 0];
      camera.lookAt(...lookAt);
      farthest = across * 2.5;
      camera.far = across * 10;
      camera.updateProjectionMatrix();
    }
    reach = Math.max(40, farthest);
    // the view in the visitor's hands, as in a first-person game: the pointer turns the view where it stands (a drag:
    // right, the view turns right; up, it looks up), the keys walk it (below), the wheel goes toward what is looked
    // at, a right-drag slides it sideways and up; under the grid as freely as over it. What it looks at (view.target) is a point
    // ahead of it, `focus` metres away: a view brought somewhere (flyTo) is set by where it stands and that point.
    const view = { target: new Vector3(...lookAt), yaw: 0, pitch: 0, focus: 10 };
    // (its reckonings the core's — its turn and tilt, how far it looks, a turn where it stands or about a point; the
    // camera the page's, moved as they say)
    const here = () => [camera.position.x, camera.position.y, camera.position.z];
    const ahead = () => new Vector3(...viewAhead(view.yaw, view.pitch));
    // (the view set by where the camera is and its target: its turn, its tilt, how far it looks)
    view.update = () => {
      [view.yaw, view.pitch, view.focus] = viewAngles(here(), view.target.toArray());
      camera.lookAt(view.target.x, view.target.y, view.target.z);
    };
    // (the view turned where it stands: its target carried round it)
    const turnView = (dyaw, dpitch) => {
      const [y, p, tx, ty, tz] = viewTurn(here(), view.yaw, view.pitch, view.focus, dyaw, dpitch);
      view.yaw = y; view.pitch = p;
      view.target.set(tx, ty, tz);
      camera.lookAt(view.target.x, view.target.y, view.target.z);
    };
    // (or, about the middle — the view centred on what it looks at — the view carried round that point at its distance,
    // still looking at it: a drag right brings the view round to the left of it, as a thing turned in the hand)
    // It turns about a point of its own (pivot), not the point the view looks at (its target, how far it looks — what
    // a walk's pace is reckoned by): the view swung round the pivot at its distance, its target carried with it.
    let pivot = null, pivotHeld = false;
    const aboutView = (dyaw, dpitch) => {
      if (!pivot) pivotAtMiddle();
      const [y, p, cx, cy, cz, tx, ty, tz] = viewAbout(pivot.toArray(), here(), view.yaw, view.pitch, view.focus, dyaw, dpitch);
      view.yaw = y; view.pitch = p;
      camera.position.set(cx, cy, cz);
      view.target.set(tx, ty, tz);
      camera.lookAt(view.target.x, view.target.y, view.target.z);
    };
    // (what is at the view's middle — the nearest of the world's things, its aspects, its land, else the grid's plane
    // where the view looks toward it — made what it turns about, the view still looking where it did; nothing there
    // (the sky), the point it turns about kept)
    const middle = new Raycaster(new Vector3(), new Vector3(0, 0, -1));
    const pivotAtMiddle = () => {
      const dir = view.target.clone().sub(camera.position).normalize();
      middle.set(camera.position.clone(), dir);
      let at = null, by = "a thing";
      try { const hit = middle.intersectObjects([...batchedMeshes(), ...[...drawn.things.values()].filter((o) => o.parent), ...drawn.aspects.values()].filter(Boolean), true)[0]; if (hit) at = hit.point.clone(); }
      catch (e) { world.pivotError = String(e?.message ?? e); }
      if (!at && Math.abs(dir.y) > 1e-6) { const t = -camera.position.y / dir.y; if (t > 0) { at = camera.position.clone().add(dir.clone().multiplyScalar(t)); by = "the grid's plane"; } }
      // (nothing there — the sky — the point the view looks at)
      if (!at || at.distanceTo(camera.position) < 1e-4) { at = view.target.clone(); by = "the view's target"; }
      pivot = at;
      world.pivot = { by, at: pivot.toArray().map((v) => Math.round(v * 1000) / 1000), away: Math.round(pivot.distanceTo(camera.position) * 1000) / 1000 };
    };
    // (which the pointer and the arrows do: first person (×), turned where it stands, or about the middle (○); kept
    // in this browser)
    let about = localStorage.getItem("matumi.view") === "about";
    const turnBy = (dyaw, dpitch) => (about && !world.guy?.on ? aboutView(dyaw, dpitch) : turnView(dyaw, dpitch));
    // (the view moved, its target with it — anywhere: under the grid as over it, a world's ground no floor to it)
    const moveView = (dx, dy, dz) => {
      camera.position.set(camera.position.x + dx, camera.position.y + dy, camera.position.z + dz);
      view.target.set(view.target.x + dx, view.target.y + dy, view.target.z + dz);
      camera.lookAt(view.target.x, view.target.y, view.target.z);
      // (and what it turns about, about the middle, carried with it: still at the view's middle — the globe's middle,
      // held, let go: the view is elsewhere)
      if (pivot) pivot.set(pivot.x + dx, pivot.y + dy, pivot.z + dz);
      pivotHeld = false;
    };
    const floorAt = (x, z) => { try { return heightAt(x, z, "the view"); } catch { return null; } };
    // (how near or far the view may look: from a millimetre to a hundred kilometres — a pebble to a mountain range;
    // beyond, a GPU's numbers no longer hold the world still)
    const reachable = (d) => viewReach(d);
    // (what the view can see, near and far, fitted to how far it looks: the grid with it)
    const firstFar = camera.far;
    const fitDepth = () => {
      // (near and far both following how far the view looks — a hundredth of it — and far enough for the grid and its
      // dome from wherever the view is, never short of the world's own reach: depth fine at any size; the avatar, with
      // a camera of its own, needs nothing near of this one)
      const [near0, far] = viewDepth(view.focus, camera.position.length(), gridRadius, firstFar);
      // (on foot the view comes within a step of what it bumps into: nothing nearer than 20 cm is cut away (it stops 35 cm short of what it bumps; a nearer cut than that
      // costs the depth its fineness: surfaces a hand apart, far off, then show through each other), however far
      // the view looks — a trunk an arm's length off was cut open where the view looked far, and seen through)
      const near = world.guy?.on ? Math.min(near0, 0.2) : near0;
      if (Math.abs(camera.near - near) > near * 0.25 || Math.abs(camera.far - far) > far * 0.25) { camera.near = near; camera.far = far; camera.updateProjectionMatrix(); }
      shadeGrid();
      // (inside the sphere, the half on the view's side of the plane; outside it, both — a globe on the square)
      if (gridDome) { const above = camera.position.y >= 0, whole = !shows.grid || camera.position.length() > gridRadius; gridDome.userData.up.visible = whole || above; gridDome.userData.down.visible = whole || !above; }
    };
    view.update();
    // (how far the view turns for the pointer's each pixel: a view's height of pointer, about six views' turn)
    const perPixel = () => (((camera.fov * Math.PI) / 180) / Math.max(1, canvas.clientHeight)) * 5.12;
    let drag = null;
    canvas.style.touchAction = "none";
    canvas.addEventListener("contextmenu", (e) => e.preventDefault());
    canvas.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.button !== 2) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, slide: e.button === 2 || e.shiftKey };
      if (about && !drag.slide) { flight = null; if (!pivotHeld) pivotAtMiddle(); }
      // (held to the canvas while it is down; a pointer the browser no longer holds down — let go already, or taken
      // by the lock meanwhile — is not held: nothing is lost, the drag ends at its pointerup)
      try { canvas.setPointerCapture?.(e.pointerId); } catch { /* (not held) */ }
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.x = e.clientX; drag.y = e.clientY;
      if (!dx && !dy) return;
      if (drag.slide) {
        // (a right-drag: slid to its side and up, as far as what it looks at would move under the pointer)
        const per = (2 * Math.tan((camera.fov * Math.PI) / 360) * view.focus) / Math.max(1, canvas.clientHeight);
        moveView(Math.cos(view.yaw) * -dx * per, dy * per, -Math.sin(view.yaw) * -dx * per);
      } else turnBy(-dx * perPixel(), -dy * perPixel());
    });
    const letGo = (e) => { if (drag && e.pointerId === drag.id) drag = null; };
    canvas.addEventListener("pointerup", letGo);
    canvas.addEventListener("pointercancel", letGo);
    // (the wheel: toward what is looked at, or away from it — a part of the way each notch, never through it, and of
    // no size assumed: as near or as far as the visitor goes)
    // (the view brought to look from `focus` away from what it looks at: as near or as far as may be reached)
    const zoomTo = (focus) => {
      const step = view.focus - reachable(focus);
      if (!step) return;
      const to = view.target.clone();
      camera.position.add(ahead().multiplyScalar(step));
      view.target.copy(to);
      view.update();
      if (!pivotHeld) pivot = null;
    };
    canvas.addEventListener("wheel", (e) => {
      e.preventDefault();
      flight = null;
      const notches = Math.min(3, Math.max(1, Math.abs(e.deltaY) / 100)), f = Math.pow(0.88, notches);
      zoomTo(e.deltaY < 0 ? view.focus * f : view.focus / f);
    }, { passive: false });
    // (two fingers on a touch screen: drawn apart, the view toward what it looks at, as far as they part; brought
    // together, away from it — the turn of one finger let be while two are down. Read of touch events, as phones give
    // two fingers alike; the browser's own zoom of the page kept from them)
    let pinched = 0;
    const apart = (ts) => Math.hypot(ts[0].clientX - ts[1].clientX, ts[0].clientY - ts[1].clientY);
    canvas.addEventListener("touchstart", (e) => {
      if (e.touches.length === 2) { e.preventDefault(); drag = null; flight = null; pinched = apart(e.touches); }
    }, { passive: false });
    canvas.addEventListener("touchmove", (e) => {
      if (e.touches.length !== 2) return;
      e.preventDefault();
      const now = apart(e.touches);
      if (!pinched) { pinched = now; drag = null; return; }
      if (now > 0 && Math.abs(now - pinched) > 0.5) { zoomTo(view.focus * (pinched / now)); pinched = now; }
    }, { passive: false });
    const lift = (e) => { if (e.touches.length < 2) pinched = 0; };
    canvas.addEventListener("touchend", lift);
    canvas.addEventListener("touchcancel", lift);
    // (Safari's own pinch of the page, which it gives whatever the page asks: not here)
    for (const g of ["gesturestart", "gesturechange"]) document.addEventListener(g, (e) => e.preventDefault(), { passive: false });
    world.orbit = true;
    // the view brought somewhere, eased (two thirds of a second): the camera and what it turns about
    // moved together; a visitor's own drag takes the view back at once
    let flight = null;
    const flyTo = (to, target, secs = 0.65) => { flight = { from: camera.position.clone(), fromTarget: view.target.clone(), to, target, at: performance.now(), secs }; };
    // (the view set from outside the page: a check's, an agent's — where it stands, what it looks at, in metres)
    window.matumiView = { project: (x, y, z) => { const v = new Vector3(x, y, z).project(camera), r = canvas.getBoundingClientRect(); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height }; }, set: (stands, looks, secs = 0.4) => { flyTo(new Vector3(...stands), new Vector3(...looks), secs); return true; }, get: () => ({ stands_at: camera.position.toArray(), looks_at: view.target.toArray() }), ground: (x, z) => heightAt(x, z), near: () => camera.near };
    const flying = () => {
      if (!flight) return;
      const f = Math.min(1, (performance.now() - flight.at) / 1000 / flight.secs), k = viewEase(f);
      camera.position.lerpVectors(flight.from, flight.to, k);
      view.target.lerpVectors(flight.fromTarget, flight.target, k);
      view.update();
      if (!pivotHeld) pivot = null;
      if (f >= 1) flight = null;
    };
    canvas.addEventListener("pointerdown", () => { flight = null; });
    // (Enter, while no words are typed: to the words' field)
    addEventListener("keydown", (e) => {
      if (e.key !== "Enter" || e.isComposing || /^(TEXTAREA|INPUT|SELECT|BUTTON)$/.test(e.target?.tagName ?? "") || document.querySelector("dialog[open]")) return;
      e.preventDefault();
      foldChat(false);
      $("said").focus();
    });
    const start = { camera: camera.position.clone(), target: view.target.clone() };
    world.start = { camera: start.camera.toArray(), target: start.target.toArray() };
    // the views a visitor may choose (buttons over the world): the world as it starts, and, with an
    // avatar, its whole body and its face
    const views = $("views");
    // (each an icon at the world's left corner, its word its title: the world's view, nearer, farther; then, after a
    // gap, what the view shows — the grid, the grid's dome, each on or off, and both made twice as large; then the world
    // saved to a file, and
    // one opened)
    const ICONS = {
      world: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.9 5.2 3.9 8.5s-1.3 6.1-3.9 8.5c-2.6-2.4-3.9-5.2-3.9-8.5S9.4 5.9 12 3.5z"/>',
      in: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5M11 8v6M8 11h6"/>',
      out: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5M8 11h6"/>',
      grid: '<path d="M4 4h16v16H4zM4 9.330h16M4 14.670h16M9.330 4v16M14.670 4v16"/>',
      dome: '<path d="M3.5 17a8.5 8.5 0 0 1 17 0z"/><path d="M4.4 13h15.2M6.6 9.2h10.8M12 8.5V17M8.2 9.6c-.8 2.2-1.1 4.6-1.1 7.4M15.8 9.6c.8 2.2 1.1 4.6 1.1 7.4"/>',
      extend: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/><path d="M9 9l-5-5M15 9l5-5M9 15l-5 5M15 15l5 5"/>',
      shrink: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/><path d="M4 4l5 5M20 4l-5 5M4 20l5-5M20 20l-5-5"/>',
      save: '<path d="M12 4v10.500M7.500 10.500l4.500 4.500 4.500-4.500M5 19.500h14"/>',
      open: '<path d="M12 15V4.500M7.500 8.500 12 4l4.500 4.500M5 19.500h14"/>',
      mode: '',
      centre: '<circle cx="12" cy="12" r="6.500"/><path d="M12 2.500v4M12 17.500v4M2.500 12h4M17.500 12h4"/><circle cx="12" cy="12" r=".900"/>',
      new: '<path d="M4.500 5.500h15v10.500h-8.500l-4.500 3.500v-3.500h-2z"/><path d="M12 8v5.500M9.250 10.750h5.500"/>',
      list: '<path d="M9 7h10.500M9 12h10.500M9 17h10.500M4.500 7h.010M4.500 12h.010M4.500 17h.010"/>',
      work: '<path d="M12 4 4 8.500l8 4.500 8-4.500z"/><path d="m4 12.500 8 4.500 8-4.500"/><path d="m4 16.500 8 4.500 8-4.500"/>',
      pin: '<path d="M12 21s6.500-5.600 6.500-10.500a6.500 6.500 0 0 0-13 0C5.500 15.400 12 21 12 21z"/><circle cx="12" cy="10.500" r="2.300"/>',
      guy: '<path d="M7.800 5.300h8.400M9.700 5.300V3h4.600v2.300"/><circle cx="12" cy="7.500" r="2"/><path d="M12 9.800v5.700M8 12.300l4-1.400 4 1.400M12 15.500l-3 5M12 15.500l3 5"/>',
    };
    const choice = (name, label, go) => {
      const b = document.createElement("button");
      b.type = "button";
      b.title = label;
      b.setAttribute("aria-label", label);
      b.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">${ICONS[name]}</svg>`;
      b.dataset.view = name;
      b.addEventListener("click", () => go(b));
      views.append(b);
      return b;
    };
    const gap = () => views.append(Object.assign(document.createElement("i"), { className: "gap" }));
    // (nearer what is looked at, or farther from it: a part of the way, eased — of no size assumed, as near or as far
    // as the visitor goes)
    const zoom = (nearer) => {
      const step = viewZoomStep(view.focus, nearer);
      if (step) flyTo(ahead().multiplyScalar(step).add(camera.position), view.target.clone(), 0.3);
    };
    for (const kind of ASPECT_ORDER.filter((k) => k !== "land" && k !== "sky")) {
      const a = world.made.aspects?.find((x) => x.aspect === kind);
      if (a) await layAspect(a, world.made.aspects);
    }
    await light(world.made);
    // (a world of many things — a city, a tower — is seen as it is placed: the grid sized and the view set by where
    // its things stand, then a frame drawn every few things, and the things so far joined into their tiles every few
    // hundred. Before, nothing was drawn till the last one stood: a black screen for as long as that took.)
    const first0 = inOrder(world.made.things), many0 = first0.length >= 40;
    if (many0) {
      const far = Math.max(...first0.filter((t) => t.at).map((t) => Math.hypot(t.at[0], t.at[1])), 0) + 30;
      gridRadius = MATUMI.placeGridRadius(far, gridScale); layGrid(); showFloor();
      frameThings(first0);
    }
    let placed0 = 0;
    for (const t of first0) {
      await placeThing(t);
      if (!many0) continue;
      placed0++;
      if (placed0 === BATCH_FROM) batchAll(first0.slice(0, placed0));
      if (placed0 > BATCH_FROM && placed0 % 312 === 0) flushBatches();
      if (placed0 % 24 === 0) { try { fitDepth(); renderer.render(scene, camera); } catch { /* (not drawn this once) */ } await new Promise((r) => requestAnimationFrame(() => r())); }
    }
    if (drawn.things.size >= BATCH_FROM) { batchAll(world.made.things); flushBatches(); }
    fitGrid();
    for (const c of ["sculta", "rootcause"]) if (!loaded[c] && !(c === "rootcause" && (rootcauseCores.size || window.matumiDash?.live))) chip(c, "", "idle");

    // the avatar: the page's own (?avatar=<its body>, an avatar made for the page, served by name), not a thing of
    // the world — at the visitor's side: at the view's bottom left, always, turned a little toward the view's middle,
    // whatever the view does. It is drawn in the world's own scene, small and very near the view (a third of a
    // metre before it, as a game draws what its player holds), so that it keeps its place on the page and nothing
    // of the world comes before it. Alive (avatar.js): its gestures cross-faded, its face's layers (a mouth's
    // shape, a mood, speech, blinks and glances), its head toward the view. A toggle at its foot shows and hides
    // it (kept in this browser). What it can do is the page's to drive (window.matumiAvatar): a check, the mouth.
    // (its body: ?avatar=, else .env's, as /settings.json says it)
    const settings = await fetch("/settings.json").then((r) => r.json()).catch(() => ({}));
    filesBase = typeof settings.files === "string" && /^https:\/\//.test(settings.files) ? settings.files : null;
    keptOnly(filesBase);
    const body = params.get("avatar") || settings.avatar;
    let avatar = null, figure = null, placeFigure = () => {};
    // (the avatar drawn over the world, in a scene of its own seen by a camera of its own that never moves: it stays at
    // its place on the page whatever the view does — near or far, anywhere in the world — none of the world's camera
    // in it; lit by a light of its own, the same whatever the world's — its sun, its sky, its hour)
    const figureScene = new Scene(), figureCamera = new PerspectiveCamera(camera.fov, camera.aspect, 0.01, 20);
    // (a studio's: a warm key from above, at the view's middle where it is turned; a cool fill from its other side; a
    // rim from behind that parts it from the world; a soft light about it; and a room's light round it — its skin's
    // sheen, the light in its eyes)
    const studio = [
      [new DirectionalLight(new Color(0xfff1e2), 1.4), [2.2, 2.6, 2.4]],
      [new DirectionalLight(new Color(0xdce8ff), 0.55), [-2.6, 0.8, 1.6]],
      [new DirectionalLight(new Color(0xffffff), 1.0), [0.4, 2.2, -3]],
    ];
    for (const [light, at] of studio) { light.position.set(...at); figureScene.add(light); }
    figureScene.add(new HemisphereLight(new Color(0xf2f4f8), new Color(0x4a4640), 0.25));
    figureScene.environment = new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
    // (its camera the view's, as wide)
    const fitFigure = () => {
      if (figureCamera.fov !== camera.fov || figureCamera.aspect !== camera.aspect) { figureCamera.fov = camera.fov; figureCamera.aspect = camera.aspect; figureCamera.updateProjectionMatrix(); }
    };
    const gltf = await step(`loaded ${body} avatar`, async () => {
      const r = await fetch(`/avatar/${encodeURIComponent(body)}.glb`);
      if (!r.ok) return null;
      const bytes = await r.arrayBuffer();
      world.avatar = { name: "matumi", body, bytes: bytes.byteLength };
      return loader.parseAsync(bytes, "");
    }, `the avatar`);
    if (gltf) {
      // (in a frame of its own, the view's: what is done to it as the page sees it is done to the frame)
      figure = new Group();
      const tall = Math.max(1, new Box3().setFromObject(gltf.scene).max.y);
      figure.add(gltf.scene);
      figureScene.add(figure);
      // (her core's worker: the pack of her gestures taken there as the page goes on; their names and lengths read
      // here, so she knows every gesture at once; its tile and its memory in the status sheet)
      let more = null;
      try {
        const named = await fetch(`/avatar/${encodeURIComponent(body)}.gestures.json`);
        if (named.ok) {
          const names = (await named.json()).gestures.filter((g) => !g.here);
          const worker = workerOf("rocketbox", new URL("../rocketbox/", import.meta.url).href, "rocketbox");
          const waits = new Map(); let n = 0;
          const ready = new Promise((ok, no) => { const heard = ({ data }) => { if (data?.matumi === "ready") { worker.removeEventListener("message", heard); ok(); } }; worker.addEventListener("message", heard); worker.addEventListener("error", (e) => no(new Error(`her core's worker: ${e.message ?? "it did not start"}`)), { once: true }); });
          worker.addEventListener("message", ({ data }) => { const w = data?.id !== undefined && waits.get(data.id); if (!w) return; waits.delete(data.id); if (data.error !== undefined) w.no(new Error(data.error)); else w.ok(data.value); });
          const ask = (m) => ready.then(() => new Promise((ok, no) => { const id = ++n; waits.set(id, { ok, no }); worker.postMessage({ id, ...m }); }));
          chip("rocketbox", "wait");
          const loaded = ask({ load: new URL(`/avatar/${encodeURIComponent(body)}.clips`, location.href).href }).then((v) => { chip("rocketbox", "on"); world.rocketbox = { worker: true, ...v }; return v; });
          loaded.catch((e) => { chip("rocketbox", "bad", String(e.message ?? e)); });
          more = { names, clip: (name) => loaded.then(() => ask({ clip: name })) };
          rocketboxWorker = worker;
        } else chip("rocketbox", "on");
      } catch (e) { chip("rocketbox", "bad", String(e?.message ?? e)); }
      avatar = avatarOf(gltf, figureCamera, more);
      // (a third of a metre before the view; its whole body seen, its height near half the view's, standing just
      // above the view's foot (its shoes whole: what is nearer the view is drawn lower); its middle at the golden section of the view's left half, from the view's middle —
      // room at its side for a gesture's reach; turned 22° toward the view's middle. A view draws what is off its
      // middle wider than it is — the farther, the more — so its frame is made narrower by as much: it looks as it
      // would at the view's middle)
      const NEAR = 0.3, OFF = 0.618, turned = (22 * Math.PI) / 180;
      gltf.scene.rotation.y = turned;
      // (how wide it is, turned, at its own size, and how far its left reaches: what a phone's strip must hold)
      const across = new Box3().setFromObject(gltf.scene), wide = Math.max(1e-3, across.max.x - across.min.x);
      // (where her left reaches as she stands — her idle pose, not her model's rest with its arms out: measured once she
      // has stood a moment, her own skin's bounds, in her frame's terms; till then, her rest's)
      let lo = across.min.x, posed = false;
      const since = performance.now();
      const measurePose = () => {
        if (posed || !avatar?.state?.gesture || performance.now() - since < 1200 || !figure.visible) return;
        figure.updateMatrixWorld(true);
        const b = new Box3();
        for (const o of avatar.skinned ?? []) b.union(new Box3().setFromObject(o, true));
        if (b.isEmpty() || !figure.scale.x) return;
        lo = (b.min.x - figure.position.x) / figure.scale.x;
        posed = true;
      };
      let shown = localStorage.getItem("matumi.avatar") !== "hidden";
      const whoButton = $("who");
      placeFigure = () => {
        figure.visible = shown;
        if (!shown) return;
        const h = 2 * NEAR * Math.tan((figureCamera.fov * Math.PI) / 360), w = h * figureCamera.aspect;
        let x = -OFF * (w / 2), size = (0.464 * h) / tall;
        // (on a phone's narrow view: in the strip the chat leaves at its left — from the view's buttons, a little apart,
        // to a little under the chat — as large as fits it, no larger than elsewhere, its feet at the view's foot)
        const cw = canvas.clientWidth;
        if (cw > 0 && cw <= 720) {
          measurePose();
          const r = canvas.getBoundingClientRect(), px = h / canvas.clientHeight, pad = 12, chat = $("chat");
          // (her left edge 5 px after the view's buttons)
          const from = $("views").getBoundingClientRect().right - r.left + 5;
          // (to a little under the chat's edge: she may touch it, the chat over her — the chat's place whether it is
          // folded or not, its box staying where it is: her size and her place the same either way)
          const at = chat.getBoundingClientRect();
          const to = (at.width > 0 ? at.left + 16 : r.right - 16) - r.left - pad;
          const room = Math.max(0, to - from) * px;
          // (half again as large as the strip holds — reaching under the chat, which is over her — her left edge where
          // the strip begins, clear of the buttons; never larger than elsewhere)
          size = Math.min(size, (1.5 * room) / wide);
          x = -w / 2 + from * px - lo * size;
        }
        // (on a wide view: as far left as her widest gesture allows — her farthest reach to the left 5 px after the
        // view's buttons, or after the view's edge where there are none)
        else if (avatar?.reach && cw > 0) {
          const r = canvas.getBoundingClientRect(), px = h / canvas.clientHeight, from = Math.max(0, $("views").getBoundingClientRect().right - r.left) + 5;
          x = -w / 2 + from * px - avatar.reach[0] * size;
        }
        figure.scale.set(size * Math.cos(Math.atan2(-x, NEAR)), size, size);
        figure.position.set(x, -h / 2 + 0.03 * h, -NEAR);
      };
      world.avatar.at = { from: "the view's middle, toward its left", by: OFF };
      const whoShown = () => { whoButton.classList.toggle("off", !shown); whoButton.title = `avatar: ${shown ? "shown" : "hidden"}`; whoButton.setAttribute("aria-pressed", String(shown)); };
      const show = (on) => { const was = shown; shown = !!on; localStorage.setItem("matumi.avatar", shown ? "shown" : "hidden"); whoShown(); if (shown && !was) avatar.wake(); };
      whoButton.addEventListener("click", () => show(!shown));
      whoButton.hidden = false;
      whoShown();
      // (where its head is, in its own scene and on the page's own pixels)
      const headAt = () => (avatar.head ? avatar.head.getWorldPosition(new Vector3()) : figure.position.clone());
      const screen = () => {
        const p = headAt().project(figureCamera), r = canvas.getBoundingClientRect();
        return [r.left + ((p.x + 1) / 2) * r.width, r.top + ((1 - p.y) / 2) * r.height];
      };
      window.matumiAvatar = { ...avatar, screen, headAt: () => headAt().toArray(), show, shown: () => shown };
      world.avatar.state = avatar.state;
      Object.assign(world.avatar, { gestures: avatar.gestures, shapes: avatar.shapes, meshes: avatar.skinned.length });
      // (at rest: standing still but for its breath — its quietest idle where it has one)
      { const rest = avatar.gestures.find((g) => /^idle_breathe/.test(g)) ?? avatar.gestures.find((g) => /^idle/.test(g)); if (rest) avatar.gesture(rest, 0); }
    }

    // (the world, whole: the view at the edge of the grid's dome — which is sized to the world as it is now — raised 35°,
    // at a slant, the middle of what stands in it at the view's middle; asked again, it follows the world as it has changed)
    const toWorld = () => { fitGrid(); frameThings(world.made?.things ?? []); if (flight) { start.camera.copy(flight.to); start.target.copy(flight.target); world.start = { camera: flight.to.toArray(), target: flight.target.toArray() }; } };
    // (the view starts there, as a new conversation's does — taken at once, not flown to; its button brings it back
    // there, wherever the world's things have come to stand since)
    {
      toWorld();
      if (flight) { camera.position.copy(flight.to); view.target.copy(flight.target); view.update(); flight = null; }
      start.camera.copy(camera.position);
      start.target.copy(view.target);
      world.start = { camera: start.camera.toArray(), target: start.target.toArray() };
    }
    // (the globe pressed ends a walk: the world is seen whole, from the free view)
    choice("world", "world", () => { window.matumiGuy?.leave(); toWorld(); });
    choice("in", "zoom in", () => zoom(true));
    choice("out", "zoom out", () => zoom(false));
    // (the view's way: first person, ×; about the middle, ○)
    const switchMode = () => { about = !about; localStorage.setItem("matumi.view", about ? "about" : "first"); modeShown(); if (about) pivotAtMiddle(); };
    const mode = choice("mode", "", switchMode);
    // (the view turned to the grid's globe's middle, the turning about it held there: then a drag, or the arrows, left
    // or right swing the view round the globe's own axis; held till the view is flown elsewhere)
    choice("centre", "view: the globe's middle", () => {
      // (pressed on foot: the walk ended, the view taken up — the middle seen from above, the whole grid in view —
      // not turned to the middle from the ground)
      // (and so from wherever the view stands low: on the ground after a walk, or anywhere nearer the ground under it
      // than an eighth of the grid's radius — only a view already well above keeps its place and turns to the middle)
      const low = camera.position.y - (floorAt(camera.position.x, camera.position.z) ?? 0) < gridRadius * 0.12;
      const afoot = world.guy?.on || low;
      if (world.guy?.on) window.matumiGuy.leave();
      if (!about) switchMode();
      flyTo(afoot ? new Vector3(...viewFrameGrid(gridRadius, camera.fov, camera.aspect)) : camera.position.clone(), new Vector3(0, 0, 0), afoot ? 0.9 : 0.6);
      pivot = new Vector3(0, 0, 0);
      pivotHeld = true;
      world.pivot = { by: "the globe's middle", at: [0, 0, 0], away: Math.round(camera.position.length() * 1000) / 1000 };
    });
    // The guy: the view on foot. Its button pressed, the pointer over the world is the guy — pressed on a point of the
    // world, the view stands there at a person's height (six feet: 1.83 m), looking level the way it looked; then the keys
    // walk it on the ground (the land's height under each step; no going up or down by Q and E), a walk's pace, Shift a
    // run's; the pointer and the arrows look about from where it stands. No body is drawn: the guy is its icon and its
    // pointer till it is placed. Its button pressed again: the free view, where it stands.
    const guy = { placing: false, on: false, eye: 1.83, walk: 8, run: 19, girth: 0.35, foot: null };
    // The pin: a place the visitor marks — where a thing is to go. Its button (under the guy's) pressed, the pointer
    // over the world is the pin, the ground under it marked as the guy's is; pressed on a point, the pin stands
    // there (a neon stalk and its head, sized by how far the view stands) till its button is pressed again (unpinned) or
    // another conversation is begun or opened. She reads its place by her verb world pin (window.matumiPin: get, set, clear).
    // (the pins: each a place the visitor marked, in the order they were placed)
    const pin = { placing: false, all: [] };
    const cursorOf = (icon) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><g stroke="black" stroke-width="3.6" opacity="0.6">${icon}</g>${icon}</svg>`)}") 16 30, crosshair`;
    const guyCursor = cursorOf(ICONS.guy), pinCursor = cursorOf(ICONS.pin);
    const guyShown = () => {
      // (lit only while its place is being chosen: once the guy stands, the button is as it was)
      guyButton.classList.toggle("on", guy.placing);
      guyButton.setAttribute("aria-pressed", String(guy.placing));
      guyButton.title = guy.placing ? "enter world: press a point of the world to stand there" : guy.on ? "leave world: back to the free view" : "enter world";
      canvas.style.cursor = guy.placing ? guyCursor : pin.placing ? pinCursor : "";
      world.guy = { placing: guy.placing, on: guy.on };
      // (lit only while a pin's place is being chosen: a pin placed, the button is as it was)
      pinButton.classList.toggle("on", pin.placing);
      pinButton.setAttribute("aria-pressed", String(pin.placing));
      pinButton.title = pin.placing ? "pin: press a point of the world to place it" : pin.all.length ? `place another pin (${pin.all.length} placed). A press on a pin takes you there; a long press on it takes it away` : "pin a place";
      world.pin = { placing: pin.placing, at: pin.all.length ? pin.all.at(-1).toArray() : null, all: pin.all.map((p) => p.toArray()) };
    };
    const guyButton = choice("guy", "", () => { pin.placing = false; if (guy.on || guy.placing) { guy.on = false; guy.placing = false; } else guy.placing = true; guyShown(); });
    // (the pin's button: pressed, the pin is being placed; pressed again before a point is, the pin is taken away)
    const pinButton = choice("pin", "", () => { guy.placing = false; pin.placing = !pin.placing; guyShown(); });
    const guyStand = (x, z, toward = null, foot = null, up = 0) => {
      // (looking the way the view looks, or toward a place given; on the land, or — a height given: a floor of a
      // building — on what is underfoot there)
      const y = (foot === null ? floorAt(x, z) ?? 0 : standAt(x, z, foot + 0.3)) + guy.eye, f = toward ? { x: toward[0] - x, z: toward[1] - z } : ahead(), flat = Math.hypot(f.x, f.z) || 1;
      if (about) switchMode();
      flyTo(new Vector3(x, y, z), new Vector3(x + (f.x / flat) * 10, y + up * 10, z + (f.z / flat) * 10), 0.7);
      guy.placing = false; guy.on = true; guy.foot = y - guy.eye; guyShown();
      world.guy.at = [x, y, z];
    };
    // (while it is being placed: where the pointer meets the ground, a line from the nadir to the zenith through
    // that point (a neon tube) and one ring on the ground about it, pulsing — both sized by how far the view stands, so they are
    // seen from a world's edge as from a step away)
    // (a ring that lies on the ground as the ground is: a band about a point, each of its 48 steps at the ground's
    // own height there, a little over it — on a slope or a bump it follows, never into the ground. Its heights are
    // asked when it is laid at a new place or a new size; its width is set as it is drawn.)
    const RING_N = 48;
    const groundRing = (color, opacity) => {
      const geo = new BufferGeometry(), at = new Float32BufferAttribute(new Float32Array((RING_N + 1) * 6), 3), idx = [];
      geo.setAttribute("position", at);
      for (let i = 0; i < RING_N; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
      geo.setIndex(idx);
      const mesh = new Mesh(geo, new MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, toneMapped: false, side: DoubleSide }));
      mesh.frustumCulled = false; mesh.castShadow = false; mesh.receiveShadow = false; mesh.name = "a ring's mark"; mesh.visible = false; scene.add(mesh);
      return { mesh, at };
    };
    const ringHeights = (cx, cz, r) => { const mid = floorAt(cx, cz) ?? 0; return Array.from({ length: RING_N }, (_, i) => { const a = (i / RING_N) * 2 * Math.PI; return floorAt(cx + r * Math.cos(a), cz + r * Math.sin(a)) ?? mid; }); };
    const ringLay = (ring, cx, cz, r, half, ys, lift) => {
      const p = ring.at.array;
      for (let i = 0; i <= RING_N; i++) { const a = (i / RING_N) * 2 * Math.PI, c = Math.cos(a), n = Math.sin(a), y = ys[i % RING_N] + lift; p.set([cx + (r - half) * c, y, cz + (r - half) * n, cx + (r + half) * c, y, cz + (r + half) * n], i * 6); }
      ring.at.needsUpdate = true; ring.mesh.geometry.boundingSphere = null;
    };
    // (the pin's colour, its mark's and its line's while it is placed: a dark neon purple; the guy's line the neon it was)
    const PIN_NEON = 0x8f00ff, GUY_NEON = 0x39ffe6;
    const guyMark = (() => {
      const g = new Group(); g.name = "the guy's mark"; g.visible = false;
      const NEON = GUY_NEON;
      const glow = (geometry, opacity) => { const m = new Mesh(geometry, new MeshBasicMaterial({ color: NEON, transparent: true, opacity, depthWrite: false, toneMapped: false })); m.frustumCulled = false; m.castShadow = false; m.receiveShadow = false; return m; };
      // (the line: a bright core within a faint wider one — a neon tube; the pulse: a ring flat on the ground, the same)
      const pole = [glow(new CylinderGeometry(1, 1, 2, 12, 1, true), 1), glow(new CylinderGeometry(3.2, 3.2, 2, 12, 1, true), 0.22)];
      const ring = [groundRing(NEON, 1), groundRing(NEON, 0.22)];
      g.add(...pole); scene.add(g);
      return { g, pole, ring, at: null };
    })();
    const pinMarks = [];
    const pinMarkOf = (i) => (pinMarks[i] ??= (() => {
      const g = new Group(); g.name = "the pin"; g.visible = false;
      const glow = (geometry) => { const m = new Mesh(geometry, new MeshBasicMaterial({ color: PIN_NEON, toneMapped: false })); m.frustumCulled = false; m.castShadow = false; m.receiveShadow = false; return m; };
      const stalk = glow(new CylinderGeometry(1, 1, 2, 10)), head = glow(new SphereGeometry(1, 20, 14));
      g.add(stalk, head); scene.add(g);
      return { g, stalk, head, h: 1 };
    })());
    const guyPoint = (e) => {
      const r = canvas.getBoundingClientRect();
      pick.setFromCamera({ x: ((e.clientX - r.left) / r.width) * 2 - 1, y: -((e.clientY - r.top) / r.height) * 2 + 1 }, camera);
      // (the land under the pointer; with no land, or past it, the floor: the plane at height 0)
      const hit = land ? pick.intersectObject(land, true)[0] : null;
      if (hit) return hit.point;
      const o = pick.ray.origin, d = pick.ray.direction;
      if (Math.abs(d.y) < 1e-6) return null;
      const t = -o.y / d.y;
      return t > 0 ? new Vector3(o.x + d.x * t, 0, o.z + d.z * t) : null;
    };
    const guyMarked = (now) => {
      // (each pin, where it stands: its stalk a few pixels thick and a twentieth of the view's distance tall, its head
      // on it — never smaller than a pin a step away would be: a metre tall)
      pinMarks.forEach((m, i) => { m.g.visible = i < pin.all.length; });
      // (a pin where a thing stands is on the thing's top, not within it: its foot as high as the tallest thing that
      // covers its place — reckoned again when the pins or the world's things have changed)
      const key = `${pin.all.length}/${world.made?.things?.length ?? 0}/${world.drawnN ?? 0}/${sizes.size}`;
      if (pin.topsKey !== key) {
        pin.topsKey = key;
        for (const at of pin.all) {
          at.top = at.y;
          for (const t of world.made?.things ?? []) { const z = sizes.get(t.name); if (!z) continue; const k = t.scale ?? 1; if (Math.hypot(t.at[0] - at.x, t.at[1] - at.z) <= (Math.max(z[0], z[1]) / 2) * k) at.top = Math.max(at.top, (floorAt(t.at[0], t.at[1]) ?? 0) + (t.lift ?? 0) + z[2] * k); }
        }
      }
      pin.all.forEach((at, i) => {
        const m = pinMarkOf(i), d = Math.max(camera.position.distanceTo(at), 1), t = Math.max(d * 0.0022, 0.025), h = Math.max(d * 0.05, 1), head = Math.max(d * 0.009, 0.13);
        m.h = h; m.g.visible = true; m.g.position.set(at.x, at.top ?? at.y, at.z); m.stalk.scale.set(t, h / 2, t); m.stalk.position.y = h / 2; m.head.scale.setScalar(head); m.head.position.y = h;
      });
      const on = (guy.placing || pin.placing) && !!guyMark.at;
      if (guyMark.g.visible !== on) { guyMark.g.visible = on; for (const r of guyMark.ring) r.mesh.visible = on; }
      if (!on) return;
      { const c = pin.placing ? PIN_NEON : GUY_NEON; if (guyMark.colour !== c) { guyMark.colour = c; for (const m of [...guyMark.pole, ...guyMark.ring.map((r) => r.mesh)]) m.material.color.setHex(c); } }
      const p = guyMark.at, far = Math.max(camera.position.distanceTo(p), 1);
      guyMark.g.position.set(p.x, p.y, p.z);
      // (the line as thick as a few pixels wherever the view stands, from the nadir to the zenith; the ring half as
      // wide as it was, pulsing: a little larger and brighter, then back, once a second and a half)
      const beat = 0.5 + 0.5 * Math.sin((now / 1500) * 2 * Math.PI), tube = far * 0.0008, size = far * 0.017 * (1 + 0.16 * beat);
      for (const p of guyMark.pole) p.scale.set(tube, Math.max(camera.far, 1000), tube);
      // (the ground's heights under the ring asked again only when it has moved or the view's distance has changed by a tenth)
      const k = guyMark.laid;
      if (!k || k.x !== p.x || k.z !== p.z || Math.abs(k.far - far) > k.far * 0.1) guyMark.laid = { x: p.x, z: p.z, far, ys: ringHeights(p.x, p.z, far * 0.017 * 1.08) };
      guyMark.ring.forEach((r, i) => { ringLay(r, p.x, p.z, size, size * (i ? 0.2 : 0.07), guyMark.laid.ys, far * 0.002 + 0.03); r.mesh.material.opacity = (i ? 0.22 : 1) * (0.6 + 0.4 * beat); });
    };
    canvas.addEventListener("pointermove", (e) => { if (guy.placing || pin.placing) guyMark.at = guyPoint(e); });
    canvas.addEventListener("pointerleave", () => { guyMark.at = null; });
    // (placed by a press that is not a drag: the point of the ground under the pointer)
    let guyDown = null, placedAt = -1e9;
    canvas.addEventListener("pointerdown", (e) => { guyDown = (guy.placing || pin.placing) && e.button === 0 ? [e.clientX, e.clientY] : null; });
    canvas.addEventListener("pointerup", (e) => {
      if (!guyDown || !(guy.placing || pin.placing) || Math.hypot(e.clientX - guyDown[0], e.clientY - guyDown[1]) > 6) return;
      const p = guyPoint(e);
      if (!p) return;
      // (the press that placed it is no press on what it placed)
      placedAt = performance.now();
      if (pin.placing) pinSet(p.x, p.z); else guyStand(p.x, p.z);
    });
    // The selection: a thing of the world the visitor chose — the left shift held, a press on it (again, or on no
    // thing: none). A ring on the ground about it. She reads it (world look; rootcause edit takes it). The thing
    // nearest the point pressed, within its own size.
    const sel = { name: null, mark: null };
    const selShown = () => {
      const t = sel.name && world.made?.things?.find((t) => t.name === sel.name);
      if (!t) sel.name = null;
      sel.mark ??= [groundRing(0xffd23a, 1), groundRing(0xffd23a, 0.22)];
      for (const m of sel.mark) m.mesh.visible = !!t;
      if (t) {
        const z = sizes.get(t.name) ?? [2, 2, 2], r = Math.max(z[0], z[1], 1) * 0.5 * (t.scale ?? 1) + 0.4, ys = ringHeights(t.at[0], t.at[1], r);
        sel.mark.forEach((m, i) => ringLay(m, t.at[0], t.at[1], r, r * (i ? 0.03 : 0.011) + 0.01, ys, 0.06));
      }
      world.selected = sel.name;
    };
    const selAt = (p) => {
      let best = null;
      for (const t of world.made?.things ?? []) { const z = sizes.get(t.name) ?? [2, 2, 2], d = Math.hypot(t.at[0] - p.x, t.at[1] - p.z), r = Math.max(z[0], z[1], 1) * 0.5 * (t.scale ?? 1) + 0.5; if (d <= r && (!best || d < best.d)) best = { d, name: t.name }; }
      return best?.name ?? null;
    };
    let selDown = null;
    canvas.addEventListener("pointerdown", (e) => { selDown = e.shiftKey && e.button === 0 && !guy.placing && !pin.placing ? [e.clientX, e.clientY] : null; });
    canvas.addEventListener("pointerup", (e) => {
      if (!selDown || Math.hypot(e.clientX - selDown[0], e.clientY - selDown[1]) > 6) return;
      selDown = null;
      const r = canvas.getBoundingClientRect();
      pick.setFromCamera({ x: ((e.clientX - r.left) / r.width) * 2 - 1, y: -((e.clientY - r.top) / r.height) * 2 + 1 }, camera);
      // (the first point along the press that is at a thing: the grid's lines and the marks are looked through)
      let name = null;
      for (const h of pick.intersectObjects(scene.children, true)) { name = selAt(h.point); if (name) break; }
      sel.name = name && name !== sel.name ? name : null; selShown();
    });
    window.matumiSelected = { get: () => sel.name, set: (name) => { sel.name = name; selShown(); return sel.name; }, clear: () => { sel.name = null; selShown(); } };
    const pinSet = (x, z) => { pin.all.push(new Vector3(x, floorAt(x, z) ?? 0, z)); pin.placing = false; guyShown(); };
    // (what grows within a radius of a place: how many plants, how many of each species, the eight nearest — each its
    // species, how far, and which way by x and z)
    const growsBy = (x, z, radius) => {
      const species = {}, near = [];
      let count = 0;
      for (const obj of drawn.aspects.values()) for (const i of obj.userData.plants?.userData.all ?? []) {
        const p = i.position ?? i.position_m, d = Math.hypot(p[0] - x, p[2] - z);
        if (d > radius) continue;
        count++; species[i.species] = (species[i.species] ?? 0) + 1;
        near.push({ species: i.species, away: d, dx: p[0] - x, dz: p[2] - z, height: i.height_m });
      }
      near.sort((a, b) => a.away - b.away);
      return { count, species, nearest: near.slice(0, 8) };
    };
    window.matumiPin = { get: (radius = 30) => pin.all.map((p) => ({ at: [p.x, p.z], ground: p.y, land: world.land?.name ?? null, plants: growsBy(p.x, p.z, radius) })), set: (x, z) => { pinSet(x, z); return window.matumiPin.get(); }, remove: (i) => { pin.all.splice(i, 1); guyShown(); }, topOf: (i) => pin.all[i]?.top ?? null, clear: () => { pin.all.length = 0; pin.placing = false; guyShown(); } };
    window.matumiCamera = () => camera.position.toArray();
    window.matumiUnder = (x, z, foot) => ({ stands: standAt(x, z, foot), near: [...thingsNear(x, z, 1, foot)].map((o) => { const n = [...drawn.things.entries()].find(([, v]) => v === o)?.[0]; return `${n} y=${o.position.y.toFixed(2)} span=${o.userData.span?.lo.toFixed(2)}..${o.userData.span?.hi.toFixed(2)} parent=${!!o.parent}`; }) });
    window.matumiGuy = { stand: (x, z, foot = null, toward = null) => { guyStand(x, z, toward, foot); return true; }, foot: () => guy.foot ?? camera.position.y - guy.eye, leave: () => { guy.on = false; guy.placing = false; guyShown(); }, state: () => ({ ...guy }), trunkBy: (x, z) => { let best = null; for (const obj of drawn.aspects.values()) for (const l of obj.userData.plants?.userData.trunks?.values() ?? []) for (const t of l) { const d = Math.hypot(x - t[0], z - t[1]); if (!best || d < best[3]) best = [...t, d]; } return best; }, nearestTrunk: () => { let best = null; for (const obj of drawn.aspects.values()) for (const l of obj.userData.plants?.userData.trunks?.values() ?? []) for (const t of l) { const d = Math.hypot(camera.position.x - t[0], camera.position.z - t[1]) - t[2]; if (best === null || d < best) best = d; } return best; }, mark: () => ({ shown: guyMark.g.visible, at: guyMark.at?.toArray().map((x) => Math.round(x * 10) / 10) ?? null, ring: Math.round(guyMark.ring[0].scale.x * 100) / 100 }) };
    guyShown();
    // (Right Shift switches it too, but while typing)
    // (the space bar: her avatar shown and hidden — not while a field is written in, nor over a sheet)
    addEventListener("keydown", (e) => { if (e.code === "Space" && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(TEXTAREA|INPUT|SELECT)$/.test(e.target?.tagName ?? "") && !e.target?.isContentEditable && !document.querySelector("dialog[open]") && window.matumiAvatar) { e.preventDefault(); window.matumiAvatar.show(!window.matumiAvatar.shown()); } });
    addEventListener("keydown", (e) => { if (e.code === "ShiftRight" && !e.repeat && !/^(TEXTAREA|INPUT|SELECT)$/.test(e.target?.tagName ?? "") && !e.target?.isContentEditable && !document.querySelector("dialog[open]")) switchMode(); });
    const modeShown = () => {
      mode.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">${about ? '<circle cx="12" cy="12" r="6.500"/>' : '<path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/>'}</svg>`;
      const said = about ? "view: centered" : "view: first-person";
      mode.title = said; mode.setAttribute("aria-label", said); world.viewMode = about ? "about" : "first";
    };
    modeShown();
    gap();
    for (const [name, label] of [["grid", "grid"], ["dome", "grid dome"]]) {
      const b = choice(name, `${label}: ${shows[name] ? "on" : "off"}`, (el) => {
        shows[name] = !shows[name];
        el.classList.toggle("on", shows[name]);
        el.title = `${label}: ${shows[name] ? "on" : "off"}`;
        el.setAttribute("aria-pressed", String(shows[name]));
        showFloor();
        if (name === "dome") paintSky();
      });
      b.classList.toggle("on", shows[name]);
      b.setAttribute("aria-pressed", String(shows[name]));
    }
    // (and the grid and its sphere made twice as large, or half as large — to an eighth of its fit at the least)
    choice("extend", "extend the grid: twice as large", () => { gridScale *= 2; fitGrid(); keepWorkspace(); });
    choice("shrink", "shrink the grid: half as large", () => { gridScale = Math.max(1 / 8, gridScale / 2); fitGrid(); keepWorkspace(); });
    gap();
    // (the world saved to a file, and one opened: made further down, where the brain's world is)
    const saveButton = choice("save", "download: the conversation as an archive — its world, its scenes, its transcript, its meshes", () => saveWorld());
    const openButton = choice("open", "open an archive, a workspace or a world from a file", () => $("open-file").click());
    gap();
    choice("new", "a new conversation", () => newConversation());
    choice("list", "the conversations", () => listConversations());
    choice("work", "workspace: show/hide worldlets", () => listWork());
    // (and, after a gap, help and the avatar's toggle: below the list)
    gap();
    views.append($("help"));

    // the view flown with the keys, as in a first-person game, free in all its ways: W and S ahead and back the way
    // the view looks (up into the air when it looks up, down when it looks down), A and D to its sides, Q and E
    // straight down and up; the arrows turn it as the mouse does — left and right, up and down; Shift, faster.
    // Anywhere, under the grid too. (Not while words are typed.)
    // (the keys — each one's push or turn — and how fast the arrows turn it: the core's)
    const TURN_RATE = MATUMI.uiTurnRate();
    const held = new Set();
    let fast = false;
    // (keys typed into a field that takes text — the chat's, a key's — not the world's: a file's chooser, a button, is no such field)
    const typing = (e) => { const t = e.target; return t?.tagName === "TEXTAREA" || t?.tagName === "SELECT" || (t?.tagName === "INPUT" && !["file", "button", "checkbox", "radio", "range", "submit"].includes(t.type)) || t?.isContentEditable || !!document.querySelector("dialog[open]"); };
    addEventListener("keydown", (e) => {
      fast = e.shiftKey;
      if (typing(e) || e.ctrlKey || e.metaKey || e.altKey || !MATUMI.uiKeyKnown(e.code)) return;
      if (about && !pivotHeld && MATUMI.uiKeyTurns(e.code) && ![...held].some((c) => MATUMI.uiKeyTurns(c))) pivotAtMiddle();
      held.add(e.code);
      flight = null;
      e.preventDefault();
    });
    addEventListener("keyup", (e) => { fast = e.shiftKey; held.delete(e.code); });
    addEventListener("blur", () => held.clear());
    // What is in the way of one on foot, stepping (dx, dz) from (x, z): a trunk of what grows (each tree the core
    // placed: a round about its foot, by its height — kept by the plants in squares of 8 m), or a thing, or a part of
    // the land that is not its ground (a biome's own nearest trees), met at knee, chest or head height within the step
    // and the walker's girth.
    const bump = new Raycaster();
    // (the things by where they stand: squares of 32 m, each holding the things whose footprint reaches it — made
    // again when the world's things have changed)
    const near = { key: null, cells: new Map() };
    // (with `foot`, only those that reach into the walker's height — from a step under the feet to over the head: in
    // a building every floor's things stand at the same place on the map, and only one floor's are near)
    const thingsNear = (x, z, reach, foot = null) => {
      const key = `${world.drawnN ?? 0}/${drawn.things.size}/${sizes.size}`;
      if (near.key !== key) {
        near.key = key; near.cells.clear();
        for (const t of world.made?.things ?? []) {
          const obj = drawn.things.get(t.name); if (!obj) continue;
          const z0 = sizes.get(t.name) ?? [4, 4, 4], r = (Math.hypot(z0[0], z0[1]) / 2) * (t.scale ?? 1);
          for (let i = Math.floor((t.at[0] - r) / 32); i <= Math.floor((t.at[0] + r) / 32); i++) for (let j = Math.floor((t.at[1] - r) / 32); j <= Math.floor((t.at[1] + r) / 32); j++) { const k = `${i},${j}`; if (!near.cells.has(k)) near.cells.set(k, []); near.cells.get(k).push(obj); }
        }
      }
      const out = new Set();
      for (let i = Math.floor((x - reach) / 32); i <= Math.floor((x + reach) / 32); i++) for (let j = Math.floor((z - reach) / 32); j <= Math.floor((z + reach) / 32); j++) for (const o of near.cells.get(`${i},${j}`) ?? []) out.add(o);
      if (foot === null) return out;
      const lo = foot - 0.8, hi = foot + 2.2, kept = new Set();
      for (const obj of out) {
        let span = obj.userData.span;
        if (!span || span.key !== near.key) { const b = new Box3().setFromObject(obj); span = obj.userData.span = { key: near.key, lo: b.min.y, hi: b.max.y, x0: b.min.x, x1: b.max.x, z0: b.min.z, z1: b.max.z }; }
        if (span.hi >= lo && span.lo <= hi && span.x1 >= x - reach && span.x0 <= x + reach && span.z1 >= z - reach && span.z0 <= z + reach) kept.add(obj);
      }
      return kept;
    };
    // What is underfoot at [x, z] for a walker whose feet are at `foot`: the land, or the top of a thing there —
    // a floor, a stair's tread, a mat — where it is no more than a step (STEP) above the feet. A ray down from a
    // step over the feet: the first thing it meets is the highest one a step can reach; a floor above the head is
    // not met. So a walker climbs a stair tread by tread, walks a floor of a building, and steps down off an edge.
    const STEP = 0.55, under = new Raycaster();
    const standAt = (x, z, foot) => {
      const ground = floorAt(x, z) ?? 0;
      const solid = [...thingsNear(x, z, 1, foot)];
      if (!solid.length) return ground;
      under.set(new Vector3(x, foot + STEP, z), new Vector3(0, -1, 0)); under.far = Math.max(0.01, foot + STEP - ground);
      const hit = under.intersectObjects(solid, true)[0];
      return hit ? Math.max(ground, hit.point.y) : ground;
    };
    const inTheWay = (x, z, dx, dz) => {
      const nx = x + dx, nz = z + dz, len = Math.hypot(dx, dz);
      // (past the land's edge there is no ground to stand on: the edge is in the way)
      if (land) { down.set(new Vector3(nx, 10000, nz), new Vector3(0, -1, 0)); if (!down.intersectObjects(groundOf(land).ground, false).length) return true; }
      for (const obj of drawn.aspects.values()) {
        const trunks = obj.userData.plants?.userData.trunks; if (!trunks) continue;
        const cx = Math.floor(nx / 8), cz = Math.floor(nz / 8);
        for (let i = cx - 1; i <= cx + 1; i++) for (let j = cz - 1; j <= cz + 1; j++) for (const t of trunks.get(`${i},${j}`) ?? []) {
          const now = Math.hypot(x - t[0], z - t[1]), then = Math.hypot(nx - t[0], nz - t[1]);
          // (nearer its foot than its round and the walker's, and going nearer: one already within may walk out)
          if (then < t[2] + guy.girth && then < now) return true;
        }
      }
      // (only the things that stand near the step are asked: a city's thousands, each asked at each step, stopped the page)
      const solid = [...thingsNear(x, z, len + guy.girth + 1, guy.foot ?? camera.position.y - guy.eye), ...(land ? groundOf(land).rest : [])];
      if (!solid.length) return false;
      const foot = guy.foot ?? camera.position.y - guy.eye, dir = new Vector3(dx / len, 0, dz / len);
      bump.far = len + guy.girth;
      // (he has legs: what is lower than a step and a little — a tread, a sill, a mat — is stepped onto, not
      // bumped into; from the knee to the head he is stopped)
      for (const h of [STEP + 0.15, 1.2, 1.7]) { bump.set(new Vector3(x, foot + h, z), dir); if (bump.intersectObjects(solid, true).length) return true; }
      return false;
    };
    const walkView = (dt) => {
      // (on foot: the view's height eased to where the feet stand — each frame, a key held or not, so it is there
      // when he stops: a tread climbed is climbed. His feet's height is his own (guy.foot), not read back from the
      // view: read back, feet lagged a tread behind after a stop, and the next step up was missed.)
      if (guy.on && !flight && guy.foot !== null) { const dy = guy.foot + guy.eye - camera.position.y; if (Math.abs(dy) > 0.002) moveView(0, Math.abs(dy) < 0.01 ? dy : dy * Math.min(1, Math.min(dt, 0.1) * 16), 0); }
      if (!held.size) return;
      const [right, forth, up, yaw, pitch] = MATUMI.uiKeysHeld([...held]);
      if (yaw || pitch) { const step = TURN_RATE * 0.85 * (fast ? 2 : 1) * Math.min(dt, 0.1); turnBy(yaw * step, pitch * step); }
      // (on foot: level steps the way it faces, at a walk's pace or a run's, the land's height under each step)
      if (guy.on) {
        if (!right && !forth) return;
        const step = (fast ? guy.run : guy.walk) * Math.min(dt, 0.1), rx = Math.cos(view.yaw), rz = -Math.sin(view.yaw);
        const a = ahead(), flat = Math.hypot(a.x, a.z) || 1;
        const wx = ((a.x / flat) * forth + rx * right) * step, wz = ((a.z / flat) * forth + rz * right) * step;
        // (what is in the way is bumped into, not climbed: the step whole, else along one of its two ways — sliding
        // by what it meets — else none)
        const [dx, dz] = [[wx, wz], [wx, 0], [0, wz]].find(([x, z]) => (x || z) && !inTheWay(camera.position.x, camera.position.z, x, z)) ?? [0, 0];
        if (!dx && !dz) { world.bumped = (world.bumped ?? 0) + 1; return; }
        // (his feet on what is underfoot there, at once; the view follows, eased, above)
        guy.foot = standAt(camera.position.x + dx, camera.position.z + dz, guy.foot ?? camera.position.y - guy.eye);
        flight = null;
        moveView(dx, 0, dz);
        world.guy.foot = Math.round(guy.foot * 100) / 100;
        world.walked = (world.walked ?? 0) + Math.hypot(dx, dz);
        return;
      }
      if (!right && !forth && !up) return;
      // (its pace as large as what the view looks at — a walk's near a pebble, a world's across, with no ceiling: a land
      // or a solar system crossed alike — at 0.7 of what it was; Shift, faster)
      const over = Math.abs(camera.position.y - (floorAt(camera.position.x, camera.position.z) ?? 0));
      // (the owner's hand, 17 Dec: a quarter faster than it was, then 0.85 of that; with Shift, 0.8 of its faster pace)
      const speed = viewPace(over, view.focus, fast, dt) * 1.0625 * (fast ? 0.8 : 1);
      const f = ahead(), rx = Math.cos(view.yaw), rz = -Math.sin(view.yaw);
      const dx = (f.x * forth + rx * right) * speed, dy = (f.y * forth + up) * speed, dz = (f.z * forth + rz * right) * speed;
      moveView(dx, dy, dz);
      world.walked = (world.walked ?? 0) + Math.hypot(dx, dy, dz);
    };

    // a double-click on the world: the view turned about the point clicked (the camera keeping its distance and
    // its side); the avatar, at the view's corner, is not of the world: looked through
    const pick = new Raycaster();
    canvas.addEventListener("dblclick", (e) => {
      const r = canvas.getBoundingClientRect();
      pick.setFromCamera({ x: ((e.clientX - r.left) / r.width) * 2 - 1, y: -((e.clientY - r.top) / r.height) * 2 + 1 }, camera);
      const hits = pick.intersectObjects(scene.children, true);
      if (!hits[0]) return;
      const shift = hits[0].point.clone().sub(view.target);
      flyTo(camera.position.clone().add(shift), hits[0].point.clone());
      world.picked = hits[0].object.name || "the world";
    });
    views.hidden = false;

    // a change of the world, drawn: only what its plan names made again — the land (and then every
    // thing and the avatar stood on it again), what lies on it, the ground, the sky's light, each
    // thing added, changed or taken away; the avatar moved, turned, or its gesture played once
    // a world being drawn, shown while it is: a skyline rising and falling, how many of its things are drawn of how
    // many, a bar (from the moment a world is opened — its code read first — or when a change draws many things)
    const loading = {
      // (there as the page opens — the page's own markup shows it — till the world's first frames are drawn)
      shown: !$("loading").hidden,
      show(said) { $("loading").hidden = false; requestAnimationFrame(() => $("loading").classList.add("on")); this.shown = true; this.say(said, 0); },
      say(said, part) { $("loading-said").textContent = said; $("loading-bar").style.width = `${Math.round(Math.min(1, part) * 100)}%`; },
      hide() { if (!this.shown) return; this.shown = false; $("loading").classList.remove("on"); setTimeout(() => { if (!this.shown) $("loading").hidden = true; }, 350); },
    };
    const redraw = async (before, after, changes) => {
      // (what the change asks, as the core reckons it: the aspects laid again — each the plan names, or one made
      // before it, what it may lean on, was — the things in their order, what is stood again, what is new)
      const r = redrawOf(changes, after, drawn.things.size, BATCH_FROM, gridScale);
      const aspectOf = (made, kind) => made.aspects?.find((a) => a.aspect === kind);
      for (const { kind, lay } of r.aspects) {
        takeAspect(kind);
        if (lay) await layAspect(aspectOf(after, kind), after.aspects);
      }
      if (r.ground) {
        groundIs = after.ground ?? null;
        if (groundIs) { ground.material.color.set(groundIs.color); ground.scale.set(groundIs.size, groundIs.size, 1); }
        showFloor();
      }
      if (r.sky) await light(after);
      // (a thing changed only in how it stands or moves: stood again, not made again)
      const remade = new Set();
      // (a world emptied — a new conversation begun from a city: everything taken away at once. Not counted thing
      // by thing under the drawing's sign, which took seconds and read as the old world being loaded again.)
      if (!after.things.length && drawn.things.size) {
        for (const n of [...drawn.things.keys()]) takeThing(n);
        flushBatches();
        r.steps = []; r.gone = []; r.counting = false; r.batch = false;
      }
      const { counting } = r, many = r.steps.length, was0 = loading.shown;
      if (counting && !loading.shown) loading.show("drawing");
      if (r.batch) batchAll(after.things);
      // (many to draw: the grid sized beforehand by where they stand — their places in the world's code, a building's
      // width past them — and the view drawn back to take it in, so each is seen as it is placed)
      // (many: what goes taken away first, whole — its things, their tiles — so the world that was is gone before the
      // one that comes is drawn)
      if (counting) {
        for (const n of r.gone) takeThing(n);
        flushBatches();
      }
      // The order: the grid sized to what comes (by where its things stand), the view drawn out to centre it, from
      // above at a slant, and only when it is there the things placed
      if (counting) {
        if (r.grid !== gridRadius) { gridRadius = r.grid; layGrid(); }
        frameThings(after.things);
        await flown();
      }
      let done = 0;
      const things = new Map(after.things.map((t) => [t.name, t]));
      for (const s of r.steps) {
        // (counted as drawn, the page let paint every few: the count and the skyline alive while it works)
        if (counting && done++ % 24 === 0) {
          loading.say(`${done.toLocaleString()} / ${many.toLocaleString()}`, done / many);
          // (every 300: those drawn so far joined into their tiles, so many on their own never weigh on the view)
          if (done % 312 === 1 && done > 1) flushBatches();
          await new Promise((r) => requestAnimationFrame(() => r()));
        }
        const t = things.get(s.name);
        if (s.stand && drawn.things.has(s.name)) { standThing(drawn.things.get(s.name), t); enbatch(t, drawn.things.get(s.name)); continue; }
        takeThing(s.name);
        if (!s.gone) { await placeThing(t); remade.add(s.name); }
      }
      // (every thing standing on another stood again, its support perhaps moved; all of them, the land moved)
      for (const n of r.stands) if (drawn.things.has(n) && !remade.has(n)) { const t = things.get(n); standThing(drawn.things.get(n), t); enbatch(t, drawn.things.get(n)); }
      flushBatches();
      if (counting && !was0) loading.hide();
      // (a world whose file names an avatar and its gesture, as worlds once did: the gesture played once)
      if (avatar && r.gesture && avatar.gestures.includes(r.gesture)) avatar.gesture(r.gesture, 0.4, true);
      world.made = after;
      selShown();
      fitGrid();
      world.plan = changes;
      world.drawnN = (world.drawnN ?? 0) + 1;
      world.moving = [...moving.keys()];
      $("plan").innerHTML = rows(changes, after, "new") + $("plan").innerHTML.replaceAll(' class="new"', "");
      // (what is new brought into view: a thing added, or a land, water, cliffs or roads laid or laid again)
      const fresh = [...r.fresh.things.map((n) => drawn.things.get(n)), ...r.fresh.aspects.map((k) => drawn.aspects.get(k))].filter(Boolean);
      // (but not after a world drawn whole: the view stays where it was brought for it, inside the dome)
      // (on foot the view stays where the visitor stands: what is added is seen from there, or walked to)
      if (fresh.length && !counting && !world.guy?.on) frameOn(fresh);
    };
    // the view brought to what is new: centred on it, as far from it as its whole needs to be seen (its bounding sphere
    // in the view's narrower angle, a little room about it), from the side the view looked from — tipped to look down a
    // little
    const frameOn = (objs) => {
      const box = new Box3();
      for (const o of objs) box.union(new Box3().setFromObject(o));
      if (box.isEmpty()) return;
      const centre = box.getCenter(new Vector3()), r = Math.max(0.05, box.getSize(new Vector3()).length() / 2);
      flyTo(new Vector3(...viewFrameOn(centre.toArray(), r, camera.fov, camera.aspect, ahead().toArray())), centre, 0.9);
    };
    let drawing = Promise.resolve();

    // the brain (brain.js): the visitor's words, the world's code, its two tools (abilities, do); the page asks the
    // service the visitor chose (the matumi core's providers: SubQ or Anthropic) with the visitor's own key for it (each kept in
    // this browser alone, sent to its service alone). Its changes drawn as they come; its words in the chat, and on
    // the avatar's mouth. (window.matumiBrain: a check's own brain in its place)
    const BRAIN = "matumi.brain", ADDRESS = "matumi.brain-url", MODEL = "matumi.brain-model", THINK = "matumi.brain-think";
    const keyOf = (b = brainIs()) => localStorage.getItem(PROVIDERS[b].store) ?? "";
    // (whose key is used: the one chosen; else the one there is a key for)
    const brainIs = () => { const b = localStorage.getItem(BRAIN); return b in PROVIDERS ? b : Object.keys(PROVIDERS).find((k) => localStorage.getItem(PROVIDERS[k].store)) ?? "subq"; };
    // (the address it is asked at: the visitor's, where it is the chosen service's; else that service's own)
    const addressIs = (b = brainIs()) => { const a = localStorage.getItem(ADDRESS) ?? ""; return a && MATUMI.providerOf(a) === b ? a : MATUMI.providerAddress(b); };
    // (its model: the one the visitor said in the sheet — none is taken for them; and whether it is told how hard to
    // think: not, for a model that does not reason)
    const modelIs = () => localStorage.getItem(MODEL) || undefined;
    const thinkIs = () => localStorage.getItem(THINK) !== "off";
    const keyButton = $("key"), sheet = $("key-sheet");
    const keyShown = () => { keyButton.classList.toggle("on", !!keyOf()); keyButton.title = `key: ${keyOf() ? (brainIs() === "openai" ? new URL(addressIs()).host : PROVIDERS[brainIs()].name) : "none"}`; };
    keyShown();
    // The sheet: the service's Chat Completions URL and its key, a check and a close. The address says the service:
    // Anthropic's and SubQ's are known, each asked its own way; any other is taken as one that keeps the OpenAI
    // standard. The check asks the service for its models with the key: its mark is green where it answered, red
    // where it did not. What is typed is kept as the sheet closes (a key emptied is forgotten).
    const keyMark = (state) => { const c = $("key-check"); c.classList.toggle("ok", state === true); c.classList.toggle("bad", state === false); c.classList.toggle("busy", state === "busy"); c.dataset.state = String(state); };
    const keep = () => {
      const address = $("key-url").value.trim(), key = $("key-value").value.trim(), b = MATUMI.providerOf(address) ?? null;
      if (!b) { if (!address) { for (const k of Object.keys(PROVIDERS)) localStorage.removeItem(PROVIDERS[k].store); localStorage.removeItem(BRAIN); localStorage.removeItem(ADDRESS); localStorage.removeItem(MODEL); } keyShown(); thinkShown(); return null; }
      localStorage.setItem(ADDRESS, address); localStorage.setItem(BRAIN, b);
      { const m = $("key-model").value.trim(); if (m) localStorage.setItem(MODEL, m); else localStorage.removeItem(MODEL); }
      if ($("key-think").checked) localStorage.removeItem(THINK); else localStorage.setItem(THINK, "off");
      if (key) localStorage.setItem(PROVIDERS[b].store, key); else localStorage.removeItem(PROVIDERS[b].store);
      keyShown(); thinkShown();
      return { address, key, b };
    };
    const askKey = () => { $("key-url").value = keyOf() || localStorage.getItem(ADDRESS) ? addressIs() : ""; $("key-value").value = keyOf(); $("key-model").value = localStorage.getItem(MODEL) ?? ""; $("key-think").checked = thinkIs(); keyMark(null); sheet.showModal(); modelsAsked(); ($("key-url").value ? $("key-value") : $("key-url")).focus(); };
    keyButton.addEventListener("click", askKey);
    for (const id of ["key-url", "key-value", "key-model"]) $(id).addEventListener("input", () => { keyMark(null); $("key-model").classList.remove("bad"); });
    $("key-think").addEventListener("change", () => { keep(); });
    // (the service's own models, as its list names them: asked for as soon as the sheet has an address and a key —
    // when it opens, and a moment after either is typed — so they are there when the Model field is come to. Under
    // the field while it is the one in use: all of them when the cursor comes to it, those that hold what is typed
    // while it is typed in; a press on one takes it. Never shown by itself; none is chosen for the visitor.)
    let checking = 0, offered = [], offeredOf = "", fetching = 0, soon = null;
    const modelsShut = () => { $("key-models").hidden = true; };
    const modelsShown = (all = false) => {
      const typed = $("key-model").value.trim().toLowerCase(), list = $("key-models");
      const those = all || !typed ? offered : offered.filter((m) => m.toLowerCase().includes(typed));
      list.innerHTML = those.map((m) => `<li role="option" data-model="${esc(m)}">${esc(m)}</li>`).join("");
      list.hidden = !those.length;
    };
    const modelsAsked = async () => {
      const address = $("key-url").value.trim(), key = $("key-value").value.trim(), of = `${address}\n${key}`;
      if (!address || !key || !MATUMI.providerOf(address)) { offered = []; offeredOf = ""; modelsShut(); return; }
      if (of === offeredOf) return;
      const n = ++fetching, r = await serviceReach(address, key);
      if (n !== fetching) return;
      offered = r.models; offeredOf = r.ok ? of : "";
      world.keyModels = { ok: r.ok, status: r.status, models: r.models.length };
      if (document.activeElement === $("key-model")) modelsShown($("key-model").value.trim() === "" || offered.includes($("key-model").value.trim()));
    };
    for (const id of ["key-url", "key-value"]) $(id).addEventListener("input", () => { clearTimeout(soon); soon = setTimeout(modelsAsked, 500); });
    $("key-model").addEventListener("focus", () => modelsShown(true));
    $("key-model").addEventListener("pointerdown", () => setTimeout(() => modelsShown(true), 0));
    $("key-model").addEventListener("input", () => modelsShown(false));
    $("key-model").addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("key-models").hidden) { e.preventDefault(); e.stopPropagation(); modelsShut(); } });
    $("key-model").addEventListener("blur", () => setTimeout(modelsShut, 120));
    $("key-models").addEventListener("pointerdown", (e) => { const li = e.target.closest("li"); if (!li) return; e.preventDefault(); $("key-model").value = li.dataset.model; $("key-model").classList.remove("bad"); keyMark(null); modelsShut(); });
    const check = async () => {
      const kept = keep(), n = ++checking;
      if (!kept || !kept.key) { keyMark(false); $("key-model").classList.toggle("bad", !$("key-model").value.trim()); return false; }
      keyMark("busy");
      const r = await serviceReach(kept.address, kept.key);
      if (n !== checking) return false;
      // (its models, offered under the model's field — to choose from, none chosen for the visitor. No model said,
      // or one its list does not name: the check fails, so it is seen here, not in a turn)
      // (held: shown when the Model field is next pressed or typed in)
      offered = r.models; offeredOf = r.ok ? `${kept.address}\n${kept.key}` : ""; modelsShut();
      const m = $("key-model").value.trim(), named = !!m && (!r.models.length || r.models.includes(m));
      $("key-model").classList.toggle("bad", !named);
      keyMark(r.ok && named); world.keyChecked = { offered: offered.length, ok: r.ok && named, status: r.status, provider: r.provider, models: r.models.length, model: localStorage.getItem(MODEL) ?? null, named, think: thinkIs() };
      return r.ok && named;
    };
    // (the check pressed while its mark is green — the service has answered with this key: the sheet is done, closed)
    const checkOrClose = () => { if ($("key-check").dataset.state === "true") { keep(); sheet.close(); } else check(); };
    $("key-check").addEventListener("click", checkOrClose);
    $("key-close").addEventListener("click", () => { keep(); sheet.close(); });
    $("key-form").addEventListener("submit", (e) => { e.preventDefault(); checkOrClose(); });
    sheet.addEventListener("cancel", () => { keep(); });

    // (the service asked: streamed — the connection alive while it thinks, its words told as they come — and
    // patient: busy, or the connection lost, asked again after a wait, the wait said in the bubble)
    let waiting = null, own = null;
    // (a turn stopped: its request broken off where it is, nothing more asked in it)
    let stopping = null;
    const stopped = () => Object.assign(new Error("stopped"), { name: "AbortError" });
    const ask = (body, heard) => {
      if (stopping?.signal.aborted) return Promise.reject(stopped());
      const signal = stopping?.signal;
      const asked = (own ?? askOf(brainIs(), { key: keyOf(), url: addressIs(), model: modelIs(), think: thinkIs(), unthought: () => { localStorage.setItem(THINK, "off"); thinkShown(); note("this model does not take a thinking level: asked without one from now on", ""); }, waiting: (secs) => waiting?.(secs), fetch: (url, init) => fetch(url, { ...init, signal }) }))(body, heard);
      return signal ? Promise.race([asked, new Promise((_, no) => signal.addEventListener("abort", () => no(stopped()), { once: true }))]) : asked;
    };
    const name = "matumi";
    // the world as the brain holds it, and its mind's two tools: each change drawn as it is applied; what it
    // keeps held in this browser; what the page sees of the world given to its look
    const world2 = worldOf({ engine: { resolveWorld, planWorlds, inventoryCatalog }, inventory, file, text: src, gestures: avatar?.gestures ?? [], bodies: null, makes, makesAspect: makeAspect, sizes,
      changed: (before, after, changes) => { drawing = drawing.then(() => redraw(before, after, changes)).catch((e) => note(`drawing the change: ${e.message ?? e}`, "bad")); },
      kept: (list) => { try { const had = JSON.parse(localStorage.getItem(KEPT) ?? "[]"); localStorage.setItem(KEPT, JSON.stringify([...had.filter((h) => !list.some((k) => k.file === h.file)), ...list.map(({ file: f, text: t }) => ({ file: f, text: t }))])); } catch { /* (not kept beyond this visit) */ } },
      sees: () => ({
        heights: Object.fromEntries(world.things.map((t) => [t.name, t.y])),
        ...(world.land ? { land: { ...world.land, bytes: undefined } } : {}),
        view: { stands_at: camera.position.toArray().map((x) => Math.round(x * 10) / 10), looks_at: view.target.toArray().map((x) => Math.round(x * 10) / 10) },
      }) });
    // (its mind and its prompt, made when it is first spoken to: its system's files and its corpus' cards the core's own)
    let minded = null;
    const mindOfPage = () => (minded ??= (async () => {
      const mind = mindOf({ world: world2, makes, worlds: settings.worlds ?? [], opens: (name) => openNamed(name),
        landmarks: () => worldInfo?.landmarks ?? [], goes: (place) => goPlace(place), marks: (place) => markPlace(place),
        body: avatar ? { gestures: avatar.gestures, gesture: (g) => avatar.gesture(g, 0.4, true), mood: (m) => avatar.mood(m), face: (shapes) => avatar.face(shapes) } : null,
        dash: (verb, predicate) => window.matumiDash.run(verb, predicate),
        model: (verb, predicate) => window.matumiModel.run(verb, predicate),
        pin: (radius) => window.matumiPin?.get(radius) ?? null,
        selected: () => window.matumiSelected?.get() ?? null,
        inspects: ({ aspect, all, thing, whole }, detail) => (whole ? makeAspect.inspectWhole(detail) : aspect ? makeAspect.inspect(aspect, all, detail) : inspectThing({ rootcause: () => coreOf("rootcause") }, thing, detail)) });
      return { mind, prompt: system({ name, gestures: avatar?.gestures ?? [], mind }) };
    })());
    let history = [];
    // how hard it thinks: dots at the chat's top right, one a level its service takes, least first — the one chosen
    // and those before it lit; kept in this browser, asked with each request from then on
    const EFFORT = "matumi.effort";
    const effortOf = () => { const all = PROVIDERS[brainIs()].efforts, e = localStorage.getItem(EFFORT) ?? "medium"; return all.includes(e) ? e : all.includes("medium") ? "medium" : all[0]; };
    const thinkShown = () => {
      const all = PROVIDERS[brainIs()].efforts, at = all.indexOf(effortOf()), box = $("think");
      // (a model not told how hard to think: no dots)
      box.hidden = !thinkIs();
      box.title = `thinking: ${all[at]}`;
      box.innerHTML = all.map((e, i) => `<button type="button" role="radio" class="${i <= at ? "lit" : ""}" data-effort="${e}" title="thinking: ${e}" aria-label="thinking: ${e}" aria-checked="${i === at}"></button>`).join("");
      world.effort = all[at];
    };
    $("think").addEventListener("click", (e) => { const b = e.target.closest("button[data-effort]"); if (!b) return; localStorage.setItem(EFFORT, b.dataset.effort); thinkShown(); });
    thinkShown();
    // (the brain chosen elsewhere — another tab of this page: its dots as that brain takes them)
    addEventListener("storage", thinkShown);
    // the context: a thin bar beneath the words' field — how much of what the brain can hold it holds, as its
    // service itself counted the last request (never reckoned here): grey where empty, green to 80%, yellow to 95%,
    // red beyond; how much it can hold asked of the service where it says, else what is known of its model
    const holds = new Map();
    let countedTimes = 0;
    const counts = async (u) => {
      if (!Number.isFinite(u?.held)) return;
      if (!u.reckoned) countedTimes++;
      const b = own ? null : brainIs(), k = `${b}\n${keyOf(b ?? undefined)}`;
      if (b && !holds.has(k)) holds.set(k, windowOf(b, { key: keyOf(b) }));
      const size = b ? await holds.get(k) : null;
      // (how full, its colour, its title: the core's)
      const bar = $("context"), said = JSON.parse(MATUMI.uiContextBar(u.held, size || undefined, !!u.reckoned)), part = said.part;
      bar.firstElementChild.style.width = said.width;
      bar.className = said.cls;
      bar.setAttribute("aria-valuenow", said.now);
      // (its words on the i beside it: its tooltip, and — pressed — a bubble over it)
      const about = $("context-about");
      about.title = said.title; about.setAttribute("aria-label", said.title); $("context-said").textContent = said.title;
      world.context = { held: u.held, of: size, part, reckoned: !!u.reckoned };
    };
    // (before her service has counted: what the next request will hold, reckoned — her prompt and her memory near 3.3
    // characters a token, the world's code, which comes whole with it, near 3 — shown as reckoned, till it is counted)
    const reckon = async () => {
      try {
        if (busy) return;
        // (a count of her service's own come meanwhile: it stands, not this)
        const was = countedTimes;
        const { prompt } = await mindOfPage();
        if (was !== countedTimes || busy) return;
        await counts({ held: Math.round((prompt.length + JSON.stringify(history).length) / 3.3 + world2.text.length / 3), reckoned: true });
      } catch { /* (not yet: nothing made to reckon from) */ }
    };

    // the chat: what the visitor says and what the avatar answers, over the world; its changes beneath
    // its words; its height the words' own, up to a part of the view
    const log = $("log"), saidBox = $("said"), sendButton = $("send");
    const line = (cls, html) => { const li = document.createElement("li"); li.className = cls; li.innerHTML = html; log.append(li); log.scrollTop = log.scrollHeight; return li; };
    const note = (text, cls = "") => line(`note ${cls}`, esc(text));
    const grow = () => { saidBox.style.height = "auto"; saidBox.style.height = `${Math.min(saidBox.scrollHeight, 160)}px`; };
    saidBox.addEventListener("input", grow);
    function foldChat(folded) {
      const chat = $("chat"), b = $("fold");
      chat.classList.toggle("folded", folded);
      b.removeAttribute("title");
      b.setAttribute("aria-label", folded ? "Show the chat" : "Hide the chat");
      b.setAttribute("aria-expanded", String(!folded));
      localStorage.setItem("matumi.chat", folded ? "folded" : "shown");
    }
    // the chat folded away and back (its button at its left; kept in this browser): folded, its button alone
    $("fold").addEventListener("click", () => foldChat(!$("chat").classList.contains("folded")));
    // (Esc folds it, from its field as from the world — but where a sheet is open: Esc closes the sheet; Enter brings it back)
    addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || e.isComposing || document.querySelector("dialog[open]")) return;
      if ($("chat").contains(document.activeElement)) document.activeElement.blur();
      foldChat(true);
    });
    foldChat(localStorage.getItem("matumi.chat") === "folded");
    // (the context's i, pressed: what the bar says, in a bubble over it; pressed again, or anything else pressed, it goes)
    $("context-said").textContent = $("context-about").title;
    $("context-about").addEventListener("click", (e) => { e.stopPropagation(); const s = $("context-said"); s.hidden = !s.hidden; $("context-about").setAttribute("aria-expanded", String(!s.hidden)); });
    addEventListener("click", () => { $("context-said").hidden = true; $("context-about").setAttribute("aria-expanded", "false"); });

    // No button takes the keys' focus: pressed with the pointer, the focus stays where it was (the words' field, the
    // world); reached another way — a sheet opening, the Tab key — it lets go at once. So a key pressed after (Esc,
    // Enter, a letter) is never a button's.
    document.addEventListener("mousedown", (e) => { if (e.target.closest?.("button, summary, [role=button], [role=radio]")) e.preventDefault(); }, true);
    document.addEventListener("focusin", (e) => { if (e.target.matches?.("button, summary, [role=button], [role=radio]")) e.target.blur(); });
    // What a control says of itself (its title), shown in the page's own look — a small dark panel beside it — in the
    // place of the browser's tooltip: while the pointer is over it (or it holds the keys' focus) its title is held
    // aside (in data-tip) so the browser shows none, and given back as the pointer leaves; a title set meanwhile is
    // taken the same way.
    {
      const tip = Object.assign(document.createElement("div"), { className: "tip", hidden: true }); tip.setAttribute("role", "tooltip"); tip.setAttribute("popover", "manual");
      document.body.append(tip);
      let of = null, timer = null;
      const watch = new MutationObserver(() => { if (of?.hasAttribute("title")) take(of); });
      const QUIET = "#who, #tabs button, #status, #key, #status-sheet .tile, #context-about, .think, .think *, #mic, #voice, #send";
      const take = (el) => { const text = el.getAttribute("title"); el.dataset.tip = text; el.removeAttribute("title"); if (el.matches(QUIET)) return; tip.textContent = text; place(el); };
      const place = (el) => {
        const r = el.getBoundingClientRect(); tip.hidden = false;
        // (over everything, a sheet too: shown in the page's top layer, last)
        try { if (tip.matches(":popover-open")) tip.hidePopover(); tip.showPopover(); } catch { /* (a browser with no popover: under a sheet, as before) */ }
        const w = tip.offsetWidth, h = tip.offsetHeight, gap = 8;
        // (beside what it is of: to its right where that is the view's left column, else under it — over it at the page's foot)
        let x = r.left + r.width / 2 - w / 2, y = r.bottom + gap;
        if (el.closest(".views")) { x = r.right + gap; y = r.top + r.height / 2 - h / 2; }
        else if (y + h > innerHeight - 4) y = r.top - gap - h;
        tip.style.left = `${Math.max(4, Math.min(x, innerWidth - w - 4))}px`; tip.style.top = `${Math.max(4, Math.min(y, innerHeight - h - 4))}px`;
      };
      const hide = () => {
        clearTimeout(timer); watch.disconnect();
        if (of) { if (!of.hasAttribute("title") && of.dataset.tip != null) of.setAttribute("title", of.dataset.tip); delete of.dataset.tip; of = null; }
        try { tip.hidePopover(); } catch { /* (not shown as one) */ }
        tip.hidden = true;
      };
      const show = (el) => {
        if (el === of) return;
        hide();
        if (!el?.getAttribute("title")) return;
        of = el;
        const text = el.getAttribute("title"); el.dataset.tip = text; el.removeAttribute("title");
        watch.observe(el, { attributes: true, attributeFilter: ["title"] });
        // (what says itself has no tooltip: its title is held aside all the same, so the browser shows none)
        if (el.matches(QUIET)) return;
        timer = setTimeout(() => { if (of === el) { tip.textContent = el.dataset.tip; place(el); } }, 350);
      };
      document.addEventListener("pointerover", (e) => show(e.target.closest?.("[title], [data-tip]")));
      document.addEventListener("pointerout", (e) => { if (of && !of.contains(e.relatedTarget)) hide(); });
      document.addEventListener("pointerdown", hide, true);
      addEventListener("blur", hide);
    }

    // the top bar's tabs: what the main window shows — the world, rootcause's dashboard (the biome window) or sculta's
    // (the model window): each the page's own, its view drawn by the page's renderer. The chat stays over them.
    // window.matumiDash is how the page (and she) reaches them.
    const dash = (() => {
      let shown = "world";
      /// The biome window's own core asked (its client's words: eval, inspect, tx, exportBytes, reset).
      const call = (method, args = []) => window.matumiBiome.call(method, args);
      async function show(tab) {
        if (!["world", "rootcause", "sculta"].includes(tab)) throw new Error(`no window "${tab}" (world, rootcause, sculta)`);
        shown = tab; localStorage.setItem("matumi.window", tab); window.matumiAddress?.shown();
        for (const b of $("tabs").querySelectorAll("button")) b.setAttribute("aria-pressed", String(b.dataset.tab === tab));
        $("biome").hidden = tab !== "rootcause"; $("model").hidden = tab !== "sculta";
        document.querySelector(".stage").classList.toggle("dashed", tab !== "world");
        if (tab === "rootcause") await window.matumiBiome.open();
        if (tab === "sculta") await window.matumiModel?.open();
        return tab;
      }
      /// Her verbs on rootcause's dashboard: show, and the biome window's own (eval, tx, inspect, export, place).
      async function run(verb, p = {}) {
        if (verb === "show") { await show(p.window); return { answer: `the main window shows ${p.window === "world" ? "the world" : "rootcause's dashboard"}`, note: p.window }; }
        return window.matumiBiome.run(verb, p);
      }
      for (const b of $("tabs").querySelectorAll("button")) b.addEventListener("click", () => show(b.dataset.tab).catch((e) => note(e.message, "bad")));
      // (the window that was shown when the page was last left, shown again)
      if (["rootcause", "sculta"].includes(localStorage.getItem("matumi.window"))) setTimeout(() => show(localStorage.getItem("matumi.window")).catch((e) => note(e.message, "bad")), 0);
      /// Another conversation's scene taken by the biome window.
      const adopt = (script) => window.matumiBiome.adopt(script);
      // (the biome window's cores are the page's own, counted with the world's: none are the dashboard's alone)
      return { show, run, call, workers: () => [], adopt, cores: () => 0, get live() { return true; }, get shown() { return shown; } };
    })();
    window.matumiDash = dash;
    // Rootcause's dashboard, the page's own: the core's scene — a core of its own, that lasts — shown
    // in the main window under the "biome" tab. Its 3D view is the page's own canvas, drawn by the page's renderer
    // (an asset's .glb as the core means it; one that sways, with its wind); its left window: a script, the scene's
    // assets, the exports. Its foot: what the core said, the chosen asset's summary, the scene's scripts. The scene's
    // scripts — in the order they were evaluated — are a thing's pipe when an asset is put into the world.
    const biome = (() => {
      const el = (id) => $(`biome-${id}`), shell0 = $("biome"), core = () => rootcauseCore("dashboard");
      const call = async (method, args = []) => (await core())[method](...args);
      let scripts = [], assets = [], active = null, seen = null, said = "", took = "", foot = "said", opened = null, turn = 0;
      // (the 3D view: a scene of its own, in the playground's light; a view that turns about the asset)
      const scene3 = new Scene(), cam = new PerspectiveCamera(40, 1, 0.05, 5000), orbit = { target: new Vector3(0, 1, 0), yaw: 0.76, pitch: 0.42, far: 24 };
      scene3.background = new Color(0x131922);
      // (the playground's own light: a sky's and a ground's glow, a sun that casts shadows, a cool light from behind —
      // and no room's reflection)
      const hemiB = new HemisphereLight(new Color(0xcbe2ff), new Color(0x3b352c), 0.95); scene3.add(hemiB);
      const sun = new DirectionalLight(new Color(0xfff4e2), 2.2); sun.position.set(28, 42, 24); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.0005; scene3.add(sun); if (sun.target) scene3.add(sun.target);
      const rim = new DirectionalLight(new Color(0x7ca6d8), 0.55); rim.position.set(-24, 16, -26); rim.castShadow = false; scene3.add(rim);
      // (the day's light, by name, as the playground has them: the ground's and the sky's glow, the sun — its colour,
      // its strength, where it stands — the light from behind, what is behind the scene)
      const DAYS = {
        clear_day: { word: "Clear Day", back: 0x131b26, hemi: [0xcbe2ff, 0x3b352c, 0.95], sun: [0xfff4e2, 2.25, [28, 42, 24]], rim: [0x7ca6d8, 0.55] },
        golden_hour: { word: "Golden Hour", back: 0x1c1715, hemi: [0xffd2a6, 0x2e231c, 0.78], sun: [0xffb46b, 2.6, [40, 16, 22]], rim: [0x7590c9, 0.45] },
        overcast: { word: "Overcast", back: 0x181d22, hemi: [0xdce6f2, 0x4a4f54, 1.45], sun: [0xeef4fa, 0.95, [16, 48, 12]], rim: [0x7ca6d8, 0.65] },
      };
      // (the scene's own: its waters and oceans, its sky as the core said it, how much of a day its light is, its time;
      // where its sun stands from what it shows; its tone)
      const mine = { waters: [], oceans: [], sky: "", day: 1, time: 0 };
      let day = "clear_day", sunFrom = [28, 42, 24], toneB = [4, 1.08], skyB = null, skyOn = true;
      const srgbB = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
      // (what is held, as a box: its own where it says one — an impostor's card has no size of its own)
      const boxOf = (o) => o.userData.fitBox ?? new Box3().setFromObject(o);
      const sunStands = () => { const r = held ? Math.max(...boxOf(held).getSize(new Vector3()).toArray(), 0.5) : 20, l = Math.hypot(...sunFrom) || 1; sun.position.set(orbit.target.x + (sunFrom[0] / l) * r * 3, orbit.target.y + (sunFrom[1] / l) * r * 3, orbit.target.z + (sunFrom[2] / l) * r * 3); sun.target?.position.copy(orbit.target); };
      const dayLight = (name = day) => {
        day = DAYS[name] ? name : "clear_day"; const d = DAYS[day];
        if (skyB) { scene3.remove(skyB.mesh); skyB = null; }
        scene3.fog = null; scene3.environment = null; toneB = [4, 1.08]; mine.sky = ""; mine.day = 1;
        scene3.background = new Color(d.back);
        hemiB.color.setHex(d.hemi[0]); hemiB.groundColor.setHex(d.hemi[1]); hemiB.intensity = d.hemi[2];
        sun.color.setHex(d.sun[0]); sun.intensity = d.sun[1]; sunFrom = d.sun[2]; sunStands();
        rim.color.setHex(d.rim[0]); rim.intensity = d.rim[1];
        for (const b of el("days")?.children ?? []) b.setAttribute("aria-selected", String(b.dataset.day === day && !skyB));
      };
      // (an asset that has a sky of its own — a biome world, a planet's tile, the clouds: the core's physical sky, as
      // the world draws it — a dome about the eye, the sun's and the sky's light as its rig says them, the mist, the
      // tone; what is around the scene, for what mirrors)
      const skyLight = (d) => {
        const rig = JSON.parse(MATUMI.kitSky(JSON.stringify(d)));
        const metered = rig.block[5], DAY = 6;
        rig.daylight = Math.min(1, DAY / Math.max(metered, 1e-3)); rig.lit = Math.max(rig.daylight, 0.16); rig.block[5] = Math.min(metered, DAY);
        if (!skyB) {
          const material = new ShaderMaterial({ fragment: MATUMI.kitSkyFragment(), uniforms: rig.block, side: BackSide, depthWrite: false });
          const mesh = new Mesh(new SphereGeometry(rig.radius, 32, 20), material);
          mesh.name = "RootcausePhysicalSky"; mesh.frustumCulled = false; mesh.renderOrder = -1000; mesh.castShadow = false; mesh.receiveShadow = false;
          scene3.add(mesh); skyB = { mesh, material, time: 0 };
        } else skyB.material.setUniforms(rig.block);
        skyB.at = rig.time_at; skyB.time = rig.block[rig.time_at]; skyB.radius = rig.radius;
        try {
          const sunless = Float32Array.from(rig.block); sunless[3] = 1e-6; sunless[4] = 0;
          const around = new Scene(), dome = new Mesh(new SphereGeometry(50, 32, 20), new ShaderMaterial({ fragment: MATUMI.kitSkyFragment(), uniforms: sunless, side: BackSide, depthWrite: false }));
          around.add(dome);
          const tone = [renderer.toneMapping, renderer.toneMappingExposure]; renderer.toneMapping = 0;
          scene3.environment = new PMREMGenerator(renderer).fromScene(around, 0, 0.1, 100).texture; scene3.environmentIntensity = 0.6 * rig.lit;
          [renderer.toneMapping, renderer.toneMappingExposure] = tone;
        } catch { scene3.environment = null; }
        scene3.fog = rig.fog ? new FogExp2(new Color().setRGB(...rig.fog.color_srgb.map(srgbB)), rig.fog.density) : null;
        toneB = [4, rig.tone_mapping.exposure];
        mine.sky = JSON.stringify(d); mine.day = Math.max(rig.daylight, 0.12);
        sunFrom = rig.sun.position; sun.color.setRGB(...rig.sun.color_linear);
        sun.intensity = (d.sun.elevation_deg ?? 30) < -0.5 ? 0 : Math.max(rig.sun.intensity, (d.sun.sun_strength ?? 1) * 2.6) * rig.lit;
        hemiB.color.setRGB(...rig.hemi.color_srgb.map(srgbB)); hemiB.groundColor.setRGB(...rig.hemi.ground_linear); hemiB.intensity = rig.hemi.intensity * rig.lit;
        rim.intensity = 0; sunStands();
        for (const b of el("days")?.children ?? []) b.setAttribute("aria-selected", "false");
        return rig;
      };
      const Y_DOWN = params.get("modely") === "down";
      let held = null, floor = null, winds = [], blowing = true, gust = 1, whole = false, orbiting = false, turnedAt = 0;
      // (the floor's grid, as the playground's: 30 squares across, three times the asset's largest measure — never
      // less than 15 m nor more than 720 m)
      const layFloor = (size) => {
        if (floor) scene3.remove(floor);
        const n = 30, step = MATUMI.viewFloorAsset(size), h = (n * step) / 2, q = [];
        for (let i = 0; i <= n; i++) { const a = -h + i * step; q.push(a, 0, -h, a, 0, h, -h, 0, a, h, 0, a); }
        const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(new Float32Array(q), 3));
        floor = new LineSegments(g, new LineBasicMaterial({ color: new Color(0x2a3342), toneMapped: false })); floor.frustumCulled = false; scene3.add(floor);
        return step;
      };
      const place = () => {
        // (where its eye is and how deep it sees: the core's reckoning)
        const [x, y, z, near, deep] = MATUMI.viewOrbitEye(orbit.target.toArray(), orbit.yaw, orbit.pitch, orbit.far);
        cam.position.set(x, y, z); cam.lookAt(orbit.target); cam.near = near; cam.far = deep; cam.updateProjectionMatrix();
      };
      const fit = () => {
        if (!held) { orbit.target.set(0, 0, 0); [orbit.far, orbit.yaw, orbit.pitch] = MATUMI.viewOrbitAsset([20, 20, 20], cam.fov); layFloor(20); floor.position.set(0, 0, 0); el("info").textContent = ""; return place(); }
        // (seen as the playground sees it: from the same side, as far as its largest measure asks; the sun's shadow
        // fitted to it)
        const b = boxOf(held), size = b.getSize(new Vector3()), r = Math.max(size.x, size.y, size.z, 0.5);
        b.getCenter(orbit.target); [orbit.far, orbit.yaw, orbit.pitch] = MATUMI.viewOrbitAsset(size.toArray(), cam.fov);
        // (under a sky of its own it is first seen from lower, so the horizon and the sky are in the view: from
        // above, all behind it is the dome's lower half — the ground's haze, no sky)
        if (skyB) { orbit.pitch = 0.16; orbit.far *= 0.8; }
        // (and its floor's grid is not drawn under a sky: the land is its own ground)
        floor.visible = !skyB;
        const step = layFloor(r); floor.position.set(orbit.target.x, b.min.y - 0.01, orbit.target.z); place();
        sunStands();
        { const c = sun.shadow.camera, e = r * 0.9; c.left = -e; c.right = e; c.top = e; c.bottom = -e; c.near = 0.5; c.far = r * 6; c.updateProjectionMatrix?.(); }
        el("info").textContent = `${active} · ${[size.x, size.z, size.y].map((v) => Number(v.toPrecision(3))).join(" × ")} m · grid ${Number(step.toPrecision(2))} m`;
      };
      // (drawn by the page's loop while this window shows: the asset, into its view's own rectangle of the canvas)
      const draw = () => {
        const now = performance.now(), dt = turnedAt ? Math.min(0.1, (now - turnedAt) / 1000) : 0; turnedAt = now;
        if (orbiting) { orbit.yaw = MATUMI.viewOrbitAlone(orbit.yaw, dt); place(); }
        if (blowing) for (const w of winds) w.update(dt * gust);
        // (its waters' and its sky's time; its sky's dome about the eye)
        mine.time += dt;
        for (const w of mine.waters) w.material.setUniform(0, mine.time);
        for (const o of mine.oceans) o.material.setUniform(0, mine.time);
        if (skyB) { skyB.time += dt; skyB.material.setUniform(skyB.at, skyB.time); skyB.mesh.position.copy(cam.position); skyB.mesh.scale.setScalar((cam.far * 0.9) / skyB.radius); }
        const v = el("view").getBoundingClientRect(), c = canvas.getBoundingClientRect(), k = canvas.width / Math.max(c.width, 1);
        const x = Math.round((v.left - c.left) * k), w = Math.round(v.width * k), h = Math.round(v.height * k), yTop = Math.round((v.top - c.top) * k);
        cam.aspect = w / Math.max(h, 1); cam.updateProjectionMatrix();
        const tone = [renderer.toneMapping, renderer.toneMappingExposure];
        [renderer.toneMapping, renderer.toneMappingExposure] = toneB;
        const y = Y_DOWN ? yTop : canvas.height - yTop - h;
        renderer.setViewport(x / k, y / k, w / k, h / k); renderer.setScissor(x / k, y / k, w / k, h / k); renderer.setScissorTest(true);
        renderer.render(scene3, cam);
        renderer.setScissorTest(false); renderer.setViewport(0, 0, canvas.width / k, canvas.height / k);
        [renderer.toneMapping, renderer.toneMappingExposure] = tone;
        if (shell0.classList.contains("waiting")) shell0.classList.remove("waiting");
      };
      { const v = el("view"); let at = null;
        const fingers = new Map(); let spread = 0;
        const spreadNow = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
        v.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) return; e.preventDefault(); getSelection()?.removeAllRanges(); fingers.set(e.pointerId, [e.clientX, e.clientY]); if (fingers.size === 2) spread = spreadNow(); at = [e.clientX, e.clientY, e.button === 2 || e.shiftKey]; v.setPointerCapture(e.pointerId); });
        v.addEventListener("pointermove", (e) => {
          if (fingers.has(e.pointerId)) fingers.set(e.pointerId, [e.clientX, e.clientY]);
          if (fingers.size === 2) { const now = spreadNow(); orbit.far = MATUMI.viewOrbitPinched(orbit.far, spread, now); place(); spread = now; return; }
          if (!at) return; const dx = e.clientX - at[0], dy = e.clientY - at[1]; at[0] = e.clientX; at[1] = e.clientY;
          if (at[2]) orbit.target.fromArray(MATUMI.viewOrbitSlid(orbit.target.toArray(), orbit.yaw, orbit.far, v.clientHeight, dx, dy));
          else [orbit.yaw, orbit.pitch] = MATUMI.viewOrbitTurned(orbit.yaw, orbit.pitch, dx, dy);
          place();
        });
        for (const ev of ["pointerup", "pointercancel"]) v.addEventListener(ev, (e) => { fingers.delete(e.pointerId); spread = 0; at = null; });
        v.addEventListener("wheel", (e) => { e.preventDefault(); orbit.far = MATUMI.viewOrbitWheel(orbit.far, e.deltaY, e.ctrlKey); place(); }, { passive: false });
        v.addEventListener("contextmenu", (e) => e.preventDefault());
        v.addEventListener("dblclick", fit);
      }
      const button = (into, word, title, f) => { const b = document.createElement("button"); b.type = "button"; b.textContent = word; if (title) b.title = title; b.addEventListener("click", () => Promise.resolve(f(b)).catch((e) => fault(e.message ?? String(e)))); into.append(b); return b; };
      const fault = (text) => { el("fault").hidden = !text; el("fault").textContent = text ?? ""; };
      const u8 = (b) => (b instanceof Uint8Array ? b : new Uint8Array(b));
      // (the core's own pictures of an asset: which it can make, by what the core says of it — as its playground
      // chooses them; each made when asked, a card in the foot)
      const PICTURES = (x, entry) => [["quad_png", "4-View"], ["lookdev6_png", "Lookdev"],
        ...(/^world_/.test(entry.species ?? "") ? [["street_air_png", "Street & Air"], ["weather_fjord_png", "Four Weathers"]] : []),
        ...(x?.impostor_savings_pct != null ? [["impostor_albedo_png", "Impostor Albedo"], ["impostor_normal_png", "Impostor Normal"], ["impostor_depth_png", "Impostor Depth"]] : []),
        ...(x?.terrain_relief_m != null ? [["terrain_diag_png", "Terrain"]] : []), ...(x?.eco_instances != null ? [["eco_map_png", "Ecology"]] : []), ...(x?.snow_covered_pct != null ? [["snow_diag_png", "Snow"]] : []),
        ...(x?.cloud_mlp_macs != null ? [["clouds_png", "Clouds"]] : []), ...(x?.water_coverage_pct != null ? [["water_diag_png", "Water"]] : []), ...(x?.wind_max_sway_m != null ? [["wind_sheet_png", "Wind"]] : [])];
      const card = (label, bytes) => {
        const c = document.createElement("figure"); c.className = "model-card";
        const img = document.createElement("img"); img.alt = label; if (bytes) img.src = URL.createObjectURL(new Blob([bytes], { type: "image/png" }));
        const cap = document.createElement("figcaption"); cap.textContent = bytes ? `${label} (${(bytes.byteLength / 1024).toFixed(1)} KB)` : `${label}: the core is making it…`;
        c.append(img, cap); el("gallery").prepend(c); return c;
      };
      const showFoot = (f = foot) => {
        foot = f;
        for (const b of el("tabs").children) b.setAttribute("aria-selected", String(b.dataset.foot === f));
        el("pictures").hidden = f !== "pictures"; el("said").hidden = f === "pictures";
        if (f === "pictures") {
          const entry = assets.find((a) => a.name === active) ?? {};
          el("picks").innerHTML = ""; 
          for (const [fmt, word] of active ? PICTURES(seen, entry) : []) button(el("picks"), `+ ${word}`, `the core's own picture: ${fmt}`, async () => { const of = active, wait = card(`${of}: ${fmt}`, null); try { const bytes = await picture(of, fmt); wait.remove(); card(`${of}: ${fmt}`, bytes); } catch (e) { wait.remove(); throw e; } });
          return;
        }
        el("said").textContent = f === "asset" ? (seen ? JSON.stringify(seen, null, 1).slice(0, 12000) : "choose an asset at the left") : f === "scripts" ? (scripts.length ? scripts.map((x, i) => `# script ${i + 1}\n${x.trim()}`).join("\n\n") : "no script yet") : said || "an empty scene";
      };
      // (the asset's meshes as lines, or as they are: each material told, and its mesh made again with it)
      let wired = false, skyHas = false, look = "mesh", lookOf = null, smartHas = false;
      const wire = () => held?.traverse((o) => { if (!o.isMesh || !o.material) return; for (const m of Array.isArray(o.material) ? o.material : [o.material]) { m.wireframe = wired; m._w?.setWireframe?.(wired); m.needsUpdate = true; } });
      // (the chosen asset put in the view: its mesh, or — one its pipe gave wind — its skin, its bones and their sway)
      // (an asset made what is drawn: its mesh — one its pipe gave wind, its skin, its bones and their sway; a land's
      // ground and its sea, a water, as the world draws them — with what the core says of it, and its sky where it
      // has one of its own)
      const kindOf = (entry) => (entry.terrain_relief_m != null || /^world_/.test(entry.species ?? "") ? "land" : entry.water_coverage_pct != null || /water/.test(entry.species ?? "") ? "water" : entry.cloud_mlp_macs != null ? "sky" : entry.eco_instances != null ? "growth" : "thing");
      const skyOf = async (name) => { try { const d = JSON.parse(new TextDecoder().decode(u8(await call("exportBytes", [name, "sky_json", "three_js"])))); return d?.sun?.light_direction_target ? d : null; } catch { return null; } };
      // (what grows on a land or in a growth, where the core placed plants: each drawn as its species — its impostor's
      // cards, as the kit's world composer draws a forest, or, a species with none, its lightest mesh)
      const plantsB = async (doc, sink) => {
        const group = new Group(); group.name = "plants";
        const of = new Map(); for (const i of doc.instances) { if (!of.has(i.species)) of.set(i.species, []); of.get(i.species).push(i); }
        const placeOf = (i) => i.position ?? i.position_m, said = { plants: doc.instances.length, species: {}, skipped: {} };
        const m = new Matrix4(), q = new Quaternion(), up = new Vector3(0, 1, 0), at = new Vector3(), sc = new Vector3();
        for (const [species, list] of of) {
          const mean = list.reduce((a, i) => a + (i.height_m ?? 1), 0) / list.length;
          let made; try { made = { ...(await speciesOf(species, mean)), mean }; } catch (e) { said.skipped[species] = String(e?.message ?? e).slice(0, 120); continue; }
          if (made.impostor) { group.add(...impostorsOf(made, list, placeOf, sink)); said.species[species] = { plants: list.length, as: "impostor" }; continue; }
          const level = made.far ?? made.mid ?? made.near;
          level.obj.traverse((o) => {
            if (!o.isMesh) return;
            const mesh = new InstancedMesh(o.geometry, o.material, list.length);
            list.forEach((i, n) => { const p = placeOf(i), k = (i.height_m ?? mean) / made.height; q.setFromAxisAngle(up, ((i.yaw_deg ?? 0) * Math.PI) / 180); m.compose(at.set(p[0], p[1], p[2]), q, sc.set(k, k, k)).multiply(o.matrixWorld); mesh.setMatrixAt(n, m); });
            mesh.instanceMatrix.needsUpdate = true; mesh.frustumCulled = false; mesh.castShadow = false; mesh.receiveShadow = true; group.add(mesh);
          });
          said.species[species] = { plants: list.length, as: "mesh", tris: level.tris };
        }
        sink.plants = said;
        return group;
      };
      // (an asset seen as its impostor: the one tree's cards, as a forest's are drawn — and as its SmartImposter: its
      // one box, ray-marched)
      const impostorB = async (name, sink) => {
        const c = await core(), about = await c.inspect(name, "impostor");
        const [lut, albedo, normal, glb] = [u8(await c.exportBytes(name, "impostor_tangram_lut")), u8(await c.exportBytes(name, "impostor_albedo_png")), u8(await c.exportBytes(name, "impostor_normal_png")), u8(await c.exportBytes(name, "glb"))];
        const imp = { radius: about.bounds_radius ?? 7.2, crop: about.crop_aspect ?? [0.72, 1.0], side: about.grid_side ?? 8, lut: Float32Array.from(lut, (b) => b / 255), albedo: await textureOf(albedo, true), normal: await textureOf(normal, false) };
        if (!imp.albedo || !imp.normal || lut.length !== 6 * 896 * 4) throw new Error(`"${name}" has no impostor the page can draw`);
        const box = new Box3().setFromObject(await scenery(glb)), h = Math.max(box.max.y - box.min.y, 0.01);
        const obj = new Group(); obj.add(...impostorsOf({ mean: h, height: h, impostor: imp }, [{ position: [0, box.min.y, 0], height_m: h, yaw_deg: 0, id: 1 }], (i) => i.position, sink));
        obj.userData.fitBox = box; sink.impostor = { side: imp.side, radius: imp.radius };
        return obj;
      };
      const smartB = async (name, sink) => {
        const c = await core(), manifest = new TextDecoder().decode(u8(await c.exportBytes(name, "smart_impostor_json")));
        const [albedo, normal, depth] = await Promise.all(["albedo", "normal", "depth"].map(async (k) => textureOf(u8(await c.exportBytes(name, `smart_impostor_${k}_png`)), false)));
        if (!albedo || !normal || !depth) throw new Error(`"${name}" has no SmartImposter the page can draw`);
        const [sx, sy, sz, cx, cy, cz] = MATUMI.kitSmartBox(manifest);
        const material = new ShaderMaterial({ fragment: MATUMI.kitSmartFragment(), uniforms: MATUMI.kitSmart(manifest, sink.sky, sink.day, 0, 0, 0, 0, 1, albedo.image.width, albedo.image.height), maps: [albedo, normal, depth], side: BackSide });
        const box = new Mesh(new BoxGeometry(sx, sy, sz), material); box.position.set(cx, cy, cz); box.frustumCulled = false; box.castShadow = false; box.receiveShadow = false;
        const obj = new Group(); obj.add(box); obj.userData.fitBox = new Box3().setFromCenterAndSize(new Vector3(cx, cy, cz), new Vector3(sx, sy, sz)); sink.smart = { box: [sx, sy, sz].map((v) => Math.round(v * 100) / 100) };
        return obj;
      };
      const build = async (name, sink, as = "mesh") => {
        const c = await core(), entry = assets.find((a) => a.name === name) ?? {}, kind = kindOf(entry);
        let summary = null, obj = null, mixer = null, bytes = null;
        try { const x = await c.inspect(name, "summary"); summary = x?.summary ?? x; } catch { summary = null; }
        if (as === "impostor") return { obj: await impostorB(name, sink), mixer: null, summary, kind };
        if (as === "smart") return { obj: await smartB(name, sink), mixer: null, summary, kind };
        if (summary?.wind_max_sway_m != null) { try { bytes = await c.exportBytes(name, "wind_glb"); } catch { bytes = null; } }
        if (bytes) {
          const g = u8(bytes), gltf = await loader.parseAsync(g.buffer.slice(g.byteOffset, g.byteOffset + g.byteLength), "");
          obj = plasmaOf(glassOf(gltf.scene));
          if (gltf.animations?.length) { mixer = new AnimationMixer(obj); mixer.clipAction(gltf.animations[0]).play(); }
        } else {
          const glb = u8(await c.exportBytes(name, "glb"));
          obj = await scenery(glb);
          if (kind === "land") {
            let heights = null, splat = null;
            try { const t = await c.inspect(name, "terrain"), raw = u8(await c.exportBytes(name, "height_r16")); const [lo, hi] = t.elevation_range_m, n = t.grid[0], u = new Uint16Array(raw.buffer, raw.byteOffset, raw.byteLength >> 1); if (u.length === n * t.grid[1] && n === t.grid[1]) heights = { n, cell: t.cell_size_m, origin: t.origin_xy_m, metres: Float32Array.from(u, (v) => lo + (v / 65535) * (hi - lo)) }; } catch { heights = null; }
            try { splat = u8(await c.exportBytes(name, "splat_png")); } catch { splat = null; }
            try { await groundOfLand(obj, glb, { splat, kind: String(entry.species ?? summary?.species ?? "") }, sink); } catch (e) { sink.ground = { error: String(e?.message ?? e) }; }
            try { oceanOf(obj, heights, sink); } catch (e) { sink.ocean = { error: String(e?.message ?? e) }; }
          }
          if (kind === "water") { try { await waterOf(obj, glb, sink); } catch (e) { sink.water = { error: String(e?.message ?? e) }; } }
          if (kind === "land" || kind === "growth") {
            let doc = null; try { doc = JSON.parse(new TextDecoder().decode(u8(await c.exportBytes(name, "instances_json", "three_js")))); } catch { doc = null; }
            if (doc?.instances?.length) try {
              const plants = await plantsB(doc, sink), both = new Group();
              // (a growth's own mesh is a stand-in shape for each plant, and a biome land holds copies of its nearest
              // plants: neither is drawn beside the plants themselves)
              if (kind === "land") { shade(obj, false); const g = groundOf(obj); for (const o of g.rest) o.visible = false; both.add(obj); }
              both.add(plants); obj = both; obj.userData.shaded = true;
            } catch (e) { sink.plants = { error: String(e?.message ?? e) }; }
          }
        }
        if (!obj.userData.shaded) shade(obj, kind === "thing" || kind === "growth");
        return { obj, mixer, summary, kind };
      };
      // (the chosen asset put in the view — or, the whole scene asked for, every asset of it together: a land with
      // its water, its cliffs, its snow, what grows on it, under its sky)
      const select = async (name, { refit = true } = {}) => {
        const turnNow = ++turn;
        active = name ?? null;
        for (const x of el("assets").children) x.setAttribute("aria-selected", String(x.dataset.asset === active));
        let obj = null, mixers = [], summary = null, sky = null;
        const sink = { waters: [], oceans: [], get sky() { return mine.sky; }, get day() { return mine.day; }, get time() { return mine.time; } };
        if (active) {
          const names = whole ? assets.map((a) => a.name) : [active];
          // (the scene's light first — its sky, or the day's — then what is drawn by it)
          for (const n of whole ? [active, ...names.filter((n) => n !== active)] : names) { sky = await skyOf(n); if (sky) break; }
          if (active !== lookOf) { look = "mesh"; lookOf = active; try { await call("exportBytes", [active, "smart_impostor_json", ""]); smartHas = true; } catch { smartHas = false; } }
          if (turnNow !== turn) return;
          if (sky && skyOn) skyLight(sky); else dayLight();
          const group = names.length > 1 ? new Group() : null;
          for (const n of names) {
            // (a sky's own mesh is a sheet of clouds for a picture: in the whole scene, the sky is the dome)
            if (group && kindOf(assets.find((a) => a.name === n) ?? {}) === "sky") continue;
            let made; try { made = await build(n, sink, group ? "mesh" : look); } catch (e) { if (!group) { if (look !== "mesh") { look = "mesh"; made = await build(n, sink); } else throw e; } else continue; }
            if (turnNow !== turn) return;
            if (made.mixer) mixers.push(made.mixer);
            if (n === active) summary = made.summary;
            if (group) group.add(made.obj); else obj = made.obj;
          }
          if (group) obj = group;
        }
        // (a later choice made while this one was being made: this one is let go)
        if (turnNow !== turn) return;
        if (held) scene3.remove(held);
        held = obj; winds = mixers; seen = summary; mine.waters = sink.waters; mine.oceans = sink.oceans; skyHas = !!sky;
        if (!held) dayLight();
        { const b = el("sky"); if (b) { b.disabled = !skyHas; b.setAttribute("aria-selected", String(!!skyB)); } }
        { const w = el("wind"); if (w) w.hidden = !winds.length; }
        // (the looks an asset has: its mesh always; its impostor and its SmartImposter where the core baked them)
        { const has = { mesh: true, impostor: !whole && seen?.impostor_savings_pct != null, smart: !whole && smartHas };
          for (const b of el("looks")?.children ?? []) { b.disabled = !has[b.dataset.look]; b.setAttribute("aria-selected", String(b.dataset.look === look)); } }
        if (held) { scene3.add(held); if (wired) wire(); }
        if (refit || !held) fit(); else sunStands();
        showFoot();
        world.biome = { assets: assets.map((a) => a.name), active, whole, scripts: scripts.length, wind: winds.length > 0, sky: !!skyB, day, ground: sink.ground ?? null, ocean: sink.ocean ?? null, water: sink.water ?? null, plants: sink.plants ?? null, look, impostor: sink.impostor ?? null, smart: sink.smart ?? null };
      };
      const refresh = async ({ pick = null, refit = true } = {}) => {
        assets = (await call("inspect", [null, "list"])).assets ?? [];
        const next = pick && assets.some((a) => a.name === pick) ? pick : assets.some((a) => a.name === active) ? active : assets[0]?.name ?? null;
        el("count").textContent = String(assets.length);
        el("assets").innerHTML = assets.map((a) => `<li data-asset="${esc(a.name)}" aria-selected="${a.name === next}"><b>${esc(a.name)}</b><small>${esc(a.species ?? "")}</small></li>`).join("");
        await select(next, { refit });
      };
      // (the scene is the conversation's: its scripts, joined, kept with it — the window opened again begins with it)
      const keep = () => { const now = scripts.join("\n"); if (now !== scenes.biome) { scenes.biome = now; scenes.kept(); } };
      const evaluate = async (script, { reset = false } = {}) => {
        const c = await core(), t0 = performance.now();
        if (reset) { await c.reset(); scripts = []; }
        scripts.push(script); keep();
        let rep;
        try { rep = await c.eval(script); }
        catch (e) { fault(String(e.message ?? e)); await refresh().catch(() => {}); throw e; }
        fault(""); took = `${Math.round(performance.now() - t0)} ms`;
        said = `evaluated in ${took}\n${JSON.stringify(rep, null, 1).slice(0, 12000)}`;
        await refresh({ pick: rep?.changed?.[0]?.name ?? null });
        return rep;
      };
      // (the core's own renders that take a minute or more, made by a second core of their own, given the scene's
      // scripts: the scene's core stays free for everything else)
      const SLOW = new Set(["street_air_png", "weather_fjord_png"]);
      const picture = async (name, format) => {
        if (!SLOW.has(format)) return u8(await call("exportBytes", [name, format, ""]));
        const side = await rootcauseCore("dashboard pictures");
        await side.reset(); for (const x of scripts) await side.eval(x);
        return u8(await side.exportBytes(name, format, ""));
      };
      const give = (bytes, name) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([bytes])); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 30000); };
      const names = () => assets.map((a) => a.name).join(", ") || "none";
      // (the presets: the core's playground's own scenes, as written — one taken is the editor's script, evaluated
      // as a new scene)
      const PRESETS = JSON.parse(MATUMI.rootcausePresets?.() ?? "[]");
      const takePreset = async (name) => { const x = PRESETS.find((q) => q.name === name); if (!x) throw new Error(`no preset "${name}" (${PRESETS.map((q) => q.name).join(", ")})`); await open(); el("script").value = x.script; return evaluate(x.script, { reset: true }); };
      // (its controls, made once, when the window is first shown)
      const open = () => opened ??= (async () => {
        chip("rootcause", "wait");
        { const b = button(el("views"), "Auto-Orbit", "", (b) => { orbiting = !orbiting; b.setAttribute("aria-pressed", String(orbiting)); }); b.id = "biome-orbit"; b.setAttribute("aria-pressed", "false"); }
        { const b = button(el("views"), "Wireframe", "the asset's mesh as lines", (b) => { wired = !wired; b.setAttribute("aria-pressed", String(wired)); wire(); }); b.id = "biome-wire"; b.setAttribute("aria-pressed", "false"); }
        button(el("views"), "Reset View", "the view fitted to the asset again", () => fit()).id = "biome-reset";
        // (how the asset is drawn: its mesh, its impostor's cards, its SmartImposter's one box)
        { const looks = document.createElement("span"); looks.id = "biome-looks"; looks.className = "model-wind"; looks.setAttribute("role", "tablist"); el("views").append(looks);
          for (const [k, word, about] of [["mesh", "Mesh", "the asset's own mesh"], ["impostor", "Impostor", "the asset as its impostor: the cards a forest is drawn with from afar"], ["smart", "Smart", "the asset as its SmartImposter: one box, ray-marched"]]) { const b = button(looks, word, about, () => { look = k; return select(active, { refit: false }); }); b.dataset.look = k; b.setAttribute("role", "tab"); b.disabled = k !== "mesh"; b.setAttribute("aria-selected", String(k === "mesh")); } }
        { const b = button(el("views"), "Whole Scene", "every asset of the scene together: a land with its water, its cliffs, its snow, what grows on it, under its sky", (b) => { whole = !whole; b.setAttribute("aria-pressed", String(whole)); return select(active); }); b.id = "biome-whole"; b.setAttribute("aria-pressed", "false"); }
        // (an asset that sways: its wind stopped and started, and how fast it blows)
        { const w = document.createElement("span"); w.id = "biome-wind"; w.className = "model-wind"; w.hidden = true; el("views").append(w);
          const b = button(w, "Wind", "the wind: blowing, or held still", (b) => { blowing = !blowing; b.setAttribute("aria-pressed", String(blowing)); }); b.setAttribute("aria-pressed", "true");
          const r = Object.assign(document.createElement("input"), { type: "range", min: "0.1", max: "3", step: "0.1", value: "1", title: "how fast the wind blows" }); r.addEventListener("input", () => { gust = Number(r.value); }); w.append(r); }
        // (the day's light, at the right: one chosen is the scene's light, in place of a sky of the asset's own)
        { const days = document.createElement("span"); days.id = "biome-days"; days.className = "model-days"; days.setAttribute("role", "tablist"); el("views").append(days);
          for (const [k, d] of Object.entries(DAYS)) { const b = button(days, d.word, `the scene's light: ${d.word.toLowerCase()}`, () => { skyOn = false; dayLight(k); }); b.dataset.day = k; b.setAttribute("role", "tab"); b.setAttribute("aria-selected", String(k === day)); }
          const b = button(days, "Sky", "the asset's own sky, where it has one", () => { skyOn = true; return select(active, { refit: false }); }); b.id = "biome-sky"; }
        for (const [f, word] of [["said", "Observation"], ["pictures", "Pictures"], ["asset", "Asset"], ["scripts", "Scripts"]]) { const b = button(el("tabs"), word, "", () => showFoot(f)); b.dataset.foot = f; b.setAttribute("role", "tab"); }
        // (its bar, as sculta's window has it: the left and the bottom windows shown and hidden, the presets, a new
        // scene, a scene taken from a file and given as one — each an icon; the windows sized by their edges; what
        // is chosen kept)
        const ICON = {
          left: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M9.5 4.5v15"/><path d="M5.6 8h1.8M5.6 11h1.8" />',
          bottom: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 14.5h17"/>',
          new: '<path d="M13.5 3.5h-7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-9z"/><path d="M13.5 3.5v6h6M12 12.5v5M9.5 15h5"/>',
          upload: '<path d="M12 15.5v-11M7.5 8.5 12 4l4.5 4.5M4.5 15.5v3a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3"/>',
          download: '<path d="M12 4v11M7.5 11 12 15.5 16.5 11M4.5 15.5v3a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3"/>',
          presets: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2"/>',
        };
        const icon = (word, title, f) => { const b = button(el("tools"), "", title, f); b.className = "icon-btn"; b.setAttribute("aria-label", word); b.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICON[word]}</svg>`; return b; };
        const kept = (k, v) => (v === undefined ? localStorage.getItem(`matumi.biome.${k}`) : localStorage.setItem(`matumi.biome.${k}`, v));
        for (const name of ["left", "bottom"]) {
          const narrow = () => matchMedia("(max-width: 720px)").matches;
          const set = (on, b) => { shell0.classList.toggle(`no-${name}`, !on); b.setAttribute("aria-pressed", String(on)); b.title = `${name} window: ${on ? "shown" : "hidden"}`; if (!narrow()) kept(name, on ? "shown" : "hidden"); };
          const b = icon(name, "", (b) => set(shell0.classList.contains(`no-${name}`), b)); b.dataset.window = name;
          set(narrow() ? false : kept(name) !== "hidden", b);
          if (name === "left") document.addEventListener("pointerdown", (e) => { if (narrow() && !shell0.hidden && !shell0.classList.contains("no-left") && !e.target.closest(".model-left") && !e.target.closest('[data-window="left"]')) set(false, b); }, true);
        }
        {
          const pop = document.createElement("div"); pop.className = "presets-pop"; pop.id = "biome-presets"; pop.hidden = true;
          pop.innerHTML = `<h3>Presets</h3><ul>${PRESETS.map((x, i) => `<li data-i="${i}" data-name="${esc(x.name)}"><b>${esc(x.title)}</b><span>${esc(x.about)}</span></li>`).join("")}</ul>`;
          shell0.append(pop);
          // (the studio, under the presets: a biome world or a planet's tile made from a few choices — the core's
          // own reckoning of its script; the sheet closes when one is made)
          { const S = JSON.parse(MATUMI.biomeStudio()), opts = (list, first) => list.map(([v, w]) => `<option value="${esc(v)}"${v === first ? " selected" : ""}>${esc(w)}</option>`).join(""), num = (id, [min, max, step, first]) => `<input id="biome-${id}" type="number" min="${min}" max="${max}" step="${step}" value="${first}">`;
            const st = document.createElement("div"); st.className = "studio"; st.id = "biome-studio";
            st.innerHTML = `<h3>Studio</h3><label>Biome <select id="biome-kind">${opts(S.biomes, "05_temperate_conifer")}</select></label><label>Desert <select id="biome-desert">${opts(S.deserts, "scrub")}</select></label><label>Weather <select id="biome-weather">${opts(S.weathers, "fair")}</select></label><label>Snow <input id="biome-snow" type="range" min="0" max="1" step="0.05" value="0"></label><button type="button" id="biome-make-world">Biome World</button><label>Lat ${num("lat", S.planet.lat)}</label><label>Lon ${num("lon", S.planet.lon)}</label><label>Elev ${num("elev", S.planet.elev)}</label><button type="button" id="biome-make-tile">Planet Tile</button>`;
            pop.append(st);
            const made = (script) => { pop.hidden = true; $("biome-presets-button")?.setAttribute("aria-pressed", "false"); el("script").value = script; evaluate(script, { reset: true }).catch(() => {}); };
            st.querySelector("#biome-make-world").addEventListener("click", () => made(MATUMI.biomeWorldScript($("biome-kind").value, $("biome-desert").value, $("biome-weather").value, Number($("biome-snow").value))));
            st.querySelector("#biome-make-tile").addEventListener("click", () => made(MATUMI.planetTileScript(Number($("biome-lat").value) || 0, Number($("biome-lon").value) || 0, Number($("biome-elev").value) || 0, $("biome-weather").value)));
            for (const x of st.querySelectorAll("select, input")) x.addEventListener("keydown", (e) => e.stopPropagation()); }
          const b = icon("presets", "", (b) => {
            pop.hidden = !pop.hidden; b.setAttribute("aria-pressed", String(!pop.hidden));
            const r = b.getBoundingClientRect(); pop.style.left = `${Math.round(r.left)}px`; pop.style.top = `${Math.round(r.bottom + 6)}px`;
          });
          b.id = "biome-presets-button"; b.setAttribute("aria-pressed", "false");
          const shut = () => { pop.hidden = true; b.setAttribute("aria-pressed", "false"); };
          pop.addEventListener("click", (e) => { const li = e.target.closest("li"); if (!li) return; shut(); takePreset(PRESETS[Number(li.dataset.i)].name).catch(() => {}); });
          document.addEventListener("pointerdown", (e) => { if (!pop.hidden && !pop.contains(e.target) && !b.contains(e.target)) shut(); });
          document.addEventListener("keydown", (e) => { if (e.key === "Escape") shut(); });
        }
        icon("new", "a new scene: the scene emptied", () => { el("script").value = BIOME_EMPTY; return evaluate(BIOME_EMPTY, { reset: true }); });
        // (the core's own undo and redo of the scene, at the bar's right)
        { const u = document.createElement("span"); u.className = "model-undo"; el("tools").parentElement.append(u);
          for (const op of ["undo", "redo"]) { const b = button(u, op[0].toUpperCase() + op.slice(1), `${op} the scene's last change`, async () => { said = JSON.stringify(await call("tx", [op]), null, 1); await refresh(); }); b.id = `biome-${op}`; } }
        const file = Object.assign(document.createElement("input"), { type: "file", accept: ".rcp,.txt,text/plain", hidden: true }); el("tools").append(file);
        file.addEventListener("change", async () => { const f = file.files[0]; file.value = ""; if (!f) return; const text = await f.text(); el("script").value = text; await evaluate(text, { reset: true }).catch(() => {}); });
        icon("upload", "upload: a Pipe script's file, evaluated as a new scene", () => file.click());
        icon("download", "download the scene: its scripts, as one Pipe script (.rcp)", () => give(new TextEncoder().encode(scripts.join("\n")), "scene.rcp"));
        const edge = (id, prop, size) => {
          const e = el(id); if (/^\d+px$/.test(kept(`${prop}.size`) ?? "")) shell0.style.setProperty(`--m${prop}`, kept(`${prop}.size`));
          e.addEventListener("pointerdown", (down) => {
            down.preventDefault(); e.setPointerCapture(down.pointerId); shell0.classList.add("edging");
            const move = (m) => { const px = `${Math.round(size(m))}px`; shell0.style.setProperty(`--m${prop}`, px); kept(`${prop}.size`, px); };
            e.addEventListener("pointermove", move);
            e.addEventListener("pointerup", () => { e.removeEventListener("pointermove", move); shell0.classList.remove("edging"); }, { once: true });
          });
        };
        edge("edge-left", "left", (m) => Math.max(220, Math.min(m.clientX - shell0.getBoundingClientRect().left, shell0.clientWidth * 0.4)));
        edge("edge-bottom", "bottom", (m) => Math.max(90, Math.min(shell0.getBoundingClientRect().bottom - m.clientY, (shell0.clientHeight - 44) * 0.4)));
        for (const [f, word, ext] of [["glb", ".glb", "glb"], ["quad_png", "4-View .png", "png"], ["lookdev6_png", "Lookdev .png", "png"]]) button(el("exports"), word, `the chosen asset as ${f}`, async () => { if (!active) throw new Error("the scene is empty"); give(await picture(active, f), `${active}_${f.replace(/_png$/, "")}.${ext}`); });
        el("eval").addEventListener("click", () => evaluate(el("script").value).catch(() => {}));
        el("script").addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); el("eval").click(); } e.stopPropagation(); });
        el("assets").addEventListener("click", (e) => { const li = e.target.closest("li"); if (li) select(li.dataset.asset).catch((x) => fault(x.message ?? String(x))); });
        await core();
        // (the scene that was here when the page was left, made again; else a new, empty one)
        const was = scenes.biome;
        if (was.trim() && was.trim() !== BIOME_EMPTY.trim()) { el("script").value = was; await evaluate(was, { reset: true }).catch(() => {}); }
        else { el("script").value = BIOME_EMPTY; await refresh(); }
        chip("rootcause", "on"); window.matumiCores?.show();
      })();
      const TEXT = /_(json|csv|wgsl|glsl|hlsl|msl|gdshader)$|^sky_shader$/;
      /// Her verbs on the dashboard: eval, tx, inspect, export, place. Gives { answer, note, png? }.
      async function run(verb, p = {}) {
        if (verb === "eval") {
          await dash.show("rootcause");
          const before = p.reset ? new Map() : new Map(assets.map((a) => [a.name, a.geometry_hash]));
          el("script").value = p.script;
          await evaluate(p.script, { reset: !!p.reset });
          const changed = assets.filter((a) => before.get(a.name) !== a.geometry_hash);
          return { note: changed.map((a) => a.name).join(", ") || "nothing changed", answer: `evaluated in ${took}. changed: ${JSON.stringify(changed)}\nassets in the dashboard's scene: ${names()}` };
        }
        if (verb === "tx") {
          await open();
          const told = await call("tx", [p.op]);
          if (p.op === "undo" || p.op === "redo") await refresh();
          return { note: p.op, answer: `${JSON.stringify(told)}\nassets in the dashboard's scene: ${names()}` };
        }
        if (verb === "inspect") {
          const WHOLE = ["species", "spec", "gbnf", "materials", "jolteon", "list"];
          return { answer: JSON.stringify(await call("inspect", [WHOLE.includes(p.detail) ? null : p.of ?? null, p.detail === "growth" && Number.isInteger(p.year) ? `growth/${p.year}` : p.detail])) };
        }
        if (verb === "export") {
          await open();
          let bytes;
          try { bytes = await picture(p.of, p.format); }
          catch (e) { throw new Error(`${e.message} (assets in the dashboard's scene: ${names()})`); }
          const note = `${p.of}: ${p.format}`, size = `${(bytes.byteLength / 1024).toFixed(1)} KB`;
          if (p.save) { const ext = p.format.match(/_(png|json|csv|wgsl|glsl|hlsl|msl|gdshader|exr|r16|rcsi|glb)$/)?.[1] ?? (p.format === "glb" ? "glb" : "bin"); give(bytes, `${p.of}_${p.format.replace(new RegExp(`_${ext}$`), "")}.${ext}`); }
          const saved = p.save ? "; given to the visitor as a download" : "";
          if (p.format.endsWith("_png")) { if (dash.shown === "rootcause") card(`${note} (asked by her)`, bytes); return { note, png: bytes, answer: `${note}: a picture, ${size}${saved}` }; }
          if (TEXT.test(p.format)) return { note, answer: `${note} (${size}${saved}):\n${new TextDecoder().decode(bytes)}` };
          return { note, answer: `${note}: ${size} of binary data${saved}` };
        }
        if (verb === "place") {
          await open();
          const list = (await call("inspect", [null, "list"])).assets ?? [], asset = list.find((a) => a.name === p.of);
          if (!asset) throw new Error(`no asset "${p.of}" in the dashboard's scene (${list.map((a) => a.name).join(", ") || "none"})`);
          let expr = null, head = "";
          for (const script of [...scripts].reverse()) {
            const lines = script.split("\n"), at = lines.findIndex((l) => new RegExp(`(^|;)\\s*${p.of}\\s*=(?!=)`).test(l));
            if (at < 0) continue;
            const first = lines[at].slice(lines[at].search(new RegExp(`(^|;)\\s*${p.of}\\s*=(?!=)`))).replace(/^;/, "").replace(new RegExp(`^\\s*${p.of}\\s*=\\s*`), "");
            const more = []; for (let i = at + 1; i < lines.length && /^\s*\|/.test(lines[i]); i++) more.push(lines[i]);
            expr = [first, ...more].join("\n").replace(/;\s*$/, "");
            head = [...script.matchAll(/\b(units|seed)\s*\([^)]*\)/g)].map((m) => m[0]).join("; ");
            break;
          }
          if (!expr) throw new Error(`the scene's scripts do not bind "${p.of}" (it was made before this page noted them: evaluate it again)`);
          const kind = asset.terrain_relief_m != null || /^world_/.test(asset.species ?? "") ? "a land" : asset.water_coverage_pct != null ? "a water" : asset.cloud_mlp_macs != null ? "a sky" : asset.eco_instances != null ? "a growth" : asset.snow_covered_pct != null ? "a snow" : "thing";
          // (a preset as it is — the scene's one script a preset's own, nothing changed: said, so its thing stands
          // in the world solid at once)
          const one = scripts.length === 1 ? scripts[0].trim() : null, preset = !!one && PRESETS.some((x) => String(x.script ?? "").trim() === one);
          return { kind, pipe: `${head ? `${head};\n` : ""}${kind === "thing" ? p.name : p.of} = ${expr}`, preset };
        }
        throw new Error(`the dashboard has no verb "${verb}"`);
      }
      /// Another conversation's scene taken: its script evaluated as a new scene, or a new, empty one where it has none.
      async function adopt(script) {
        if (!opened) return;
        const text = (script ?? "").trim() ? script : BIOME_EMPTY;
        try { await opened; el("script").value = text; await evaluate(text, { reset: true }); } catch { /* (its window not ready: it opens with the scene) */ }
      }
      return { open, run, draw, fit, evaluate, select, adopt, call, takePreset, presets: () => PRESETS.map((x) => x.name), scripts: () => [...scripts], get assets() { return assets.map((a) => a.name); }, get active() { return active; } };
    })();
    window.matumiBiome = biome;
    // Sculta's dashboard: the modelling scene — a session of the core's worker that lasts — shown in the main window
    // under the "model" tab. Its 3D view is the page's own canvas, drawn by the page's renderer (the scene's .glb, as
    // the core means it); its other views are the core's own pictures (quad, front, back, right, left, top, iso) and
    // its engineering drawing. Its left window: a script, the parts with their measures, the steps taken, undo and
    // checkpoints, the exports. Its foot: what the core said, its lint and contacts, a part's features. The scene's
    // steps — the scripts that changed it, in order — are a thing's pipe when the scene is put into the world.
    const model = (() => {
      const S = "dash", el = (id) => $(`model-${id}`);
      const call = async (method, ...args) => (await coreOf("sculta")).call(method, S, ...args);
      let steps = [], marks = new Map(), parts = {}, picked = null, view = "3d", foot = "said", said = "", linted = null, opened = null;
      // (the 3D view: a scene of its own, lit by a room; a view that turns about the model)
      const scene3 = new Scene(), cam = new PerspectiveCamera(40, 1, 0.01, 5000), orbit = { target: new Vector3(0, 0.5, 0), yaw: 0.7, pitch: 0.45, far: 6 };
      scene3.background = new Color(0x0b0f14);
      scene3.add(new HemisphereLight(new Color(0xffffff), new Color(0x30343c), 0.3));
      { const sun = new DirectionalLight(new Color(0xffffff), 1.1); sun.position.set(4, 8, 5); scene3.add(sun); }
      scene3.environmentIntensity = 0.45;
      const MODEL_Y_DOWN = params.get("modely") === "down";
      let room = null, held = null, floor = null;
      const layFloor = (size) => {
        if (floor) scene3.remove(floor);
        // (a floor some twice the model across, in steps of a round size, its middle under the model's)
        const n = 20, step = MATUMI.viewFloorRound(size), h = (n * step) / 2, p = [];
        for (let i = 0; i <= n; i++) { const a = -h + i * step; p.push(a, 0, -h, a, 0, h, -h, 0, a, h, 0, a); }
        const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(new Float32Array(p), 3));
        floor = new LineSegments(g, new LineBasicMaterial({ color: new Color(0x2a3342), toneMapped: false })); floor.frustumCulled = false; scene3.add(floor);
        return step;
      };
      const place = () => {
        // (where its eye is and how deep it sees: the core's reckoning)
        const [x, y, z, near, deep] = MATUMI.viewOrbitEye(orbit.target.toArray(), orbit.yaw, orbit.pitch, orbit.far);
        cam.position.set(x, y, z); cam.lookAt(orbit.target); cam.near = near; cam.far = deep; cam.updateProjectionMatrix();
      };
      const fit = () => {
        if (!held) { orbit.target.set(0, 0, 0); orbit.far = 3.6; layFloor(0.4); floor.position.set(0, 0, 0); return place(); }
        const b = new Box3().setFromObject(held), size = b.getSize(new Vector3()), r = Math.max(size.x, size.y, size.z, 0.001);
        // (as far as shows the whole of it: its box's half-diagonal, by the view's angle, and a margin)
        b.getCenter(orbit.target); orbit.far = MATUMI.viewOrbitWhole(size.toArray(), cam.fov); const step = layFloor(r); floor.position.set(orbit.target.x, 0, orbit.target.z); place();
        el("info").textContent = `${Object.keys(parts).length} part${Object.keys(parts).length === 1 ? "" : "s"} · ${[size.x, size.z, size.y].map((v) => Number(v.toPrecision(3))).join(" × ")} · grid ${step}`;
      };
      // (drawn by the page's loop while this window shows: the model's scene, in a plain light of its own)
      // (?modelglass=glass: the model window's glass thin, nothing bent — as it was)
      const MODEL_GLASS = new URLSearchParams(location.search).get("modelglass") || GLASS;
      const glassIn = (root) => { let any = false; root.traverse((o) => { if (o.isMesh && o.material?.transmission > 0) any = true; }); return any; };
      let lens = null, orbiting = false, turnedAt = 0, made = false; const shell0 = $("model");
      const draw = () => {
        if (view !== "3d") return;
        { const now = performance.now(); if (orbiting && turnedAt) { orbit.yaw = MATUMI.viewOrbitAlone(orbit.yaw, (now - turnedAt) / 1000); place(); } turnedAt = now; }
        room ??= new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture; scene3.environment = room;
        // (drawn into its view's own rectangle of the canvas — not the whole canvas, which the windows lie over — so
        // the model and its grid are in the middle of what is seen)
        const v = el("view").getBoundingClientRect(), c = canvas.getBoundingClientRect(), k = canvas.width / Math.max(c.width, 1);
        const x = Math.round((v.left - c.left) * k), w = Math.round(v.width * k), h = Math.round(v.height * k), yTop = Math.round((v.top - c.top) * k);
        cam.aspect = w / Math.max(h, 1); cam.updateProjectionMatrix();
        const tone = [renderer.toneMapping, renderer.toneMappingExposure];
        renderer.toneMapping = 0; renderer.toneMappingExposure = 1;
        const y = MODEL_Y_DOWN ? yTop : canvas.height - yTop - h;
        // (a scene with glass that bends: drawn whole into a picture of the view's own size — the bending glass reads
        // a capture of all it draws into, and drawn straight into a part of the canvas it read the wrong place of it —
        // and the picture then laid in the view's rectangle)
        const bends = MODEL_GLASS !== "glass" && w > 0 && h > 0 && held && glassIn(held);
        if (bends) {
          if (!lens || lens.w !== w || lens.h !== h) {
            lens?.target.dispose?.();
            const target = new WebGLRenderTarget(w, h), flat = new Scene();
            const sheet = new Mesh(new PlaneGeometry(2, 2), new MeshBasicMaterial({ map: target.texture, toneMapped: false, depthTest: false, depthWrite: false })); sheet.frustumCulled = false; flat.add(sheet);
            lens = { target, flat, eye: new OrthographicCamera(-1, 1, 1, -1, 0, 1), w, h };
          }
          renderer.setRenderTarget(lens.target); renderer.setViewport(0, 0, w / k, h / k); renderer.render(scene3, cam); renderer.setRenderTarget(null);
        }
        renderer.setViewport(x / k, y / k, w / k, h / k); renderer.setScissor(x / k, y / k, w / k, h / k); renderer.setScissorTest(true);
        if (bends) renderer.render(lens.flat, lens.eye); else renderer.render(scene3, cam);
        renderer.setScissorTest(false); renderer.setViewport(0, 0, canvas.width / k, canvas.height / k);
        [renderer.toneMapping, renderer.toneMappingExposure] = tone;
        if (shell0.classList.contains("waiting")) shell0.classList.remove("waiting");
      };
      { const v = el("view"); let at = null;
        // (two fingers on the view: their spread comes near or goes away — a pinch; one finger or the mouse turns)
        const fingers = new Map(); let spread = 0;
        const spreadNow = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
        v.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) return; e.preventDefault(); getSelection()?.removeAllRanges(); fingers.set(e.pointerId, [e.clientX, e.clientY]); if (fingers.size === 2) spread = spreadNow(); at = [e.clientX, e.clientY, e.button === 2 || e.shiftKey]; v.setPointerCapture(e.pointerId); });
        v.addEventListener("pointermove", (e) => {
          if (fingers.has(e.pointerId)) fingers.set(e.pointerId, [e.clientX, e.clientY]);
          if (fingers.size === 2) { const now = spreadNow(); orbit.far = MATUMI.viewOrbitPinched(orbit.far, spread, now); place(); spread = now; return; }
          if (!at) return; const dx = e.clientX - at[0], dy = e.clientY - at[1]; at[0] = e.clientX; at[1] = e.clientY;
          if (at[2]) orbit.target.fromArray(MATUMI.viewOrbitSlid(orbit.target.toArray(), orbit.yaw, orbit.far, v.clientHeight, dx, dy));
          else [orbit.yaw, orbit.pitch] = MATUMI.viewOrbitTurned(orbit.yaw, orbit.pitch, dx, dy);
          place();
        });
        for (const ev of ["pointerup", "pointercancel"]) v.addEventListener(ev, (e) => { fingers.delete(e.pointerId); spread = 0; at = null; });
        // (the wheel comes near; a pinch on a trackpad is the wheel with the control key held, in small steps: ten
        // times a notch's part, so a pinch comes near as far as a hand expects)
        v.addEventListener("wheel", (e) => { e.preventDefault(); orbit.far = MATUMI.viewOrbitWheel(orbit.far, e.deltaY, e.ctrlKey); place(); }, { passive: false });
        v.addEventListener("contextmenu", (e) => e.preventDefault());
        v.addEventListener("dblclick", fit);
      }
      const button = (into, word, title, f) => { const b = document.createElement("button"); b.type = "button"; b.textContent = word; if (title) b.title = title; b.addEventListener("click", () => Promise.resolve(f(b)).catch((e) => fault(e.message ?? String(e)))); into.append(b); return b; };
      const fault = (text) => { el("fault").hidden = !text; el("fault").textContent = text ?? ""; };
      const VIEWS = ["3d", "quad", "front", "back", "right", "left", "top", "iso", "drawing"];
      const showView = async (v) => {
        view = v;
        for (const b of el("views").children) b.setAttribute("aria-selected", String(b.dataset.view === v));
        const img = el("picture");
        if (v !== "3d" && orbiting) { orbiting = false; el("orbit")?.setAttribute("aria-pressed", "false"); }
        if (v === "3d") { img.hidden = true; return; }
        if (!Object.keys(parts).length) { img.hidden = true; view = "3d"; for (const b of el("views").children) b.setAttribute("aria-selected", String(b.dataset.view === "3d")); return; }
        // (the core's own picture of the scene — its drawing, a dimensioned SVG in three views)
        const blob = v === "drawing" ? new Blob([await call("exportSceneSvg")], { type: "image/svg+xml" }) : new Blob([await call("exportViewPngBytes", { scene: true, size: 900, view: v })], { type: "image/png" });
        if (img.src.startsWith("blob:")) URL.revokeObjectURL(img.src);
        img.src = URL.createObjectURL(blob); img.hidden = false;
      };
      const showFoot = async (f = foot) => {
        foot = f;
        for (const b of el("tabs").children) b.setAttribute("aria-selected", String(b.dataset.foot === f));
        let text = said || "an empty scene";
        if (f === "lint") text = linted ? `${linted.text}${linted.contacts?.length ? `\n\ncontacts:\n${linted.contacts.map((c) => `${c.a} <-> ${c.b}: ${c.kind}, ${Number(c.min_distance).toPrecision(3)} apart`).join("\n")}` : ""}` : "no lint yet";
        if (f === "part") text = picked && parts[picked] ? `${await call("inspectPart", picked)}\n\nfeatures:\n${JSON.stringify((await call("features", picked)).features ?? {}, null, 1).slice(0, 6000)}` : "choose a part at the left";
        if (f === "steps") text = steps.length ? steps.map((x, i) => `# step ${i + 1}\n${x.trim()}`).join("\n\n") : "no step yet";
        el("said").textContent = text;
      };
      // (the scene as it is now, shown: its parts, its 3D view, its lint, what is stale)
      const refresh = async ({ refit = false } = {}) => {
        const seen = await call("inspect"); parts = seen.parts ?? {};
        if (picked && !parts[picked]) picked = null;
        el("count").textContent = String(Object.keys(parts).length); el("steps").textContent = String(steps.length);
        el("parts").innerHTML = Object.entries(parts).map(([n, p]) => `<li data-part="${esc(n)}" aria-selected="${n === picked}"><b>${esc(n)}</b><small class="${p.watertight && !p.non_manifold_edges ? "ok" : "bad"}">${p.watertight && !p.non_manifold_edges ? "closed" : "OPEN"}</small><small>${(p.size ?? []).map((v) => Number(Number(v).toPrecision(3))).join(" × ")}</small><small>${p.tris} tris</small></li>`).join("");
        const had = !!held;
        if (held) { scene3.remove(held); held = null; }
        // (the view fitted to a new scene in the same turn that it is put in the view: no frame draws the new scene
        // from where the view stood for the last one — a preset taken was seen huge and off its middle for a moment)
        if (Object.keys(parts).length) { held = await scenery(await call("exportSceneBytes", "glb"), MODEL_GLASS); scene3.add(held); if (refit || !had) fit(); }
        try { linted = Object.keys(parts).length ? await call("lint") : null; } catch { linted = null; }
        if (!held && (refit || !had)) fit(); else if (held && !(refit || !had)) { const b = new Box3().setFromObject(held), z = b.getSize(new Vector3()); el("info").textContent = `${Object.keys(parts).length} parts · ${[z.x, z.z, z.y].map((v) => Number(v.toPrecision(3))).join(" × ")}`; }
        if (view !== "3d") await showView(view);
        await showFoot();
        world.model = { parts: Object.keys(parts), steps: steps.length, view, lint: linted?.clean ?? null };
        // (the scene is the conversation's: its steps, as one script, kept with it)
        if (made) { const now = steps.join("\n"); if (now !== scenes.model) { scenes.model = now; scenes.kept(); } }
      };
      const evaluate = async (script, { reset = false, strict = true, unit, dialect } = {}) => {
        if (reset) { await call("tx", "reset", ""); steps = []; marks.clear(); }
        const before = (await call("syncStatus")).rev;
        let obs;
        try { obs = await call("eval", script, { strict, ...(unit ? { unit } : {}), ...(dialect ? { dialect } : {}) }); }
        catch (e) { fault(String(e.message ?? e)); if (reset) await refresh({ refit: true }); throw e; }
        fault("");
        // (a script that changed the scene is a step of it; one that only asked is not)
        if ((await call("syncStatus")).rev !== before) steps.push(dialect === "compact" ? script : script);
        said = obs.text ?? "";
        await refresh({ refit: reset });
        return obs;
      };
      const state = async (op, tag = "default") => {
        const text = await call("tx", op, tag);
        if (op === "checkpoint") marks.set(tag, steps.length);
        if (op === "rollback") { if (!marks.has(tag)) throw new Error(`no checkpoint "${tag}"`); steps.length = Math.min(steps.length, marks.get(tag)); }
        if (op === "undo" && /^OK/.test(text)) steps.pop();
        if (op === "reset") { steps = []; marks.clear(); }
        said = text; fault("");
        await refresh({ refit: op === "reset" });
        return text;
      };
      const MIME = { png: "image/png", svg: "image/svg+xml", glb: "model/gltf-binary", obj: "text/plain", stl: "model/stl", "3mf": "model/3mf", step: "model/step" };
      const exported = async ({ format, part = "", view: v = "quad", size = 512 }) => {
        if (!Object.keys(parts).length) throw new Error("the scene is empty");
        if (part && !parts[part]) throw new Error(`no part "${part}" (the scene has: ${Object.keys(parts).join(", ")})`);
        if (format === "png") return call("exportViewPngBytes", { part, scene: !part, size, view: v });
        if (format === "svg") return part ? call("exportBytes", "svg", { part }) : new TextEncoder().encode(await call("exportSceneSvg"));
        return part ? call("exportBytes", format, { part }) : call("exportSceneBytes", format);
      };
      const give = (bytes, name, format) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([bytes], { type: MIME[format] ?? "application/octet-stream" })); a.download = `${name}.${format}`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 30000); };
      // (its controls, made once, when the window is first shown)
      const open = () => opened ??= (async () => {
        chip("sculta", "wait");
        // (Auto-Orbit, at the left of 3D: the view turned slowly around the scene while it is on — a press of a
        // picture's view puts it off, a drag still turns the view by hand)
        { const b = button(el("views"), "Auto-Orbit", "", (b) => { orbiting = !orbiting; b.setAttribute("aria-pressed", String(orbiting)); if (orbiting && view !== "3d") showView("3d"); }); b.id = "model-orbit"; b.setAttribute("aria-pressed", "false"); }
        for (const v of VIEWS) { const b = button(el("views"), v === "3d" ? "3D" : v === "iso" ? "ISO" : v[0].toUpperCase() + v.slice(1), v === "3d" ? "the scene in 3D: drag to turn, shift + drag to slide, the wheel to come near" : v === "drawing" ? "the core's engineering drawing" : `the core's own picture: ${v}`, () => showView(v)); b.dataset.view = v; b.setAttribute("role", "tab"); }
        for (const [f, word] of [["said", "Observation"], ["lint", "Lint & Contacts"], ["part", "Part"], ["steps", "Steps"]]) { const b = button(el("tabs"), word, "", () => showFoot(f)); b.dataset.foot = f; b.setAttribute("role", "tab"); }
        // (its bar, as rootcause's dashboard has it: the left and the bottom windows shown and hidden, a new scene,
        // a scene taken from a file and given as one — each an icon; the windows sized by their edges, the view never
        // less than 60% of the width and the height; what is chosen kept)
        const ICON = {
          left: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M9.5 4.5v15"/><path d="M5.6 8h1.8M5.6 11h1.8" />',
          bottom: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 14.5h17"/>',
          new: '<path d="M13.5 3.5h-7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-9z"/><path d="M13.5 3.5v6h6M12 12.5v5M9.5 15h5"/>',
          upload: '<path d="M12 15.5v-11M7.5 8.5 12 4l4.5 4.5M4.5 15.5v3a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3"/>',
          download: '<path d="M12 4v11M7.5 11 12 15.5 16.5 11M4.5 15.5v3a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3"/>',
          presets: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2"/>',
        };
        const icon = (word, title, f) => { const b = button(el("tools"), "", title, f); b.className = "icon-btn"; b.setAttribute("aria-label", word); b.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICON[word]}</svg>`; return b; };
        const shell = $("model"), kept = (k, v) => (v === undefined ? localStorage.getItem(`matumi.model.${k}`) : localStorage.setItem(`matumi.model.${k}`, v));
        for (const name of ["left", "bottom"]) {
          // (a narrow screen: both windows hidden at first, and what is chosen there not kept; the left window is
          // drawn over the view, and a press elsewhere draws it back)
          const narrow = () => matchMedia("(max-width: 720px)").matches;
          const set = (on, b) => { shell.classList.toggle(`no-${name}`, !on); b.setAttribute("aria-pressed", String(on)); b.title = `${name} window: ${on ? "shown" : "hidden"}`; if (!narrow()) kept(name, on ? "shown" : "hidden"); };
          const b = icon(name, "", (b) => set(shell.classList.contains(`no-${name}`), b)); b.dataset.window = name;
          set(narrow() ? false : kept(name) !== "hidden", b);
          if (name === "left") document.addEventListener("pointerdown", (e) => { if (narrow() && !shell.hidden && !shell.classList.contains("no-left") && !e.target.closest(".model-left") && !e.target.closest('[data-window="left"]')) set(false, b); }, true);
        }
        // (the presets, as the biome window has its own: the same icon in the same place, a sheet it opens — the
        // core's made recipes, one for each family of the language. One taken is the editor's script, evaluated as
        // a new scene. The sheet closes when one is taken, on Escape, or when the page is pressed elsewhere.)
        {
          const list = JSON.parse(MATUMI.scultaPresets());
          const pop = document.createElement("div"); pop.className = "presets-pop"; pop.id = "model-presets"; pop.hidden = true;
          pop.innerHTML = `<h3>Presets</h3><ul>${list.map((p, i) => `<li data-i="${i}" data-name="${esc(p.name)}"><b>${esc(p.title)}</b><span>${esc(p.about)}</span></li>`).join("")}</ul>`;
          shell.append(pop);
          const b = icon("presets", "", (b) => {
            pop.hidden = !pop.hidden; b.setAttribute("aria-pressed", String(!pop.hidden));
            const r = b.getBoundingClientRect(); pop.style.left = `${Math.round(r.left)}px`; pop.style.top = `${Math.round(r.bottom + 6)}px`;
          });
          b.id = "model-presets-button"; b.setAttribute("aria-pressed", "false");
          const shut = () => { pop.hidden = true; b.setAttribute("aria-pressed", "false"); };
          pop.addEventListener("click", (e) => { const li = e.target.closest("li"); if (!li) return; shut(); takePreset(list[Number(li.dataset.i)].name).catch(() => {}); });
          document.addEventListener("pointerdown", (e) => { if (!pop.hidden && !pop.contains(e.target) && !b.contains(e.target)) shut(); });
          document.addEventListener("keydown", (e) => { if (e.key === "Escape") shut(); });
        }
        icon("new", "a new scene: the scene emptied", () => state("reset").then(() => { el("script").value = ""; }));
        const file = Object.assign(document.createElement("input"), { type: "file", accept: ".sculta,.txt,text/plain,.glb,.obj,.stl", hidden: true }); el("tools").append(file);
        file.addEventListener("change", async () => { const f = file.files[0]; file.value = ""; if (!f) return; if (/\.(glb|obj|stl)$/i.test(f.name)) return bringIn(f.name, new Uint8Array(await f.arrayBuffer())).catch((e) => note(`sculta: ${String(e?.message ?? e)}`, "bad")); const text = await f.text(); el("script").value = text; await evaluate(text, { reset: true, strict: el("strict").checked }).catch(() => {}); });
        icon("upload", "upload: a Pipe script's file, evaluated as a new scene — or a mesh (.glb, .obj, .stl), brought into this scene as a part to work on", () => file.click());
        icon("download", "download the scene: its steps, as one Pipe script (.sculta)", () => give(new TextEncoder().encode(steps.join("\n")), "scene", "sculta"));
        const edge = (id, prop, size) => {
          const e = el(id); if (/^\d+px$/.test(kept(`${prop}.size`) ?? "")) shell.style.setProperty(`--m${prop}`, kept(`${prop}.size`));
          e.addEventListener("pointerdown", (down) => {
            down.preventDefault(); e.setPointerCapture(down.pointerId); shell.classList.add("edging");
            const move = (m) => { const px = `${Math.round(size(m))}px`; shell.style.setProperty(`--m${prop}`, px); kept(`${prop}.size`, px); };
            e.addEventListener("pointermove", move);
            e.addEventListener("pointerup", () => { e.removeEventListener("pointermove", move); shell.classList.remove("edging"); }, { once: true });
          });
        };
        edge("edge-left", "left", (m) => Math.max(220, Math.min(m.clientX - shell.getBoundingClientRect().left, shell.clientWidth * 0.4)));
        edge("edge-bottom", "bottom", (m) => Math.max(90, Math.min(shell.getBoundingClientRect().bottom - m.clientY, (shell.clientHeight - 44) * 0.4)));
        // (the scene's steps taken back, kept and gone back to: at the bar's right, as the biome window's undo and redo)
        { const u = document.createElement("span"); u.className = "model-undo"; u.id = "model-state"; el("tools").parentElement.append(u);
          button(u, "Undo", "take back the last step", () => state("undo")).id = "model-undo";
          button(u, "Checkpoint", "save the scene as it is", () => state("checkpoint")).id = "model-checkpoint";
          button(u, "Rollback", "back to the checkpoint", () => state("rollback")).id = "model-rollback"; }
        for (const f of ["glb", "obj", "stl", "3mf", "step", "svg", "png"]) button(el("exports"), `.${f}`, `the ${picked ? "chosen part" : "scene"} as .${f}`, async () => give(await exported({ format: f, part: picked ?? "" }), picked ?? "scene", f));
        el("eval").addEventListener("click", () => evaluate(el("script").value, { strict: el("strict").checked }).catch(() => {}));
        el("script").addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); el("eval").click(); } e.stopPropagation(); });
        el("parts").addEventListener("click", (e) => { const li = e.target.closest("li"); if (!li) return; picked = picked === li.dataset.part ? null : li.dataset.part; for (const x of el("parts").children) x.setAttribute("aria-selected", String(x.dataset.part === picked)); showFoot("part"); });
        await coreOf("sculta");
        // (the scene that was here when the page was left, made again — where the core holds none: its steps, kept)
        { const kept = scenes.model;
          if (kept.trim() && !steps.length && !Object.keys((await call("inspect")).parts ?? {}).length) { el("script").value = kept; await evaluate(kept, { reset: true, strict: false }).catch(() => {}); } }
        made = true;
        await showView("3d"); await refresh({ refit: true });
        chip("sculta", "on");
      })();
      /// Her verbs on the dashboard: show, eval, inspect, tx, export, place. Gives { answer, note, png? }.
      async function run(verb, p = {}) {
        if (verb === "show") { await dash.show(p.window); return { answer: `the main window shows ${p.window === "world" ? "the world" : "sculta's dashboard"}`, note: p.window }; }
        if (verb === "eval") {
          await dash.show("sculta"); el("script").value = p.script;
          const obs = await evaluate(p.script, { reset: !!p.reset, strict: p.strict !== false, unit: p.unit, dialect: p.dialect });
          return { note: `${Object.keys(parts).length} part${Object.keys(parts).length === 1 ? "" : "s"}`, answer: `${obs.text}${obs.boolean_approximate ? "\nSCULTA_BOOLEAN_APPROXIMATE: a boolean was shifted to succeed; look at the result" : ""}${linted && !linted.clean ? `\n${linted.text}` : ""}` };
        }
        await open();
        if (verb === "inspect") {
          const d = p.detail ?? (p.topic ? "topic" : p.part ? "part" : "scene"), need = () => { if (!p.part) throw new Error(`give the part (the scene has: ${Object.keys(parts).join(", ") || "none"})`); return p.part; };
          const answer = d === "topic" ? await (await coreOf("sculta")).call("specTopic", "", p.topic ?? "scene")
            : d === "part" ? await call("inspectPart", need())
            : d === "invariants" ? JSON.stringify(await call("invariants", need()))
            : d === "features" ? JSON.stringify(await call("features", need()))
            : d === "lint" ? JSON.stringify(await call("lint"))
            : d === "sync" ? (await call("syncStatus")).text
            : (await call("inspect")).text;
          return { note: d, answer: String(answer) };
        }
        if (verb === "tx") return { note: p.op, answer: `${await state(p.op, p.tag || "default")}\nsteps of the scene: ${steps.length}` };
        if (verb === "export") {
          const bytes = await exported(p), name = p.part || "scene", note = `${name}: ${p.format}${p.format === "png" ? ` (${p.view ?? "quad"})` : ""}`, size = `${(bytes.byteLength / 1024).toFixed(1)} KB`;
          if (p.save) give(bytes, name, p.format);
          const saved = p.save ? "; given to the visitor as a download" : "";
          if (p.format === "png") { await call("markRendered"); return { note, png: new Uint8Array(bytes), answer: `${note}: a picture, ${size}${saved}` }; }
          if (p.format === "svg" || p.format === "obj" || p.format === "step") return { note, answer: `${note} (${size}${saved}):\n${new TextDecoder().decode(bytes).slice(0, 6000)}` };
          return { note, answer: `${note}: ${size} of binary data${saved}` };
        }
        if (verb === "place") {
          if (!steps.length || !Object.keys(parts).length) throw new Error("the dashboard's scene is empty: model something first (sculta eval)");
          // (a preset as it is — its script, nothing changed: said, so it stands in the world solid at once, no
          // sketch to agree to)
          const now = steps.join("\n").trim(), preset = JSON.parse(MATUMI.scultaPresets()).some((x) => x.script.trim() === now);
          return { kind: "thing", pipe: steps.join("\n"), preset };
        }
        throw new Error(`sculta's dashboard has no verb "${verb}"`);
      }
      /// A mesh's file brought into the scene: kept under its file's name, loaded as a part named by it, the scene
      /// as it was beside it. The part is the scene's as any other: measured, cut, joined, given a material.
      async function bringIn(fileName, bytes) {
        const asset = fileName.replace(/[^A-Za-z0-9._-]/g, "_"), stem = asset.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9_]/g, "_").replace(/^(?=[0-9])/, "m_") || "mesh";
        let part = stem; for (let n = 2; part in parts; n++) part = `${stem}_${n}`;
        await (await coreOf("sculta")).bring(asset, bytes);
        const line = `${part} = load("${asset}")`;
        el("script").value = line;
        return evaluate(line, { strict: false });
      }
      /// A preset taken, by its name: its script in the editor, evaluated as a new scene.
      async function takePreset(name) {
        const p = JSON.parse(MATUMI.scultaPresets()).find((x) => x.name === name);
        if (!p) throw new Error(`sculta has no preset "${name}"`);
        el("script").value = p.script;
        return evaluate(p.script, { reset: true, strict: el("strict").checked });
      }
      /// Another conversation's scene taken: its script made as the scene, or the scene emptied where it has none.
      async function adopt(script) {
        if (!made || (script ?? "").trim() === steps.join("\n").trim()) return;
        if ((script ?? "").trim()) { el("script").value = script; await evaluate(script, { reset: true, strict: false }).catch(() => {}); }
        else { await state("reset").catch(() => {}); el("script").value = ""; }
      }
      return { open, run, draw, fit, bringIn, takePreset, adopt, get presets() { return JSON.parse(MATUMI.scultaPresets()).map(({ name, title, about }) => ({ name, title, about })); }, get scene() { return scene3; }, get stuffs() { return stuffsOf(scene3); }, get steps() { return [...steps]; }, get parts() { return parts; }, get view() { return view; }, showView, evaluate };
    })();
    window.matumiModel = model;
    // (Enter sends; while she answers it does nothing — only the button stops her)
    // (the chat lets go of the keys by itself: five seconds with nothing typed, and the keys are the world's again)
    { let idle = null; const arm = () => { clearTimeout(idle); idle = setTimeout(() => { if (document.activeElement === saidBox) saidBox.blur(); }, 5000); };
      for (const ev of ["focus", "input", "keydown", "compositionupdate"]) saidBox.addEventListener(ev, arm);
      saidBox.addEventListener("blur", () => clearTimeout(idle)); }
    saidBox.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!busy) $("say").requestSubmit(); } });
    // the avatar's voice (mouth.js): where its models are here (copied in by hand), each sentence it says is spoken
    // aloud and its mouth moved in the sound's own time; where they are not, it mouths its words silently. Loaded
    // once the world stands; its button, by the words' field, silences it (kept in this browser)
    // the turn's state, one for the whole page, so that all that depends on it keeps step: idle; hearing (the
    // visitor is speaking); thinking (the brain asked, no word of its answer yet, or working between its words);
    // speaking (its words coming, or its voice still sounding). It follows from four facts, each set where it
    // happens: the ear hears speech; a turn is being answered; words of the answer wait to be said or are being
    // said. On each change: the page marked (main's data-phase, for its look), the avatar's face and stance (a
    // thinking look while it thinks; its talking gesture while it speaks, its rest after), the ear shut but when
    // idle or hearing.
    // (the phase and the face it asks for reckoned by the core; the page marked and her mood given as it says)
    const phase = (() => {
      const p = phaseOf();
      const enter = (to) => {
        document.querySelector("main").dataset.phase = to;
        (world.phases ??= []).push(to);
        world.phase = to;
        if (!avatar) return;
        const mood = p.mood(avatar.state.mood);
        if (mood) avatar.mood(mood);
      };
      world.phase = p.now;
      return {
        get now() { return p.now; },
        set(fact, on) { const to = p.set(fact, !!on); if (to) enter(to); },
      };
    })();
    // (its hands talk only while its voice sounds — not while an answer is awaited or its sound is being made, and not
    // when it has no voice — and keep talking a moment past a pause between sentences, so they do not flap; else it
    // rests, still but for its breath)
    let quiet = null;
    const voiced = (on) => {
      if (!avatar) return;
      const talk = avatar.gestures.find((g) => /^gestic_talk/.test(g)), rest = avatar.gestures.find((g) => /^idle_breathe/.test(g)) ?? avatar.gestures.find((g) => /^idle/.test(g));
      clearTimeout(quiet);
      if (on) { if (talk && avatar.state.gesture === rest) avatar.gesture(talk, 0.5); return; }
      quiet = setTimeout(() => { if (rest && avatar.state.gesture === talk) avatar.gesture(rest, 0.8); }, 1200);
    };
    // (once this tab is in front and its world drawn: what loads heavily waits for it)
    const shownAndDrawn = () => new Promise((done) => {
      const ready = () => document.visibilityState === "visible" && world.ready;
      if (ready()) return done();
      const t = setInterval(() => { if (ready()) { clearInterval(t); done(); } }, 250);
    });
    let voiceLoaded = Promise.resolve();
    const mouth = avatar ? mouthOf({ avatar, told: (state, word) => chip("voice", state, word), sounds: (on) => { phase.set("voicing", on); voiced(on); }, phased: () => voiceShown() }) : null;
    window.matumiMouth = mouth;
    const voiceButton = $("voice");
    // (her voice's button by its state's word: green only while it can speak at once or is speaking — ready,
    // making, speaking; dim and breathing while it is loaded and primed; plain while muted; red where it failed)
    const voiceShown = () => {
      if (!mouth) return;
      const p = mouth.state.phase, live = p === "ready" || p === "making" || p === "speaking", wait = p === "loading" || p === "priming";
      voiceButton.classList.toggle("on", live); voiceButton.classList.toggle("wait", wait); voiceButton.classList.toggle("bad", p === "failed"); voiceButton.classList.remove("off");
      voiceButton.dataset.phase = p;
      voiceButton.title = `voice: ${p === "muted" ? "off" : live ? "on" : wait ? "getting ready" : p}`; voiceButton.setAttribute("aria-pressed", String(p !== "muted"));
    };
    if (mouth) {
      mouth.mute(localStorage.getItem("matumi.voice") === "off");
      voiceShown();
      voiceButton.addEventListener("click", () => { mouth.mute(!mouth.state.muted); localStorage.setItem("matumi.voice", mouth.state.muted ? "off" : "on"); voiceShown(); });
      // (her voice made ready only once this tab is seen and its world drawn: tabs behind others start no threads,
      // a world being drawn shares its moments with nothing; asked to speak before, it is loaded then)
      voiceLoaded = mouth.there().then(async (ok) => { if (!ok) return; voiceButton.hidden = false; await shownAndDrawn(); await mouth.load().catch(() => {}); });
    }
    let busy = false;
    // (a conversation still being opened — a city's thousands taken away, another's drawn — is waited for: what is said
    // meanwhile goes into the conversation it opens, not lost when its chat is laid)
    let opening = Promise.resolve();
    const talk = async (text) => {
      await opening;
      if (busy || !text.trim()) return;
      if (!keyOf() && !own) { askKey(); return; }
      busy = true;
      phase.set("worded", false);
      phase.set("answering", true);
      // (the send button the stop button while she answers)
      stopping = new AbortController();
      sendButton.classList.add("halt");
      sendButton.title = "stop";
      sendButton.setAttribute("aria-label", "Stop");
      // (what it was saying ends where the visitor speaks; its sound's way out woken in this, the visitor's own gesture)
      mouth?.stop();
      if (mouth?.speaks()) mouth.wake();
      line("visitor", esc(text));
      // (its bubble at once: its words fill it as they come, the dots while it works; each sentence,
      // once whole, on its mouth)
      const li = line("avatar thinking", `<span class="words"></span><span class="dots"><i></i><i></i><i></i></span>`);
      const wordsEl = li.querySelector(".words");
      waiting = (secs) => { if (!wordsEl.textContent) wordsEl.textContent = `(${PROVIDERS[brainIs()].name} is busy: asking again in ${secs} s)`; };
      const sentences = sentencesOf();
      // (said as they come: each sentence the moment it is whole — never waiting for the answer's end — and, when a
      // round's words are all there, what is left of them; aloud where it has its voice — the sentence made into
      // sound, its mouth in the sound's time — else mouthed)
      const speakTo = (words, all = false) => {
        const part = sentences.cut(words, all);
        if (!part) return;
        phase.set("worded", true);
        if (!avatar) return;
        if (mouth?.speaks()) mouth.say(part); else avatar.say(part);
      };
      try {
        const { mind, prompt } = await mindOfPage();
        if (!conversation.title) conversation.title = text.slice(0, 80);
        // (how much her brain holds — asked of its service, else what is known of it: a world larger than half of it
        // comes as what is known of it alone)
        const b = own ? null : brainIs(), hk = `${b}\n${keyOf(b ?? undefined)}`;
        if (b && !holds.has(hk)) holds.set(hk, windowOf(b, { key: keyOf(b) }));
        const window = b ? await holds.get(hk) : null;
        const t = await turn({ ask, mind, world: world2, prompt, history, said: text, counted: counts, effort: effortOf(), called: addCall, info: worldInfo, window,
          heard: (w, whole) => { wordsEl.textContent = w; log.scrollTop = log.scrollHeight; speakTo(w, whole); if (whole) phase.set("worded", false); } });
        history = t.history;
        await drawing;
        const words = t.says.join(" ").trim();
        li.className = "avatar";
        li.querySelector(".dots").remove();
        wordsEl.textContent = words || (t.cut ? "" : "…");
        if (t.cut) note("it ran out of room thinking that through: ask for something simpler", "bad");
        // (what she did — read, looked, kept, changed, refused — is in her tool calls' list, not beneath her words)
        const applied = t.tried.filter((x) => x.ok).flatMap((x) => x.plan);
        if (words) speakTo(words, true);
        world.chat = { turns: (world.chat?.turns ?? 0) + 1, applied: (world.chat?.applied ?? 0) + applied.length };
      } catch (e) {
        // (stopped: what she had said kept, said to be cut short; else what went wrong)
        if (e?.name === "AbortError") {
          li.className = "avatar";
          li.querySelector(".dots")?.remove();
          if (!wordsEl.textContent.trim()) li.remove();
          note("stopped", "");
        } else { li.remove(); note(String(e?.message ?? e), "bad"); }
      } finally {
        busy = false;
        stopping = null;
        phase.set("answering", false);
        phase.set("worded", false);
        sendButton.classList.remove("halt");
        sendButton.title = "send";
        sendButton.setAttribute("aria-label", "Send");
        // (her answer's end does not take the keys: they stay where the visitor has them — the world while they walk
        // — and come back to the words' field only where they already were in the chat)
        if ($("chat").contains(document.activeElement)) saidBox.focus();
        keepWorkspace();
      }
    };
    $("say").addEventListener("submit", (e) => {
      e.preventDefault();
      // (while she answers: the button stops her — her request broken off, her voice ended)
      if (busy) { stopping?.abort(); mouth?.stop(); return; }
      const text = saidBox.value; saidBox.value = ""; grow(); talk(text);
    });
    // the visitor heard (ear.js): where the ear's models are here (copied in by hand), its button by the words' field
    // begins and ends the listening — the microphone's sound cut at its pauses, each piece's words put in the field
    // as they are heard; the turn sent when the ear says the speaker has ended, or when no more comes for a moment
    // after a pause. Shut while the avatar speaks or the brain works. (Loaded once the world stands.)
    const micButton = $("mic");
    let sending = null;
    const sendSoon = (ms) => { clearTimeout(sending); sending = setTimeout(() => { if (saidBox.value.trim() && !busy) $("say").requestSubmit(); }, ms); };
    const ear = earOf({
      told: (state, word) => chip("ear", state, word),
      heard: (text, ended) => { saidBox.value = `${saidBox.value.trim()} ${text}`.trim(); grow(); sendSoon(ended ? 0 : 1600); },
      // (speech again: the turn is not over)
      level: (speaking) => { micButton.classList.toggle("hears", speaking); phase.set("hearing", speaking); if (speaking) clearTimeout(sending); },
      shut: () => phase.now === "thinking" || phase.now === "speaking",
    });
    window.matumiEar = ear;
    const micShown = () => { micButton.classList.toggle("on", ear.state.listening); micButton.title = `ear: ${ear.state.listening ? "listening" : "off"}`; micButton.setAttribute("aria-pressed", String(ear.state.listening)); };
    micButton.addEventListener("click", async () => {
      if (ear.state.listening) { ear.stop(); micShown(); return; }
      // (its voice's way out woken in the same gesture: what it answers is heard)
      if (mouth?.speaks()) mouth.wake();
      try { await ear.start(); } catch (e) { note(`the microphone: ${e?.message ?? e}`, "bad"); }
      micShown();
    });
    // (and her ear after her voice: one pool of threads made at a time — the microphone pressed before, loaded then)
    ear.there().then(async (ok) => { if (!ok) return; micButton.hidden = false; await voiceLoaded; await shownAndDrawn(); ear.load().catch(() => {}); });
    // the world saved to a file — its code and the worldlets kept in it: all a world is, its things made again
    // from them wherever it is opened — and one opened from a file: read by the engine, each thing made by its core
    // and drawn, in the place of the world that was; the brain told it was opened (its code comes with what the
    // visitor says next, as always)
    // The workspace's list (its icon, among the view's): every thing and aspect of the world, whichever window made
    // it — the world's own (a worldlet), the biome's (rootcause), the model's (sculta) — each with an eye: pressed,
    // it is hidden in the world, and shown again. What is hidden is kept with the conversation.
    // (a row's words changed in place: the words themselves take the keys, the cursor at their end — no box of the
    // browser's. Enter keeps them, Escape leaves them as they were, the keys' ring lost keeps them. then(words|null))
    const nameInPlace = (span, then) => {
      const was = span.textContent;
      span.contentEditable = "plaintext-only"; if (span.contentEditable !== "plaintext-only") span.contentEditable = "true";
      span.spellcheck = false; span.classList.add("naming-words"); span.focus();
      const sel = getSelection(), range = document.createRange(); range.selectNodeContents(span); range.collapse(false); sel.removeAllRanges(); sel.addRange(range);
      let over = false;
      const end = (keep) => { if (over) return; over = true; span.contentEditable = "false"; span.classList.remove("naming-words"); const words = span.textContent.replace(/\s+/g, " ").trim(); span.textContent = was; then(keep && words && words !== was ? words : null); };
      // (inside a button: a space is a letter here, not the button's press)
      span.addEventListener("keydown", (e) => { e.stopPropagation(); if (e.key === "Enter") { e.preventDefault(); end(true); } else if (e.key === "Escape") { e.preventDefault(); end(false); } else if (e.key === " ") { e.preventDefault(); document.execCommand("insertText", false, " "); } });
      span.addEventListener("keyup", (e) => { e.stopPropagation(); e.preventDefault(); });
      for (const ev of ["click", "pointerdown"]) span.addEventListener(ev, (e) => e.stopPropagation());
      span.addEventListener("blur", () => end(true), { once: true });
    };
    const EYE = { on: '<path d="M2.500 12s3.500-6.500 9.500-6.500 9.500 6.500 9.500 6.500-3.500 6.500-9.500 6.500-9.500-6.500-9.500-6.500z"/><circle cx="12" cy="12" r="2.700"/>', off: '<path d="M4 4l16 16"/><path d="M9.500 5.900a9.300 9.300 0 0 1 2.500-.400c6 0 9.500 6.500 9.500 6.500a15.800 15.800 0 0 1-3 3.800M6.300 7.700a15.600 15.600 0 0 0-3.800 4.300s3.500 6.500 9.500 6.500a9 9 0 0 0 3.600-.800"/>' };
    function listWork() {
      const made = world.made ?? { things: [], aspects: [] };
      const rows = [...(made.aspects ?? []).map((a) => ({ name: a.aspect, by: "biome", what: a.aspect })), ...(made.things ?? []).map((t) => ({ name: t.name, thing: true, by: t.core === "sculta" ? "model" : t.core === "rootcause" ? "biome" : "world", what: t.worldlet || (t.state === "creating" ? "a sketch" : "its own") }))];
      const list = $("work");
      list.innerHTML = rows.length ? "" : `<li class="none">nothing in the world yet</li>`;
      const count = () => { $("work-count").textContent = rows.length ? `${rows.length} worldlet${rows.length === 1 ? "" : "s"} / ${scenes.hidden.size} hidden` : ""; };
      count();
      // (a thing's block in the world's code, by its name: its header to the brace that closes it — a script kept
      // between a heredoc's marks is passed over whole, its own braces not counted)
      const blockOf = (code, name) => {
        const head = new RegExp(`^[ \\t]*[a-z_]+[ \\t]+"${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"[ \\t]*\\{`, "m").exec(code);
        if (!head) return null;
        let i = head.index + head[0].length, depth = 1;
        while (i < code.length && depth > 0) {
          const here = /^<<-?([A-Za-z_][A-Za-z0-9_]*)[^\n]*\n/.exec(code.slice(i));
          if (here) { const end = new RegExp(`^[ \\t]*${here[1]}[ \\t]*$`, "m").exec(code.slice(i + here[0].length)); i += here[0].length + (end ? end.index + end[0].length : 0); continue; }
          if (code[i] === "{") depth++; else if (code[i] === "}") depth--;
          i++;
        }
        return depth ? null : { head: head[0], text: code.slice(head.index, i) };
      };
      const act = async (does) => { if (busy) { note("the workspace is changed once she has answered", "bad"); return false; } const r = await does(); await drawing; if (r?.ok === false) { note(String(r.answer ?? "not done").slice(0, 300), "bad"); return false; } keepWorkspace(); listWork(); return true; };
      for (const r of rows) {
        const li = document.createElement("li"), b = document.createElement("button"), eye = document.createElement("button"), ren = document.createElement("button"), del = document.createElement("button");
        b.type = "button"; b.dataset.name = r.name;
        const icon = (el, cls, label, path) => { el.type = "button"; el.className = cls; el.title = label; el.setAttribute("aria-label", `${label}: ${r.name}`); el.innerHTML = `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">${path}</svg>`; };
        const show = () => {
          const off = scenes.hidden.has(r.name);
          b.classList.toggle("off", off);
          b.innerHTML = `<span>${esc(r.name)}</span><em><small>${esc(r.what)}</small><small class="by">${r.by}</small></em><i>${off ? "hidden" : ""}</i>`;
          icon(eye, "eye", off ? "show it" : "hide it", off ? EYE.off : EYE.on); eye.setAttribute("aria-pressed", String(!off));
        };
        // (as a conversation's row: held down a moment, its hide, its rename and its delete are shown at its right;
        // a click then lets them go. A plain click takes the view to it — before it, looking at it, not over it.)
        let held = null, armed = false, justArmed = false;
        b.addEventListener("pointerdown", () => { held = setTimeout(() => { armed = true; justArmed = true; li.classList.add("armed"); }, 550); });
        for (const ev of ["pointerup", "pointerleave", "pointercancel"]) b.addEventListener(ev, () => clearTimeout(held));
        b.addEventListener("contextmenu", (e) => e.preventDefault());
        b.addEventListener("click", () => {
          if (justArmed) { justArmed = false; return; }
          if (li.classList.contains("naming")) return;
          if (armed) { armed = false; li.classList.remove("armed"); return; }
          $("work-sheet").close();
          const obj = drawn.things.get(r.name) ?? drawn.aspects.get(r.name);
          if (obj) { window.matumiGuy?.leave(); frameOn([obj]); }
        });
        eye.addEventListener("click", () => { hideThing(r.name, !scenes.hidden.has(r.name)); show(); count(); });
        icon(ren, "ren", "rename it", '<path d="M4.500 19.500l1-4 10-10 3 3-10 10z"/><path d="M13.500 7.500l3 3"/>');
        icon(del, "del", "delete it", '<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12M10.500 10.500v5.500M13.500 10.500v5.500"/>');
        // (renamed: its name in the world's code changed, the thing as it was — a name of lower-case letters,
        // digits, _ and -, no other thing's)
        ren.addEventListener("click", () => {
          const span = b.querySelector("span"); if (!span || li.classList.contains("naming")) return;
          li.classList.add("naming");
          nameInPlace(span, async (words) => {
            li.classList.remove("naming", "armed"); armed = false;
            const name = (words ?? "").toLowerCase().replace(/[^a-z0-9_-]+/g, "_").replace(/^_+|_+$/g, "");
            if (!name || name === r.name) { show(); return; }
            if (rows.some((x) => x.name === name)) { note(`the world has a "${name}" already`, "bad"); show(); return; }
            const block = blockOf(world2.text, r.name);
            if (!block) { note(`"${r.name}" is not found in the world's code`, "bad"); show(); return; }
            const was = scenes.hidden.has(r.name);
            if (await act(() => window.matumiBrain.do({ ability: "world", verb: "change", predicate: { replace_this: block.head, replace_with: block.head.replace(`"${r.name}"`, `"${name}"`) } })) && was) { scenes.hidden.delete(r.name); scenes.hidden.add(name); scenes.kept(); }
          });
        });
        // (deleted: its block taken out of the world's code — undone as any change is, by the world's undo)
        del.addEventListener("click", async () => {
          const block = blockOf(world2.text, r.name);
          if (!block) { note(`"${r.name}" is not found in the world's code`, "bad"); return; }
          if (await act(() => window.matumiBrain.do({ ability: "world", verb: "change", predicate: { replace_this: block.text, replace_with: "" } }))) { scenes.hidden.delete(r.name); scenes.kept(); }
        });
        show(); li.append(b, eye, ...(r.thing ? [ren, del] : [])); list.append(li);
      }

      if (!$("work-sheet").open) $("work-sheet").showModal();
      $("work-sheet").focus();
    }
    // (the download: the whole workspace — the world, the biome window's scene, the model window's, what is hidden,
    // and the meshes brought in that the model's scene loads — one file; a world's file of before is opened still)
    // An archive (.zip), written and read here with no library: its files stored as they are (a .glb and a .png are
    // packed already), each with its sum. Read: a file stored, or deflated by another program that packed it again.
    const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return (b) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = t[(c ^ b[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }; })();
    const zipOf = (files) => {
      const enc = new TextEncoder(), parts = [], central = []; let at = 0;
      for (const f of files) {
        const name = enc.encode(f.name), crc = CRC(f.bytes), n = f.bytes.length;
        const h = new DataView(new ArrayBuffer(30)); h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(12, 0x21, true); h.setUint32(14, crc, true); h.setUint32(18, n, true); h.setUint32(22, n, true); h.setUint16(26, name.length, true);
        const c = new DataView(new ArrayBuffer(46)); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(14, 0x21, true); c.setUint32(16, crc, true); c.setUint32(20, n, true); c.setUint32(24, n, true); c.setUint16(28, name.length, true); c.setUint32(42, at, true);
        parts.push(new Uint8Array(h.buffer), name, f.bytes); central.push(new Uint8Array(c.buffer), name); at += 30 + name.length + n;
      }
      const size = central.reduce((m, x) => m + x.length, 0), e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, size, true); e.setUint32(16, at, true);
      return new Blob([...parts, ...central, new Uint8Array(e.buffer)], { type: "application/zip" });
    };
    const unzip = async (bytes) => {
      const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), dec = new TextDecoder(), out = new Map();
      let e = bytes.length - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
      if (e < 0) throw new Error("not an archive (.zip)");
      let at = v.getUint32(e + 16, true);
      for (let i = 0, n = v.getUint16(e + 10, true); i < n; i++) {
        if (v.getUint32(at, true) !== 0x02014b50) break;
        const how = v.getUint16(at + 10, true), packed = v.getUint32(at + 20, true), nameLen = v.getUint16(at + 28, true), extra = v.getUint16(at + 30, true), note = v.getUint16(at + 32, true), local = v.getUint32(at + 42, true);
        const name = dec.decode(bytes.subarray(at + 46, at + 46 + nameLen)), from = local + 30 + v.getUint16(local + 26, true) + v.getUint16(local + 28, true), data = bytes.subarray(from, from + packed);
        if (how === 0) out.set(name, data);
        else if (how === 8) out.set(name, new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()));
        at += 46 + nameLen + extra + note;
      }
      return out;
    };
    // (the download: the conversation whole, one archive — what the page opens again, what a person reads, what
    // another program takes:
    //   workspace.json     the world's code, the biome window's scene, the model window's, what is hidden: opened again here
    //   conversation.json  the conversation turn by turn, as the page keeps it: an archive opened goes on from it
    //   transcript.md      the same for a reader: the visitor's words, her words, each of her calls
    //   pictures/          the pictures she was shown, each a file (the two above name them)
    //   world.glb          the whole world, each thing at its place: for Blender and the like
    //   things/<name>.glb  each thing alone, at its own middle (the first THINGS_OUT of them)
    //   model.glb          the model window's scene
    //   README.txt         what is in it, and what was left out
    // No key is in it. A world's or a workspace's .json of before is opened still.)
    const THINGS_OUT = 200;
    const saveWorld = async () => {
      // (the file's name: the conversation's title, scrubbed — lower case, its letters and digits, a dash between
      // its words — and the time, in seconds: my-first-world-1797550000.zip; "untitled" where it has no title yet)
      const named = (conversation.title || "untitled").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/, "") || "untitled";
      const enc = new TextEncoder(), files = [], left = [];
      const text = (name, t) => files.push({ name, bytes: enc.encode(t) });
      const assets = {};
      try { const st = await openStore(); for (const name of (await st.meta.get("assets")) ?? []) if (scenes.model.includes(`"${name}"`)) { const bytes = await st.meta.get(`asset:${name}`); if (bytes) { let bin = ""; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); assets[name] = btoa(bin); } } } catch { /* (none kept) */ }
      const world1 = world2.bundle(), b = { format: "workspace", version: 1, world: world1, biome: scenes.biome, model: scenes.model, hidden: [...scenes.hidden], assets };
      text("workspace.json", JSON.stringify(b, null, 2) + "\n");
      // (the conversation: its pictures taken out to files, named where they were)
      const pictures = [];
      const lean = (m) => (Array.isArray(m?.content) ? { ...m, content: m.content.map((part) => { const url = part?.image_url?.url; if (part?.type !== "image_url" || !/^data:image\/png;base64,/.test(url ?? "")) return part; const name = `pictures/${String(pictures.length + 1).padStart(3, "0")}.png`; pictures.push({ name, bytes: Uint8Array.from(atob(url.slice(22)), (ch) => ch.charCodeAt(0)) }); return { type: "image_url", image_url: { url: `archive:${name}` } }; }) } : m);
      const turns = history.map(lean);
      text("conversation.json", JSON.stringify({ format: "conversation", version: 1, id: conversation.id, title: conversation.title ?? null, at: conversation.at, saved: Date.now(), history: turns, chat: log.innerHTML, calls: calls.innerHTML, mind: mindKept(), view: { camera: camera.position.toArray(), target: view.target.toArray() }, grid: { scale: gridScale }, info: worldInfo ?? null }, null, 1) + "\n");
      // (and for a reader: who spoke, what was said, what she did — an answer of a call cut where it is long)
      const clipped = (t, n) => (t.length > n ? `${t.slice(0, n)}\n… (${(t.length - n).toLocaleString()} more characters: in conversation.json)` : t);
      const said = (c) => (typeof c === "string" ? c : Array.isArray(c) ? c.map((part) => (part?.type === "text" ? part.text : part?.image_url ? `![a picture she was shown](${String(part.image_url.url).replace(/^archive:/, "")})` : "")).filter(Boolean).join("\n\n") : "");
      const lines = [`# ${conversation.title || "untitled"}`, "", `A conversation with matumi, saved ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC. It holds everything the visitor typed or said aloud: whoever has this file can read it. No key is in it.`, ""];
      for (const m of turns) {
        // (the visitor's own words: what the page told her before them — the world's code, what is known of it —
        // is in conversation.json, not here)
        if (m.role === "user") { const whole = said(m.content), at = whole.lastIndexOf("The visitor says: "); lines.push("## The visitor", "", clipped(at >= 0 ? whole.slice(at + "The visitor says: ".length) : whole, 6000), ""); }
        else if (m.role === "assistant") { const t = said(m.content); if (t.trim()) lines.push("## matumi", "", t, ""); for (const c of m.tool_calls ?? []) { let args = c.function?.arguments ?? ""; try { const a = JSON.parse(args); args = `${a.ability ?? c.function?.name ?? ""} · ${a.verb ?? ""}\n\n\`\`\`json\n${clipped(JSON.stringify(a.predicate ?? a, null, 1), 3000)}\n\`\`\``; } catch { args = `${c.function?.name ?? ""}\n\n${clipped(String(args), 3000)}`; } lines.push(`### She does: ${args}`, ""); } }
        else if (m.role === "tool") lines.push("### It answers", "", "```", clipped(said(m.content), 2500), "```", "");
      }
      text("transcript.md", lines.join("\n"));
      files.push(...pictures);
      // (the world as a mesh: each aspect and thing that is shown, where it stands; then the things alone)
      const shown = [...drawn.aspects.entries(), ...drawn.things.entries()].filter(([name, o]) => o && !scenes.hidden.has(name));
      try { if (shown.length) files.push({ name: "world.glb", bytes: new Uint8Array(new GLTFExporter().parse(shown.map(([, o]) => o), null, null, { binary: true, onlyVisible: false })) }); } catch (e) { left.push(`world.glb: the renderer did not write it (${String(e?.message ?? e).slice(0, 200)})`); }
      const alone = [...drawn.things.entries()].filter(([name, o]) => o && !scenes.hidden.has(name));
      for (const [name, o] of alone.slice(0, THINGS_OUT)) {
        const at = o.position.clone();
        try { o.position.set(0, 0, 0); o.updateMatrixWorld(true); files.push({ name: `things/${name.replace(/[^A-Za-z0-9._-]/g, "_")}.glb`, bytes: new Uint8Array(new GLTFExporter().parse(o, null, null, { binary: true, onlyVisible: false })) }); }
        catch (e) { left.push(`things/${name}.glb: ${String(e?.message ?? e).slice(0, 120)}`); }
        finally { o.position.copy(at); o.updateMatrixWorld(true); }
      }
      if (alone.length > THINGS_OUT) left.push(`things/: the first ${THINGS_OUT} of the world's ${alone.length} things are files of their own; all of them are in world.glb`);
      try { if (scenes.model.trim() && window.matumiModel) { const bytes = await (await coreOf("sculta")).call("exportSceneBytes", "dash", "glb"); if (bytes?.length) files.push({ name: "model.glb", bytes: new Uint8Array(bytes) }); } } catch (e) { left.push(`model.glb: ${String(e?.message ?? e).slice(0, 120)}`); }
      text("README.txt", [`${conversation.title || "untitled"} — a conversation with matumi, saved ${new Date().toISOString()}`, "",
        "workspace.json     the world's code, the biome window's scene, the model window's, what is hidden: matumi opens it again",
        "conversation.json  the conversation turn by turn: matumi goes on from it when this archive is opened",
        "transcript.md      the conversation for a reader", `pictures/          ${pictures.length} picture${pictures.length === 1 ? "" : "s"} she was shown`,
        "world.glb          the whole world, each thing at its place (glTF binary: Blender, File > Import > glTF 2.0)",
        "things/            each thing alone, at its own middle", "model.glb          the model window's scene", "",
        "Not in a mesh: the sky, the water's motion, wind, the grain of a glowing surface — the page draws these.", "No key is in this archive.", ...(left.length ? ["", "Left out:", ...left.map((l) => `- ${l}`)] : [])].join("\n") + "\n");
      const blob = zipOf(files);
      const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `${named}-${Math.floor(Date.now() / 1000)}.zip` });
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
      world.saved = { name: a.download, files: files.map((f) => f.name), bytes: blob.size, left, things: world2.made.things.length, kept: world1.kept.length, biome: scenes.biome.length, model: scenes.model.length, hidden: scenes.hidden.size, assets: Object.keys(assets).length, pictures: pictures.length, turns: turns.length };
      world.savedBlob = blob;
    };
    // (an archive opened: its conversation gone on from, as a conversation of its own — never over one that is
    // here; one with no conversation in it, its workspace opened as a workspace's file is)
    const openArchive = async (bytes, from) => {
      let files;
      try { files = await unzip(bytes); } catch (e) { note(`${from}: ${e.message}`, "bad"); return false; }
      const dec = new TextDecoder(), read = (name) => (files.has(name) ? dec.decode(files.get(name)) : null);
      const ws = read("workspace.json"), cv = read("conversation.json");
      if (!ws) { note(`${from}: no workspace.json in the archive`, "bad"); return false; }
      if (!cv || !store) return openWorld(ws, from);
      let c, w;
      try { c = JSON.parse(cv); w = JSON.parse(ws); } catch { note(`${from}: its conversation or its workspace is not JSON`, "bad"); return false; }
      if (busy) { note("an archive is opened once she has answered", "bad"); return false; }
      const b64 = (u8) => { let bin = ""; for (let i = 0; i < u8.length; i += 0x8000) bin += String.fromCharCode(...u8.subarray(i, i + 0x8000)); return btoa(bin); };
      const full = (m) => (Array.isArray(m?.content) ? { ...m, content: m.content.map((part) => { const u = part?.image_url?.url; const pic = typeof u === "string" && u.startsWith("archive:") ? files.get(u.slice(8)) : null; return pic ? { type: "image_url", image_url: { url: `data:image/png;base64,${b64(pic)}` } } : part; }) } : m);
      for (const [name, data] of Object.entries(w.assets ?? {})) { try { await (await coreOf("sculta")).bring(name, Uint8Array.from(atob(String(data)), (ch) => ch.charCodeAt(0))); } catch { /* (a mesh not taken) */ } }
      const kept = { id: newId(), at: c.at ?? Date.now(), updated: Date.now(), title: c.title ?? null, bundle: w.world ?? w, workspace: { biome: w.biome ?? "", model: w.model ?? "", hidden: w.hidden ?? [] }, info: c.info ?? undefined, chat: c.chat ?? "", calls: c.calls ?? "", history: (c.history ?? []).map(full), mind: c.mind, view: c.view, grid: c.grid };
      keepWorkspace(); mouth?.stop();
      await store.conversations.put(kept).catch(() => {});
      loading.show("reading");
      const ok = await openConversation(kept);
      loading.hide();
      if (ok) { history_.pushState(null, "", addressOf(kept.id)); note(`opened ${from}: the conversation goes on (${kept.history.length} turns of its history, ${world2.made.things.length} thing${world2.made.things.length === 1 ? "" : "s"})`); world.opened = { from, things: world2.made.things.length, archive: true, turns: kept.history.length }; }
      return ok;
    };
    // what is known of the open world beside its code: its .info (worlds/<name>.info — its map, its slice, its landmarks
    // with their places), read when a world is opened or a conversation is, by its file's name; none where there is none
    let worldInfo = null;
    const readInfo = async (file) => {
      const name = String(file ?? "").replace(/\.hcl$/, "");
      worldInfo = null;
      if (!/^[\w.-]+$/.test(name)) return;
      try { const r = await fetch(`/worlds/${encodeURIComponent(name)}.info`); if (r.ok) worldInfo = await r.json(); } catch { /* (none) */ }
      // (only the .info of this very world: a city's code says the box it was cut to, its .info the same — one made
      // again since, of another box, its places no longer the world's: none, rather than places in the wrong spots)
      const box = /cut to the box (-?[\d.]+),(-?[\d.]+),(-?[\d.]+),(-?[\d.]+)/.exec(world2.text.slice(0, 2000));
      const s = worldInfo?.slice;
      if (box && s && ![s.south, s.west, s.north, s.east].every((v, i) => Math.abs(v - Number(box[i + 1])) < 1e-6)) worldInfo = null;
      showInfo();
    };
    const showInfo = () => { world.info = worldInfo ? { world: worldInfo.world, landmarks: worldInfo.landmarks?.length ?? 0 } : null; };
    // (the world the page opened with)
    readInfo(file);
    // (the view brought to a place: from the side it looks from, raised 40°, as far as the thing there needs to be seen
    // — 120 m where it is no thing drawn — looking at it)
    const goPlace = async ({ name, at, thing, local = null, kind = null }) => {
      const obj = thing ? drawn.things.get(thing) : null;
      let target = new Vector3(at[0], 0, at[1]), away = 120;
      if (obj) { const b = new Box3().setFromObject(obj), size = b.getSize(new Vector3()); target = b.getCenter(new Vector3()); away = Math.max(12, Math.max(size.x, size.y, size.z) * 2.6); }
      else { const f = floorAt(at[0], at[1]); if (f !== null) target.y = f; }
      let from = new Vector3(...viewToward(target.toArray(), here(), away, 40));
      // (inside a building — its world's .info says it is one: looked at from within its room, a few steps off and
      // a little above, on the side its hall is on, or the other where that would be through the wall — never
      // from outside its walls or through its ceiling. A landmark of a floor: at that floor's height.)
      const b = worldInfo?.building, mark0 = worldInfo?.landmarks?.find((l) => l.name === name);
      if (b && (obj || Number.isFinite(mark0?.height))) {
        if (!obj) target.set(at[0], mark0.height + 1.2, at[1]);
        const near = Math.min(3.2, Math.max(2.2, away / 4)), toHall = Math.abs(target.z) >= 7.6 ? -Math.sign(target.z) : Math.sign(target.z || 1);
        const floorY = Math.floor((target.y + 0.05) / b.floor_height) * b.floor_height;
        from = new Vector3(target.x, Math.min(floorY + b.floor_height - 0.5, target.y + 1.1), target.z + toHall * near);
        away = near;
      }
      // (the visitor walks, in a world that is no building: not lifted off their feet — stood on open ground near
      // the place, the nearest such point to where they were, turned to it and looking up at it as its height asks)
      if (guy.on && !b) {
        // (a landmark named with no thing: the thing drawn under that name, if there is one — its size is the measure)
        const seen = obj ?? drawn.things.get(String(name ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")) ?? null;
        const box = seen ? new Box3().setFromObject(seen) : null, size = box ? box.getSize(new Vector3()) : new Vector3(), r0 = Math.hypot(size.x, size.z) / 2, h = here();
        if (box && !obj) { const c = box.getCenter(new Vector3()); target.x = c.x; target.z = c.z; }
        // (open: nothing over the point — a ray down from the sky, and one up from under the ground, for a thing
        // whose top has no face that looks up)
        const open = (x, z) => {
          const solid = [...thingsNear(x, z, 1)], g = floorAt(x, z) ?? 0; if (!solid.length) return true;
          under.set(new Vector3(x, 4000, z), new Vector3(0, -1, 0)); under.far = 4000 - g - 0.3; if (under.intersectObjects(solid, true).length) return false;
          under.set(new Vector3(x, g - 1, z), new Vector3(0, 1, 0)); under.far = 4000; return !under.intersectObjects(solid, true).length;
        };
        const a0 = Math.atan2(h[2] - target.z, h[0] - target.x);
        // (and seen from there: at the eye's height nothing stands between the point and the thing — a street that
        // runs to it. The first open point serves where no such point is.)
        const clear = (x, z, d) => {
          if (!seen) return true;
          const dir = new Vector3(target.x - x, 0, target.z - z).normalize(); under.set(new Vector3(x, (floorAt(x, z) ?? 0) + guy.eye, z), dir); under.far = d;
          const hit = under.intersectObjects([...thingsNear(x + dir.x * d / 2, z + dir.z * d / 2, d / 2 + 2)], true)[0];
          if (!hit) return true;
          for (let o = hit.object; o; o = o.parent) if (o === seen) return hit.distance > 30;
          return false;
        };
        let stood = null, first = null;
        search: for (const d of [r0 + 30, r0 + 60, r0 + 100, r0 + 150, r0 + 220]) for (let i = 0; i < 36; i++) {
          const a = a0 + ((i % 2 ? 1 : -1) * Math.ceil(i / 2) * Math.PI) / 18, x = target.x + Math.cos(a) * d, z = target.z + Math.sin(a) * d;
          if (!(open(x, z) && open(x + 2, z) && open(x - 2, z) && open(x, z + 2) && open(x, z - 2))) continue;
          first ??= [x, z, d];
          if (clear(x, z, d)) { stood = [x, z, d]; break search; }
        }
        stood ??= first;
        if (stood) {
          const up = Math.tan(Math.min(0.22, Math.atan2(Math.max(0, size.y - guy.eye), stood[2]) / 2));
          guyStand(stood[0], stood[1], [target.x, target.z], null, up);
          markPlace({ name, at, thing, local, kind });
          world.went = { name, at };
          return { ok: true, note: name, answer: `the visitor, who walks, stood on the ground ${Math.round(stood[2])} m from ${name} (at ${at.map((v) => Math.round(v)).join(", ")}), turned to it.` };
        }
      }
      flyTo(from, target, 1.2);
      markPlace({ name, at, thing, local, kind });
      world.went = { name, at };
      return { ok: true, note: name, answer: `the view brought to ${name} (at ${at.map((v) => Math.round(v)).join(", ")}), looking at it from ${Math.round(away)} m.` };
    };
    // a place marked for the visitor to see: a drawn thing glows — a shell of its own triangles a little past its skin,
    // lit in a warm colour that breathes — and over it, or over a point, an azure orb hangs, flashing, on a thin deep
    // azure line down to it: as large and as high as the view's distance asks, so it is seen from across a city. One at
    // a time; the orb clicked, its details in a sheet, which closed takes the mark away; a mark of nothing takes it away too
    const MARK = new Color(0xffb84d), ORB = new Color(0x4da3ff), STRING = new Color(0x1f3f9f);
    const glowStuff = new MeshStandardMaterial({ color: MARK, emissive: MARK, emissiveIntensity: 1, roughness: 1, metalness: 0 });
    const orbStuff = new MeshStandardMaterial({ color: ORB, emissive: ORB, emissiveIntensity: 1.2, roughness: 1, metalness: 0 });
    let mark = null;
    const clearMark = () => {
      if (!mark) return;
      for (const o of mark.parts) { scene.remove(o); o.geometry?.dispose?.(); }
      mark = null;
      world.mark = null;
      if ($("mark-sheet").open) $("mark-sheet").close();
    };
    // (a thing's shell: its triangles where it stands, each corner pushed out along its normal — the core's, by its name)
    const shellOf = (name, obj, out = 0.15) => {
      if (!obj?.userData.plain) return null;
      obj.updateMatrixWorld(true);
      const m = partsShell(name, Float64Array.from(obj.matrixWorld.elements), out);
      if (!m) return null;
      const geo = new BufferGeometry();
      geo.setAttribute("position", new Float32BufferAttribute(m.pos, 3));
      geo.setAttribute("normal", new Float32BufferAttribute(m.nrm, 3));
      geo.setIndex(m.idx);
      return new Mesh(geo, glowStuff);
    };
    const markPlace = (place) => {
      clearMark();
      if (!place) return { ok: true, note: "cleared", answer: "the mark taken away." };
      const { name, at, thing, local, kind } = place, obj = thing ? drawn.things.get(thing) : null;
      const parts = [];
      // (where the orb's line starts: the top of the thing, else the land or the floor at the place)
      let foot;
      const shell = shellOf(thing, obj);
      if (obj) {
        const b = new Box3().setFromObject(obj);
        foot = new Vector3((b.min.x + b.max.x) / 2, b.max.y, (b.min.z + b.max.z) / 2);
      } else foot = new Vector3(at[0], floorAt(at[0], at[1]) ?? 0, at[1]);
      if (shell) parts.push(shell);
      const orb = new Mesh(new SphereGeometry(1, 24, 16), orbStuff);
      const stringGeo = new BufferGeometry(), ends = new Float32BufferAttribute(new Float32Array(6), 3);
      stringGeo.setAttribute("position", ends);
      const string = new LineSegments(stringGeo, new LineBasicMaterial({ color: STRING, toneMapped: false }));
      string.frustumCulled = false;
      parts.push(orb, string);
      for (const o of parts) scene.add(o);
      mark = { parts, orb, ends, foot, place: { name, at, thing: thing ?? null, local, kind }, since: performance.now() };
      placeMark();
      world.orbAt ??= () => (mark ? window.matumiView.project(mark.orb.position.x, mark.orb.position.y, mark.orb.position.z) : null);
      world.mark = { name, at, thing: thing ?? null, glows: shell ? "the thing, an orb above it" : "an orb" };
      return { ok: true, note: name, answer: `marked: ${name} (at ${at.map((v) => Math.round(v)).join(", ")}) — an azure orb above it${shell ? ", the thing itself glowing" : ""}; the visitor may click the orb for its details.` };
    };
    // (each frame: the orb's flash, its size and its height as the view's distance asks — a few pixels' worth from
    // anywhere — and its line from the landmark's top to it)
    const placeMark = () => {
      if (!mark) return;
      const s = (performance.now() - mark.since) / 1000;
      glowStuff.emissiveIntensity = 0.75 + 0.55 * Math.sin(s * 4.2);
      orbStuff.emissiveIntensity = 1.1 + 0.9 * Math.sin(s * 6.3);
      const d = camera.position.distanceTo(mark.foot), r = Math.max(0.6, d * 0.011), lift = Math.max(6, d * 0.06);
      mark.orb.scale.setScalar(r);
      mark.orb.position.set(mark.foot.x, mark.foot.y + lift + r, mark.foot.z);
      const a = mark.ends.array;
      a[0] = mark.foot.x; a[1] = mark.foot.y; a[2] = mark.foot.z;
      a[3] = mark.foot.x; a[4] = mark.foot.y + lift; a[5] = mark.foot.z;
      mark.ends.needsUpdate = true;
    };
    // (the orb clicked — a click, not the end of a drag — its landmark's details in their sheet)
    let downAt = null;
    canvas.addEventListener("pointerdown", (e) => { downAt = [e.clientX, e.clientY]; });
    const orbPick = new Raycaster();
    // (the pin under the pointer: within a few pixels of it as it is drawn, its foot to its head. Pressed, the guy
    // stands there; held more than half a second, the pin is taken away)
    const pinHit = (e) => {
      if (pin.placing || guy.placing) return -1;
      const r = canvas.getBoundingClientRect();
      return pin.all.findIndex((at, i) => {
        const on = (y) => { const v = new Vector3(at.x, (at.top ?? at.y) + y, at.z).project(camera); return v.z > 1 ? null : [r.left + ((v.x + 1) / 2) * r.width, r.top + ((1 - v.y) / 2) * r.height]; };
        const a = on(0), b = on(pinMarks[i]?.h ?? 1);
        if (!a || !b) return false;
        const dx = b[0] - a[0], dy = b[1] - a[1], k = Math.max(0, Math.min(1, ((e.clientX - a[0]) * dx + (e.clientY - a[1]) * dy) / (dx * dx + dy * dy || 1)));
        return Math.hypot(e.clientX - (a[0] + k * dx), e.clientY - (a[1] + k * dy)) <= 14;
      });
    };
    let pinHeld = null, pinGone = false, pinDown = [0, 0];
    canvas.addEventListener("pointerdown", (e) => { pinGone = false; pinDown = [e.clientX, e.clientY]; clearTimeout(pinHeld); const i = e.button === 0 ? pinHit(e) : -1; if (i >= 0) pinHeld = setTimeout(() => { pin.all.splice(i, 1); pinGone = true; guyShown(); }, 550); });
    canvas.addEventListener("pointermove", (e) => { if (Math.hypot(e.clientX - pinDown[0], e.clientY - pinDown[1]) > 5) clearTimeout(pinHeld); });
    for (const ev of ["pointerup", "pointerleave", "pointercancel"]) canvas.addEventListener(ev, () => clearTimeout(pinHeld));
    canvas.addEventListener("click", (e) => {
      if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 5) return;
      const r = canvas.getBoundingClientRect();
      orbPick.setFromCamera({ x: ((e.clientX - r.left) / r.width) * 2 - 1, y: -((e.clientY - r.top) / r.height) * 2 + 1 }, camera);
      if (!mark || !orbPick.intersectObject(mark.orb, false).length) {
        // (the pin clicked: the guy stands there)
        const i = pinGone || performance.now() - placedAt < 500 ? -1 : pinHit(e);
        // (some steps short of it, on the side the view came from, looking at it: the pin in sight, not underfoot)
        if (i >= 0) { const at = pin.all[i], dx = camera.position.x - at.x, dz = camera.position.z - at.z, d = Math.hypot(dx, dz) || 1, away = Math.min(6, Math.max(d - 0.5, 0)); guyStand(at.x + (dx / d) * away, at.z + (dz / d) * away, [at.x, at.z]); }
        return;
      }
      const p = mark.place, rows = [];
      // (the orb of a thing of the world — one just made, one she showed — and no landmark: the guy taken to it,
      // a few steps from it on the view's side, looking at it; the mark taken away)
      if (p.thing && !worldInfo?.landmarks?.some((l) => l.name === p.name)) {
        const z = sizes.get(p.thing) ?? [2, 2, 2], away = Math.max(z[0], z[1]) / 2 + 4, dx = camera.position.x - p.at[0], dz = camera.position.z - p.at[1], d = Math.hypot(dx, dz) || 1;
        // (a thing on a floor of a building: stood on that floor, a step from it)
        const o3 = drawn.things.get(p.thing), indoors = !!worldInfo?.building && !!o3;
        clearMark();
        if (indoors) { const fh = worldInfo.building.floor_height, foot = Math.floor((new Box3().setFromObject(o3).min.y + 0.05) / fh) * fh + 0.2, side = Math.abs(p.at[1]) >= 7.6 ? -Math.sign(p.at[1]) : Math.sign(p.at[1] || 1); guyStand(p.at[0], p.at[1] + side * 2.2, p.at, foot); }
        else guyStand(p.at[0] + (dx / d) * away, p.at[1] + (dz / d) * away, p.at);
        return;
      }
      if (p.local && p.local !== p.name) rows.push(["its own name", p.local]);
      if (p.kind) rows.push(["what it is", p.kind.replace(/^[a-z_]+:/, "").replaceAll("_", " ")]);
      const info = worldInfo?.landmarks?.find((l) => l.name === p.name);
      if (info?.lat !== undefined && info?.lon !== undefined) rows.push(["where", `${info.lat.toFixed(5)}, ${info.lon.toFixed(5)}`]);
      const ew = Math.round(p.at[0]), ns = Math.round(-p.at[1]);
      rows.push(["in the world", `${Math.abs(ew)} m ${ew >= 0 ? "east" : "west"}, ${Math.abs(ns)} m ${ns >= 0 ? "north" : "south"} of its middle`]);
      if (p.thing) rows.push(["drawn as", p.thing]);
      $("mark-name").textContent = p.name;
      $("mark-rows").innerHTML = rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("");
      world.markOpened = p.name;
      $("mark-sheet").showModal();
    });
    // (a click outside the sheet — on its backdrop — closes it, and its closing, however done, takes the mark away)
    $("mark-sheet").addEventListener("click", (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });
    $("mark-sheet").addEventListener("close", () => clearMark());
    // (one of the page's own worlds opened at her asking, by its name: fetched, then opened as a file is — but in her
    // turn, her voice let be; her answer what was opened; its code given her with it, by the core)
    const openNamed = async (name) => {
      const r = await fetch(`/worlds/${encodeURIComponent(name)}.hcl`);
      if (!r.ok) return { ok: false, answer: `world open: ${name}: not here (${r.status})` };
      const done = await openWorld(JSON.stringify({ format: "world", version: 1, file: `${name}.hcl`, world: await r.text(), kept: world2.bundle().kept }), `the world "${name}"`, { byHer: true });
      if (!done) return { ok: false, answer: `world open: ${name}: not opened (said in the chat)` };
      world2.unseen = true;
      const m = world2.made;
      return { ok: true, note: name, answer: `opened "${name}": ${m.things.length} things${m.aspects?.length ? `, ${m.aspects.map((a) => a.aspect).join(", ")}` : ""}${m.sky ? ", a sky" : ""}${worldInfo?.landmarks?.length ? `, ${worldInfo.landmarks.length} landmarks known (world landmarks)` : ""}. What is known of it comes with the visitor's next words; its code is given you with this answer, where your brain holds it.` };
    };
    const openWorld = async (text, from = "a file", { byHer = false } = {}) => {
      if (busy && !byHer) { note("a world is opened once it has answered", "bad"); return false; }
      let b;
      try { b = JSON.parse(text); } catch { note(`${from}: not a world's file (it is not JSON)`, "bad"); return false; }
      // (a workspace's file: its world opened as a world's file is, then its scenes, its hidden things, its meshes)
      const ws = b?.format === "workspace" && b.world ? b : null;
      if (ws) b = ws.world;
      if (!byHer) mouth?.stop();
      loading.show("reading");
      const r = await world2.open(b);
      await drawing;
      loading.hide();
      if (!r.ok) { note(`${from}: ${r.answer}`, "bad"); return false; }
      await readInfo(b.file);
      clearMark();
      if (!byHer) history.push({ role: "user", content: `(The visitor has opened a world from a file, ${from}: it is the world now, in the place of the one before. Its code, and what is known of it, come with what they say next.)` });
      note(`opened ${from}: ${world2.made.things.length} thing${world2.made.things.length === 1 ? "" : "s"}${world2.made.aspects?.length ? `, ${world2.made.aspects.map((a) => a.aspect).join(", ")}` : ""}`);
      // (the grid fitted to what was drawn; the view drawn back again only where that changed its size)
      const sized = gridRadius;
      fitGrid();
      // (the view kept inside the dome: brought in again only if the grid grew past where it is)
      if (gridRadius !== sized && camera.position.length() > 0.95 * gridRadius && !world.guy?.on) frameThings(world2.made.things);
      world.opened = { from, things: world2.made.things.length };
      if (ws) {
        opening0 = true;
        try {
          for (const [name, data] of Object.entries(ws.assets ?? {})) { try { await (await coreOf("sculta")).bring(name, Uint8Array.from(atob(String(data)), (ch) => ch.charCodeAt(0))); } catch { /* (a mesh not taken: its part fails where it is loaded) */ } }
          const was = scenes.biome;
          scenes.biome = typeof ws.biome === "string" ? ws.biome : ""; scenes.model = typeof ws.model === "string" ? ws.model : "";
          scenes.hidden = new Set(Array.isArray(ws.hidden) ? ws.hidden.map(String) : []);
          await window.matumiModel?.adopt?.(scenes.model);
          if (was.trim() !== scenes.biome.trim()) await window.matumiDash?.adopt?.(scenes.biome);
          scenes.biome = typeof ws.biome === "string" ? ws.biome : ""; scenes.model = typeof ws.model === "string" ? ws.model : "";
          world.opened.workspace = { biome: scenes.biome.length, model: scenes.model.length, hidden: scenes.hidden.size, assets: Object.keys(ws.assets ?? {}).length };
        } finally { opening0 = false; }
      }
      if (!byHer) reckon();
      keepWorkspace();
      return true;
    };
    $("open-file").addEventListener("change", async (e) => { const f = e.target.files?.[0]; e.target.value = ""; e.target.blur(); canvas.focus({ preventScroll: true }); if (!f) return; const bytes = new Uint8Array(await f.arrayBuffer()); if (bytes[0] === 0x50 && bytes[1] === 0x4b) await openArchive(bytes, f.name); else await openWorld(new TextDecoder().decode(bytes), f.name); });
    window.matumiArchive = { open: (bytes, from = "an archive") => openArchive(bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes), from), unzip };
    window.matumiBrain = { do: async (input) => (await mindOfPage()).mind.do(input), abilities: async () => (await mindOfPage()).mind.abilities(), get own() { return !!own; }, setAsk(f) { own = f ?? null; }, talk, code: () => world2.text, kept: () => world2.kept.map((k) => k.name), bundle: () => world2.bundle(), open: openWorld };
    // The relay: an agent on this machine acts in this page with her own verbs, and the visitor watches it act.
    // Two ways in. A browser's own agent: her verbs as one tool of the page (WebMCP: navigator.modelContext),
    // where the browser has it. An agent with no browser: the page, opened with ?relay from this machine's own
    // server, listens to that server (/relay/events) and answers it (/relay/answer); the agent asks the server
    // (/relay/do). What can be asked: a verb of hers (do), her abilities, what the world holds (state), the view as
    // a picture (shot), a line said to her as the visitor says it (say). Nothing else: no script is run.
    const relayed = async (ask) => {
      if (ask.op === "do") { note(`mcp: ${ask.ability} ${ask.verb}`); const r = await window.matumiBrain.do({ ability: ask.ability, verb: ask.verb, predicate: ask.predicate ?? {} }); keepWorkspace(); return { ok: r.ok !== false, answer: r.answer, note: r.note ?? null }; }
      if (ask.op === "abilities") return { ok: true, answer: await window.matumiBrain.abilities() };
      if (ask.op === "state") return { ok: true, answer: { window: window.matumiDash?.shown ?? "world", world: { ready: !!world.ready, things: (world.made?.things ?? []).map((t) => ({ name: t.name, at: t.at, core: t.core, worldlet: t.worldlet || null })), aspects: (world.made?.aspects ?? []).map((a) => a.aspect), selected: world.selected ?? null, pin: window.matumiPin?.get() ?? null, guy: world.guy ?? null, antialias: world.antialias ?? null, cores: world.cores ?? null }, view: window.matumiView?.get() ?? null, code: window.matumiBrain.code() } };
      if (ask.op === "shot") {
        if ((window.matumiDash?.shown ?? "world") !== "world") throw new Error("the main window shows the dashboard: its pictures are rootcause export's (lookdev6_png, quad_png)");
        // (the view as it is drawn: taken in the frame it was drawn in, after the page's own drawing)
        const blob = await new Promise((ok) => requestAnimationFrame(() => canvas.toBlob(ok, "image/png")));
        if (!blob) throw new Error("the view gave no picture");
        const bytes = new Uint8Array(await blob.arrayBuffer()); let bin = ""; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
        return { ok: true, answer: `the view, ${canvas.width} × ${canvas.height}`, png: btoa(bin) };
      }
      if (ask.op === "say") { note("mcp: a line said to her"); await talk(String(ask.text ?? "")); return { ok: true, answer: "said; her answer is in the chat" }; }
      // (a line spoken to her aloud, as a visitor speaks it: made into sound in another voice, played in the page —
      // so it is heard, and a recording has it — and piped into her ear in the microphone's place; what the ear
      // made of it is the visitor's words, sent as a visitor's are. The answer: what she heard.)
      if (ask.op === "speak") {
        const text = String(ask.text ?? "").trim(); if (!text) throw new Error("speak: no text");
        if (!mouth || !ear) throw new Error("speak: the page has no voice or no ear");
        if (!(await mouth.there()) || !(await ear.there())) throw new Error("speak: the voice's or the ear's models are not this server's");
        await opening; for (let i = 0; busy && i < 3000; i++) await new Promise((r) => setTimeout(r, 200));
        note("mcp: a line spoken to her");
        const { pcm, rate } = await mouth.sound(text, ask.voice === undefined ? "am_adam" : String(ask.voice || ""));
        const before = history.length, had = ear.state.pieces;
        const played = mouth.aloud(pcm, rate);
        await ear.pipe(pcm, rate);
        // (heard: the ear's last piece ended, and her turn begun with it — or nothing made of the sound)
        for (let i = 0; i < 100 && !(ear.state.pieces > had && ear.state.last?.ended) && !busy; i++) await new Promise((r) => setTimeout(r, 100));
        for (let i = 0; i < 50 && !busy && history.length === before; i++) await new Promise((r) => setTimeout(r, 100));
        const heardText = ear.state.pieces > had ? ear.state.last?.text ?? "" : "";
        return { ok: !!heardText, answer: heardText ? `she heard: "${heardText}" (${played.secs.toFixed(1)} s of sound${played.running ? "" : "; the page's sound is not running yet: press once in the page"}). Her turn has begun: matumi_await waits for her answer.` : "the ear made nothing of the sound" };
      }
      // (her answer waited for: the turn over, her voice silent — what she said, and what she did)
      if (ask.op === "await") {
        const t0 = performance.now(), limit = Math.min(900, Number(ask.seconds) || 300) * 1000;
        // (her voice counted as sounding only where the page's sound runs: in a page never pressed it does not, and
        // a sound that never starts never ends)
        const speaking = () => ["making", "speaking"].includes(mouth?.state.phase) && mouth?.clock()?.state === "running";
        await new Promise((r) => setTimeout(r, 400));
        while ((busy || speaking()) && performance.now() - t0 < limit) await new Promise((r) => setTimeout(r, 200));
        const said = [...log.querySelectorAll("li.avatar")].map((li) => li.textContent).at(-1) ?? "", did = [...calls.querySelectorAll("li")].slice(-8).map((li) => li.textContent.replace(/\s+/g, " ").trim().slice(0, 80));
        return { ok: !busy, answer: { waited: Math.round((performance.now() - t0) / 100) / 10, done: !busy && !speaking(), said, calls: did, things: world.made?.things?.length ?? 0, window: window.matumiDash?.shown ?? "world" } };
      }
      throw new Error(`the relay has no "${ask.op}" (do, abilities, state, shot, say, speak, await)`);
    };
    // (only where the page is this machine's own — 127.0.0.1: served from anywhere else, there is no such button, no
    // such tool and nothing listened to. On, by its button at the right of the key (kept), or ?relay in the address.)
    if (location.hostname === "127.0.0.1") {
      // (WebMCP: document.modelContext, as the browser has it now — navigator's in older ones. The tool answers
      // with plain words; registered once the page's world is hers to act in.)
      try {
        (document.modelContext ?? navigator.modelContext)?.registerTool?.({
          name: "matumi_do", description: "Do one of matumi's verbs in this page's world: give its ability, its verb and its predicate. Ask ability \"world\", verb \"look\" first to see what the world holds.",
          inputSchema: { type: "object", properties: { ability: { type: "string" }, verb: { type: "string" }, predicate: { type: "object" } }, required: ["ability", "verb"] },
          execute: async (a) => { const r = await relayed({ op: "do", ...a }); return typeof r.answer === "string" ? r.answer : JSON.stringify(r.answer); },
        })?.then?.(() => { world.webmcp = true; }, () => {});
      } catch { /* (a browser whose WebMCP is another draft's: the relay below is the way in) */ }
      const button = $("mcp"), sheet = $("mcp-sheet"), address = new URL("/mcp", location.origin).href;
      let events = null, state = "off";
      const shown = (now) => {
        state = now; world.relay = now === "on"; world.mcp = now;
        button.classList.toggle("on", now === "on"); button.title = `mcp: ${now}`;
        $("mcp-off").setAttribute("aria-selected", String(!events)); $("mcp-on").setAttribute("aria-selected", String(!!events));
        $("mcp-line").value = address;
        $("mcp-said").textContent = now === "connecting" ? "Connecting…" : now === "not here" ? "This page's server has no relay: nothing listens." : ""; $("mcp-said").hidden = !$("mcp-said").textContent;
      };
      const listen = (on) => {
        localStorage.setItem("matumi.mcp", on ? "on" : "off");
        events?.close(); events = null;
        if (!on) return shown("off");
        events = new EventSource(new URL("/relay/events", location.origin));
        events.addEventListener("open", () => { if (state !== "on") note("mcp: this page listens to this machine's agent"); shown("on"); });
        events.addEventListener("error", () => { if (events?.readyState === 2) { events = null; shown("not here"); } });
        events.addEventListener("message", async (e) => {
          const ask = JSON.parse(e.data); let answer;
          try { answer = await relayed(ask); } catch (err) { answer = { ok: false, answer: String(err?.message ?? err) }; }
          fetch(new URL("/relay/answer", location.origin), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: ask.id, ...answer }) }).catch(() => {});
        });
        shown("connecting");
      };
      button.hidden = false;
      button.addEventListener("click", () => sheet.showModal());
      sheet.addEventListener("click", (e) => { if (e.target === e.currentTarget) sheet.close(); });
      $("mcp-off").addEventListener("click", () => listen(false)); $("mcp-on").addEventListener("click", () => listen(true));
      $("mcp-line").addEventListener("focus", (e) => e.target.select());
      listen(params.has("relay") || localStorage.getItem("matumi.mcp") === "on");
    }

    // each conversation kept in the browser's database (store.js), by its id (a UUID), so a reload drops nothing: its
    // world (as "save" makes it), its chat as it reads, what the brain remembers of it (its pictures with it), the
    // view, the grid's size — kept after every turn, a world opened, the grid extended, and whenever the page is hidden
    // or left; one opened again by its address (/<its id>/<the window shown>) — /world/ alone, or a world named in the address,
    // begins a new one. A new conversation: its own id, the world empty again, the one before kept as it was.
    const restores = !params.get("world");
    const store = await openStore().catch(() => null);
    const fresh = () => ({ id: newId(), at: Date.now(), title: null });
    let conversation = fresh();
    // (hoisted, so a click before the page has loaded calls it harmlessly: nothing kept until all it keeps is there)
    scenes.kept = () => { if (!opening0) keepWorkspace(); };
    let opening0 = false;
    function keepWorkspace() {
      try { if (!store || !world2 || !log) return; } catch { return; }
      // (kept only once there is something of it: a conversation never spoken in, its world untouched, is not)
      // (or a scene modelled in the biome window or the model window: the workspace is the conversation's too)
      const scened = !!scenes.model.trim() || (!!scenes.biome.trim() && scenes.biome.trim() !== BIOME_EMPTY.trim());
      if (!MATUMI.convKeeps(history.length, world2.made.things.length) && !scened) return;
      const c = { ...conversation, updated: Date.now(), workspace: { biome: scenes.biome, model: scenes.model, hidden: [...scenes.hidden] }, bundle: world2.bundle(), info: worldInfo, chat: log.innerHTML, calls: calls.innerHTML, history, mind: mindKept(), view: { camera: camera.position.toArray(), target: view.target.toArray() }, grid: { scale: gridScale } };
      store.conversations.put(c).then(() => store.meta.set("current", c.id)).then(() => { world.kept = { id: c.id, things: world2.made.things.length, turns: c.history.length }; store.persist(); if (c.id === conversation.id && new URLSearchParams(location.search).has("world")) window.history.replaceState(null, "", addressOf(c.id)); })
        .catch((e) => note(`the conversation not kept: ${e.message ?? e}`, "bad"));
    }
    // (its address, /<its id>/<the window shown>: where the page is, so a reload, a link or the browser's back opens it)
    const history_ = window.history;
    // (its id read of the address, its address made: the core's)
    const idInAddress = () => MATUMI.convIdIn(location.pathname) ?? null;
    // (the address names the conversation alone. A world named in it began a conversation; it stays in the address
    // only while that conversation holds nothing to keep — a refresh then begins it again with that world. Once the
    // conversation is kept, or another is begun or opened, the world's name is out: left in, a refresh would begin
    // another conversation with that world, over this one.)
    const searchKept = (withWorld) => { const q = new URLSearchParams(location.search); if (!withWorld) q.delete("world"); const t = q.toString(); return t ? `?${t}` : ""; };
    // (the window shown is in the address too — /<id>/world, /<id>/biome, /<id>/model — so a reload or a link opens
    // the conversation in the window it was left in)
    const WINDOW_OF = { world: "world", rootcause: "biome", sculta: "model" }, TAB_OF = { world: "world", biome: "rootcause", model: "sculta" };
    const addressOf = (id, withWorld = false) => MATUMI.convAddress(id, WINDOW_OF[window.matumiDash?.shown ?? "world"] ?? "world", searchKept(withWorld), location.hash);
    window.matumiAddress = { shown: () => { if (idInAddress()) history_.replaceState(null, "", addressOf(conversation.id, new URLSearchParams(location.search).has("world"))); } };
    // (a conversation opened: kept, its world, words, history, view and grid as they were; one not in this browser,
    // or none, begun empty under its id)
    const empty = () => ({ format: "world", version: 1, file: "empty.hcl", world: "", kept: world2.bundle().kept });
    // (what she has of the world, kept with the conversation: whether she has been told of it as it is, whether its
    // code is in her memory — by the code's print (FNV-1a), so a page made again goes on where it was: nothing told
    // her again, the world's code she holds not let go, her history as it was, its prompt's cache whole)
    function mindKept() { try { return { seen: printOf(world2.seen), known: !!world2.known }; } catch { return null; } }
    async function openConversation(c, id = c?.id ?? newId()) {
      // (a conversation's pin is its own: another begun or opened, the pin is gone, and the walk ended)
      window.matumiPin?.clear(); window.matumiGuy?.leave(); window.matumiSelected?.clear();
      // (and what was being said and heard is the conversation's that is left: her voice stopped, the ear's
      // listening ended, the words it had put in the field and their sending let go)
      try { mouth?.stop(); } catch { /* (no voice) */ }
      try { if (ear?.state.listening) { ear.stop(); micShown(); } clearTimeout(sending); saidBox.value = ""; grow(); } catch { /* (no ear yet) */ }
      let done;
      opening = new Promise((r) => { done = r; });
      try { return await openingOf(c, id); } finally { done(); }
    }
    async function openingOf(c, id) {
      const r = await world2.open(c?.bundle ?? empty());
      await drawing;
      if (!r.ok) { note(`the conversation ${id.slice(0, 8)}: ${r.answer}`, "bad"); return false; }
      // (what is known of its world: the one it was kept with — its places those of its own code — else read)
      if (c?.info && typeof c.info === "object") { worldInfo = c.info; showInfo(); } else await readInfo(c?.bundle?.file ?? "empty.hcl");
      clearMark();
      // (what she knew of it goes on only where the world is the one she was told of, by its print: the core's)
      const [told, known] = MATUMI.convResumes(typeof c?.mind?.seen === "string" ? c.mind.seen : undefined, !!c?.mind?.known, printOf(world2.text) ?? undefined);
      world2.seen = told ? world2.text : undefined;
      world2.known = !!known;
      world.mindResumed = !!told;
      conversation = { id, at: c?.at ?? Date.now(), title: c?.title ?? null };
      history = Array.isArray(c?.history) ? c.history : [];
      log.innerHTML = c?.chat ?? "";
      // (a conversation kept before her calls had a list of their own: their tags beneath her words let go)
      for (const e of log.querySelectorAll(".changes")) e.remove();
      log.scrollTop = log.scrollHeight;
      calls.innerHTML = (c?.calls ?? "").replaceAll("<details open", "<details");
      calls.scrollTop = calls.scrollHeight;
      // (its grid's own doubling kept; the size itself fitted to its world)
      gridScale = MATUMI.convGridScale(JSON.stringify(c?.grid ?? null));
      fitGrid();
      flight = null;
      if (c?.view?.camera && c?.view?.target) { camera.position.fromArray(c.view.camera); view.target.fromArray(c.view.target); view.update(); }
      else toWorld();
      world.conversation = id;
      // (its workspace with it: the biome window's scene, the model window's, what is hidden — each window made to
      // hold this conversation's scene, or emptied where it has none)
      { const w = c?.workspace ?? {}, was = scenes.biome;
        opening0 = true;
        try {
          scenes.biome = typeof w.biome === "string" ? w.biome : ""; scenes.model = typeof w.model === "string" ? w.model : "";
          scenes.hidden = new Set(Array.isArray(w.hidden) ? w.hidden.map(String) : []);
          await window.matumiModel?.adopt?.(scenes.model);
          if (was.trim() !== scenes.biome.trim()) await window.matumiDash?.adopt?.(scenes.biome);
          scenes.biome = typeof w.biome === "string" ? w.biome : ""; scenes.model = typeof w.model === "string" ? w.model : "";
        } finally { opening0 = false; } }
      reckon();
      return true;
    }
    async function newConversation() {
      try { if (!world2) return; } catch { return; }
      // (while she answers: her turn stopped first, as her stop button stops it, then the new one begun)
      if (busy) { stopping?.abort(); mouth?.stop(); for (let i = 0; busy && i < 40; i++) await new Promise((r) => setTimeout(r, 100)); if (busy) { note("a new conversation once she has answered", "bad"); return; } }
      keepWorkspace();
      mouth?.stop();
      if (await openConversation(null)) history_.pushState(null, "", addressOf(conversation.id));
      // (a new page begins with its grid and its dome shown, whatever the last one had)
      window.matumiShows?.on();
    }
    // her tool calls, in a column of their own beside the conversation: a line each as it is answered — the ability
    // and its verb (or the tool), how long it took, refused in red — opening to its arguments and its answer
    const calls = $("calls");
    // (an argument or an answer as the page writes it: words as they are, else JSON spaced)
    const text = (v) => (typeof v === "string" ? v : JSON.stringify(v, null, 1));
    // (a call listed as it is made, working; filled in as it is answered — its time, its answer, refused or not)
    function addCall(c) {
      let li = c.id ? calls.querySelector(`li[data-call="${CSS.escape(c.id)}"]`) : null;
      if (!li) { li = document.createElement("li"); if (c.id) li.dataset.call = c.id; calls.append(li); }
      // (its row — what she did, how long, refused or not, its arguments and answer clipped — the core's)
      const [cls, html] = MATUMI.convCallRow(JSON.stringify({ ability: c.ability, verb: c.verb, tool: c.tool, working: c.working, ok: c.ok, ms: c.ms }), text(c.args ?? {}), text(c.answer ?? ""));
      li.className = cls;
      li.innerHTML = html;
      calls.scrollTop = calls.scrollHeight;
    }
    // (the conversations kept, newest first, in a sheet: each its first words and when it was last kept, the open one
    // marked; one chosen opened in place, at its address)
    async function listConversations() {
      try { if (!world2) return; } catch { return; }
      keepWorkspace();
      const all = store ? await store.conversations.all().catch(() => []) : [];
      // (now, so many minutes, so many hours: the core's; a day or more, its date as the browser says it)
      const when = (t) => MATUMI.convWhen((Date.now() - t) / 1000) ?? new Date(t).toLocaleDateString();
      const list = $("convs");
      list.innerHTML = all.length ? "" : `<li class="none">none kept yet</li>`;
      for (const c of all) {
        const li = document.createElement("li"), b = document.createElement("button"), del = document.createElement("button");
        b.type = "button";
        b.className = c.id === conversation.id ? "on" : "";
        b.innerHTML = MATUMI.convRow(c.title || undefined, String(when(c.updated ?? c.at)));
        b.title = c.id;
        // (held down a moment: its delete shown at its right; a click then lets it go)
        // (the click that ends the hold itself let pass: the delete stays shown till a click after it)
        let held = null, armed = false, justArmed = false;
        b.addEventListener("pointerdown", () => { held = setTimeout(() => { armed = true; justArmed = true; li.classList.add("armed"); }, 550); });
        for (const ev of ["pointerup", "pointerleave", "pointercancel"]) b.addEventListener(ev, () => clearTimeout(held));
        b.addEventListener("contextmenu", (e) => e.preventDefault());
        del.type = "button";
        del.className = "del";
        del.title = "delete it";
        del.setAttribute("aria-label", `delete ${c.title || "untitled"}`);
        del.innerHTML = `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12M10.500 10.500v5.500M13.500 10.500v5.500"/></svg>`;
        // (deleted whole: its record gone from the database; the open one, a new one begun in its place, nothing of
        // it kept again)
        del.addEventListener("click", async () => {
          if (busy) return;
          await store.conversations.delete(c.id).catch(() => {});
          if ((await store.meta.get("current").catch(() => null)) === c.id) await store.meta.delete("current").catch(() => {});
          li.remove();
          if (!list.children.length) list.innerHTML = `<li class="none">none kept yet</li>`;
          if (c.id === conversation.id) {
            conversation = fresh();
            mouth?.stop();
            if (await openConversation(null, conversation.id)) history_.replaceState(null, "", addressOf(conversation.id));
          }
        });
        b.addEventListener("click", async () => {
          if (justArmed) { justArmed = false; return; }
          if (li.classList.contains("naming")) return;
          if (armed) { armed = false; li.classList.remove("armed"); return; }
          $("list-sheet").close();
          if (c.id === conversation.id || busy) return;
          keepWorkspace();
          mouth?.stop();
          if (await openConversation(c)) history_.pushState(null, "", addressOf(c.id));
        });
        // (renamed: its title — the visitor's own words for it — changed in the database, the conversation as it was)
        const ren = document.createElement("button");
        ren.type = "button"; ren.className = "ren"; ren.title = "rename it"; ren.setAttribute("aria-label", `rename ${c.title || "untitled"}`);
        ren.innerHTML = `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M4.500 19.500l1-4 10-10 3 3-10 10z"/><path d="M13.500 7.500l3 3"/></svg>`;
        ren.addEventListener("click", () => {
          const span = b.querySelector("span"); if (!span || li.classList.contains("naming")) return;
          li.classList.add("naming");
          if (!c.title) span.textContent = "";
          nameInPlace(span, async (words) => {
            li.classList.remove("naming", "armed"); armed = false;
            const title = (words ?? "").slice(0, 120);
            if (title && title !== (c.title || "")) {
              c.title = title;
              if (c.id === conversation.id) { conversation.title = title; keepWorkspace(); }
              else { const kept = await store.conversations.get(c.id).catch(() => null); if (kept) await store.conversations.put({ ...kept, title }).catch(() => {}); }
            }
            b.innerHTML = MATUMI.convRow(c.title || undefined, String(when(c.updated ?? c.at)));
          });
        });
        li.append(b, ren, del);
        list.append(li);
      }
      $("list-sheet").showModal();
      // (opened, the browser gives the keys to its first row, which reads as that row chosen: let go)
      document.activeElement?.blur?.();
    }
    // (a click outside the sheet — on its backdrop, the dialog itself — closes it)
    $("list-sheet").addEventListener("click", (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });
    $("work-sheet").addEventListener("click", (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });
    // (the browser's back and forward: the conversation of the address it goes to)
    addEventListener("popstate", async () => {
      const id = idInAddress();
      if (!id || id === conversation.id || busy) return;
      keepWorkspace();
      mouth?.stop();
      await openConversation(store ? await store.conversations.get(id).catch(() => null) : null, id);
    });
    addEventListener("pagehide", keepWorkspace);
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") keepWorkspace(); });
    // (the kept conversation is opened further down, once the frames are being drawn: its world is seen as it is placed)
    let opened0 = false;
    // drawn, a frame at a time
    const first = performance.now();
    let last = first;
    let stillAt = null, stillSince = 0, aaNow = "fast";
    const draw = () => {
      const now = performance.now();
      // (a dashboard shown over the world: the world is not drawn — the page's one thread and the GPU are the dashboard's)
      if (world.ready && window.matumiDash?.shown !== "world") {
        // (the avatar over a dashboard, where she is shown: her pass alone on a clear canvas, copied to the canvas
        // that lies over the dashboard — then, for sculta's, its scene drawn in its view)
        const over = $("who-over");
        // (placed here as the world's own drawing places her: shown for the first time on a dashboard, she had
        // no size and no place yet, and filled the view)
        // (and alive there as in the world: her breath, her gestures, her waking, her mouth — each frame's step)
        if (figure) { fitFigure(); placeFigure?.(); avatar?.tick((now - last) / 1000); }
        if (figure?.visible) {
          const was = [renderer.getClearColor(new Color()), renderer.getClearAlpha(), renderer.toneMapping, renderer.toneMappingExposure];
          renderer.setClearColor(new Color(0x000000), 0); renderer.toneMapping = 4; renderer.toneMappingExposure = 0.72;
          renderer.render(figureScene, figureCamera);
          renderer.setClearColor(was[0], was[1]); [renderer.toneMapping, renderer.toneMappingExposure] = [was[2], was[3]];
          if (over.width !== canvas.width || over.height !== canvas.height) { over.width = canvas.width; over.height = canvas.height; }
          const ctx = over.getContext("2d"); ctx.clearRect(0, 0, over.width, over.height); ctx.drawImage(canvas, 0, 0);
          over.hidden = false;
        } else over.hidden = true;
        if (window.matumiDash.shown === "sculta") { try { window.matumiModel.draw(); } catch { /* (its scene not made yet) */ } }
        if (window.matumiDash.shown === "rootcause") { try { window.matumiBiome.draw(); } catch { /* (its scene not made yet) */ } }
        last = now; requestAnimationFrame(draw); return;
      }
      if (!$("who-over").hidden) $("who-over").hidden = true;
      looping = true;
      flying();
      walkView((now - last) / 1000);
      placeFigure();
      for (const m of moving.values()) {
        const t = (now - first) / 1000;
        m.obj.rotation.y = m.turn + m.spin * t;
        m.obj.position.y = m.y + m.bob * Math.sin((2 * Math.PI * t) / 3);
      }
      avatar?.tick((now - last) / 1000);
      const last0 = last;
      last = now;
      fitDepth();
      // (the view's edges smoothed more while it holds still: the renderer's temporal antialiasing settles a still
      // view over frames, and smears a moving one — so it is on once the view has been still half a second, and off
      // the frame it moves; ?aa=off|fast|high holds one level)
      if (!params.get("aa")) {
        const p = camera.position, t = view.target, moved = !stillAt || Math.abs(p.x - stillAt[0]) + Math.abs(p.y - stillAt[1]) + Math.abs(p.z - stillAt[2]) + Math.abs(t.x - stillAt[3]) + Math.abs(t.y - stillAt[4]) + Math.abs(t.z - stillAt[5]) > 1e-4;
        if (moved) { stillAt = [p.x, p.y, p.z, t.x, t.y, t.z]; stillSince = now; }
        // (and never while the avatar is shown: she is drawn after that settling, so at "high" her edges are stepped)
        // (and not while the bloom is drawn — a thing that gives light stands in the world: the finer level gathers its
        // picture over frames, and over the bloom's passes it jumped from frame to frame: the sky flickered)
        const bloomed = glows.size > 0 && params.get("bloom") !== "off";
        const want = now - stillSince > 500 && !figure?.visible && !bloomed ? "high" : "fast";
        if (want !== aaNow) { aaNow = want; renderer.antialiasLevel = want; world.antialias = { samples: renderer.msaa, level: want }; }
      }
      showPlants();
      if (scenes.hidden.size) hiddenHeld();
      if (smarts.size) {
        for (const [name, sm] of smarts) {
          if (!drawn.things.has(name)) { smartDrop(name); continue; }
          if (scenes.hidden.has(name)) { sm.stand.visible = false; continue; }
          const far = world.smartOnly === "box" || (world.smartOnly !== "mesh" && camera.position.distanceTo(sm.obj.position) > sm.from);
          if (sm.stand.visible !== far) { sm.stand.visible = far; sm.obj.visible = !far; }
        }
        world.smarts = [...smarts].map(([name, sm]) => ({ name, box: sm.stand.visible, from: Math.round(sm.from) }));
      }
      if (winds.size && !world.still) { for (const [name, mixer] of winds) { if (drawn.things.has(name)) mixer.update((now - last0) / 1000); else winds.delete(name); } world.winds = winds.size; }
      if ((waters.length || oceans.length) && !world.still) { waterTime += (now - last0) / 1000; for (const w of waters) w.material.setUniform(0, waterTime); for (const o of oceans) o.material.setUniform(0, waterTime); }
      guyMarked(now);
      if (skyRig) {
        // (world.still, set by a check that measures something else: the clouds and the water held where they are)
        if (!world.still) { skyRig.time += (now - last0) / 1000; skyRig.material.setUniform(skyRig.at, skyRig.time); }
        skyRig.mesh.position.copy(camera.position); skyRig.mesh.scale.setScalar((camera.far * 0.9) / skyRig.radius);
      }
      placeMark();
      // (the sun's shadows as far as the view looks — three times how far it looks, 90 m to 4 km — set again only when
      // that has changed by a sixth: a nearer view's shadows sharp, a farther one's not cut off where it looks)
      { const want = Math.min(4000, Math.max(90, view.focus * 3)); if (Math.abs(want - sunLight.shadow.fitView) > sunLight.shadow.fitView / 6) sunLight.shadow.fitView = want; }
      drawWorld();
      // (the avatar over it: its own scene, its own camera — the colour kept, the depth its own)
      if (figure?.visible) {
        fitFigure();
        // (her pass alone tone-mapped, as a film is: the world's own colours, its grid's, as they are)
        renderer.autoClear = false;
        renderer.toneMapping = 4;
        renderer.toneMappingExposure = 0.72;
        renderer.render(figureScene, figureCamera);
        [renderer.toneMapping, renderer.toneMappingExposure] = worldTone;
        renderer.autoClear = true;
      }
      world.frames++;
      world.camera = [camera.position.x, camera.position.y, camera.position.z];
      world.target = [view.target.x, view.target.y, view.target.z];
      if (world.frames === 1) { world.steps["drew first frame"] = Math.round(performance.now() - first); $("steps").insertAdjacentHTML("beforeend", `<tr><td>drew first frame</td><td>${world.steps["drew first frame"]} ms</td></tr>`); }
      // (ready: its first frames drawn, and the conversation that was kept opened — its world all placed)
      if (world.frames >= 30 && opened0 && !world.ready) { world.ready = true; Promise.resolve().then(async () => { try { await drawing; } catch { /* (drawn or not: the sign goes) */ } loading.hide(); }); }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
    // The conversation that was kept, opened now — the frames already drawn: a world of thousands of things is seen
    // as it is placed, thing by thing, not after a black screen that lasts till the last one stands.
    if (store && restores) {
      // (carried over once from the browser's simpler store, then let go)
      const OLD = "matumi.workspace", old = localStorage.getItem(OLD);
      if (old) {
        try { const w = JSON.parse(old); if (w?.v === 1 && w.bundle) { const id = newId(); await store.conversations.put({ id, at: Date.now(), updated: Date.now(), title: null, bundle: w.bundle, chat: w.chat ?? "", history: w.history ?? [], view: w.view, grid: w.grid }); await store.meta.set("current", id); } } catch {}
        localStorage.removeItem(OLD);
      }
      // (the address's conversation: /<its id>/<window> opens it; /world/ alone begins a new one)
      const named = idInAddress();
      const c = named ? await store.conversations.get(named).catch(() => null) : null;
      if (c?.bundle) { if (await openConversation(c)) world.restored = { id: c.id, things: world2.made.things.length, turns: history.length }; }
      else if (named) await openConversation(null, named);
    }
    world.conversation = conversation.id;
    history_.replaceState(null, "", addressOf(conversation.id, !world.restored));
    window.matumiConversation = { id: () => conversation.id, new: newConversation, keep: () => keepWorkspace(), all: async () => (store ? store.conversations.all() : []) };
    // (the bar as the page opens: what she will be sent, reckoned)
    reckon();
    $("chat").hidden = false;
    opened0 = true;
  } catch (e) {
    world.error = String(e?.message ?? e);
    $("note").textContent = world.error;
    $("note").hidden = false;
    for (const c of ["world", "threers", "gpu", "sculta", "rootcause"]) if ($(`chip-${c}`).classList.contains("wait")) chip(c, "bad");
  }
}
