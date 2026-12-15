# matumi: the core built, tested, and the page served — locally, with the tools on the path:
#   cargo, with the wasm32-unknown-unknown target
#   wasm-bindgen-cli 0.2.130 (the version the crate pins: they must match)
#   wasm-opt (binaryen; optional: the core is smaller with it)
#   node (the page's server), curl and sha256sum (fetching what is not made here)
#
#   make build   the matumi core: artifacts/cores/matumi/{pkg/matumi_bg.wasm, pkg/matumi.js, shim.js}
#   make test    its tests (cargo)
#   make fetch   what is not made here, from the Hugging Face repo at its pinned commit: the other cores, the voice's
#                and the ear's models, the avatars — each folder's SHA256SUMS first, then each of its files, all
#                held to their sums (a folder already whole is kept)
#   make serve   the page at http://127.0.0.1:$(PORT)/world/
#
# artifacts/ (not in git) holds every core and model the page loads: matumi's, made here; the rest, fetched.

ARTIFACTS ?= artifacts
CORES     := $(ARTIFACTS)/cores
PORT      ?= 1790
AVATAR    ?= Female_Adult_08

# where what is not made here comes from: the Hugging Face repo's files at a commit (a later upload changes nothing
# fetched from this one), and which of its folders are fetched
HF_FILES ?= https://huggingface.co/omne-earth/matumi/resolve/37e291a9c875785a024c39cb5398e584bf0ab2d6
FETCHED  ?= cores/threers cores/sculta cores/rootcause models/mouth models/ear avatar

WASM := target/wasm/wasm32-unknown-unknown/release/matumi.wasm

.PHONY: build test fetch serve clean

build:
	CARGO_TARGET_DIR=target/wasm RUSTFLAGS="--remap-path-prefix=$(CURDIR)=/src" \
	  cargo build --release --target wasm32-unknown-unknown --lib -p matumi
	rm -rf $(CORES)/matumi.part && mkdir -p $(CORES)/matumi.part
	wasm-bindgen $(WASM) --target web --out-dir $(CORES)/matumi.part/pkg --out-name matumi --no-typescript \
	  --remove-name-section --remove-producers-section
	if command -v wasm-opt >/dev/null; then \
	  wasm-opt -Oz --enable-bulk-memory --enable-sign-ext --enable-mutable-globals --enable-nontrapping-float-to-int \
	    -o $(CORES)/matumi.part/pkg/matumi_bg.wasm $(CORES)/matumi.part/pkg/matumi_bg.wasm; fi
	cp crates/matumi/web/shim.js $(CORES)/matumi.part/
	rm -rf $(CORES)/matumi && mv $(CORES)/matumi.part $(CORES)/matumi
	@echo "built: $(CORES)/matumi ($$(du -sh $(CORES)/matumi | cut -f1))"

test:
	cargo test -p matumi

fetch:
	@set -e; for d in $(FETCHED); do \
	  at="$(ARTIFACTS)/$$d"; \
	  if [ -f "$$at/SHA256SUMS" ] && (cd "$$at" && sha256sum -c --quiet SHA256SUMS 2>/dev/null); then echo "$$d: here"; continue; fi; \
	  mkdir -p "$$at"; curl -fsSL "$(HF_FILES)/$$d/SHA256SUMS" -o "$$at/SHA256SUMS"; \
	  while read -r sum f; do mkdir -p "$$at/$$(dirname "$$f")"; curl -fsSL "$(HF_FILES)/$$d/$$f" -o "$$at/$$f"; done < "$$at/SHA256SUMS"; \
	  (cd "$$at" && sha256sum -c --quiet SHA256SUMS) && echo "$$d: fetched, its sums held"; \
	done

serve:
	node scripts/serve.mjs $(PORT) $(AVATAR)

clean:
	rm -rf target $(CORES)/matumi $(CORES)/matumi.part
