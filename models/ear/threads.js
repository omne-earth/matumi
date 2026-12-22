// burn's thread pool in the browser (crates/threads): a burn core built with threads (WASM
// atomics, shared memory), started in the calling worker, and its pool's threads, each a worker
// of its own on the same module and the same memory (the page is cross-origin isolated: shared
// memory is allowed). As wasm-bindgen-rayon does it, its files by the URLs the page gives (a packed
// page's are blob URLs).
//
// start(glue, wasm): glue the core's wasm-bindgen module's URL, wasm its module's URL; gives the
// core's module, ready, its pool's threads running (each said "up").

// a pool thread: the same core on the same memory, then one thread's work (it never returns)
const THREAD = `self.onmessage = async ({ data: { glue, module, memory } }) => {
  let m;
  try {
    m = await import(glue);
    await m.default({ module_or_path: module, memory });
  } catch (e) {
    return self.postMessage({ error: String(e?.message || e) });
  }
  self.postMessage({ up: true });
  try { m.threads_run(); } catch (e) { self.postMessage({ error: "its work: " + String(e?.message || e) }); }
};`;

// how many at most: the device's cores, less this worker's own, at most 16 (more adds little)
export function count() {
  return Math.max(1, Math.min((navigator.hardwareConcurrency || 2) - 1, 16));
}

// The pool's size is the device's (count): not measured. It was, at each first start — a probe
// timed at a few sizes, the winner kept — and that measuring left the pool dead: a core is one
// instance a worker (its glue gives the first again), its pool is made once, so the first size
// tried was the pool, and its threads were ended after its probe; the first work after waited
// for ever (a first visit: nothing kept yet). The probe measured nothing besides (0 ms at every
// size: a sum the compiler folds). A measure worth keeping needs a worker of its own a size and
// work that is work (docs/WEB-MIGRATION.md: tune.rs).

// tell(step): each step said as it is done (a check reads them); threads: how many (the
// device's, count, by default; a check's: 0, none)
// (each core started once a worker: its pool can be made once, its module is the same on a second
// import; a second start, after a load that failed later on, gets the first's)
const started = new Map();
export function start(glue, wasm, tell = () => {}, threads) {
  if (!started.has(glue)) {
    const p = (async () => {
      let n = threads;
      if (n === undefined) n = count();
      return (await begin(glue, wasm, tell, n)).core;
    })();
    started.set(glue, p);
    // (a start that failed may be tried again)
    p.catch(() => started.delete(glue));
  }
  return started.get(glue);
}

async function begin(glue, wasm, tell, threads) {
  const core = await import(glue);
  tell("glue imported");
  const module = wasm instanceof WebAssembly.Module ? wasm : await WebAssembly.compile(await (await fetch(wasm)).arrayBuffer());
  tell("module compiled");
  const exports = await core.default({ module_or_path: module });
  const memory = exports.memory;
  tell(`core started, memory shared=${memory?.buffer instanceof SharedArrayBuffer}`);
  if (!(memory?.buffer instanceof SharedArrayBuffer) || threads < 1) return { core, workers: [] };
  const n = threads;
  // the threads first, each waiting for its work (rayon's build waits till every thread has
  // begun: made before them, it waits for ever); then the pool, which hands them their work
  const url = URL.createObjectURL(new Blob([THREAD], { type: "text/javascript" }));
  const workers = [];
  await Promise.all(Array.from({ length: n }, () => new Promise((up, no) => {
    const w = new Worker(url, { type: "module" });
    workers.push(w);
    w.onmessage = ({ data }) => (data?.error ? no(new Error("a pool thread: " + data.error)) : up());
    w.onerror = (e) => { e.preventDefault?.(); no(new Error(e.message || "a pool thread did not start")); };
    w.postMessage({ glue, module, memory });
  })));
  tell(`${n} threads up`);
  core.threads_begin(n);
  tell("pool made");
  URL.revokeObjectURL(url);
  return { core, workers };
}
