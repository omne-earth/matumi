// matumi's shim (shim.js): the one JavaScript file beside her core (pkg/matumi_bg.wasm and its glue, pkg/matumi.js), holding
// every browser dependence the core has, and the page's way in — as threers ships threejs-shim.js beside its own.
// What is not the browser is the core's (Rust); what is, is here. It is imported by the page and, in Node, by the
// checks: nothing of a browser's is touched as it loads.

import init, * as core from "./pkg/matumi.js";
// (the core by a name no section shadows: the voice's and the ear's loaders hold cores of their own named core)
const MATUMI = core;
import { AnimationMixer, Box3, Quaternion, Vector3 } from "../threers/threejs-shim.js";

let ready = null;
/// The core made ready, once (asked again: the same): `arg` its wasm — nothing (beside this file, in pkg/), a URL,
/// its bytes, a compiled module, or { module_or_path } as wasm-bindgen takes it. Its exports' memory is said back
/// (what the core holds: the status sheet's measure).
export function initMatumi(arg) {
  if (ready) return ready;
  const opts = arg && typeof arg === "object" && !(arg instanceof URL) && !(arg instanceof WebAssembly.Module) && !ArrayBuffer.isView(arg) && !(arg instanceof ArrayBuffer)
    ? { ...arg }
    : { module_or_path: arg ?? new URL("./pkg/matumi_bg.wasm", import.meta.url) };
  ready = init(opts).then((exports) => { Object.assign(PROVIDERS, JSON.parse(core.providersJson())); return exports; }).catch((e) => { ready = null; throw e; });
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
export function mindOf({ world, makes, inspects, body = null, opens = null, worlds = [], landmarks = () => [], goes = null, marks = null }) {
  const b = world[BRAIN];
  b.setMind({ makes, inspects, body, opens, worlds, landmarks, goes, marks });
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
export function askOf(provider, { key, model, fetch: f = fetch, waiting } = {}) {
  const p = PROVIDERS[provider];
  if (!p) throw new Error(`no provider ${provider} (there are: ${Object.keys(PROVIDERS).join(", ")})`);
  const anthropic = provider === "anthropic", name = p.name;
  const url = anthropic ? "https://api.anthropic.com/v1/messages" : "https://api.subq.ai/v1/chat/completions";
  const headers = anthropic
    ? { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json", ...(browser() ? { "anthropic-dangerous-direct-browser-access": "true" } : {}) }
    : { Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
  return async (body, heard) => {
    const request = core.requestOf(provider, JSON.stringify(body), model || p.model);
    let r;
    try { r = await patiently(() => f(url, { method: "POST", headers, body: request }), waiting); }
    catch (e) { if (e?.name === "AbortError") throw e; throw new Error(`${name} could not be reached, or closed the connection: try again`); }
    if (!r.ok) throw new Error(core.refusalOf(name, r.status, await r.text().catch(() => "")));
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
export const faceOf = (names, seed, lengths, walkName) => new core.Face(JSON.stringify(names), seed >>> 0, JSON.stringify(lengths ?? {}), walkName ?? undefined);
/// A rough track of a text's mouth's shapes, timed: [{ shape, at, until }].
export const roughTrack = (text) => JSON.parse(core.avatarTrack(String(text)));
/// A step of her walk: [heading, x, z, what she does — 0 turning, 1 stepping, 2 there and turning, 3 there and turned].
export const walkStep = (x, z, rot, tx, tz, turn, dt, pace) => Array.from(core.avatarWalk(x, z, rot, tx, tz, turn, dt, pace));
/// Her head's eased turn toward the view: [x, y, z, w].
export const gazeTurn = (turned, ahead, toView, on, dt) => Array.from(core.avatarGaze(Float64Array.from(turned), Float64Array.from(ahead), Float64Array.from(toView), !!on, dt));
/// The mouth's 15 shapes, and the moods' names.
export const avatarVisemes = () => core.avatarVisemes();
export const avatarMoods = () => core.avatarMoods();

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
  const MAX_BYTES = 24 * 1024 * 1024;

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
    let bytes, report = "", png = null;
    if (thing.core === "sculta") {
      const s = core.createSession();
      try {
        const out = s.eval(thing.pipe);
        // (its parts: every binding but a helper's, "_name")
        const parts = Object.entries(out?.parts ?? {}).filter(([n]) => !n.startsWith("_"));
        const leaky = parts.filter(([, p]) => p.watertight === false).map(([n]) => n);
        if (leaky.length) throw new Error(`not watertight: ${leaky.join(", ")} (sculta makes solids: close it)`);
        bytes = s.exportSceneBytes("glb");
        const tris = parts.reduce((n, [, p]) => n + (p.tris ?? 0), 0);
        report = `${parts.length} part${parts.length === 1 ? "" : "s"}, ${tris} triangles: ${parts.slice(0, 40).map(([n, p]) => `${n} ${p.size ? dims([p.size[0], p.size[1], p.size[2]]) : ""} (${p.tris} tris)`).join("; ")}${parts.length > 40 ? `; and ${parts.length - 40} more` : ""}`;
        if (out?.warnings?.length) report += `. Warnings: ${out.warnings.join("; ")}`;
        try { const lint = s.lint(); if (lint && !lint.clean) report += `. Lint: ${String(lint.text ?? "").slice(0, 1500)}`; } catch { /* (lint is advice; its absence is not an error) */ }
        // (its picture: every part of it together — the scene's, not its last part's alone)
        if (picture) { try { png = s.exportScenePngBytes(512, "quad"); } catch { png = null; } }
      } finally {
        s.free();
      }
    } else {
      core.eval(thing.pipe);
      bytes = core.exportBytes(thing.export, "glb");
    }
    if (!bytes?.length) throw new Error("it made nothing");
    if (bytes.length > MAX_BYTES) throw new Error(`too large: ${(bytes.length / 1e6).toFixed(1)} MB made, ${MAX_BYTES / 1e6} MB at most`);
    const size = glbSize(bytes);
    return { bytes, size, report: `${dims(size)} (width × depth × height)${report ? `; ${report}` : ""}`, png };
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
      if ([...bound.keys()].some((k) => !of(k))) { rc.reset(); bound.clear(); }
      // (an aspect's key: its pipe, and the pipes of those made before it that it may lean on)
      const key = (k) => ASPECT_ORDER.slice(0, ASPECT_ORDER.indexOf(k) + 1).filter((x) => k === "sky" ? x === "sky" : x !== "sky").map((x) => of(x)?.pipe ?? "").join("\n\u0000");
      const ensure = (k) => { const a = of(k); if (a && bound.get(k) !== key(k)) { rc.eval(a.pipe); bound.set(k, key(k)); } };
      if (aspect.aspect !== "sky") for (const k of ASPECT_ORDER.slice(0, ASPECT_ORDER.indexOf(aspect.aspect))) if (k !== "sky") ensure(k);
      ensure(aspect.aspect);
      const k = `${aspect.aspect}\n${key(aspect.aspect)}`;
      if (!kept.has(k)) {
        if (aspect.aspect === "sky") {
          const sky = JSON.parse(new TextDecoder().decode(rc.exportBytes(aspect.export, "sky_json")));
          if (!sky?.sun?.light_direction_target) throw new Error("its sky says no sun (a sky's pipe binds sky to what has a sky: neural_clouds, biome_world, planet_tile)");
          kept.set(k, { sky });
        } else {
          const bytes = rc.exportBytes(aspect.export, "glb");
          if (!bytes?.length) throw new Error("it made nothing");
          kept.set(k, { bytes, size: glbSize(bytes) });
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
    return make;
  }

  /// What the terrain-and-nature core says of a thing it made, by a detail (its inspect: summary, biomech, lods,
  /// geology, …): the thing made (its pipe) in the things' core, then asked.
  async function inspectThing(cores, thing, detail) {
    const core = typeof cores[thing.core] === "function" ? await cores[thing.core]() : cores[thing.core];
    if (thing.core !== "rootcause" || !core) throw new Error(`no core rootcause for thing "${thing.name}"`);
    core.eval(thing.pipe);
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
  function avatarOf(gltf, camera) {
    const figure = gltf.scene;
    const skinned = [];
    figure.traverse((o) => { if (o.isSkinnedMesh) skinned.push(o); });
    const faces = skinned.filter((o) => o.morphTargetDictionary && Object.keys(o.morphTargetDictionary).length);
    const names = Object.keys(faces[0]?.morphTargetDictionary ?? {});
    // (each shape's place in each face's morph targets, by its index among her names)
    const slots = faces.map((f) => names.map((n) => f.morphTargetDictionary[n]));
    const mixer = new AnimationMixer(figure);
    const actions = Object.fromEntries(gltf.animations.map((c) => [c.name, mixer.clipAction(c)]));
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
    const lengths = Object.fromEntries(gltf.animations.map((c) => [c.name, c.duration]));
    const face = faceOf(names, (Math.random() * 4294967296) >>> 0, lengths, walkName);
    const told = () => { state.mood = face.mood; state.blinks = face.blinks; state.glances = face.glances; state.spoken = face.spoken; state.speaking = face.speaking; state.life = face.life; };
    let playing = null;
    let turned = [0, 0, 0, 1];

    // (a gesture played once returns to its rest, the gesture it stood in before: its idle)
    const gesture = (name, fade = 0.4, once = false) => {
      const next = actions[name];
      if (!next) throw new Error(`no gesture ${name} (it has: ${Object.keys(actions).join(", ")})`);
      next.reset().play();
      if (playing && playing !== next) playing.crossFadeTo(next, fade, false);
      playing = next;
      state.gesture = name;
      face.gesture(name, fade, once);
    };
    const mouth = (name, weight) => face.mouth(name, weight);
    const mood = (name, fade = 0.4) => { face.setMood(name, fade); told(); };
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
    // (the head's pose as the gesture last set it: a held gesture may not set it again, and the turn
    // is laid over that pose, never over itself)
    const posed = new Quaternion(), ours = new Quaternion();
    function gazing(dt) {
      if (!head) return;
      if (head.quaternion.equals(ours)) head.quaternion.copy(posed);
      else posed.copy(head.quaternion);
      figure.updateMatrixWorld(true);
      head.getWorldPosition(at);
      toView.copy(camera.position).sub(at).normalize();
      facing(ahead);
      // (the turn toward the view, within the neck's reach, eased in — beyond its reach behind it, ahead: the core's)
      turned = gazeTurn(turned, ahead.toArray(), toView.toArray(), state.gaze, dt);
      want.set(...turned);
      // its head's world turn, the eased one laid over it, made its own again
      head.getWorldQuaternion(q).premultiply(want);
      head.parent.getWorldQuaternion(parent).invert();
      head.quaternion.copy(parent.multiply(q));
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
    return { figure, head, skinned, shapes: names.length, gestures: Object.keys(actions), state,
      gesture, mouth, mood, speak, say, life, hold, bounds, gaze, tick, goTo, walkName };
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
    let ids, reader, read, rate, lang, known, step;
    if (kokoro) {
      const tokens = new T.Tokenizer(configText), b = await bytes(said.style);
      const styles = new Float32Array(b.buffer, b.byteOffset, b.byteLength / 4);
      reader = core.Reader.begin();
      ids = (ipa) => tokens.ids(ipa);
      read = (is, speed) => { const row = 256 * Math.min(Math.max(is.length - 2, 0), styles.length / 256 - 1); return reader.read_timed(is, styles.slice(row, row + 256), speed); };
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
      async say(sentence, speed = 1) {
        const ipa = await phonemes(sentence);
        const is = ids(ipa);
        const timed = read(is, speed);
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

function serveMouth(base, files = base) {
  // The mouth's worker: the voice made off the page's thread (mouth-core.js: the text core, the phonemizer, the
  // voice's core with its pool of threads, its weights) — loaded once, then each sentence said in its turn: its
  // samples (given over, not copied), their rate, its phonemes, how long the voice held each. Its files are the page's own server's
  // (/models/mouth/: what make mouth-models copied in).

  const got = async (name) => { const r = await fetch(files + name); if (!r.ok) throw new Error(`the mouth's ${name}: ${r.status}`); return r; };
  const bytes = async (name) => new Uint8Array(await (await got(name)).arrayBuffer());
  // (a file a piece at a time, as it comes: how far it has come told to the page)
  const pieces = async (name, each) => {
    const r = await got(name), total = Number(r.headers.get("content-length")) || 0, reader = r.body.getReader();
    for (let done = 0; ;) {
      const { done: over, value } = await reader.read();
      if (over) break;
      each(value);
      done += value.length;
      self.postMessage({ type: "progress", done, total });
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
          const { pcm, rate, ipa, times } = await mouth.say(data.text, data.speed ?? 1);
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

  const got = async (name) => { const r = await fetch(files + name); if (!r.ok) throw new Error(`the ear's ${name}: ${r.status}`); return r; };
  const bytes = async (name) => new Uint8Array(await (await got(name)).arrayBuffer());
  const pieces = async (name, each) => {
    const r = await got(name), total = Number(r.headers.get("content-length")) || 0, reader = r.body.getReader();
    for (let done = 0; ;) {
      const { done: over, value } = await reader.read();
      if (over) break;
      each(value);
      done += value.length;
      self.postMessage({ type: "progress", done, total });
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
      port.onmessage = ({ data: samples }) => {
        if (!live || !open) return;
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
export function serveWorker(role, base, files = base) {
  if (role === "mouth") serveMouth(base, files);
  else if (role === "ear") serveEar(base, files);
  else if (role === "reader") serveReader();
  else throw new Error(`no worker ${role}`);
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
// (where the page is: the folder its world/ is in — "/" where it is served alone, "/<repo>/" on a project's Pages)
const pageBase = () => (typeof location === "undefined" ? "/" : location.pathname.replace(/world\/.*$/, "").replace(/[^/]*$/, ""));
// (where the models' files are fetched from: the page's own folder, unless its settings say another — a host of large
// files; their code, the scripts imported, always the page's own: a host of files may not serve them as scripts)
let filesBase = null;
const modelsAt = (role) => {
  const code = new URL(`${pageBase()}models/${role}/`, location.href).href;
  return { code, files: filesBase ? `${filesBase.replace(/\/?$/, "/")}models/${role}/` : code };
};
// (how many threads a core's pool made, as its steps said it — "7 threads up" — and, where none, whether the page was
// isolated: shared memory, threads, need it)
const threadsSaid = (steps, isolated) => {
  const n = Math.max(0, ...(steps ?? []).map((s) => Number(/^(\d+) threads up$/.exec(s)?.[1] ?? 0)));
  return n ? `${n} threads` : isolated ? "1 thread" : "1 thread, not isolated";
};
/// A worker of this shim's started: its role, its models' folders (their code, their files).
function workerOf(role) {
  const { code, files } = modelsAt(role);
  const src = `import { serveWorker } from ${JSON.stringify(import.meta.url)};\nserveWorker(${JSON.stringify(role)}, ${JSON.stringify(code)}, ${JSON.stringify(files)});\n`;
  return new Worker(URL.createObjectURL(new Blob([src], { type: "text/javascript" })), { type: "module", name: role });
}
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
  function mouthOf({ avatar, told = () => {}, sounds = () => {} }) {
    const state = { there: null, loaded: false, failed: null, muted: false, voice: null, said: 0, sounding: false, last: null, steps: [] };
    let worker = null, loading = null, ctx = null, out = null, id = 0, generation = 0, endsAt = 0, run = null, chain = Promise.resolve();
    // (a run of sentences one track, and how far her mouth opens with its sound: the core's)
    const runs = runsOf();
    const asked = new Map(), sources = new Set();
    // (what it has to say: sentences asked and not yet played, and those sounding — told when it begins and ends)
    let waiting = 0, voiced = false;
    // (voicing: while her sound plays — not while a sentence is still being made, which may take a while: her body moves
    // as her voice is heard, and not before; state.making says a sentence is being made)
    const voicing = () => { const on = sources.size > 0; state.sounding = on; state.making = waiting > 0; if (on !== voiced) { voiced = on; state.voicing = on; sounds(on); } };

    /// Whether the voice's models are here (asked of the server once).
    const there = () => (state.there ??= fetch(`${modelsAt("mouth").files}mouth.json`, { method: "HEAD" }).then((r) => r.ok, () => false).then((ok) => { state.there = ok; if (!ok) told("", "none"); return ok; }));
    /// The voice loaded (once): its worker, its core, its weights.
    const load = () => (loading ??= new Promise((ok, no) => {
      told("wait", "loading");
      worker = workerOf("mouth");
      worker.onerror = (e) => { e.preventDefault?.(); state.failed = e.message || "the voice's worker did not start"; told("bad", "failed"); no(new Error(state.failed)); };
      worker.onmessage = ({ data }) => {
        if (data.type === "step") state.steps.push(data.step);
        else if (data.type === "progress") told("wait", data.total ? `loading ${Math.round((100 * data.done) / data.total)}%` : "loading");
        else if (data.type === "loaded") { Object.assign(state, { loaded: true, voice: data.voice, dtype: data.dtype, isolated: data.isolated }); told("on", `${voiceLabel(data.voice)} · ${threadsSaid(state.steps, data.isolated)}`); ok(); }
        else if (data.type === "memory") { for (const w of memoryWaits.splice(0)) w(data); }
        else if (data.type === "failed") { state.failed = data.message; told("bad", "failed"); no(new Error(data.message)); }
        else if (data.type === "said") { const a = asked.get(data.id); asked.delete(data.id); if (a) (data.error ? a.no(new Error(data.error)) : a.ok(data)); }
      };
      worker.postMessage({ type: "load" });
    }));
    const made = (text) => new Promise((ok, no) => { const n = ++id; asked.set(n, { ok, no }); worker.postMessage({ type: "say", id: n, text }); });
    /// The sound's way out, made (or woken) in a visitor's own gesture: a browser gives no sound before one.
    const wake = () => {
      if (!ctx) { ctx = new AudioContext(); out = ctx.createGain(); out.gain.value = state.muted ? 0 : 1; out.connect(ctx.destination); }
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
      source.onended = () => { sources.delete(source); voicing(); };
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
      }).catch((e) => { state.failed = String(e?.message ?? e); told("bad", "failed"); }).finally(() => { waiting = Math.max(0, waiting - 1); voicing(); });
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
    const mute = (on) => { state.muted = !!on; if (out) out.gain.value = on ? 0 : 1; if (on) stop(); };
    /// Whether a sentence would be spoken aloud now.
    const speaks = () => state.there === true && !state.muted && !state.failed;
    /// What its worker's cores hold now ({ bytes, model }), or null where it is not loaded (asked, answered at once).
    const memoryWaits = [];
    const memory = () => (worker && state.loaded ? new Promise((ok) => { memoryWaits.push(ok); worker.postMessage({ type: "memory" }); setTimeout(() => ok(null), 3000); }) : Promise.resolve(null));
    return { state, memory, there, load, say, stop, mute, wake, speaks, clock: () => (ctx ? { time: ctx.currentTime, state: ctx.state } : null) };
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
      worker.postMessage({ type: "load" });
    }));
    /// Listening begun, in a visitor's own gesture (a browser gives a microphone to one): the microphone asked for,
    /// its sound handed to the worker. Throws what the browser said where it gives none.
    const start = async () => {
      if (state.listening) return;
      stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      try {
        await load();
        ctx = new AudioContext();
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
    return { state, memory, there, load, start, stop };
  }
  return { earOf };
})();

// --- the page: mounted on its document — its markup the page's own (index.html), all else here -------------------

/// The world in the page, mounted on its markup: the renderer and its scene, the world as code made and drawn, the
/// view in the visitor's hands, the avatar, her voice and her ear, the brain and its conversations, the status
/// sheet. Its cores beside this one (threers, sculta, rootcause) taken from where this shim is; what the page says of
/// itself on window.matumiWorld (and the rest a check reads: matumiAvatar, matumiMouth, matumiEar, matumiBrain,
/// matumiConversation, matumiShadows).
export async function mountMatumi(document = globalThis.document) {
  const { initThreers, WebGLRenderer, Scene, PerspectiveCamera, GLTFLoader, DirectionalLight, HemisphereLight, Mesh, PlaneGeometry, MeshStandardMaterial, Color, Raycaster, Vector3, Box3, Euler, Quaternion, Group, PMREMGenerator, RoomEnvironment, BufferGeometry, Float32BufferAttribute, LineSegments, LineBasicMaterial, SphereGeometry } = await import(new URL("../threers/threejs-shim.js", import.meta.url).href);
  const { loadSculta } = await import(new URL("../sculta/edge.mjs", import.meta.url).href);
  const { RootcauseWasm } = await import(new URL("../rootcause/rootcause.mjs", import.meta.url).href);
  // what the page says of itself (a check reads it): each step's time, the frames drawn, the things,
  // the avatar, the plan, an error
  const world = window.matumiWorld = { ready: false, error: null, steps: {}, frames: 0, things: [], plan: [] };
  const $ = (id) => document.getElementById(id);
  // the status: a pill in the head (ready, loading, failed) that opens its sheet — each part a tile (its word, its
  // state: "<word>: <state>" its title too), the plan and the timings folded beneath them
  $("status").addEventListener("click", () => $("status-sheet").showModal());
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
    const src = await fetch(`${pageBase()}worlds/${file}`).then((r) => r.text()), shipped = inventoryShipped();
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
    const renderer = await step("made threers renderer", () => WebGLRenderer.create(canvas, { antialias: true, backend }));
    world.backend = renderer.backend;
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
          // (rootcause: its things' and its aspects' — the land's, the water's, what grows — each a core of its own)
          const lands = (() => { try { return aspectsCore; } catch { return null; } })();
          const both = (...cs) => cs.reduce((n, c) => n + (memOf(c) ?? 0), 0) || undefined;
          for (const [name, b] of [["threers", memOf(threersCore)], ["world", memOf(worldCore)], ["sculta", memOf(made.sculta)], ["rootcause", both(made.rootcause, lands)]]) parts.push([name, b ?? null]);
          for (const part of ["voice", "ear"]) { const c = cores.get(part); parts.push(c ? [c[0], c[1], true] : [part, null]); }
          if (performance.memory) parts.push(["heap", performance.memory.usedJSHeapSize, true]);
        } catch {}
        const rows = memoryRows(parts);
        world.memory = Object.fromEntries(rows);
        $("memory").innerHTML = rows.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join("");
      };
      // (the voice's and the ear's cores, asked of their workers: by their models' names — kokoro, piper, parakeet)
      const cores = new Map();
      const askCores = () => {
        try {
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
        r = Math.max(r, Math.abs(b.min.x), Math.abs(b.max.x), Math.abs(b.min.z), Math.abs(b.max.z), b.max.y);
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
      flyTo(new Vector3(...viewAtEdge(gridRadius, rise)), middle, 0.9);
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
      sculta: async () => loadSculta(await WebAssembly.compile(await bytesOf(new URL("../sculta/sculta.wasm", import.meta.url).href))),
      rootcause: async () => RootcauseWasm.init(await bytesOf(new URL("../rootcause/rootcause_wasm.wasm", import.meta.url).href)),
    };
    const loaded = {};
    const coreOf = async (name) => {
      if (!loaded[name]) { loaded[name] = await timed(`loaded ${name} core`, makers[name]); chip(name, "on"); }
      return loaded[name];
    };
    // (an aspect made by makers.js, in a terrain-and-nature core of the aspects' own — they lean on one another by
    // the words they bind, so they are made in their order, apart from the things'; a thing made by makers.js —
    // sculta's solids held watertight — each kept by what it is, so what the brain's tool has made already is
    // drawn from what it made)
    let aspectsCore = null;
    const makeAspect = aspectsOf(async () => { aspectsCore ??= await timed("loaded rootcause core (the land's)", makers.rootcause); chip("rootcause", "on"); return aspectsCore; });
    // (each thing's size, by its name: what the brain places by)
    const built = new Map(), sizes = new Map();
    const makes = async (t, { picture = false } = {}) => {
      const k = `${t.core}\n${t.export}\n${t.pipe}`;
      if (!built.has(k) || (picture && !built.get(k).png)) built.set(k, await makeThing({ sculta: () => coreOf("sculta"), rootcause: () => coreOf("rootcause") }, t, { picture }));
      return built.get(k);
    };
    const scenery = async (glb) => (await loader.parseAsync(glb.buffer.slice(glb.byteOffset, glb.byteOffset + glb.byteLength), "")).scene;

    // what the world is drawn as, by name: each thing, each aspect laid (land, water, growth), the
    // avatar — each made again, or taken away, when a plan names it
    const drawn = { things: new Map(), aspects: new Map() };
    const down = new Raycaster(new Vector3(), new Vector3(0, -1, 0));
    // (past the land's edge, its edge carried out: the height of the land at the nearest of its edge — a thing set
    // there stands as at the edge, the grid fitted out to take it in)
    const heightAt = (x, z, name) => {
      if (!land) return 0;
      down.set(new Vector3(x, 10000, z), new Vector3(0, -1, 0));
      const hit = down.intersectObject(land, true)[0];
      if (hit) return hit.point.y;
      const b = (land.userData.box ??= new Box3().setFromObject(land)), inset = 0.25;
      const ex = Math.min(Math.max(x, b.min.x + inset), b.max.x - inset), ez = Math.min(Math.max(z, b.min.z + inset), b.max.z - inset);
      down.set(new Vector3(ex, 10000, ez), new Vector3(0, -1, 0));
      const edge = down.intersectObject(land, true)[0];
      if (!edge) throw new Error(`thing "${name}" at [${x}, ${z}] is not over the land, nor near its edge`);
      return edge.point.y;
    };

    // an aspect laid (made by its worldlike's core): the land under everything, in the flat ground's
    // place; what lies on it (water, growth) after it
    world.aspectsMade = [];
    // (shadows: what stands casts them and takes them; what lies flat — the land, water, roads, snow — takes them)
    const shade = (obj, cast) => obj.traverse((o) => { if (o.isMesh) { o.castShadow = cast; o.receiveShadow = true; } });
    const layAspect = async (a, all) => {
      const by = a.worldlike || "its own";
      const glb = (await timed(`made ${by} ${a.aspect}`, () => makeAspect(a, all), `${a.aspect} "${a.name}"`)).bytes;
      const obj = await timed(`laid ${by} ${a.aspect}`, () => scenery(glb), `${a.aspect} "${a.name}"`);
      shade(obj, !["land", "water", "roads", "snow"].includes(a.aspect));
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
      if (obj) scene.remove(obj);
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
        m.opacity = creating ? 0.42 * m.userData.whole.opacity : m.userData.whole.opacity;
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
    const placeThing = async (t) => {
      await coreOf(t.core);
      const got = await timed(`made ${t.worldlet || t.name} thing`, () => makes(t), `thing "${t.name}"${t.worldlet ? "" : ` (its own, ${t.core})`}`);
      const glb = got.bytes;
      sizes.set(t.name, got.size);
      const obj = await timed(`placed ${t.worldlet || t.name} thing`, () => scenery(glb), `thing "${t.name}"`);
      const y = standThing(obj, t);
      shade(obj, true);
      // (its triangles kept by the core, by its name, where it is plain: what its tile is joined from, its glow made of)
      obj.userData.plain = partsKeep(t.name, glb);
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
    const takeThing = (name) => {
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
    let skyIsNow = new Color(SKY.color);
    const paintSky = () => {
      scene.background = shows.dome ? new Color(SKY.color) : skyIsNow;
      world.skyHidden = !!shows.dome;
      layGrid();
    };
    const light = async (made) => {
      const skyIs = made.aspects?.find((x) => x.aspect === "sky");
      let l;
      if (skyIs) {
        const d = (await timed(`made ${skyIs.worldlike || "its own"} sky`, () => makeAspect(skyIs, made.aspects), `sky "${skyIs.name}"`)).sky;
        l = lightOf(d.sun);
        world.aspectsMade = world.aspectsMade.filter((x) => x.aspect !== "sky");
        world.aspectsMade.push({ aspect: "sky", name: skyIs.name, worldlike: skyIs.worldlike || "its own", sun: l.elevation });
      } else {
        l = lightOf(null, made.sky ?? SKY);
        world.aspectsMade = world.aspectsMade.filter((x) => x.aspect !== "sky");
      }
      // (its colours as the core says them: [r, g, b] linear, or as the page names one)
      for (const k of ["sun", "zenith", "ground", "background"]) l[k] = Array.isArray(l[k]) ? new Color().setRGB(...l[k]) : new Color(l[k]);
      skyIsNow = l.background;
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
    const turnBy = (dyaw, dpitch) => (about ? aboutView(dyaw, dpitch) : turnView(dyaw, dpitch));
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
      const [near, far] = viewDepth(view.focus, camera.position.length(), gridRadius, firstFar);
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
    for (const t of inOrder(world.made.things)) await placeThing(t);
    if (drawn.things.size >= BATCH_FROM) { batchAll(world.made.things); flushBatches(); }
    fitGrid();
    for (const c of ["sculta", "rootcause"]) if (!loaded[c] && !(c === "rootcause" && aspectsCore)) chip(c, "", "idle");

    // the avatar: the page's own (?avatar=<its body>, an avatar made for the page, served by name), not a thing of
    // the world — at the visitor's side: at the view's bottom left, always, turned a little toward the view's middle,
    // whatever the view does. It is drawn in the world's own scene, small and very near the view (a third of a
    // metre before it, as a game draws what its player holds), so that it keeps its place on the page and nothing
    // of the world comes before it. Alive (avatar.js): its gestures cross-faded, its face's layers (a mouth's
    // shape, a mood, speech, blinks and glances), its head toward the view. A toggle at its foot shows and hides
    // it (kept in this browser). What it can do is the page's to drive (window.matumiAvatar): a check, the mouth.
    // (its body: ?avatar=, else .env's, as /settings.json says it)
    const settings = await fetch(`${pageBase()}settings.json`).then((r) => r.json()).catch(() => ({}));
    // (and where the voice's and the ear's files are fetched from, where it says: a host of large files)
    filesBase = typeof settings.files === "string" && /^https:\/\//.test(settings.files) ? settings.files : null;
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
      const r = await fetch(`${pageBase()}avatar/${encodeURIComponent(body)}.glb`);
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
      avatar = avatarOf(gltf, figureCamera);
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
        figure.scale.set(size * Math.cos(Math.atan2(-x, NEAR)), size, size);
        figure.position.set(x, -h / 2 + 0.03 * h, -NEAR);
      };
      world.avatar.at = { from: "the view's middle, toward its left", by: OFF };
      const whoShown = () => { whoButton.classList.toggle("off", !shown); whoButton.title = `avatar: ${shown ? "shown" : "hidden"}`; whoButton.setAttribute("aria-pressed", String(shown)); };
      const show = (on) => { shown = !!on; localStorage.setItem("matumi.avatar", shown ? "shown" : "hidden"); whoShown(); };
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
    choice("world", "world", toWorld);
    choice("in", "zoom in", () => zoom(true));
    choice("out", "zoom out", () => zoom(false));
    // (the view's way: first person, ×; about the middle, ○)
    const switchMode = () => { about = !about; localStorage.setItem("matumi.view", about ? "about" : "first"); modeShown(); if (about) pivotAtMiddle(); };
    const mode = choice("mode", "", switchMode);
    // (the view turned to the grid's globe's middle, the turning about it held there: then a drag, or the arrows, left
    // or right swing the view round the globe's own axis; held till the view is flown elsewhere)
    choice("centre", "view: the globe's middle", () => {
      if (!about) switchMode();
      flyTo(camera.position.clone(), new Vector3(0, 0, 0), 0.6);
      pivot = new Vector3(0, 0, 0);
      pivotHeld = true;
      world.pivot = { by: "the globe's middle", at: [0, 0, 0], away: Math.round(camera.position.length() * 1000) / 1000 };
    });
    // (Right Shift switches it too, but while typing)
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
    const saveButton = choice("save", "save the world to a file", () => saveWorld());
    const openButton = choice("open", "open a world from a file", () => $("open-file").click());
    gap();
    choice("new", "a new conversation", () => newConversation());
    choice("list", "the conversations", () => listConversations());
    // (and, after a gap, help and the avatar's toggle: below the list)
    gap();
    views.append($("help"), $("who"));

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
    const walkView = (dt) => {
      if (!held.size) return;
      const [right, forth, up, yaw, pitch] = MATUMI.uiKeysHeld([...held]);
      if (yaw || pitch) { const step = TURN_RATE * (fast ? 2 : 1) * Math.min(dt, 0.1); turnBy(yaw * step, pitch * step); }
      if (!right && !forth && !up) return;
      // (its pace as large as what the view looks at — a walk's near a pebble, a world's across, with no ceiling: a land
      // or a solar system crossed alike — at 0.7 of what it was; Shift, faster)
      const over = Math.abs(camera.position.y - (floorAt(camera.position.x, camera.position.z) ?? 0));
      const speed = viewPace(over, view.focus, fast, dt);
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
      shown: false,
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
      fitGrid();
      world.plan = changes;
      world.moving = [...moving.keys()];
      $("plan").innerHTML = rows(changes, after, "new") + $("plan").innerHTML.replaceAll(' class="new"', "");
      // (what is new brought into view: a thing added, or a land, water, cliffs or roads laid or laid again)
      const fresh = [...r.fresh.things.map((n) => drawn.things.get(n)), ...r.fresh.aspects.map((k) => drawn.aspects.get(k))].filter(Boolean);
      // (but not after a world drawn whole: the view stays where it was brought for it, inside the dome)
      if (fresh.length && !counting) frameOn(fresh);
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
    const BRAIN = "matumi.brain";
    const keyOf = (b = brainIs()) => localStorage.getItem(PROVIDERS[b].store) ?? "";
    // (whose key is used: the one chosen; else the one there is a key for)
    const brainIs = () => { const b = localStorage.getItem(BRAIN); return b in PROVIDERS ? b : Object.keys(PROVIDERS).find((k) => localStorage.getItem(PROVIDERS[k].store)) ?? "subq"; };
    const keyButton = $("key"), sheet = $("key-sheet");
    const keyShown = () => { keyButton.classList.toggle("on", !!keyOf()); keyButton.title = `key: ${keyOf() ? PROVIDERS[brainIs()].name : "none"}`; };
    keyShown();
    // (the sheet: a tab a service, its key in the field; saved, that service is the brain)
    let tab = brainIs();
    const showTab = (b) => {
      tab = b;
      for (const t of sheet.querySelectorAll(".tab")) t.setAttribute("aria-selected", String(t.dataset.brain === b));
      $("key-value").value = keyOf(b);
      $("key-value").setAttribute("aria-label", `${PROVIDERS[b].name} key`);
      $("key-model").textContent = `${PROVIDERS[b].name}: ${PROVIDERS[b].model}`;
    };
    const askKey = () => { showTab(brainIs()); sheet.showModal(); $("key-value").focus(); };
    keyButton.addEventListener("click", askKey);
    for (const t of sheet.querySelectorAll(".tab")) t.addEventListener("click", () => { showTab(t.dataset.brain); $("key-value").focus(); });
    $("key-cancel").addEventListener("click", () => sheet.close());
    $("key-info").addEventListener("click", () => { const about = $("key-about"); about.hidden = !about.hidden; $("key-info").setAttribute("aria-expanded", String(!about.hidden)); });
    $("key-forget").addEventListener("click", () => { localStorage.removeItem(PROVIDERS[tab].store); if (localStorage.getItem(BRAIN) === tab) localStorage.removeItem(BRAIN); $("key-value").value = ""; keyShown(); sheet.close(); });
    $("key-form").addEventListener("submit", () => { const k = $("key-value").value.trim(); if (k) { localStorage.setItem(PROVIDERS[tab].store, k); localStorage.setItem(BRAIN, tab); } keyShown(); thinkShown(); });

    // (the service asked: streamed — the connection alive while it thinks, its words told as they come — and
    // patient: busy, or the connection lost, asked again after a wait, the wait said in the bubble)
    let waiting = null, own = null;
    // (a turn stopped: its request broken off where it is, nothing more asked in it)
    let stopping = null;
    const stopped = () => Object.assign(new Error("stopped"), { name: "AbortError" });
    const ask = (body, heard) => {
      if (stopping?.signal.aborted) return Promise.reject(stopped());
      const signal = stopping?.signal;
      const asked = (own ?? askOf(brainIs(), { key: keyOf(), waiting: (secs) => waiting?.(secs), fetch: (url, init) => fetch(url, { ...init, signal }) }))(body, heard);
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
        body: avatar ? { gestures: avatar.gestures, gesture: (g) => avatar.gesture(g, 0.4, true), mood: (m) => avatar.mood(m) } : null,
        inspects: ({ aspect, all, thing }, detail) => (aspect ? makeAspect.inspect(aspect, all, detail) : inspectThing({ rootcause: () => coreOf("rootcause") }, thing, detail)) });
      return { mind, prompt: system({ name, gestures: avatar?.gestures ?? [], mind }) };
    })());
    let history = [];
    // how hard it thinks: dots at the chat's top right, one a level its service takes, least first — the one chosen
    // and those before it lit; kept in this browser, asked with each request from then on
    const EFFORT = "matumi.effort";
    const effortOf = () => { const all = PROVIDERS[brainIs()].efforts, e = localStorage.getItem(EFFORT) ?? "medium"; return all.includes(e) ? e : all.includes("medium") ? "medium" : all[0]; };
    const thinkShown = () => {
      const all = PROVIDERS[brainIs()].efforts, at = all.indexOf(effortOf()), box = $("think");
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
      bar.title = said.title;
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
      b.title = `chat: ${folded ? "hidden" : "shown"}`;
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
    // (Enter sends; while she answers it does nothing — only the button stops her)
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
    const mouth = avatar ? mouthOf({ avatar, told: (state, word) => chip("voice", state, word), sounds: (on) => { phase.set("voicing", on); voiced(on); } }) : null;
    window.matumiMouth = mouth;
    const voiceButton = $("voice");
    const voiceShown = () => { const on = !mouth.state.muted; voiceButton.classList.toggle("off", !on); voiceButton.title = `voice: ${on ? "on" : "off"}`; voiceButton.setAttribute("aria-pressed", String(on)); };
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
        saidBox.focus();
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
    const saveWorld = () => {
      const b = world2.bundle(), stamp = new Date().toISOString().slice(0, 16).replace(/[-:]/g, "").replace("T", "-");
      const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([JSON.stringify(b, null, 2) + "\n"], { type: "application/json" })), download: `world-${stamp}.json` });
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      world.saved = { things: world2.made.things.length, kept: b.kept.length, bytes: JSON.stringify(b).length };
    };
    // what is known of the open world beside its code: its .info (worlds/<name>.info — its map, its slice, its landmarks
    // with their places), read when a world is opened or a conversation is, by its file's name; none where there is none
    let worldInfo = null;
    const readInfo = async (file) => {
      const name = String(file ?? "").replace(/\.hcl$/, "");
      worldInfo = null;
      if (!/^[\w.-]+$/.test(name)) return;
      try { const r = await fetch(`${pageBase()}worlds/${encodeURIComponent(name)}.info`); if (r.ok) worldInfo = await r.json(); } catch { /* (none) */ }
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
      const from = new Vector3(...viewToward(target.toArray(), here(), away, 40));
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
    canvas.addEventListener("click", (e) => {
      if (!mark || !downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 5) return;
      const r = canvas.getBoundingClientRect();
      orbPick.setFromCamera({ x: ((e.clientX - r.left) / r.width) * 2 - 1, y: -((e.clientY - r.top) / r.height) * 2 + 1 }, camera);
      if (!orbPick.intersectObject(mark.orb, false).length) return;
      const p = mark.place, rows = [];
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
      const r = await fetch(`${pageBase()}worlds/${encodeURIComponent(name)}.hcl`);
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
      if (gridRadius !== sized && camera.position.length() > 0.95 * gridRadius) frameThings(world2.made.things);
      world.opened = { from, things: world2.made.things.length };
      if (!byHer) reckon();
      keepWorkspace();
      return true;
    };
    $("open-file").addEventListener("change", async (e) => { const f = e.target.files?.[0]; e.target.value = ""; e.target.blur(); canvas.focus({ preventScroll: true }); if (f) await openWorld(await f.text(), f.name); });
    window.matumiBrain = { get own() { return !!own; }, setAsk(f) { own = f ?? null; }, talk, code: () => world2.text, kept: () => world2.kept.map((k) => k.name), bundle: () => world2.bundle(), open: openWorld };

    // each conversation kept in the browser's database (store.js), by its id (a UUID), so a reload drops nothing: its
    // world (as "save" makes it), its chat as it reads, what the brain remembers of it (its pictures with it), the
    // view, the grid's size — kept after every turn, a world opened, the grid extended, and whenever the page is hidden
    // or left; one opened again by its address (/world/<its id>) — /world/ alone, or a world named in the address,
    // begins a new one. A new conversation: its own id, the world empty again, the one before kept as it was.
    const restores = !params.get("world");
    const store = await openStore().catch(() => null);
    const fresh = () => ({ id: newId(), at: Date.now(), title: null });
    let conversation = fresh();
    // (hoisted, so a click before the page has loaded calls it harmlessly: nothing kept until all it keeps is there)
    function keepWorkspace() {
      try { if (!store || !world2 || !log) return; } catch { return; }
      // (kept only once there is something of it: a conversation never spoken in, its world untouched, is not)
      if (!MATUMI.convKeeps(history.length, world2.made.things.length)) return;
      const c = { ...conversation, updated: Date.now(), bundle: world2.bundle(), info: worldInfo, chat: log.innerHTML, calls: calls.innerHTML, history, mind: mindKept(), view: { camera: camera.position.toArray(), target: view.target.toArray() }, grid: { scale: gridScale } };
      store.conversations.put(c).then(() => store.meta.set("current", c.id)).then(() => { world.kept = { id: c.id, things: world2.made.things.length, turns: c.history.length }; store.persist(); })
        .catch((e) => note(`the conversation not kept: ${e.message ?? e}`, "bad"));
    }
    // (its address, /world/<its id>: where the page is, so a reload, a link or the browser's back opens it)
    const history_ = window.history;
    // (its id read of the address, its address made: the core's)
    // (the address read and made within the page's own folder: "/" served alone, "/<repo>/" on a project's Pages)
    const idInAddress = () => MATUMI.convIdIn(`/${location.pathname.slice(pageBase().length)}`) ?? null;
    const addressOf = (id) => `${pageBase().slice(0, -1)}${MATUMI.convAddress(id, location.search, location.hash)}`;
    // (a conversation opened: kept, its world, words, history, view and grid as they were; one not in this browser,
    // or none, begun empty under its id)
    const empty = () => ({ format: "world", version: 1, file: "empty.hcl", world: "", kept: world2.bundle().kept });
    // (what she has of the world, kept with the conversation: whether she has been told of it as it is, whether its
    // code is in her memory — by the code's print (FNV-1a), so a page made again goes on where it was: nothing told
    // her again, the world's code she holds not let go, her history as it was, its prompt's cache whole)
    function mindKept() { try { return { seen: printOf(world2.seen), known: !!world2.known }; } catch { return null; } }
    async function openConversation(c, id = c?.id ?? newId()) {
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
      reckon();
      return true;
    }
    async function newConversation() {
      try { if (!world2) return; } catch { return; }
      if (busy) { note("a new conversation once she has answered", "bad"); return; }
      keepWorkspace();
      mouth?.stop();
      if (await openConversation(null)) history_.pushState(null, "", addressOf(conversation.id));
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
          if (armed) { armed = false; li.classList.remove("armed"); return; }
          $("list-sheet").close();
          if (c.id === conversation.id || busy) return;
          keepWorkspace();
          mouth?.stop();
          if (await openConversation(c)) history_.pushState(null, "", addressOf(c.id));
        });
        li.append(b, del);
        list.append(li);
      }
      $("list-sheet").showModal();
    }
    // (a click outside the sheet — on its backdrop, the dialog itself — closes it)
    $("list-sheet").addEventListener("click", (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });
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
    if (store && restores) {
      // (carried over once from the browser's simpler store, then let go)
      const OLD = "matumi.workspace", old = localStorage.getItem(OLD);
      if (old) {
        try { const w = JSON.parse(old); if (w?.v === 1 && w.bundle) { const id = newId(); await store.conversations.put({ id, at: Date.now(), updated: Date.now(), title: null, bundle: w.bundle, chat: w.chat ?? "", history: w.history ?? [], view: w.view, grid: w.grid }); await store.meta.set("current", id); } } catch {}
        localStorage.removeItem(OLD);
      }
      // (the address's conversation: /world/<its id> opens it; /world/ alone begins a new one)
      const named = idInAddress();
      const c = named ? await store.conversations.get(named).catch(() => null) : null;
      if (c?.bundle) { if (await openConversation(c)) world.restored = { id: c.id, things: world2.made.things.length, turns: history.length }; }
      else if (named) await openConversation(null, named);
    }
    world.conversation = conversation.id;
    history_.replaceState(null, "", addressOf(conversation.id));
    window.matumiConversation = { id: () => conversation.id, new: newConversation, all: async () => (store ? store.conversations.all() : []) };
    // (the bar as the page opens: what she will be sent, reckoned)
    reckon();
    $("chat").hidden = false;

    // drawn, a frame at a time
    const first = performance.now();
    let last = first;
    const draw = () => {
      const now = performance.now();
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
      last = now;
      fitDepth();
      placeMark();
      // (the sun's shadows as far as the view looks — three times how far it looks, 90 m to 4 km — set again only when
      // that has changed by a sixth: a nearer view's shadows sharp, a farther one's not cut off where it looks)
      { const want = Math.min(4000, Math.max(90, view.focus * 3)); if (Math.abs(want - sunLight.shadow.fitView) > sunLight.shadow.fitView / 6) sunLight.shadow.fitView = want; }
      renderer.render(scene, camera);
      // (the avatar over it: its own scene, its own camera — the colour kept, the depth its own)
      if (figure?.visible) {
        fitFigure();
        // (her pass alone tone-mapped, as a film is: the world's own colours, its grid's, as they are)
        renderer.autoClear = false;
        renderer.toneMapping = 4;
        renderer.toneMappingExposure = 0.72;
        renderer.render(figureScene, figureCamera);
        renderer.toneMapping = 0;
        renderer.autoClear = true;
      }
      world.frames++;
      world.camera = [camera.position.x, camera.position.y, camera.position.z];
      world.target = [view.target.x, view.target.y, view.target.z];
      if (world.frames === 1) { world.steps["drew first frame"] = Math.round(performance.now() - first); $("steps").insertAdjacentHTML("beforeend", `<tr><td>drew first frame</td><td>${world.steps["drew first frame"]} ms</td></tr>`); }
      if (world.frames === 30) world.ready = true;
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  } catch (e) {
    world.error = String(e?.message ?? e);
    $("note").textContent = world.error;
    $("note").hidden = false;
    for (const c of ["world", "threers", "gpu", "sculta", "rootcause"]) if ($(`chip-${c}`).classList.contains("wait")) chip(c, "bad");
  }
}
