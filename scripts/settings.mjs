// What the page is told (/settings.json): its avatar, the worlds it holds — each its name, what it is, how large its
// code, how many landmarks are known of it — and, where they are hosted apart, where the voice's and the ear's files
// are fetched from. Made by the local server as it is asked, and by make site for a static host.
// usage (a static host's): node scripts/settings.mjs <avatar> [files]
import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

export function settingsOf(root, avatar, files = null) {
  const worlds = readdirSync(join(root, "worlds")).filter((f) => f.endsWith(".hcl")).sort().map((f) => {
    const text = readFileSync(join(root, "worlds", f), "utf8"), name = f.slice(0, -4);
    let info = null;
    try { info = JSON.parse(readFileSync(join(root, "worlds", `${name}.info`), "utf8")); } catch { /* (none) */ }
    const about = info?.about ?? (info?.slice ? `${info.world}: a slice of its map ${info.slice.metres.east_west} × ${info.slice.metres.north_south} m about ${info.slice.centre.lat}, ${info.slice.centre.lon}, ${info.holds?.things ?? "?"} things` : null);
    return { name, about: about ?? (text.split("\n")[0].match(/^#\s*(.*)$/)?.[1] ?? "").replace(/:$/, ""), bytes: Buffer.byteLength(text), landmarks: info?.landmarks?.length ?? 0 };
  });
  return files ? { avatar, worlds, files } : { avatar, worlds };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [avatar = "Female_Adult_08", files = null] = process.argv.slice(2);
  console.log(JSON.stringify(settingsOf(resolve(new URL("..", import.meta.url).pathname), avatar, files)));
}
