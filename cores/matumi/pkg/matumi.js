/**
 * The brain: the world held by the engine, the mind's verbs over it, the first prompt, a turn. Its host the shim's.
 */
export class Brain {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        BrainFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_brain_free(ptr, 0);
    }
    /**
     * What abilities() gives now (JSON).
     * @returns {string}
     */
    abilitiesJson() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.brain_abilitiesJson(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    bundleJson() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.brain_bundleJson(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The inventory's catalogue (JSON); throws what the engine says.
     * @returns {string}
     */
    catalogJson() {
        let deferred2_0;
        let deferred2_1;
        try {
            const ret = wasm.brain_catalogJson(this.__wbg_ptr);
            var ptr1 = ret[0];
            var len1 = ret[1];
            if (ret[3]) {
                ptr1 = 0; len1 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred2_0 = ptr1;
            deferred2_1 = len1;
            return getStringFromWasm0(ptr1, len1);
        } finally {
            wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
        }
    }
    /**
     * The world changed (its edits as JSON): a Promise of the answer.
     * @param {string} edits
     * @returns {Promise<any>}
     */
    change(edits) {
        const ptr0 = passStringToWasm0(edits, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.brain_change(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * @returns {string}
     */
    changesJson() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.brain_changesJson(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * do(): its input (JSON) checked, its verb done — a Promise of the answer (JSON).
     * @param {string} input
     * @returns {Promise<any>}
     */
    do(input) {
        const ptr0 = passStringToWasm0(input, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.brain_do(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * @returns {string}
     */
    get file() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.brain_file(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    historyJson() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.brain_historyJson(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The inventory a world's file (JSON) would be read with: this world's, its kept worldlets added.
     * @param {string} b
     * @returns {string}
     */
    inventoryWith(b) {
        let deferred2_0;
        let deferred2_1;
        try {
            const ptr0 = passStringToWasm0(b, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ret = wasm.brain_inventoryWith(this.__wbg_ptr, ptr0, len0);
            deferred2_0 = ret[0];
            deferred2_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    get inventory() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.brain_inventory(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    keptJson() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.brain_keptJson(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {boolean}
     */
    get known() {
        const ret = wasm.brain_known(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {string}
     */
    lookJson() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.brain_lookJson(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    madeJson() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.brain_madeJson(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The brain over a world: { file, text, inventory (its files as JSON), gestures, bodies, makes, makesAspect,
     * changed, kept, sees, sizes (a Map), pictures (an Array) }. Throws what the engine says of the world.
     * @param {any} o
     */
    constructor(o) {
        const ret = wasm.brain_new(o);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        BrainFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * A world's file opened, its world read elsewhere already (`read`: the engine's answer for its text, read with
     * `inventoryWith` and this world's file name): a Promise of the answer, as open's.
     * @param {string} b
     * @param {string} read
     * @returns {Promise<any>}
     */
    openRead(b, read) {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(b, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(read, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.brain_openRead(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * A world's file opened (its bundle as JSON): a Promise of the answer (JSON).
     * @param {string} b
     * @returns {Promise<any>}
     */
    open(b) {
        const ptr0 = passStringToWasm0(b, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.brain_open(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * The first prompt, the same bytes every turn: who she is (her name), the world's language, what abilities()
     * gives, the inventory's catalogue, each core's own description of its language, her gestures.
     * @param {string} name
     * @param {string} gestures
     * @returns {string}
     */
    prompt(name, gestures) {
        let deferred4_0;
        let deferred4_1;
        try {
            let ptr0, len0, ptr1, len1;
            try {
                ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
                len0 = WASM_VECTOR_LEN;
                ptr1 = passStringToWasm0(gestures, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
                len1 = WASM_VECTOR_LEN;
            } catch (e) {
                if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
                if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
                throw e;
            }
            const ret = wasm.brain_prompt(this.__wbg_ptr, ptr0, len0, ptr1, len1);
            var ptr3 = ret[0];
            var len3 = ret[1];
            if (ret[3]) {
                ptr3 = 0; len3 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred4_0 = ptr3;
            deferred4_1 = len3;
            return getStringFromWasm0(ptr3, len3);
        } finally {
            wasm.__wbindgen_free(deferred4_0, deferred4_1, 1);
        }
    }
    /**
     * @returns {Promise<any>}
     */
    redo() {
        const ret = wasm.brain_redo(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {string | undefined}
     */
    get seen() {
        const ret = wasm.brain_seen(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * The mind's own: { makes, inspects, body, opens, worlds, landmarks, goes, marks }.
     * @param {any} o
     */
    setMind(o) {
        wasm.brain_setMind(this.__wbg_ptr, o);
    }
    /**
     * @param {boolean} v
     */
    set known(v) {
        wasm.brain_set_known(this.__wbg_ptr, v);
    }
    /**
     * @param {string | null} [v]
     */
    set seen(v) {
        var ptr0 = isLikeNone(v) ? 0 : passStringToWasm0(v, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len0 = WASM_VECTOR_LEN;
        wasm.brain_set_seen(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {boolean} v
     */
    set unseen(v) {
        wasm.brain_set_unseen(this.__wbg_ptr, v);
    }
    /**
     * @returns {string}
     */
    get text() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.brain_text(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The request's tools (JSON).
     * @returns {string}
     */
    toolsJson() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.brain_toolsJson(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * One turn: { ask, said, prompt, history, key, heard, counted, called, info, rounds, effort } — a Promise of its
     * answer (JSON: says, tried, did, times, usage, cut, history).
     * @param {any} o
     * @returns {Promise<any>}
     */
    turn(o) {
        const ret = wasm.brain_turn(this.__wbg_ptr, o);
        return ret;
    }
    /**
     * @returns {Promise<any>}
     */
    undo() {
        const ret = wasm.brain_undo(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {boolean}
     */
    get unseen() {
        const ret = wasm.brain_unseen(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * How many times the world has changed: what the shim keeps its read of `made` by.
     * @returns {number}
     */
    get version() {
        const ret = wasm.brain_version(this.__wbg_ptr);
        return ret >>> 0;
    }
}
if (Symbol.dispose) Brain.prototype[Symbol.dispose] = Brain.prototype.free;

/**
 * Her ear's gate: shut while she must not be heard (`shut`), and `after` ms past it.
 */
export class Gate {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        GateFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_gate_free(ptr, 0);
    }
    /**
     * @param {number} after
     */
    constructor(after) {
        const ret = wasm.gate_new(after);
        this.__wbg_ptr = ret;
        GateFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {boolean}
     */
    get open() {
        const ret = wasm.gate_open(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * Opened again (listening begun).
     */
    reset() {
        wasm.gate_reset(this.__wbg_ptr);
    }
    /**
     * At `now` (ms), she must not be heard (`shut`) or may: whether the ear is open, where that has changed.
     * @param {number} now
     * @param {boolean} shut
     * @returns {boolean | undefined}
     */
    tick(now, shut) {
        const ret = wasm.gate_tick(this.__wbg_ptr, now, shut);
        return ret === 0xFFFFFF ? undefined : ret !== 0;
    }
}
if (Symbol.dispose) Gate.prototype[Symbol.dispose] = Gate.prototype.free;

/**
 * The turn's phase, one for the whole page, from four facts (each set where it happens: the ear hears speech; a
 * turn is being answered; words of the answer wait to be said or are being said; her voice sounds) — and the face
 * it asks of her: a thinking look while she thinks, her own mood back after.
 */
export class Phase {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        PhaseFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_phase_free(ptr, 0);
    }
    /**
     * Her face on the phase just entered, from the mood she has (`mood`): the one to give her, else nothing.
     * @param {string} mood
     * @returns {string | undefined}
     */
    mood(mood) {
        const ptr0 = passStringToWasm0(mood, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.phase_mood(this.__wbg_ptr, ptr0, len0);
        let v2;
        if (ret[0] !== 0) {
            v2 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v2;
    }
    constructor() {
        const ret = wasm.phase_new();
        this.__wbg_ptr = ret;
        PhaseFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {string}
     */
    get now() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.phase_now(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * A fact set: the phase it comes to, where it changes (else nothing).
     * @param {string} fact
     * @param {boolean} on
     * @returns {string | undefined}
     */
    set(fact, on) {
        const val2 = +on;
        const ptr0 = passStringToWasm0(fact, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.phase_set(this.__wbg_ptr, ptr0, len0, val2);
        let v3;
        if (ret[0] !== 0) {
            v3 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v3;
    }
}
if (Symbol.dispose) Phase.prototype[Symbol.dispose] = Phase.prototype.free;

/**
 * Her voice's runs: one at a time.
 */
export class Runs {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        RunsFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_runs_free(ptr, 0);
    }
    constructor() {
        const ret = wasm.runs_new();
        this.__wbg_ptr = ret;
        RunsFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {number} t
     * @returns {number}
     */
    openAt(t) {
        const ret = wasm.runs_openAt(this.__wbg_ptr, t);
        return ret;
    }
    /**
     * The run's origin (where its clock starts), or nothing.
     * @returns {number | undefined}
     */
    get origin() {
        const ret = wasm.runs_origin(this.__wbg_ptr);
        return ret[0] === 0 ? undefined : ret[1];
    }
    /**
     * A sentence's sound placed (its track JSON, its loudness): JSON { fresh, shapes }.
     * @param {number} now
     * @param {number} start_at
     * @param {number} ends_at
     * @param {string} track
     * @param {Float64Array | number[]} loud
     * @param {number} peak
     * @param {number} step
     * @returns {string}
     */
    place(now, start_at, ends_at, track, loud, peak, step) {
        let deferred8_0;
        let deferred8_1;
        try {
            const val3 = +now;
            const val4 = +start_at;
            const val5 = +ends_at;
            const val6 = +peak;
            const val7 = +step;
            let ptr0, len0, ptr1, len1;
            try {
                ptr0 = passStringToWasm0(track, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
                len0 = WASM_VECTOR_LEN;
                ptr1 = passArrayF64ToWasm0(loud, wasm.__wbindgen_malloc);
                len1 = WASM_VECTOR_LEN;
            } catch (e) {
                if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
                if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
                throw e;
            }
            const ret = wasm.runs_place(this.__wbg_ptr, val3, val4, val5, ptr0, len0, ptr1, len1, val6, val7);
            deferred8_0 = ret[0];
            deferred8_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred8_0, deferred8_1, 1);
        }
    }
    /**
     * The run ended (what is said is stopped).
     */
    stop() {
        wasm.runs_stop(this.__wbg_ptr);
    }
}
if (Symbol.dispose) Runs.prototype[Symbol.dispose] = Runs.prototype.free;

/**
 * Her words said as they come: each sentence the moment it is whole, and, when they are all there, what is left.
 * Reckoned in UTF-16 units, as the page's strings are.
 */
export class Sentences {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        SentencesFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_sentences_free(ptr, 0);
    }
    /**
     * What is to be said now of `words` (all its words so far): the sentences whole since the last, or with `all`
     * the rest; nothing when none (or only white space).
     * @param {string} words
     * @param {boolean} all
     * @returns {string | undefined}
     */
    cut(words, all) {
        const val2 = +all;
        const ptr0 = passStringToWasm0(words, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.sentences_cut(this.__wbg_ptr, ptr0, len0, val2);
        let v3;
        if (ret[0] !== 0) {
            v3 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v3;
    }
    constructor() {
        const ret = wasm.sentences_new();
        this.__wbg_ptr = ret;
        SentencesFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) Sentences.prototype[Symbol.dispose] = Sentences.prototype.free;

/**
 * Steps' rows' names as they are given, each its own: the names given kept, and where each name's count goes on
 * from — a city's thousands of steps each named at once, not by searching all before it.
 */
export class Steps {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        StepsFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_steps_free(ptr, 0);
    }
    /**
     * A step's own name: "name", else "name (2)", "name (3)", … — the first not given yet.
     * @param {string} name
     * @returns {string}
     */
    key(name) {
        let deferred2_0;
        let deferred2_1;
        try {
            const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ret = wasm.steps_key(this.__wbg_ptr, ptr0, len0);
            deferred2_0 = ret[0];
            deferred2_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
        }
    }
    constructor() {
        const ret = wasm.steps_new();
        this.__wbg_ptr = ret;
        StepsFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) Steps.prototype[Symbol.dispose] = Steps.prototype.free;

/**
 * A streamed answer read as it comes — its server-sent events, a chunk of text at a time — and given whole at its
 * end, as one not streamed would be: a Chat Completions answer (SubQ), or a Messages API answer turned back (Anthropic).
 */
export class Stream {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        StreamFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_stream_free(ptr, 0);
    }
    /**
     * The answer whole (JSON): { choices: [{ message, finish_reason }], usage, counted }.
     * @returns {string}
     */
    answer() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.stream_answer(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * What went wrong, where the service said so in its stream.
     * @returns {string | undefined}
     */
    get failed() {
        const ret = wasm.stream_failed(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * A stream to read: "anthropic" (Messages API's events), else Chat Completions'.
     * @param {string} kind
     */
    constructor(kind) {
        const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.stream_new(ptr0, len0);
        this.__wbg_ptr = ret;
        StreamFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The next of its text: each whole line of it read (an event's data, JSON); the words so far, where more came —
     * else nothing. Throws where an event's data is not JSON.
     * @param {string} chunk
     * @returns {string | undefined}
     */
    push(chunk) {
        const ptr0 = passStringToWasm0(chunk, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.stream_push(this.__wbg_ptr, ptr0, len0);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        let v2;
        if (ret[0] !== 0) {
            v2 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v2;
    }
}
if (Symbol.dispose) Stream.prototype[Symbol.dispose] = Stream.prototype.free;

/**
 * A voice's reading of its sentences' times: the phonemes it has ids for, and how many frames each holds.
 */
export class Timing {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        TimingFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_timing_free(ptr, 0);
    }
    /**
     * The phonemes it knows (JSON, a list), the frames each holds.
     * @param {string} known
     * @param {number} step
     */
    constructor(known, step) {
        const val2 = +step;
        const ptr0 = passStringToWasm0(known, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.timing_new(ptr0, len0, val2);
        this.__wbg_ptr = ret;
        TimingFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * A sentence's times (JSON { lead, each, tail }, or "null").
     * @param {Float64Array | number[]} frames
     * @param {number} hop
     * @param {number} rate
     * @param {string} ipa
     * @returns {string}
     */
    times(frames, hop, rate, ipa) {
        let deferred5_0;
        let deferred5_1;
        try {
            const val3 = +hop;
            const val4 = +rate;
            let ptr0, len0, ptr1, len1;
            try {
                ptr0 = passArrayF64ToWasm0(frames, wasm.__wbindgen_malloc);
                len0 = WASM_VECTOR_LEN;
                ptr1 = passStringToWasm0(ipa, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
                len1 = WASM_VECTOR_LEN;
            } catch (e) {
                if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
                if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
                throw e;
            }
            const ret = wasm.timing_times(this.__wbg_ptr, ptr0, len0, val3, val4, ptr1, len1);
            deferred5_0 = ret[0];
            deferred5_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred5_0, deferred5_1, 1);
        }
    }
}
if (Symbol.dispose) Timing.prototype[Symbol.dispose] = Timing.prototype.free;

/**
 * The biome window's studio — a biome world or a planet's tile made from a few choices, as the terrain-and-nature
 * core's playground offers them — as JSON: { biomes, deserts, weathers: [[value, word]], planet: { lat, lon, elev:
 * [min, max, step, first] } }.
 * @returns {string}
 */
export function biomeStudio() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.biomeStudio();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * The studio's script for a biome world: the biome, a desert's kind where it is the desert, the weather, and how
 * much snow lies (none said where it is under a hundredth).
 * @param {string} biome
 * @param {string} desert
 * @param {string} weather
 * @param {number} snow
 * @returns {string}
 */
export function biomeWorldScript(biome, desert, weather, snow) {
    let deferred5_0;
    let deferred5_1;
    try {
        const val4 = +snow;
        let ptr0, len0, ptr1, len1, ptr2, len2;
        try {
            ptr0 = passStringToWasm0(biome, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(desert, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passStringToWasm0(weather, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.biomeWorldScript(ptr0, len0, ptr1, len1, ptr2, len2, val4);
        deferred5_0 = ret[0];
        deferred5_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred5_0, deferred5_1, 1);
    }
}

/**
 * @param {string} id
 * @param {string} window
 * @param {string} search
 * @param {string} hash
 * @returns {string}
 */
export function convAddress(id, window, search, hash) {
    let deferred5_0;
    let deferred5_1;
    try {
        let ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3;
        try {
            ptr0 = passStringToWasm0(id, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(window, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passStringToWasm0(search, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
            ptr3 = passStringToWasm0(hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len3 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr3) { wasm.__wbindgen_free(ptr3, len3 * 1, 1); }
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.convAddress(ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3);
        deferred5_0 = ret[0];
        deferred5_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred5_0, deferred5_1, 1);
    }
}

/**
 * @param {string} c
 * @param {string} args
 * @param {string} answer
 * @returns {string[]}
 */
export function convCallRow(c, args, answer) {
    let ptr0, len0, ptr1, len1, ptr2, len2;
    try {
        ptr0 = passStringToWasm0(c, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passStringToWasm0(args, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len1 = WASM_VECTOR_LEN;
        ptr2 = passStringToWasm0(answer, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len2 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
        throw e;
    }
    const ret = wasm.convCallRow(ptr0, len0, ptr1, len1, ptr2, len2);
    var v4 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v4;
}

/**
 * @param {string} grid
 * @returns {number}
 */
export function convGridScale(grid) {
    const ptr0 = passStringToWasm0(grid, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.convGridScale(ptr0, len0);
    return ret;
}

/**
 * @param {string} path
 * @returns {string | undefined}
 */
export function convIdIn(path) {
    const ptr0 = passStringToWasm0(path, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.convIdIn(ptr0, len0);
    let v2;
    if (ret[0] !== 0) {
        v2 = getStringFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
    }
    return v2;
}

/**
 * @param {number} turns
 * @param {number} things
 * @returns {boolean}
 */
export function convKeeps(turns, things) {
    const ret = wasm.convKeeps(turns, things);
    return ret !== 0;
}

/**
 * @param {string | null | undefined} seen
 * @param {boolean} known
 * @param {string | null} [print_now]
 * @returns {Uint8Array}
 */
export function convResumes(seen, known, print_now) {
    const val3 = +known;
    let ptr0, len0, ptr1, len1;
    try {
        ptr0 = isLikeNone(seen) ? 0 : passStringToWasm0(seen, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = isLikeNone(print_now) ? 0 : passStringToWasm0(print_now, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len1 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
        throw e;
    }
    const ret = wasm.convResumes(ptr0, len0, val3, ptr1, len1);
    var v4 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
    return v4;
}

/**
 * @param {string | null | undefined} title
 * @param {string} when
 * @returns {string}
 */
export function convRow(title, when) {
    let deferred3_0;
    let deferred3_1;
    try {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = isLikeNone(title) ? 0 : passStringToWasm0(title, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(when, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.convRow(ptr0, len0, ptr1, len1);
        deferred3_0 = ret[0];
        deferred3_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
    }
}

/**
 * @param {number} secs
 * @returns {string | undefined}
 */
export function convWhen(secs) {
    const ret = wasm.convWhen(secs);
    let v1;
    if (ret[0] !== 0) {
        v1 = getStringFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
    }
    return v1;
}

/**
 * @param {string} path
 * @returns {string | undefined}
 */
export function convWindowIn(path) {
    const ptr0 = passStringToWasm0(path, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.convWindowIn(ptr0, len0);
    let v2;
    if (ret[0] !== 0) {
        v2 = getStringFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
    }
    return v2;
}

/**
 * rawOf(bytes): each part { pos, nrm, idx, color, rough, metal } (typed arrays), or null where it is not plain.
 * @param {Uint8Array | number[]} bytes
 * @returns {any}
 */
export function glbParts(bytes) {
    const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.glbParts(ptr0, len0);
    return ret;
}

/**
 * @param {number} r
 * @param {boolean} up
 * @returns {any}
 */
export function gridDomeHalf(r, up) {
    const ret = wasm.gridDomeHalf(r, up);
    return ret;
}

/**
 * shadeLines: `out` (the lines' colour buffer) written from where the view is.
 * @param {Float32Array | number[]} pos
 * @param {Float32Array | number[]} tones
 * @param {Float32Array} out
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @param {number} nearest
 * @param {number} reach
 * @param {number} r
 * @param {number} g
 * @param {number} b
 */
export function gridShade(pos, tones, out, x, y, z, nearest, reach, r, g, b) {
    const val4 = +x;
    const val5 = +y;
    const val6 = +z;
    const val7 = +nearest;
    const val8 = +reach;
    const val9 = +r;
    const val10 = +g;
    const val11 = +b;
    let ptr0, len0, ptr1, len1, ptr2, len2;
    try {
        ptr0 = passArrayF32ToWasm0(pos, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArrayF32ToWasm0(tones, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
        ptr2 = passArrayF32ToWasm0(out, wasm.__wbindgen_malloc);
        len2 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 4, 4); }
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 4, 4); }
        throw e;
    }
    wasm.gridShade(ptr0, len0, ptr1, len1, ptr2, len2, out, val4, val5, val6, val7, val8, val9, val10, val11);
}

/**
 * @param {number} r
 * @returns {any}
 */
export function gridSquare(r) {
    const ret = wasm.gridSquare(r);
    return ret;
}

/**
 * inOrder: names and what each stands on (JSON lists) — the order, as indices.
 * @param {string} names
 * @param {string} on
 * @returns {Uint32Array}
 */
export function inOrderOf(names, on) {
    let ptr0, len0, ptr1, len1;
    try {
        ptr0 = passStringToWasm0(names, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passStringToWasm0(on, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len1 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
        throw e;
    }
    const ret = wasm.inOrderOf(ptr0, len0, ptr1, len1);
    var v3 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v3;
}

/**
 * The inventory's catalogue.
 * @param {string} inventory_files
 * @returns {string}
 */
export function inventoryCatalog(inventory_files) {
    let deferred2_0;
    let deferred2_1;
    try {
        const ptr0 = passStringToWasm0(inventory_files, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.inventoryCatalog(ptr0, len0);
        deferred2_0 = ret[0];
        deferred2_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
    }
}

/**
 * The shipped inventory's files as the engine takes them: { "<name>.hcl": text } (worldlets, then worldlikes).
 * @returns {string}
 */
export function inventoryShipped() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.inventoryShipped();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * The ground's block of floats: the four tiles' spans, their mean colours (12 floats, linear), where the detail is
 * whole and gone (metres), the roughness, the detail's strength, the lamps' and the sky's weights.
 * @param {Float64Array | number[]} tile_m
 * @param {Float64Array | number[]} mean
 * @param {number} near_m
 * @param {number} far_m
 * @param {number} roughness
 * @param {number} strength
 * @param {number} light
 * @param {number} sky
 * @param {number} show
 * @param {number} env
 * @returns {Float32Array}
 */
export function kitGround(tile_m, mean, near_m, far_m, roughness, strength, light, sky, show, env) {
    const val3 = +near_m;
    const val4 = +far_m;
    const val5 = +roughness;
    const val6 = +strength;
    const val7 = +light;
    const val8 = +sky;
    const val9 = +show;
    const val10 = +env;
    let ptr0, len0, ptr1, len1;
    try {
        ptr0 = passArrayF64ToWasm0(tile_m, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArrayF64ToWasm0(mean, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
        throw e;
    }
    const ret = wasm.kitGround(ptr0, len0, ptr1, len1, val3, val4, val5, val6, val7, val8, val9, val10);
    var v11 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v11;
}

/**
 * The ground's fragment shader, in WGSL (a biome land's baked colour, sharpened near the eye by its material sets).
 * @returns {string}
 */
export function kitGroundFragment() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.kitGroundFragment();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * The four material sets of a biome's land, by its splat map's channels (rock, ground cover, road, snow): JSON,
 * [[slot, metres a tile], …].
 * @param {string} biome
 * @returns {string}
 */
export function kitGroundSlots(biome) {
    let deferred2_0;
    let deferred2_1;
    try {
        const ptr0 = passStringToWasm0(biome, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.kitGroundSlots(ptr0, len0);
        deferred2_0 = ret[0];
        deferred2_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
    }
}

/**
 * The impostor's block of floats, for a pass (0: Tangram, 1: Far1): its crop, its bounds' radius, its atlas' side,
 * the cutout way (0: Tangram 6+1 with Far1), and — of a sky's description ("" for none) — the sun's direction.
 * @param {number} crop_x
 * @param {number} crop_y
 * @param {number} bounds_radius
 * @param {number} grid_side
 * @param {number} pass_kind
 * @param {number} cutout_mode
 * @param {number} atlas_width
 * @param {number} atlas_height
 * @param {string} sky_json
 * @param {number} daylight
 * @returns {Float32Array}
 */
export function kitImpostor(crop_x, crop_y, bounds_radius, grid_side, pass_kind, cutout_mode, atlas_width, atlas_height, sky_json, daylight) {
    const val2 = +crop_x;
    const val3 = +crop_y;
    const val4 = +bounds_radius;
    const val5 = +grid_side;
    const val6 = +pass_kind;
    const val7 = +cutout_mode;
    const val8 = +atlas_width;
    const val9 = +atlas_height;
    const val10 = +daylight;
    const ptr0 = passStringToWasm0(sky_json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.kitImpostor(val2, val3, val4, val5, val6, val7, val8, val9, ptr0, len0, val10);
    var v11 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v11;
}

/**
 * A tree's corners in a pass's mesh (0: Tangram, three bands; 1: Far1, one): [band, corner] pairs, flat, then how
 * many pairs there are is its length / 2; its triangles' indices by kitImpostorIndices.
 * @param {number} pass_kind
 * @returns {Float32Array}
 */
export function kitImpostorCorners(pass_kind) {
    const ret = wasm.kitImpostorCorners(pass_kind);
    var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v1;
}

/**
 * The impostor forest's fragment stage (fs_main), with what both stages share, in WGSL.
 * @returns {string}
 */
export function kitImpostorFragment() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.kitImpostorFragment();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {number} pass_kind
 * @returns {Uint32Array}
 */
export function kitImpostorIndices(pass_kind) {
    const ret = wasm.kitImpostorIndices(pass_kind);
    var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v1;
}

/**
 * The impostor forest's vertex stage (vs_custom), in WGSL.
 * @returns {string}
 */
export function kitImpostorVertex() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.kitImpostorVertex();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * The ocean's block of floats: the seconds gone by; a sky's description ("" for none: a fair day); the water's
 * level; the land's height grid (its points a side — 0 for none — their spacing, its origin in the core's x and y,
 * whether its rows run from the north); the world's seed.
 * @param {number} time
 * @param {string} sky_json
 * @param {number} water_level
 * @param {number} n
 * @param {number} cell_m
 * @param {number} origin_x
 * @param {number} origin_y
 * @param {boolean} rows_from_north
 * @param {number} seed
 * @param {number} daylight
 * @returns {Float32Array}
 */
export function kitOcean(time, sky_json, water_level, n, cell_m, origin_x, origin_y, rows_from_north, seed, daylight) {
    const val2 = +time;
    const val3 = +water_level;
    const val4 = +n;
    const val5 = +cell_m;
    const val6 = +origin_x;
    const val7 = +origin_y;
    const val8 = +rows_from_north;
    const val9 = +seed;
    const val10 = +daylight;
    const ptr0 = passStringToWasm0(sky_json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.kitOcean(val2, ptr0, len0, val3, val4, val5, val6, val7, val8, val9, val10);
    var v11 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v11;
}

/**
 * The open ocean's fragment shader, in WGSL (the core's own renderer's sea).
 * @returns {string}
 */
export function kitOceanFragment() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.kitOceanFragment();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * The physical sky's rig, of a sky's description (rootcause's sky_json, as text): { sun, hemi, fog, tone_mapping,
 * radius, time_at, uniforms, block } — what the scene is set to, and the shader's block of floats.
 * @param {string} sky_json
 * @returns {string}
 */
export function kitSky(sky_json) {
    let deferred3_0;
    let deferred3_1;
    try {
        const ptr0 = passStringToWasm0(sky_json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.kitSky(ptr0, len0);
        var ptr2 = ret[0];
        var len2 = ret[1];
        if (ret[3]) {
            ptr2 = 0; len2 = 0;
            throw takeFromExternrefTable0(ret[2]);
        }
        deferred3_0 = ptr2;
        deferred3_1 = len2;
        return getStringFromWasm0(ptr2, len2);
    } finally {
        wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
    }
}

/**
 * The physical sky's fragment shader, in WGSL.
 * @returns {string}
 */
export function kitSkyFragment() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.kitSkyFragment();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * The SmartImposter's block of floats: its manifest; a sky's description ("" for none: a sun high in the south);
 * how much of a day's light there is; where the thing stands, how it is turned (radians) and sized; its atlases'
 * width and height in texels.
 * @param {string} manifest_json
 * @param {string} sky_json
 * @param {number} daylight
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @param {number} yaw
 * @param {number} scale
 * @param {number} atlas_width
 * @param {number} atlas_height
 * @returns {Float32Array}
 */
export function kitSmart(manifest_json, sky_json, daylight, x, y, z, yaw, scale, atlas_width, atlas_height) {
    const val3 = +daylight;
    const val4 = +x;
    const val5 = +y;
    const val6 = +z;
    const val7 = +yaw;
    const val8 = +scale;
    const val9 = +atlas_width;
    const val10 = +atlas_height;
    let ptr0, len0, ptr1, len1;
    try {
        ptr0 = passStringToWasm0(manifest_json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passStringToWasm0(sky_json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len1 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
        throw e;
    }
    const ret = wasm.kitSmart(ptr0, len0, ptr1, len1, val3, val4, val5, val6, val7, val8, val9, val10);
    var v11 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v11;
}

/**
 * The SmartImposter's box in three.js's axes, of the core's manifest (its smart_impostor_json, as text): six
 * floats — its size (x, y, z), its middle.
 * @param {string} manifest_json
 * @returns {Float64Array}
 */
export function kitSmartBox(manifest_json) {
    const ptr0 = passStringToWasm0(manifest_json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.kitSmartBox(ptr0, len0);
    var v2 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v2;
}

/**
 * The SmartImposter's fragment shader, in WGSL (a plant as its one box, ray-marched).
 * @returns {string}
 */
export function kitSmartFragment() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.kitSmartFragment();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * The water's block of floats: the seconds gone by, its baked colour map's size in texels (0, 0 for none), and — of a sky's
 * description (rootcause's sky_json as text; "" for none) — the sun's direction and the sky's colours.
 * @param {number} time
 * @param {number} map_width
 * @param {number} map_height
 * @param {string} sky_json
 * @param {number} daylight
 * @returns {Float32Array}
 */
export function kitWater(time, map_width, map_height, sky_json, daylight) {
    const val2 = +time;
    const val3 = +map_width;
    const val4 = +map_height;
    const val5 = +daylight;
    const ptr0 = passStringToWasm0(sky_json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.kitWater(val2, val3, val4, ptr0, len0, val5);
    var v6 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v6;
}

/**
 * The flowmap water's fragment shader, in WGSL.
 * @returns {string}
 */
export function kitWaterFragment() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.kitWaterFragment();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {string} model
 * @returns {string}
 */
export function memoryCore(model) {
    let deferred2_0;
    let deferred2_1;
    try {
        const ptr0 = passStringToWasm0(model, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.memoryCore(ptr0, len0);
        deferred2_0 = ret[0];
        deferred2_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {number} b
 * @returns {string}
 */
export function memoryMb(b) {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.memoryMb(b);
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {string} rows
 * @returns {string}
 */
export function memoryRows(rows) {
    let deferred2_0;
    let deferred2_1;
    try {
        const ptr0 = passStringToWasm0(rows, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.memoryRows(ptr0, len0);
        deferred2_0 = ret[0];
        deferred2_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
    }
}

/**
 * partsDrop(name): a thing's triangles let go.
 * @param {string} name
 */
export function partsDrop(name) {
    const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    wasm.partsDrop(ptr0, len0);
}

/**
 * partsJoin(names, matrices): a tile's things joined, one set a stuff — [{ pos, nrm, idx, color, rough, metal }].
 * @param {string} names
 * @param {Float64Array | number[]} matrices
 * @returns {any}
 */
export function partsJoin(names, matrices) {
    let ptr0, len0, ptr1, len1;
    try {
        ptr0 = passStringToWasm0(names, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArrayF64ToWasm0(matrices, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
        throw e;
    }
    const ret = wasm.partsJoin(ptr0, len0, ptr1, len1);
    return ret;
}

/**
 * partsKeep(name, bytes): a thing's triangles kept by its name, read from its .glb — whether it is plain (kept).
 * @param {string} name
 * @param {Uint8Array | number[]} bytes
 * @returns {boolean}
 */
export function partsKeep(name, bytes) {
    let ptr0, len0, ptr1, len1;
    try {
        ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
        throw e;
    }
    const ret = wasm.partsKeep(ptr0, len0, ptr1, len1);
    return ret !== 0;
}

/**
 * partsShell(name, matrix, out): a thing's shell { pos, nrm, idx }, or null where it is not plain.
 * @param {string} name
 * @param {Float64Array | number[]} matrix
 * @param {number} out
 * @returns {any}
 */
export function partsShell(name, matrix, out) {
    const val3 = +out;
    let ptr0, len0, ptr1, len1;
    try {
        ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArrayF64ToWasm0(matrix, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
        throw e;
    }
    const ret = wasm.partsShell(ptr0, len0, ptr1, len1, val3);
    return ret;
}

/**
 * @param {Float64Array | number[]} min
 * @param {Float64Array | number[]} max
 * @returns {Float64Array}
 */
export function placeColumns(min, max) {
    let ptr0, len0, ptr1, len1;
    try {
        ptr0 = passArrayF64ToWasm0(min, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArrayF64ToWasm0(max, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
        throw e;
    }
    const ret = wasm.placeColumns(ptr0, len0, ptr1, len1);
    var v3 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v3;
}

/**
 * @param {Float64Array | number[]} cols
 * @param {Float64Array | number[]} lowest
 * @param {Float64Array | number[]} min
 * @param {Float64Array | number[]} max
 * @returns {Float64Array}
 */
export function placeFootprint(cols, lowest, min, max) {
    let ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3;
    try {
        ptr0 = passArrayF64ToWasm0(cols, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArrayF64ToWasm0(lowest, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
        ptr2 = passArrayF64ToWasm0(min, wasm.__wbindgen_malloc);
        len2 = WASM_VECTOR_LEN;
        ptr3 = passArrayF64ToWasm0(max, wasm.__wbindgen_malloc);
        len3 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr3) { wasm.__wbindgen_free(ptr3, len3 * 8, 8); }
        if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 8, 8); }
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
        throw e;
    }
    const ret = wasm.placeFootprint(ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3);
    var v5 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v5;
}

/**
 * @param {Float64Array | number[]} grounds
 * @param {number} min_y
 * @param {number} lift
 * @param {number} middle
 * @returns {Float64Array}
 */
export function placeGaps(grounds, min_y, lift, middle) {
    const val2 = +min_y;
    const val3 = +lift;
    const val4 = +middle;
    const ptr0 = passArrayF64ToWasm0(grounds, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.placeGaps(ptr0, len0, val2, val3, val4);
    var v5 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v5;
}

/**
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @param {number} r
 * @returns {Float64Array}
 */
export function placeGridNearest(x, y, z, r) {
    const ret = wasm.placeGridNearest(x, y, z, r);
    var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v1;
}

/**
 * @param {number} reach
 * @param {number} scale
 * @returns {number}
 */
export function placeGridRadius(reach, scale) {
    const ret = wasm.placeGridRadius(reach, scale);
    return ret;
}

/**
 * @param {Float64Array | number[]} grounds
 * @param {number} min_y
 * @param {number} lift
 * @returns {number}
 */
export function placeStand(grounds, min_y, lift) {
    const val2 = +min_y;
    const val3 = +lift;
    const ptr0 = passArrayF64ToWasm0(grounds, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.placeStand(ptr0, len0, val2, val3);
    return ret;
}

/**
 * @param {number} x
 * @returns {number}
 */
export function placeThousandth(x) {
    const ret = wasm.placeThousandth(x);
    return ret;
}

/**
 * @param {number} x
 * @param {number} z
 * @returns {string}
 */
export function placeTile(x, z) {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.placeTile(x, z);
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {boolean} on
 * @param {boolean} placed
 * @param {boolean} moves
 * @param {boolean} made
 * @param {boolean} plain
 * @returns {boolean}
 */
export function placeTiled(on, placed, moves, made, plain) {
    const ret = wasm.placeTiled(on, placed, moves, made, plain);
    return ret !== 0;
}

/**
 * The plan from one resolved world to another (each as resolveWorld gave it).
 * @param {string} before
 * @param {string} after
 * @returns {string}
 */
export function planWorlds(before, after) {
    let deferred3_0;
    let deferred3_1;
    try {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(before, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(after, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.planWorlds(ptr0, len0, ptr1, len1);
        deferred3_0 = ret[0];
        deferred3_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
    }
}

/**
 * The studio's script for a planet's tile: where on the planet, how high, the weather.
 * @param {number} lat
 * @param {number} lon
 * @param {number} elev
 * @param {string} weather
 * @returns {string}
 */
export function planetTileScript(lat, lon, elev, weather) {
    let deferred5_0;
    let deferred5_1;
    try {
        const val2 = +lat;
        const val3 = +lon;
        const val4 = +elev;
        const ptr0 = passStringToWasm0(weather, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.planetTileScript(val2, val3, val4, ptr0, len0);
        deferred5_0 = ret[0];
        deferred5_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred5_0, deferred5_1, 1);
    }
}

/**
 * printOf(text).
 * @param {string} text
 * @returns {string}
 */
export function printOf(text) {
    let deferred2_0;
    let deferred2_1;
    try {
        const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.printOf(ptr0, len0);
        deferred2_0 = ret[0];
        deferred2_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {string} provider
 * @returns {string}
 */
export function providerAddress(provider) {
    let deferred2_0;
    let deferred2_1;
    try {
        const ptr0 = passStringToWasm0(provider, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.providerAddress(ptr0, len0);
        deferred2_0 = ret[0];
        deferred2_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {string} address
 * @returns {string | undefined}
 */
export function providerOf(address) {
    const ptr0 = passStringToWasm0(address, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.providerOf(ptr0, len0);
    let v2;
    if (ret[0] !== 0) {
        v2 = getStringFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
    }
    return v2;
}

/**
 * @returns {string}
 */
export function providersJson() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.providersJson();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {string} name
 * @param {number} status
 * @param {string} text
 * @returns {string}
 */
export function refusalOf(name, status, text) {
    let deferred4_0;
    let deferred4_1;
    try {
        const val3 = +status;
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.refusalOf(ptr0, len0, val3, ptr1, len1);
        deferred4_0 = ret[0];
        deferred4_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred4_0, deferred4_1, 1);
    }
}

/**
 * A chat's request (JSON) as a provider takes it (JSON): "subq" or "anthropic".
 * @param {string} provider
 * @param {string} body
 * @param {string} model
 * @returns {string}
 */
export function requestOf(provider, body, model) {
    let deferred4_0;
    let deferred4_1;
    try {
        let ptr0, len0, ptr1, len1, ptr2, len2;
        try {
            ptr0 = passStringToWasm0(provider, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(body, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passStringToWasm0(model, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.requestOf(ptr0, len0, ptr1, len1, ptr2, len2);
        deferred4_0 = ret[0];
        deferred4_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred4_0, deferred4_1, 1);
    }
}

/**
 * A world resolved: its file's name and text, and the inventory's files ({ name: text }).
 * @param {string} file
 * @param {string} src
 * @param {string} inventory_files
 * @returns {string}
 */
export function resolveWorld(file, src, inventory_files) {
    let deferred4_0;
    let deferred4_1;
    try {
        let ptr0, len0, ptr1, len1, ptr2, len2;
        try {
            ptr0 = passStringToWasm0(file, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(src, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passStringToWasm0(inventory_files, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.resolveWorld(ptr0, len0, ptr1, len1, ptr2, len2);
        deferred4_0 = ret[0];
        deferred4_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred4_0, deferred4_1, 1);
    }
}

/**
 * The biome window's presets, as JSON: [{ name, title, about, script }] — the terrain-and-nature core's
 * playground's own preset scenes, as written, taken as the corpus was built. An empty list where there are none.
 * @returns {string}
 */
export function rootcausePresets() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.rootcausePresets();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * roundUp(v).
 * @param {number} v
 * @returns {number}
 */
export function roundUp(v) {
    const ret = wasm.roundUp(v);
    return ret;
}

/**
 * The model window's presets, as JSON: [{ name, title, about, script }] — sculta's own made recipes
 * (system/sculta/presets/), each made by the core as the corpus was built. An empty list where there are none.
 * @returns {string}
 */
export function scultaPresets() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.scultaPresets();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {string} sun
 * @param {string} sky
 * @returns {string}
 */
export function stageLight(sun, sky) {
    let deferred3_0;
    let deferred3_1;
    try {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(sun, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(sky, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.stageLight(ptr0, len0, ptr1, len1);
        deferred3_0 = ret[0];
        deferred3_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
    }
}

/**
 * @param {string} changes
 * @param {string} after
 * @param {number} drawn
 * @param {number} batch_from
 * @param {number} scale
 * @returns {string}
 */
export function stageRedraw(changes, after, drawn, batch_from, scale) {
    let deferred6_0;
    let deferred6_1;
    try {
        const val3 = +drawn;
        const val4 = +batch_from;
        const val5 = +scale;
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(changes, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(after, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.stageRedraw(ptr0, len0, ptr1, len1, val3, val4, val5);
        deferred6_0 = ret[0];
        deferred6_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred6_0, deferred6_1, 1);
    }
}

/**
 * The system as the core holds it (JSON: its abilities and their verbs) — what a check reads of it.
 * @returns {string}
 */
export function systemJson() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.systemJson();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * toAnthropic(messages): JSON in, JSON out.
 * @param {string} messages
 * @returns {string}
 */
export function toAnthropic(messages) {
    let deferred2_0;
    let deferred2_1;
    try {
        const ptr0 = passStringToWasm0(messages, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.toAnthropic(ptr0, len0);
        deferred2_0 = ret[0];
        deferred2_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {string} state
 * @param {string | null} [said]
 * @returns {string}
 */
export function uiChipWord(state, said) {
    let deferred3_0;
    let deferred3_1;
    try {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(state, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = isLikeNone(said) ? 0 : passStringToWasm0(said, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.uiChipWord(ptr0, len0, ptr1, len1);
        deferred3_0 = ret[0];
        deferred3_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
    }
}

/**
 * @param {number} held
 * @param {number | null | undefined} size
 * @param {boolean} reckoned
 * @returns {string}
 */
export function uiContextBar(held, size, reckoned) {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.uiContextBar(held, !isLikeNone(size), isLikeNone(size) ? 0 : size, reckoned);
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {string} s
 * @returns {string}
 */
export function uiEsc(s) {
    let deferred2_0;
    let deferred2_1;
    try {
        const ptr0 = passStringToWasm0(s, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.uiEsc(ptr0, len0);
        deferred2_0 = ret[0];
        deferred2_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {string} code
 * @returns {boolean}
 */
export function uiKeyKnown(code) {
    const ptr0 = passStringToWasm0(code, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.uiKeyKnown(ptr0, len0);
    return ret !== 0;
}

/**
 * @param {string} code
 * @returns {boolean}
 */
export function uiKeyTurns(code) {
    const ptr0 = passStringToWasm0(code, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.uiKeyTurns(ptr0, len0);
    return ret !== 0;
}

/**
 * @param {string[]} held
 * @returns {Float64Array}
 */
export function uiKeysHeld(held) {
    const ptr0 = passArrayJsValueToWasm0(held, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.uiKeysHeld(ptr0, len0);
    var v2 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v2;
}

/**
 * @param {string} plan
 * @param {string} made
 * @param {string} cls
 * @returns {string}
 */
export function uiPlanRows(plan, made, cls) {
    let deferred4_0;
    let deferred4_1;
    try {
        let ptr0, len0, ptr1, len1, ptr2, len2;
        try {
            ptr0 = passStringToWasm0(plan, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(made, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passStringToWasm0(cls, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.uiPlanRows(ptr0, len0, ptr1, len1, ptr2, len2);
        deferred4_0 = ret[0];
        deferred4_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred4_0, deferred4_1, 1);
    }
}

/**
 * @param {string[]} states
 * @returns {string[]}
 */
export function uiStatus(states) {
    const ptr0 = passArrayJsValueToWasm0(states, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.uiStatus(ptr0, len0);
    var v2 = getArrayJsValueFromWasm0(ret[0], ret[1]);
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v2;
}

/**
 * @param {string} name
 * @param {string[]} there
 * @returns {string}
 */
export function uiStepKey(name, there) {
    let deferred3_0;
    let deferred3_1;
    try {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayJsValueToWasm0(there, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__externref_drop_slice(ptr1, len1); wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.uiStepKey(ptr0, len0, ptr1, len1);
        deferred3_0 = ret[0];
        deferred3_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
    }
}

/**
 * @returns {number}
 */
export function uiTurnRate() {
    const ret = wasm.uiTurnRate();
    return ret;
}

/**
 * @param {Float64Array | number[]} pivot
 * @param {Float64Array | number[]} cam
 * @param {number} yaw
 * @param {number} pitch
 * @param {number} focus
 * @param {number} dyaw
 * @param {number} dpitch
 * @returns {Float64Array}
 */
export function viewAbout(pivot, cam, yaw, pitch, focus, dyaw, dpitch) {
    const val3 = +yaw;
    const val4 = +pitch;
    const val5 = +focus;
    const val6 = +dyaw;
    const val7 = +dpitch;
    let ptr0, len0, ptr1, len1;
    try {
        ptr0 = passArrayF64ToWasm0(pivot, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArrayF64ToWasm0(cam, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
        throw e;
    }
    const ret = wasm.viewAbout(ptr0, len0, ptr1, len1, val3, val4, val5, val6, val7);
    var v8 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v8;
}

/**
 * @param {number} yaw
 * @param {number} pitch
 * @returns {Float64Array}
 */
export function viewAhead(yaw, pitch) {
    const ret = wasm.viewAhead(yaw, pitch);
    var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v1;
}

/**
 * @param {Float64Array | number[]} cam
 * @param {Float64Array | number[]} target
 * @returns {Float64Array}
 */
export function viewAngles(cam, target) {
    let ptr0, len0, ptr1, len1;
    try {
        ptr0 = passArrayF64ToWasm0(cam, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArrayF64ToWasm0(target, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
        throw e;
    }
    const ret = wasm.viewAngles(ptr0, len0, ptr1, len1);
    var v3 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v3;
}

/**
 * @param {number} radius
 * @param {number} rise
 * @returns {Float64Array}
 */
export function viewAtEdge(radius, rise) {
    const ret = wasm.viewAtEdge(radius, rise);
    var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v1;
}

/**
 * @param {number} focus
 * @param {number} from_middle
 * @param {number} grid
 * @param {number} first_far
 * @returns {Float64Array}
 */
export function viewDepth(focus, from_middle, grid, first_far) {
    const ret = wasm.viewDepth(focus, from_middle, grid, first_far);
    var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v1;
}

/**
 * @param {number} f
 * @returns {number}
 */
export function viewEase(f) {
    const ret = wasm.viewEase(f);
    return ret;
}

/**
 * @param {number} size
 * @returns {number}
 */
export function viewFloorAsset(size) {
    const ret = wasm.viewFloorAsset(size);
    return ret;
}

/**
 * @param {number} size
 * @returns {number}
 */
export function viewFloorRound(size) {
    const ret = wasm.viewFloorRound(size);
    return ret;
}

/**
 * @param {number} radius
 * @param {number} fov
 * @param {number} aspect
 * @returns {Float64Array}
 */
export function viewFrameGrid(radius, fov, aspect) {
    const ret = wasm.viewFrameGrid(radius, fov, aspect);
    var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v1;
}

/**
 * @param {Float64Array | number[]} centre
 * @param {number} r
 * @param {number} fov
 * @param {number} aspect
 * @param {Float64Array | number[]} looking
 * @returns {Float64Array}
 */
export function viewFrameOn(centre, r, fov, aspect, looking) {
    const val3 = +r;
    const val4 = +fov;
    const val5 = +aspect;
    let ptr0, len0, ptr1, len1;
    try {
        ptr0 = passArrayF64ToWasm0(centre, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArrayF64ToWasm0(looking, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
        throw e;
    }
    const ret = wasm.viewFrameOn(ptr0, len0, val3, val4, val5, ptr1, len1);
    var v6 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v6;
}

/**
 * @param {Float64Array | number[]} places
 * @returns {Float64Array}
 */
export function viewMiddleOf(places) {
    const ptr0 = passArrayF64ToWasm0(places, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.viewMiddleOf(ptr0, len0);
    var v2 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v2;
}

/**
 * @param {number} yaw
 * @param {number} dt
 * @returns {number}
 */
export function viewOrbitAlone(yaw, dt) {
    const ret = wasm.viewOrbitAlone(yaw, dt);
    return ret;
}

/**
 * @param {Float64Array | number[]} size
 * @param {number} fov
 * @returns {Float64Array}
 */
export function viewOrbitAsset(size, fov) {
    const val2 = +fov;
    const ptr0 = passArrayF64ToWasm0(size, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.viewOrbitAsset(ptr0, len0, val2);
    var v3 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v3;
}

/**
 * @param {Float64Array | number[]} target
 * @param {number} yaw
 * @param {number} pitch
 * @param {number} far
 * @returns {Float64Array}
 */
export function viewOrbitEye(target, yaw, pitch, far) {
    const val2 = +yaw;
    const val3 = +pitch;
    const val4 = +far;
    const ptr0 = passArrayF64ToWasm0(target, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.viewOrbitEye(ptr0, len0, val2, val3, val4);
    var v5 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v5;
}

/**
 * @param {number} far
 * @param {number} was
 * @param {number} now
 * @returns {number}
 */
export function viewOrbitPinched(far, was, now) {
    const ret = wasm.viewOrbitPinched(far, was, now);
    return ret;
}

/**
 * @param {Float64Array | number[]} target
 * @param {number} yaw
 * @param {number} far
 * @param {number} height
 * @param {number} dx
 * @param {number} dy
 * @returns {Float64Array}
 */
export function viewOrbitSlid(target, yaw, far, height, dx, dy) {
    const val2 = +yaw;
    const val3 = +far;
    const val4 = +height;
    const val5 = +dx;
    const val6 = +dy;
    const ptr0 = passArrayF64ToWasm0(target, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.viewOrbitSlid(ptr0, len0, val2, val3, val4, val5, val6);
    var v7 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v7;
}

/**
 * @param {number} yaw
 * @param {number} pitch
 * @param {number} dx
 * @param {number} dy
 * @returns {Float64Array}
 */
export function viewOrbitTurned(yaw, pitch, dx, dy) {
    const ret = wasm.viewOrbitTurned(yaw, pitch, dx, dy);
    var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v1;
}

/**
 * @param {number} far
 * @param {number} delta
 * @param {boolean} pinch
 * @returns {number}
 */
export function viewOrbitWheel(far, delta, pinch) {
    const ret = wasm.viewOrbitWheel(far, delta, pinch);
    return ret;
}

/**
 * @param {Float64Array | number[]} size
 * @param {number} fov
 * @returns {number}
 */
export function viewOrbitWhole(size, fov) {
    const val2 = +fov;
    const ptr0 = passArrayF64ToWasm0(size, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.viewOrbitWhole(ptr0, len0, val2);
    return ret;
}

/**
 * @param {number} over
 * @param {number} focus
 * @param {boolean} fast
 * @param {number} dt
 * @returns {number}
 */
export function viewPace(over, focus, fast, dt) {
    const ret = wasm.viewPace(over, focus, fast, dt);
    return ret;
}

/**
 * @param {number} d
 * @returns {number}
 */
export function viewReach(d) {
    const ret = wasm.viewReach(d);
    return ret;
}

/**
 * @param {Float64Array | number[]} target
 * @param {Float64Array | number[]} cam
 * @param {number} away
 * @param {number} rise
 * @returns {Float64Array}
 */
export function viewToward(target, cam, away, rise) {
    const val3 = +away;
    const val4 = +rise;
    let ptr0, len0, ptr1, len1;
    try {
        ptr0 = passArrayF64ToWasm0(target, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArrayF64ToWasm0(cam, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
        throw e;
    }
    const ret = wasm.viewToward(ptr0, len0, ptr1, len1, val3, val4);
    var v5 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v5;
}

/**
 * @param {Float64Array | number[]} cam
 * @param {number} yaw
 * @param {number} pitch
 * @param {number} focus
 * @param {number} dyaw
 * @param {number} dpitch
 * @returns {Float64Array}
 */
export function viewTurn(cam, yaw, pitch, focus, dyaw, dpitch) {
    const val2 = +yaw;
    const val3 = +pitch;
    const val4 = +focus;
    const val5 = +dyaw;
    const val6 = +dpitch;
    const ptr0 = passArrayF64ToWasm0(cam, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.viewTurn(ptr0, len0, val2, val3, val4, val5, val6);
    var v7 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v7;
}

/**
 * @param {number} focus
 * @param {boolean} nearer
 * @returns {number}
 */
export function viewZoomStep(focus, nearer) {
    const ret = wasm.viewZoomStep(focus, nearer);
    return ret;
}

/**
 * gainOf(loud, peak).
 * @param {number} loud
 * @param {number} peak
 * @returns {number}
 */
export function visemeGain(loud, peak) {
    const ret = wasm.visemeGain(loud, peak);
    return ret;
}

/**
 * openness(track, step, length): the mouth's opening at each step (the track as JSON).
 * @param {string} track
 * @param {number} step
 * @param {number} length
 * @returns {Float64Array}
 */
export function visemeOpenness(track, step, length) {
    const val2 = +step;
    const val3 = +length;
    const ptr0 = passStringToWasm0(track, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.visemeOpenness(ptr0, len0, val2, val3);
    var v4 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v4;
}

/**
 * silencesOf(pcm, rate, step, least, under): the sound, as JSON.
 * @param {Float32Array | number[]} pcm
 * @param {number} rate
 * @param {number} step
 * @param {number} least
 * @param {number} under
 * @returns {string}
 */
export function visemeSilences(pcm, rate, step, least, under) {
    let deferred6_0;
    let deferred6_1;
    try {
        const val2 = +rate;
        const val3 = +step;
        const val4 = +least;
        const val5 = +under;
        const ptr0 = passArrayF32ToWasm0(pcm, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.visemeSilences(ptr0, len0, val2, val3, val4, val5);
        deferred6_0 = ret[0];
        deferred6_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred6_0, deferred6_1, 1);
    }
}

/**
 * trackOf(ipa, pcm, rate, times): the track, as JSON (times: JSON or empty).
 * @param {string} ipa
 * @param {Float32Array | number[]} pcm
 * @param {number} rate
 * @param {string} times
 * @returns {string}
 */
export function visemeTrack(ipa, pcm, rate, times) {
    let deferred5_0;
    let deferred5_1;
    try {
        const val4 = +rate;
        let ptr0, len0, ptr1, len1, ptr2, len2;
        try {
            ptr0 = passStringToWasm0(ipa, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF32ToWasm0(pcm, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passStringToWasm0(times, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.visemeTrack(ptr0, len0, ptr1, len1, val4, ptr2, len2);
        deferred5_0 = ret[0];
        deferred5_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred5_0, deferred5_1, 1);
    }
}

/**
 * unitsOf(ipa): its units, as JSON.
 * @param {string} ipa
 * @returns {string}
 */
export function visemeUnits(ipa) {
    let deferred2_0;
    let deferred2_1;
    try {
        const ptr0 = passStringToWasm0(ipa, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.visemeUnits(ptr0, len0);
        deferred2_0 = ret[0];
        deferred2_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {string} voice
 * @returns {string}
 */
export function voiceLabel(voice) {
    let deferred2_0;
    let deferred2_1;
    try {
        const ptr0 = passStringToWasm0(voice, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.voiceLabel(ptr0, len0);
        deferred2_0 = ret[0];
        deferred2_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {Float32Array} pcm
 */
export function voiceLimit(pcm) {
    var ptr0 = passArrayF32ToWasm0(pcm, wasm.__wbindgen_malloc);
    var len0 = WASM_VECTOR_LEN;
    wasm.voiceLimit(ptr0, len0, pcm);
}
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg_Error_208446807d0d1e30: function(arg0, arg1) {
            const ret = Error(getStringFromWasm0(arg0, arg1));
            return ret;
        },
        __wbg___wbindgen_copy_to_typed_array_680b191e71920dc1: function(arg0, arg1, arg2) {
            new Uint8Array(arg2.buffer, arg2.byteOffset, arg2.byteLength).set(getArrayU8FromWasm0(arg0, arg1));
        },
        __wbg___wbindgen_is_function_741ff2bb612836f5: function(arg0) {
            const ret = typeof(arg0) === 'function';
            return ret;
        },
        __wbg___wbindgen_is_null_c22311b1cc228e3a: function(arg0) {
            const ret = arg0 === null;
            return ret;
        },
        __wbg___wbindgen_is_undefined_be5b34249ff1fc15: function(arg0) {
            const ret = arg0 === undefined;
            return ret;
        },
        __wbg___wbindgen_number_get_934b640d0889af78: function(arg0, arg1) {
            const obj = arg1;
            const ret = typeof(obj) === 'number' ? obj : undefined;
            getDataViewMemory0().setFloat64((arg0 >>> 0) + 8 * 1, isLikeNone(ret) ? 0 : ret, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, !isLikeNone(ret), true);
        },
        __wbg___wbindgen_string_get_7ce8eee7fd327545: function(arg0, arg1) {
            const obj = arg1;
            const ret = typeof(obj) === 'string' ? obj : undefined;
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_throw_4c88d8bf264fd984: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbg__wbg_cb_unref_09736879a3f67559: function(arg0) {
            arg0._wbg_cb_unref();
        },
        __wbg_apply_bfe2b07b146427e2: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.apply(arg1, arg2);
            return ret;
        }, arguments); },
        __wbg_call_a410eb4b59ed5965: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.call(arg1, arg2);
            return ret;
        }, arguments); },
        __wbg_call_fc92fee6137d452d: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            const ret = arg0.call(arg1, arg2, arg3);
            return ret;
        }, arguments); },
        __wbg_delete_611d12a81cb1d9e7: function(arg0, arg1) {
            const ret = arg0.delete(arg1);
            return ret;
        },
        __wbg_get_2080c49015e35254: function() { return handleError(function (arg0, arg1) {
            const ret = Reflect.get(arg0, arg1);
            return ret;
        }, arguments); },
        __wbg_get_57b93e4469e51558: function(arg0, arg1) {
            const ret = arg0.get(arg1);
            return ret;
        },
        __wbg_get_unchecked_e6325ad374eff861: function(arg0, arg1) {
            const ret = arg0[arg1 >>> 0];
            return ret;
        },
        __wbg_instanceof_Map_0b4fc8b62e73f163: function(arg0) {
            let result;
            try {
                result = arg0 instanceof Map;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Promise_59148c6049d0e3a0: function(arg0) {
            let result;
            try {
                result = arg0 instanceof Promise;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Uint8Array_d7aeb0dcb3108fea: function(arg0) {
            let result;
            try {
                result = arg0 instanceof Uint8Array;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_isArray_bcf1376d0d732d08: function(arg0) {
            const ret = Array.isArray(arg0);
            return ret;
        },
        __wbg_length_186163212ffe79c3: function(arg0) {
            const ret = arg0.length;
            return ret;
        },
        __wbg_length_b03a0fabb109b1e9: function(arg0) {
            const ret = arg0.length;
            return ret;
        },
        __wbg_new_13de428334042d26: function(arg0) {
            const ret = new Uint8Array(arg0);
            return ret;
        },
        __wbg_new_37eb45aaf5eeb820: function() {
            const ret = new Array();
            return ret;
        },
        __wbg_new_7075786089b89c5e: function() {
            const ret = new Map();
            return ret;
        },
        __wbg_new_787b9fb330d55d78: function(arg0, arg1) {
            const ret = new Error(getStringFromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_new_cd4348290afae586: function() {
            const ret = new Object();
            return ret;
        },
        __wbg_new_from_slice_3512352010266e02: function(arg0, arg1) {
            const ret = new Uint32Array(getArrayU32FromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_new_from_slice_355c10c5d8f2addb: function(arg0, arg1) {
            const ret = new Float32Array(getArrayF32FromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_new_typed_e09da9dae6ee5935: function(arg0, arg1) {
            try {
                var state0 = {a: arg0, b: arg1};
                var cb0 = (arg0, arg1) => {
                    const a = state0.a;
                    state0.a = 0;
                    try {
                        return wasm_bindgen_33287221aa659725___convert__closures_____invoke___js_sys_c8be3a1305972d43___Function_fn_wasm_bindgen_33287221aa659725___JsValue_____wasm_bindgen_33287221aa659725___sys__Undefined___js_sys_c8be3a1305972d43___Function_fn_wasm_bindgen_33287221aa659725___JsValue_____wasm_bindgen_33287221aa659725___sys__Undefined_______true_(a, state0.b, arg0, arg1);
                    } finally {
                        state0.a = a;
                    }
                };
                const ret = new Promise(cb0);
                return ret;
            } finally {
                state0.a = 0;
            }
        },
        __wbg_now_463ac581d2fc7ea3: function() {
            const ret = Date.now();
            return ret;
        },
        __wbg_parse_c3f72b5a24f83c01: function() { return handleError(function (arg0, arg1) {
            const ret = JSON.parse(getStringFromWasm0(arg0, arg1));
            return ret;
        }, arguments); },
        __wbg_prototypesetcall_13162965d1fe7aa3: function(arg0, arg1, arg2) {
            Uint8Array.prototype.set.call(getArrayU8FromWasm0(arg0, arg1), arg2);
        },
        __wbg_push_c9f4893fc209f768: function(arg0, arg1) {
            const ret = arg0.push(arg1);
            return ret;
        },
        __wbg_queueMicrotask_1e8503a8a690f0a3: function(arg0) {
            const ret = arg0.queueMicrotask;
            return ret;
        },
        __wbg_queueMicrotask_4a1a4d8dd332373b: function(arg0) {
            queueMicrotask(arg0);
        },
        __wbg_resolve_dbf78ab4942478b0: function(arg0) {
            const ret = Promise.resolve(arg0);
            return ret;
        },
        __wbg_set_2793479888329cb6: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = Reflect.set(arg0, arg1, arg2);
            return ret;
        }, arguments); },
        __wbg_set_8282f7e0d2d01336: function(arg0, arg1, arg2) {
            const ret = arg0.set(arg1, arg2);
            return ret;
        },
        __wbg_set_length_19b5595bb62abfa3: function(arg0, arg1) {
            arg0.length = arg1 >>> 0;
        },
        __wbg_splice_eb1837f4c66b9286: function(arg0, arg1, arg2, arg3) {
            const ret = arg0.splice(arg1 >>> 0, arg2 >>> 0, arg3);
            return ret;
        },
        __wbg_static_accessor_GLOBAL_THIS_003ee833af9699fc: function() {
            const ret = typeof globalThis === 'undefined' ? undefined : globalThis;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_GLOBAL_e4293fb22cbe77da: function() {
            const ret = typeof global === 'undefined' ? undefined : global;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_SELF_53bb20457401453d: function() {
            const ret = typeof self === 'undefined' ? undefined : self;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_WINDOW_b5e0810bfecb7feb: function() {
            const ret = typeof window === 'undefined' ? undefined : window;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_stringify_0a0fbf2ef722380a: function() { return handleError(function (arg0) {
            const ret = JSON.stringify(arg0);
            return ret;
        }, arguments); },
        __wbg_then_656f253a5dd7d8ea: function(arg0, arg1, arg2) {
            const ret = arg0.then(arg1, arg2);
            return ret;
        },
        __wbg_then_e3f7f2d365708be8: function(arg0, arg1) {
            const ret = arg0.then(arg1);
            return ret;
        },
        __wbindgen_generic_0000000000000001: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [Externref], shim_idx: 18, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen_33287221aa659725___convert__closures_____invoke___wasm_bindgen_33287221aa659725___JsValue______true_);
            return ret;
        },
        __wbindgen_generic_0000000000000002: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [Externref], shim_idx: 397, ret: Result(Unit), inner_ret: Some(Result(Unit)) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen_33287221aa659725___convert__closures_____invoke___wasm_bindgen_33287221aa659725___JsValue__core_6a51abefd5362b2___result__Result_____wasm_bindgen_33287221aa659725___JsError___true_);
            return ret;
        },
        __wbindgen_generic_0000000000000003: function(arg0) {
            // Cast intrinsic for `F64 -> Externref`.
            const ret = arg0;
            return ret;
        },
        __wbindgen_generic_0000000000000004: function(arg0, arg1) {
            // Cast intrinsic for `Ref(String) -> Externref`.
            const ret = getStringFromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_init_externref_table: function() {
            const table = wasm.__wbindgen_externrefs;
            table.set(0, undefined);
            table.set(1024, undefined);
            table.set(1025, null);
            table.set(1026, true);
            table.set(1027, false);
        },
    };
    return {
        __proto__: null,
        "./matumi_bg.js": import0,
    };
}

function wasm_bindgen_33287221aa659725___convert__closures_____invoke___wasm_bindgen_33287221aa659725___JsValue______true_(arg0, arg1, arg2) {
    wasm.wasm_bindgen_33287221aa659725___convert__closures_____invoke___wasm_bindgen_33287221aa659725___JsValue______true_(arg0, arg1, arg2);
}

function wasm_bindgen_33287221aa659725___convert__closures_____invoke___wasm_bindgen_33287221aa659725___JsValue__core_6a51abefd5362b2___result__Result_____wasm_bindgen_33287221aa659725___JsError___true_(arg0, arg1, arg2) {
    const ret = wasm.wasm_bindgen_33287221aa659725___convert__closures_____invoke___wasm_bindgen_33287221aa659725___JsValue__core_6a51abefd5362b2___result__Result_____wasm_bindgen_33287221aa659725___JsError___true_(arg0, arg1, arg2);
    if (ret[1]) {
        throw takeFromExternrefTable0(ret[0]);
    }
}

function wasm_bindgen_33287221aa659725___convert__closures_____invoke___js_sys_c8be3a1305972d43___Function_fn_wasm_bindgen_33287221aa659725___JsValue_____wasm_bindgen_33287221aa659725___sys__Undefined___js_sys_c8be3a1305972d43___Function_fn_wasm_bindgen_33287221aa659725___JsValue_____wasm_bindgen_33287221aa659725___sys__Undefined_______true_(arg0, arg1, arg2, arg3) {
    wasm.wasm_bindgen_33287221aa659725___convert__closures_____invoke___js_sys_c8be3a1305972d43___Function_fn_wasm_bindgen_33287221aa659725___JsValue_____wasm_bindgen_33287221aa659725___sys__Undefined___js_sys_c8be3a1305972d43___Function_fn_wasm_bindgen_33287221aa659725___JsValue_____wasm_bindgen_33287221aa659725___sys__Undefined_______true_(arg0, arg1, arg2, arg3);
}

const BrainFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_brain_free(ptr, 1));
const GateFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_gate_free(ptr, 1));
const PhaseFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_phase_free(ptr, 1));
const RunsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_runs_free(ptr, 1));
const SentencesFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_sentences_free(ptr, 1));
const StepsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_steps_free(ptr, 1));
const StreamFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_stream_free(ptr, 1));
const TimingFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_timing_free(ptr, 1));

function addToExternrefTable0(obj) {
    const idx = wasm.__externref_table_alloc();
    wasm.__wbindgen_externrefs.set(idx, obj);
    return idx;
}

const CLOSURE_DTORS = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(state => wasm.__wbindgen_destroy_closure(state.a, state.b));

function getArrayF32FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getFloat32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
}

function getArrayF64FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getFloat64ArrayMemory0().subarray(ptr / 8, ptr / 8 + len);
}

function getArrayJsValueFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    const mem = getDataViewMemory0();
    const result = [];
    for (let i = ptr; i < ptr + 4 * len; i += 4) {
        result.push(wasm.__wbindgen_externrefs.get(mem.getUint32(i, true)));
    }
    wasm.__externref_drop_slice(ptr, len);
    return result;
}

function getArrayU32FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}

let cachedDataViewMemory0 = null;
function getDataViewMemory0() {
    if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
        cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
    }
    return cachedDataViewMemory0;
}

let cachedFloat32ArrayMemory0 = null;
function getFloat32ArrayMemory0() {
    if (cachedFloat32ArrayMemory0 === null || cachedFloat32ArrayMemory0.byteLength === 0) {
        cachedFloat32ArrayMemory0 = new Float32Array(wasm.memory.buffer);
    }
    return cachedFloat32ArrayMemory0;
}

let cachedFloat64ArrayMemory0 = null;
function getFloat64ArrayMemory0() {
    if (cachedFloat64ArrayMemory0 === null || cachedFloat64ArrayMemory0.byteLength === 0) {
        cachedFloat64ArrayMemory0 = new Float64Array(wasm.memory.buffer);
    }
    return cachedFloat64ArrayMemory0;
}

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return decodeText(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

let cachedUint32ArrayMemory0 = null;
function getUint32ArrayMemory0() {
    if (cachedUint32ArrayMemory0 === null || cachedUint32ArrayMemory0.byteLength === 0) {
        cachedUint32ArrayMemory0 = new Uint32Array(wasm.memory.buffer);
    }
    return cachedUint32ArrayMemory0;
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function handleError(f, args) {
    try {
        return f.apply(this, args);
    } catch (e) {
        const idx = addToExternrefTable0(e);
        wasm.__wbindgen_exn_store(idx);
    }
}

function isLikeNone(x) {
    return x === undefined || x === null;
}

function makeMutClosure(arg0, arg1, f) {
    const state = { a: arg0, b: arg1, cnt: 1 };
    const real = (...args) => {

        // First up with a closure we increment the internal reference
        // count. This ensures that the Rust closure environment won't
        // be deallocated while we're invoking it.
        state.cnt++;
        const a = state.a;
        state.a = 0;
        try {
            return f(a, state.b, ...args);
        } finally {
            state.a = a;
            real._wbg_cb_unref();
        }
    };
    real._wbg_cb_unref = () => {
        if (--state.cnt === 0) {
            wasm.__wbindgen_destroy_closure(state.a, state.b);
            state.a = 0;
            CLOSURE_DTORS.unregister(state);
        }
    };
    CLOSURE_DTORS.register(real, state, state);
    return real;
}

function passArray8ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 1, 1) >>> 0;
    getUint8ArrayMemory0().set(arg, ptr / 1);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passArrayF32ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 4, 4) >>> 0;
    getFloat32ArrayMemory0().set(arg, ptr / 4);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passArrayF64ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 8, 8) >>> 0;
    getFloat64ArrayMemory0().set(arg, ptr / 8);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passArrayJsValueToWasm0(array, malloc) {
    const ptr = malloc(array.length * 4, 4) >>> 0;
    for (let i = 0; i < array.length; i++) {
        const add = addToExternrefTable0(array[i]);
        getDataViewMemory0().setUint32(ptr + 4 * i, add, true);
    }
    WASM_VECTOR_LEN = array.length;
    return ptr;
}

function passStringToWasm0(arg, malloc, realloc) {
    if (realloc === undefined) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr;
    }

    let len = arg.length;
    let ptr = malloc(len, 1) >>> 0;

    const mem = getUint8ArrayMemory0();

    let offset = 0;

    for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 0x7F) break;
        mem[ptr + offset] = code;
    }
    if (offset !== len) {
        if (offset !== 0) {
            arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = cachedTextEncoder.encodeInto(arg, view);

        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
    }

    WASM_VECTOR_LEN = offset;
    return ptr;
}

function takeFromExternrefTable0(idx) {
    const value = wasm.__wbindgen_externrefs.get(idx);
    wasm.__externref_table_dealloc(idx);
    return value;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(bytes) {
    numBytesDecoded += bytes.length;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
        cachedTextDecoder.decode();
        numBytesDecoded = bytes.length;
    }
    return cachedTextDecoder.decode(bytes);
}

const cachedTextEncoder = new TextEncoder();

if (!('encodeInto' in cachedTextEncoder)) {
    cachedTextEncoder.encodeInto = function (arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
            read: arg.length,
            written: buf.length
        };
    };
}

let WASM_VECTOR_LEN = 0;

let wasmModule, wasmInstance, wasm;
function __wbg_finalize_init(instance, module) {
    wasmInstance = instance;
    wasm = instance.exports;
    wasmModule = module;
    cachedDataViewMemory0 = null;
    cachedFloat32ArrayMemory0 = null;
    cachedFloat64ArrayMemory0 = null;
    cachedUint32ArrayMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (!module.ok) {
            throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching '${module.url}'`);
        }

        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

let __wbg_init_promise;
async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;
    if (__wbg_init_promise === undefined) {
        __wbg_init_promise = __wbg_init_once(module_or_path);
        __wbg_init_promise.catch(() => { __wbg_init_promise = undefined; });
    }
    return __wbg_init_promise;
}

async function __wbg_init_once(module_or_path) {

    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('matumi_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };
