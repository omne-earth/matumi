# matumi

matumi is an open world agent. matumi's cores are downloaded once and are local in the browser. The API keys used
to reach the model also stay in the browser, and you define the completions url in settings. The observer 
interacts with matumi via voice or text, matumi does the same with the added expression of her avatar body.

There is the main world, the biome and the model dashboard. Once can create ecology in biome and model physical objects.
There are preset worlds, biomes, object presets to get you started. When the world is too empty, simply ask matumi
what is available.

To the limits of precaution, matumi can express herself on demand. However, in the future, we anticipate her to be
expressive naturally. For instance, one can ask for "a victory dance".

What world shall we build? Let's go! 

Live Demo: https://world.omne.earth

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

## Long Operating Context: How matumi uses Savant

With the help of  SubQ's Savant (`subq-savant-1.4`) long context (4M), we were able to model
complex, elaborate worlds like a 320-room tower world with a lot of room and context to spare
as well load New York's map. And emphasis that this happens in-context, meaning matumi could recall and 
operate on large, complex worlds by virtue of her memory alone.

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

## Development

The loop is: change a file, build, serve, look.

```
make build && make serve   # then open http://127.0.0.1:1790/world/
make test                  # the core's tests
```

Where a change goes:
- **The core** (`crates/matumi/src/`): the world's engine, her brain and its tools, and the page's reckonings.
  Rust, compiled to WebAssembly. A change here needs `make build`.
- **The shim** (`crates/matumi/web/shim.js`): what needs the browser: the scene, the workers, the chat, the
  conversations kept in the browser. `make build` copies it beside the core.
- **The page** (`www/index.html`): its markup and its look. The local server reads it as it is: reload the page.
- **Her texts** (`crates/matumi/system/`): her prompt and one file for each verb of each ability. They are
  compiled into the core.
- **The inventory** (`crates/matumi/inventory/`): the ready-made things and lands, one file each. Compiled in.
- **The worlds** (`worlds/`): each a file of code, with what is known of it beside it (`.info`).

The local server sends the isolation headers itself. A static host cannot, so `make site` adds the service
worker that does it in the browser. Build the site and serve that folder with any plain file server to see the
page as a visitor gets it.

## Files

- `crates/matumi/`: the core, in Rust, compiled to WebAssembly.
  - The world's engine: reading, checking and planning a world against another.
  - The brain: her tools, her prompt (`system/`), the inventory of ready-made things (`inventory/`).
  - The page's reckonings: the view, the grid, the avatar's face, the voice's timing.
  - The one JavaScript shim the page loads beside it (`web/shim.js`).
- `www/index.html`: the page.
- `worlds/`: the worlds, as code, with what is known of each (`.info`).
- `scripts/serve.mjs`: a local server, with the headers the page needs (COOP/COEP).

## Credits

matumi is built on the work of these projects. Each keeps its own licence.

| Part | Project | What it does here | Licence |
|---|---|---|---|
| Rendering | [threers](https://github.com/eugenehp/threers) | Draws the world: three.js on WebGPU and WebGL2, written in Rust | MIT and Apache-2.0 |
| Solid modelling | [sculta](https://github.com/wrong-nebula/sculta) | Makes the things she models | GPL-3.0-or-later |
| Terrain and nature | [rootcause](https://github.com/wrong-nebula/rootcause) | Makes lands, water, skies and what grows | MIT |
| Voice | [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) | Speech synthesis | Apache-2.0 |
| Phonemes | [espeak-ng](https://github.com/espeak-ng/espeak-ng) | Turns text into phonemes for the voice | GPL-3.0 |
| Ear | [Parakeet Realtime EOU 120M](https://huggingface.co/nvidia/parakeet_realtime_eou_120m-v1) (NVIDIA) | Speech recognition | NVIDIA's licence for the model, on its model card |
| Avatars | [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) | Her body, her face shapes and her gestures | MIT |
| Maps | [OpenStreetMap](https://www.openstreetmap.org/copyright), from [Geofabrik](https://download.geofabrik.de/)'s extracts | The cities in `worlds/` | ODbL 1.0, © OpenStreetMap contributors |
| Page isolation | [coi-serviceworker](https://github.com/gzuidhof/coi-serviceworker) | Gives the page its threads on a static host | MIT |

## Licence

matumi's own code is under the GNU General Public License, version 3 or later (`LICENSE`). The cities in
`worlds/` are under the ODbL 1.0 (`worlds/LICENSE`). The cores and models the page loads keep their own
licences, listed in `NOTICE`.

## Disclaimer
This project was created by, for and with naturally as well as synthetically intelligence.
Omne shall not be liable for the worlds that are built with it, for what a model says or does through it,
or for any loss or damage that comes from its use. It is given as it is, with no warranty, as its licence says.
