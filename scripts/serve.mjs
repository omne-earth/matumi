// matumi's page served locally: the page, its cores, its worlds, its models and its avatar, from this origin alone,
// with the headers that isolate the page (COOP/COEP: the cores' threads share memory).
//
//   /world/ and /world/<id>  -> www/index.html             (the page; a conversation's address opens it)
//   /cores/<core>/<file>     -> artifacts/cores/<core>/…   (the cores: matumi's made by make build, the rest fetched)
//   /models/<file>           -> artifacts/models/…         (the voice's and the ear's models)
//   /avatar/<file>           -> artifacts/avatar/…         (the avatars)
//   /worlds/<file>           -> worlds/<file>              (the worlds, as code, and what is known of each)
//   /settings.json           -> made here                  (the avatar, and the worlds the page holds)
//
// usage: node scripts/serve.mjs [port] [avatar]   (port 1790; avatar Female_Adult_08)
import { createServer } from "node:http";
import { readdirSync, readFileSync, createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { join, normalize, extname, resolve } from "node:path";

const root = resolve(new URL("..", import.meta.url).pathname);
const port = Number(process.argv[2] || 1790);
const avatar = process.argv[3] || "Female_Adult_08";
const artifacts = join(root, "artifacts");

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".wasm": "application/wasm",
  ".json": "application/json", ".info": "application/json", ".glb": "model/gltf-binary", ".hcl": "text/plain; charset=utf-8",
  ".txt": "text/plain; charset=utf-8", ".bin": "application/octet-stream",
};
const HEADERS = { "Cross-Origin-Opener-Policy": "same-origin", "Cross-Origin-Embedder-Policy": "require-corp", "Cross-Origin-Resource-Policy": "same-origin", "Cache-Control": "no-cache" };

// (what the page is told: its avatar, and each world — its name, what it is, how large its code, its landmarks)
const settings = () => {
  const worlds = readdirSync(join(root, "worlds")).filter((f) => f.endsWith(".hcl")).sort().map((f) => {
    const text = readFileSync(join(root, "worlds", f), "utf8"), name = f.slice(0, -4);
    let info = null;
    try { info = JSON.parse(readFileSync(join(root, "worlds", `${name}.info`), "utf8")); } catch { /* (none) */ }
    const about = info?.about ?? (info?.slice ? `${info.world}: a slice of its map ${info.slice.metres.east_west} × ${info.slice.metres.north_south} m about ${info.slice.centre.lat}, ${info.slice.centre.lon}, ${info.holds?.things ?? "?"} things` : null);
    return { name, about: about ?? (text.split("\n")[0].match(/^#\s*(.*)$/)?.[1] ?? "").replace(/:$/, ""), bytes: Buffer.byteLength(text), landmarks: info?.landmarks?.length ?? 0 };
  });
  return JSON.stringify({ avatar, worlds });
};

createServer(async (req, res) => {
  const path = normalize(new URL(req.url, "http://x").pathname).replace(/^(\.\.[/\\])+/, "");
  if (path === "/" || path === "/index.html" || path === "/world") { res.writeHead(302, { Location: "/world/" }); return res.end(); }
  if (path === "/settings.json") {
    const body = settings();
    res.writeHead(200, { "Content-Type": TYPES[".json"], "Content-Length": Buffer.byteLength(body), ...HEADERS });
    return res.end(req.method === "HEAD" ? undefined : body);
  }
  let file, within;
  if (path === "/world/" || /^\/world\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}\/?$/.test(path)) { within = join(root, "www"); file = join(within, "index.html"); }
  else for (const [prefix, dir] of [["/cores/", join(artifacts, "cores")], ["/models/", join(artifacts, "models")], ["/avatar/", join(artifacts, "avatar")], ["/worlds/", join(root, "worlds")]]) {
    if (path.startsWith(prefix)) { within = dir; file = join(dir, path.slice(prefix.length)); break; }
  }
  if (!file) { res.writeHead(404); return res.end("not here"); }
  file = normalize(file);
  if (!file.startsWith(within + "/")) { res.writeHead(403); return res.end(); }
  try {
    const s = await stat(file);
    if (!s.isFile()) throw new Error("not a file");
    res.writeHead(200, { "Content-Type": TYPES[extname(file)] || "application/octet-stream", "Content-Length": s.size, ...HEADERS });
    if (req.method === "HEAD") return res.end();
    createReadStream(file).on("error", () => res.destroy()).pipe(res);
  } catch {
    if (!res.headersSent) res.writeHead(404);
    res.end("not here");
  }
}).listen(port, "127.0.0.1", () => console.log(`matumi: http://127.0.0.1:${port}/world/`));
