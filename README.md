# matumi

An open world agent in a web page. matumi stands at the corner of your view, beside a 3D world that is
written as code. You talk with her, by keyboard or by voice. She reads the world's code, changes it, makes new
things for it, and walks you through it.

## How it uses Savant

matumi's brain is SubQ's Savant (`subq-savant-1.4`), through the SubQ API with the visitor's own key. The whole
world goes into her context at once.

- **The world is code.** Every world is an HCL file: its land, sky and water, and each thing with its place.
  When a world is opened, its whole code is put into Savant's context in one request, together with what is
  known of it: its map, its slice, its landmarks.
- **Cities are big.** `worlds/paris.hcl` is a slice of Paris made from OpenStreetMap, from the Eiffel Tower to
  Bastille: 15,352 buildings, parks and waters in 4.5 MB of code, about 1.6 million tokens. New York and Kyoto
  are there too. Savant holds a whole city in one request, so she can answer and change across all of it ("make
  every building on the Champ de Mars a little taller", "what is the tallest thing near Notre-Dame?") rather
  than through a summary.
- **Changes are edits to the code.** She changes the world by editing its file (`world change`). Each change is
  read and checked by the core and drawn at once; she is told what was made, and shown it.
- **The context is shown.** The bar under the chat says how much of Savant's 4M-token window the conversation
  holds: counted by SubQ after each turn, and estimated before.
- **Other brains fit too.** Anthropic's API works with a visitor's key as well. A world larger than half of a
  brain's window comes to it as its summary alone.

## Build and run

You need:
- `cargo`, with the `wasm32-unknown-unknown` target;
- `wasm-bindgen-cli` 0.2.130 (the version the crate pins);
- `wasm-opt` (optional);
- `node`, `curl` and `sha256sum`.

```
make build   # the matumi core into artifacts/cores/matumi/
make test    # its tests
make fetch   # the other cores, the voice's and the ear's models, the avatars (from Hugging Face)
make serve   # http://127.0.0.1:1790/world/
make site    # the page as a static site (site/), for GitHub Pages
make deploy  # site/ pushed as the gh-pages branch
```

`artifacts/` (not in git) holds everything the page loads: the core made here, and what is fetched from
[omne-earth/matumi](https://huggingface.co/omne-earth/matumi) on Hugging Face, at the commit the Makefile pins,
each file held to its folder's `SHA256SUMS`.

On GitHub Pages the page isolates itself with a service worker (`coi-serviceworker.js`), since Pages cannot send
the COOP/COEP headers its threads need. The voice's and the ear's scripts come from the site, and their files
(weights, cores) from Hugging Face.

## What is here

- `crates/matumi/`: the core, in Rust, compiled to WebAssembly.
  - The world's engine: reading, checking and planning a world against another.
  - The brain: her tools, her prompt (`system/`), the inventory of ready-made things (`inventory/`).
  - The page's reckonings: the view, the grid, the avatar's face, the voice's timing.
  - The one JavaScript shim the page loads beside it (`web/shim.js`).
- `www/index.html`: the page.
- `worlds/`: the worlds, as code, with what is known of each (`.info`).
- `scripts/serve.mjs`: a local server, with the headers the page needs (COOP/COEP).

## Credits

- **Maps:** © OpenStreetMap contributors, under the Open Database License (ODbL 1.0), from Geofabrik's extracts.
- **Rendering:** threers (three.js on WebGPU and WebGL2, in Rust).
- **Things and lands:** sculta (solid modelling) and rootcause (terrain and nature).
- **The voice:** Kokoro, with espeak-ng for its phonemes (GPL).
- **The ear:** Parakeet Realtime EOU.
- **The avatars:** Microsoft Rocketbox.

## Licence

matumi's own code is under the GNU General Public License, version 3 or later (`LICENSE`). The cities in
`worlds/` are under the ODbL 1.0 (`worlds/LICENSE`). The cores and models the page loads keep their own
licences, listed in `NOTICE`.
