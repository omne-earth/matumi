/**
 * Vertices and triangles, built into a geometry.
 */
export class MeshBuilder {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        MeshBuilderFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_meshbuilder_free(ptr, 0);
    }
    /**
     * Copy a geometry in, moved by a 4x4 matrix in three.js's column-major
     * `elements` order, or not moved without one.
     * @param {WebGeometry} geometry
     * @param {Float32Array | number[] | null} [matrix]
     */
    append(geometry, matrix) {
        _assertClass(geometry, WebGeometry);
        var ptr0 = isLikeNone(matrix) ? 0 : passArrayF32ToWasm0(matrix, wasm.__wbindgen_malloc);
        var len0 = WASM_VECTOR_LEN;
        const ret = wasm.meshbuilder_append(this.__wbg_ptr, geometry.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    asWound() {
        wasm.meshbuilder_asWound(this.__wbg_ptr);
    }
    autoNormal() {
        wasm.meshbuilder_autoNormal(this.__wbg_ptr);
    }
    /**
     * The geometry with each triangle shaded flat.
     * @returns {WebBufferGeometry}
     */
    buildFlat() {
        const ret = wasm.meshbuilder_buildFlat(this.__wbg_ptr);
        return WebBufferGeometry.__wrap(ret);
    }
    /**
     * The geometry, with vertices shared so smooth surfaces shade smooth.
     * @returns {WebBufferGeometry}
     */
    build() {
        const ret = wasm.meshbuilder_build(this.__wbg_ptr);
        return WebBufferGeometry.__wrap(ret);
    }
    /**
     * Linear RGB, 0 to 1.
     * @param {number} r
     * @param {number} g
     * @param {number} b
     */
    color(r, g, b) {
        wasm.meshbuilder_color(this.__wbg_ptr, r, g, b);
    }
    /**
     * Turn the triangles to come towards this side, whatever their order.
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    facing(x, y, z) {
        wasm.meshbuilder_facing(this.__wbg_ptr, x, y, z);
    }
    /**
     * A height field over x and z, centred on the origin. `height` is a
     * function `(x, z) => y`, an array of `(columns + 1) * (rows + 1)` heights
     * row by row, or nothing for flat.
     * @param {number} width
     * @param {number} depth
     * @param {number} columns
     * @param {number} rows
     * @param {any} height
     */
    grid(width, depth, columns, rows, height) {
        const ret = wasm.meshbuilder_grid(this.__wbg_ptr, width, depth, columns, rows, height);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    constructor() {
        const ret = wasm.meshbuilder_new();
        this.__wbg_ptr = ret;
        MeshBuilderFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The normal of the vertices to come, instead of one from the faces.
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    normal(x, y, z) {
        wasm.meshbuilder_normal(this.__wbg_ptr, x, y, z);
    }
    /**
     * @param {number} a
     * @param {number} b
     * @param {number} c
     * @param {number} d
     */
    quad(a, b, c, d) {
        const ret = wasm.meshbuilder_quad(this.__wbg_ptr, a, b, c, d);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * A strip between two edges given as flat x, y, z arrays, facing
     * `(sx, sy, sz)`; `closed` joins the ends.
     * @param {Float32Array | number[]} left
     * @param {Float32Array | number[]} right
     * @param {number} sx
     * @param {number} sy
     * @param {number} sz
     * @param {boolean} closed
     */
    ribbon(left, right, sx, sy, sz, closed) {
        const val3 = +sx;
        const val4 = +sy;
        const val5 = +sz;
        const val6 = +closed;
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passArrayF32ToWasm0(left, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF32ToWasm0(right, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 4, 4); }
            throw e;
        }
        const ret = wasm.meshbuilder_ribbon(this.__wbg_ptr, ptr0, len0, ptr1, len1, val3, val4, val5, val6);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * @returns {number}
     */
    get triangleCount() {
        const ret = wasm.meshbuilder_triangleCount(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Throws if an index is not a vertex.
     * @param {number} a
     * @param {number} b
     * @param {number} c
     */
    triangle(a, b, c) {
        const ret = wasm.meshbuilder_triangle(this.__wbg_ptr, a, b, c);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * @param {number} u
     * @param {number} v
     */
    uv(u, v) {
        wasm.meshbuilder_uv(this.__wbg_ptr, u, v);
    }
    /**
     * @returns {number}
     */
    get vertexCount() {
        const ret = wasm.meshbuilder_vertexCount(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Add a vertex, returning its index.
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {number}
     */
    vertex(x, y, z) {
        const ret = wasm.meshbuilder_vertex(this.__wbg_ptr, x, y, z);
        return ret >>> 0;
    }
}
if (Symbol.dispose) MeshBuilder.prototype[Symbol.dispose] = MeshBuilder.prototype.free;

/**
 * Alembic geometry caches.
 */
export class WebAlembicLoader {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebAlembicLoaderFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webalembicloader_free(ptr, 0);
    }
    /**
     * How many meshes the archive holds, for a caller that wants to choose.
     * @param {Uint8Array | number[]} bytes
     * @returns {any[]}
     */
    mesh_names(bytes) {
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webalembicloader_mesh_names(this.__wbg_ptr, ptr0, len0);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v2 = getArrayJsValueFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v2;
    }
    constructor() {
        const ret = wasm.webalembicloader_new();
        this.__wbg_ptr = ret;
        WebAlembicLoaderFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The first `PolyMesh` in the archive, as a geometry.
     * @param {Uint8Array | number[]} bytes
     * @returns {WebGeometry}
     */
    parse(bytes) {
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webalembicloader_parse(this.__wbg_ptr, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebGeometry.__wrap(ret[0]);
    }
}
if (Symbol.dispose) WebAlembicLoader.prototype[Symbol.dispose] = WebAlembicLoader.prototype.free;

/**
 * three.js `AnimationClip` data and its operations.
 */
export class WebAnimClip {
    static __wrap(ptr) {
        const obj = Object.create(WebAnimClip.prototype);
        obj.__wbg_ptr = ptr;
        WebAnimClipFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebAnimClipFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webanimclip_free(ptr, 0);
    }
    /**
     * @param {WebAnimTrack} track
     */
    addTrack(track) {
        _assertClass(track, WebAnimTrack);
        wasm.webanimclip_addTrack(this.__wbg_ptr, track.__wbg_ptr);
    }
    /**
     * @returns {number}
     */
    get blendMode() {
        const ret = wasm.webanimclip_blendMode(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * `AnimationClip.CreateClipsFromMorphTargetSequences(targets, fps, noLoop)`.
     * @param {string[]} targets
     * @param {number} fps
     * @param {boolean} no_loop
     * @returns {Array<any>}
     */
    static createClipsFromMorphTargetSequences(targets, fps, no_loop) {
        const val2 = +fps;
        const val3 = +no_loop;
        const ptr0 = passArrayJsValueToWasm0(targets, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webanimclip_createClipsFromMorphTargetSequences(ptr0, len0, val2, val3);
        return ret;
    }
    /**
     * `AnimationClip.CreateFromMorphTargetSequence(name, targets, fps, noLoop)`.
     * @param {string} name
     * @param {string[]} targets
     * @param {number} fps
     * @param {boolean} no_loop
     * @returns {WebAnimClip}
     */
    static createFromMorphTargetSequence(name, targets, fps, no_loop) {
        const val3 = +fps;
        const val4 = +no_loop;
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayJsValueToWasm0(targets, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__externref_drop_slice(ptr1, len1); wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.webanimclip_createFromMorphTargetSequence(ptr0, len0, ptr1, len1, val3, val4);
        return WebAnimClip.__wrap(ret);
    }
    /**
     * @returns {number}
     */
    get duration() {
        const ret = wasm.webanimclip_duration(this.__wbg_ptr);
        return ret;
    }
    /**
     * `AnimationUtils.makeClipAdditive(this, referenceFrame, reference, fps)`.
     * @param {number} reference_frame
     * @param {WebAnimClip} reference
     * @param {number} fps
     */
    makeClipAdditiveFrom(reference_frame, reference, fps) {
        _assertClass(reference, WebAnimClip);
        wasm.webanimclip_makeClipAdditiveFrom(this.__wbg_ptr, reference_frame, reference.__wbg_ptr, fps);
    }
    /**
     * `AnimationUtils.makeClipAdditive(this, referenceFrame, this, fps)` in place.
     * @param {number} reference_frame
     * @param {number} fps
     */
    makeClipAdditive(reference_frame, fps) {
        wasm.webanimclip_makeClipAdditive(this.__wbg_ptr, reference_frame, fps);
    }
    /**
     * @returns {string}
     */
    get name() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webanimclip_name(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * An empty clip; add tracks, then `resetDuration` if the duration was
     * negative (three.js's constructor does it with its tracks in hand).
     * @param {string} name
     * @param {number} duration
     * @param {number} blend_mode
     * @param {string} uuid
     */
    constructor(name, duration, blend_mode, uuid) {
        const val3 = +duration;
        const val4 = +blend_mode;
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(uuid, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.webanimclip_new(ptr0, len0, val3, val4, ptr1, len1);
        this.__wbg_ptr = ret;
        WebAnimClipFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * `AnimationClip.parseAnimation(animation, bones)` (the JSON hierarchy
     * format; `bone_names` per hierarchy entry).
     * @param {string} json
     * @param {string[]} bone_names
     * @returns {WebAnimClip | undefined}
     */
    static parseAnimation(json, bone_names) {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayJsValueToWasm0(bone_names, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__externref_drop_slice(ptr1, len1); wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.webanimclip_parseAnimation(ptr0, len0, ptr1, len1);
        return ret === 0 ? undefined : WebAnimClip.__wrap(ret);
    }
    /**
     * `AnimationClip.parse(json)`, from JSON text.
     * @param {string} json
     * @returns {WebAnimClip}
     */
    static parse(json) {
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webanimclip_parse(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebAnimClip.__wrap(ret[0]);
    }
    /**
     * @returns {number}
     */
    resetDuration() {
        const ret = wasm.webanimclip_resetDuration(this.__wbg_ptr);
        return ret;
    }
    /**
     * `AnimationUtils.subclip(clip, name, startFrame, endFrame, fps)`.
     * @param {string} name
     * @param {number} start_frame
     * @param {number} end_frame
     * @param {number} fps
     * @returns {WebAnimClip}
     */
    subclip(name, start_frame, end_frame, fps) {
        const val2 = +start_frame;
        const val3 = +end_frame;
        const val4 = +fps;
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webanimclip_subclip(this.__wbg_ptr, ptr0, len0, val2, val3, val4);
        return WebAnimClip.__wrap(ret);
    }
    /**
     * `AnimationClip.toJSON(clip)`, as JSON text.
     * @returns {string}
     */
    toJSON() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webanimclip_toJSON(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {number}
     */
    get trackCount() {
        const ret = wasm.webanimclip_trackCount(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * The type name of track `i`.
     * @param {number} i
     * @returns {string | undefined}
     */
    trackType(i) {
        const ret = wasm.webanimclip_trackType(this.__wbg_ptr, i);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * A copy of track `i`.
     * @param {number} i
     * @returns {WebAnimTrack | undefined}
     */
    track(i) {
        const ret = wasm.webanimclip_track(this.__wbg_ptr, i);
        return ret === 0 ? undefined : WebAnimTrack.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    get uuid() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webanimclip_uuid(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) WebAnimClip.prototype[Symbol.dispose] = WebAnimClip.prototype.free;

/**
 * three.js `KeyframeTrack` data (the shim's track classes hold the arrays
 * three.js code reads; this is where their methods run).
 */
export class WebAnimTrack {
    static __wrap(ptr) {
        const obj = Object.create(WebAnimTrack.prototype);
        obj.__wbg_ptr = ptr;
        WebAnimTrackFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebAnimTrackFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webanimtrack_free(ptr, 0);
    }
    /**
     * @returns {Uint8Array}
     */
    get bools() {
        const ret = wasm.webanimtrack_bools(this.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * The three.js constant (0 for none: glTF's cubic spline).
     * @returns {number}
     */
    get interpolation() {
        const ret = wasm.webanimtrack_interpolation(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {string}
     */
    get name() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webanimtrack_name(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `type`: `ValueTypeName`. Values: `values` for numeric tracks, `bools`
     * (0/1) for boolean ones, `strings` for string ones. `interpolation`:
     * a three.js constant, 0 for the type's default, 1 for glTF's cubic
     * spline.
     * @param {string} type_name
     * @param {string} name
     * @param {Float32Array | number[]} times
     * @param {Float32Array | number[] | null | undefined} values
     * @param {Uint8Array | number[] | null | undefined} bools
     * @param {string[] | null | undefined} strings
     * @param {number} interpolation
     */
    constructor(type_name, name, times, values, bools, strings, interpolation) {
        const val7 = +interpolation;
        let ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4, ptr5, len5;
        try {
            ptr0 = passStringToWasm0(type_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passArrayF32ToWasm0(times, wasm.__wbindgen_malloc);
            len2 = WASM_VECTOR_LEN;
            ptr3 = isLikeNone(values) ? 0 : passArrayF32ToWasm0(values, wasm.__wbindgen_malloc);
            len3 = WASM_VECTOR_LEN;
            ptr4 = isLikeNone(bools) ? 0 : passArray8ToWasm0(bools, wasm.__wbindgen_malloc);
            len4 = WASM_VECTOR_LEN;
            ptr5 = isLikeNone(strings) ? 0 : passArrayJsValueToWasm0(strings, wasm.__wbindgen_malloc);
            len5 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr5) { wasm.__externref_drop_slice(ptr5, len5); wasm.__wbindgen_free(ptr5, len5 * 4, 4); }
            if (ptr4) { wasm.__wbindgen_free(ptr4, len4 * 1, 1); }
            if (ptr3) { wasm.__wbindgen_free(ptr3, len3 * 4, 4); }
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 4, 4); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.webanimtrack_new(ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4, ptr5, len5, val7);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        WebAnimTrackFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    optimize() {
        wasm.webanimtrack_optimize(this.__wbg_ptr);
    }
    /**
     * @param {number} factor
     */
    scale(factor) {
        wasm.webanimtrack_scale(this.__wbg_ptr, factor);
    }
    /**
     * `setInterpolation(mode)`; returns whether the type supports it.
     * @param {number} constant
     * @returns {boolean}
     */
    setInterpolation(constant) {
        const ret = wasm.webanimtrack_setInterpolation(this.__wbg_ptr, constant);
        return ret !== 0;
    }
    /**
     * The shim's `track.modifiers` (see [`modifiers_of`]).
     * @param {Uint8Array | number[]} kinds
     * @param {Float64Array | number[]} params
     */
    setModifiers(kinds, params) {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passArray8ToWasm0(kinds, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF64ToWasm0(params, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        wasm.webanimtrack_setModifiers(this.__wbg_ptr, ptr0, len0, ptr1, len1);
    }
    /**
     * @param {number} offset
     */
    shift(offset) {
        wasm.webanimtrack_shift(this.__wbg_ptr, offset);
    }
    /**
     * @returns {string[]}
     */
    get strings() {
        const ret = wasm.webanimtrack_strings(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {Float32Array}
     */
    get times() {
        const ret = wasm.webanimtrack_times(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * `KeyframeTrack.toJSON(track)`, as JSON text.
     * @returns {string}
     */
    toJSON() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webanimtrack_toJSON(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {number} start
     * @param {number} end
     */
    trim(start, end) {
        wasm.webanimtrack_trim(this.__wbg_ptr, start, end);
    }
    /**
     * @returns {boolean}
     */
    validate() {
        const ret = wasm.webanimtrack_validate(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {number}
     */
    valueSize() {
        const ret = wasm.webanimtrack_valueSize(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {Float32Array}
     */
    get values() {
        const ret = wasm.webanimtrack_values(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
}
if (Symbol.dispose) WebAnimTrack.prototype[Symbol.dispose] = WebAnimTrack.prototype.free;

/**
 * three.js `AnimationMixer` over numbered JS objects; actions are numbers.
 */
export class WebAnimationMixer {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebAnimationMixerFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webanimationmixer_free(ptr, 0);
    }
    /**
     * An action's field: 0 time, 1 timeScale, 2 weight, 3 enabled,
     * 4 paused, 5 loop, 6 repetitions, 7 clampWhenFinished,
     * 8 zeroSlopeAtStart, 9 zeroSlopeAtEnd, 10 blendMode, 11 effective
     * weight, 12 effective time scale, 13 isRunning, 14 isScheduled.
     * @param {number} id
     * @param {number} field
     * @returns {number}
     */
    actionGet(id, field) {
        const ret = wasm.webanimationmixer_actionGet(this.__wbg_ptr, id, field);
        return ret;
    }
    /**
     * Set an action's field (see [`action_get`](Self::action_get)).
     * @param {number} id
     * @param {number} field
     * @param {number} value
     */
    actionSet(id, field, value) {
        wasm.webanimationmixer_actionSet(this.__wbg_ptr, id, field, value);
    }
    /**
     * Start `setTime(t)`.
     * @param {number} t
     */
    beginSetTime(t) {
        wasm.webanimationmixer_beginSetTime(this.__wbg_ptr, t);
    }
    /**
     * Start `update(deltaTime)`; then call `resume` until it reports no event.
     * @param {number} delta
     */
    beginUpdate(delta) {
        wasm.webanimationmixer_beginUpdate(this.__wbg_ptr, delta);
    }
    /**
     * The cached actions, active first.
     * @returns {Float64Array}
     */
    cachedActions() {
        const ret = wasm.webanimationmixer_cachedActions(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `clipAction(uuid, …)` for a clip the mixer already knows by uuid
     * (three.js's string form, when the root has no clip of that name).
     * @param {string} clip_uuid
     * @param {number} root_key
     * @param {number} blend_mode
     * @returns {number}
     */
    clipActionByUuid(clip_uuid, root_key, blend_mode) {
        const val2 = +root_key;
        const val3 = +blend_mode;
        const ptr0 = passStringToWasm0(clip_uuid, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webanimationmixer_clipActionByUuid(this.__wbg_ptr, ptr0, len0, val2, val3);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * `clipAction(clip, optionalRoot, blendMode)`: the action's number, or
     * -1 for `null`. `root_key` NaN: the mixer's root. `blend_mode` NaN:
     * the clip's.
     * @param {WebAnimClip} clip
     * @param {number} root_key
     * @param {number} blend_mode
     * @returns {number}
     */
    clipAction(clip, root_key, blend_mode) {
        _assertClass(clip, WebAnimClip);
        const ret = wasm.webanimationmixer_clipAction(this.__wbg_ptr, clip.__wbg_ptr, root_key, blend_mode);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * @param {number} id
     * @param {number} other
     * @param {number} duration
     * @param {boolean} warp
     */
    crossFadeFrom(id, other, duration, warp) {
        wasm.webanimationmixer_crossFadeFrom(this.__wbg_ptr, id, other, duration, warp);
    }
    /**
     * `existingAction(clip, optionalRoot)`: the action's number or -1.
     * @param {string} clip_uuid
     * @param {number} root_key
     * @returns {number}
     */
    existingAction(clip_uuid, root_key) {
        const val2 = +root_key;
        const ptr0 = passStringToWasm0(clip_uuid, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webanimationmixer_existingAction(this.__wbg_ptr, ptr0, len0, val2);
        return ret;
    }
    /**
     * @param {number} id
     * @param {number} duration
     */
    fadeIn(id, duration) {
        wasm.webanimationmixer_fadeIn(this.__wbg_ptr, id, duration);
    }
    /**
     * @param {number} id
     * @param {number} duration
     */
    fadeOut(id, duration) {
        wasm.webanimationmixer_fadeOut(this.__wbg_ptr, id, duration);
    }
    /**
     * Drop an action JS no longer holds (no-op while cached).
     * @param {number} id
     * @returns {boolean}
     */
    forgetAction(id) {
        const ret = wasm.webanimationmixer_forgetAction(this.__wbg_ptr, id);
        return ret !== 0;
    }
    /**
     * @param {number} id
     * @param {number} d
     */
    halt(id, d) {
        wasm.webanimationmixer_halt(this.__wbg_ptr, id, d);
    }
    /**
     * A mixer for root `key` (an object's number, or a group's).
     * @param {number} key
     */
    constructor(key) {
        const ret = wasm.webanimationmixer_new(key);
        this.__wbg_ptr = ret;
        WebAnimationMixerFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {number} id
     */
    play(id) {
        wasm.webanimationmixer_play(this.__wbg_ptr, id);
    }
    /**
     * @param {number} id
     */
    reset(id) {
        wasm.webanimationmixer_reset(this.__wbg_ptr, id);
    }
    /**
     * Run to the next event: `[kind, action, value]` — kind 1
     * `'finished'` (value: direction), 2 `'loop'` (value: loopDelta), 0
     * done (the bindings were applied).
     * @returns {Float64Array}
     */
    resume() {
        const ret = wasm.webanimationmixer_resume(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} id
     * @param {number} d
     */
    setDuration(id, d) {
        wasm.webanimationmixer_setDuration(this.__wbg_ptr, id, d);
    }
    /**
     * @param {number} id
     * @param {number} s
     */
    setEffectiveTimeScale(id, s) {
        wasm.webanimationmixer_setEffectiveTimeScale(this.__wbg_ptr, id, s);
    }
    /**
     * @param {number} id
     * @param {number} w
     */
    setEffectiveWeight(id, w) {
        wasm.webanimationmixer_setEffectiveWeight(this.__wbg_ptr, id, w);
    }
    /**
     * @param {number} s
     */
    set timeScale(s) {
        wasm.webanimationmixer_set_timeScale(this.__wbg_ptr, s);
    }
    /**
     * @param {number} t
     */
    set time(t) {
        wasm.webanimationmixer_set_time(this.__wbg_ptr, t);
    }
    /**
     * @param {number} id
     * @param {number} t
     */
    startAt(id, t) {
        wasm.webanimationmixer_startAt(this.__wbg_ptr, id, t);
    }
    /**
     * `_startTime`, NaN for none.
     * @param {number} id
     * @returns {number}
     */
    startTime(id) {
        const ret = wasm.webanimationmixer_startTime(this.__wbg_ptr, id);
        return ret;
    }
    /**
     * `[actions.total, actions.inUse, bindings.total, bindings.inUse,
     * controlInterpolants.total, controlInterpolants.inUse]`.
     * @returns {Float64Array}
     */
    stats() {
        const ret = wasm.webanimationmixer_stats(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    stopAllAction() {
        wasm.webanimationmixer_stopAllAction(this.__wbg_ptr);
    }
    /**
     * @param {number} id
     */
    stopFading(id) {
        wasm.webanimationmixer_stopFading(this.__wbg_ptr, id);
    }
    /**
     * @param {number} id
     */
    stopWarping(id) {
        wasm.webanimationmixer_stopWarping(this.__wbg_ptr, id);
    }
    /**
     * @param {number} id
     */
    stop(id) {
        wasm.webanimationmixer_stop(this.__wbg_ptr, id);
    }
    /**
     * @param {number} id
     * @param {number} other
     */
    syncWith(id, other) {
        wasm.webanimationmixer_syncWith(this.__wbg_ptr, id, other);
    }
    /**
     * @returns {number}
     */
    get timeScale() {
        const ret = wasm.webanimationmixer_timeScale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get time() {
        const ret = wasm.webanimationmixer_time(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {string} clip_uuid
     * @param {number} root_key
     */
    uncacheAction(clip_uuid, root_key) {
        const val2 = +root_key;
        const ptr0 = passStringToWasm0(clip_uuid, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webanimationmixer_uncacheAction(this.__wbg_ptr, ptr0, len0, val2);
    }
    /**
     * @param {string} clip_uuid
     */
    uncacheClip(clip_uuid) {
        const ptr0 = passStringToWasm0(clip_uuid, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webanimationmixer_uncacheClip(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {string} root_uuid
     */
    uncacheRoot(root_uuid) {
        const ptr0 = passStringToWasm0(root_uuid, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webanimationmixer_uncacheRoot(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * `update(deltaTime)` when no listener is waiting: runs to the end and
     * returns the events, three numbers each.
     * @param {number} delta
     * @returns {Float64Array}
     */
    updateAll(delta) {
        const ret = wasm.webanimationmixer_updateAll(this.__wbg_ptr, delta);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} id
     * @param {number} start
     * @param {number} end
     * @param {number} d
     */
    warp(id, start, end, d) {
        wasm.webanimationmixer_warp(this.__wbg_ptr, id, start, end, d);
    }
}
if (Symbol.dispose) WebAnimationMixer.prototype[Symbol.dispose] = WebAnimationMixer.prototype.free;

/**
 * three.js `AnimationObjectGroup` over numbered JS objects.
 */
export class WebAnimationObjectGroup {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebAnimationObjectGroupFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webanimationobjectgroup_free(ptr, 0);
    }
    /**
     * @param {Uint32Array | number[]} keys
     */
    add(keys) {
        const ptr0 = passArray32ToWasm0(keys, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webanimationobjectgroup_add(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {number}
     */
    get nCachedObjects() {
        const ret = wasm.webanimationobjectgroup_nCachedObjects(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * A group the mixer will know as root `key` (a number from the same
     * series as the objects').
     * @param {number} key
     * @param {string} uuid
     * @param {Uint32Array | number[]} objects
     */
    constructor(key, uuid, objects) {
        const val3 = +key;
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(uuid, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArray32ToWasm0(objects, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.webanimationobjectgroup_new(val3, ptr0, len0, ptr1, len1);
        this.__wbg_ptr = ret;
        WebAnimationObjectGroupFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The object keys, cached (removed) ones first, and how many are cached.
     * @returns {Uint32Array}
     */
    objects() {
        const ret = wasm.webanimationobjectgroup_objects(this.__wbg_ptr);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Uint32Array | number[]} keys
     */
    remove(keys) {
        const ptr0 = passArray32ToWasm0(keys, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webanimationobjectgroup_remove(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {string} uuid
     */
    set uuid(uuid) {
        const ptr0 = passStringToWasm0(uuid, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webanimationobjectgroup_set_uuid(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * `[objects.total, objects.inUse, bindingsPerObject]`.
     * @returns {Float64Array}
     */
    stats() {
        const ret = wasm.webanimationobjectgroup_stats(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {Uint32Array | number[]} keys
     */
    uncache(keys) {
        const ptr0 = passArray32ToWasm0(keys, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webanimationobjectgroup_uncache(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {string}
     */
    get uuid() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webanimationobjectgroup_uuid(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) WebAnimationObjectGroup.prototype[Symbol.dispose] = WebAnimationObjectGroup.prototype.free;

export class WebArcballControls {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebArcballControlsFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webarcballcontrols_free(ptr, 0);
    }
    /**
     * @param {WebCamera} camera
     */
    constructor(camera) {
        _assertClass(camera, WebCamera);
        const ret = wasm.webarcballcontrols_new(camera.__wbg_ptr);
        this.__wbg_ptr = ret;
        WebArcballControlsFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    setTarget(x, y, z) {
        wasm.webarcballcontrols_setTarget(this.__wbg_ptr, x, y, z);
    }
    /**
     * @param {WebCamera} camera
     * @param {number} ndc_x
     * @param {number} ndc_y
     * @param {number} wheel
     * @param {boolean} rotating
     */
    update(camera, ndc_x, ndc_y, wheel, rotating) {
        _assertClass(camera, WebCamera);
        wasm.webarcballcontrols_update(this.__wbg_ptr, camera.__wbg_ptr, ndc_x, ndc_y, wheel, rotating);
    }
}
if (Symbol.dispose) WebArcballControls.prototype[Symbol.dispose] = WebArcballControls.prototype.free;

export class WebAudio {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebAudioFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webaudio_free(ptr, 0);
    }
    constructor() {
        const ret = wasm.webaudio_new();
        this.__wbg_ptr = ret;
        WebAudioFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    play() {
        wasm.webaudio_play(this.__wbg_ptr);
    }
    /**
     * @param {boolean} l
     */
    setLoop(l) {
        wasm.webaudio_setLoop(this.__wbg_ptr, l);
    }
    /**
     * @param {number} v
     */
    setVolume(v) {
        wasm.webaudio_setVolume(this.__wbg_ptr, v);
    }
    stop() {
        wasm.webaudio_stop(this.__wbg_ptr);
    }
}
if (Symbol.dispose) WebAudio.prototype[Symbol.dispose] = WebAudio.prototype.free;

export class WebAudioListener {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebAudioListenerFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webaudiolistener_free(ptr, 0);
    }
    constructor() {
        const ret = wasm.webaudiolistener_new();
        this.__wbg_ptr = ret;
        WebAudioListenerFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {number} v
     */
    setMasterVolume(v) {
        wasm.webaudiolistener_setMasterVolume(this.__wbg_ptr, v);
    }
}
if (Symbol.dispose) WebAudioListener.prototype[Symbol.dispose] = WebAudioListener.prototype.free;

export class WebAxesHelper {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebAxesHelperFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webaxeshelper_free(ptr, 0);
    }
    /**
     * @param {number} size
     */
    constructor(size) {
        const ret = wasm.webaxeshelper_new(size);
        this.__wbg_ptr = ret;
        WebAxesHelperFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebAxesHelper.prototype[Symbol.dispose] = WebAxesHelper.prototype.free;

export class WebBox2 {
    static __wrap(ptr) {
        const obj = Object.create(WebBox2.prototype);
        obj.__wbg_ptr = ptr;
        WebBox2Finalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebBox2Finalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webbox2_free(ptr, 0);
    }
    /**
     * @returns {WebBox2}
     */
    static empty() {
        const ret = wasm.webbox2_empty();
        return WebBox2.__wrap(ret);
    }
    /**
     * @returns {boolean}
     */
    isEmpty() {
        const ret = wasm.webbox2_isEmpty(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {WebVector2} min
     * @param {WebVector2} max
     */
    constructor(min, max) {
        _assertClass(min, WebVector2);
        _assertClass(max, WebVector2);
        const ret = wasm.webbox2_new(min.__wbg_ptr, max.__wbg_ptr);
        this.__wbg_ptr = ret;
        WebBox2Finalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebBox2.prototype[Symbol.dispose] = WebBox2.prototype.free;

export class WebBox3 {
    static __wrap(ptr) {
        const obj = Object.create(WebBox3.prototype);
        obj.__wbg_ptr = ptr;
        WebBox3Finalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebBox3Finalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webbox3_free(ptr, 0);
    }
    /**
     * @returns {WebVector3}
     */
    center() {
        const ret = wasm.webbox3_center(this.__wbg_ptr);
        return WebVector3.__wrap(ret);
    }
    /**
     * @param {WebVector3} p
     * @returns {boolean}
     */
    containsPoint(p) {
        _assertClass(p, WebVector3);
        const ret = wasm.webbox3_containsPoint(this.__wbg_ptr, p.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {WebBox3}
     */
    static empty() {
        const ret = wasm.webbox3_empty();
        return WebBox3.__wrap(ret);
    }
    /**
     * @param {WebBox3} o
     * @returns {boolean}
     */
    intersectsBox(o) {
        _assertClass(o, WebBox3);
        const ret = wasm.webbox3_intersectsBox(this.__wbg_ptr, o.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {boolean}
     */
    isEmpty() {
        const ret = wasm.webbox3_isEmpty(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {WebVector3} min
     * @param {WebVector3} max
     */
    constructor(min, max) {
        _assertClass(min, WebVector3);
        _assertClass(max, WebVector3);
        const ret = wasm.webbox3_new(min.__wbg_ptr, max.__wbg_ptr);
        this.__wbg_ptr = ret;
        WebBox3Finalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {WebVector3}
     */
    size() {
        const ret = wasm.webbox3_size(this.__wbg_ptr);
        return WebVector3.__wrap(ret);
    }
}
if (Symbol.dispose) WebBox3.prototype[Symbol.dispose] = WebBox3.prototype.free;

export class WebBoxHelper {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebBoxHelperFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webboxhelper_free(ptr, 0);
    }
    /**
     * @param {WebBox3} bb
     */
    constructor(bb) {
        _assertClass(bb, WebBox3);
        const ret = wasm.webboxhelper_new(bb.__wbg_ptr);
        this.__wbg_ptr = ret;
        WebBoxHelperFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebBoxHelper.prototype[Symbol.dispose] = WebBoxHelper.prototype.free;

export class WebBufferAttribute {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebBufferAttributeFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webbufferattribute_free(ptr, 0);
    }
    /**
     * @returns {Float32Array}
     */
    array() {
        const ret = wasm.webbufferattribute_array(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {number}
     */
    count() {
        const ret = wasm.webbufferattribute_count(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    get itemSize() {
        const ret = wasm.webbufferattribute_itemSize(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {Float32Array | number[]} array
     * @param {number} item_size
     */
    constructor(array, item_size) {
        const val2 = +item_size;
        const ptr0 = passArrayF32ToWasm0(array, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webbufferattribute_new(ptr0, len0, val2);
        this.__wbg_ptr = ret;
        WebBufferAttributeFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebBufferAttribute.prototype[Symbol.dispose] = WebBufferAttribute.prototype.free;

export class WebBufferGeometry {
    static __wrap(ptr) {
        const obj = Object.create(WebBufferGeometry.prototype);
        obj.__wbg_ptr = ptr;
        WebBufferGeometryFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebBufferGeometryFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webbuffergeometry_free(ptr, 0);
    }
    /**
     * Every attribute's name, sorted, so a reader can copy all of them.
     * @returns {string[]}
     */
    attributeNames() {
        const ret = wasm.webbuffergeometry_attributeNames(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {WebBox3}
     */
    computeBoundingBox() {
        const ret = wasm.webbuffergeometry_computeBoundingBox(this.__wbg_ptr);
        return WebBox3.__wrap(ret);
    }
    /**
     * @returns {WebSphere}
     */
    computeBoundingSphere() {
        const ret = wasm.webbuffergeometry_computeBoundingSphere(this.__wbg_ptr);
        return WebSphere.__wrap(ret);
    }
    computeVertexNormals() {
        wasm.webbuffergeometry_computeVertexNormals(this.__wbg_ptr);
    }
    /**
     * @returns {number}
     */
    drawCount() {
        const ret = wasm.webbuffergeometry_drawCount(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * The faces a polygon-capable writer emits (`BufferGeometry::faces`),
     * flattened as `[n, v0 … v(n-1), n, …]`: one corner loop per polygon whose
     * outline is recoverable, its triangles one by one otherwise, and every
     * triangle on its own without a grouping. Corners are vertex indices.
     * @returns {Uint32Array}
     */
    faces() {
        const ret = wasm.webbuffergeometry_faces(this.__wbg_ptr);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {string} name
     * @returns {Float32Array | undefined}
     */
    getAttributeArray(name) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webbuffergeometry_getAttributeArray(this.__wbg_ptr, ptr0, len0);
        let v2;
        if (ret[0] !== 0) {
            v2 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        }
        return v2;
    }
    /**
     * @param {string} name
     * @returns {number | undefined}
     */
    getAttributeItemSize(name) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webbuffergeometry_getAttributeItemSize(this.__wbg_ptr, ptr0, len0);
        return ret === Number.MAX_SAFE_INTEGER ? undefined : ret;
    }
    /**
     * @returns {Uint32Array | undefined}
     */
    getIndexArray() {
        const ret = wasm.webbuffergeometry_getIndexArray(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        }
        return v1;
    }
    /**
     * three.js `groups`, flattened as `[start, count, materialIndex, …]`.
     * @returns {Uint32Array}
     */
    groupsArray() {
        const ret = wasm.webbuffergeometry_groupsArray(this.__wbg_ptr);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {string} name
     * @returns {boolean}
     */
    hasAttribute(name) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webbuffergeometry_hasAttribute(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * threers extension: pair adjacent triangles back into quads (Blender's
     * "Tris to Quads") — for glTF/STL imports, which carry triangles only.
     * Reorders the index so each quad's triangles are consecutive and sets
     * the polygon grouping; no vertex changes. Angles in radians, both
     * defaulting to 40°. Returns how many quads were formed. See
     * `BufferGeometry::infer_quads`.
     * @param {number | null} [max_face_angle]
     * @param {number | null} [max_shape_angle]
     * @returns {number}
     */
    inferQuads(max_face_angle, max_shape_angle) {
        const ret = wasm.webbuffergeometry_inferQuads(this.__wbg_ptr, isLikeNone(max_face_angle) ? Number.MAX_SAFE_INTEGER : Math.fround(max_face_angle), isLikeNone(max_shape_angle) ? Number.MAX_SAFE_INTEGER : Math.fround(max_shape_angle));
        return ret >>> 0;
    }
    constructor() {
        const ret = wasm.webbuffergeometry_new();
        this.__wbg_ptr = ret;
        WebBufferGeometryFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Triangles per polygon, or `undefined` when there is no grouping (or
     * the one set no longer covers the triangles).
     * @returns {Uint32Array | undefined}
     */
    polygonCounts() {
        const ret = wasm.webbuffergeometry_polygonCounts(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        }
        return v1;
    }
    /**
     * @param {string} name
     * @param {WebBufferAttribute} attr
     */
    setAttribute(name, attr) {
        let ptr0, len0, ptr1;
        try {
            ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            _assertClass(attr, WebBufferAttribute);
            ptr1 = attr.__destroy_into_raw();
        } catch (e) {
            if (ptr1) wasm.__wbg_webbufferattribute_free(ptr1, 1);
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        wasm.webbuffergeometry_setAttribute(this.__wbg_ptr, ptr0, len0, ptr1);
    }
    /**
     * Upload in the compact vertex layout, 36 bytes a vertex instead of 64
     * (`BufferGeometry::compact_vertices`).
     * @param {boolean} on
     */
    setCompactVertices(on) {
        wasm.webbuffergeometry_setCompactVertices(this.__wbg_ptr, on);
    }
    /**
     * three.js `groups`, flattened `[start, count, materialIndex, …]`;
     * replaces any there were.
     * @param {Uint32Array | number[]} groups
     */
    setGroups(groups) {
        const ptr0 = passArray32ToWasm0(groups, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webbuffergeometry_setGroups(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {Uint32Array | number[]} indices
     */
    setIndex(indices) {
        const ptr0 = passArray32ToWasm0(indices, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webbuffergeometry_setIndex(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * Group triangles into polygons: `counts[i]` consecutive triangles, in
     * index order, came from source polygon `i` (a quad is `2`). Wireframes
     * then outline the polygons instead of drawing the fan diagonals. See
     * `BufferGeometry::polygons`.
     *
     * Call after the last `setIndex` / `position` write — both drop the
     * grouping. Throws unless every count is at least one and they sum to the
     * geometry's triangle count; the geometry is left ungrouped then.
     * @param {Uint32Array | number[]} counts
     */
    setPolygons(counts) {
        const ptr0 = passArray32ToWasm0(counts, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webbuffergeometry_setPolygons(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * threers extension: Catmull–Clark subdivision, `levels` rounds (default
     * 1, at most 6 — each multiplies the face count by about 4). Returns a
     * new geometry: indexed, every face a quad grouped as a polygon, with
     * `position` and smooth `normal` only (UVs and other attributes are
     * dropped). The cage is this geometry's polygons — its triangles where
     * there is no grouping — welded by position. `sharpBoundary` (default
     * true) holds open borders in place. See `BufferGeometry::subdivide_with`.
     * @param {number | null} [levels]
     * @param {boolean | null} [sharp_boundary]
     * @returns {WebBufferGeometry}
     */
    subdivide(levels, sharp_boundary) {
        const ret = wasm.webbuffergeometry_subdivide(this.__wbg_ptr, isLikeNone(levels) ? Number.MAX_SAFE_INTEGER : (levels) >>> 0, isLikeNone(sharp_boundary) ? 0xFFFFFF : sharp_boundary ? 1 : 0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebBufferGeometry.__wrap(ret[0]);
    }
}
if (Symbol.dispose) WebBufferGeometry.prototype[Symbol.dispose] = WebBufferGeometry.prototype.free;

/**
 * JS-visible camera that wraps either a perspective or orthographic camera.
 */
export class WebCamera {
    static __wrap(ptr) {
        const obj = Object.create(WebCamera.prototype);
        obj.__wbg_ptr = ptr;
        WebCameraFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebCameraFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webcamera_free(ptr, 0);
    }
    clearProjectionOverride() {
        wasm.webcamera_clearProjectionOverride(this.__wbg_ptr);
    }
    /**
     * Copy fov/near/far/aspect from another camera. Used by Reflector to
     * align its virtual camera with the main camera so the projective
     * texture matrix lines up.
     * @param {WebCamera} other
     */
    copyProjection(other) {
        _assertClass(other, WebCamera);
        wasm.webcamera_copyProjection(this.__wbg_ptr, other.__wbg_ptr);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    lookAt(x, y, z) {
        wasm.webcamera_lookAt(this.__wbg_ptr, x, y, z);
    }
    /**
     * @param {number} left
     * @param {number} right
     * @param {number} top
     * @param {number} bottom
     * @param {number} near
     * @param {number} far
     * @returns {WebCamera}
     */
    static orthographic(left, right, top, bottom, near, far) {
        const ret = wasm.webcamera_orthographic(left, right, top, bottom, near, far);
        return WebCamera.__wrap(ret);
    }
    /**
     * @param {number} fov_deg
     * @param {number} aspect
     * @param {number} near
     * @param {number} far
     * @returns {WebCamera}
     */
    static perspective(fov_deg, aspect, near, far) {
        const ret = wasm.webcamera_perspective(fov_deg, aspect, near, far);
        return WebCamera.__wrap(ret);
    }
    /**
     * Read back the column-major 4×4 projection matrix.
     * @returns {Float32Array}
     */
    projectionMatrix() {
        const ret = wasm.webcamera_projectionMatrix(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {WebVector3}
     */
    readPosition() {
        const ret = wasm.webcamera_readPosition(this.__wbg_ptr);
        return WebVector3.__wrap(ret);
    }
    /**
     * @returns {WebVector3}
     */
    readTarget() {
        const ret = wasm.webcamera_readTarget(this.__wbg_ptr);
        return WebVector3.__wrap(ret);
    }
    /**
     * The camera's up vector (controls that roll the camera move it).
     * @returns {WebVector3}
     */
    readUp() {
        const ret = wasm.webcamera_readUp(this.__wbg_ptr);
        return WebVector3.__wrap(ret);
    }
    /**
     * @param {number} aspect
     */
    setAspect(aspect) {
        wasm.webcamera_setAspect(this.__wbg_ptr, aspect);
    }
    /**
     * Focus distance for DoF (three.js `camera.focus` is related but in different units;
     * here we store world-space distance).
     * @param {number} distance
     */
    setFocusDistance(distance) {
        wasm.webcamera_setFocusDistance(this.__wbg_ptr, distance);
    }
    /**
     * three.js `PerspectiveCamera.fov`, in degrees. No-op on orthographic.
     * @param {number} fov_deg
     */
    setFov(fov_deg) {
        wasm.webcamera_setFov(this.__wbg_ptr, fov_deg);
    }
    /**
     * three.js `OrthographicCamera` `left`, `right`, `top`, `bottom`,
     * `near`, `far` (after `updateProjectionMatrix`; `zoom` divides the
     * frustum, as there). Perspective: `near`, `far` only.
     * @param {number} left
     * @param {number} right
     * @param {number} top
     * @param {number} bottom
     * @param {number} near
     * @param {number} far
     * @param {number} zoom
     */
    setFrustum(left, right, top, bottom, near, far, zoom) {
        wasm.webcamera_setFrustum(this.__wbg_ptr, left, right, top, bottom, near, far, zoom);
    }
    /**
     * three.js `camera.layers.mask`: the layers drawn.
     * @param {number} mask
     */
    setLayersMask(mask) {
        wasm.webcamera_setLayersMask(this.__wbg_ptr, mask);
    }
    /**
     * Place the camera by three.js's `matrixWorld` (column-major): its
     * position, the direction it looks (-Z) and its up (+Y). The target is
     * kept at the distance it was, so orbit-style readers of it keep their
     * pivot distance.
     * @param {Float32Array | number[]} elements
     */
    setMatrixWorld(elements) {
        const ptr0 = passArrayF32ToWasm0(elements, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webcamera_setMatrixWorld(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    setPosition(x, y, z) {
        wasm.webcamera_setPosition(this.__wbg_ptr, x, y, z);
    }
    /**
     * Override the virtual camera projection (Reflector oblique near clip).
     * @param {Float32Array | number[]} elements
     */
    setProjectionOverride(elements) {
        const ptr0 = passArrayF32ToWasm0(elements, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webcamera_setProjectionOverride(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * Lens shift as a fraction of the sensor (three.js `filmOffset` / filmGauge).
     * @param {number} shift_x
     * @param {number} shift_y
     */
    setShift(shift_x, shift_y) {
        wasm.webcamera_setShift(this.__wbg_ptr, shift_x, shift_y);
    }
    /**
     * Set the camera's up vector. Needed by CubeCamera face cameras whose
     * +Y/-Y views look straight up/down — with the default up of (0,1,0)
     * those views become degenerate (lookAt parallel to up).
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    setUp(x, y, z) {
        wasm.webcamera_setUp(this.__wbg_ptr, x, y, z);
    }
    /**
     * Atomic eye + look-at (+ optional FOV) update for cinematic animation.
     * Pass `fov_deg < 0` to leave FOV unchanged. One wasm call per frame
     * instead of separate `setPosition` / `lookAt` / `setFov`.
     * @param {number} px
     * @param {number} py
     * @param {number} pz
     * @param {number} tx
     * @param {number} ty
     * @param {number} tz
     * @param {number} fov_deg
     */
    setView(px, py, pz, tx, ty, tz, fov_deg) {
        wasm.webcamera_setView(this.__wbg_ptr, px, py, pz, tx, ty, tz, fov_deg);
    }
    /**
     * Read back the column-major 4×4 view matrix (camera.matrixWorldInverse
     * in three.js terms). Needed by Reflector/Refractor to build the
     * projective texture matrix for their reflected camera.
     * @returns {Float32Array}
     */
    viewMatrix() {
        const ret = wasm.webcamera_viewMatrix(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
}
if (Symbol.dispose) WebCamera.prototype[Symbol.dispose] = WebCamera.prototype.free;

export class WebClock {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebClockFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webclock_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    getDelta() {
        const ret = wasm.webclock_getDelta(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    getElapsedTime() {
        const ret = wasm.webclock_getElapsedTime(this.__wbg_ptr);
        return ret;
    }
    constructor() {
        const ret = wasm.webclock_new();
        this.__wbg_ptr = ret;
        WebClockFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebClock.prototype[Symbol.dispose] = WebClock.prototype.free;

export class WebColladaLoader {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebColladaLoaderFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webcolladaloader_free(ptr, 0);
    }
    constructor() {
        const ret = wasm.webcolladaloader_new();
        this.__wbg_ptr = ret;
        WebColladaLoaderFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {string} src
     * @returns {WebGeometry}
     */
    parse(src) {
        const ptr0 = passStringToWasm0(src, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webcolladaloader_parse(this.__wbg_ptr, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebGeometry.__wrap(ret[0]);
    }
}
if (Symbol.dispose) WebColladaLoader.prototype[Symbol.dispose] = WebColladaLoader.prototype.free;

export class WebColor {
    static __wrap(ptr) {
        const obj = Object.create(WebColor.prototype);
        obj.__wbg_ptr = ptr;
        WebColorFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebColorFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webcolor_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    b() {
        const ret = wasm.webcolor_b(this.__wbg_ptr);
        return ret;
    }
    /**
     * The alpha of a CSS colour string (1 when it gives none), or
     * `undefined` if it is not one.
     * @param {string} css
     * @returns {number | undefined}
     */
    static cssAlpha(css) {
        const ptr0 = passStringToWasm0(css, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webcolor_cssAlpha(ptr0, len0);
        return ret === Number.MAX_SAFE_INTEGER ? undefined : ret;
    }
    /**
     * A CSS colour string — hex (`#rgb` to `#rrggbbaa`), the named colours,
     * `rgb()`, `hsl()`, `hwb()`, `lab()`, `lch()`, `oklab()`, `oklch()`,
     * `color()` — as linear RGB, or `undefined` if it is not one. The alpha
     * is dropped; `cssAlpha` reads it.
     * @param {string} css
     * @returns {WebColor | undefined}
     */
    static fromCss(css) {
        const ptr0 = passStringToWasm0(css, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webcolor_fromCss(ptr0, len0);
        return ret === 0 ? undefined : WebColor.__wrap(ret);
    }
    /**
     * @param {number} hex
     * @returns {WebColor}
     */
    static fromHex(hex) {
        const ret = wasm.webcolor_fromHex(hex);
        return WebColor.__wrap(ret);
    }
    /**
     * @returns {number}
     */
    g() {
        const ret = wasm.webcolor_g(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    getHex() {
        const ret = wasm.webcolor_getHex(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {WebColor} other
     * @param {number} t
     * @returns {WebColor}
     */
    lerp(other, t) {
        _assertClass(other, WebColor);
        const ret = wasm.webcolor_lerp(this.__wbg_ptr, other.__wbg_ptr, t);
        return WebColor.__wrap(ret);
    }
    /**
     * @param {number} r
     * @param {number} g
     * @param {number} b
     */
    constructor(r, g, b) {
        const ret = wasm.webcolor_new(r, g, b);
        this.__wbg_ptr = ret;
        WebColorFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {number}
     */
    r() {
        const ret = wasm.webcolor_r(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} h
     * @returns {WebColor}
     */
    setHex(h) {
        const ret = wasm.webcolor_setHex(this.__wbg_ptr, h);
        return WebColor.__wrap(ret);
    }
    /**
     * @param {number} r
     * @param {number} g
     * @param {number} b
     * @returns {WebColor}
     */
    setRGB(r, g, b) {
        const ret = wasm.webcolor_setRGB(this.__wbg_ptr, r, g, b);
        return WebColor.__wrap(ret);
    }
}
if (Symbol.dispose) WebColor.prototype[Symbol.dispose] = WebColor.prototype.free;

/**
 * Data to colour — `threers::math::ColorScale`, d3's sequential, diverging,
 * quantize, quantile and threshold scales over any named scheme.
 */
export class WebColorScale {
    static __wrap(ptr) {
        const obj = Object.create(WebColorScale.prototype);
        obj.__wbg_ptr = ptr;
        WebColorScaleFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebColorScaleFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webcolorscale_free(ptr, 0);
    }
    /**
     * Away from `mid` both ways.
     * @param {string} scheme
     * @param {number} lo
     * @param {number} mid
     * @param {number} hi
     * @returns {WebColorScale}
     */
    static diverging(scheme, lo, mid, hi) {
        const val2 = +lo;
        const val3 = +mid;
        const val4 = +hi;
        const ptr0 = passStringToWasm0(scheme, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webcolorscale_diverging(ptr0, len0, val2, val3, val4);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebColorScale.__wrap(ret[0]);
    }
    /**
     * A legend's rows, `[from, to, r, g, b]` each (linear RGB), `n` steps
     * for a continuous scale.
     * @param {number} n
     * @returns {Float32Array}
     */
    legend(n) {
        const ret = wasm.webcolorscale_legend(this.__wbg_ptr, n);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * Logarithmic in `base`.
     * @param {number} base
     * @returns {WebColorScale}
     */
    log(base) {
        const val1 = +base;
        const ptr = this.__destroy_into_raw();
        const ret = wasm.webcolorscale_log(ptr, val1);
        return WebColorScale.__wrap(ret);
    }
    /**
     * Colours for `values` as sRGB bytes, four to a value — straight into a
     * colour attribute or a data texture.
     * @param {Float32Array | number[]} values
     * @returns {Uint8Array}
     */
    mapRgba8(values) {
        const ptr0 = passArrayF32ToWasm0(values, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webcolorscale_mapRgba8(this.__wbg_ptr, ptr0, len0);
        var v2 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v2;
    }
    /**
     * The colour for `value`, linear RGB.
     * @param {number} value
     * @returns {WebColor}
     */
    map(value) {
        const ret = wasm.webcolorscale_map(this.__wbg_ptr, value);
        return WebColor.__wrap(ret);
    }
    /**
     * By a power.
     * @param {number} exponent
     * @returns {WebColorScale}
     */
    pow(exponent) {
        const val1 = +exponent;
        const ptr = this.__destroy_into_raw();
        const ret = wasm.webcolorscale_pow(ptr, val1);
        return WebColorScale.__wrap(ret);
    }
    /**
     * `classes` bins of equal count of `data`.
     * @param {string} scheme
     * @param {Float32Array | number[]} data
     * @param {number} classes
     * @returns {WebColorScale}
     */
    static quantile(scheme, data, classes) {
        const val3 = +classes;
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(scheme, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF32ToWasm0(data, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.webcolorscale_quantile(ptr0, len0, ptr1, len1, val3);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebColorScale.__wrap(ret[0]);
    }
    /**
     * `classes` equal-width bins.
     * @param {string} scheme
     * @param {number} lo
     * @param {number} hi
     * @param {number} classes
     * @returns {WebColorScale}
     */
    static quantize(scheme, lo, hi, classes) {
        const val2 = +lo;
        const val3 = +hi;
        const val4 = +classes;
        const ptr0 = passStringToWasm0(scheme, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webcolorscale_quantize(ptr0, len0, val2, val3, val4);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebColorScale.__wrap(ret[0]);
    }
    /**
     * The scheme reversed, end to end.
     * @returns {WebColorScale}
     */
    reversed() {
        const ptr = this.__destroy_into_raw();
        const ret = wasm.webcolorscale_reversed(ptr);
        return WebColorScale.__wrap(ret);
    }
    /**
     * Every scheme name the scales know.
     * @returns {string[]}
     */
    static schemeNames() {
        const ret = wasm.webcolorscale_schemeNames();
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * `lo..hi` along the named scheme (`"viridis"`, `"blues"`, `"RdBu"`,
     * `"interpolateSpectral"`, …).
     * @param {string} scheme
     * @param {number} lo
     * @param {number} hi
     * @returns {WebColorScale}
     */
    static sequential(scheme, lo, hi) {
        const val2 = +lo;
        const val3 = +hi;
        const ptr0 = passStringToWasm0(scheme, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webcolorscale_sequential(ptr0, len0, val2, val3);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebColorScale.__wrap(ret[0]);
    }
    /**
     * By the square root.
     * @returns {WebColorScale}
     */
    sqrt() {
        const ptr = this.__destroy_into_raw();
        const ret = wasm.webcolorscale_sqrt(ptr);
        return WebColorScale.__wrap(ret);
    }
    /**
     * Symmetric log, linear within `constant` of zero.
     * @param {number} constant
     * @returns {WebColorScale}
     */
    symlog(constant) {
        const val1 = +constant;
        const ptr = this.__destroy_into_raw();
        const ret = wasm.webcolorscale_symlog(ptr, val1);
        return WebColorScale.__wrap(ret);
    }
    /**
     * Explicit class breaks.
     * @param {string} scheme
     * @param {Float32Array | number[]} breaks
     * @returns {WebColorScale}
     */
    static threshold(scheme, breaks) {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(scheme, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF32ToWasm0(breaks, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.webcolorscale_threshold(ptr0, len0, ptr1, len1);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebColorScale.__wrap(ret[0]);
    }
}
if (Symbol.dispose) WebColorScale.prototype[Symbol.dispose] = WebColorScale.prototype.free;

/**
 * three.js addon `ConvexHull` (quickhull3d), the hull itself; the shim's
 * `ConvexHull` class reads its faces back into three.js-shaped objects.
 */
export class WebConvexHull {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebConvexHullFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webconvexhull_free(ptr, 0);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {boolean}
     */
    containsPoint(x, y, z) {
        const ret = wasm.webconvexhull_containsPoint(this.__wbg_ptr, x, y, z);
        return ret !== 0;
    }
    /**
     * Per face `[nx, ny, nz, mx, my, mz, constant, area]`: normal, midpoint,
     * plane constant and area.
     * @returns {Float64Array}
     */
    faceData() {
        const ret = wasm.webconvexhull_faceData(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * Each face's corners as input-point indices, flattened as
     * `[n, i0, …, i(n-1), n, …]`, in three.js's face order and edge order.
     * @returns {Uint32Array}
     */
    faceVertexIndices() {
        const ret = wasm.webconvexhull_faceVertexIndices(this.__wbg_ptr);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * `intersectRay`: the distance along the (unit) direction to the hull,
     * or `undefined` when the ray misses.
     * @param {number} ox
     * @param {number} oy
     * @param {number} oz
     * @param {number} dx
     * @param {number} dy
     * @param {number} dz
     * @returns {number | undefined}
     */
    intersectRay(ox, oy, oz, dx, dy, dz) {
        const ret = wasm.webconvexhull_intersectRay(this.__wbg_ptr, ox, oy, oz, dx, dy, dz);
        return ret[0] === 0 ? undefined : ret[1];
    }
    makeEmpty() {
        wasm.webconvexhull_makeEmpty(this.__wbg_ptr);
    }
    constructor() {
        const ret = wasm.webconvexhull_new();
        this.__wbg_ptr = ret;
        WebConvexHullFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * `setFromPoints`, `points` flattened xyz. Fewer than four points leave
     * the hull unchanged, as in three.js.
     * @param {Float64Array | number[]} points
     */
    setFromPoints(points) {
        const ptr0 = passArrayF64ToWasm0(points, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webconvexhull_setFromPoints(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * The hull as three.js's `ConvexGeometry` would build it.
     * @returns {WebGeometry}
     */
    toGeometry() {
        const ret = wasm.webconvexhull_toGeometry(this.__wbg_ptr);
        return WebGeometry.__wrap(ret);
    }
    /**
     * @returns {number}
     */
    get tolerance() {
        const ret = wasm.webconvexhull_tolerance(this.__wbg_ptr);
        return ret;
    }
}
if (Symbol.dispose) WebConvexHull.prototype[Symbol.dispose] = WebConvexHull.prototype.free;

export class WebCss2dRenderer {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebCss2dRendererFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webcss2drenderer_free(ptr, 0);
    }
    /**
     * @param {number} w
     * @param {number} h
     */
    constructor(w, h) {
        const ret = wasm.webcss2drenderer_new(w, h);
        this.__wbg_ptr = ret;
        WebCss2dRendererFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebCss2dRenderer.prototype[Symbol.dispose] = WebCss2dRenderer.prototype.free;

export class WebCubeRenderTarget {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebCubeRenderTargetFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webcuberendertarget_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get id() {
        const ret = wasm.__wbg_get_webcuberendertarget_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    get side() {
        const ret = wasm.__wbg_get_webcuberendertarget_side(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set id(arg0) {
        wasm.__wbg_set_webcuberendertarget_id(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set side(arg0) {
        wasm.__wbg_set_webcuberendertarget_side(this.__wbg_ptr, arg0);
    }
    /**
     * @param {WebRenderer} renderer
     * @param {number} side
     */
    constructor(renderer, side) {
        _assertClass(renderer, WebRenderer);
        const ret = wasm.webcuberendertarget_new(renderer.__wbg_ptr, side);
        this.__wbg_ptr = ret;
        WebCubeRenderTargetFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebCubeRenderTarget.prototype[Symbol.dispose] = WebCubeRenderTarget.prototype.free;

export class WebCubeTexture {
    static __wrap(ptr) {
        const obj = Object.create(WebCubeTexture.prototype);
        obj.__wbg_ptr = ptr;
        WebCubeTextureFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebCubeTextureFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webcubetexture_free(ptr, 0);
    }
    /**
     * @param {number} size
     * @param {Uint8Array | number[]} px
     * @param {Uint8Array | number[]} nx
     * @param {Uint8Array | number[]} py
     * @param {Uint8Array | number[]} ny
     * @param {Uint8Array | number[]} pz
     * @param {Uint8Array | number[]} nz
     */
    constructor(size, px, nx, py, ny, pz, nz) {
        const val7 = +size;
        let ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4, ptr5, len5;
        try {
            ptr0 = passArray8ToWasm0(px, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArray8ToWasm0(nx, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passArray8ToWasm0(py, wasm.__wbindgen_malloc);
            len2 = WASM_VECTOR_LEN;
            ptr3 = passArray8ToWasm0(ny, wasm.__wbindgen_malloc);
            len3 = WASM_VECTOR_LEN;
            ptr4 = passArray8ToWasm0(pz, wasm.__wbindgen_malloc);
            len4 = WASM_VECTOR_LEN;
            ptr5 = passArray8ToWasm0(nz, wasm.__wbindgen_malloc);
            len5 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr5) { wasm.__wbindgen_free(ptr5, len5 * 1, 1); }
            if (ptr4) { wasm.__wbindgen_free(ptr4, len4 * 1, 1); }
            if (ptr3) { wasm.__wbindgen_free(ptr3, len3 * 1, 1); }
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.webcubetexture_new(val7, ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4, ptr5, len5);
        this.__wbg_ptr = ret;
        WebCubeTextureFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {number} dx
     * @param {number} dy
     * @param {number} dz
     * @param {number} roughness
     * @returns {Float32Array}
     */
    sampleCubeUvEnv(dx, dy, dz, roughness) {
        const ret = wasm.webcubetexture_sampleCubeUvEnv(this.__wbg_ptr, dx, dy, dz, roughness);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * three.js `cubeTexture.magFilter` / `minFilter`, in its constants (see
     * `three_filter`).
     * @param {number} mag
     * @param {number} min
     */
    setFilters(mag, min) {
        wasm.webcubetexture_setFilters(this.__wbg_ptr, mag, min);
    }
    /**
     * three.js `cubeTexture.mapping`: `true` for `CubeRefractionMapping`,
     * `false` for the default `CubeReflectionMapping`.
     * @param {boolean} refraction
     */
    setRefraction(refraction) {
        wasm.webcubetexture_setRefraction(this.__wbg_ptr, refraction);
    }
    /**
     * three.js `cubeTexture.colorSpace`: `true` (`SRGBColorSpace`, what
     * `CubeTextureLoader` sets) decodes the faces on sampling; `false` reads
     * them as they are.
     * @param {boolean} srgb
     */
    setSrgb(srgb) {
        wasm.webcubetexture_setSrgb(this.__wbg_ptr, srgb);
    }
    /**
     * @returns {number}
     */
    get size() {
        const ret = wasm.webcubetexture_size(this.__wbg_ptr);
        return ret >>> 0;
    }
}
if (Symbol.dispose) WebCubeTexture.prototype[Symbol.dispose] = WebCubeTexture.prototype.free;

/**
 * One three.js curve object (see the module docs).
 */
export class WebCurve {
    static __wrap(ptr) {
        const obj = Object.create(WebCurve.prototype);
        obj.__wbg_ptr = ptr;
        WebCurveFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebCurveFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webcurve_free(ptr, 0);
    }
    /**
     * Append to a `CurvePath` (the same curve object, shared).
     * @param {WebCurve} curve
     */
    addCurve(curve) {
        _assertClass(curve, WebCurve);
        wasm.webcurve_addCurve(this.__wbg_ptr, curve.__wbg_ptr);
    }
    /**
     * @returns {number}
     */
    get arcLengthDivisions() {
        const ret = wasm.webcurve_arcLengthDivisions(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * `cacheArcLengths`, or undefined before the first `getLengths`.
     * @returns {Float64Array | undefined}
     */
    cacheArcLengths() {
        const ret = wasm.webcurve_cacheArcLengths(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        }
        return v1;
    }
    /**
     * `computeFrenetFrames(segments, closed)`: the tangents, then the
     * normals, then the binormals, each `segments + 1` flattened xyz.
     * @param {number} segments
     * @param {boolean} closed
     * @returns {Float64Array}
     */
    computeFrenetFrames(segments, closed) {
        const ret = wasm.webcurve_computeFrenetFrames(this.__wbg_ptr, segments, closed);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * A `Curve` subclass with its own `getPoint`: `get_point(t)` writes the
     * point to `out[0..3]` and returns whether there was one. An overridden
     * `getTangent` comes the same way. `role`: 0 plain, 1 line, 2 ellipse,
     * 3 spline (of `spline_points` points) — what the object's three.js flags
     * say it is.
     * @param {Function} get_point
     * @param {Float64Array} out
     * @param {Function | null | undefined} get_tangent
     * @param {number} dims
     * @param {number} role
     * @param {number} spline_points
     * @returns {WebCurve}
     */
    static custom(get_point, out, get_tangent, dims, role, spline_points) {
        const val1 = +dims;
        const val2 = +role;
        const val3 = +spline_points;
        const ret = wasm.webcurve_custom(get_point, out, isLikeNone(get_tangent) ? 0 : addToExternrefTable0(get_tangent), val1, val2, val3);
        return WebCurve.__wrap(ret);
    }
    /**
     * 2 for a 2D curve (its points are `Vector2`s), 3 otherwise.
     * @returns {number}
     */
    get dims() {
        const ret = wasm.webcurve_dims(this.__wbg_ptr);
        return ret;
    }
    /**
     * `Curve.prototype.getTangent(t)`: the base class's (or a line's),
     * never an override — what `super.getTangent` reaches.
     * @param {number} t
     * @returns {Float64Array}
     */
    getBaseTangent(t) {
        const ret = wasm.webcurve_getBaseTangent(this.__wbg_ptr, t);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `CurvePath.getCurveLengths()`.
     * @returns {Float64Array}
     */
    getCurveLengths() {
        const ret = wasm.webcurve_getCurveLengths(this.__wbg_ptr);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {number}
     */
    getLength() {
        const ret = wasm.webcurve_getLength(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * @param {number} divisions
     * @returns {Float64Array}
     */
    getLengths(divisions) {
        const ret = wasm.webcurve_getLengths(this.__wbg_ptr, divisions);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `getPointAt(u)` as `[x, y, z]`, empty for null.
     * @param {number} u
     * @returns {Float64Array}
     */
    getPointAt(u) {
        const ret = wasm.webcurve_getPointAt(this.__wbg_ptr, u);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `getPoint(t)` as `[x, y, z]`, empty for null.
     * @param {number} t
     * @returns {Float64Array}
     */
    getPoint(t) {
        const ret = wasm.webcurve_getPoint(this.__wbg_ptr, t);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `getPoints(divisions)`, flattened xyz.
     * @param {number} divisions
     * @returns {Float64Array}
     */
    getPoints(divisions) {
        const ret = wasm.webcurve_getPoints(this.__wbg_ptr, divisions);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `getSpacedPoints(divisions)`, flattened xyz.
     * @param {number} divisions
     * @returns {Float64Array}
     */
    getSpacedPoints(divisions) {
        const ret = wasm.webcurve_getSpacedPoints(this.__wbg_ptr, divisions);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `getTangentAt(u)` as `[x, y, z]`.
     * @param {number} u
     * @returns {Float64Array}
     */
    getTangentAt(u) {
        const ret = wasm.webcurve_getTangentAt(this.__wbg_ptr, u);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `getTangent(t)` as `[x, y, z]`.
     * @param {number} t
     * @returns {Float64Array}
     */
    getTangent(t) {
        const ret = wasm.webcurve_getTangent(this.__wbg_ptr, t);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `getUtoTmapping(u, distance)`.
     * @param {number} u
     * @param {number | null} [distance]
     * @returns {number}
     */
    getUtoTmapping(u, distance) {
        const ret = wasm.webcurve_getUtoTmapping(this.__wbg_ptr, u, !isLikeNone(distance), isLikeNone(distance) ? 0 : distance);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * @returns {boolean}
     */
    get needsUpdate() {
        const ret = wasm.webcurve_needsUpdate(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * A curve to be defined by one of the `set*` calls (a zero-length
     * `LineCurve3` until then).
     */
    constructor() {
        const ret = wasm.webcurve_new();
        this.__wbg_ptr = ret;
        WebCurveFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * `CatmullRomCurve3`, points flattened `[x0, y0, z0, …]`.
     * @param {Float64Array | number[]} points
     * @param {boolean} closed
     * @param {string} curve_type
     * @param {number} tension
     */
    setCatmullRom(points, closed, curve_type, tension) {
        const val3 = +closed;
        const val4 = +tension;
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passArrayF64ToWasm0(points, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(curve_type, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
            throw e;
        }
        wasm.webcurve_setCatmullRom(this.__wbg_ptr, ptr0, len0, val3, ptr1, len1, val4);
    }
    /**
     * `CubicBezierCurve` (eight numbers) or `CubicBezierCurve3` (twelve).
     * @param {Float64Array | number[]} v
     */
    setCubicBezier(v) {
        const ptr0 = passArrayF64ToWasm0(v, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webcurve_setCubicBezier(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Update a custom curve's role (a spline subclass's point count moves).
     * @param {number} dims
     * @param {number} role
     * @param {number} spline_points
     */
    setCustomRole(dims, role, spline_points) {
        wasm.webcurve_setCustomRole(this.__wbg_ptr, dims, role, spline_points);
    }
    /**
     * `EllipseCurve` / `ArcCurve`.
     * @param {number} x
     * @param {number} y
     * @param {number} x_radius
     * @param {number} y_radius
     * @param {number} start_angle
     * @param {number} end_angle
     * @param {boolean} clockwise
     * @param {number} rotation
     */
    setEllipse(x, y, x_radius, y_radius, start_angle, end_angle, clockwise, rotation) {
        wasm.webcurve_setEllipse(this.__wbg_ptr, x, y, x_radius, y_radius, start_angle, end_angle, clockwise, rotation);
    }
    /**
     * `LineCurve` (`[x1, y1, x2, y2]`) or `LineCurve3` (six numbers).
     * @param {Float64Array | number[]} v
     */
    setLine(v) {
        const ptr0 = passArrayF64ToWasm0(v, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webcurve_setLine(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Make this a `CurvePath` with no curves yet (keeping its caches);
     * `addCurve` then lists them.
     * @param {boolean} auto_close
     */
    setPath(auto_close) {
        wasm.webcurve_setPath(this.__wbg_ptr, auto_close);
    }
    /**
     * `QuadraticBezierCurve` (six numbers) or `QuadraticBezierCurve3` (nine).
     * @param {Float64Array | number[]} v
     */
    setQuadraticBezier(v) {
        const ptr0 = passArrayF64ToWasm0(v, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webcurve_setQuadraticBezier(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * `SplineCurve`, points flattened `[x0, y0, …]`.
     * @param {Float64Array | number[]} points
     */
    setSpline(points) {
        const ptr0 = passArrayF64ToWasm0(points, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webcurve_setSpline(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {number} n
     */
    set arcLengthDivisions(n) {
        wasm.webcurve_set_arcLengthDivisions(this.__wbg_ptr, n);
    }
    /**
     * @param {boolean} v
     */
    set needsUpdate(v) {
        wasm.webcurve_set_needsUpdate(this.__wbg_ptr, v);
    }
    updateArcLengths() {
        const ret = wasm.webcurve_updateArcLengths(this.__wbg_ptr);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
}
if (Symbol.dispose) WebCurve.prototype[Symbol.dispose] = WebCurve.prototype.free;

export class WebCylindrical {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebCylindricalFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webcylindrical_free(ptr, 0);
    }
    /**
     * @param {number} radius
     * @param {number} theta
     * @param {number} y
     */
    constructor(radius, theta, y) {
        const ret = wasm.webcylindrical_new(radius, theta, y);
        this.__wbg_ptr = ret;
        WebCylindricalFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebCylindrical.prototype[Symbol.dispose] = WebCylindrical.prototype.free;

export class WebDataTexture {
    static __wrap(ptr) {
        const obj = Object.create(WebDataTexture.prototype);
        obj.__wbg_ptr = ptr;
        WebDataTextureFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebDataTextureFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webdatatexture_free(ptr, 0);
    }
    /**
     * A texture whose bytes are sRGB-encoded — what every JPEG and PNG colour
     * map is.
     *
     * The default constructor uploads `Rgba8Unorm`, i.e. the sampler reads the
     * bytes as linear. Feeding it an ordinary image makes the darks far too
     * bright; this asks the hardware to decode instead, which is both correct
     * and free. Use it for colour maps, never for normal/roughness data.
     * @param {number} width
     * @param {number} height
     * @param {Uint8Array | number[]} data
     * @returns {WebDataTexture}
     */
    static newSrgb(width, height, data) {
        const val2 = +width;
        const val3 = +height;
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webdatatexture_newSrgb(val2, val3, ptr0, len0);
        return WebDataTexture.__wrap(ret);
    }
    /**
     * A texture fed with frames, as three.js's `VideoTexture` is: it stays
     * the same texture whatever is written, so the renderer copies each frame
     * into the GPU texture it already has. Oriented and formatted as the
     * plain constructor's, so the shim's UV handling is the same for both.
     * @param {number} width
     * @param {number} height
     * @returns {WebDataTexture}
     */
    static newStreamed(width, height) {
        const ret = wasm.webdatatexture_newStreamed(width, height);
        return WebDataTexture.__wrap(ret);
    }
    /**
     * @param {number} width
     * @param {number} height
     * @param {Uint8Array | number[]} data
     */
    constructor(width, height, data) {
        const val2 = +width;
        const val3 = +height;
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webdatatexture_new(val2, val3, ptr0, len0);
        this.__wbg_ptr = ret;
        WebDataTextureFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Replace RGBA8 level-0 bytes without allocating a new texture id.
     * @param {Uint8Array | number[]} data
     * @returns {boolean}
     */
    replaceRgba(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webdatatexture_replaceRgba(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * three.js `Texture.channel`: the uv set the texture is read through —
     * 0 the geometry's `uv`, 1–3 its `uv1`, `uv2`, `uv3`.
     * @param {number} channel
     */
    setChannel(channel) {
        wasm.webdatatexture_setChannel(this.__wbg_ptr, channel);
    }
    /**
     * @param {number} mag
     * @param {number} min
     * @param {number} wrap_s
     * @param {number} wrap_t
     */
    setFilters(mag, min, wrap_s, wrap_t) {
        wasm.webdatatexture_setFilters(this.__wbg_ptr, mag, min, wrap_s, wrap_t);
    }
    /**
     * three.js `texture.colorSpace`: `true` for `SRGBColorSpace` (the bytes
     * are sRGB-encoded and the sampler decodes them), `false` for none or
     * linear. Applies to every format with an sRGB twin (8-bit RGBA and the
     * BC1, BC3, BC7, ETC2 and ASTC colour formats); others are left as they are.
     * A material bound to the texture before the change keeps the old one
     * until it is bound again.
     * @param {boolean} srgb
     */
    setSrgb(srgb) {
        wasm.webdatatexture_setSrgb(this.__wbg_ptr, srgb);
    }
    /**
     * three.js `Texture.matrix` as its top two rows, `(a, b, c)` and
     * `(d, e, f)`: `u' = a·u + b·v + c`, `v' = d·u + e·v + f`. What
     * `offset`, `repeat`, `rotation` and `center` compose to
     * (`Matrix3.setUvTransform`), or a matrix set by hand.
     * @param {number} a
     * @param {number} b
     * @param {number} c
     * @param {number} d
     * @param {number} e
     * @param {number} f
     */
    setUvMatrix(a, b, c, d, e, f) {
        wasm.webdatatexture_setUvMatrix(this.__wbg_ptr, a, b, c, d, e, f);
    }
    /**
     * three.js `Texture.offset` / `Texture.repeat` — the UV sub-rectangle this
     * texture covers. What lets several meshes share one atlas.
     * @param {number} ox
     * @param {number} oy
     * @param {number} rx
     * @param {number} ry
     */
    setUvTransform(ox, oy, rx, ry) {
        wasm.webdatatexture_setUvTransform(this.__wbg_ptr, ox, oy, rx, ry);
    }
    /**
     * The texture's id, for `WebRenderer.releaseTextureId` (three.js
     * `texture.dispose()`). A number: ids stay far below 2^53.
     * @returns {number}
     */
    get textureId() {
        const ret = wasm.webdatatexture_textureId(this.__wbg_ptr);
        return ret;
    }
    /**
     * A second handle on the same pixels, carrying its own UV transform.
     *
     * `Texture`'s bytes live behind their own `Arc`, so this clones a handle
     * and not an image — and the renderer keys its GPU cache on those bytes,
     * so every view of one buffer shares a single upload between them.
     * @param {number} ox
     * @param {number} oy
     * @param {number} rx
     * @param {number} ry
     * @returns {WebDataTexture}
     */
    view(ox, oy, rx, ry) {
        const ret = wasm.webdatatexture_view(this.__wbg_ptr, ox, oy, rx, ry);
        return WebDataTexture.__wrap(ret);
    }
    /**
     * Show a new frame in a texture made by `newStreamed`: RGBA8,
     * `width * height * 4` bytes. False if it is not streamed or the length
     * is wrong.
     * @param {Uint8Array | number[]} data
     * @returns {boolean}
     */
    writeFrame(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webdatatexture_writeFrame(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * Show the browser's own decoded picture in a texture made by
     * `newStreamed`: a `<video>` element (its current frame) or a WebCodecs
     * `VideoFrame` (owned from here on and closed when the next replaces
     * it). The renderer copies it GPU to GPU, never through the CPU, and the
     * browser decodes in hardware where it can: how 4K and 8K video plays on
     * a mesh. False if the texture is not streamed, the source is neither,
     * or its size is not the texture's.
     * @param {any} source
     * @returns {boolean}
     */
    writeVideo(source) {
        const ret = wasm.webdatatexture_writeVideo(this.__wbg_ptr, source);
        return ret !== 0;
    }
}
if (Symbol.dispose) WebDataTexture.prototype[Symbol.dispose] = WebDataTexture.prototype.free;

/**
 * three.js's `DRACOLoader` over the crate's own Draco decoder
 * (`crate::loaders::draco`) — Google's decoder is not involved.
 */
export class WebDracoLoader {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebDracoLoaderFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webdracoloader_free(ptr, 0);
    }
    /**
     * A `.drc` mesh as `DRACOLoader` builds it: `position`, `normal`,
     * `color` and `uv` (the first attribute of each type, as floats) and the
     * index. `srgbColors` (true for `load`/`parse`, false for
     * `decodeDracoFile`'s default) decodes vertex colours to linear.
     * @param {Uint8Array | number[]} bytes
     * @param {boolean} srgb_colors
     * @returns {WebBufferGeometry}
     */
    decode(bytes, srgb_colors) {
        const val2 = +srgb_colors;
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webdracoloader_decode(this.__wbg_ptr, ptr0, len0, val2);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebBufferGeometry.__wrap(ret[0]);
    }
    constructor() {
        const ret = wasm.webdracoloader_new();
        this.__wbg_ptr = ret;
        WebDracoLoaderFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebDracoLoader.prototype[Symbol.dispose] = WebDracoLoader.prototype.free;

/**
 * three.js r165 `DragControls` (`src/controls/drag.rs`) for the shim: the
 * shim casts with its `Raycaster` (so objects' own `raycast` methods take
 * part, as in three.js) and hands the nearest hit in; the control moves
 * the scene node and reports three.js's events and cursor.
 */
export class WebDragControls {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebDragControlsFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webdragcontrols_free(ptr, 0);
    }
    /**
     * @returns {boolean}
     */
    get enabled() {
        const ret = wasm.webdragcontrols_enabled(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * `"translate"` or `"rotate"`.
     * @returns {string}
     */
    get mode() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webdragcontrols_mode(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    constructor() {
        const ret = wasm.webdragcontrols_new();
        this.__wbg_ptr = ret;
        WebDragControlsFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * `pointerup` / `pointerleave`.
     * @returns {any}
     */
    pointerCancel() {
        const ret = wasm.webdragcontrols_pointerCancel(this.__wbg_ptr);
        return ret;
    }
    /**
     * `pointerdown` at NDC `(x, y)`: `raycaster` set from the camera there,
     * `hit` the id of the nearest object its cast hit (undefined: none),
     * the camera's `matrixWorld` and `quaternion`.
     * @param {WebScene} scene
     * @param {number} x
     * @param {number} y
     * @param {WebRaycaster} raycaster
     * @param {number | null | undefined} hit
     * @param {Float32Array | number[]} camera_world
     * @param {Float32Array | number[]} camera_quaternion
     * @returns {any}
     */
    pointerDown(scene, x, y, raycaster, hit, camera_world, camera_quaternion) {
        _assertClass(scene, WebScene);
        _assertClass(raycaster, WebRaycaster);
        const val3 = +x;
        const val4 = +y;
        const val5 = +(isLikeNone(hit) ? 0 : hit);
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passArrayF32ToWasm0(camera_world, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF32ToWasm0(camera_quaternion, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 4, 4); }
            throw e;
        }
        const ret = wasm.webdragcontrols_pointerDown(this.__wbg_ptr, scene.__wbg_ptr, val3, val4, raycaster.__wbg_ptr, !isLikeNone(hit), val5, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * `pointermove` at NDC `(x, y)`. With nothing selected and `hover`
     * (a mouse or pen pointer), `hit` is the hover cast's nearest object.
     * @param {WebScene} scene
     * @param {number} x
     * @param {number} y
     * @param {WebRaycaster} raycaster
     * @param {boolean} hover
     * @param {number | null | undefined} hit
     * @param {Float32Array | number[]} camera_world
     * @param {Float32Array | number[]} camera_quaternion
     * @returns {any}
     */
    pointerMove(scene, x, y, raycaster, hover, hit, camera_world, camera_quaternion) {
        _assertClass(scene, WebScene);
        _assertClass(raycaster, WebRaycaster);
        const val3 = +x;
        const val4 = +y;
        const val5 = +hover;
        const val6 = +(isLikeNone(hit) ? 0 : hit);
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passArrayF32ToWasm0(camera_world, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF32ToWasm0(camera_quaternion, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 4, 4); }
            throw e;
        }
        const ret = wasm.webdragcontrols_pointerMove(this.__wbg_ptr, scene.__wbg_ptr, val3, val4, raycaster.__wbg_ptr, val5, !isLikeNone(hit), val6, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * @returns {number}
     */
    get rotateSpeed() {
        const ret = wasm.webdragcontrols_rotateSpeed(this.__wbg_ptr);
        return ret;
    }
    /**
     * The node being dragged (an id in the scene last passed), or undefined.
     * @returns {number | undefined}
     */
    get selected() {
        const ret = wasm.webdragcontrols_selected(this.__wbg_ptr);
        return ret[0] === 0 ? undefined : ret[1];
    }
    /**
     * @param {boolean} on
     */
    set enabled(on) {
        wasm.webdragcontrols_set_enabled(this.__wbg_ptr, on);
    }
    /**
     * @param {string} mode
     */
    set mode(mode) {
        const ptr0 = passStringToWasm0(mode, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webdragcontrols_set_mode(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {number} v
     */
    set rotateSpeed(v) {
        wasm.webdragcontrols_set_rotateSpeed(this.__wbg_ptr, v);
    }
    /**
     * @param {boolean} on
     */
    set transformGroup(on) {
        wasm.webdragcontrols_set_transformGroup(this.__wbg_ptr, on);
    }
    /**
     * @returns {boolean}
     */
    get transformGroup() {
        const ret = wasm.webdragcontrols_transformGroup(this.__wbg_ptr);
        return ret !== 0;
    }
}
if (Symbol.dispose) WebDragControls.prototype[Symbol.dispose] = WebDragControls.prototype.free;

/**
 * three.js's `EffectComposer`, over [`crate::postprocessing::EffectComposer`].
 */
export class WebEffectComposer {
    static __wrap(ptr) {
        const obj = Object.create(WebEffectComposer.prototype);
        obj.__wbg_ptr = ptr;
        WebEffectComposerFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebEffectComposerFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webeffectcomposer_free(ptr, 0);
    }
    /**
     * @param {WebPass} pass
     */
    addPass(pass) {
        _assertClass(pass, WebPass);
        wasm.webeffectcomposer_addPass(this.__wbg_ptr, pass.__wbg_ptr);
    }
    /**
     * The buffers' size in device pixels, `[w, h]`.
     * @returns {Uint32Array}
     */
    drawingSize() {
        const ret = wasm.webeffectcomposer_drawingSize(this.__wbg_ptr);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {WebPass} pass
     * @param {number} index
     */
    insertPass(pass, index) {
        _assertClass(pass, WebPass);
        wasm.webeffectcomposer_insertPass(this.__wbg_ptr, pass.__wbg_ptr, index);
    }
    /**
     * A composer for a `width × height` drawing buffer at `pixel_ratio`.
     * @param {number} width
     * @param {number} height
     * @param {number} pixel_ratio
     */
    constructor(width, height, pixel_ratio) {
        const ret = wasm.webeffectcomposer_new(width, height, pixel_ratio);
        this.__wbg_ptr = ret;
        WebEffectComposerFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {string[]}
     */
    passNames() {
        const ret = wasm.webeffectcomposer_passNames(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * `readBuffer` as a render target the page can sample or read back, once
     * the composer has rendered (or `undefined`).
     * @returns {WebRenderTarget | undefined}
     */
    readBuffer() {
        const ret = wasm.webeffectcomposer_readBuffer(this.__wbg_ptr);
        return ret === 0 ? undefined : WebRenderTarget.__wrap(ret);
    }
    /**
     * @param {WebPass} pass
     */
    removePass(pass) {
        _assertClass(pass, WebPass);
        wasm.webeffectcomposer_removePass(this.__wbg_ptr, pass.__wbg_ptr);
    }
    /**
     * `render(delta)` for a chain that draws no scene.
     * @param {WebRenderer} renderer
     * @param {number | null} [delta]
     */
    render0(renderer, delta) {
        _assertClass(renderer, WebRenderer);
        wasm.webeffectcomposer_render0(this.__wbg_ptr, renderer.__wbg_ptr, !isLikeNone(delta), isLikeNone(delta) ? 0 : delta);
    }
    /**
     * `render(delta)` with one scene and up to four cameras (repeat one to
     * fill the slots).
     * @param {WebRenderer} renderer
     * @param {WebScene} scene
     * @param {WebCamera} c0
     * @param {WebCamera} c1
     * @param {WebCamera} c2
     * @param {WebCamera} c3
     * @param {number | null} [delta]
     */
    render1(renderer, scene, c0, c1, c2, c3, delta) {
        _assertClass(renderer, WebRenderer);
        _assertClass(scene, WebScene);
        _assertClass(c0, WebCamera);
        _assertClass(c1, WebCamera);
        _assertClass(c2, WebCamera);
        _assertClass(c3, WebCamera);
        wasm.webeffectcomposer_render1(this.__wbg_ptr, renderer.__wbg_ptr, scene.__wbg_ptr, c0.__wbg_ptr, c1.__wbg_ptr, c2.__wbg_ptr, c3.__wbg_ptr, !isLikeNone(delta), isLikeNone(delta) ? 0 : delta);
    }
    /**
     * `render(delta)` with two distinct scenes.
     * @param {WebRenderer} renderer
     * @param {WebScene} scene0
     * @param {WebScene} scene1
     * @param {WebCamera} c0
     * @param {WebCamera} c1
     * @param {WebCamera} c2
     * @param {WebCamera} c3
     * @param {number | null} [delta]
     */
    render2(renderer, scene0, scene1, c0, c1, c2, c3, delta) {
        _assertClass(renderer, WebRenderer);
        _assertClass(scene0, WebScene);
        _assertClass(scene1, WebScene);
        _assertClass(c0, WebCamera);
        _assertClass(c1, WebCamera);
        _assertClass(c2, WebCamera);
        _assertClass(c3, WebCamera);
        wasm.webeffectcomposer_render2(this.__wbg_ptr, renderer.__wbg_ptr, scene0.__wbg_ptr, scene1.__wbg_ptr, c0.__wbg_ptr, c1.__wbg_ptr, c2.__wbg_ptr, c3.__wbg_ptr, !isLikeNone(delta), isLikeNone(delta) ? 0 : delta);
    }
    /**
     * @returns {boolean}
     */
    get renderToScreen() {
        const ret = wasm.webeffectcomposer_renderToScreen(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * three.js `reset()`: fresh buffers.
     */
    reset() {
        wasm.webeffectcomposer_reset(this.__wbg_ptr);
    }
    /**
     * @param {number} ratio
     */
    setPixelRatio(ratio) {
        wasm.webeffectcomposer_setPixelRatio(this.__wbg_ptr, ratio);
    }
    /**
     * @param {number} width
     * @param {number} height
     */
    setSize(width, height) {
        wasm.webeffectcomposer_setSize(this.__wbg_ptr, width, height);
    }
    /**
     * @param {boolean} v
     */
    set renderToScreen(v) {
        wasm.webeffectcomposer_set_renderToScreen(this.__wbg_ptr, v);
    }
    swapBuffers() {
        wasm.webeffectcomposer_swapBuffers(this.__wbg_ptr);
    }
    /**
     * `new EffectComposer(renderer, renderTarget)`: chain through `target`.
     * @param {WebRenderTarget} target
     * @returns {WebEffectComposer}
     */
    static withTarget(target) {
        _assertClass(target, WebRenderTarget);
        const ret = wasm.webeffectcomposer_withTarget(target.__wbg_ptr);
        return WebEffectComposer.__wrap(ret);
    }
    /**
     * @returns {WebRenderTarget | undefined}
     */
    writeBuffer() {
        const ret = wasm.webeffectcomposer_writeBuffer(this.__wbg_ptr);
        return ret === 0 ? undefined : WebRenderTarget.__wrap(ret);
    }
}
if (Symbol.dispose) WebEffectComposer.prototype[Symbol.dispose] = WebEffectComposer.prototype.free;

export class WebEuler {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebEulerFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webeuler_free(ptr, 0);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    constructor(x, y, z) {
        const ret = wasm.webeuler_new(x, y, z);
        this.__wbg_ptr = ret;
        WebEulerFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.webeuler_x(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.webeuler_y(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get z() {
        const ret = wasm.webeuler_z(this.__wbg_ptr);
        return ret;
    }
}
if (Symbol.dispose) WebEuler.prototype[Symbol.dispose] = WebEuler.prototype.free;

export class WebExrLoader {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebExrLoaderFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webexrloader_free(ptr, 0);
    }
    constructor() {
        const ret = wasm.webexrloader_new();
        this.__wbg_ptr = ret;
        WebExrLoaderFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Decode to half-float instead of clipping to 8 bits.
     *
     * EXR is scene-referred, and a star map is the extreme case: over half of
     * NASA's Deep Star Maps sits below a hundredth of full scale, so the 8-bit
     * path leaves the galaxy as a handful of grey dots.
     * @param {Uint8Array | number[]} bytes
     * @returns {WebTexture}
     */
    parseHdr(bytes) {
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webexrloader_parseHdr(this.__wbg_ptr, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebTexture.__wrap(ret[0]);
    }
    /**
     * @param {Uint8Array | number[]} bytes
     * @returns {WebTexture}
     */
    parse(bytes) {
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webexrloader_parse(this.__wbg_ptr, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebTexture.__wrap(ret[0]);
    }
}
if (Symbol.dispose) WebExrLoader.prototype[Symbol.dispose] = WebExrLoader.prototype.free;

/**
 * What [`WebGeometry::extrude`] built: the geometry, and the raw unindexed
 * vertices plus the face sequence for a caller with its own UV generator.
 */
export class WebExtrudeResult {
    static __wrap(ptr) {
        const obj = Object.create(WebExtrudeResult.prototype);
        obj.__wbg_ptr = ptr;
        WebExtrudeResultFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebExtrudeResultFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webextruderesult_free(ptr, 0);
    }
    /**
     * One entry per generated face in order: 3 for a cap triangle
     * (`generateTopUV`), 4 for a side quad (`generateSideWallUV`, six
     * vertices).
     * @returns {Uint8Array}
     */
    faceKinds() {
        const ret = wasm.webextruderesult_faceKinds(this.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * The finished geometry (`position`, `uv`, `normal`, groups).
     * @returns {WebBufferGeometry}
     */
    geometry() {
        const ret = wasm.webextruderesult_geometry(this.__wbg_ptr);
        return WebBufferGeometry.__wrap(ret);
    }
    /**
     * The vertices in JavaScript precision, unindexed — what three.js hands
     * a `UVGenerator` as `vertices`.
     * @returns {Float64Array}
     */
    positions() {
        const ret = wasm.webextruderesult_positions(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
}
if (Symbol.dispose) WebExtrudeResult.prototype[Symbol.dispose] = WebExtrudeResult.prototype.free;

export class WebFbxLoader {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebFbxLoaderFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webfbxloader_free(ptr, 0);
    }
    constructor() {
        const ret = wasm.webfbxloader_new();
        this.__wbg_ptr = ret;
        WebFbxLoaderFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {Uint8Array | number[]} bytes
     * @returns {WebGeometry}
     */
    parse(bytes) {
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webfbxloader_parse(this.__wbg_ptr, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebGeometry.__wrap(ret[0]);
    }
}
if (Symbol.dispose) WebFbxLoader.prototype[Symbol.dispose] = WebFbxLoader.prototype.free;

export class WebFirstPersonControls {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebFirstPersonControlsFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webfirstpersoncontrols_free(ptr, 0);
    }
    /**
     * @param {WebCamera} camera
     */
    constructor(camera) {
        _assertClass(camera, WebCamera);
        const ret = wasm.webfirstpersoncontrols_new(camera.__wbg_ptr);
        this.__wbg_ptr = ret;
        WebFirstPersonControlsFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {number} forward
     * @param {number} right
     * @param {number} up
     */
    setMoveInput(forward, right, up) {
        wasm.webfirstpersoncontrols_setMoveInput(this.__wbg_ptr, forward, right, up);
    }
    /**
     * @param {WebCamera} camera
     * @param {number} dx
     * @param {number} dy
     * @param {number} dt
     * @param {boolean} rotating
     */
    update(camera, dx, dy, dt, rotating) {
        _assertClass(camera, WebCamera);
        wasm.webfirstpersoncontrols_update(this.__wbg_ptr, camera.__wbg_ptr, dx, dy, dt, rotating);
    }
}
if (Symbol.dispose) WebFirstPersonControls.prototype[Symbol.dispose] = WebFirstPersonControls.prototype.free;

/**
 * three.js r165 `FlyControls`.
 */
export class WebFlyControls {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebFlyControlsFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webflycontrols_free(ptr, 0);
    }
    /**
     * @returns {boolean}
     */
    get autoForward() {
        const ret = wasm.webflycontrols_autoForward(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {boolean}
     */
    get dragToLook() {
        const ret = wasm.webflycontrols_dragToLook(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {boolean}
     */
    get enabled() {
        const ret = wasm.webflycontrols_enabled(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {string} code
     * @param {boolean} alt
     */
    keyDown(code, alt) {
        const val2 = +alt;
        const ptr0 = passStringToWasm0(code, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webflycontrols_keyDown(this.__wbg_ptr, ptr0, len0, val2);
    }
    /**
     * @param {string} code
     */
    keyUp(code) {
        const ptr0 = passStringToWasm0(code, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webflycontrols_keyUp(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * `moveState` as `[up, down, left, right, forward, back, pitchUp,
     * pitchDown, yawLeft, yawRight, rollLeft, rollRight]`.
     * @returns {Float64Array}
     */
    moveState() {
        const ret = wasm.webflycontrols_moveState(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {number}
     */
    get movementSpeedMultiplier() {
        const ret = wasm.webflycontrols_movementSpeedMultiplier(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get movementSpeed() {
        const ret = wasm.webflycontrols_movementSpeed(this.__wbg_ptr);
        return ret;
    }
    constructor() {
        const ret = wasm.webflycontrols_new();
        this.__wbg_ptr = ret;
        WebFlyControlsFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    pointerCancel() {
        wasm.webflycontrols_pointerCancel(this.__wbg_ptr);
    }
    /**
     * @param {number} button
     */
    pointerDown(button) {
        wasm.webflycontrols_pointerDown(this.__wbg_ptr, button);
    }
    /**
     * @param {number} page_x
     * @param {number} page_y
     * @param {number} w
     * @param {number} h
     * @param {number} ox
     * @param {number} oy
     */
    pointerMove(page_x, page_y, w, h, ox, oy) {
        wasm.webflycontrols_pointerMove(this.__wbg_ptr, page_x, page_y, w, h, ox, oy);
    }
    /**
     * @param {number} button
     */
    pointerUp(button) {
        wasm.webflycontrols_pointerUp(this.__wbg_ptr, button);
    }
    /**
     * @returns {number}
     */
    get rollSpeed() {
        const ret = wasm.webflycontrols_rollSpeed(this.__wbg_ptr);
        return ret;
    }
    /**
     * Replace `moveState` (same order as [`move_state`](Self::move_state)).
     * @param {Float64Array | number[]} v
     */
    setMoveState(v) {
        const ptr0 = passArrayF64ToWasm0(v, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webflycontrols_setMoveState(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {boolean} v
     */
    set autoForward(v) {
        wasm.webflycontrols_set_autoForward(this.__wbg_ptr, v);
    }
    /**
     * @param {boolean} v
     */
    set dragToLook(v) {
        wasm.webflycontrols_set_dragToLook(this.__wbg_ptr, v);
    }
    /**
     * @param {boolean} v
     */
    set enabled(v) {
        wasm.webflycontrols_set_enabled(this.__wbg_ptr, v);
    }
    /**
     * @param {number} v
     */
    set movementSpeed(v) {
        wasm.webflycontrols_set_movementSpeed(this.__wbg_ptr, v);
    }
    /**
     * @param {number} v
     */
    set rollSpeed(v) {
        wasm.webflycontrols_set_rollSpeed(this.__wbg_ptr, v);
    }
    /**
     * @returns {number}
     */
    get status() {
        const ret = wasm.webflycontrols_status(this.__wbg_ptr);
        return ret;
    }
    updateMovementVector() {
        wasm.webflycontrols_updateMovementVector(this.__wbg_ptr);
    }
    updateRotationVector() {
        wasm.webflycontrols_updateRotationVector(this.__wbg_ptr);
    }
    /**
     * `update(delta)` on `[px, py, pz, qx, qy, qz, qw]`: the new pose and
     * whether `change` fires (`[…7, changed]`), or `undefined` when disabled.
     * @param {number} delta
     * @param {Float64Array | number[]} pose
     * @returns {Float64Array | undefined}
     */
    update(delta, pose) {
        const val2 = +delta;
        const ptr0 = passArrayF64ToWasm0(pose, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webflycontrols_update(this.__wbg_ptr, val2, ptr0, len0);
        let v3;
        if (ret[0] !== 0) {
            v3 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        }
        return v3;
    }
    /**
     * `[moveVector ×3, rotationVector ×3]`.
     * @returns {Float64Array}
     */
    vectors() {
        const ret = wasm.webflycontrols_vectors(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
}
if (Symbol.dispose) WebFlyControls.prototype[Symbol.dispose] = WebFlyControls.prototype.free;

/**
 * A typeface.js font (`FontLoader.parse` / `new Font(json)`).
 */
export class WebFont {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebFontFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webfont_free(ptr, 0);
    }
    /**
     * `font.generateShapes(text, size)`.
     * @param {string} text
     * @param {number} size
     * @returns {WebShapeList}
     */
    generateShapes(text, size) {
        const val2 = +size;
        const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webfont_generateShapes(this.__wbg_ptr, ptr0, len0, val2);
        return WebShapeList.__wrap(ret);
    }
    /**
     * Parse typeface.js JSON text.
     * @param {string} json
     */
    constructor(json) {
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webfont_new(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        WebFontFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebFont.prototype[Symbol.dispose] = WebFont.prototype.free;

export class WebFrustum {
    static __wrap(ptr) {
        const obj = Object.create(WebFrustum.prototype);
        obj.__wbg_ptr = ptr;
        WebFrustumFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebFrustumFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webfrustum_free(ptr, 0);
    }
    /**
     * @param {WebVector3} p
     * @returns {boolean}
     */
    containsPoint(p) {
        _assertClass(p, WebVector3);
        const ret = wasm.webfrustum_containsPoint(this.__wbg_ptr, p.__wbg_ptr);
        return ret !== 0;
    }
    constructor() {
        const ret = wasm.webfrustum_new();
        this.__wbg_ptr = ret;
        WebFrustumFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {WebMatrix4} m
     * @returns {WebFrustum}
     */
    static setFromProjectionMatrix(m) {
        _assertClass(m, WebMatrix4);
        const ret = wasm.webfrustum_setFromProjectionMatrix(m.__wbg_ptr);
        return WebFrustum.__wrap(ret);
    }
}
if (Symbol.dispose) WebFrustum.prototype[Symbol.dispose] = WebFrustum.prototype.free;

/**
 * Shell fur's groom and look (`threers::fur::FurMaterial`), for
 * `WebScene.addFur`. Every setter returns nothing and changes this object;
 * fur already added keeps what it was built with.
 */
export class WebFurMaterial {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebFurMaterialFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webfurmaterial_free(ptr, 0);
    }
    constructor() {
        const ret = wasm.webfurmaterial_new();
        this.__wbg_ptr = ret;
        WebFurMaterialFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Air drag (pull of air going by at 1 m/s; 0.15) and the gusts'
     * strength (the turbulent share of the wind's speed; 0.35).
     * @param {number} drag
     * @param {number} turbulence
     */
    setAir(drag, turbulence) {
        wasm.webfurmaterial_setAir(this.__wbg_ptr, drag, turbulence);
    }
    /**
     * 0..1: how far tips gather into clumps; `size` in strands.
     * @param {number} amount
     * @param {number} size
     */
    setClumping(amount, size) {
        wasm.webfurmaterial_setClumping(this.__wbg_ptr, amount, size);
    }
    /**
     * @param {WebColor} root
     * @param {WebColor} tip
     */
    setColors(root, tip) {
        _assertClass(root, WebColor);
        _assertClass(tip, WebColor);
        wasm.webfurmaterial_setColors(this.__wbg_ptr, root.__wbg_ptr, tip.__wbg_ptr);
    }
    /**
     * Turns each strand makes over its length.
     * @param {number} v
     */
    setCurl(v) {
        wasm.webfurmaterial_setCurl(this.__wbg_ptr, v);
    }
    /**
     * Strands per UV unit along each axis.
     * @param {number} v
     */
    setDensity(v) {
        wasm.webfurmaterial_setDensity(this.__wbg_ptr, v);
    }
    /**
     * Inertia: spring rate (1/s²), damping (0..1 of critical), response (1 =
     * tips as free masses) and the largest swing (fraction of the length).
     * @param {number} stiffness
     * @param {number} damping
     * @param {number} response
     * @param {number} max_lag
     */
    setDynamics(stiffness, damping, response, max_lag) {
        wasm.webfurmaterial_setDynamics(this.__wbg_ptr, stiffness, damping, response, max_lag);
    }
    /**
     * How far each strand flutters on its own, as a fraction of its cell.
     * @param {number} v
     */
    setFlutter(v) {
        wasm.webfurmaterial_setFlutter(this.__wbg_ptr, v);
    }
    /**
     * Droop at the tips, world units per unit of length.
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    setGravity(x, y, z) {
        wasm.webfurmaterial_setGravity(this.__wbg_ptr, x, y, z);
    }
    /**
     * 0..1: how much shorter than the length a strand may be.
     * @param {number} v
     */
    setLengthVariation(v) {
        wasm.webfurmaterial_setLengthVariation(this.__wbg_ptr, v);
    }
    /**
     * Full strand length, world units.
     * @param {number} v
     */
    setLength(v) {
        wasm.webfurmaterial_setLength(this.__wbg_ptr, v);
    }
    /**
     * Draw fewer shells where the fur is small on screen (on by default).
     * @param {boolean} on
     */
    setLod(on) {
        wasm.webfurmaterial_setLod(this.__wbg_ptr, on);
    }
    /**
     * 0..1: how much darker the roots are.
     * @param {number} v
     */
    setOcclusion(v) {
        wasm.webfurmaterial_setOcclusion(this.__wbg_ptr, v);
    }
    /**
     * @param {number} v
     */
    setSeed(v) {
        wasm.webfurmaterial_setSeed(this.__wbg_ptr, v);
    }
    /**
     * How far up the coat shell fur's shadow reaches, as a share of its
     * length (0.6); 0 casts none. (Hair's shadow is `shadowStrands`.)
     * @param {number} v
     */
    setShadowHeight(v) {
        wasm.webfurmaterial_setShadowHeight(this.__wbg_ptr, v);
    }
    /**
     * Shells above the skin (16–48 typical).
     * @param {number} v
     */
    setShells(v) {
        wasm.webfurmaterial_setShells(this.__wbg_ptr, v);
    }
    /**
     * The Kajiya-Kay highlight: strength, sharpness, and shift along the strand.
     * @param {number} strength
     * @param {number} exponent
     * @param {number} shift
     */
    setSpecular(strength, exponent, shift) {
        wasm.webfurmaterial_setSpecular(this.__wbg_ptr, strength, exponent, shift);
    }
    /**
     * Root strands over the surface in object space, one per `cell × cell`
     * (no UVs needed); `0` puts them back on the UVs.
     * @param {number} cell
     */
    setSurfacePlacement(cell) {
        wasm.webfurmaterial_setSurfacePlacement(this.__wbg_ptr, cell);
    }
    /**
     * Tip radius as a fraction of the root's.
     * @param {number} v
     */
    setTaper(v) {
        wasm.webfurmaterial_setTaper(this.__wbg_ptr, v);
    }
    /**
     * Root radius as a fraction of a strand's cell (≤ 0.5).
     * @param {number} v
     */
    setThickness(v) {
        wasm.webfurmaterial_setThickness(this.__wbg_ptr, v);
    }
    /**
     * The wind's velocity (m/s; it pulls by drag, as its speed squared)
     * and gusts a second; animate with `WebScene.stepFur`.
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} frequency
     */
    setWind(x, y, z, frequency) {
        wasm.webfurmaterial_setWind(this.__wbg_ptr, x, y, z, frequency);
    }
}
if (Symbol.dispose) WebFurMaterial.prototype[Symbol.dispose] = WebFurMaterial.prototype.free;

/**
 * three.js `GCodeLoader`: a toolpath as line-list geometries in the
 * machine's Z-up frame. Draw each with `WebScene.createLine` (mode 0),
 * extruded green and travel red, in a group rotated −90° about X.
 */
export class WebGcodeLoader {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebGcodeLoaderFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webgcodeloader_free(ptr, 0);
    }
    constructor() {
        const ret = wasm.webgcodeloader_new();
        this.__wbg_ptr = ret;
        WebGcodeLoaderFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {string} src
     * @returns {WebGcodeToolpath}
     */
    parse(src) {
        const ptr0 = passStringToWasm0(src, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webgcodeloader_parse(this.__wbg_ptr, ptr0, len0);
        return WebGcodeToolpath.__wrap(ret);
    }
    /**
     * The most an arc's chords may stray from it, in millimetres (0.01).
     * @param {number} mm
     */
    set arcTolerance(mm) {
        wasm.webgcodeloader_set_arc_tolerance(this.__wbg_ptr, mm);
    }
}
if (Symbol.dispose) WebGcodeLoader.prototype[Symbol.dispose] = WebGcodeLoader.prototype.free;

export class WebGcodeToolpath {
    static __wrap(ptr) {
        const obj = Object.create(WebGcodeToolpath.prototype);
        obj.__wbg_ptr = ptr;
        WebGcodeToolpathFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebGcodeToolpathFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webgcodetoolpath_free(ptr, 0);
    }
    /**
     * Every extruding segment.
     * @returns {WebGeometry}
     */
    extruded() {
        const ret = wasm.webgcodetoolpath_extruded(this.__wbg_ptr);
        return WebGeometry.__wrap(ret);
    }
    /**
     * Whether any move mentioned E; without it, feed moves count as
     * extruded (CNC, laser, plotter).
     * @returns {boolean}
     */
    get hasExtrusion() {
        const ret = wasm.webgcodetoolpath_has_extrusion(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * One layer's extruding segments (three.js `splitLayer`).
     * @param {number} index
     * @returns {WebGeometry | undefined}
     */
    layerExtruded(index) {
        const ret = wasm.webgcodetoolpath_layerExtruded(this.__wbg_ptr, index);
        return ret === 0 ? undefined : WebGeometry.__wrap(ret);
    }
    /**
     * @param {number} index
     * @returns {WebGeometry | undefined}
     */
    layerTravel(index) {
        const ret = wasm.webgcodetoolpath_layerTravel(this.__wbg_ptr, index);
        return ret === 0 ? undefined : WebGeometry.__wrap(ret);
    }
    /**
     * The Z a layer was opened at, in millimetres.
     * @param {number} index
     * @returns {number | undefined}
     */
    layerZ(index) {
        const ret = wasm.webgcodetoolpath_layerZ(this.__wbg_ptr, index);
        return ret[0] === 0 ? undefined : ret[1];
    }
    /**
     * @returns {number}
     */
    get layerCount() {
        const ret = wasm.webgcodetoolpath_layer_count(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Every travel segment.
     * @returns {WebGeometry}
     */
    travel() {
        const ret = wasm.webgcodetoolpath_travel(this.__wbg_ptr);
        return WebGeometry.__wrap(ret);
    }
}
if (Symbol.dispose) WebGcodeToolpath.prototype[Symbol.dispose] = WebGcodeToolpath.prototype.free;

export class WebGeometry {
    static __wrap(ptr) {
        const obj = Object.create(WebGeometry.prototype);
        obj.__wbg_ptr = ptr;
        WebGeometryFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebGeometryFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webgeometry_free(ptr, 0);
    }
    /**
     * @param {number} w
     * @param {number} h
     * @param {number} d
     * @returns {WebGeometry}
     */
    static boxLine(w, h, d) {
        const ret = wasm.webgeometry_boxLine(w, h, d);
        return WebGeometry.__wrap(ret);
    }
    /**
     * three.js `BoxGeometry(width, height, depth, widthSegments,
     * heightSegments, depthSegments)`.
     * @param {number} width
     * @param {number} height
     * @param {number} depth
     * @param {number} ws
     * @param {number} hs
     * @param {number} ds
     * @returns {WebGeometry}
     */
    static boxSegments(width, height, depth, ws, hs, ds) {
        const ret = wasm.webgeometry_boxSegments(width, height, depth, ws, hs, ds);
        return WebGeometry.__wrap(ret);
    }
    /**
     * @param {number} width
     * @param {number} height
     * @param {number} depth
     * @returns {WebGeometry}
     */
    static box(width, height, depth) {
        const ret = wasm.webgeometry_box(width, height, depth);
        return WebGeometry.__wrap(ret);
    }
    /**
     * @param {number} radius
     * @param {number} length
     * @param {number} cap_segments
     * @param {number} radial_segments
     * @returns {WebGeometry}
     */
    static capsule(radius, length, cap_segments, radial_segments) {
        const ret = wasm.webgeometry_capsule(radius, length, cap_segments, radial_segments);
        return WebGeometry.__wrap(ret);
    }
    /**
     * @param {number} radius
     * @param {number} segments
     * @returns {WebGeometry}
     */
    static circle(radius, segments) {
        const ret = wasm.webgeometry_circle(radius, segments);
        return WebGeometry.__wrap(ret);
    }
    /**
     * @param {number} radius
     * @param {number} height
     * @param {number} radial_segments
     * @returns {WebGeometry}
     */
    static cone(radius, height, radial_segments) {
        const ret = wasm.webgeometry_cone(radius, height, radial_segments);
        return WebGeometry.__wrap(ret);
    }
    /**
     * three.js `ConvexGeometry(points)`, `points` flattened xyz.
     * @param {Float64Array | number[]} points
     * @returns {WebGeometry}
     */
    static convex(points) {
        const ptr0 = passArrayF64ToWasm0(points, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webgeometry_convex(ptr0, len0);
        return WebGeometry.__wrap(ret);
    }
    /**
     * Discrete cuboct assembly — exploded face parts, optional vertex colors.
     * @param {number} variant
     * @param {number} pitch
     * @param {number} cells
     * @param {number} explode
     * @param {boolean} colored
     * @returns {WebGeometry}
     */
    static cuboctAssembly(variant, pitch, cells, explode, colored) {
        const ret = wasm.webgeometry_cuboctAssembly(variant, pitch, cells, explode, colored);
        return WebGeometry.__wrap(ret);
    }
    /**
     * 2D laser-cut profile for one cuboct face (mm).
     * @param {number} variant
     * @param {number} pitch
     * @param {number} shape
     * @returns {string}
     */
    static cuboctFaceSvg(variant, pitch, shape) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webgeometry_cuboctFaceSvg(variant, pitch, shape);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Face-connected cuboct continuum lattice (Jenett et al. Sci. Adv. 2020).
     *
     * `variant`: 0 rigid, 1 compliant, 2 auxetic, 3 chiral CW, 4 chiral CCW.
     * @param {number} variant
     * @param {number} size
     * @param {number} cells
     * @param {number} resolution
     * @param {number} shape
     * @returns {WebGeometry}
     */
    static cuboctLattice(variant, size, cells, resolution, shape) {
        const ret = wasm.webgeometry_cuboctLattice(variant, size, cells, resolution, shape);
        return WebGeometry.__wrap(ret);
    }
    /**
     * @param {number} radius_top
     * @param {number} radius_bottom
     * @param {number} height
     * @param {number} radial_segments
     * @returns {WebGeometry}
     */
    static cylinder(radius_top, radius_bottom, height, radial_segments) {
        const ret = wasm.webgeometry_cylinder(radius_top, radius_bottom, height, radial_segments);
        return WebGeometry.__wrap(ret);
    }
    /**
     * three.js `DecalGeometry(mesh, position, orientation, size)`: the mesh as
     * its geometry and `matrixWorld` (16 numbers, column-major), the
     * orientation as Euler angles plus their order (`"XYZ"`…).
     * @param {WebBufferGeometry} source
     * @param {Float64Array | number[]} matrix_world
     * @param {Float64Array | number[]} position
     * @param {Float64Array | number[]} orientation
     * @param {string} order
     * @param {Float64Array | number[]} size
     * @returns {WebGeometry}
     */
    static decal(source, matrix_world, position, orientation, order, size) {
        _assertClass(source, WebBufferGeometry);
        let ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4;
        try {
            ptr0 = passArrayF64ToWasm0(matrix_world, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF64ToWasm0(position, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passArrayF64ToWasm0(orientation, wasm.__wbindgen_malloc);
            len2 = WASM_VECTOR_LEN;
            ptr3 = passStringToWasm0(order, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len3 = WASM_VECTOR_LEN;
            ptr4 = passArrayF64ToWasm0(size, wasm.__wbindgen_malloc);
            len4 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr4) { wasm.__wbindgen_free(ptr4, len4 * 8, 8); }
            if (ptr3) { wasm.__wbindgen_free(ptr3, len3 * 1, 1); }
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 8, 8); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
            throw e;
        }
        const ret = wasm.webgeometry_decal(source.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebGeometry.__wrap(ret[0]);
    }
    /**
     * @param {number} radius
     * @param {number} detail
     * @returns {WebGeometry}
     */
    static dodecahedron(radius, detail) {
        const ret = wasm.webgeometry_dodecahedron(radius, detail);
        return WebGeometry.__wrap(ret);
    }
    /**
     * three.js `EdgesGeometry(geometry, thresholdAngle)`, the angle in
     * degrees. A geometry carrying polygons never gets an edge inside one.
     * @param {WebBufferGeometry} source
     * @param {number} threshold_angle
     * @returns {WebGeometry}
     */
    static edges(source, threshold_angle) {
        _assertClass(source, WebBufferGeometry);
        const ret = wasm.webgeometry_edges(source.__wbg_ptr, threshold_angle);
        return WebGeometry.__wrap(ret);
    }
    /**
     * three.js `ExtrudeGeometry(shapes, options)` with `options.extrudePath`
     * — any curve, a JavaScript `Curve` subclass included — sampled as
     * three.js samples it (`getSpacedPoints(steps)`,
     * `computeFrenetFrames(steps, false)`).
     * @param {WebShapeList} shapes
     * @param {number} curve_segments
     * @param {number} steps
     * @param {number} bevel_thickness
     * @param {WebCurve} path
     * @returns {WebExtrudeResult}
     */
    static extrudeAlongCurve(shapes, curve_segments, steps, bevel_thickness, path) {
        _assertClass(shapes, WebShapeList);
        _assertClass(path, WebCurve);
        const ret = wasm.webgeometry_extrudeAlongCurve(shapes.__wbg_ptr, curve_segments, steps, bevel_thickness, path.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebExtrudeResult.__wrap(ret[0]);
    }
    /**
     * three.js `ExtrudeGeometry(shapes, options)` without an `extrudePath`.
     * `bevel_size` NaN means three.js's default (`bevelThickness - 0.1`).
     * @param {WebShapeList} shapes
     * @param {number} curve_segments
     * @param {number} steps
     * @param {number} depth
     * @param {boolean} bevel_enabled
     * @param {number} bevel_thickness
     * @param {number} bevel_size
     * @param {number} bevel_offset
     * @param {number} bevel_segments
     * @returns {WebExtrudeResult}
     */
    static extrude(shapes, curve_segments, steps, depth, bevel_enabled, bevel_thickness, bevel_size, bevel_offset, bevel_segments) {
        _assertClass(shapes, WebShapeList);
        const ret = wasm.webgeometry_extrude(shapes.__wbg_ptr, curve_segments, steps, depth, bevel_enabled, bevel_thickness, bevel_size, bevel_offset, bevel_segments);
        return WebExtrudeResult.__wrap(ret);
    }
    /**
     * @param {WebBufferGeometry} g
     * @returns {WebGeometry}
     */
    static fromBufferGeometry(g) {
        _assertClass(g, WebBufferGeometry);
        var ptr0 = g.__destroy_into_raw();
        const ret = wasm.webgeometry_fromBufferGeometry(ptr0);
        return WebGeometry.__wrap(ret);
    }
    /**
     * A geometry node tree, as `NodeTree::from_json` reads it, evaluated
     * and realised into one geometry (instances made real, corners split
     * where face attributes need it). Throws the tree's error — a missing
     * node, an unknown type, a cycle — with the node it came from.
     * @param {string} json
     * @returns {WebGeometry}
     */
    static geometryNodes(json) {
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webgeometry_geometryNodes(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebGeometry.__wrap(ret[0]);
    }
    /**
     * @param {number} radius
     * @param {number} detail
     * @returns {WebGeometry}
     */
    static icosahedron(radius, detail) {
        const ret = wasm.webgeometry_icosahedron(radius, detail);
        return WebGeometry.__wrap(ret);
    }
    /**
     * Developed crease-pattern SVG (mm) for a preset or the planar net fallback.
     * @param {number} variant
     * @param {number} nx
     * @param {number} ny
     * @returns {string}
     */
    static kirigamiNetSvg(variant, nx, ny) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webgeometry_kirigamiNetSvg(variant, nx, ny);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Kirigami Expanded Miura plate lattice.
     *
     * `variant`: preset index with slot [`KIRIGAMI_NET_VARIANT`] = developed 2D net.
     * See [`KirigamiPreset::from_variant`].
     * @param {number} variant
     * @param {number} nx
     * @param {number} ny
     * @param {number} thickness
     * @returns {WebGeometry}
     */
    static kirigami(variant, nx, ny, thickness) {
        const ret = wasm.webgeometry_kirigami(variant, nx, ny, thickness);
        return WebGeometry.__wrap(ret);
    }
    /**
     * three.js `LatheGeometry(points, segments, phiStart, phiLength)`;
     * `points` flattened `[x0, y0, x1, y1, …]`.
     * @param {Float64Array | number[]} points
     * @param {number} segments
     * @param {number} phi_start
     * @param {number} phi_length
     * @returns {WebGeometry}
     */
    static lathe(points, segments, phi_start, phi_length) {
        const val2 = +segments;
        const val3 = +phi_start;
        const val4 = +phi_length;
        const ptr0 = passArrayF64ToWasm0(points, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webgeometry_lathe(ptr0, len0, val2, val3, val4);
        return WebGeometry.__wrap(ret);
    }
    /**
     * @param {number} radius
     * @param {number} detail
     * @returns {WebGeometry}
     */
    static octahedron(radius, detail) {
        const ret = wasm.webgeometry_octahedron(radius, detail);
        return WebGeometry.__wrap(ret);
    }
    /**
     * @param {number} width
     * @param {number} height
     * @returns {WebGeometry}
     */
    static plane(width, height) {
        const ret = wasm.webgeometry_plane(width, height);
        return WebGeometry.__wrap(ret);
    }
    /**
     * A quad from four corners in winding order, flattened as
     * `[x0, y0, z0, …, x3, y3, z3]`; subdivided as a bilinear patch.
     * @param {Float32Array | number[]} corners
     * @param {number} width_segments
     * @param {number} height_segments
     * @returns {WebGeometry}
     */
    static quad(corners, width_segments, height_segments) {
        const val2 = +width_segments;
        const val3 = +height_segments;
        const ptr0 = passArrayF32ToWasm0(corners, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webgeometry_quad(ptr0, len0, val2, val3);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebGeometry.__wrap(ret[0]);
    }
    /**
     * @param {number} inner
     * @param {number} outer
     * @param {number} theta_segments
     * @returns {WebGeometry}
     */
    static ring(inner, outer, theta_segments) {
        const ret = wasm.webgeometry_ring(inner, outer, theta_segments);
        return WebGeometry.__wrap(ret);
    }
    /**
     * three.js addon `RoundedBoxGeometry(width, height, depth, segments, radius)`.
     * @param {number} width
     * @param {number} height
     * @param {number} depth
     * @param {number} segments
     * @param {number} radius
     * @returns {WebGeometry}
     */
    static roundedBox(width, height, depth, segments, radius) {
        const ret = wasm.webgeometry_roundedBox(width, height, depth, segments, radius);
        return WebGeometry.__wrap(ret);
    }
    /**
     * three.js `geometry.setDrawRange(start, count)`; `count` may be
     * `Infinity`.
     * @param {number} start
     * @param {number} count
     */
    setDrawRange(start, count) {
        wasm.webgeometry_setDrawRange(this.__wbg_ptr, start, count);
    }
    /**
     * three.js `geometry.groups`, `[start, count, materialIndex, …]`.
     * @param {Uint32Array | number[]} flat
     */
    setGeometryGroups(flat) {
        const ptr0 = passArray32ToWasm0(flat, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webgeometry_setGeometryGroups(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * three.js `geometry.morphAttributes[name]` (`position`, `normal`,
     * `color`): `arrays` holds the targets back to back, each `item_size`
     * per vertex; an empty array removes the name.
     * @param {string} name
     * @param {Float32Array | number[]} arrays
     * @param {number} targets
     * @param {number} item_size
     */
    setMorphAttributeList(name, arrays, targets, item_size) {
        const val3 = +targets;
        const val4 = +item_size;
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF32ToWasm0(arrays, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        wasm.webgeometry_setMorphAttributeList(this.__wbg_ptr, ptr0, len0, ptr1, len1, val3, val4);
    }
    /**
     * three.js `geometry.morphTargetsRelative`.
     * @param {boolean} relative
     */
    setMorphTargetsRelative(relative) {
        wasm.webgeometry_setMorphTargetsRelative(this.__wbg_ptr, relative);
    }
    /**
     * three.js `ShapeGeometry(shapes, curveSegments)`; `grouped` is whether
     * three.js was given an array (which adds one group per shape).
     * @param {WebShapeList} shapes
     * @param {number} curve_segments
     * @param {boolean} grouped
     * @returns {WebGeometry}
     */
    static shapeGeometry(shapes, curve_segments, grouped) {
        _assertClass(shapes, WebShapeList);
        const ret = wasm.webgeometry_shapeGeometry(shapes.__wbg_ptr, curve_segments, grouped);
        return WebGeometry.__wrap(ret);
    }
    /**
     * A handle on the same geometry as `g` (shared, not copied), for a node;
     * `g` stays usable — unlike `fromBufferGeometry`, which takes it.
     * @param {WebBufferGeometry} g
     * @returns {WebGeometry}
     */
    static shareBufferGeometry(g) {
        _assertClass(g, WebBufferGeometry);
        const ret = wasm.webgeometry_shareBufferGeometry(g.__wbg_ptr);
        return WebGeometry.__wrap(ret);
    }
    /**
     * A sphere patch — three.js's `phiStart/phiLength/thetaStart/thetaLength`.
     *
     * UVs span 0..1 across the patch, not across the whole sphere, so each
     * patch can carry its own texture. That is what makes a tiled globe
     * possible without a single texture past the 8192 device limit.
     * @param {number} radius
     * @param {number} w_segments
     * @param {number} h_segments
     * @param {number} phi_start
     * @param {number} phi_length
     * @param {number} theta_start
     * @param {number} theta_length
     * @returns {WebGeometry}
     */
    static sphereRange(radius, w_segments, h_segments, phi_start, phi_length, theta_start, theta_length) {
        const ret = wasm.webgeometry_sphereRange(radius, w_segments, h_segments, phi_start, phi_length, theta_start, theta_length);
        return WebGeometry.__wrap(ret);
    }
    /**
     * @param {number} radius
     * @param {number} w_segments
     * @param {number} h_segments
     * @returns {WebGeometry}
     */
    static sphere(radius, w_segments, h_segments) {
        const ret = wasm.webgeometry_sphere(radius, w_segments, h_segments);
        return WebGeometry.__wrap(ret);
    }
    /**
     * three.js addon `TeapotGeometry(size, segments, bottom, lid, body, fitLid, blinn)`.
     * @param {number} size
     * @param {number} segments
     * @param {boolean} bottom
     * @param {boolean} lid
     * @param {boolean} body
     * @param {boolean} fit_lid
     * @param {boolean} blinn
     * @returns {WebGeometry}
     */
    static teapot(size, segments, bottom, lid, body, fit_lid, blinn) {
        const ret = wasm.webgeometry_teapot(size, segments, bottom, lid, body, fit_lid, blinn);
        return WebGeometry.__wrap(ret);
    }
    /**
     * @param {number} radius
     * @param {number} detail
     * @returns {WebGeometry}
     */
    static tetrahedron(radius, detail) {
        const ret = wasm.webgeometry_tetrahedron(radius, detail);
        return WebGeometry.__wrap(ret);
    }
    /**
     * three.js `BufferGeometry.computeBoundingBox()`:
     * `[minx, miny, minz, maxx, maxy, maxz]`, or undefined without a
     * `position` attribute.
     * @returns {Float64Array | undefined}
     */
    threeBoundingBox() {
        const ret = wasm.webgeometry_threeBoundingBox(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        }
        return v1;
    }
    /**
     * three.js `BufferGeometry.computeBoundingSphere()`:
     * `[cx, cy, cz, radius]`, or undefined without a `position` attribute.
     * @returns {Float64Array | undefined}
     */
    threeBoundingSphere() {
        const ret = wasm.webgeometry_threeBoundingSphere(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        }
        return v1;
    }
    /**
     * three.js `BoxGeometry` with segments, exactly as r165 builds it:
     * indexed, six groups, triangles (no quad polygons).
     * @param {number} width
     * @param {number} height
     * @param {number} depth
     * @param {number} width_segments
     * @param {number} height_segments
     * @param {number} depth_segments
     * @returns {WebGeometry}
     */
    static threeBox(width, height, depth, width_segments, height_segments, depth_segments) {
        const ret = wasm.webgeometry_threeBox(width, height, depth, width_segments, height_segments, depth_segments);
        return WebGeometry.__wrap(ret);
    }
    /**
     * A three.js primitive by class name, from its constructor's arguments
     * as JavaScript passed them (`openEnded` as 0 or 1), built in f64 so the
     * buffers are r165's bit for bit (`tests/primitives_upstream.rs`).
     * Arguments left off take three.js's defaults.
     * @param {string} name
     * @param {Float64Array | number[]} args
     * @returns {WebGeometry}
     */
    static threePrimitive(name, args) {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF64ToWasm0(args, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.webgeometry_threePrimitive(ptr0, len0, ptr1, len1);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebGeometry.__wrap(ret[0]);
    }
    /**
     * Clone into a `WebBufferGeometry` handle (same underlying data).
     * @returns {WebBufferGeometry}
     */
    toBufferGeometry() {
        const ret = wasm.webgeometry_toBufferGeometry(this.__wbg_ptr);
        return WebBufferGeometry.__wrap(ret);
    }
    /**
     * @param {number} radius
     * @param {number} tube
     * @param {number} tubular_segments
     * @param {number} radial_segments
     * @param {number} p
     * @param {number} q
     * @returns {WebGeometry}
     */
    static torusKnot(radius, tube, tubular_segments, radial_segments, p, q) {
        const ret = wasm.webgeometry_torusKnot(radius, tube, tubular_segments, radial_segments, p, q);
        return WebGeometry.__wrap(ret);
    }
    /**
     * @param {number} radius
     * @param {number} tube
     * @param {number} radial_segments
     * @param {number} tubular_segments
     * @returns {WebGeometry}
     */
    static torus(radius, tube, radial_segments, tubular_segments) {
        const ret = wasm.webgeometry_torus(radius, tube, radial_segments, tubular_segments);
        return WebGeometry.__wrap(ret);
    }
    /**
     * three.js r165 `new TubeGeometry(path, tubularSegments, radius,
     * radialSegments, closed)`; `path` may be a custom (JavaScript) curve.
     * @param {WebCurve} path
     * @param {number} tubular_segments
     * @param {number} radius
     * @param {number} radial_segments
     * @param {boolean} closed
     * @returns {WebTubeResult}
     */
    static tubeFromCurve(path, tubular_segments, radius, radial_segments, closed) {
        _assertClass(path, WebCurve);
        const ret = wasm.webgeometry_tubeFromCurve(path.__wbg_ptr, tubular_segments, radius, radial_segments, closed);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebTubeResult.__wrap(ret[0]);
    }
    /**
     * three.js `WireframeGeometry(geometry)`; a geometry carrying polygons
     * draws their outlines instead of the triangulation.
     * @param {WebBufferGeometry} source
     * @returns {WebGeometry}
     */
    static wireframe(source) {
        _assertClass(source, WebBufferGeometry);
        const ret = wasm.webgeometry_wireframe(source.__wbg_ptr);
        return WebGeometry.__wrap(ret);
    }
}
if (Symbol.dispose) WebGeometry.prototype[Symbol.dispose] = WebGeometry.prototype.free;

/**
 * A geometry node tree run frame by frame: its Simulation zones keep
 * their state between [`step`](Self::step)s.
 */
export class WebGeometryNodesSimulator {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebGeometryNodesSimulatorFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webgeometrynodessimulator_free(ptr, 0);
    }
    /**
     * The result now, without stepping.
     * @returns {WebGeometry}
     */
    current() {
        const ret = wasm.webgeometrynodessimulator_current(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebGeometry.__wrap(ret[0]);
    }
    /**
     * @returns {number}
     */
    frame() {
        const ret = wasm.webgeometrynodessimulator_frame(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {string} json
     */
    constructor(json) {
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webgeometrynodessimulator_new(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        WebGeometryNodesSimulatorFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    reset() {
        wasm.webgeometrynodessimulator_reset(this.__wbg_ptr);
    }
    /**
     * One frame `dt` seconds on; the tree's result, realised.
     * @param {number} dt
     * @returns {WebGeometry}
     */
    step(dt) {
        const ret = wasm.webgeometrynodessimulator_step(this.__wbg_ptr, dt);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebGeometry.__wrap(ret[0]);
    }
}
if (Symbol.dispose) WebGeometryNodesSimulator.prototype[Symbol.dispose] = WebGeometryNodesSimulator.prototype.free;

/**
 * Writing glTF from the browser, which is how a scene edited there gets out.
 */
export class WebGltfExporter {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebGltfExporterFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webgltfexporter_free(ptr, 0);
    }
    /**
     * One geometry as a self-contained `.glb`.
     * @param {WebGeometry} geometry
     * @returns {Uint8Array}
     */
    geometry_to_glb(geometry) {
        _assertClass(geometry, WebGeometry);
        const ret = wasm.webgltfexporter_geometry_to_glb(this.__wbg_ptr, geometry.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    constructor() {
        const ret = wasm.webgltfexporter_new();
        this.__wbg_ptr = ret;
        WebGltfExporterFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebGltfExporter.prototype[Symbol.dispose] = WebGltfExporter.prototype.free;

/**
 * One glTF load in progress (and, after `parse`, three.js's
 * `parser.getDependency` for what no scene used).
 */
export class WebGltfParser {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebGltfParserFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webgltfparser_free(ptr, 0);
    }
    /**
     * `getDependency('accessor', i)`: `{itemSize, count, array}` (normalized
     * integers as the fractions they stand for).
     * @param {number} index
     * @returns {any}
     */
    accessor(index) {
        const ret = wasm.webgltfparser_accessor(this.__wbg_ptr, index);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
    }
    /**
     * `getDependency('bufferView', i)`: its bytes (decoded, for meshopt).
     * @param {number} index
     * @returns {Uint8Array}
     */
    bufferView(index) {
        const ret = wasm.webgltfparser_bufferView(this.__wbg_ptr, index);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * `getDependency('buffer', i)`.
     * @param {number} index
     * @returns {Uint8Array}
     */
    buffer(index) {
        const ret = wasm.webgltfparser_buffer(this.__wbg_ptr, index);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * `[[index, uri], …]`: the buffers to fetch (relative to the resource
     * path). `data:` URIs and a GLB body are already in.
     * @returns {Array<any>}
     */
    externalBuffers() {
        const ret = wasm.webgltfparser_externalBuffers(this.__wbg_ptr);
        return ret;
    }
    /**
     * The JSON text (a GLB's JSON chunk), for `parser.json`.
     * @returns {string}
     */
    jsonText() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webgltfparser_jsonText(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Lazily load `kind` (`scene`, `node`, `mesh`, `material`, `texture`,
     * `camera`, `skin`, `animation`, `light`) number `index`: what was made
     * (as from `parse`) and `result`, the index of the thing in its list
     * (-1 for a `null` texture or camera).
     * @param {WebScene} scene
     * @param {string} kind
     * @param {number} index
     * @returns {any}
     */
    load(scene, kind, index) {
        _assertClass(scene, WebScene);
        const val2 = +index;
        const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webgltfparser_load(this.__wbg_ptr, scene.__wbg_ptr, ptr0, len0, val2);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
    }
    /**
     * Read a `.glb` or `.gltf` (JSON text) file. Throws three.js's errors
     * for a bad container or a pre-2.0 asset.
     * @param {Uint8Array | number[]} data
     */
    constructor(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webgltfparser_new(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        WebGltfParserFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Whether object `i` is in `parser.associations` (three.js drops the
     * objects no scene holds).
     * @param {number} i
     * @returns {boolean}
     */
    objectAssociated(i) {
        const ret = wasm.webgltfparser_objectAssociated(this.__wbg_ptr, i);
        return ret !== 0;
    }
    /**
     * `parser.parse`: every scene, animation and camera, as nodes of
     * `scene`. Returns what was made, plus `scenes` (object index per
     * scene), `scene` (the default's), `animations` (clip per animation),
     * `cameras` (object per camera, -1 for none) and the result's `userData`.
     * @param {WebScene} scene
     * @returns {any}
     */
    parse(scene) {
        _assertClass(scene, WebScene);
        const ret = wasm.webgltfparser_parse(this.__wbg_ptr, scene.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
    }
    /**
     * As `pendingImages`, for a lazily loaded dependency.
     * @param {string} kind
     * @param {number} index
     * @returns {Array<any>}
     */
    pendingImagesFor(kind, index) {
        const val2 = +index;
        const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webgltfparser_pendingImagesFor(this.__wbg_ptr, ptr0, len0, val2);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
    }
    /**
     * The images the load needs that have not been supplied:
     * `[{index, uri, bytes, mimeType}]` — `uri` to fetch, or the `bytes`
     * the file holds. Call until it returns none (a KTX2 that would not
     * decode makes its texture's fallback source needed).
     * @returns {Array<any>}
     */
    pendingImages() {
        const ret = wasm.webgltfparser_pendingImages(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
    }
    /**
     * A buffer that would not load: an error once something reads it.
     * @param {number} index
     * @param {string} message
     */
    setBufferError(index, message) {
        const val2 = +index;
        const ptr0 = passStringToWasm0(message, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webgltfparser_setBufferError(this.__wbg_ptr, val2, ptr0, len0);
    }
    /**
     * @param {number} index
     * @param {Uint8Array | number[]} bytes
     */
    setBuffer(index, bytes) {
        const val2 = +index;
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webgltfparser_setBuffer(this.__wbg_ptr, val2, ptr0, len0);
    }
    /**
     * An image's encoded bytes: decoded here if PNG or KTX2 (true);
     * otherwise false, for the caller to decode (`setImageRgba`).
     * @param {number} index
     * @param {Uint8Array | number[]} bytes
     * @returns {boolean}
     */
    setImageBytes(index, bytes) {
        const val2 = +index;
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webgltfparser_setImageBytes(this.__wbg_ptr, val2, ptr0, len0);
        return ret !== 0;
    }
    /**
     * An image that could not be loaded (its textures become `null`).
     * @param {number} index
     * @param {string} reason
     */
    setImageFailed(index, reason) {
        const val2 = +index;
        const ptr0 = passStringToWasm0(reason, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webgltfparser_setImageFailed(this.__wbg_ptr, val2, ptr0, len0);
    }
    /**
     * An image decoded by the caller: RGBA8, rows top first.
     * @param {number} index
     * @param {number} width
     * @param {number} height
     * @param {Uint8Array | number[]} rgba
     */
    setImageRgba(index, width, height, rgba) {
        const val2 = +index;
        const val3 = +width;
        const val4 = +height;
        const ptr0 = passArray8ToWasm0(rgba, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webgltfparser_setImageRgba(this.__wbg_ptr, val2, val3, val4, ptr0, len0);
    }
    /**
     * Whether the image decoder takes WebP / AVIF (`EXT_texture_webp`,
     * `EXT_texture_avif`).
     * @param {boolean} webp
     * @param {boolean} avif
     */
    setImageSupport(webp, avif) {
        wasm.webgltfparser_setImageSupport(this.__wbg_ptr, webp, avif);
    }
    /**
     * Warnings three.js would have logged, since the last call.
     * @returns {string[]}
     */
    takeWarnings() {
        const ret = wasm.webgltfparser_takeWarnings(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
}
if (Symbol.dispose) WebGltfParser.prototype[Symbol.dispose] = WebGltfParser.prototype.free;

export class WebGridHelper {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebGridHelperFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webgridhelper_free(ptr, 0);
    }
    /**
     * @param {number} size
     * @param {number} divisions
     * @param {number} color1
     * @param {number} color2
     */
    constructor(size, divisions, color1, color2) {
        const ret = wasm.webgridhelper_new(size, divisions, color1, color2);
        this.__wbg_ptr = ret;
        WebGridHelperFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebGridHelper.prototype[Symbol.dispose] = WebGridHelper.prototype.free;

export class WebHdrLoader {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebHdrLoaderFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webhdrloader_free(ptr, 0);
    }
    constructor() {
        const ret = wasm.webhdrloader_new();
        this.__wbg_ptr = ret;
        WebHdrLoaderFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {Uint8Array | number[]} bytes
     * @returns {WebTexture}
     */
    parse(bytes) {
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webhdrloader_parse(this.__wbg_ptr, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebTexture.__wrap(ret[0]);
    }
}
if (Symbol.dispose) WebHdrLoader.prototype[Symbol.dispose] = WebHdrLoader.prototype.free;

/**
 * A helper's geometry: a line list, optional per-point colours, and the
 * triangles of its filled part.
 */
export class WebHelperGeometry {
    static __wrap(ptr) {
        const obj = Object.create(WebHelperGeometry.prototype);
        obj.__wbg_ptr = ptr;
        WebHelperGeometryFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebHelperGeometryFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webhelpergeometry_free(ptr, 0);
    }
    /**
     * Linear `rgb` per line point, or empty when the material colour is used.
     * @returns {Float32Array}
     */
    get colors() {
        const ret = wasm.webhelpergeometry_colors(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * Line list, `xyz` per point, two points per segment.
     * @returns {Float32Array}
     */
    get lines() {
        const ret = wasm.webhelpergeometry_lines(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * Triangle list (`xyz` per corner) of the filled part, or empty.
     * @returns {Float32Array}
     */
    get mesh() {
        const ret = wasm.webhelpergeometry_mesh(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
}
if (Symbol.dispose) WebHelperGeometry.prototype[Symbol.dispose] = WebHelperGeometry.prototype.free;

/**
 * One planar 3R arm with geometric IK, actuator plant, capsule solids,
 * joint reports, and world contacts (floor + obstacle).
 *
 * `kind`: `"direct"` | `"qdd"` | `"high"` | `"hydraulic"` | `"tendon"`.
 * Lengths are millimetres.
 */
export class WebIkServoPlant {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebIkServoPlantFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webikservoplant_free(ptr, 0);
    }
    /**
     * Flat link solids: per body
     * `[ox,oy,oz, dx,dy,dz, radius, mass, volume, mat_id, rgb_r,rgb_g,rgb_b, metal, rough]`.
     * `mat_id`: 0 aluminum, 1 steel, 2 plastic, 3 rubber.
     * @returns {Float64Array}
     */
    bodiesFlat() {
        const ret = wasm.webikservoplant_bodiesFlat(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {number}
     */
    get bodyCount() {
        const ret = wasm.webikservoplant_bodyCount(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Body names, newline-separated.
     * @returns {string}
     */
    bodyNames() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webikservoplant_bodyNames(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {number}
     */
    get contactCount() {
        const ret = wasm.webikservoplant_contactCount(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * `"a|b"` pairs, newline-separated, matching [`Self::contacts_flat`] order.
     * @returns {string}
     */
    contactPairs() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webikservoplant_contactPairs(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Flat contacts: `[px,py,pz, nx,ny,nz, depth, …]` plus parallel name pairs
     * via [`Self::contact_pairs`].
     * @returns {Float64Array}
     */
    contactsFlat() {
        const ret = wasm.webikservoplant_contactsFlat(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * Mechanical design label (e.g. "harmonic + planetary 288:1").
     * @returns {string}
     */
    designLabel() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webikservoplant_designLabel(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {number}
     */
    designPartCount() {
        const ret = wasm.webikservoplant_designPartCount(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Assembled mechanism parts in world mm.
     * Stride 16: `[joint, role, ox,oy,oz, ax,ay,az, radius, length, r,g,b, metal, rough, shape]`.
     * `role`: motor=0 … encoder=14, housing=15.
     * `shape`: capsule=0, segment=1, disk=2.
     * @returns {Float64Array}
     */
    designPartsFlat() {
        const ret = wasm.webikservoplant_designPartsFlat(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {string}
     */
    driveKind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webikservoplant_driveKind(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Fluid kinematic viscosity at current temp, cSt (hydraulic only).
     * @returns {number}
     */
    fluidNuCst() {
        const ret = wasm.webikservoplant_fluidNuCst(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {Float64Array}
     */
    hingesAct() {
        const ret = wasm.webikservoplant_hingesAct(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {number}
     */
    get jointCount() {
        const ret = wasm.webikservoplant_jointCount(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Joint names, newline-separated.
     * @returns {string}
     */
    jointNames() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webikservoplant_jointNames(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Flat joints: per hinge
     * `[ox,oy,oz, ax,ay,az, angle, cmd, omega, lo, hi, torque, engaged]`.
     * @returns {Float64Array}
     */
    jointsFlat() {
        const ret = wasm.webikservoplant_jointsFlat(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {string}
     */
    get label() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webikservoplant_label(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Working fluid / cable / grease name.
     * @returns {string}
     */
    materialName() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webikservoplant_materialName(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {number}
     */
    meanJointErr() {
        const ret = wasm.webikservoplant_meanJointErr(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {string} kind
     */
    constructor(kind) {
        const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webikservoplant_new(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        WebIkServoPlantFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {Float64Array}
     */
    qAct() {
        const ret = wasm.webikservoplant_qAct(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {Float64Array}
     */
    qCmd() {
        const ret = wasm.webikservoplant_qCmd(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * Gear reduction N, or `1` for hydraulic / tendon.
     * @returns {number}
     */
    ratio() {
        const ret = wasm.webikservoplant_ratio(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    reflectedInertia() {
        const ret = wasm.webikservoplant_reflectedInertia(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {Float64Array | number[]} q_deg
     */
    seed(q_deg) {
        const ptr0 = passArrayF64ToWasm0(q_deg, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webikservoplant_seed(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Swap hydraulic fluid: `iso32|iso46|iso68|water-glycol|silicone`.
     * @param {string} name
     */
    setFluid(name) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webikservoplant_setFluid(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Operating temperature in °C (oil, grease, cable).
     * @param {number} temp_c
     */
    setTemp(temp_c) {
        wasm.webikservoplant_setTemp(this.__wbg_ptr, temp_c);
    }
    /**
     * Swap tendon material: `steel|uhmwpe|nylon|aramid`.
     * @param {string} name
     */
    setTendon(name) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webikservoplant_setTendon(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * @returns {Float64Array}
     */
    skeletonAct() {
        const ret = wasm.webikservoplant_skeletonAct(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {Float64Array}
     */
    skeletonCmd() {
        const ret = wasm.webikservoplant_skeletonCmd(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * IK + plant step. Returns tip position error in millimetres.
     * @param {number} tx
     * @param {number} ty
     * @param {number} tz
     * @param {number} ax
     * @param {number} ay
     * @param {number} az
     * @param {number} dt
     * @returns {number}
     */
    step(tx, ty, tz, ax, ay, az, dt) {
        const ret = wasm.webikservoplant_step(this.__wbg_ptr, tx, ty, tz, ax, ay, az, dt);
        return ret;
    }
    /**
     * @returns {number}
     */
    tempC() {
        const ret = wasm.webikservoplant_tempC(this.__wbg_ptr);
        return ret;
    }
    /**
     * Live agonist/antagonist tensions for joint 0, N: `[T+, T−, pretension]`.
     * @returns {Float64Array}
     */
    tensions0() {
        const ret = wasm.webikservoplant_tensions0(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {Float64Array}
     */
    tipAct() {
        const ret = wasm.webikservoplant_tipAct(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {Float64Array}
     */
    tipCmd() {
        const ret = wasm.webikservoplant_tipCmd(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * Obstacle AABB `[xmin,ymin,zmin, xmax,ymax,zmax]` and floor z as 7th value.
     * @returns {Float64Array}
     */
    worldBounds() {
        const ret = wasm.webikservoplant_worldBounds(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
}
if (Symbol.dispose) WebIkServoPlant.prototype[Symbol.dispose] = WebIkServoPlant.prototype.free;

/**
 * A standalone three.js interpolant (`new LinearInterpolant(times, values,
 * size)` …): kind 0 discrete, 1 linear, 2 cubic, 3 quaternion linear,
 * 4 glTF cubic spline, 5 its quaternion variant.
 */
export class WebInterpolant {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebInterpolantFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webinterpolant_free(ptr, 0);
    }
    clearSettings() {
        wasm.webinterpolant_clearSettings(this.__wbg_ptr);
    }
    /**
     * `evaluate(t)` into a `Float32Array`-like result (`f32` storage, as
     * three.js's default result buffer).
     * @param {number} t
     * @returns {Float32Array}
     */
    evaluate32(t) {
        const ret = wasm.webinterpolant_evaluate32(this.__wbg_ptr, t);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * `evaluate(t)` into a `Float64Array` result.
     * @param {number} t
     * @returns {Float64Array}
     */
    evaluate64(t) {
        const ret = wasm.webinterpolant_evaluate64(this.__wbg_ptr, t);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} kind
     * @param {Float32Array | number[]} times
     * @param {Float32Array | number[]} values
     * @param {number} sample_size
     */
    constructor(kind, times, values, sample_size) {
        const val3 = +kind;
        const val4 = +sample_size;
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passArrayF32ToWasm0(times, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF32ToWasm0(values, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 4, 4); }
            throw e;
        }
        const ret = wasm.webinterpolant_new(val3, ptr0, len0, ptr1, len1, val4);
        this.__wbg_ptr = ret;
        WebInterpolantFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The seek alone, for a JS subclass with its own `interpolate_`:
     * `[0, index, -, -, cachedIndex]` to copy sample `index`, or
     * `[1 | 2, i1, t0, t1, cachedIndex]` to interpolate (2: the interval
     * changed, call `intervalChanged_` first).
     * @param {number} t
     * @returns {Float64Array}
     */
    seek(t) {
        const ret = wasm.webinterpolant_seek(this.__wbg_ptr, t);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * Replace the samples (`parameterPositions` / `sampleValues` changed).
     * @param {Float32Array | number[]} times
     * @param {Float32Array | number[]} values
     */
    setData(times, values) {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passArrayF32ToWasm0(times, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF32ToWasm0(values, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 4, 4); }
            throw e;
        }
        wasm.webinterpolant_setData(this.__wbg_ptr, ptr0, len0, ptr1, len1);
    }
    /**
     * `interpolant.settings = { endingStart, endingEnd }`.
     * @param {number} ending_start
     * @param {number} ending_end
     */
    setSettings(ending_start, ending_end) {
        wasm.webinterpolant_setSettings(this.__wbg_ptr, ending_start, ending_end);
    }
}
if (Symbol.dispose) WebInterpolant.prototype[Symbol.dispose] = WebInterpolant.prototype.free;

/**
 * KTX2 textures, which is how a browser gets a GPU-compressed one.
 *
 * The container is read here; a Basis Universal payload still needs
 * transcoding and is reported as such rather than returned as noise.
 */
export class WebKtx2Loader {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebKtx2LoaderFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webktx2loader_free(ptr, 0);
    }
    constructor() {
        const ret = wasm.webktx2loader_new();
        this.__wbg_ptr = ret;
        WebKtx2LoaderFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The whole file as one texture, mip chain included — what three.js's
     * `KTX2Loader` returns for a non-Basis file: zlib supercompression undone,
     * BGRA swizzled, block-compressed (BC1/BC7) levels kept as blocks. Basis
     * Universal and zstd payloads, cube maps and arrays are refused by name.
     * @param {Uint8Array | number[]} bytes
     * @returns {WebTexture}
     */
    parseTexture(bytes) {
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webktx2loader_parseTexture(this.__wbg_ptr, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebTexture.__wrap(ret[0]);
    }
    /**
     * The base mip level as raw bytes, with the format and size reported
     * separately — a compressed payload is not pixels and must not be handed
     * back as if it were.
     * @param {Uint8Array | number[]} bytes
     * @returns {WebKtx2Texture}
     */
    parse(bytes) {
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webktx2loader_parse(this.__wbg_ptr, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebKtx2Texture.__wrap(ret[0]);
    }
}
if (Symbol.dispose) WebKtx2Loader.prototype[Symbol.dispose] = WebKtx2Loader.prototype.free;

export class WebKtx2Texture {
    static __wrap(ptr) {
        const obj = Object.create(WebKtx2Texture.prototype);
        obj.__wbg_ptr = ptr;
        WebKtx2TextureFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebKtx2TextureFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webktx2texture_free(ptr, 0);
    }
    /**
     * Whether the bytes are blocks rather than pixels, which decides whether a
     * caller may index them.
     * @returns {boolean}
     */
    get block_compressed() {
        const ret = wasm.__wbg_get_webktx2texture_block_compressed(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {number}
     */
    get height() {
        const ret = wasm.__wbg_get_webktx2texture_height(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    get width() {
        const ret = wasm.__wbg_get_webktx2texture_width(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {string}
     */
    get format() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webktx2texture_format(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * One mip level's bytes, largest first.
     * @param {number} index
     * @returns {Uint8Array | undefined}
     */
    level(index) {
        const ret = wasm.webktx2texture_level(this.__wbg_ptr, index);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @returns {number}
     */
    get level_count() {
        const ret = wasm.webktx2texture_level_count(this.__wbg_ptr);
        return ret >>> 0;
    }
}
if (Symbol.dispose) WebKtx2Texture.prototype[Symbol.dispose] = WebKtx2Texture.prototype.free;

export class WebLight {
    static __wrap(ptr) {
        const obj = Object.create(WebLight.prototype);
        obj.__wbg_ptr = ptr;
        WebLightFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebLightFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_weblight_free(ptr, 0);
    }
    /**
     * @param {WebColor} color
     * @param {number} intensity
     * @returns {WebLight}
     */
    static ambient(color, intensity) {
        _assertClass(color, WebColor);
        const ret = wasm.weblight_ambient(color.__wbg_ptr, intensity);
        return WebLight.__wrap(ret);
    }
    /**
     * three.js `spotLight.map = null`.
     */
    clearMap() {
        wasm.weblight_clearMap(this.__wbg_ptr);
    }
    /**
     * Diagnostic: dump kind + key state as a string. Lets parity tests assert
     * that JS-side mutations actually landed on the wasm side.
     * @returns {string}
     */
    debugString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.weblight_debugString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {WebColor} color
     * @param {number} intensity
     * @returns {WebLight}
     */
    static directional(color, intensity) {
        _assertClass(color, WebColor);
        const ret = wasm.weblight_directional(color.__wbg_ptr, intensity);
        return WebLight.__wrap(ret);
    }
    /**
     * @param {WebColor} sky
     * @param {WebColor} ground
     * @param {number} intensity
     * @returns {WebLight}
     */
    static hemisphere(sky, ground, intensity) {
        _assertClass(sky, WebColor);
        _assertClass(ground, WebColor);
        const ret = wasm.weblight_hemisphere(sky.__wbg_ptr, ground.__wbg_ptr, intensity);
        return WebLight.__wrap(ret);
    }
    /**
     * @param {WebColor} color
     * @param {number} intensity
     * @param {number} distance
     * @param {number} decay
     * @returns {WebLight}
     */
    static point(color, intensity, distance, decay) {
        _assertClass(color, WebColor);
        const ret = wasm.weblight_point(color.__wbg_ptr, intensity, distance, decay);
        return WebLight.__wrap(ret);
    }
    /**
     * @param {WebColor} color
     * @param {number} intensity
     * @param {number} width
     * @param {number} height
     * @returns {WebLight}
     */
    static rectArea(color, intensity, width, height) {
        _assertClass(color, WebColor);
        const ret = wasm.weblight_rectArea(color.__wbg_ptr, intensity, width, height);
        return WebLight.__wrap(ret);
    }
    /**
     * Toggle whether this light casts shadows. Only Directional / Spot /
     * Point variants honor it; every one that does gets a shadow map of its
     * own.
     * @param {boolean} cast
     */
    setCastShadow(cast) {
        wasm.weblight_setCastShadow(this.__wbg_ptr, cast);
    }
    /**
     * three.js `light.color` (the sky colour of a hemisphere light), linear.
     * @param {WebColor} color
     */
    setColor(color) {
        _assertClass(color, WebColor);
        wasm.weblight_setColor(this.__wbg_ptr, color.__wbg_ptr);
    }
    /**
     * three.js `SpotLight.angle` and `penumbra`.
     * @param {number} angle
     * @param {number} penumbra
     */
    setCone(angle, penumbra) {
        wasm.weblight_setCone(this.__wbg_ptr, angle, penumbra);
    }
    /**
     * Set the direction the light shines toward (only meaningful for
     * Directional / Spot lights). Vector does not need to be normalized.
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    setDirection(x, y, z) {
        wasm.weblight_setDirection(this.__wbg_ptr, x, y, z);
    }
    /**
     * three.js `HemisphereLight.groundColor`.
     * @param {WebColor} color
     */
    setGroundColor(color) {
        _assertClass(color, WebColor);
        wasm.weblight_setGroundColor(this.__wbg_ptr, color.__wbg_ptr);
    }
    /**
     * @param {number} intensity
     */
    setIntensity(intensity) {
        wasm.weblight_setIntensity(this.__wbg_ptr, intensity);
    }
    /**
     * `setMap` for a texture made from raw data (three.js `DataTexture`).
     * @param {WebDataTexture} tex
     */
    setMapData(tex) {
        _assertClass(tex, WebDataTexture);
        wasm.weblight_setMapData(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * three.js `SpotLight.map`: a cookie (gobo) projected through a spot
     * light's cone, multiplying its colour (`SpotLight::map`). Nothing for
     * any other kind of light.
     * @param {WebTexture} tex
     */
    setMap(tex) {
        _assertClass(tex, WebTexture);
        wasm.weblight_setMap(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * three.js `distance` and `decay` (point and spot lights).
     * @param {number} distance
     * @param {number} decay
     */
    setRange(distance, decay) {
        wasm.weblight_setRange(this.__wbg_ptr, distance, decay);
    }
    /**
     * three.js `RectAreaLight.width` and `height`.
     * @param {number} width
     * @param {number} height
     */
    setRectSize(width, height) {
        wasm.weblight_setRectSize(this.__wbg_ptr, width, height);
    }
    /**
     * Orthographic shadow frustum (three.js `light.shadow.camera.*`).
     * @param {number} left
     * @param {number} right
     * @param {number} top
     * @param {number} bottom
     * @param {number} near
     * @param {number} far
     */
    setShadowCamera(left, right, top, bottom, near, far) {
        wasm.weblight_setShadowCamera(this.__wbg_ptr, left, right, top, bottom, near, far);
    }
    /**
     * Cascaded shadow maps for a directional light
     * (`ShadowSettings::cascades`): `count` (1 to 4) maps over the camera's
     * view out to `distance` (0: its far plane), split between even and
     * logarithmic by `split` (0 to 1).
     * @param {number} count
     * @param {number} distance
     * @param {number} split
     */
    setShadowCascades(count, distance, split) {
        wasm.weblight_setShadowCascades(this.__wbg_ptr, count, distance, split);
    }
    /**
     * three.js `light.shadow.mapSize`: the shadow map's side in texels (the
     * larger of width and height; the maps are square), for directional and
     * spot lights. A point light's cube faces are fixed at 512.
     * @param {number} width
     * @param {number} height
     */
    setShadowMapSize(width, height) {
        wasm.weblight_setShadowMapSize(this.__wbg_ptr, width, height);
    }
    /**
     * three.js `light.shadow.bias`, `.normalBias` and `.radius`: the depth
     * offset, the offset along the surface normal, and how soft the edge is
     * (the radius, in shadow-map texels, it is filtered over; 1 by default).
     * `fit_view` is this renderer's own: > 0 fits a directional light's
     * single shadow map to the camera out to that distance
     * ([`ShadowSettings::fit_view`](crate::lights::ShadowSettings::fit_view));
     * omitted from JavaScript, it is 0.
     * @param {number} bias
     * @param {number} normal_bias
     * @param {number} radius
     * @param {number | null} [fit_view]
     */
    setShadowParams(bias, normal_bias, radius, fit_view) {
        wasm.weblight_setShadowParams(this.__wbg_ptr, bias, normal_bias, radius, isLikeNone(fit_view) ? Number.MAX_SAFE_INTEGER : Math.fround(fit_view));
    }
    /**
     * This light's size for soft shadows (`ShadowSettings::light_size`) and
     * its own filter, overriding the renderer's (three.js shadow-map type
     * numbers; anything else to follow the renderer).
     * @param {number} light_size
     * @param {number} filter
     */
    setShadowSoftness(light_size, filter) {
        wasm.weblight_setShadowSoftness(this.__wbg_ptr, light_size, filter);
    }
    /**
     * The light's shadow settings as this renderer holds them:
     * `[bias, normalBias, radius, mapSize]` — bias positive, the depth this
     * renderer subtracts (see `setShadowParams`). Empty for a light that
     * casts none.
     * @returns {Float32Array}
     */
    get shadowSettings() {
        const ret = wasm.weblight_shadowSettings(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {WebColor} color
     * @param {number} intensity
     * @param {number} distance
     * @param {number} angle
     * @param {number} penumbra
     * @param {number} decay
     * @returns {WebLight}
     */
    static spot(color, intensity, distance, angle, penumbra, decay) {
        _assertClass(color, WebColor);
        const ret = wasm.weblight_spot(color.__wbg_ptr, intensity, distance, angle, penumbra, decay);
        return WebLight.__wrap(ret);
    }
}
if (Symbol.dispose) WebLight.prototype[Symbol.dispose] = WebLight.prototype.free;

export class WebLine3 {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebLine3Finalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webline3_free(ptr, 0);
    }
    /**
     * @returns {WebVector3}
     */
    center() {
        const ret = wasm.webline3_center(this.__wbg_ptr);
        return WebVector3.__wrap(ret);
    }
    /**
     * @returns {number}
     */
    distance() {
        const ret = wasm.webline3_distance(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {WebVector3} start
     * @param {WebVector3} end
     */
    constructor(start, end) {
        _assertClass(start, WebVector3);
        _assertClass(end, WebVector3);
        const ret = wasm.webline3_new(start.__wbg_ptr, end.__wbg_ptr);
        this.__wbg_ptr = ret;
        WebLine3Finalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebLine3.prototype[Symbol.dispose] = WebLine3.prototype.free;

export class WebMarchingCubes {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebMarchingCubesFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webmarchingcubes_free(ptr, 0);
    }
    constructor() {
        const ret = wasm.webmarchingcubes_new();
        this.__wbg_ptr = ret;
        WebMarchingCubesFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebMarchingCubes.prototype[Symbol.dispose] = WebMarchingCubes.prototype.free;

export class WebMaterial {
    static __wrap(ptr) {
        const obj = Object.create(WebMaterial.prototype);
        obj.__wbg_ptr = ptr;
        WebMaterialFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebMaterialFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webmaterial_free(ptr, 0);
    }
    /**
     * Attach a roughness map (three.js `material.roughnessMap`). Sampled from
     * the green channel, and multiplied by `material.roughness`.
     * An analytic planetary atmosphere — see
     * [`AtmosphereMaterial`](crate::AtmosphereMaterial). Put it on a sphere a
     * little larger than the planet, sharing its centre.
     * @param {number} planet_radius
     * @param {number} atmosphere_radius
     * @returns {WebMaterial}
     */
    static atmosphere(planet_radius, atmosphere_radius) {
        const ret = wasm.webmaterial_atmosphere(planet_radius, atmosphere_radius);
        return WebMaterial.__wrap(ret);
    }
    /**
     * @param {WebColor} color
     * @returns {WebMaterial}
     */
    static basic(color) {
        _assertClass(color, WebColor);
        const ret = wasm.webmaterial_basic(color.__wbg_ptr);
        return WebMaterial.__wrap(ret);
    }
    /**
     * `material[name] = null`: empty the map slot three.js calls `name`
     * (`"map"`, `"alphaMap"`, `"aoMap"`, `"envMap"`, …). Whether this
     * material had one.
     * @param {string} name
     * @returns {boolean}
     */
    clearMap(name) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webmaterial_clearMap(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * @returns {string}
     */
    debugString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webmaterial_debugString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {WebMaterial}
     */
    static depth() {
        const ret = wasm.webmaterial_depth();
        return WebMaterial.__wrap(ret);
    }
    /**
     * MeshDistanceMaterial — used by point-light shadow depth passes.
     * `ref_x/y/z` is the reference position (typically the light's world pos).
     * @param {number} ref_x
     * @param {number} ref_y
     * @param {number} ref_z
     * @param {number} near
     * @param {number} far
     * @returns {WebMaterial}
     */
    static distance(ref_x, ref_y, ref_z, near, far) {
        const ret = wasm.webmaterial_distance(ref_x, ref_y, ref_z, near, far);
        return WebMaterial.__wrap(ret);
    }
    /**
     * @param {WebColor} color
     * @returns {WebMaterial}
     */
    static lambert(color) {
        _assertClass(color, WebColor);
        const ret = wasm.webmaterial_lambert(color.__wbg_ptr);
        return WebMaterial.__wrap(ret);
    }
    /**
     * @param {WebColor} color
     * @param {number} scale
     * @param {number} dash_size
     * @param {number} gap_size
     * @returns {WebMaterial}
     */
    static lineDashed(color, scale, dash_size, gap_size) {
        _assertClass(color, WebColor);
        const ret = wasm.webmaterial_lineDashed(color.__wbg_ptr, scale, dash_size, gap_size);
        return WebMaterial.__wrap(ret);
    }
    /**
     * @param {WebColor} color
     * @returns {WebMaterial}
     */
    static line(color) {
        _assertClass(color, WebColor);
        const ret = wasm.webmaterial_line(color.__wbg_ptr);
        return WebMaterial.__wrap(ret);
    }
    /**
     * @param {WebColor} color
     * @returns {WebMaterial}
     */
    static matcap(color) {
        _assertClass(color, WebColor);
        const ret = wasm.webmaterial_matcap(color.__wbg_ptr);
        return WebMaterial.__wrap(ret);
    }
    /**
     * Mirror material — drives the Reflector / Refractor / Water shader path.
     * Color tints the reflection; `setMap` binds the render-target texture;
     * `setTextureMatrix` pushes the per-frame projective UV transform.
     * @param {number} r
     * @param {number} g
     * @param {number} b
     * @returns {WebMaterial}
     */
    static mirror(r, g, b) {
        const ret = wasm.webmaterial_mirror(r, g, b);
        return WebMaterial.__wrap(ret);
    }
    /**
     * @returns {WebMaterial}
     */
    static normalMat() {
        const ret = wasm.webmaterial_normalMat();
        return WebMaterial.__wrap(ret);
    }
    /**
     * @param {WebColor} color
     * @returns {WebMaterial}
     */
    static phong(color) {
        _assertClass(color, WebColor);
        const ret = wasm.webmaterial_phong(color.__wbg_ptr);
        return WebMaterial.__wrap(ret);
    }
    /**
     * @param {WebColor} color
     * @param {number} roughness
     * @param {number} metalness
     * @param {number} clearcoat
     * @param {number} clearcoat_roughness
     * @returns {WebMaterial}
     */
    static physical(color, roughness, metalness, clearcoat, clearcoat_roughness) {
        _assertClass(color, WebColor);
        const ret = wasm.webmaterial_physical(color.__wbg_ptr, roughness, metalness, clearcoat, clearcoat_roughness);
        return WebMaterial.__wrap(ret);
    }
    /**
     * @param {WebColor} color
     * @param {number} size
     * @returns {WebMaterial}
     */
    static points(color, size) {
        _assertClass(color, WebColor);
        const ret = wasm.webmaterial_points(color.__wbg_ptr, size);
        return WebMaterial.__wrap(ret);
    }
    /**
     * A measured-reflectance preset from `threers::materials::presets`.
     *
     * `param` is only read by the presets that take one: `anodized_titanium`
     * (film thickness, nm) and `brushed_aluminum` (streak rotation, radians).
     * An unknown name falls back to a neutral dielectric rather than throwing,
     * so a typo shows up as a visibly plain sphere instead of a dead page.
     * @param {string} name
     * @param {number} param
     * @returns {WebMaterial}
     */
    static preset(name, param) {
        const val2 = +param;
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webmaterial_preset(ptr0, len0, val2);
        return WebMaterial.__wrap(ret);
    }
    /**
     * Airglow strength and colour on an `AtmosphereMaterial`.
     * @param {number} strength
     * @param {WebColor} color
     */
    setAirglow(strength, color) {
        _assertClass(color, WebColor);
        wasm.webmaterial_setAirglow(this.__wbg_ptr, strength, color.__wbg_ptr);
    }
    /**
     * `setAlphaMap` for the raw `Uint8Array` / `DataTexture` path.
     * @param {WebDataTexture} tex
     */
    setAlphaMapData(tex) {
        _assertClass(tex, WebDataTexture);
        wasm.webmaterial_setAlphaMapData(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * three.js `material.alphaMap`: its green channel scales the opacity.
     * Basic, Lambert, Phong, Toon, Standard, Physical, Matcap and Sprite.
     * @param {WebTexture} tex
     */
    setAlphaMap(tex) {
        _assertClass(tex, WebTexture);
        wasm.webmaterial_setAlphaMap(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * @param {number} value
     */
    setAlphaTest(value) {
        wasm.webmaterial_setAlphaTest(this.__wbg_ptr, value);
    }
    /**
     * three.js `anisotropy` / `anisotropyRotation` (radians).
     * @param {number} strength
     * @param {number} rotation
     */
    setAnisotropy(strength, rotation) {
        wasm.webmaterial_setAnisotropy(this.__wbg_ptr, strength, rotation);
    }
    /**
     * `setAoMap` for the raw `Uint8Array` / `DataTexture` path.
     * @param {WebDataTexture} tex
     */
    setAoMapData(tex) {
        _assertClass(tex, WebDataTexture);
        wasm.webmaterial_setAoMapData(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * three.js `material.aoMapIntensity` (default 1).
     * @param {number} intensity
     */
    setAoMapIntensity(intensity) {
        wasm.webmaterial_setAoMapIntensity(this.__wbg_ptr, intensity);
    }
    /**
     * three.js `material.aoMap`: ambient occlusion from the red channel,
     * occluding the indirect light. Standard, Physical, Lambert, Phong, Toon.
     * @param {WebTexture} tex
     */
    setAoMap(tex) {
        _assertClass(tex, WebTexture);
        wasm.webmaterial_setAoMap(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * `[shell height, shadow strength, cloud longitude offset in turns,
     * twilight width]`.
     * @param {number} height
     * @param {number} shadow
     * @param {number} rotation
     * @param {number} twilight
     */
    setAtmosphereShading(height, shadow, rotation, twilight) {
        wasm.webmaterial_setAtmosphereShading(this.__wbg_ptr, height, shadow, rotation, twilight);
    }
    /**
     * Tune the atmosphere: scattering tint, the colour it takes at the
     * terminator, overall strength, and how fast density falls with altitude.
     * @param {WebColor} sunset
     * @param {number} intensity
     * @param {number} falloff
     * @param {number} opacity
     */
    setAtmosphere(sunset, intensity, falloff, opacity) {
        _assertClass(sunset, WebColor);
        wasm.webmaterial_setAtmosphere(this.__wbg_ptr, sunset.__wbg_ptr, intensity, falloff, opacity);
    }
    /**
     * three.js `attenuationColor`.
     * @param {WebColor} color
     */
    setAttenuationColor(color) {
        _assertClass(color, WebColor);
        wasm.webmaterial_setAttenuationColor(this.__wbg_ptr, color.__wbg_ptr);
    }
    /**
     * three.js `attenuationColor` / `attenuationDistance`. A non-finite or
     * non-positive distance disables Beer-Lambert absorption.
     * @param {WebColor} color
     * @param {number} distance
     */
    setAttenuation(color, distance) {
        _assertClass(color, WebColor);
        wasm.webmaterial_setAttenuation(this.__wbg_ptr, color.__wbg_ptr, distance);
    }
    /**
     * three.js `blending` on any material: `THREE.NormalBlending` (1) or
     * `THREE.AdditiveBlending` (2); anything else keeps the current mode.
     * @param {number} mode
     */
    setBlending(mode) {
        wasm.webmaterial_setBlending(this.__wbg_ptr, mode);
    }
    /**
     * `setBumpMap` for the raw `Uint8Array` / `DataTexture` path.
     * @param {WebDataTexture} tex
     */
    setBumpMapData(tex) {
        _assertClass(tex, WebDataTexture);
        wasm.webmaterial_setBumpMapData(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * three.js `material.bumpMap`: a height field perturbing the normal.
     * Lambert, Phong, Toon, Standard and Physical.
     * @param {WebTexture} tex
     */
    setBumpMap(tex) {
        _assertClass(tex, WebTexture);
        wasm.webmaterial_setBumpMap(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * three.js `material.bumpScale` (default 1).
     * @param {number} v
     */
    setBumpScale(v) {
        wasm.webmaterial_setBumpScale(this.__wbg_ptr, v);
    }
    /**
     * three.js `clearcoatNormalScale`.
     * @param {number} x
     * @param {number} y
     */
    setClearcoatNormalScale(x, y) {
        wasm.webmaterial_setClearcoatNormalScale(this.__wbg_ptr, x, y);
    }
    /**
     * A cloud deck that casts shadows onto this surface.
     * @param {WebDataTexture} tex
     */
    setCloudShadowMapData(tex) {
        _assertClass(tex, WebDataTexture);
        wasm.webmaterial_setCloudShadowMapData(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * @param {WebColor} color
     */
    setColor(color) {
        _assertClass(color, WebColor);
        wasm.webmaterial_setColor(this.__wbg_ptr, color.__wbg_ptr);
    }
    /**
     * three.js `material.combine`: 0 `MultiplyOperation`, 1 `MixOperation`,
     * 2 `AddOperation`.
     * @param {number} combine
     */
    setCombine(combine) {
        wasm.webmaterial_setCombine(this.__wbg_ptr, combine);
    }
    /**
     * @param {number} scale
     * @param {number} dash_size
     * @param {number} gap_size
     */
    setDashed(scale, dash_size, gap_size) {
        wasm.webmaterial_setDashed(this.__wbg_ptr, scale, dash_size, gap_size);
    }
    /**
     * `setDisplacementMap` for the raw `Uint8Array` / `DataTexture` path.
     * @param {WebDataTexture} tex
     */
    setDisplacementMapData(tex) {
        _assertClass(tex, WebDataTexture);
        wasm.webmaterial_setDisplacementMapData(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * Attach a height map (three.js `material.displacementMap`). Unlike a
     * normal map this moves vertices, so the mesh needs enough of them.
     * @param {WebTexture} tex
     */
    setDisplacementMap(tex) {
        _assertClass(tex, WebTexture);
        wasm.webmaterial_setDisplacementMap(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * three.js `material.displacementScale` / `displacementBias`.
     * @param {number} scale
     * @param {number} bias
     */
    setDisplacement(scale, bias) {
        wasm.webmaterial_setDisplacement(this.__wbg_ptr, scale, bias);
    }
    /**
     * A sphere that can eclipse the sun for this surface: world-space centre
     * and radius, plus the sun's angular radius in radians. A radius of 0
     * clears it.
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} radius
     * @param {number} sun_angular_radius
     */
    setEclipse(x, y, z, radius, sun_angular_radius) {
        wasm.webmaterial_setEclipse(this.__wbg_ptr, x, y, z, radius, sun_angular_radius);
    }
    /**
     * Multiplier on the emissive contribution (`material.emissiveIntensity`).
     * @param {number} intensity
     */
    setEmissiveIntensity(intensity) {
        wasm.webmaterial_setEmissiveIntensity(this.__wbg_ptr, intensity);
    }
    /**
     * `setEmissiveMap` for the raw `Uint8Array` / `DataTexture` path.
     * @param {WebDataTexture} tex
     */
    setEmissiveMapData(tex) {
        _assertClass(tex, WebDataTexture);
        wasm.webmaterial_setEmissiveMapData(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * Attach an emissive map (three.js `material.emissiveMap`), multiplied by
     * `emissive` and `emissiveIntensity` — city lights on a night side, say.
     * @param {WebTexture} tex
     */
    setEmissiveMap(tex) {
        _assertClass(tex, WebTexture);
        wasm.webmaterial_setEmissiveMap(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * Confine the emissive map to the night side (0 = always on, 1 = terminator-gated).
     * City-lights maps need 1; lamps need 0.
     * @param {number} amount
     */
    setEmissiveNightSide(amount) {
        wasm.webmaterial_setEmissiveNightSide(this.__wbg_ptr, amount);
    }
    /**
     * Set the emissive color. Standard / Physical / Lambert / Phong / Toon
     * honor this; other variants are no-ops.
     * @param {WebColor} color
     */
    setEmissive(color) {
        _assertClass(color, WebColor);
        wasm.webmaterial_setEmissive(this.__wbg_ptr, color.__wbg_ptr);
    }
    /**
     * three.js `material.envMapIntensity` on Standard and Physical
     * (default 1).
     * @param {number} v
     */
    setEnvMapIntensity(v) {
        wasm.webmaterial_setEnvMapIntensity(this.__wbg_ptr, v);
    }
    /**
     * three.js `material.envMapRotation`, an Euler in `order` (`"XYZ"`, …).
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {string} order
     */
    setEnvMapRotation(x, y, z, order) {
        const val2 = +x;
        const val3 = +y;
        const val4 = +z;
        const ptr0 = passStringToWasm0(order, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webmaterial_setEnvMapRotation(this.__wbg_ptr, val2, val3, val4, ptr0, len0);
    }
    /**
     * three.js `material.envMap`. On Basic, Lambert and Phong a cube map
     * reflected (or refracted, per the cube's `mapping`) and combined with
     * the shaded colour; on Standard and Physical the material's own
     * image-based light, in place of `scene.environment`. Whether this
     * material takes one.
     * @param {WebCubeTexture} cube
     * @returns {boolean}
     */
    setEnvMap(cube) {
        _assertClass(cube, WebCubeTexture);
        const ret = wasm.webmaterial_setEnvMap(this.__wbg_ptr, cube.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * three.js `iridescence` / `iridescenceIOR`, and the film thickness in
     * nanometres — the top of `iridescenceThicknessRange`.
     * @param {number} strength
     * @param {number} ior
     * @param {number} thickness_nm
     */
    setIridescence(strength, ior, thickness_nm) {
        wasm.webmaterial_setIridescence(this.__wbg_ptr, strength, ior, thickness_nm);
    }
    /**
     * `setLightMap` for the raw `Uint8Array` / `DataTexture` path.
     * @param {WebDataTexture} tex
     */
    setLightMapData(tex) {
        _assertClass(tex, WebDataTexture);
        wasm.webmaterial_setLightMapData(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * three.js `material.lightMapIntensity` (default 1).
     * @param {number} v
     */
    setLightMapIntensity(v) {
        wasm.webmaterial_setLightMapIntensity(this.__wbg_ptr, v);
    }
    /**
     * three.js `material.lightMap`: baked irradiance added to the indirect
     * light. Basic, Lambert, Phong, Toon, Standard and Physical.
     * @param {WebTexture} tex
     */
    setLightMap(tex) {
        _assertClass(tex, WebTexture);
        wasm.webmaterial_setLightMap(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * `setMapData` for textures created from raw `Uint8Array` data (three.js
     * `DataTexture` path). Same effect as `setMap` but typed for that handle.
     * @param {WebDataTexture} tex
     */
    setMapData(tex) {
        _assertClass(tex, WebDataTexture);
        wasm.webmaterial_setMapData(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * Attach an albedo / color texture to this material. Mirrors three.js's
     * `material.map = texture`. Only Basic / Standard / Physical / Sprite
     * honor the slot; calling on other variants is a no-op.
     * @param {WebTexture} tex
     */
    setMap(tex) {
        _assertClass(tex, WebTexture);
        wasm.webmaterial_setMap(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * @param {WebDataTexture} tex
     */
    setMatcapData(tex) {
        _assertClass(tex, WebDataTexture);
        wasm.webmaterial_setMatcapData(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * @param {WebTexture} tex
     */
    setMatcap(tex) {
        _assertClass(tex, WebTexture);
        wasm.webmaterial_setMatcap(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * `setMetalnessMap` for the raw `Uint8Array` / `DataTexture` path.
     * @param {WebDataTexture} tex
     */
    setMetalnessMapData(tex) {
        _assertClass(tex, WebDataTexture);
        wasm.webmaterial_setMetalnessMapData(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * three.js `material.metalnessMap`: its blue channel scales `metalness`.
     * Standard and Physical.
     * @param {WebTexture} tex
     */
    setMetalnessMap(tex) {
        _assertClass(tex, WebTexture);
        wasm.webmaterial_setMetalnessMap(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * three.js `material.metalness`.
     * @param {number} metalness
     */
    setMetalness(metalness) {
        wasm.webmaterial_setMetalness(this.__wbg_ptr, metalness);
    }
    /**
     * `setNamedMap` for the raw `Uint8Array` / `DataTexture` path.
     * @param {string} name
     * @param {WebDataTexture} tex
     * @returns {boolean}
     */
    setNamedMapData(name, tex) {
        _assertClass(tex, WebDataTexture);
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webmaterial_setNamedMapData(this.__wbg_ptr, ptr0, len0, tex.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * `material[name] = texture` for any map slot three.js names — the
     * Physical material's `specularIntensityMap`, `clearcoatNormalMap`,
     * `sheenColorMap` and the rest included (see
     * [`Material::map_slot_mut`](crate::Material::map_slot_mut)). Whether
     * this material has that slot.
     * @param {string} name
     * @param {WebTexture} tex
     * @returns {boolean}
     */
    setNamedMap(name, tex) {
        _assertClass(tex, WebTexture);
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webmaterial_setNamedMap(this.__wbg_ptr, ptr0, len0, tex.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * `setNormalMap` for the raw `Uint8Array` / `DataTexture` path.
     * @param {WebDataTexture} tex
     */
    setNormalMapData(tex) {
        _assertClass(tex, WebDataTexture);
        wasm.webmaterial_setNormalMapData(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * Attach a tangent-space normal map (three.js `material.normalMap`).
     * @param {WebTexture} tex
     */
    setNormalMap(tex) {
        _assertClass(tex, WebTexture);
        wasm.webmaterial_setNormalMap(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * three.js `material.normalScale`.
     * @param {number} x
     * @param {number} y
     */
    setNormalScale(x, y) {
        wasm.webmaterial_setNormalScale(this.__wbg_ptr, x, y);
    }
    /**
     * Set per-material opacity (0..1). Sets the matching field on whichever
     * concrete material this wraps.
     * three.js `material.opacity`, on every material that has one.
     * @param {number} opacity
     */
    setOpacity(opacity) {
        wasm.webmaterial_setOpacity(this.__wbg_ptr, opacity);
    }
    /**
     * Every scalar of three.js's `MeshPhysicalMaterial` at once, as the
     * JavaScript layer holds them: `clearcoat`, `clearcoatRoughness`, `ior`,
     * `specularIntensity`, `sheen`, `sheenRoughness`, `iridescence`,
     * `iridescenceIOR`, `iridescenceThicknessRange` (min, max),
     * `anisotropy`, `anisotropyRotation`, `transmission`, `thickness`,
     * `attenuationDistance` and `dispersion`.
     * @param {number} clearcoat
     * @param {number} clearcoat_roughness
     * @param {number} ior
     * @param {number} specular_intensity
     * @param {number} sheen
     * @param {number} sheen_roughness
     * @param {number} iridescence
     * @param {number} iridescence_ior
     * @param {number} iridescence_thickness_min
     * @param {number} iridescence_thickness_max
     * @param {number} anisotropy
     * @param {number} anisotropy_rotation
     * @param {number} transmission
     * @param {number} thickness
     * @param {number} attenuation_distance
     * @param {number} dispersion
     */
    setPhysical(clearcoat, clearcoat_roughness, ior, specular_intensity, sheen, sheen_roughness, iridescence, iridescence_ior, iridescence_thickness_min, iridescence_thickness_max, anisotropy, anisotropy_rotation, transmission, thickness, attenuation_distance, dispersion) {
        wasm.webmaterial_setPhysical(this.__wbg_ptr, clearcoat, clearcoat_roughness, ior, specular_intensity, sheen, sheen_roughness, iridescence, iridescence_ior, iridescence_thickness_min, iridescence_thickness_max, anisotropy, anisotropy_rotation, transmission, thickness, attenuation_distance, dispersion);
    }
    /**
     * three.js `PointsMaterial.size`, in pixels.
     * @param {number} size
     */
    setPointSize(size) {
        wasm.webmaterial_setPointSize(this.__wbg_ptr, size);
    }
    /**
     * three.js `polygonOffset` / `polygonOffsetFactor` /
     * `polygonOffsetUnits`, on every mesh material that has them.
     * @param {boolean} enabled
     * @param {number} factor
     * @param {number} units
     */
    setPolygonOffset(enabled, factor, units) {
        wasm.webmaterial_setPolygonOffset(this.__wbg_ptr, enabled, factor, units);
    }
    /**
     * three.js `material.reflectivity` (default 1).
     * @param {number} v
     */
    setReflectivity(v) {
        wasm.webmaterial_setReflectivity(this.__wbg_ptr, v);
    }
    /**
     * three.js `material.refractionRatio` (default 0.98).
     * @param {number} v
     */
    setRefractionRatio(v) {
        wasm.webmaterial_setRefractionRatio(this.__wbg_ptr, v);
    }
    /**
     * three.js `depthTest`, `depthWrite`, `depthFunc` (`THREE.NeverDepth`
     * … `THREE.NotEqualDepth`; anything else keeps the current one) and
     * `colorWrite`, on any material.
     * @param {boolean} depth_test
     * @param {boolean} depth_write
     * @param {number} depth_func
     * @param {boolean} color_write
     */
    setRenderState(depth_test, depth_write, depth_func, color_write) {
        wasm.webmaterial_setRenderState(this.__wbg_ptr, depth_test, depth_write, depth_func, color_write);
    }
    /**
     * `setRoughnessMap` for the raw `Uint8Array` / `DataTexture` path.
     * @param {WebDataTexture} tex
     */
    setRoughnessMapData(tex) {
        _assertClass(tex, WebDataTexture);
        wasm.webmaterial_setRoughnessMapData(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * @param {WebTexture} tex
     */
    setRoughnessMap(tex) {
        _assertClass(tex, WebTexture);
        wasm.webmaterial_setRoughnessMap(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * three.js `material.roughness`.
     * @param {number} roughness
     */
    setRoughness(roughness) {
        wasm.webmaterial_setRoughness(this.__wbg_ptr, roughness);
    }
    /**
     * three.js `sheenColor`.
     * @param {WebColor} color
     */
    setSheenColor(color) {
        _assertClass(color, WebColor);
        wasm.webmaterial_setSheenColor(this.__wbg_ptr, color.__wbg_ptr);
    }
    /**
     * three.js `sheen` / `sheenColor` / `sheenRoughness`.
     * @param {number} strength
     * @param {WebColor} color
     * @param {number} roughness
     */
    setSheen(strength, color, roughness) {
        _assertClass(color, WebColor);
        wasm.webmaterial_setSheen(this.__wbg_ptr, strength, color.__wbg_ptr, roughness);
    }
    /**
     * Set the material's render side. `0` = FrontSide (default),
     * `1` = BackSide, `2` = DoubleSide. Both 1 and 2 route to the no-cull
     * triangle pipeline at draw time.
     * @param {number} side
     */
    setSide(side) {
        wasm.webmaterial_setSide(this.__wbg_ptr, side);
    }
    /**
     * three.js `sizeAttenuation` on `SpriteMaterial` and `PointsMaterial`.
     * @param {boolean} on
     */
    setSizeAttenuation(on) {
        wasm.webmaterial_setSizeAttenuation(this.__wbg_ptr, on);
    }
    /**
     * three.js `specularColor`.
     * @param {WebColor} color
     */
    setSpecularColor(color) {
        _assertClass(color, WebColor);
        wasm.webmaterial_setSpecularColor(this.__wbg_ptr, color.__wbg_ptr);
    }
    /**
     * `setSpecularMap` for the raw `Uint8Array` / `DataTexture` path.
     * @param {WebDataTexture} tex
     */
    setSpecularMapData(tex) {
        _assertClass(tex, WebDataTexture);
        wasm.webmaterial_setSpecularMapData(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * three.js `material.specularMap`: its red channel scales the specular
     * term. Basic, Lambert and Phong.
     * @param {WebTexture} tex
     */
    setSpecularMap(tex) {
        _assertClass(tex, WebTexture);
        wasm.webmaterial_setSpecularMap(this.__wbg_ptr, tex.__wbg_ptr);
    }
    /**
     * three.js `SpriteMaterial.rotation` (radians).
     * @param {number} rotation
     */
    setSpriteRotation(rotation) {
        wasm.webmaterial_setSpriteRotation(this.__wbg_ptr, rotation);
    }
    /**
     * Push a per-frame texture matrix (column-major 4×4) used by the mirror
     * fragment shader to projectively sample the RT. Computed JS-side as
     * `(0.5*bias+0.5) * virtualCam.projection * virtualCam.matrixWorldInverse`.
     * @param {Float32Array | number[]} elements
     */
    setTextureMatrix(elements) {
        const ptr0 = passArrayF32ToWasm0(elements, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webmaterial_setTextureMatrix(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * three.js `toneMapped`: whether the renderer's tone mapping applies to
     * this material (normal and depth materials never take it).
     * @param {boolean} on
     */
    setToneMapped(on) {
        wasm.webmaterial_setToneMapped(this.__wbg_ptr, on);
    }
    /**
     * three.js `transmission` / `ior` / `thickness` / `dispersion`.
     * @param {number} transmission
     * @param {number} ior
     * @param {number} thickness
     * @param {number} dispersion
     */
    setTransmission(transmission, ior, thickness, dispersion) {
        wasm.webmaterial_setTransmission(this.__wbg_ptr, transmission, ior, thickness, dispersion);
    }
    /**
     * Transparency compositing mode: 0 = Blend, 1 = Glass, 2 = OIT,
     * 3 = Refract (screen-space refraction).
     * @param {number} mode
     */
    setTransparencyMode(mode) {
        wasm.webmaterial_setTransparencyMode(this.__wbg_ptr, mode);
    }
    /**
     * Mark a material as needing alpha blending. three.js uses an explicit
     * `transparent` flag separate from `opacity` so semi-transparent textures
     * can render correctly even at opacity 1.0.
     * @param {boolean} transparent
     */
    setTransparent(transparent) {
        wasm.webmaterial_setTransparent(this.__wbg_ptr, transparent);
    }
    /**
     * The colour scattered light takes on near the terminator.
     * @param {WebColor} color
     */
    setTwilightColor(color) {
        _assertClass(color, WebColor);
        wasm.webmaterial_setTwilightColor(this.__wbg_ptr, color.__wbg_ptr);
    }
    /**
     * Toggle wireframe rendering (renderer picks the line-polygon pipeline).
     * @param {boolean} wireframe
     */
    setWireframe(wireframe) {
        wasm.webmaterial_setWireframe(this.__wbg_ptr, wireframe);
    }
    /**
     * ShadowMaterial — black transparent surface that only shows shadow darkness.
     * @param {number} opacity
     * @returns {WebMaterial}
     */
    static shadow(opacity) {
        const ret = wasm.webmaterial_shadow(opacity);
        return WebMaterial.__wrap(ret);
    }
    /**
     * SkyMaterial — Preetham atmospheric scattering shader. Defaults match
     * three.js's `examples/jsm/objects/Sky.js`: turbidity 10, rayleigh 3,
     * mieCoefficient 0.005, mieDirectionalG 0.7.
     * @param {number} sun_x
     * @param {number} sun_y
     * @param {number} sun_z
     * @param {number} turbidity
     * @param {number} rayleigh
     * @param {number} mie_coefficient
     * @param {number} mie_directional_g
     * @returns {WebMaterial}
     */
    static sky(sun_x, sun_y, sun_z, turbidity, rayleigh, mie_coefficient, mie_directional_g) {
        const ret = wasm.webmaterial_sky(sun_x, sun_y, sun_z, turbidity, rayleigh, mie_coefficient, mie_directional_g);
        return WebMaterial.__wrap(ret);
    }
    /**
     * @param {WebColor} color
     * @returns {WebMaterial}
     */
    static sprite(color) {
        _assertClass(color, WebColor);
        const ret = wasm.webmaterial_sprite(color.__wbg_ptr);
        return WebMaterial.__wrap(ret);
    }
    /**
     * @param {WebColor} color
     * @param {number} roughness
     * @param {number} metalness
     * @returns {WebMaterial}
     */
    static standard(color, roughness, metalness) {
        _assertClass(color, WebColor);
        const ret = wasm.webmaterial_standard(color.__wbg_ptr, roughness, metalness);
        return WebMaterial.__wrap(ret);
    }
    /**
     * @param {WebColor} color
     * @returns {WebMaterial}
     */
    static toon(color) {
        _assertClass(color, WebColor);
        const ret = wasm.webmaterial_toon(color.__wbg_ptr);
        return WebMaterial.__wrap(ret);
    }
    /**
     * The transparency compositing mode, as `setTransparencyMode` numbers
     * it (0 for anything but a `PhysicalMaterial`).
     * @returns {number}
     */
    get transparencyMode() {
        const ret = wasm.webmaterial_transparencyMode(this.__wbg_ptr);
        return ret >>> 0;
    }
}
if (Symbol.dispose) WebMaterial.prototype[Symbol.dispose] = WebMaterial.prototype.free;

export class WebMathUtils {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebMathUtilsFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webmathutils_free(ptr, 0);
    }
    /**
     * @param {number} v
     * @param {number} min
     * @param {number} max
     * @returns {number}
     */
    static clamp(v, min, max) {
        const ret = wasm.webmathutils_clamp(v, min, max);
        return ret;
    }
    /**
     * @param {number} d
     * @returns {number}
     */
    static degToRad(d) {
        const ret = wasm.webmathutils_degToRad(d);
        return ret;
    }
    /**
     * @param {number} n
     * @param {number} m
     * @returns {number}
     */
    static euclideanModulo(n, m) {
        const ret = wasm.webmathutils_euclideanModulo(n, m);
        return ret;
    }
    /**
     * @param {number} n
     * @returns {boolean}
     */
    static isPowerOfTwo(n) {
        const ret = wasm.webmathutils_isPowerOfTwo(n);
        return ret !== 0;
    }
    /**
     * @param {number} a
     * @param {number} b
     * @param {number} t
     * @returns {number}
     */
    static lerp(a, b, t) {
        const ret = wasm.webmathutils_lerp(a, b, t);
        return ret;
    }
    /**
     * @param {number} x
     * @param {number} a1
     * @param {number} a2
     * @param {number} b1
     * @param {number} b2
     * @returns {number}
     */
    static mapLinear(x, a1, a2, b1, b2) {
        const ret = wasm.webmathutils_mapLinear(x, a1, a2, b1, b2);
        return ret;
    }
    /**
     * @param {number} r
     * @returns {number}
     */
    static radToDeg(r) {
        const ret = wasm.webmathutils_radToDeg(r);
        return ret;
    }
    /**
     * @param {number} x
     * @param {number} min
     * @param {number} max
     * @returns {number}
     */
    static smoothstep(x, min, max) {
        const ret = wasm.webmathutils_smoothstep(x, min, max);
        return ret;
    }
}
if (Symbol.dispose) WebMathUtils.prototype[Symbol.dispose] = WebMathUtils.prototype.free;

export class WebMatrix3 {
    static __wrap(ptr) {
        const obj = Object.create(WebMatrix3.prototype);
        obj.__wbg_ptr = ptr;
        WebMatrix3Finalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebMatrix3Finalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webmatrix3_free(ptr, 0);
    }
    /**
     * @returns {Float32Array}
     */
    elements() {
        const ret = wasm.webmatrix3_elements(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {WebMatrix3}
     */
    static identity() {
        const ret = wasm.webmatrix3_identity();
        return WebMatrix3.__wrap(ret);
    }
    constructor() {
        const ret = wasm.webmatrix3_new();
        this.__wbg_ptr = ret;
        WebMatrix3Finalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebMatrix3.prototype[Symbol.dispose] = WebMatrix3.prototype.free;

export class WebMatrix4 {
    static __wrap(ptr) {
        const obj = Object.create(WebMatrix4.prototype);
        obj.__wbg_ptr = ptr;
        WebMatrix4Finalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebMatrix4Finalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webmatrix4_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    determinant() {
        const ret = wasm.webmatrix4_determinant(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {Float32Array}
     */
    elements() {
        const ret = wasm.webmatrix4_elements(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {WebMatrix4}
     */
    static identity() {
        const ret = wasm.webmatrix4_identity();
        return WebMatrix4.__wrap(ret);
    }
    /**
     * @returns {WebMatrix4}
     */
    invert() {
        const ret = wasm.webmatrix4_invert(this.__wbg_ptr);
        return WebMatrix4.__wrap(ret);
    }
    /**
     * @param {WebVector3} eye
     * @param {WebVector3} target
     * @param {WebVector3} up
     * @returns {WebMatrix4}
     */
    static lookAt(eye, target, up) {
        _assertClass(eye, WebVector3);
        _assertClass(target, WebVector3);
        _assertClass(up, WebVector3);
        const ret = wasm.webmatrix4_lookAt(eye.__wbg_ptr, target.__wbg_ptr, up.__wbg_ptr);
        return WebMatrix4.__wrap(ret);
    }
    /**
     * @param {number} fov
     * @param {number} aspect
     * @param {number} near
     * @param {number} far
     * @returns {WebMatrix4}
     */
    static makePerspective(fov, aspect, near, far) {
        const ret = wasm.webmatrix4_makePerspective(fov, aspect, near, far);
        return WebMatrix4.__wrap(ret);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {WebMatrix4}
     */
    static makeScale(x, y, z) {
        const ret = wasm.webmatrix4_makeScale(x, y, z);
        return WebMatrix4.__wrap(ret);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {WebMatrix4}
     */
    static makeTranslation(x, y, z) {
        const ret = wasm.webmatrix4_makeTranslation(x, y, z);
        return WebMatrix4.__wrap(ret);
    }
    /**
     * @param {WebMatrix4} m
     * @returns {WebMatrix4}
     */
    multiply(m) {
        _assertClass(m, WebMatrix4);
        const ret = wasm.webmatrix4_multiply(this.__wbg_ptr, m.__wbg_ptr);
        return WebMatrix4.__wrap(ret);
    }
    constructor() {
        const ret = wasm.webmatrix4_new();
        this.__wbg_ptr = ret;
        WebMatrix4Finalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebMatrix4.prototype[Symbol.dispose] = WebMatrix4.prototype.free;

export class WebMesh {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebMeshFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webmesh_free(ptr, 0);
    }
    /**
     * @param {WebGeometry} geom
     * @param {WebMaterial} mat
     */
    constructor(geom, mat) {
        _assertClass(geom, WebGeometry);
        _assertClass(mat, WebMaterial);
        const ret = wasm.webmesh_new(geom.__wbg_ptr, mat.__wbg_ptr);
        this.__wbg_ptr = ret;
        WebMeshFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebMesh.prototype[Symbol.dispose] = WebMesh.prototype.free;

export class WebObjLoader {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebObjLoaderFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webobjloader_free(ptr, 0);
    }
    constructor() {
        const ret = wasm.webobjloader_new();
        this.__wbg_ptr = ret;
        WebObjLoaderFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {string} src
     * @returns {WebGeometry}
     */
    parse(src) {
        const ptr0 = passStringToWasm0(src, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webobjloader_parse(this.__wbg_ptr, ptr0, len0);
        return WebGeometry.__wrap(ret);
    }
}
if (Symbol.dispose) WebObjLoader.prototype[Symbol.dispose] = WebObjLoader.prototype.free;

/**
 * Generic Object3D handle (Group or any scene-graph node).
 */
export class WebObject3D {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebObject3DFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webobject3d_free(ptr, 0);
    }
    /**
     * Empty group — three.js `new Group()` / `new Object3D()`.
     */
    constructor() {
        const ret = wasm.webobject3d_new();
        this.__wbg_ptr = ret;
        WebObject3DFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebObject3D.prototype[Symbol.dispose] = WebObject3D.prototype.free;

export class WebObjectHandle {
    static __wrap(ptr) {
        const obj = Object.create(WebObjectHandle.prototype);
        obj.__wbg_ptr = ptr;
        WebObjectHandleFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebObjectHandleFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webobjecthandle_free(ptr, 0);
    }
    /**
     * A number naming this object, stable while it lives — what
     * `WebRaycaster.intersectObject(s)` take and report as `objectId`.
     * `WebScene.handleOf` turns it back into a handle.
     * @returns {number}
     */
    get id() {
        const ret = wasm.webobjecthandle_id(this.__wbg_ptr);
        return ret;
    }
}
if (Symbol.dispose) WebObjectHandle.prototype[Symbol.dispose] = WebObjectHandle.prototype.free;

export class WebOctree {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebOctreeFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_weboctree_free(ptr, 0);
    }
    /**
     * @param {WebVector3} p
     */
    insert(p) {
        _assertClass(p, WebVector3);
        wasm.weboctree_insert(this.__wbg_ptr, p.__wbg_ptr);
    }
    /**
     * @param {WebBox3} bb
     * @param {number} max_depth
     * @param {number} max_points
     */
    constructor(bb, max_depth, max_points) {
        _assertClass(bb, WebBox3);
        const ret = wasm.weboctree_new(bb.__wbg_ptr, max_depth, max_points);
        this.__wbg_ptr = ret;
        WebOctreeFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebOctree.prototype[Symbol.dispose] = WebOctree.prototype.free;

export class WebOrbitControls {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebOrbitControlsFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_weborbitcontrols_free(ptr, 0);
    }
    /**
     * @param {WebCamera} camera
     */
    constructor(camera) {
        _assertClass(camera, WebCamera);
        const ret = wasm.weborbitcontrols_new(camera.__wbg_ptr);
        this.__wbg_ptr = ret;
        WebOrbitControlsFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {WebCamera} camera
     */
    reseedFromCamera(camera) {
        _assertClass(camera, WebCamera);
        wasm.weborbitcontrols_reseedFromCamera(this.__wbg_ptr, camera.__wbg_ptr);
    }
    /**
     * @param {number} min_distance
     * @param {number} max_distance
     * @param {number} min_polar_angle
     * @param {number} max_polar_angle
     * @param {number} rotate_speed
     * @param {number} zoom_speed
     * @param {number} pan_speed
     * @param {number} damping
     */
    setLimits(min_distance, max_distance, min_polar_angle, max_polar_angle, rotate_speed, zoom_speed, pan_speed, damping) {
        wasm.weborbitcontrols_setLimits(this.__wbg_ptr, min_distance, max_distance, min_polar_angle, max_polar_angle, rotate_speed, zoom_speed, pan_speed, damping);
    }
    /**
     * Enable / tune inertia and auto-rotate (three.js parity).
     * @param {boolean} enable_damping
     * @param {number} damping
     * @param {boolean} auto_rotate
     * @param {number} auto_rotate_speed
     */
    setMotion(enable_damping, damping, auto_rotate, auto_rotate_speed) {
        wasm.weborbitcontrols_setMotion(this.__wbg_ptr, enable_damping, damping, auto_rotate, auto_rotate_speed);
    }
    /**
     * three.js `screenSpacePanning` (`MapControls` sets it false).
     * @param {boolean} on
     */
    setScreenSpacePanning(on) {
        wasm.weborbitcontrols_setScreenSpacePanning(this.__wbg_ptr, on);
    }
    /**
     * Orbit centre.
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    setTarget(x, y, z) {
        wasm.weborbitcontrols_setTarget(this.__wbg_ptr, x, y, z);
    }
    /**
     * @param {WebCamera} camera
     * @param {number} dx
     * @param {number} dy
     * @param {number} wheel
     * @param {boolean} rotating
     * @param {boolean} panning
     * @param {number} w
     * @param {number} h
     * @param {number} dt
     */
    updateDt(camera, dx, dy, wheel, rotating, panning, w, h, dt) {
        _assertClass(camera, WebCamera);
        wasm.weborbitcontrols_updateDt(this.__wbg_ptr, camera.__wbg_ptr, dx, dy, wheel, rotating, panning, w, h, dt);
    }
    /**
     * @param {WebCamera} camera
     * @param {number} dx
     * @param {number} dy
     * @param {number} wheel
     * @param {boolean} rotating
     * @param {boolean} panning
     * @param {number} w
     * @param {number} h
     */
    update(camera, dx, dy, wheel, rotating, panning, w, h) {
        _assertClass(camera, WebCamera);
        wasm.weborbitcontrols_update(this.__wbg_ptr, camera.__wbg_ptr, dx, dy, wheel, rotating, panning, w, h);
    }
}
if (Symbol.dispose) WebOrbitControls.prototype[Symbol.dispose] = WebOrbitControls.prototype.free;

/**
 * A particle system (`threers::particles::ParticleSystem`): one of the
 * presets, or `new WebParticleSystem()` and the setters. Setters about
 * emission act on the first emitter.
 */
export class WebParticleSystem {
    static __wrap(ptr) {
        const obj = Object.create(WebParticleSystem.prototype);
        obj.__wbg_ptr = ptr;
        WebParticleSystemFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebParticleSystemFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webparticlesystem_free(ptr, 0);
    }
    /**
     * A pull of `strength` m/s² toward (`x`, `y`, `z`), fading to nothing at
     * `radius` (negative pushes).
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} strength
     * @param {number} radius
     */
    addAttractor(x, y, z, strength, radius) {
        wasm.webparticlesystem_addAttractor(this.__wbg_ptr, x, y, z, strength, radius);
    }
    /**
     * @param {number} x0
     * @param {number} y0
     * @param {number} z0
     * @param {number} x1
     * @param {number} y1
     * @param {number} z1
     */
    addBoxCollider(x0, y0, z0, x1, y1, z1) {
        wasm.webparticlesystem_addBoxCollider(this.__wbg_ptr, x0, y0, z0, x1, y1, z1);
    }
    /**
     * `count` at once, `time` seconds after the system began.
     * @param {number} time
     * @param {number} count
     */
    addBurst(time, count) {
        wasm.webparticlesystem_addBurst(this.__wbg_ptr, time, count);
    }
    /**
     * The plane y = `height`, from above.
     * @param {number} height
     */
    addGround(height) {
        wasm.webparticlesystem_addGround(this.__wbg_ptr, height);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} radius
     */
    addSphereCollider(x, y, z, radius) {
        wasm.webparticlesystem_addSphereCollider(this.__wbg_ptr, x, y, z, radius);
    }
    /**
     * Air swirling at `speed` m/s round the line through (`x`, `y`, `z`)
     * along (`ax`, `ay`, `az`), fading to nothing at `radius`.
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} ax
     * @param {number} ay
     * @param {number} az
     * @param {number} speed
     * @param {number} radius
     */
    addVortex(x, y, z, ax, ay, az, speed, radius) {
        wasm.webparticlesystem_addVortex(this.__wbg_ptr, x, y, z, ax, ay, az, speed, radius);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} count
     * @returns {WebParticleSystem}
     */
    static dust(x, y, z, count) {
        const ret = wasm.webparticlesystem_dust(x, y, z, count);
        return WebParticleSystem.__wrap(ret);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} radius
     * @returns {WebParticleSystem}
     */
    static embers(x, y, z, radius) {
        const ret = wasm.webparticlesystem_embers(x, y, z, radius);
        return WebParticleSystem.__wrap(ret);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} radius
     * @returns {WebParticleSystem}
     */
    static fire(x, y, z, radius) {
        const ret = wasm.webparticlesystem_fire(x, y, z, radius);
        return WebParticleSystem.__wrap(ret);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} height
     * @returns {WebParticleSystem}
     */
    static fountain(x, y, z, height) {
        const ret = wasm.webparticlesystem_fountain(x, y, z, height);
        return WebParticleSystem.__wrap(ret);
    }
    /**
     * Heat haze over a fire: invisible, bending the view behind it.
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} radius
     * @returns {WebParticleSystem}
     */
    static heatHaze(x, y, z, radius) {
        const ret = wasm.webparticlesystem_heatHaze(x, y, z, radius);
        return WebParticleSystem.__wrap(ret);
    }
    /**
     * An empty system: soft white billboards, alpha-blended, no emitter yet.
     */
    constructor() {
        const ret = wasm.webparticlesystem_new();
        this.__wbg_ptr = ret;
        WebParticleSystemFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Rain over `sx` × `sz` metres round (`cx`, `cy`, `cz`), from `height`,
     * `rate` drops a second, in wind (`wx`, `wy`, `wz`) m/s.
     * @param {number} cx
     * @param {number} cy
     * @param {number} cz
     * @param {number} sx
     * @param {number} sz
     * @param {number} height
     * @param {number} rate
     * @param {number} wx
     * @param {number} wy
     * @param {number} wz
     * @returns {WebParticleSystem}
     */
    static rain(cx, cy, cz, sx, sz, height, rate, wx, wy, wz) {
        const ret = wasm.webparticlesystem_rain(cx, cy, cz, sx, sz, height, rate, wx, wy, wz);
        return WebParticleSystem.__wrap(ret);
    }
    /**
     * Sand poured from (`x`, `y`, `z`): `rate` grains a second carrying
     * `flow` m³ a second. Settle it on a sand bed to pile it.
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} rate
     * @param {number} flow
     * @returns {WebParticleSystem}
     */
    static sandStream(x, y, z, rate, flow) {
        const ret = wasm.webparticlesystem_sandStream(x, y, z, rate, flow);
        return WebParticleSystem.__wrap(ret);
    }
    /**
     * The wind slowing toward the ground at `ground` by the log law, with
     * roughness length `roughness` metres; the wind given is the wind at
     * `reference` metres up.
     * @param {number} ground
     * @param {number} roughness
     * @param {number} reference
     */
    setBoundaryLayer(ground, roughness, reference) {
        wasm.webparticlesystem_setBoundaryLayer(this.__wbg_ptr, ground, roughness, reference);
    }
    /**
     * Colour (linear) and opacity over life: `[t, r, g, b, a, t, r, …]`
     * with `t` from 0 (birth) to 1 (death).
     * @param {Float32Array | number[]} keys
     */
    setColorOverLife(keys) {
        const ptr0 = passArrayF32ToWasm0(keys, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webparticlesystem_setColorOverLife(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * One colour (linear) and opacity all its life.
     * @param {number} r
     * @param {number} g
     * @param {number} b
     * @param {number} a
     */
    setColor(r, g, b, a) {
        wasm.webparticlesystem_setColor(this.__wbg_ptr, r, g, b, a);
    }
    /**
     * Buoyancy (the gravity given) fading over `time` seconds toward
     * (`gx`, `gy`, `gz`): a plume that climbs, slows and spreads.
     * @param {number} time
     * @param {number} gx
     * @param {number} gy
     * @param {number} gz
     */
    setCooling(time, gx, gy, gz) {
        wasm.webparticlesystem_setCooling(this.__wbg_ptr, time, gx, gy, gz);
    }
    /**
     * Directions within `angle` radians of (`x`, `y`, `z`).
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} angle
     */
    setDirectionCone(x, y, z, angle) {
        wasm.webparticlesystem_setDirectionCone(this.__wbg_ptr, x, y, z, angle);
    }
    /**
     * Directions away from the shape (the default).
     */
    setDirectionOutward() {
        wasm.webparticlesystem_setDirectionOutward(this.__wbg_ptr);
    }
    /**
     * Emit from a box of these half-extents.
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} hx
     * @param {number} hy
     * @param {number} hz
     */
    setEmitterBox(x, y, z, hx, hy, hz) {
        wasm.webparticlesystem_setEmitterBox(this.__wbg_ptr, x, y, z, hx, hy, hz);
    }
    /**
     * Emit from a disc of `radius` facing (`nx`, `ny`, `nz`).
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} radius
     * @param {number} nx
     * @param {number} ny
     * @param {number} nz
     */
    setEmitterDisc(x, y, z, radius, nx, ny, nz) {
        wasm.webparticlesystem_setEmitterDisc(this.__wbg_ptr, x, y, z, radius, nx, ny, nz);
    }
    /**
     * Emit from a point.
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    setEmitterPoint(x, y, z) {
        wasm.webparticlesystem_setEmitterPoint(this.__wbg_ptr, x, y, z);
    }
    /**
     * Emit from a ball of `radius` (on its surface only, if `surface`).
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} radius
     * @param {boolean} surface
     */
    setEmitterSphere(x, y, z, radius, surface) {
        wasm.webparticlesystem_setEmitterSphere(this.__wbg_ptr, x, y, z, radius, surface);
    }
    /**
     * Flutter, m/s²: falling flakes and leaves zig-zag (0: none).
     * @param {number} flutter
     */
    setFlutter(flutter) {
        wasm.webparticlesystem_setFlutter(this.__wbg_ptr, flutter);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    setGravity(x, y, z) {
        wasm.webparticlesystem_setGravity(this.__wbg_ptr, x, y, z);
    }
    /**
     * Seconds; `Infinity` lives until it lands.
     * @param {number} min
     * @param {number} max
     */
    setLifetime(min, max) {
        wasm.webparticlesystem_setLifetime(this.__wbg_ptr, min, max);
    }
    /**
     * How they are drawn: `kind` `"billboard"`, `"streak"` or `"sphere"`;
     * `blend` `"alpha"`, `"additive"` or `"opaque"`; `softness` of a disc's
     * edge; `shutter` seconds of motion a streak shows; `intensity` scales
     * the colour; `lit` shades by the scene's lights; `detail` (0–1) makes a
     * flat particle a billow; `stretch` (seconds) draws a billboard out along
     * its motion.
     * @param {string} kind
     * @param {string} blend
     * @param {number} softness
     * @param {number} shutter
     * @param {number} intensity
     * @param {boolean} lit
     * @param {number | null} [detail]
     * @param {number | null} [stretch]
     */
    setLook(kind, blend, softness, shutter, intensity, lit, detail, stretch) {
        const val3 = +softness;
        const val4 = +shutter;
        const val5 = +intensity;
        const val6 = +lit;
        const val7 = +(isLikeNone(detail) ? Number.MAX_SAFE_INTEGER : Math.fround(detail));
        const val8 = +(isLikeNone(stretch) ? Number.MAX_SAFE_INTEGER : Math.fround(stretch));
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(blend, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        wasm.webparticlesystem_setLook(this.__wbg_ptr, ptr0, len0, ptr1, len1, val3, val4, val5, val6, val7, val8);
    }
    /**
     * @param {number} n
     */
    setMaxParticles(n) {
        wasm.webparticlesystem_setMaxParticles(this.__wbg_ptr, n);
    }
    /**
     * Particles a second.
     * @param {number} rate
     */
    setRate(rate) {
        wasm.webparticlesystem_setRate(this.__wbg_ptr, rate);
    }
    /**
     * What particles do at a surface: `"bounce"` (with `restitution` and
     * `friction`), `"stick"`, `"die"` or `"deposit"`.
     * @param {string} kind
     * @param {number} restitution
     * @param {number} friction
     */
    setResponse(kind, restitution, friction) {
        const val2 = +restitution;
        const val3 = +friction;
        const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webparticlesystem_setResponse(this.__wbg_ptr, ptr0, len0, val2, val3);
    }
    /**
     * @param {number} seed
     */
    setSeed(seed) {
        wasm.webparticlesystem_setSeed(this.__wbg_ptr, seed);
    }
    /**
     * Cinematic shading of a lit flat particle: `scattering` is the
     * Henyey–Greenstein asymmetry (−1 to 1; smoke 0.3–0.6 glows when
     * back-lit), `selfShadow` (0–1) how much a billow shades itself,
     * `glint` the strength of each particle's catching the light, `flake`
     * draws six-armed snowflakes, and `castsShadow` casts shadows.
     * @param {number} scattering
     * @param {number} self_shadow
     * @param {number} glint
     * @param {boolean} flake
     * @param {boolean} casts_shadow
     */
    setShading(scattering, self_shadow, glint, flake, casts_shadow) {
        wasm.webparticlesystem_setShading(this.__wbg_ptr, scattering, self_shadow, glint, flake, casts_shadow);
    }
    /**
     * Size over life as a multiple of each particle's own: `[t, s, t, s, …]`.
     * @param {Float32Array | number[]} keys
     */
    setSizeOverLife(keys) {
        const ptr0 = passArrayF32ToWasm0(keys, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webparticlesystem_setSizeOverLife(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * Drawn size, metres.
     * @param {number} min
     * @param {number} max
     */
    setSize(min, max) {
        wasm.webparticlesystem_setSize(this.__wbg_ptr, min, max);
    }
    /**
     * @param {number} min
     * @param {number} max
     */
    setSpeed(min, max) {
        wasm.webparticlesystem_setSpeed(this.__wbg_ptr, min, max);
    }
    /**
     * @param {number} min
     * @param {number} max
     */
    setSpin(min, max) {
        wasm.webparticlesystem_setSpin(this.__wbg_ptr, min, max);
    }
    /**
     * Particles thrown off where one hits: `minCount`–`maxCount` of them at
     * `minSpeed`–`maxSpeed` m/s within `angle` radians of the surface's
     * normal, living `minLife`–`maxLife` seconds, `sizeScale` times the
     * size of the one that hit.
     * @param {number} min_count
     * @param {number} max_count
     * @param {number} min_speed
     * @param {number} max_speed
     * @param {number} angle
     * @param {number} min_life
     * @param {number} max_life
     * @param {number} size_scale
     */
    setSpray(min_count, max_count, min_speed, max_speed, angle, min_life, max_life, size_scale) {
        wasm.webparticlesystem_setSpray(this.__wbg_ptr, min_count, max_count, min_speed, max_speed, angle, min_life, max_life, size_scale);
    }
    /**
     * Glow as a black body at a temperature over life: `[t, kelvin, …]`
     * (fire, embers). Empty to stop.
     * @param {Float32Array | number[]} keys
     */
    setTemperatureOverLife(keys) {
        const ptr0 = passArrayF32ToWasm0(keys, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webparticlesystem_setTemperatureOverLife(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * Terminal speed in still air, m/s; 0 for no drag.
     * @param {number} min
     * @param {number} max
     */
    setTerminalSpeed(min, max) {
        wasm.webparticlesystem_setTerminalSpeed(this.__wbg_ptr, min, max);
    }
    /**
     * Eddies of `strength` m/s and `scale` metres; `churn` how fast they
     * change (0: carried on the wind unchanged).
     * @param {number} strength
     * @param {number} scale
     * @param {number} churn
     */
    setTurbulence(strength, scale, churn) {
        wasm.webparticlesystem_setTurbulence(this.__wbg_ptr, strength, scale, churn);
    }
    /**
     * Added to every new particle's velocity.
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    setVelocity(x, y, z) {
        wasm.webparticlesystem_setVelocity(this.__wbg_ptr, x, y, z);
    }
    /**
     * Material each particle carries, m³, for a snow cover or sand bed.
     * @param {number} volume
     */
    setVolume(volume) {
        wasm.webparticlesystem_setVolume(this.__wbg_ptr, volume);
    }
    /**
     * The air's mean velocity, m/s.
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    setWind(x, y, z) {
        wasm.webparticlesystem_setWind(this.__wbg_ptr, x, y, z);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} radius
     * @returns {WebParticleSystem}
     */
    static smoke(x, y, z, radius) {
        const ret = wasm.webparticlesystem_smoke(x, y, z, radius);
        return WebParticleSystem.__wrap(ret);
    }
    /**
     * Snow over `sx` × `sz` metres round (`cx`, `cy`, `cz`), from `height`,
     * `rate` flakes a second building `depthPerSecond` metres of snow a
     * second, in wind (`wx`, `wy`, `wz`) m/s. Settle it on a snow cover
     * (`WebScene.settleParticles`) to keep what falls.
     * @param {number} cx
     * @param {number} cy
     * @param {number} cz
     * @param {number} sx
     * @param {number} sz
     * @param {number} height
     * @param {number} rate
     * @param {number} depth_per_second
     * @param {number} wx
     * @param {number} wy
     * @param {number} wz
     * @returns {WebParticleSystem}
     */
    static snowfall(cx, cy, cz, sx, sz, height, rate, depth_per_second, wx, wy, wz) {
        const ret = wasm.webparticlesystem_snowfall(cx, cy, cz, sx, sz, height, rate, depth_per_second, wx, wy, wz);
        return WebParticleSystem.__wrap(ret);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {WebParticleSystem}
     */
    static sparks(x, y, z) {
        const ret = wasm.webparticlesystem_sparks(x, y, z);
        return WebParticleSystem.__wrap(ret);
    }
}
if (Symbol.dispose) WebParticleSystem.prototype[Symbol.dispose] = WebParticleSystem.prototype.free;

/**
 * One post-processing pass — any of three.js's, made by the static
 * constructors below.
 */
export class WebPass {
    static __wrap(ptr) {
        const obj = Object.create(WebPass.prototype);
        obj.__wbg_ptr = ptr;
        WebPassFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebPassFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webpass_free(ptr, 0);
    }
    /**
     * @param {boolean} adaptive
     * @param {number} resolution
     * @returns {WebPass}
     */
    static adaptiveToneMappingPass(adaptive, resolution) {
        const ret = wasm.webpass_adaptiveToneMappingPass(adaptive, resolution);
        return WebPass.__wrap(ret);
    }
    /**
     * @param {number} damp
     * @returns {WebPass}
     */
    static afterimagePass(damp) {
        const ret = wasm.webpass_afterimagePass(damp);
        return WebPass.__wrap(ret);
    }
    /**
     * `AutoExposurePass()` — threers's own histogram auto exposure.
     * @returns {WebPass}
     */
    static autoExposurePass() {
        const ret = wasm.webpass_autoExposurePass();
        return WebPass.__wrap(ret);
    }
    /**
     * UnrealBloomPass's mip sizes, `[w, h]` per mip.
     * @returns {Uint32Array}
     */
    bloomMipSizes() {
        const ret = wasm.webpass_bloomMipSizes(this.__wbg_ptr);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {number} strength
     * @param {number} kernel_size
     * @param {number} sigma
     * @returns {WebPass}
     */
    static bloomPass(strength, kernel_size, sigma) {
        const ret = wasm.webpass_bloomPass(strength, kernel_size, sigma);
        return WebPass.__wrap(ret);
    }
    /**
     * @param {number} focus
     * @param {number} aperture
     * @param {number} maxblur
     * @returns {WebPass}
     */
    static bokehPass(focus, aperture, maxblur) {
        const ret = wasm.webpass_bokehPass(focus, aperture, maxblur);
        return WebPass.__wrap(ret);
    }
    /**
     * `CelShadingPass(scene, camera)` — threers's own cel shading.
     * @returns {WebPass}
     */
    static celShadingPass() {
        const ret = wasm.webpass_celShadingPass();
        return WebPass.__wrap(ret);
    }
    /**
     * @returns {WebPass}
     */
    static clearMaskPass() {
        const ret = wasm.webpass_clearMaskPass();
        return WebPass.__wrap(ret);
    }
    /**
     * @returns {boolean}
     */
    clearOverrideMaterial() {
        const ret = wasm.webpass_clearOverrideMaterial(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {number} r
     * @param {number} g
     * @param {number} b
     * @param {boolean} has_color
     * @param {number} alpha
     * @returns {WebPass}
     */
    static clearPass(r, g, b, has_color, alpha) {
        const ret = wasm.webpass_clearPass(r, g, b, has_color, alpha);
        return WebPass.__wrap(ret);
    }
    /**
     * Unset a texture-valued property.
     * @param {string} name
     * @returns {boolean}
     */
    clearTexture(name) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webpass_clearTexture(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * @returns {boolean}
     */
    get clear() {
        const ret = wasm.webpass_clear(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * `ContactShadowsPass(scene, camera)` — threers's own screen-space contact shadows.
     * @returns {WebPass}
     */
    static contactShadowsPass() {
        const ret = wasm.webpass_contactShadowsPass();
        return WebPass.__wrap(ret);
    }
    /**
     * @param {number} opacity
     * @returns {WebPass}
     */
    static cubeTexturePass(opacity) {
        const ret = wasm.webpass_cubeTexturePass(opacity);
        return WebPass.__wrap(ret);
    }
    /**
     * DatamoshPass's `keyframe`: the true picture next frame.
     */
    datamoshKeyframe() {
        wasm.webpass_datamoshKeyframe(this.__wbg_ptr);
    }
    /**
     * `DatamoshPass(scene, camera)` — threers's own datamosh.
     * @returns {WebPass}
     */
    static datamoshPass() {
        const ret = wasm.webpass_datamoshPass();
        return WebPass.__wrap(ret);
    }
    /**
     * `DepthOfFieldPass(scene, camera)` — threers's own circle-of-confusion
     * depth of field, or tilt-shift.
     * @returns {WebPass}
     */
    static depthOfFieldPass() {
        const ret = wasm.webpass_depthOfFieldPass();
        return WebPass.__wrap(ret);
    }
    /**
     * @param {number} cx
     * @param {number} cy
     * @param {number} angle
     * @param {number} scale
     * @returns {WebPass}
     */
    static dotScreenPass(cx, cy, angle, scale) {
        const ret = wasm.webpass_dotScreenPass(cx, cy, angle, scale);
        return WebPass.__wrap(ret);
    }
    /**
     * @returns {boolean}
     */
    get enabled() {
        const ret = wasm.webpass_enabled(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {number} intensity
     * @param {boolean} grayscale
     * @returns {WebPass}
     */
    static filmPass(intensity, grayscale) {
        const ret = wasm.webpass_filmPass(intensity, grayscale);
        return WebPass.__wrap(ret);
    }
    /**
     * `FrameInterpolationPass(scene, camera)` — threers's own in-between frames.
     * @returns {WebPass}
     */
    static frameInterpolationPass() {
        const ret = wasm.webpass_frameInterpolationPass();
        return WebPass.__wrap(ret);
    }
    /**
     * A property or uniform: a number, a boolean, an array of numbers (a
     * vector, colour or list, or object ids), or `undefined`.
     * @param {string} name
     * @returns {any}
     */
    get(name) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webpass_get(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * GlitchPass's displacement heightmap.
     * @returns {Float32Array}
     */
    glitchHeightMap() {
        const ret = wasm.webpass_glitchHeightMap(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * `GlitchPass(dt_size)` — draws its heightmap from the shared random
     * stream (`random`), as three.js's does from `Math.random`.
     * @param {number} dt_size
     * @returns {WebPass}
     */
    static glitchPass(dt_size) {
        const ret = wasm.webpass_glitchPass(dt_size);
        return WebPass.__wrap(ret);
    }
    /**
     * GlitchPass's per-frame uniform update, without drawing — what its
     * `render` does first.
     */
    glitchStep() {
        wasm.webpass_glitchStep(this.__wbg_ptr);
    }
    /**
     * `GodRaysPass(scene, camera)` — threers's own light shafts; the light
     * and the rest are set as properties.
     * @returns {WebPass}
     */
    static godRaysPass() {
        const ret = wasm.webpass_godRaysPass();
        return WebPass.__wrap(ret);
    }
    /**
     * `GrainPass(amount, size, colored)` — threers's own zero-mean grain.
     * @param {number} amount
     * @param {number} size
     * @param {boolean} colored
     * @returns {WebPass}
     */
    static grainPass(amount, size, colored) {
        const ret = wasm.webpass_grainPass(amount, size, colored);
        return WebPass.__wrap(ret);
    }
    /**
     * `GTAOPass(scene, camera, width, height)` — its denoise noise comes
     * from the shared random stream.
     * @param {number} width
     * @param {number} height
     * @returns {WebPass}
     */
    static gtaoPass(width, height) {
        const ret = wasm.webpass_gtaoPass(width, height);
        return WebPass.__wrap(ret);
    }
    /**
     * GTAOPass's `setSceneClipBox`: `min`, `max` as `[x, y, z]`, or
     * neither to clear it.
     * @param {Float32Array | number[] | null} [min]
     * @param {Float32Array | number[] | null} [max]
     */
    gtaoSetSceneClipBox(min, max) {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = isLikeNone(min) ? 0 : passArrayF32ToWasm0(min, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = isLikeNone(max) ? 0 : passArrayF32ToWasm0(max, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 4, 4); }
            throw e;
        }
        wasm.webpass_gtaoSetSceneClipBox(this.__wbg_ptr, ptr0, len0, ptr1, len1);
    }
    /**
     * `HalationPass()` — threers's own red glow around highlights.
     * @returns {WebPass}
     */
    static halationPass() {
        const ret = wasm.webpass_halationPass();
        return WebPass.__wrap(ret);
    }
    /**
     * @param {number} width
     * @param {number} height
     * @returns {WebPass}
     */
    static halftonePass(width, height) {
        const ret = wasm.webpass_halftonePass(width, height);
        return WebPass.__wrap(ret);
    }
    /**
     * `HeightFogPass(scene, camera)` — threers's own exponential height fog.
     * @returns {WebPass}
     */
    static heightFogPass() {
        const ret = wasm.webpass_heightFogPass();
        return WebPass.__wrap(ret);
    }
    /**
     * `InkEdgesPass(scene, camera)` — threers's own line art from depth and
     * normals.
     * @returns {WebPass}
     */
    static inkEdgesPass() {
        const ret = wasm.webpass_inkEdgesPass();
        return WebPass.__wrap(ret);
    }
    /**
     * `InvertPass(amount)` — threers's own: a colour negative, CSS
     * `invert(amount)`.
     * @param {number} amount
     * @returns {WebPass}
     */
    static invertPass(amount) {
        const ret = wasm.webpass_invertPass(amount);
        return WebPass.__wrap(ret);
    }
    /**
     * @param {string} name
     * @returns {boolean}
     */
    static isKnownShader(name) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webpass_isKnownShader(ptr0, len0);
        return ret !== 0;
    }
    /**
     * `LensFlarePass()` — threers's own ghosts, halo and streak from what
     * is bright.
     * @returns {WebPass}
     */
    static lensFlarePass() {
        const ret = wasm.webpass_lensFlarePass();
        return WebPass.__wrap(ret);
    }
    /**
     * `LocalToneMapPass()` — threers's own local tone mapping.
     * @returns {WebPass}
     */
    static localToneMapPass() {
        const ret = wasm.webpass_localToneMapPass();
        return WebPass.__wrap(ret);
    }
    /**
     * @param {number} intensity
     * @returns {WebPass}
     */
    static lutPass(intensity) {
        const ret = wasm.webpass_lutPass(intensity);
        return WebPass.__wrap(ret);
    }
    /**
     * @returns {WebPass}
     */
    static maskPass() {
        const ret = wasm.webpass_maskPass();
        return WebPass.__wrap(ret);
    }
    /**
     * `MotionBlurPass(scene, camera)` — threers's own camera motion blur.
     * @returns {WebPass}
     */
    static motionBlurPass() {
        const ret = wasm.webpass_motionBlurPass();
        return WebPass.__wrap(ret);
    }
    /**
     * MotionBlurPass's `reset`: the next frame is sharp.
     */
    motionBlurReset() {
        wasm.webpass_motionBlurReset(this.__wbg_ptr);
    }
    /**
     * The three.js class name.
     * @returns {string}
     */
    get name() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webpass_name(this.__wbg_ptr);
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
    get needsSwap() {
        const ret = wasm.webpass_needsSwap(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * `OilPaintPass()` — threers's own anisotropic Kuwahara.
     * @returns {WebPass}
     */
    static oilPaintPass() {
        const ret = wasm.webpass_oilPaintPass();
        return WebPass.__wrap(ret);
    }
    /**
     * @param {number} width
     * @param {number} height
     * @returns {WebPass}
     */
    static outlinePass(width, height) {
        const ret = wasm.webpass_outlinePass(width, height);
        return WebPass.__wrap(ret);
    }
    /**
     * @returns {WebPass}
     */
    static outputPass() {
        const ret = wasm.webpass_outputPass();
        return WebPass.__wrap(ret);
    }
    /**
     * `[{ name, kind, uniform }]` for every property and uniform.
     * @returns {Array<any>}
     */
    paramSchema() {
        const ret = wasm.webpass_paramSchema(this.__wbg_ptr);
        return ret;
    }
    /**
     * `PencilSketchPass()` — threers's own pencil sketch.
     * @returns {WebPass}
     */
    static pencilSketchPass() {
        const ret = wasm.webpass_pencilSketchPass();
        return WebPass.__wrap(ret);
    }
    /**
     * `PixelSortPass()` — threers's own pixel sorting.
     * @returns {WebPass}
     */
    static pixelSortPass() {
        const ret = wasm.webpass_pixelSortPass();
        return WebPass.__wrap(ret);
    }
    /**
     * `PrecipitationPass(scene, camera)` — threers's own rain and snow.
     * @returns {WebPass}
     */
    static precipitationPass() {
        const ret = wasm.webpass_precipitationPass();
        return WebPass.__wrap(ret);
    }
    /**
     * @returns {WebPass}
     */
    static renderPass() {
        const ret = wasm.webpass_renderPass();
        return WebPass.__wrap(ret);
    }
    /**
     * @param {number} pixel_size
     * @returns {WebPass}
     */
    static renderPixelatedPass(pixel_size) {
        const ret = wasm.webpass_renderPixelatedPass(pixel_size);
        return WebPass.__wrap(ret);
    }
    /**
     * @returns {boolean}
     */
    get renderToScreen() {
        const ret = wasm.webpass_renderToScreen(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {WebPass}
     */
    static renderTransitionPass() {
        const ret = wasm.webpass_renderTransitionPass();
        return WebPass.__wrap(ret);
    }
    /**
     * AdaptiveToneMappingPass's `reset`.
     */
    reset() {
        wasm.webpass_reset(this.__wbg_ptr);
    }
    /**
     * `RollingShutterPass(scene, camera)` — threers's own rolling shutter.
     * @returns {WebPass}
     */
    static rollingShutterPass() {
        const ret = wasm.webpass_rollingShutterPass();
        return WebPass.__wrap(ret);
    }
    /**
     * @param {number} width
     * @param {number} height
     * @returns {WebPass}
     */
    static saoPass(width, height) {
        const ret = wasm.webpass_saoPass(width, height);
        return WebPass.__wrap(ret);
    }
    /**
     * The `(scene, camera)` references the pass draws with, in order.
     * @returns {number}
     */
    sceneSlotCount() {
        const ret = wasm.webpass_sceneSlotCount(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * `ScopesPass()` — threers's own exposure scopes.
     * @returns {WebPass}
     */
    static scopesPass() {
        const ret = wasm.webpass_scopesPass();
        return WebPass.__wrap(ret);
    }
    /**
     * @param {string} name
     * @param {WebCubeTexture} texture
     * @returns {boolean}
     */
    setCubeTexture(name, texture) {
        _assertClass(texture, WebCubeTexture);
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webpass_setCubeTexture(this.__wbg_ptr, ptr0, len0, texture.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * LUTPass's LUT: `size³` RGBA texels in three.js's `Data3DTexture`
     * order, or none.
     * @param {number} size
     * @param {Float32Array | number[] | null} [rgba]
     * @returns {boolean}
     */
    setLut(size, rgba) {
        const val2 = +size;
        var ptr0 = isLikeNone(rgba) ? 0 : passArrayF32ToWasm0(rgba, wasm.__wbindgen_malloc);
        var len0 = WASM_VECTOR_LEN;
        const ret = wasm.webpass_setLut(this.__wbg_ptr, val2, ptr0, len0);
        return ret !== 0;
    }
    /**
     * An object-list property (`selectedObjects`, `selects`), by the ids
     * `WebObjectHandle.id` reports.
     * @param {string} name
     * @param {Float64Array | number[]} ids
     * @returns {boolean}
     */
    setObjects(name, ids) {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF64ToWasm0(ids, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.webpass_setObjects(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return ret !== 0;
    }
    /**
     * RenderPass's / BokehPass's ... `overrideMaterial`.
     * @param {WebMaterial} material
     * @returns {boolean}
     */
    setOverrideMaterial(material) {
        _assertClass(material, WebMaterial);
        const ret = wasm.webpass_setOverrideMaterial(this.__wbg_ptr, material.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * Point reference `n` at the composer's scene `scene` and camera
     * `camera` for the next render.
     * @param {number} n
     * @param {number} scene
     * @param {number} camera
     */
    setSceneSlot(n, scene, camera) {
        wasm.webpass_setSceneSlot(this.__wbg_ptr, n, scene, camera);
    }
    /**
     * @param {number} width
     * @param {number} height
     */
    setSize(width, height) {
        wasm.webpass_setSize(this.__wbg_ptr, width, height);
    }
    /**
     * A texture-valued property (`map`, `patternTexture`, `tMixTexture`).
     * @param {string} name
     * @param {WebTexture} texture
     * @returns {boolean}
     */
    setTexture(name, texture) {
        _assertClass(texture, WebTexture);
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webpass_setTexture(this.__wbg_ptr, ptr0, len0, texture.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * Assign a property or uniform from a number, boolean or array; `false`
     * if the pass has no such name or the value is not its shape.
     * @param {string} name
     * @param {any} value
     * @returns {boolean}
     */
    set(name, value) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webpass_set(this.__wbg_ptr, ptr0, len0, value);
        return ret !== 0;
    }
    /**
     * @param {boolean} v
     */
    set clear(v) {
        wasm.webpass_set_clear(this.__wbg_ptr, v);
    }
    /**
     * @param {boolean} v
     */
    set enabled(v) {
        wasm.webpass_set_enabled(this.__wbg_ptr, v);
    }
    /**
     * @param {boolean} v
     */
    set needsSwap(v) {
        wasm.webpass_set_needsSwap(this.__wbg_ptr, v);
    }
    /**
     * @param {boolean} v
     */
    set renderToScreen(v) {
        wasm.webpass_set_renderToScreen(this.__wbg_ptr, v);
    }
    /**
     * `ShaderPass(shader)` for a shader by its three.js `name`; one it does
     * not have a port of copies, and reports so through `isKnownShader`.
     * @param {string} name
     * @returns {WebPass}
     */
    static shaderPass(name) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webpass_shaderPass(ptr0, len0);
        return WebPass.__wrap(ret);
    }
    /**
     * `SharpenPass(amount)` — threers's own unsharp mask.
     * @param {number} amount
     * @returns {WebPass}
     */
    static sharpenPass(amount) {
        const ret = wasm.webpass_sharpenPass(amount);
        return WebPass.__wrap(ret);
    }
    /**
     * @param {number} width
     * @param {number} height
     * @returns {WebPass}
     */
    static smaaPass(width, height) {
        const ret = wasm.webpass_smaaPass(width, height);
        return WebPass.__wrap(ret);
    }
    /**
     * @returns {WebPass}
     */
    static ssaaRenderPass() {
        const ret = wasm.webpass_ssaaRenderPass();
        return WebPass.__wrap(ret);
    }
    /**
     * SSAOPass's sample kernel, `xyz` per sample.
     * @returns {Float32Array}
     */
    ssaoKernel() {
        const ret = wasm.webpass_ssaoKernel(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * SSAOPass's 4×4 rotation noise.
     * @returns {Float32Array}
     */
    ssaoNoise() {
        const ret = wasm.webpass_ssaoNoise(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * `SSAOPass` — its kernel and noise come from the shared random stream.
     * @param {number} width
     * @param {number} height
     * @param {number} kernel_size
     * @returns {WebPass}
     */
    static ssaoPass(width, height, kernel_size) {
        const ret = wasm.webpass_ssaoPass(width, height, kernel_size);
        return WebPass.__wrap(ret);
    }
    /**
     * SSAOPass's `generateSampleKernel` / `generateRandomKernelRotations`.
     * @param {number} kernel_size
     */
    ssaoRegenerate(kernel_size) {
        wasm.webpass_ssaoRegenerate(this.__wbg_ptr, kernel_size);
    }
    /**
     * `SSGIPass(scene, camera)` — threers's own one-bounce screen-space GI.
     * @returns {WebPass}
     */
    static ssgiPass() {
        const ret = wasm.webpass_ssgiPass();
        return WebPass.__wrap(ret);
    }
    /**
     * @param {number} width
     * @param {number} height
     * @returns {WebPass}
     */
    static ssrPass(width, height) {
        const ret = wasm.webpass_ssrPass(width, height);
        return WebPass.__wrap(ret);
    }
    /**
     * `StarburstPass()` — threers's own diffraction spikes.
     * @returns {WebPass}
     */
    static starburstPass() {
        const ret = wasm.webpass_starburstPass();
        return WebPass.__wrap(ret);
    }
    /**
     * `StereoPass(scene, camera)` — threers's own anaglyph and side-by-side 3D.
     * @returns {WebPass}
     */
    static stereoPass() {
        const ret = wasm.webpass_stereoPass();
        return WebPass.__wrap(ret);
    }
    /**
     * `SubsurfacePass(scene, camera, objects)` — threers's own screen-space SSS.
     * @returns {WebPass}
     */
    static subsurfacePass() {
        const ret = wasm.webpass_subsurfacePass();
        return WebPass.__wrap(ret);
    }
    /**
     * @returns {WebPass}
     */
    static taaRenderPass() {
        const ret = wasm.webpass_taaRenderPass();
        return WebPass.__wrap(ret);
    }
    /**
     * `TemporalAAPass(scene, camera)` — threers's own TAA with motion.
     * @returns {WebPass}
     */
    static temporalAaPass() {
        const ret = wasm.webpass_temporalAaPass();
        return WebPass.__wrap(ret);
    }
    /**
     * TemporalAAPass's, TemporalUpscalePass's and AutoExposurePass's `reset`: start over.
     */
    temporalReset() {
        wasm.webpass_temporalReset(this.__wbg_ptr);
    }
    /**
     * `TemporalUpscalePass(scene, camera)` — threers's own temporal upscaling.
     * @returns {WebPass}
     */
    static temporalUpscalePass() {
        const ret = wasm.webpass_temporalUpscalePass();
        return WebPass.__wrap(ret);
    }
    /**
     * @param {number} opacity
     * @returns {WebPass}
     */
    static texturePass(opacity) {
        const ret = wasm.webpass_texturePass(opacity);
        return WebPass.__wrap(ret);
    }
    /**
     * `UnderwaterPass(scene, camera)` — threers's own underwater look.
     * @returns {WebPass}
     */
    static underwaterPass() {
        const ret = wasm.webpass_underwaterPass();
        return WebPass.__wrap(ret);
    }
    /**
     * @param {number} width
     * @param {number} height
     * @param {number} strength
     * @param {number} radius
     * @param {number} threshold
     * @returns {WebPass}
     */
    static unrealBloomPass(width, height, strength, radius, threshold) {
        const ret = wasm.webpass_unrealBloomPass(width, height, strength, radius, threshold);
        return WebPass.__wrap(ret);
    }
    /**
     * `WatercolorPass()` — threers's own watercolour.
     * @returns {WebPass}
     */
    static watercolorPass() {
        const ret = wasm.webpass_watercolorPass();
        return WebPass.__wrap(ret);
    }
}
if (Symbol.dispose) WebPass.prototype[Symbol.dispose] = WebPass.prototype.free;

export class WebPath {
    static __wrap(ptr) {
        const obj = Object.create(WebPath.prototype);
        obj.__wbg_ptr = ptr;
        WebPathFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebPathFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webpath_free(ptr, 0);
    }
    /**
     * @param {number} cx
     * @param {number} cy
     * @param {number} radius
     * @param {number} start
     * @param {number} end
     * @param {boolean} clockwise
     */
    arc(cx, cy, radius, start, end, clockwise) {
        wasm.webpath_arc(this.__wbg_ptr, cx, cy, radius, start, end, clockwise);
    }
    /**
     * @param {number} c1x
     * @param {number} c1y
     * @param {number} c2x
     * @param {number} c2y
     * @param {number} x
     * @param {number} y
     */
    bezierCurveTo(c1x, c1y, c2x, c2y, x, y) {
        wasm.webpath_bezierCurveTo(this.__wbg_ptr, c1x, c1y, c2x, c2y, x, y);
    }
    /**
     * Read an SVG `d` string — the inbound half, for turning artwork into
     * geometry.
     * @param {string} d
     * @returns {WebPath}
     */
    static fromSvgPathData(d) {
        const ptr0 = passStringToWasm0(d, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webpath_fromSvgPathData(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebPath.__wrap(ret[0]);
    }
    /**
     * Sample the path as a flat polyline — `divisions` points per sub-curve.
     * @param {number} divisions
     * @returns {Float32Array}
     */
    getPoints(divisions) {
        const ret = wasm.webpath_getPoints(this.__wbg_ptr, divisions);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {number} x
     * @param {number} y
     */
    lineTo(x, y) {
        wasm.webpath_lineTo(this.__wbg_ptr, x, y);
    }
    /**
     * @param {number} x
     * @param {number} y
     */
    moveTo(x, y) {
        wasm.webpath_moveTo(this.__wbg_ptr, x, y);
    }
    constructor() {
        const ret = wasm.webpath_new();
        this.__wbg_ptr = ret;
        WebPathFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {number} cpx
     * @param {number} cpy
     * @param {number} x
     * @param {number} y
     */
    quadraticCurveTo(cpx, cpy, x, y) {
        wasm.webpath_quadraticCurveTo(this.__wbg_ptr, cpx, cpy, x, y);
    }
    /**
     * The path as an SVG `d` string, with its curves intact rather than
     * flattened. Note that SVG's y axis points down and these coordinates are
     * y-up, so a document usually wants a `scale(1,-1)` around them.
     * @param {number} precision
     * @returns {string}
     */
    toSvgPathData(precision) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webpath_toSvgPathData(this.__wbg_ptr, precision);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) WebPath.prototype[Symbol.dispose] = WebPath.prototype.free;

export class WebPlane {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebPlaneFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webplane_free(ptr, 0);
    }
    /**
     * @param {WebVector3} p
     * @returns {number}
     */
    distanceToPoint(p) {
        _assertClass(p, WebVector3);
        const ret = wasm.webplane_distanceToPoint(this.__wbg_ptr, p.__wbg_ptr);
        return ret;
    }
    /**
     * @param {WebVector3} normal
     * @param {number} constant
     */
    constructor(normal, constant) {
        _assertClass(normal, WebVector3);
        const ret = wasm.webplane_new(normal.__wbg_ptr, constant);
        this.__wbg_ptr = ret;
        WebPlaneFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebPlane.prototype[Symbol.dispose] = WebPlane.prototype.free;

export class WebPlyLoader {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebPlyLoaderFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webplyloader_free(ptr, 0);
    }
    constructor() {
        const ret = wasm.webplyloader_new();
        this.__wbg_ptr = ret;
        WebPlyLoaderFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {Uint8Array | number[]} bytes
     * @returns {WebGeometry}
     */
    parse(bytes) {
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webplyloader_parse(this.__wbg_ptr, ptr0, len0);
        return WebGeometry.__wrap(ret);
    }
}
if (Symbol.dispose) WebPlyLoader.prototype[Symbol.dispose] = WebPlyLoader.prototype.free;

export class WebPmremGenerator {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebPmremGeneratorFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webpmremgenerator_free(ptr, 0);
    }
    /**
     * Prefilter `cube` into a PMREM mip chain at `size` and return a CubeTexture wrapper.
     * @param {WebCubeTexture} cube
     * @param {number} size
     * @returns {WebCubeTexture}
     */
    static fromCubemap(cube, size) {
        _assertClass(cube, WebCubeTexture);
        const ret = wasm.webpmremgenerator_fromCubemap(cube.__wbg_ptr, size);
        return WebCubeTexture.__wrap(ret);
    }
    /**
     * Convert an equirectangular RGBA8 texture into a PMREM cubemap.
     * @param {Uint8Array | number[]} data
     * @param {number} src_w
     * @param {number} src_h
     * @param {number} cube_size
     * @returns {WebCubeTexture}
     */
    static fromEquirectangular(data, src_w, src_h, cube_size) {
        const val2 = +src_w;
        const val3 = +src_h;
        const val4 = +cube_size;
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webpmremgenerator_fromEquirectangular(ptr0, len0, val2, val3, val4);
        return WebCubeTexture.__wrap(ret);
    }
    constructor() {
        const ret = wasm.webpmremgenerator_new();
        this.__wbg_ptr = ret;
        WebPmremGeneratorFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * three.js's `pmrem.fromScene(new RoomEnvironment())`: the room built
     * exactly (`extras::RoomEnvironment`, HDR) and prefiltered at `size`.
     * @param {number} size
     * @returns {WebCubeTexture}
     */
    static roomEnvironment(size) {
        const ret = wasm.webpmremgenerator_roomEnvironment(size);
        return WebCubeTexture.__wrap(ret);
    }
}
if (Symbol.dispose) WebPmremGenerator.prototype[Symbol.dispose] = WebPmremGenerator.prototype.free;

export class WebPointerLockControls {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebPointerLockControlsFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webpointerlockcontrols_free(ptr, 0);
    }
    /**
     * @param {WebCamera} camera
     */
    constructor(camera) {
        _assertClass(camera, WebCamera);
        const ret = wasm.webpointerlockcontrols_new(camera.__wbg_ptr);
        this.__wbg_ptr = ret;
        WebPointerLockControlsFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebPointerLockControls.prototype[Symbol.dispose] = WebPointerLockControls.prototype.free;

export class WebPolarGridHelper {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebPolarGridHelperFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webpolargridhelper_free(ptr, 0);
    }
    /**
     * @param {number} radius
     * @param {number} segments
     * @param {number} circles
     */
    constructor(radius, segments, circles) {
        const ret = wasm.webpolargridhelper_new(radius, segments, circles);
        this.__wbg_ptr = ret;
        WebPolarGridHelperFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebPolarGridHelper.prototype[Symbol.dispose] = WebPolarGridHelper.prototype.free;

/**
 * three.js `PropertyMixer` constructed by hand: binding `path` under root
 * `key` (an object's number or a group's). The shim passes its `buffer`
 * over before each call and takes it back after.
 */
export class WebPropertyMixer {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebPropertyMixerFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webpropertymixer_free(ptr, 0);
    }
    /**
     * @param {number} weight
     */
    accumulateAdditive(weight) {
        wasm.webpropertymixer_accumulateAdditive(this.__wbg_ptr, weight);
    }
    /**
     * @param {number} accu_index
     * @param {number} weight
     */
    accumulate(accu_index, weight) {
        wasm.webpropertymixer_accumulate(this.__wbg_ptr, accu_index, weight);
    }
    /**
     * @param {number} accu_index
     */
    apply(accu_index) {
        wasm.webpropertymixer_apply(this.__wbg_ptr, accu_index);
    }
    /**
     * @returns {Float64Array}
     */
    buffer() {
        const ret = wasm.webpropertymixer_buffer(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {number}
     */
    get cumulativeWeightAdditive() {
        const ret = wasm.webpropertymixer_cumulativeWeightAdditive(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get cumulativeWeight() {
        const ret = wasm.webpropertymixer_cumulativeWeight(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} key
     * @param {string} path
     * @param {string} type_name
     * @param {number} value_size
     */
    constructor(key, path, type_name, value_size) {
        const val3 = +key;
        const val4 = +value_size;
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(path, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(type_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.webpropertymixer_new(val3, ptr0, len0, ptr1, len1, val4);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        WebPropertyMixerFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {number}
     */
    get referenceCount() {
        const ret = wasm.webpropertymixer_referenceCount(this.__wbg_ptr);
        return ret >>> 0;
    }
    restoreOriginalState() {
        wasm.webpropertymixer_restoreOriginalState(this.__wbg_ptr);
    }
    saveOriginalState() {
        wasm.webpropertymixer_saveOriginalState(this.__wbg_ptr);
    }
    /**
     * @param {Float64Array | number[]} values
     */
    setBuffer(values) {
        const ptr0 = passArrayF64ToWasm0(values, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webpropertymixer_setBuffer(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {number} v
     */
    set referenceCount(v) {
        wasm.webpropertymixer_set_referenceCount(this.__wbg_ptr, v);
    }
    /**
     * @param {number} v
     */
    set useCount(v) {
        wasm.webpropertymixer_set_useCount(this.__wbg_ptr, v);
    }
    /**
     * @returns {number}
     */
    get useCount() {
        const ret = wasm.webpropertymixer_useCount(this.__wbg_ptr);
        return ret >>> 0;
    }
}
if (Symbol.dispose) WebPropertyMixer.prototype[Symbol.dispose] = WebPropertyMixer.prototype.free;

/**
 * [`crate::helpers::QuadView`] for the browser: three orthographic panes
 * (top, front, side — Y-up, third-angle) and the caller's perspective camera,
 * laid out on one canvas.
 *
 * Rectangles are three.js's: bottom-left origin, logical (CSS) pixels — flip
 * a DOM mouse `y` (`height - y`) before `paneAt`. Pane names are
 * `"top" | "front" | "side" | "perspective"`.
 */
export class WebQuadView {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebQuadViewFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webquadview_free(ptr, 0);
    }
    /**
     * Space between the panes and the canvas edge, logical pixels.
     * @returns {number}
     */
    get border() {
        const ret = wasm.webquadview_border(this.__wbg_ptr);
        return ret;
    }
    /**
     * Leave the gap and border untouched.
     */
    clearGapColor() {
        wasm.webquadview_clearGapColor(this.__wbg_ptr);
    }
    /**
     * Back to the scene's background for `pane`.
     * @param {string} pane
     */
    clearPaneBackground(pane) {
        const ptr0 = passStringToWasm0(pane, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webquadview_clearPaneBackground(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Maximise the pane under `(x, y)` (top-left origin), or restore the
     * four. Returns the pane, `undefined` over a gap.
     * @param {number} x
     * @param {number} y
     * @param {number} width
     * @param {number} height
     * @returns {string | undefined}
     */
    dblclick(x, y, width, height) {
        const ret = wasm.webquadview_dblclick(this.__wbg_ptr, x, y, width, height);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * Size the orthographic frusta for a `width`×`height` canvas. `render`
     * does this itself; call it before reading the cameras out.
     * @param {number} width
     * @param {number} height
     */
    fit(width, height) {
        wasm.webquadview_fit(this.__wbg_ptr, width, height);
    }
    /**
     * Frame every visible mesh in every pane: the orthographic panes at
     * zoom 1, and `camera` moved along its line of sight to fit. False when
     * there is nothing to frame.
     * @param {WebScene} scene
     * @param {WebCamera} camera
     * @returns {boolean}
     */
    frameAll(scene, camera) {
        _assertClass(scene, WebScene);
        _assertClass(camera, WebCamera);
        const ret = wasm.webquadview_frameAll(this.__wbg_ptr, scene.__wbg_ptr, camera.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] !== 0;
    }
    /**
     * `frameAll` for a box: frame `bounds` in every pane.
     * @param {WebBox3} bounds
     * @param {WebCamera} camera
     */
    frameBoxAll(bounds, camera) {
        _assertClass(bounds, WebBox3);
        _assertClass(camera, WebCamera);
        const ret = wasm.webquadview_frameBoxAll(this.__wbg_ptr, bounds.__wbg_ptr, camera.__wbg_ptr);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Aim the orthographic cameras at a box.
     * @param {WebBox3} bounds
     */
    frameBox(bounds) {
        _assertClass(bounds, WebBox3);
        wasm.webquadview_frameBox(this.__wbg_ptr, bounds.__wbg_ptr);
    }
    /**
     * Frame every visible mesh in `scene`. Returns false when there is
     * nothing to frame (the cameras are left where they were).
     * @param {WebScene} scene
     * @returns {boolean}
     */
    frameScene(scene) {
        _assertClass(scene, WebScene);
        const ret = wasm.webquadview_frameScene(this.__wbg_ptr, scene.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * Space between panes, logical pixels.
     * @returns {number}
     */
    get gap() {
        const ret = wasm.webquadview_gap(this.__wbg_ptr);
        return ret;
    }
    /**
     * Panes in grid order: top-left, top-right, bottom-left, bottom-right.
     * @returns {string[]}
     */
    layout() {
        const ret = wasm.webquadview_layout(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * Padding round the framed box in the orthographic panes, as a fraction
     * of its extent.
     * @returns {number}
     */
    get margin() {
        const ret = wasm.webquadview_margin(this.__wbg_ptr);
        return ret;
    }
    /**
     * The pane shown full-size, or `undefined` for all four.
     * @returns {string | undefined}
     */
    maximized() {
        const ret = wasm.webquadview_maximized(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * Third-angle layout, 2 px gap, framed on the unit cube round the origin.
     */
    constructor() {
        const ret = wasm.webquadview_new();
        this.__wbg_ptr = ret;
        WebQuadViewFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * A copy of the orthographic camera for `"top"`, `"front"` or `"side"`
     * (as last fitted). Throws for `"perspective"`, which is the caller's.
     * @param {string} pane
     * @returns {WebCamera}
     */
    orthoCamera(pane) {
        const ptr0 = passStringToWasm0(pane, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webquadview_orthoCamera(this.__wbg_ptr, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebCamera.__wrap(ret[0]);
    }
    /**
     * Move what the orthographic panes are centred on, world units.
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    panBy(x, y, z) {
        wasm.webquadview_panBy(this.__wbg_ptr, x, y, z);
    }
    /**
     * The pane under `(x, y)` — bottom-left origin, logical pixels — or
     * `undefined` over a gap or border.
     * @param {number} x
     * @param {number} y
     * @param {number} width
     * @param {number} height
     * @returns {string | undefined}
     */
    paneAt(x, y, width, height) {
        const ret = wasm.webquadview_paneAt(this.__wbg_ptr, x, y, width, height);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * `[x, y, width, height]` of `pane` on a `width`×`height` canvas (logical
     * pixels, bottom-left origin), or `undefined` when it is hidden.
     * @param {string} pane
     * @param {number} width
     * @param {number} height
     * @returns {Float32Array | undefined}
     */
    paneRect(pane, width, height) {
        const val2 = +width;
        const val3 = +height;
        const ptr0 = passStringToWasm0(pane, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webquadview_paneRect(this.__wbg_ptr, ptr0, len0, val2, val3);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        let v4;
        if (ret[0] !== 0) {
            v4 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        }
        return v4;
    }
    /**
     * Start a pointer gesture at `(x, y)` — canvas CSS pixels, **top-left**
     * origin (DOM `offsetX`/`offsetY`) — on a `width`×`height` canvas.
     * `button` is DOM `PointerEvent.button`. Returns the pane, or `undefined`
     * over a gap. Primary drag in the perspective pane orbits `camera`; any
     * other drag pans.
     * @param {WebCamera} camera
     * @param {number} x
     * @param {number} y
     * @param {number} button
     * @param {number} width
     * @param {number} height
     * @returns {string | undefined}
     */
    pointerDown(camera, x, y, button, width, height) {
        _assertClass(camera, WebCamera);
        const ret = wasm.webquadview_pointerDown(this.__wbg_ptr, camera.__wbg_ptr, x, y, button, width, height);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * Continue the gesture. Returns whether anything moved.
     * @param {WebCamera} camera
     * @param {number} x
     * @param {number} y
     * @returns {boolean}
     */
    pointerMove(camera, x, y) {
        _assertClass(camera, WebCamera);
        const ret = wasm.webquadview_pointerMove(this.__wbg_ptr, camera.__wbg_ptr, x, y);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] !== 0;
    }
    pointerUp() {
        wasm.webquadview_pointerUp(this.__wbg_ptr);
    }
    /**
     * Draw every visible pane: the gap colour first, then each pane cleared
     * to its background and drawn inside its own viewport and scissor. Goes
     * to the canvas — acquired once for all panes, presented once — or to the
     * renderer's active render target. `perspective` must be a perspective
     * camera; its aspect is set per pane on a copy. The renderer's viewport,
     * scissor and auto-clear are left as they were.
     * @param {WebRenderer} renderer
     * @param {WebScene} scene
     * @param {WebCamera} perspective
     */
    render(renderer, scene, perspective) {
        _assertClass(renderer, WebRenderer);
        _assertClass(scene, WebScene);
        _assertClass(perspective, WebCamera);
        const ret = wasm.webquadview_render(this.__wbg_ptr, renderer.__wbg_ptr, scene.__wbg_ptr, perspective.__wbg_ptr);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * What the gap and border are cleared to (linear, like every `WebColor`).
     * @param {WebColor} color
     */
    setGapColor(color) {
        _assertClass(color, WebColor);
        wasm.webquadview_setGapColor(this.__wbg_ptr, color.__wbg_ptr);
    }
    /**
     * @param {string} top_left
     * @param {string} top_right
     * @param {string} bottom_left
     * @param {string} bottom_right
     */
    setLayout(top_left, top_right, bottom_left, bottom_right) {
        let ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3;
        try {
            ptr0 = passStringToWasm0(top_left, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(top_right, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passStringToWasm0(bottom_left, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
            ptr3 = passStringToWasm0(bottom_right, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len3 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr3) { wasm.__wbindgen_free(ptr3, len3 * 1, 1); }
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.webquadview_setLayout(this.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Show `pane` alone; `undefined`/`null` goes back to all four.
     * @param {string | null} [pane]
     */
    setMaximized(pane) {
        var ptr0 = isLikeNone(pane) ? 0 : passStringToWasm0(pane, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len0 = WASM_VECTOR_LEN;
        const ret = wasm.webquadview_setMaximized(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Per-pane background overriding `scene.background`.
     * @param {string} pane
     * @param {WebColor} color
     */
    setPaneBackground(pane, color) {
        _assertClass(color, WebColor);
        const ptr0 = passStringToWasm0(pane, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webquadview_setPaneBackground(this.__wbg_ptr, ptr0, len0, color.__wbg_ptr);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * @param {number} border
     */
    set border(border) {
        wasm.webquadview_set_border(this.__wbg_ptr, border);
    }
    /**
     * @param {number} gap
     */
    set gap(gap) {
        wasm.webquadview_set_gap(this.__wbg_ptr, gap);
    }
    /**
     * @param {number} margin
     */
    set margin(margin) {
        wasm.webquadview_set_margin(this.__wbg_ptr, margin);
    }
    /**
     * @param {boolean} on
     */
    set shareShadows(on) {
        wasm.webquadview_set_shareShadows(this.__wbg_ptr, on);
    }
    /**
     * @param {number} zoom
     */
    set zoom(zoom) {
        wasm.webquadview_set_zoom(this.__wbg_ptr, zoom);
    }
    /**
     * Draw the shadow maps once per `render` instead of once per pane
     * (default on; the pictures are identical).
     * @returns {boolean}
     */
    get shareShadows() {
        const ret = wasm.webquadview_shareShadows(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The framed box's centre, `[x, y, z]` — a natural orbit target.
     * @returns {Float32Array}
     */
    target() {
        const ret = wasm.webquadview_target(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * Show `pane` alone, or — if it already is — go back to all four.
     * @param {string} pane
     */
    toggleMaximize(pane) {
        const ptr0 = passStringToWasm0(pane, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webquadview_toggleMaximize(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Zoom at `(x, y)` (top-left origin): `delta` is DOM `WheelEvent.deltaY`,
     * positive zooms out. One zoom for the three orthographic panes; a dolly
     * of `camera` in the perspective pane. Returns whether anything moved.
     * @param {WebCamera} camera
     * @param {number} x
     * @param {number} y
     * @param {number} delta
     * @param {number} width
     * @param {number} height
     * @returns {boolean}
     */
    wheel(camera, x, y, delta, width, height) {
        _assertClass(camera, WebCamera);
        const ret = wasm.webquadview_wheel(this.__wbg_ptr, camera.__wbg_ptr, x, y, delta, width, height);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] !== 0;
    }
    /**
     * Magnification of the orthographic panes over the fitted scale (one
     * value for all three). `frameBox`/`frameScene`/`frameAll` reset it to 1.
     * @returns {number}
     */
    get zoom() {
        const ret = wasm.webquadview_zoom(this.__wbg_ptr);
        return ret;
    }
}
if (Symbol.dispose) WebQuadView.prototype[Symbol.dispose] = WebQuadView.prototype.free;

export class WebQuaternion {
    static __wrap(ptr) {
        const obj = Object.create(WebQuaternion.prototype);
        obj.__wbg_ptr = ptr;
        WebQuaternionFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebQuaternionFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webquaternion_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get w() {
        const ret = wasm.__wbg_get_webquaternion_w(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.__wbg_get_webquaternion_x(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.__wbg_get_webquaternion_y(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get z() {
        const ret = wasm.__wbg_get_webquaternion_z(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set w(arg0) {
        wasm.__wbg_set_webquaternion_w(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set x(arg0) {
        wasm.__wbg_set_webquaternion_x(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set y(arg0) {
        wasm.__wbg_set_webquaternion_y(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set z(arg0) {
        wasm.__wbg_set_webquaternion_z(this.__wbg_ptr, arg0);
    }
    /**
     * @param {WebQuaternion} o
     * @returns {number}
     */
    dot(o) {
        _assertClass(o, WebQuaternion);
        const ret = wasm.webquaternion_dot(this.__wbg_ptr, o.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {WebQuaternion}
     */
    static identity() {
        const ret = wasm.webquaternion_identity();
        return WebQuaternion.__wrap(ret);
    }
    /**
     * @returns {WebQuaternion}
     */
    invert() {
        const ret = wasm.webquaternion_invert(this.__wbg_ptr);
        return WebQuaternion.__wrap(ret);
    }
    /**
     * @param {WebQuaternion} o
     * @returns {WebQuaternion}
     */
    multiply(o) {
        _assertClass(o, WebQuaternion);
        const ret = wasm.webquaternion_multiply(this.__wbg_ptr, o.__wbg_ptr);
        return WebQuaternion.__wrap(ret);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} w
     */
    constructor(x, y, z, w) {
        const ret = wasm.webquaternion_new(x, y, z, w);
        this.__wbg_ptr = ret;
        WebQuaternionFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {WebQuaternion}
     */
    normalize() {
        const ret = wasm.webquaternion_normalize(this.__wbg_ptr);
        return WebQuaternion.__wrap(ret);
    }
    /**
     * @param {WebVector3} axis
     * @param {number} angle
     * @returns {WebQuaternion}
     */
    setFromAxisAngle(axis, angle) {
        _assertClass(axis, WebVector3);
        const ret = wasm.webquaternion_setFromAxisAngle(this.__wbg_ptr, axis.__wbg_ptr, angle);
        return WebQuaternion.__wrap(ret);
    }
    /**
     * @param {WebEuler} e
     * @returns {WebQuaternion}
     */
    static setFromEuler(e) {
        _assertClass(e, WebEuler);
        const ret = wasm.webquaternion_setFromEuler(e.__wbg_ptr);
        return WebQuaternion.__wrap(ret);
    }
    /**
     * @param {WebQuaternion} o
     * @param {number} t
     * @returns {WebQuaternion}
     */
    slerp(o, t) {
        _assertClass(o, WebQuaternion);
        const ret = wasm.webquaternion_slerp(this.__wbg_ptr, o.__wbg_ptr, t);
        return WebQuaternion.__wrap(ret);
    }
}
if (Symbol.dispose) WebQuaternion.prototype[Symbol.dispose] = WebQuaternion.prototype.free;

export class WebRay {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebRayFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webray_free(ptr, 0);
    }
    /**
     * @param {number} t
     * @returns {WebVector3}
     */
    at(t) {
        const ret = wasm.webray_at(this.__wbg_ptr, t);
        return WebVector3.__wrap(ret);
    }
    /**
     * @param {WebVector3} origin
     * @param {WebVector3} direction
     */
    constructor(origin, direction) {
        _assertClass(origin, WebVector3);
        _assertClass(direction, WebVector3);
        const ret = wasm.webray_new(origin.__wbg_ptr, direction.__wbg_ptr);
        this.__wbg_ptr = ret;
        WebRayFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebRay.prototype[Symbol.dispose] = WebRay.prototype.free;

export class WebRaycaster {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebRaycasterFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webraycaster_free(ptr, 0);
    }
    /**
     * The (unit) ray direction.
     * @returns {WebVector3}
     */
    get direction() {
        const ret = wasm.webraycaster_direction(this.__wbg_ptr);
        return WebVector3.__wrap(ret);
    }
    /**
     * Hits farther than this are dropped (three.js `far`, default Infinity).
     * @returns {number}
     */
    get far() {
        const ret = wasm.webraycaster_far(this.__wbg_ptr);
        return ret;
    }
    /**
     * Return only the nearest hit of the whole cast (three-mesh-bvh's
     * `firstHitOnly`, applied across objects rather than per mesh), and
     * prune the search by it.
     * @returns {boolean}
     */
    get firstHitOnly() {
        const ret = wasm.webraycaster_firstHitOnly(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * Test invisible objects too — three.js's rule (`Raycaster.intersect`
     * tests only the layers). Off by default.
     * @returns {boolean}
     */
    get includeInvisible() {
        const ret = wasm.webraycaster_includeInvisible(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * Each object in `object_ids` on its own (no descent, no layer test —
     * three.js's `intersect` walked the graph and called each one's
     * `raycast`), `first_only[i]` non-zero keeping only that object's
     * nearest hit (three-mesh-bvh's `firstHitOnly` for a mesh with a
     * `boundsTree`). Hits as `intersectObject` reports them, object by
     * object, each object's nearest first.
     *
     * `world_matrices`, 16 numbers per object, are the objects' three.js
     * `matrixWorld` as they stand: three.js's raycaster uses those and does
     * not update them, so an object moved since its last
     * `updateMatrixWorld` (or render) is hit where it was. Empty casts with
     * the graph's own world matrices.
     * @param {WebScene} scene
     * @param {Float64Array | number[]} object_ids
     * @param {Uint8Array | number[]} first_only
     * @param {Float32Array | number[]} world_matrices
     * @returns {Array<any>}
     */
    intersectEach(scene, object_ids, first_only, world_matrices) {
        _assertClass(scene, WebScene);
        let ptr0, len0, ptr1, len1, ptr2, len2;
        try {
            ptr0 = passArrayF64ToWasm0(object_ids, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArray8ToWasm0(first_only, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passArrayF32ToWasm0(world_matrices, wasm.__wbindgen_malloc);
            len2 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 4, 4); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
            throw e;
        }
        const ret = wasm.webraycaster_intersectEach(this.__wbg_ptr, scene.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2);
        return ret;
    }
    /**
     * three.js `intersectObject(object, recursive)`: hits on the object with
     * id `object_id` (`WebObjectHandle.id`, or `scene.rootId` for the whole
     * scene) and, when `recursive` (default true), its descendants, nearest
     * first. Invisible objects and their subtrees are skipped.
     *
     * Each hit is a plain object with three.js's field names: `distance`,
     * `point`, `objectId`, and per kind `faceIndex`, `face {a, b, c, normal,
     * materialIndex}`, `normal`, `uv`, `uv1`, `instanceId`, `index`,
     * `distanceToRay`, plus the threers extensions `polygonIndex` and
     * `barycoord`. A field that does not apply is absent (undefined), as in
     * three.js. Vectors are `{x, y, z}` / `{x, y}`.
     * @param {WebScene} scene
     * @param {number} object_id
     * @param {boolean | null} [recursive]
     * @returns {Array<any>}
     */
    intersectObject(scene, object_id, recursive) {
        _assertClass(scene, WebScene);
        const ret = wasm.webraycaster_intersectObject(this.__wbg_ptr, scene.__wbg_ptr, object_id, isLikeNone(recursive) ? 0xFFFFFF : recursive ? 1 : 0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
    }
    /**
     * three.js `intersectObjects(objects, recursive)`: as `intersectObject`
     * over every id in `object_ids`, all hits sorted together.
     * @param {WebScene} scene
     * @param {Float64Array | number[]} object_ids
     * @param {boolean | null} [recursive]
     * @returns {Array<any>}
     */
    intersectObjects(scene, object_ids, recursive) {
        _assertClass(scene, WebScene);
        const ptr0 = passArrayF64ToWasm0(object_ids, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webraycaster_intersectObjects(this.__wbg_ptr, scene.__wbg_ptr, ptr0, len0, isLikeNone(recursive) ? 0xFFFFFF : recursive ? 1 : 0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
    }
    /**
     * @returns {number}
     */
    layersMask() {
        const ret = wasm.webraycaster_layersMask(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * three.js `params.Line.threshold`: how close (world units) the ray must
     * pass to a line segment to hit it. Default 1.
     * @returns {number}
     */
    get lineThreshold() {
        const ret = wasm.webraycaster_lineThreshold(this.__wbg_ptr);
        return ret;
    }
    /**
     * Hits nearer than this are dropped (three.js `near`, default 0).
     * @returns {number}
     */
    get near() {
        const ret = wasm.webraycaster_near(this.__wbg_ptr);
        return ret;
    }
    constructor() {
        const ret = wasm.webraycaster_new();
        this.__wbg_ptr = ret;
        WebRaycasterFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The ray origin.
     * @returns {WebVector3}
     */
    get origin() {
        const ret = wasm.webraycaster_origin(this.__wbg_ptr);
        return WebVector3.__wrap(ret);
    }
    /**
     * three.js `params.Points.threshold`. Default 1.
     * @returns {number}
     */
    get pointsThreshold() {
        const ret = wasm.webraycaster_pointsThreshold(this.__wbg_ptr);
        return ret;
    }
    /**
     * The ray as `[ox, oy, oz, dx, dy, dz]`.
     * @returns {Float32Array}
     */
    rayArray() {
        const ret = wasm.webraycaster_rayArray(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * three.js `raycaster.camera` set by hand (sprites face it): its
     * `matrixWorld`, and whether it is a perspective camera. `undefined`
     * clears it.
     * @param {Float32Array | number[] | null | undefined} matrix_world
     * @param {boolean} perspective
     */
    setCameraMatrices(matrix_world, perspective) {
        const val2 = +perspective;
        var ptr0 = isLikeNone(matrix_world) ? 0 : passArrayF32ToWasm0(matrix_world, wasm.__wbindgen_malloc);
        var len0 = WASM_VECTOR_LEN;
        wasm.webraycaster_setCameraMatrices(this.__wbg_ptr, ptr0, len0, val2);
    }
    /**
     * three.js r165 `setFromCamera(coords, camera)` from three.js's own
     * camera matrices: `matrixWorld` and `projectionMatrixInverse` (both
     * column-major, OpenGL depth). `ortho` with the camera's `near` / `far`
     * for an `OrthographicCamera`. Also remembers the camera for sprites.
     * @param {number} x
     * @param {number} y
     * @param {Float32Array | number[]} matrix_world
     * @param {Float32Array | number[]} projection_inverse
     * @param {boolean} ortho
     * @param {number} near
     * @param {number} far
     */
    setFromCameraMatrices(x, y, matrix_world, projection_inverse, ortho, near, far) {
        const val3 = +x;
        const val4 = +y;
        const val5 = +ortho;
        const val6 = +near;
        const val7 = +far;
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passArrayF32ToWasm0(matrix_world, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF32ToWasm0(projection_inverse, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 4, 4); }
            throw e;
        }
        wasm.webraycaster_setFromCameraMatrices(this.__wbg_ptr, val3, val4, ptr0, len0, ptr1, len1, val5, val6, val7);
    }
    /**
     * three.js `setFromCamera`: the ray through NDC (`x`, `y` in -1..1, +y
     * up), perspective or orthographic, and remembers the camera, which
     * sprites need.
     * @param {number} ndc_x
     * @param {number} ndc_y
     * @param {WebCamera} camera
     */
    setFromCamera(ndc_x, ndc_y, camera) {
        _assertClass(camera, WebCamera);
        wasm.webraycaster_setFromCamera(this.__wbg_ptr, ndc_x, ndc_y, camera.__wbg_ptr);
    }
    /**
     * three.js `raycaster.layers.mask`. Defaults to channel 0 only, as in
     * three.js.
     * @param {number} mask
     */
    setLayersMask(mask) {
        wasm.webraycaster_setLayersMask(this.__wbg_ptr, mask);
    }
    /**
     * @param {number} threshold
     */
    setLineThreshold(threshold) {
        wasm.webraycaster_setLineThreshold(this.__wbg_ptr, threshold);
    }
    /**
     * @param {number} threshold
     */
    setPointsThreshold(threshold) {
        wasm.webraycaster_setPointsThreshold(this.__wbg_ptr, threshold);
    }
    /**
     * three.js `raycaster.ray.set(origin, direction)` from numbers (the
     * direction is normalised).
     * @param {number} ox
     * @param {number} oy
     * @param {number} oz
     * @param {number} dx
     * @param {number} dy
     * @param {number} dz
     */
    setRay(ox, oy, oz, dx, dy, dz) {
        wasm.webraycaster_setRay(this.__wbg_ptr, ox, oy, oz, dx, dy, dz);
    }
    /**
     * three.js `set`: a new origin and direction. The direction is
     * normalised here (three.js assumes the caller did).
     * @param {WebVector3} origin
     * @param {WebVector3} direction
     */
    set(origin, direction) {
        _assertClass(origin, WebVector3);
        _assertClass(direction, WebVector3);
        wasm.webraycaster_set(this.__wbg_ptr, origin.__wbg_ptr, direction.__wbg_ptr);
    }
    /**
     * @param {number} far
     */
    set far(far) {
        wasm.webraycaster_set_far(this.__wbg_ptr, far);
    }
    /**
     * @param {boolean} on
     */
    set firstHitOnly(on) {
        wasm.webraycaster_set_firstHitOnly(this.__wbg_ptr, on);
    }
    /**
     * @param {boolean} on
     */
    set includeInvisible(on) {
        wasm.webraycaster_set_includeInvisible(this.__wbg_ptr, on);
    }
    /**
     * @param {number} near
     */
    set near(near) {
        wasm.webraycaster_set_near(this.__wbg_ptr, near);
    }
}
if (Symbol.dispose) WebRaycaster.prototype[Symbol.dispose] = WebRaycaster.prototype.free;

export class WebRenderTarget {
    static __wrap(ptr) {
        const obj = Object.create(WebRenderTarget.prototype);
        obj.__wbg_ptr = ptr;
        WebRenderTargetFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebRenderTargetFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webrendertarget_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get height() {
        const ret = wasm.__wbg_get_webrendertarget_height(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    get id() {
        const ret = wasm.__wbg_get_webrendertarget_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    get width() {
        const ret = wasm.__wbg_get_webrendertarget_width(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set height(arg0) {
        wasm.__wbg_set_webrendertarget_height(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set id(arg0) {
        wasm.__wbg_set_webrendertarget_id(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set width(arg0) {
        wasm.__wbg_set_webrendertarget_width(this.__wbg_ptr, arg0);
    }
    /**
     * Half-float color RT for outline intermediates (matches three.js OutlinePass).
     * @param {WebRenderer} renderer
     * @param {number} width
     * @param {number} height
     * @returns {WebRenderTarget}
     */
    static newHalfFloat(renderer, width, height) {
        _assertClass(renderer, WebRenderer);
        const ret = wasm.webrendertarget_newHalfFloat(renderer.__wbg_ptr, width, height);
        return WebRenderTarget.__wrap(ret);
    }
    /**
     * @param {WebRenderer} renderer
     * @param {number} width
     * @param {number} height
     */
    constructor(renderer, width, height) {
        _assertClass(renderer, WebRenderer);
        const ret = wasm.webrendertarget_new(renderer.__wbg_ptr, width, height);
        this.__wbg_ptr = ret;
        WebRenderTargetFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {number}
     */
    get samples() {
        const ret = wasm.webrendertarget_samples(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * three.js `renderTarget.samples`: above 1, drawn multisampled and
     * resolved, colour and depth (see `RenderTarget::samples`). A half-float
     * target stays single-sampled.
     * @param {number} samples
     */
    setSamples(samples) {
        wasm.webrendertarget_setSamples(this.__wbg_ptr, samples);
    }
    /**
     * three.js `renderTarget.setSize(width, height)`: reallocate at the new
     * size, keeping the id — so every texture made from this target, and every
     * material sampling it, carries on with the resized one — and its colour
     * space. The contents start cleared, as three.js's do.
     * @param {number} width
     * @param {number} height
     */
    setSize(width, height) {
        wasm.webrendertarget_setSize(this.__wbg_ptr, width, height);
    }
    /**
     * three.js `renderTarget.texture.colorSpace`: `true` for `SRGBColorSpace`,
     * whose read-back is sRGB-encoded (this API's default, the stored
     * bytes); `false` for three.js's default `NoColorSpace`, which reads back
     * linear. See `RenderTarget::srgb_color_space`.
     * @param {boolean} srgb
     */
    setSrgbColorSpace(srgb) {
        wasm.webrendertarget_setSrgbColorSpace(this.__wbg_ptr, srgb);
    }
}
if (Symbol.dispose) WebRenderTarget.prototype[Symbol.dispose] = WebRenderTarget.prototype.free;

/**
 * Top-level WebGPU renderer bound to a canvas element. The constructor is
 * async because adapter/device acquisition is async on the web.
 */
export class WebRenderer {
    static __wrap(ptr) {
        const obj = Object.create(WebRenderer.prototype);
        obj.__wbg_ptr = ptr;
        WebRendererFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebRendererFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webrenderer_free(ptr, 0);
    }
    /**
     * Apply a post-fx pass writing into a render target (not canvas).
     * @param {number} input_rt_id
     * @param {number} output_rt_id
     * @param {number} depth_rt_id
     * @param {number} normal_rt_id
     * @param {number} kind
     * @param {number} time
     * @param {number} p2x
     * @param {number} p2y
     * @param {number} p2z
     * @param {number} p2w
     * @param {number} p3x
     * @param {number} p3y
     * @param {number} p3z
     * @param {number} p3w
     * @param {number} cam_near
     * @param {number} cam_far
     * @param {number} kernel_radius
     * @param {number} kernel_size
     * @param {Float32Array | number[]} proj
     * @param {Float32Array | number[]} inv_proj
     */
    applyPostFxToRT(input_rt_id, output_rt_id, depth_rt_id, normal_rt_id, kind, time, p2x, p2y, p2z, p2w, p3x, p3y, p3z, p3w, cam_near, cam_far, kernel_radius, kernel_size, proj, inv_proj) {
        const val3 = +input_rt_id;
        const val4 = +output_rt_id;
        const val5 = +depth_rt_id;
        const val6 = +normal_rt_id;
        const val7 = +kind;
        const val8 = +time;
        const val9 = +p2x;
        const val10 = +p2y;
        const val11 = +p2z;
        const val12 = +p2w;
        const val13 = +p3x;
        const val14 = +p3y;
        const val15 = +p3z;
        const val16 = +p3w;
        const val17 = +cam_near;
        const val18 = +cam_far;
        const val19 = +kernel_radius;
        const val20 = +kernel_size;
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passArrayF32ToWasm0(proj, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF32ToWasm0(inv_proj, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 4, 4); }
            throw e;
        }
        wasm.webrenderer_applyPostFxToRT(this.__wbg_ptr, val3, val4, val5, val6, val7, val8, val9, val10, val11, val12, val13, val14, val15, val16, val17, val18, val19, val20, ptr0, len0, ptr1, len1);
    }
    /**
     * Apply a post-fx pass: read input render target, write to canvas.
     * `kind`: 0=copy … 11=ssao, 12=ssr, 13=ssao-blur, 14=ssao-composite.
     * `depth_rt_id` / `normal_rt_id`: optional prepass RTs (0 = fallback).
     * For SSAO (kind 11), pass camera near/far, kernel size, and projection
     * matrices via the trailing arguments.
     * @param {number} input_rt_id
     * @param {number} depth_rt_id
     * @param {number} normal_rt_id
     * @param {number} kind
     * @param {number} time
     * @param {number} p2x
     * @param {number} p2y
     * @param {number} p2z
     * @param {number} p2w
     * @param {number} p3x
     * @param {number} p3y
     * @param {number} p3z
     * @param {number} p3w
     * @param {number} additive
     * @param {number} cam_near
     * @param {number} cam_far
     * @param {number} kernel_radius
     * @param {number} kernel_size
     * @param {Float32Array | number[]} proj
     * @param {Float32Array | number[]} inv_proj
     */
    applyPostFx(input_rt_id, depth_rt_id, normal_rt_id, kind, time, p2x, p2y, p2z, p2w, p3x, p3y, p3z, p3w, additive, cam_near, cam_far, kernel_radius, kernel_size, proj, inv_proj) {
        const val3 = +input_rt_id;
        const val4 = +depth_rt_id;
        const val5 = +normal_rt_id;
        const val6 = +kind;
        const val7 = +time;
        const val8 = +p2x;
        const val9 = +p2y;
        const val10 = +p2z;
        const val11 = +p2w;
        const val12 = +p3x;
        const val13 = +p3y;
        const val14 = +p3z;
        const val15 = +p3w;
        const val16 = +additive;
        const val17 = +cam_near;
        const val18 = +cam_far;
        const val19 = +kernel_radius;
        const val20 = +kernel_size;
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passArrayF32ToWasm0(proj, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF32ToWasm0(inv_proj, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 4, 4); }
            throw e;
        }
        wasm.webrenderer_applyPostFx(this.__wbg_ptr, val3, val4, val5, val6, val7, val8, val9, val10, val11, val12, val13, val14, val15, val16, val17, val18, val19, val20, ptr0, len0, ptr1, len1);
    }
    /**
     * Which backend this renderer got: `"webgpu"`, `"gl"`, or the backend's
     * own name on other targets.
     *
     * Worth asking. On `"gl"` — WebGL2 — there is no compute stage, so bloom,
     * ambient occlusion and the packed post chain switch themselves off. They
     * do it quietly, because the alternative is refusing to draw at all, and
     * without this there is no way to tell that from a scene that simply has
     * no bloom in it.
     * @returns {string}
     */
    backend() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webrenderer_backend(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Present tightly-packed RGBA8 bytes (top-first rows) to the canvas surface.
     * @param {Uint8Array | number[]} data
     * @param {number} width
     * @param {number} height
     */
    blitRgba8ToCanvas(data, width, height) {
        const val2 = +width;
        const val3 = +height;
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webrenderer_blitRgba8ToCanvas(this.__wbg_ptr, ptr0, len0, val2, val3);
    }
    /**
     * `[bytes kept, uploads served]` by the buffer pool.
     * @returns {Float64Array}
     */
    bufferPoolStats() {
        const ret = wasm.webrenderer_bufferPoolStats(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * How many geometries currently have GPU buffers. A removed mesh's goes
     * once nothing has drawn it for the cache's retention
     * (`Renderer::set_cache_retention`).
     * Bytes of GPU vertex and index buffers the cached meshes take.
     * @returns {number}
     */
    cachedGeometryBytes() {
        const ret = wasm.webrenderer_cachedGeometryBytes(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    cachedGeometryCount() {
        const ret = wasm.webrenderer_cachedGeometryCount(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * How many textures currently have GPU copies.
     * @returns {number}
     */
    cachedTextureCount() {
        const ret = wasm.webrenderer_cachedTextureCount(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * three.js `renderer.clear()` for colour — the same colour handling as
     * `scene.setBackground` — only inside the scissor while the scissor test
     * is on. Clears the active render target if one is set.
     * @param {WebColor} color
     * @param {number} alpha
     */
    clear(color, alpha) {
        _assertClass(color, WebColor);
        wasm.webrenderer_clear(this.__wbg_ptr, color.__wbg_ptr, alpha);
    }
    /**
     * three.js `renderer.compile(scene, camera)`: build the scene's
     * pipelines and upload its geometry and textures now, off screen — see
     * [`Renderer::compile`](crate::Renderer::compile).
     * @param {WebScene} scene
     * @param {WebCamera} camera
     */
    compile(scene, camera) {
        _assertClass(scene, WebScene);
        _assertClass(camera, WebCamera);
        wasm.webrenderer_compile(this.__wbg_ptr, scene.__wbg_ptr, camera.__wbg_ptr);
    }
    /**
     * New meshes the last render left for a later one under the upload budget.
     * @returns {number}
     */
    get deferredUploads() {
        const ret = wasm.webrenderer_deferredUploads(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * `[main pass, shadow passes]`, GPU ms on the GPU's own clock
     * (`Renderer::gpu_frame_ms`, `gpu_shadow_ms`): a few frames old, 0 with
     * [`setGpuTiming`](Self::set_gpu_timing) off, until one lands, and always
     * on WebGL2, which has no timestamp queries. What a
     * page times itself — submit to `onSubmittedWorkDone` — is the browser's
     * delivery as much as the GPU's work: a frame (~17 ms) in Firefox,
     * whatever the GPU did.
     * @returns {Float64Array}
     */
    gpuTimings() {
        const ret = wasm.webrenderer_gpuTimings(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * Whether the last render was multisampled — MSAA asked for is not
     * always delivered (see `Renderer::last_frame_multisampled`).
     * @returns {boolean}
     */
    get lastFrameMultisampled() {
        const ret = wasm.webrenderer_lastFrameMultisampled(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The MSAA sample count `setMsaa` settled on: 1 (off) or 4.
     * @returns {number}
     */
    msaa() {
        const ret = wasm.webrenderer_msaa(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * [`new`](Self::new) with the pipelines built on first use instead of in
     * the constructor, which returns much sooner. Call
     * [`warm_up`](Self::warm_up) and await its `run()` while a loading state
     * shows, or the first frames stall as the browser compiles.
     * @param {HTMLCanvasElement} canvas
     * @returns {Promise<WebRenderer>}
     */
    static newLazy(canvas) {
        const ret = wasm.webrenderer_newLazy(canvas);
        return ret;
    }
    /**
     * [`new`](Self::new) on an `OffscreenCanvas` — in a Worker, from
     * `canvas.transferControlToOffscreen()`, so the page's own thread does
     * none of the rendering. WebGPU where the worker has it, WebGL2
     * otherwise. Size it with [`set_size`](Self::set_size): a worker has no
     * layout to read one from.
     * @param {OffscreenCanvas} canvas
     * @returns {Promise<WebRenderer>}
     */
    static newOffscreen(canvas) {
        const ret = wasm.webrenderer_newOffscreen(canvas);
        return ret;
    }
    /**
     * [`new`](Self::new) with the choices made explicit: `canvas` is an
     * `HTMLCanvasElement` or an `OffscreenCanvas` (in a worker); `backend`
     * is `"auto"` (WebGPU, else WebGL2 where the build has it), `"webgpu"`
     * or `"webgl2"`; `lazy` as [`newLazy`](Self::new_lazy).
     *
     * `"webgl2"` is how a page picks the fallback on a browser that has
     * WebGPU — for a test, or a device whose WebGPU misbehaves — without
     * hiding `navigator.gpu`.
     * @param {any} canvas
     * @param {string | null | undefined} backend
     * @param {boolean} lazy
     * @returns {Promise<WebRenderer>}
     */
    static newWith(canvas, backend, lazy) {
        const val2 = +lazy;
        var ptr0 = isLikeNone(backend) ? 0 : passStringToWasm0(backend, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len0 = WASM_VECTOR_LEN;
        const ret = wasm.webrenderer_newWith(canvas, ptr0, len0, val2);
        return ret;
    }
    /**
     * Async factory. Pass an HTMLCanvasElement and the renderer attaches to it.
     * @param {HTMLCanvasElement} canvas
     * @returns {Promise<WebRenderer>}
     */
    static new(canvas) {
        const ret = wasm.webrenderer_new(canvas);
        return ret;
    }
    /**
     * Async readback of a half-float render target (raw RGBA16F bytes).
     * @param {number} target_id
     * @param {number} x
     * @param {number} y
     * @param {number} w
     * @param {number} h
     * @returns {Promise<any>}
     */
    readRenderTargetF16(target_id, x, y, w, h) {
        const ret = wasm.webrenderer_readRenderTargetF16(this.__wbg_ptr, target_id, x, y, w, h);
        return ret;
    }
    /**
     * Read pixels from a render target. Returns a Promise<Uint8Array> of RGBA
     * bytes in row-major order (4 bytes per pixel). The copy is encoded into
     * a staging buffer; the buffer is mapped asynchronously and the bytes
     * returned to JS once the GPU has finished.
     * @param {number} target_id
     * @param {number} x
     * @param {number} y
     * @param {number} w
     * @param {number} h
     * @returns {Promise<any>}
     */
    readRenderTargetPixels(target_id, x, y, w, h) {
        const ret = wasm.webrenderer_readRenderTargetPixels(this.__wbg_ptr, target_id, x, y, w, h);
        return ret;
    }
    /**
     * Hand a replaced geometry's GPU buffers to the buffer pool, for the
     * next upload of about its size (see `Renderer::recycle_geometry`).
     * @param {WebGeometry} geom
     */
    recycleGeometry(geom) {
        _assertClass(geom, WebGeometry);
        wasm.webrenderer_recycleGeometry(this.__wbg_ptr, geom.__wbg_ptr);
    }
    /**
     * Drop a geometry's GPU buffers now: three.js `geometry.dispose()`.
     * @param {WebGeometry} geom
     */
    releaseGeometry(geom) {
        _assertClass(geom, WebGeometry);
        wasm.webrenderer_releaseGeometry(this.__wbg_ptr, geom.__wbg_ptr);
    }
    /**
     * Drop a texture's GPU copy now, by its `textureId`: three.js
     * `texture.dispose()`, for a `WebTexture` or a `WebDataTexture` alike.
     * @param {number} id
     */
    releaseTextureId(id) {
        wasm.webrenderer_releaseTextureId(this.__wbg_ptr, id);
    }
    /**
     * Build a Texture that samples from the given render target's color view.
     * Used to chain post-processing passes: render scene into RT, then use
     * that RT as a material map on a fullscreen quad mesh.
     * @param {WebRenderTarget} rt
     * @returns {WebTexture}
     */
    renderTargetTexture(rt) {
        _assertClass(rt, WebRenderTarget);
        const ret = wasm.webrenderer_renderTargetTexture(this.__wbg_ptr, rt.__wbg_ptr);
        return WebTexture.__wrap(ret);
    }
    /**
     * Render one face of a cube render target. CubeCamera.update() calls
     * this six times with face indices 0..6 and the matching face camera.
     * @param {WebScene} scene
     * @param {WebCamera} camera
     * @param {WebCubeRenderTarget} target
     * @param {number} face
     */
    renderToCubeFace(scene, camera, target, face) {
        _assertClass(scene, WebScene);
        _assertClass(camera, WebCamera);
        _assertClass(target, WebCubeRenderTarget);
        wasm.webrenderer_renderToCubeFace(this.__wbg_ptr, scene.__wbg_ptr, camera.__wbg_ptr, target.__wbg_ptr, face);
    }
    /**
     * @param {WebScene} scene
     * @param {WebCamera} camera
     */
    render(scene, camera) {
        _assertClass(scene, WebScene);
        _assertClass(camera, WebCamera);
        wasm.webrenderer_render(this.__wbg_ptr, scene.__wbg_ptr, camera.__wbg_ptr);
    }
    /**
     * Back to the whole canvas (or render target).
     */
    resetViewport() {
        wasm.webrenderer_resetViewport(this.__wbg_ptr);
    }
    /**
     * One antialiasing setting for the canvas, as `Window::set_antialias`
     * takes it natively: `'off'`, `'fast'` (4× MSAA), or `'high'` (4× MSAA
     * with temporal AA, which settles shading over frames while the view
     * holds still). A canvas draws straight to its surface, so there is no
     * supersampling or still-frame averaging to offer. Anything else is
     * refused with `false`.
     * @param {string} level
     * @returns {boolean}
     */
    setAntialias(level) {
        const ptr0 = passStringToWasm0(level, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webrenderer_setAntialias(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * three.js `autoClear`: false keeps the colour already on the canvas.
     * @param {boolean} enabled
     */
    setAutoClear(enabled) {
        wasm.webrenderer_setAutoClear(this.__wbg_ptr, enabled);
    }
    /**
     * Bytes the buffer pool may keep (default 64 MiB); 0 turns it off.
     * @param {number} bytes
     */
    setBufferPoolBytes(bytes) {
        wasm.webrenderer_setBufferPoolBytes(this.__wbg_ptr, bytes);
    }
    /**
     * @param {Float32Array | number[]} data
     * @param {number} size
     */
    setGlitchDisp(data, size) {
        const val2 = +size;
        const ptr0 = passArrayF32ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webrenderer_setGlitchDisp(this.__wbg_ptr, ptr0, len0, val2);
    }
    /**
     * Measure GPU time for [`gpu_timings`](Self::gpu_timings) — see
     * [`Renderer::set_gpu_timing`](crate::Renderer::set_gpu_timing). Off by
     * default.
     * @param {boolean} on
     */
    setGpuTiming(on) {
        wasm.webrenderer_setGpuTiming(this.__wbg_ptr, on);
    }
    /**
     * @param {number} samples
     */
    setMsaa(samples) {
        wasm.webrenderer_setMsaa(this.__wbg_ptr, samples);
    }
    /**
     * Scale for viewport/scissor rectangles only (three.js `setPixelRatio`);
     * `setSize` still takes device pixels.
     * @param {number} ratio
     */
    setPixelRatio(ratio) {
        wasm.webrenderer_setPixelRatio(this.__wbg_ptr, ratio);
    }
    /**
     * threers's reflective transparency on Standard and Physical — see
     * [`Renderer::set_reflective_transparency`](crate::Renderer::set_reflective_transparency).
     * Off by default, as three.js renders.
     * @param {boolean} on
     */
    setReflectiveTransparency(on) {
        wasm.webrenderer_setReflectiveTransparency(this.__wbg_ptr, on);
    }
    /**
     * How many layers overlapping refraction glass composites in
     * (`Renderer::set_refraction_layers`).
     * @param {number} layers
     */
    setRefractionLayers(layers) {
        wasm.webrenderer_setRefractionLayers(this.__wbg_ptr, layers);
    }
    /**
     * Set the active render target by id. When non-zero, `render()` draws
     * into the target's offscreen texture; pass 0 to restore canvas rendering.
     * We pass the id (not the WebRenderTarget instance) so the JS-side
     * wrapper isn't moved into Rust ownership and remains usable for
     * subsequent calls like `readRenderTargetPixels`.
     * @param {number} target_id
     */
    setRenderTarget(target_id) {
        wasm.webrenderer_setRenderTarget(this.__wbg_ptr, target_id);
    }
    /**
     * Reversed depth for the view — see
     * [`Renderer::set_reversed_z`](crate::Renderer::set_reversed_z). For a
     * globe or anything spanning kilometres with a near plane of metres; off
     * by default.
     * @param {boolean} on
     */
    setReversedZ(on) {
        wasm.webrenderer_setReversedZ(this.__wbg_ptr, on);
    }
    /**
     * three.js `setScissorTest`. On, each render clears and draws only inside
     * the scissor — several renders per animation frame then share the canvas
     * (on WebGPU the canvas texture is the same for the whole frame; on
     * WebGL2 the draws accumulate in an offscreen buffer — see
     * `gl_back_buffer`).
     * @param {boolean} enabled
     */
    setScissorTest(enabled) {
        wasm.webrenderer_setScissorTest(this.__wbg_ptr, enabled);
    }
    /**
     * three.js `setScissor(x, y, width, height)`; same coordinates as
     * `setViewport`, used while `setScissorTest(true)`.
     * @param {number} x
     * @param {number} y
     * @param {number} width
     * @param {number} height
     */
    setScissor(x, y, width, height) {
        wasm.webrenderer_setScissor(this.__wbg_ptr, x, y, width, height);
    }
    /**
     * three.js `renderer.shadowMap.type`: 0 `BasicShadowMap`, 1
     * `PCFShadowMap` (the default), 2 `PCFSoftShadowMap`, 3 `VSMShadowMap` —
     * drawn here as percentage-closer soft shadows, whose edge softens with
     * distance from the caster as a variance map's does.
     * @param {number} kind
     */
    setShadowType(kind) {
        wasm.webrenderer_setShadowType(this.__wbg_ptr, kind);
    }
    /**
     * @param {number} w
     * @param {number} h
     */
    setSize(w, h) {
        wasm.webrenderer_setSize(this.__wbg_ptr, w, h);
    }
    /**
     * Geometric specular antialiasing on Standard and Physical materials, in
     * place of three.js's `geometryRoughness` — see
     * [`Renderer::set_specular_antialiasing`](crate::Renderer::set_specular_antialiasing).
     * Off by default, as three.js renders.
     * @param {boolean} on
     */
    setSpecularAntialiasing(on) {
        wasm.webrenderer_setSpecularAntialiasing(this.__wbg_ptr, on);
    }
    /**
     * Upload SSAO hemisphere kernel (96 floats: 32×vec3, padded to vec4 on GPU).
     * @param {Float32Array | number[]} kernel
     */
    setSsaoKernel(kernel) {
        const ptr0 = passArrayF32ToWasm0(kernel, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webrenderer_setSsaoKernel(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * Upload 4×4 SSAO rotation noise (16 floats, R32Float texture).
     * @param {Float32Array | number[]} noise
     */
    setSsaoNoise(noise) {
        const ptr0 = passArrayF32ToWasm0(noise, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webrenderer_setSsaoNoise(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * How strongly `'high'` smooths: the history's weight (0.9 by default)
     * and the jitter's span in pixels (1 by default).
     * @param {number} feedback
     * @param {number} jitter
     */
    setTaaStrength(feedback, jitter) {
        wasm.webrenderer_setTaaStrength(this.__wbg_ptr, feedback, jitter);
    }
    /**
     * Enable hardware MSAA on the direct-to-canvas pass. `samples <= 1` = off,
     * else 4×. Only the opaque forward pass is multisampled — render targets,
     * shadows, and glass/OIT/refraction scenes stay single-sampled.
     * three.js `renderer.toneMapping` / `renderer.toneMappingExposure`.
     *
     * Takes three.js's numeric constants: `0` NoToneMapping, `1` Linear,
     * `4` ACESFilmic. Anything else falls back to linear, which is closer to
     * the intent than clipping.
     * @param {number} mode
     * @param {number} exposure
     */
    setToneMapping(mode, exposure) {
        wasm.webrenderer_setToneMapping(this.__wbg_ptr, mode, exposure);
    }
    /**
     * Bytes of new geometry one render may upload, or `undefined` for no
     * limit — see [`Renderer::set_upload_budget`](crate::Renderer::set_upload_budget).
     * @param {number | null} [bytes]
     */
    setUploadBudget(bytes) {
        wasm.webrenderer_setUploadBudget(this.__wbg_ptr, !isLikeNone(bytes), isLikeNone(bytes) ? 0 : bytes);
    }
    /**
     * three.js `setViewport(x, y, width, height)`: bottom-left origin, in
     * pixels scaled by `setPixelRatio`. See `Renderer::set_viewport`.
     * @param {number} x
     * @param {number} y
     * @param {number} width
     * @param {number} height
     */
    setViewport(x, y, width, height) {
        wasm.webrenderer_setViewport(this.__wbg_ptr, x, y, width, height);
    }
    /**
     * @param {boolean} on
     */
    set shadowMapAutoUpdate(on) {
        wasm.webrenderer_set_shadowMapAutoUpdate(this.__wbg_ptr, on);
    }
    /**
     * @param {boolean} on
     */
    set shadowMapNeedsUpdate(on) {
        wasm.webrenderer_set_shadowMapNeedsUpdate(this.__wbg_ptr, on);
    }
    /**
     * three.js `renderer.shadowMap.autoUpdate`: on (default), every render
     * redraws the shadow maps; off, only a render after
     * `shadowMapNeedsUpdate = true` does. See `renderer::ShadowMap`.
     * @returns {boolean}
     */
    get shadowMapAutoUpdate() {
        const ret = wasm.webrenderer_shadowMapAutoUpdate(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * three.js `renderer.shadowMap.needsUpdate`, consumed by the next render
     * that draws the maps.
     * @returns {boolean}
     */
    get shadowMapNeedsUpdate() {
        const ret = wasm.webrenderer_shadowMapNeedsUpdate(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The filter `setShadowType` set, as three.js's number.
     * @returns {number}
     */
    get shadowType() {
        const ret = wasm.webrenderer_shadowType(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Whether this device can run compute passes.
     *
     * False on WebGL2, and the reason the compute-backed effects are
     * unavailable there.
     * @returns {boolean}
     */
    supportsCompute() {
        const ret = wasm.webrenderer_supportsCompute(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {number | undefined}
     */
    get uploadBudget() {
        const ret = wasm.webrenderer_uploadBudget(this.__wbg_ptr);
        return ret[0] === 0 ? undefined : ret[1];
    }
    /**
     * The pipelines a lazy renderer has not built yet, as a job. Awaiting
     * its `run()` builds them and reports validation errors (a browser
     * cannot block on them). Empty for an eager renderer.
     * @returns {WebWarmup}
     */
    warmUp() {
        const ret = wasm.webrenderer_warmUp(this.__wbg_ptr);
        return WebWarmup.__wrap(ret);
    }
}
if (Symbol.dispose) WebRenderer.prototype[Symbol.dispose] = WebRenderer.prototype.free;

/**
 * JS-visible scene wrapper. Returns a `Mesh` handle from `add(mesh)` so JS
 * can keep a reference for subsequent transform updates.
 */
export class WebScene {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebSceneFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webscene_free(ptr, 0);
    }
    /**
     * Grow shell fur (`threers::fur`) on a geometry; returns its handle.
     * The strand grid is fitted to the geometry's UVs.
     * @param {WebGeometry} geom
     * @param {WebFurMaterial} fur
     * @returns {WebObjectHandle}
     */
    addFur(geom, fur) {
        _assertClass(geom, WebGeometry);
        _assertClass(fur, WebFurMaterial);
        const ret = wasm.webscene_addFur(this.__wbg_ptr, geom.__wbg_ptr, fur.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * Add an empty Group node (Object3D with no kind). Returns its handle so
     * children can be parented under it via `addMeshTo` / `addGroupTo`.
     * @returns {WebObjectHandle}
     */
    addGroup() {
        const ret = wasm.webscene_addGroup(this.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * Grow strand hair (`threers::fur::strands`) on a geometry: `count`
     * strands of `segments` pieces, ribbons `width` wide at the root, shaded
     * and animated (by `stepFur`) as `fur` says. Returns its handle.
     * `shadowStrands` (default 0.25) is the share of strands that cast
     * shadows, 0 for none; the object casts them from shadow-casting lights.
     * @param {WebGeometry} geom
     * @param {WebFurMaterial} fur
     * @param {number} count
     * @param {number} segments
     * @param {number} width
     * @param {number | null} [shadow_strands]
     * @returns {WebObjectHandle}
     */
    addHair(geom, fur, count, segments, width, shadow_strands) {
        _assertClass(geom, WebGeometry);
        _assertClass(fur, WebFurMaterial);
        const ret = wasm.webscene_addHair(this.__wbg_ptr, geom.__wbg_ptr, fur.__wbg_ptr, count, segments, width, isLikeNone(shadow_strands) ? Number.MAX_SAFE_INTEGER : Math.fround(shadow_strands));
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * Add a helper as a scene-graph child (returns its handle for later removal).
     * @param {WebAxesHelper | null} [axes]
     * @param {WebGridHelper | null} [grid]
     * @returns {WebObjectHandle}
     */
    addHelper(axes, grid) {
        let ptr0 = 0, ptr1 = 0;
        try {
            if (!isLikeNone(axes)) {
                _assertClass(axes, WebAxesHelper);
                ptr0 = axes.__destroy_into_raw();
            }
            if (!isLikeNone(grid)) {
                _assertClass(grid, WebGridHelper);
                ptr1 = grid.__destroy_into_raw();
            }
        } catch (e) {
            if (ptr1) wasm.__wbg_webgridhelper_free(ptr1, 1);
            if (ptr0) wasm.__wbg_webaxeshelper_free(ptr0, 1);
            throw e;
        }
        const ret = wasm.webscene_addHelper(this.__wbg_ptr, ptr0, ptr1);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * Add an InstancedMesh — a geometry rendered N times with per-instance
     * transforms, each entry is a column-major mat4 packed as 16 f32s.
     * @param {WebGeometry} geom
     * @param {WebMaterial} mat
     * @param {Float32Array | number[]} transforms
     * @returns {WebObjectHandle}
     */
    addInstancedMesh(geom, mat, transforms) {
        _assertClass(geom, WebGeometry);
        _assertClass(mat, WebMaterial);
        const ptr0 = passArrayF32ToWasm0(transforms, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webscene_addInstancedMesh(this.__wbg_ptr, geom.__wbg_ptr, mat.__wbg_ptr, ptr0, len0);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * Add a light source.
     * @param {WebLight} light
     * @returns {WebObjectHandle}
     */
    addLight(light) {
        _assertClass(light, WebLight);
        const ret = wasm.webscene_addLight(this.__wbg_ptr, light.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * Add a LineSegments primitive (geometry interpreted as line-list).
     * @param {WebBufferGeometry} geom
     * @param {WebMaterial} mat
     * @returns {WebObjectHandle}
     */
    addLineSegments(geom, mat) {
        _assertClass(geom, WebBufferGeometry);
        _assertClass(mat, WebMaterial);
        const ret = wasm.webscene_addLineSegments(this.__wbg_ptr, geom.__wbg_ptr, mat.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * Add a mesh under the given parent (a Group's handle). Returns the
     * mesh's own handle for further transform updates.
     * @param {WebObjectHandle} parent
     * @param {WebMesh} mesh
     * @returns {WebObjectHandle}
     */
    addMeshTo(parent, mesh) {
        _assertClass(parent, WebObjectHandle);
        _assertClass(mesh, WebMesh);
        const ret = wasm.webscene_addMeshTo(this.__wbg_ptr, parent.__wbg_ptr, mesh.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * Add a generic Object3D (group, helper, etc.) to the scene.
     * @param {WebObject3D} obj
     * @returns {WebObjectHandle}
     */
    addObject(obj) {
        _assertClass(obj, WebObject3D);
        const ret = wasm.webscene_addObject(this.__wbg_ptr, obj.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * Add `system` to the scene, run by `stepParticles`. Its emitters are
     * placed relative to its object: move the object and they follow.
     * (The system is copied; later changes to it do not reach the scene.)
     * @param {WebParticleSystem} system
     * @returns {WebObjectHandle}
     */
    addParticles(system) {
        _assertClass(system, WebParticleSystem);
        const ret = wasm.webscene_addParticles(this.__wbg_ptr, system.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * Add a Points primitive (geometry interpreted as point-list).
     * @param {WebBufferGeometry} geom
     * @param {WebMaterial} mat
     * @returns {WebObjectHandle}
     */
    addPoints(geom, mat) {
        _assertClass(geom, WebBufferGeometry);
        _assertClass(mat, WebMaterial);
        const ret = wasm.webscene_addPoints(this.__wbg_ptr, geom.__wbg_ptr, mat.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * `createSandBed`, added to the scene's root.
     * @param {number} cx
     * @param {number} cz
     * @param {number} sx
     * @param {number} sz
     * @param {number} resolution
     * @param {number} cast_from
     * @returns {WebObjectHandle}
     */
    addSandBed(cx, cz, sx, sz, resolution, cast_from) {
        const ret = wasm.webscene_addSandBed(this.__wbg_ptr, cx, cz, sx, sz, resolution, cast_from);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * Add a SkinnedMesh. We default the skeleton to `bone_count` identity
     * transforms — the mesh renders as a regular Mesh until bone matrices
     * get updated (a hook can be added later to drive bones each frame).
     * @param {WebGeometry} geom
     * @param {WebMaterial} mat
     * @param {number} bone_count
     * @returns {WebObjectHandle}
     */
    addSkinnedMesh(geom, mat, bone_count) {
        _assertClass(geom, WebGeometry);
        _assertClass(mat, WebMaterial);
        const ret = wasm.webscene_addSkinnedMesh(this.__wbg_ptr, geom.__wbg_ptr, mat.__wbg_ptr, bone_count);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * `createSnowCover`, added to the scene's root.
     * @param {number} cx
     * @param {number} cz
     * @param {number} sx
     * @param {number} sz
     * @param {number} resolution
     * @param {number} cast_from
     * @returns {WebObjectHandle}
     */
    addSnowCover(cx, cz, sx, sz, resolution, cast_from) {
        const ret = wasm.webscene_addSnowCover(this.__wbg_ptr, cx, cz, sx, sz, resolution, cast_from);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * Add a Sprite (billboard) at the scene root. The renderer expands the
     * material into a camera-facing quad on the fly.
     * @param {WebMaterial} mat
     * @returns {WebObjectHandle}
     */
    addSprite(mat) {
        _assertClass(mat, WebMaterial);
        const ret = wasm.webscene_addSprite(this.__wbg_ptr, mat.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * Add a mesh to the scene. Returns its `ObjectId` (wrapped as `WebObjectHandle`).
     * @param {WebMesh} mesh
     * @returns {WebObjectHandle}
     */
    add(mesh) {
        _assertClass(mesh, WebMesh);
        const ret = wasm.webscene_add(this.__wbg_ptr, mesh.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * Move `node` — the node itself, with its geometry, materials and all —
     * out of `from` (another scene's graph) into this one, detached; its
     * children stay in `from`, parentless, until they are moved in turn.
     * The handle here, or `undefined` for `from`'s root or a missing node.
     *
     * The shim moves an object's node this way when the object goes from one
     * graph to another (the hidden graph to a `Scene`, one `Scene` to
     * another), so a node the glTF loader built stays the node that object
     * is drawn by.
     * @param {WebScene} from
     * @param {WebObjectHandle} node
     * @returns {WebObjectHandle | undefined}
     */
    adoptNode(from, node) {
        _assertClass(from, WebScene);
        _assertClass(node, WebObjectHandle);
        const ret = wasm.webscene_adoptNode(this.__wbg_ptr, from.__wbg_ptr, node.__wbg_ptr);
        return ret === 0 ? undefined : WebObjectHandle.__wrap(ret);
    }
    /**
     * three.js `applyMatrix4(m)` (column-major).
     * @param {WebObjectHandle} handle
     * @param {Float32Array | number[]} elements
     */
    applyMatrix4(handle, elements) {
        _assertClass(handle, WebObjectHandle);
        const ptr0 = passArrayF32ToWasm0(elements, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_applyMatrix4(this.__wbg_ptr, handle.__wbg_ptr, ptr0, len0);
    }
    /**
     * `slabs` of Werner's slab moves over a sand bed now, toward
     * `direction`: a sheet shaped into dunes before it is first drawn.
     * @param {WebObjectHandle} bed
     * @param {string} direction
     * @param {number} slabs
     */
    blowSand(bed, direction, slabs) {
        _assertClass(bed, WebObjectHandle);
        const val2 = +slabs;
        const ptr0 = passStringToWasm0(direction, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_blowSand(this.__wbg_ptr, bed.__wbg_ptr, ptr0, len0, val2);
    }
    /**
     * `count` particles from a system's first emitter, now.
     * @param {WebObjectHandle} particles
     * @param {number} count
     */
    burstParticles(particles, count) {
        _assertClass(particles, WebObjectHandle);
        wasm.webscene_burstParticles(this.__wbg_ptr, particles.__wbg_ptr, count);
    }
    /**
     * The parts under a candle's node (`createCandle`), as node ids: the
     * page keeps them among the node's children.
     * @param {WebObjectHandle} node
     * @returns {Float64Array}
     */
    candleParts(node) {
        _assertClass(node, WebObjectHandle);
        const ret = wasm.webscene_candleParts(this.__wbg_ptr, node.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * three.js `scene.environment = null`: no environment at all, cube map
     * or cube render target.
     */
    clearEnvironment() {
        wasm.webscene_clearEnvironment(this.__wbg_ptr);
    }
    /**
     * three.js `mesh.material = [a, b, …]`: clears the array. Follow with
     * `pushMeshMaterial` per entry. An empty array makes the mesh a
     * one-material mesh again.
     * @param {WebObjectHandle} handle
     */
    clearMeshMaterials(handle) {
        _assertClass(handle, WebObjectHandle);
        wasm.webscene_clearMeshMaterials(this.__wbg_ptr, handle.__wbg_ptr);
    }
    /**
     * Drop every morph attribute of a mesh's geometry.
     * @param {WebObjectHandle} handle
     */
    clearMorphAttributes(handle) {
        _assertClass(handle, WebObjectHandle);
        wasm.webscene_clearMorphAttributes(this.__wbg_ptr, handle.__wbg_ptr);
    }
    /**
     * A mesh's material array (three.js `mesh.material = [a, b, …]`) cleared
     * — follow with `pushNodeMaterial` per entry. Mesh, SkinnedMesh and
     * InstancedMesh.
     * @param {WebObjectHandle} node
     */
    clearNodeMaterials(node) {
        _assertClass(node, WebObjectHandle);
        wasm.webscene_clearNodeMaterials(this.__wbg_ptr, node.__wbg_ptr);
    }
    /**
     * Remove the scene's probe volume.
     */
    clearProbeVolume() {
        wasm.webscene_clearProbeVolume(this.__wbg_ptr);
    }
    /**
     * A new detached `AxesHelper` node, a copy of the helper's lines.
     * @param {WebAxesHelper} helper
     * @returns {WebObjectHandle}
     */
    createAxesHelper(helper) {
        _assertClass(helper, WebAxesHelper);
        const ret = wasm.webscene_createAxesHelper(this.__wbg_ptr, helper.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * A candle (`threers::extras::candle`): a new detached node whose
     * children are its wax, wick, flame and light — see `candleParts` —
     * flickered by `stepCandles`. `realistic` picks the volumetric flame;
     * sizes are metres, `wax` a hex colour; `cast_shadow` whether its light
     * casts shadows.
     * @param {boolean} realistic
     * @param {number} height
     * @param {number} radius
     * @param {number} wax
     * @param {number} flame_height
     * @param {number} light_intensity
     * @param {number} steps
     * @param {number} seed
     * @param {boolean} cast_shadow
     * @returns {WebObjectHandle}
     */
    createCandle(realistic, height, radius, wax, flame_height, light_intensity, steps, seed, cast_shadow) {
        const ret = wasm.webscene_createCandle(this.__wbg_ptr, realistic, height, radius, wax, flame_height, light_intensity, steps, seed, cast_shadow);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * A desert sky dome `radius` metres across for the time of day `name`
     * (`"dawn"`, `"day"`, `"sunset"`, `"night"`): keep it on the camera.
     * A detached object, for the shim's scene mirror.
     * @param {string} name
     * @param {number} radius
     * @returns {WebObjectHandle}
     */
    createDesertSky(name, radius) {
        const val2 = +radius;
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webscene_createDesertSky(this.__wbg_ptr, ptr0, len0, val2);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * A new detached shell-fur object (`threers::fur`) grown on `geom`,
     * animated by `stepFur`.
     * @param {WebGeometry} geom
     * @param {WebFurMaterial} fur
     * @returns {WebObjectHandle}
     */
    createFur(geom, fur) {
        _assertClass(geom, WebGeometry);
        _assertClass(fur, WebFurMaterial);
        const ret = wasm.webscene_createFur(this.__wbg_ptr, geom.__wbg_ptr, fur.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * A new detached `GridHelper` node.
     * @param {WebGridHelper} helper
     * @returns {WebObjectHandle}
     */
    createGridHelper(helper) {
        _assertClass(helper, WebGridHelper);
        const ret = wasm.webscene_createGridHelper(this.__wbg_ptr, helper.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * A new detached node with no geometry: three.js `Object3D`, `Bone`,
     * a camera's place in the graph — or, with `is_group`, a `Group`.
     * @param {boolean} is_group
     * @returns {WebObjectHandle}
     */
    createGroup(is_group) {
        const ret = wasm.webscene_createGroup(this.__wbg_ptr, is_group);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * A new detached strand-hair object (`threers::fur::strands`) grown on
     * `geom`, animated by `stepFur`.
     * `shadowStrands` as for `addHair`.
     * @param {WebGeometry} geom
     * @param {WebFurMaterial} fur
     * @param {number} count
     * @param {number} segments
     * @param {number} width
     * @param {number | null} [shadow_strands]
     * @returns {WebObjectHandle}
     */
    createHair(geom, fur, count, segments, width, shadow_strands) {
        _assertClass(geom, WebGeometry);
        _assertClass(fur, WebFurMaterial);
        const ret = wasm.webscene_createHair(this.__wbg_ptr, geom.__wbg_ptr, fur.__wbg_ptr, count, segments, width, isLikeNone(shadow_strands) ? Number.MAX_SAFE_INTEGER : Math.fround(shadow_strands));
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * A new detached `InstancedMesh` of `count` identity instances.
     * @param {WebGeometry} geom
     * @param {WebMaterial} mat
     * @param {number} count
     * @returns {WebObjectHandle}
     */
    createInstancedMesh(geom, mat, count) {
        _assertClass(geom, WebGeometry);
        _assertClass(mat, WebMaterial);
        const ret = wasm.webscene_createInstancedMesh(this.__wbg_ptr, geom.__wbg_ptr, mat.__wbg_ptr, count);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * A new detached light, a copy of `light` (`updateLight` re-copies).
     * @param {WebLight} light
     * @returns {WebObjectHandle}
     */
    createLight(light) {
        _assertClass(light, WebLight);
        const ret = wasm.webscene_createLight(this.__wbg_ptr, light.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * A new detached line: `mode` 0 `LineSegments`, 1 `Line`, 2 `LineLoop`.
     * @param {WebGeometry} geom
     * @param {WebMaterial} mat
     * @param {number} mode
     * @returns {WebObjectHandle}
     */
    createLine(geom, mat, mode) {
        _assertClass(geom, WebGeometry);
        _assertClass(mat, WebMaterial);
        const ret = wasm.webscene_createLine(this.__wbg_ptr, geom.__wbg_ptr, mat.__wbg_ptr, mode);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * A new detached `Mesh`.
     * @param {WebGeometry} geom
     * @param {WebMaterial} mat
     * @returns {WebObjectHandle}
     */
    createMesh(geom, mat) {
        _assertClass(geom, WebGeometry);
        _assertClass(mat, WebMaterial);
        const ret = wasm.webscene_createMesh(this.__wbg_ptr, geom.__wbg_ptr, mat.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * A new detached particle object running `system`, for the shim's
     * scene mirror.
     * @param {WebParticleSystem} system
     * @returns {WebObjectHandle}
     */
    createParticles(system) {
        _assertClass(system, WebParticleSystem);
        const ret = wasm.webscene_createParticles(this.__wbg_ptr, system.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * A new detached `Points`.
     * @param {WebGeometry} geom
     * @param {WebMaterial} mat
     * @returns {WebObjectHandle}
     */
    createPoints(geom, mat) {
        _assertClass(geom, WebGeometry);
        _assertClass(mat, WebMaterial);
        const ret = wasm.webscene_createPoints(this.__wbg_ptr, geom.__wbg_ptr, mat.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * A new detached `PolarGridHelper` node.
     * @param {WebPolarGridHelper} helper
     * @returns {WebObjectHandle}
     */
    createPolarGridHelper(helper) {
        _assertClass(helper, WebPolarGridHelper);
        const ret = wasm.webscene_createPolarGridHelper(this.__wbg_ptr, helper.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * A sand bed, as `createSnowCover`.
     * @param {number} cx
     * @param {number} cz
     * @param {number} sx
     * @param {number} sz
     * @param {number} resolution
     * @param {number} cast_from
     * @returns {WebObjectHandle}
     */
    createSandBed(cx, cz, sx, sz, resolution, cast_from) {
        const ret = wasm.webscene_createSandBed(this.__wbg_ptr, cx, cz, sx, sz, resolution, cast_from);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * A new detached strand-hair object grown on the skinned mesh
     * `skinned` and carried through its animation by `stepFur` — each strand
     * on its triangle, trailing its root on a spring. Link it as the skinned
     * mesh's child, with no transform of its own. A group if `skinned` is
     * not a skinned mesh.
     * `shadowStrands` as for `addHair`.
     * @param {WebObjectHandle} skinned
     * @param {WebFurMaterial} fur
     * @param {number} count
     * @param {number} segments
     * @param {number} width
     * @param {number | null} [shadow_strands]
     * @returns {WebObjectHandle}
     */
    createSkinnedHair(skinned, fur, count, segments, width, shadow_strands) {
        _assertClass(skinned, WebObjectHandle);
        _assertClass(fur, WebFurMaterial);
        const ret = wasm.webscene_createSkinnedHair(this.__wbg_ptr, skinned.__wbg_ptr, fur.__wbg_ptr, count, segments, width, isLikeNone(shadow_strands) ? Number.MAX_SAFE_INTEGER : Math.fround(shadow_strands));
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * A new detached `SkinnedMesh`, bound to no bones yet (`setSkeleton`).
     * The geometry's `joint` / `weight` attributes are three.js's
     * `skinIndex` / `skinWeight`.
     * @param {WebGeometry} geom
     * @param {WebMaterial} mat
     * @returns {WebObjectHandle}
     */
    createSkinnedMesh(geom, mat) {
        _assertClass(geom, WebGeometry);
        _assertClass(mat, WebMaterial);
        const ret = wasm.webscene_createSkinnedMesh(this.__wbg_ptr, geom.__wbg_ptr, mat.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * A snow cover over `sx` × `sz` metres round (`cx`, `cz`), `resolution`
     * cells along its longer side, lying on whatever is in the scene below
     * it — found at the next `stepParticles` by rays cast down from
     * `castFrom` metres. Settle snowfall on it with `settleParticles`.
     * @param {number} cx
     * @param {number} cz
     * @param {number} sx
     * @param {number} sz
     * @param {number} resolution
     * @param {number} cast_from
     * @returns {WebObjectHandle}
     */
    createSnowCover(cx, cz, sx, sz, resolution, cast_from) {
        const ret = wasm.webscene_createSnowCover(this.__wbg_ptr, cx, cz, sx, sz, resolution, cast_from);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * Sand blown off the crests of the dunes on `bed` into the wind
     * (`wx`, `wy`, `wz`, m/s), `rate` puffs a second, in colour (`r`,
     * `g`, `b`). A detached object, for the shim's scene mirror; call
     * again after reshaping the dunes.
     * @param {WebObjectHandle} bed
     * @param {number} wx
     * @param {number} wy
     * @param {number} wz
     * @param {number} rate
     * @param {number} r
     * @param {number} g
     * @param {number} b
     * @returns {WebObjectHandle}
     */
    createSpindrift(bed, wx, wy, wz, rate, r, g, b) {
        _assertClass(bed, WebObjectHandle);
        const ret = wasm.webscene_createSpindrift(this.__wbg_ptr, bed.__wbg_ptr, wx, wy, wz, rate, r, g, b);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * A new detached `Sprite`.
     * @param {WebMaterial} mat
     * @returns {WebObjectHandle}
     */
    createSprite(mat) {
        _assertClass(mat, WebMaterial);
        const ret = wasm.webscene_createSprite(this.__wbg_ptr, mat.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * GPU weather (`threers::particles::Weather`): `count` snowflakes
     * (`kind` "snow") or raindrops ("rain") filling a box `halfWidth` ×
     * `height` × `halfDepth` above `floor`, kept over the camera, blown by
     * the wind (`wx`, `wy`, `wz`). Placed in the vertex shader, so they
     * cost nothing on the CPU; they do not land. A detached object, for the
     * shim's scene mirror.
     * @param {string} kind
     * @param {number} count
     * @param {number} half_width
     * @param {number} half_depth
     * @param {number} height
     * @param {number} floor
     * @param {number} wx
     * @param {number} wy
     * @param {number} wz
     * @returns {WebObjectHandle}
     */
    createWeather(kind, count, half_width, half_depth, height, floor, wx, wy, wz) {
        const val2 = +count;
        const val3 = +half_width;
        const val4 = +half_depth;
        const val5 = +height;
        const val6 = +floor;
        const val7 = +wx;
        const val8 = +wy;
        const val9 = +wz;
        const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webscene_createWeather(this.__wbg_ptr, ptr0, len0, val2, val3, val4, val5, val6, val7, val8, val9);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * Drop a node for good; its children are left parentless.
     * @param {WebObjectHandle} node
     */
    deleteNode(node) {
        _assertClass(node, WebObjectHandle);
        wasm.webscene_deleteNode(this.__wbg_ptr, node.__wbg_ptr);
    }
    /**
     * Detach a node from its parent (it stays in the scene's arena, undrawn,
     * until re-parented or deleted).
     * @param {WebObjectHandle} node
     */
    detachNode(node) {
        _assertClass(node, WebObjectHandle);
        wasm.webscene_detachNode(this.__wbg_ptr, node.__wbg_ptr);
    }
    /**
     * Forgets a candle (its node is deleted by the page).
     * @param {WebObjectHandle} node
     */
    dropCandle(node) {
        _assertClass(node, WebObjectHandle);
        wasm.webscene_dropCandle(this.__wbg_ptr, node.__wbg_ptr);
    }
    /**
     * Diagnostic — for each light in the scene, print its world position and
     * (for spot/directional) direction, after update_world is called.
     * @returns {string}
     */
    dumpLights() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webscene_dumpLights(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * three.js `PropertyBinding.findNode(root, nodeName)` on this graph:
     * the node's id, or `undefined`. Names and uuids are the mirrored ones.
     * @param {number} root
     * @param {string | null} [node_name]
     * @returns {number | undefined}
     */
    findAnimationNode(root, node_name) {
        const val2 = +root;
        var ptr0 = isLikeNone(node_name) ? 0 : passStringToWasm0(node_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len0 = WASM_VECTOR_LEN;
        const ret = wasm.webscene_findAnimationNode(this.__wbg_ptr, val2, ptr0, len0);
        return ret[0] === 0 ? undefined : ret[1];
    }
    /**
     * The skinning palette the renderers draw with, 16 floats per bone,
     * after a world update.
     * @param {WebObjectHandle} node
     * @returns {Float32Array}
     */
    getBoneMatrices(node) {
        _assertClass(node, WebObjectHandle);
        const ret = wasm.webscene_getBoneMatrices(this.__wbg_ptr, node.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * Diagnostics: an InstancedMesh node's instance matrices, 16 per
     * instance, as the renderer draws them.
     * @param {WebObjectHandle} node
     * @returns {Float32Array}
     */
    getInstanceMatrices(node) {
        _assertClass(node, WebObjectHandle);
        const ret = wasm.webscene_getInstanceMatrices(this.__wbg_ptr, node.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * The object's local and world matrices, column-major, 32 floats —
     * after a world update.
     * @param {WebObjectHandle} handle
     * @returns {Float32Array}
     */
    getMatrices(handle) {
        _assertClass(handle, WebObjectHandle);
        const ret = wasm.webscene_getMatrices(this.__wbg_ptr, handle.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * three.js `mesh.morphTargetDictionary` as a plain object `{name: index}`.
     * @param {WebObjectHandle} handle
     * @returns {any}
     */
    getMorphTargetDictionary(handle) {
        _assertClass(handle, WebObjectHandle);
        const ret = wasm.webscene_getMorphTargetDictionary(this.__wbg_ptr, handle.__wbg_ptr);
        return ret;
    }
    /**
     * @param {WebObjectHandle} handle
     * @returns {Float32Array}
     */
    getMorphTargetInfluences(handle) {
        _assertClass(handle, WebObjectHandle);
        const ret = wasm.webscene_getMorphTargetInfluences(this.__wbg_ptr, handle.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * Find the first object whose name matches.
     * @param {string} name
     * @returns {WebObjectHandle | undefined}
     */
    getObjectByName(name) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webscene_getObjectByName(this.__wbg_ptr, ptr0, len0);
        return ret === 0 ? undefined : WebObjectHandle.__wrap(ret);
    }
    /**
     * three.js `rotation` as `[x, y, z]` in the object's order.
     * @param {WebObjectHandle} handle
     * @returns {Float32Array}
     */
    getRotationEuler(handle) {
        _assertClass(handle, WebObjectHandle);
        const ret = wasm.webscene_getRotationEuler(this.__wbg_ptr, handle.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * `[px, py, pz, qx, qy, qz, qw, sx, sy, sz]` of a node — what a control
     * that moved it wrote.
     * @param {WebObjectHandle} node
     * @returns {Float32Array}
     */
    getTRS(node) {
        _assertClass(node, WebObjectHandle);
        const ret = wasm.webscene_getTRS(this.__wbg_ptr, node.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * The node's world matrix (column-major), after a world update.
     * @param {WebObjectHandle} node
     * @returns {Float32Array}
     */
    getWorldMatrix(node) {
        _assertClass(node, WebObjectHandle);
        const ret = wasm.webscene_getWorldMatrix(this.__wbg_ptr, node.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * Get the world-space position (after parent transforms).
     * @param {WebObjectHandle} handle
     * @returns {WebVector3}
     */
    getWorldPosition(handle) {
        _assertClass(handle, WebObjectHandle);
        const ret = wasm.webscene_getWorldPosition(this.__wbg_ptr, handle.__wbg_ptr);
        return WebVector3.__wrap(ret);
    }
    /**
     * Grow strand hair on the skinned mesh `skinned` (a handle from
     * `addSkinnedMesh` or `createSkinnedMesh`), as its child, carried
     * through its animation by `stepFur`: each strand on its triangle,
     * trailing its root on a spring. `undefined` if `skinned` is not a
     * skinned mesh.
     * `shadowStrands` as for `addHair`.
     * @param {WebObjectHandle} skinned
     * @param {WebFurMaterial} fur
     * @param {number} count
     * @param {number} segments
     * @param {number} width
     * @param {number | null} [shadow_strands]
     * @returns {WebObjectHandle | undefined}
     */
    growHairOnSkinned(skinned, fur, count, segments, width, shadow_strands) {
        _assertClass(skinned, WebObjectHandle);
        _assertClass(fur, WebFurMaterial);
        const ret = wasm.webscene_growHairOnSkinned(this.__wbg_ptr, skinned.__wbg_ptr, fur.__wbg_ptr, count, segments, width, isLikeNone(shadow_strands) ? Number.MAX_SAFE_INTEGER : Math.fround(shadow_strands));
        return ret === 0 ? undefined : WebObjectHandle.__wrap(ret);
    }
    /**
     * The handle for an object id (`WebObjectHandle.id`, a hit's
     * `objectId`), or undefined when no such object is in the scene.
     * @param {number} id
     * @returns {WebObjectHandle | undefined}
     */
    handleOf(id) {
        const ret = wasm.webscene_handleOf(this.__wbg_ptr, id);
        return ret === 0 ? undefined : WebObjectHandle.__wrap(ret);
    }
    /**
     * Whether `node` is (still) in this scene's arena.
     * @param {WebObjectHandle} node
     * @returns {boolean}
     */
    hasNode(node) {
        _assertClass(node, WebObjectHandle);
        const ret = wasm.webscene_hasNode(this.__wbg_ptr, node.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * Material lying in a snow cover or sand bed, m³.
     * @param {WebObjectHandle} layer
     * @returns {number}
     */
    layerVolume(layer) {
        _assertClass(layer, WebObjectHandle);
        const ret = wasm.webscene_layerVolume(this.__wbg_ptr, layer.__wbg_ptr);
        return ret;
    }
    /**
     * Diagnostic — count lights of each kind currently in this scene.
     * @returns {string}
     */
    lightCounts() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webscene_lightCounts(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `particles` drives `light` (a point or spot light's handle): it sits
     * at the system's glowing centre with about `intensity`, flickering as
     * the system's glow comes and goes — a fire lighting what is round it.
     * @param {WebObjectHandle} particles
     * @param {WebObjectHandle} light
     * @param {number} intensity
     */
    lightParticles(particles, light, intensity) {
        _assertClass(particles, WebObjectHandle);
        _assertClass(light, WebObjectHandle);
        wasm.webscene_lightParticles(this.__wbg_ptr, particles.__wbg_ptr, light.__wbg_ptr, intensity);
    }
    /**
     * Query whether a LineSegments object's geometry has a named attribute.
     * @param {WebObjectHandle} handle
     * @param {string} name
     * @returns {boolean}
     */
    lineGeometryHasAttr(handle, name) {
        _assertClass(handle, WebObjectHandle);
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webscene_lineGeometryHasAttr(this.__wbg_ptr, handle.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * @param {WebObjectHandle} handle
     * @param {number} vert
     * @returns {number}
     */
    lineGeometryUvX(handle, vert) {
        _assertClass(handle, WebObjectHandle);
        const ret = wasm.webscene_lineGeometryUvX(this.__wbg_ptr, handle.__wbg_ptr, vert);
        return ret;
    }
    /**
     * @param {WebObjectHandle} handle
     * @returns {number}
     */
    lineMaterialDashSize(handle) {
        _assertClass(handle, WebObjectHandle);
        const ret = wasm.webscene_lineMaterialDashSize(this.__wbg_ptr, handle.__wbg_ptr);
        return ret;
    }
    /**
     * three.js `lookAt`: a light turns its -Z to the world-space target,
     * anything else its +Z, with the parent's rotation divided out.
     * @param {WebObjectHandle} handle
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    lookAt(handle, x, y, z) {
        _assertClass(handle, WebObjectHandle);
        wasm.webscene_lookAt(this.__wbg_ptr, handle.__wbg_ptr, x, y, z);
    }
    constructor() {
        const ret = wasm.webscene_new();
        this.__wbg_ptr = ret;
        WebSceneFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * three.js `geometry.computeBoundingBox()` / `computeBoundingSphere()`
     * for the geometry a node draws (`mode` 0 / 1, results as on
     * [`WebGeometry`]); for a sprite, its unit quad.
     * @param {WebObjectHandle} node
     * @param {number} mode
     * @returns {Float64Array | undefined}
     */
    nodeGeometryBounds(node, mode) {
        _assertClass(node, WebObjectHandle);
        const ret = wasm.webscene_nodeGeometryBounds(this.__wbg_ptr, node.__wbg_ptr, mode);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        }
        return v1;
    }
    /**
     * Diagnostics: a node as the scene graph has it — `kind`, `parent` (id,
     * or undefined), `children` (ids, in order), `visible`, `layers`,
     * `renderOrder`, `castShadow`, `receiveShadow`, `matrixAutoUpdate`, and
     * per kind `materials` (array length), `instances`, `instanceColors`,
     * `bones`, `morphInfluences`, `drawRange` (`[start, count]`), `groups`,
     * `lineMode`. For tests that compare the mirror with the JS graph.
     * @param {WebObjectHandle} node
     * @returns {any}
     */
    nodeInfo(node) {
        _assertClass(node, WebObjectHandle);
        const ret = wasm.webscene_nodeInfo(this.__wbg_ptr, node.__wbg_ptr);
        return ret;
    }
    /**
     * How many objects the scene arena holds (root included).
     * @returns {number}
     */
    objectCount() {
        const ret = wasm.webscene_objectCount(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Particles alive in a system.
     * @param {WebObjectHandle} particles
     * @returns {number}
     */
    particleCount(particles) {
        _assertClass(particles, WebObjectHandle);
        const ret = wasm.webscene_particleCount(this.__wbg_ptr, particles.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Append to the mesh's material array (see `clearMeshMaterials`). The
     * first entry also becomes the mesh's single-material fallback.
     * @param {WebObjectHandle} handle
     * @param {WebMaterial} mat
     */
    pushMeshMaterial(handle, mat) {
        _assertClass(handle, WebObjectHandle);
        _assertClass(mat, WebMaterial);
        wasm.webscene_pushMeshMaterial(this.__wbg_ptr, handle.__wbg_ptr, mat.__wbg_ptr);
    }
    /**
     * Append to a mesh's material array (see `clearNodeMaterials`); the
     * geometry's groups pick entries by `materialIndex`.
     * @param {WebObjectHandle} node
     * @param {WebMaterial} mat
     */
    pushNodeMaterial(node, mat) {
        _assertClass(node, WebObjectHandle);
        _assertClass(mat, WebMaterial);
        wasm.webscene_pushNodeMaterial(this.__wbg_ptr, node.__wbg_ptr, mat.__wbg_ptr);
    }
    /**
     * Remove an object and everything under it from the scene, for good.
     *
     * Deleted rather than detached: a detached node was never reused by its
     * callers, who add a fresh object under a new handle, and it kept its
     * geometry — and through it the GPU buffers — alive for the life of the
     * page. `WebSceneGraph`'s `detachNode` keeps a node for re-parenting.
     * @param {WebObjectHandle} handle
     */
    remove(handle) {
        _assertClass(handle, WebObjectHandle);
        wasm.webscene_remove(this.__wbg_ptr, handle.__wbg_ptr);
    }
    /**
     * The scene root (three.js's `Scene` itself), for `setChildren`.
     * @returns {WebObjectHandle}
     */
    rootHandle() {
        const ret = wasm.webscene_rootHandle(this.__wbg_ptr);
        return WebObjectHandle.__wrap(ret);
    }
    /**
     * The scene root's object id: `raycaster.intersectObject(scene,
     * scene.rootId, true)` tests everything in the scene.
     * @returns {number}
     */
    get rootId() {
        const ret = wasm.webscene_rootId(this.__wbg_ptr);
        return ret;
    }
    /**
     * Clear alpha for the framebuffer (0 = transparent canvas over HTML video).
     * @param {number} alpha
     */
    setBackgroundAlpha(alpha) {
        wasm.webscene_setBackgroundAlpha(this.__wbg_ptr, alpha);
    }
    /**
     * three.js `bindMatrix` and `bindMode` (`detached` false is
     * `AttachedBindMode`).
     * @param {WebObjectHandle} node
     * @param {Float32Array | number[]} elements
     * @param {boolean} detached
     */
    setBindMatrix(node, elements, detached) {
        _assertClass(node, WebObjectHandle);
        const val2 = +detached;
        const ptr0 = passArrayF32ToWasm0(elements, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_setBindMatrix(this.__wbg_ptr, node.__wbg_ptr, ptr0, len0, val2);
    }
    /**
     * Update a skinned mesh's bone matrices. Each matrix is 16 floats
     * (column-major); the caller passes the matrices concatenated.
     * Re-uploaded to the storage buffer on the next render.
     * @param {WebObjectHandle} handle
     * @param {Float32Array | number[]} matrices
     */
    setBoneMatrices(handle, matrices) {
        _assertClass(handle, WebObjectHandle);
        const ptr0 = passArrayF32ToWasm0(matrices, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_setBoneMatrices(this.__wbg_ptr, handle.__wbg_ptr, ptr0, len0);
    }
    /**
     * three.js `parent.children = list`: exactly these nodes, in this
     * order, under `parent` (see `ObjectArena::set_children`).
     * @param {WebObjectHandle} parent
     * @param {Float64Array | number[]} children
     */
    setChildren(parent, children) {
        _assertClass(parent, WebObjectHandle);
        const ptr0 = passArrayF64ToWasm0(children, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_setChildren(this.__wbg_ptr, parent.__wbg_ptr, ptr0, len0);
    }
    /**
     * Change sky dome `sky` to the time of day `name`.
     * @param {WebObjectHandle} sky
     * @param {string} name
     */
    setDesertSky(sky, name) {
        _assertClass(sky, WebObjectHandle);
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_setDesertSky(this.__wbg_ptr, sky.__wbg_ptr, ptr0, len0);
    }
    /**
     * Bind a cube render target as this scene's environment map. Pass `0`
     * to clear and fall back to the CPU-side `environment` cubemap.
     * @param {number} rt_id
     */
    setEnvironmentCube(rt_id) {
        wasm.webscene_setEnvironmentCube(this.__wbg_ptr, rt_id);
    }
    /**
     * three.js `scene.environmentIntensity` (default 1).
     * @param {number} v
     */
    setEnvironmentIntensity(v) {
        wasm.webscene_setEnvironmentIntensity(this.__wbg_ptr, v);
    }
    /**
     * Bind a CPU-side cubemap (optionally PMREM-filtered) as the environment.
     * @param {WebCubeTexture} cube
     */
    setEnvironmentMap(cube) {
        _assertClass(cube, WebCubeTexture);
        wasm.webscene_setEnvironmentMap(this.__wbg_ptr, cube.__wbg_ptr);
    }
    /**
     * three.js `scene.environmentRotation`, an Euler in `order`.
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {string} order
     */
    setEnvironmentRotation(x, y, z, order) {
        const val2 = +x;
        const val3 = +y;
        const val4 = +z;
        const ptr0 = passStringToWasm0(order, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_setEnvironmentRotation(this.__wbg_ptr, val2, val3, val4, ptr0, len0);
    }
    /**
     * Configure fog. `mode`: 0 = off, 1 = linear, 2 = exp2. `near`/`far` are
     * used for linear; `density` is used for exp2.
     * @param {WebColor} color
     * @param {number} near
     * @param {number} far
     * @param {number} density
     * @param {number} mode
     */
    setFog(color, near, far, density, mode) {
        _assertClass(color, WebColor);
        wasm.webscene_setFog(this.__wbg_ptr, color.__wbg_ptr, near, far, density, mode);
    }
    /**
     * Advance a fur object's wind to `seconds`.
     * @param {WebObjectHandle} handle
     * @param {number} seconds
     */
    setFurTime(handle, seconds) {
        _assertClass(handle, WebObjectHandle);
        wasm.webscene_setFurTime(this.__wbg_ptr, handle.__wbg_ptr, seconds);
    }
    /**
     * three.js `instanceColor` (rgb per instance, linear); empty removes it.
     * @param {WebObjectHandle} node
     * @param {Float32Array | number[]} rgb
     */
    setInstanceColors(node, rgb) {
        _assertClass(node, WebObjectHandle);
        const ptr0 = passArrayF32ToWasm0(rgb, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_setInstanceColors(this.__wbg_ptr, node.__wbg_ptr, ptr0, len0);
    }
    /**
     * Per-instance custom column `slot` (0 or 1) for a `ShaderMaterial`:
     * `components` (1–4) floats an instance, read in WGSL as
     * `in.icustom0` / `in.icustom1` (see `InstancedMesh::set_custom`).
     * Anything else is ignored.
     * @param {WebObjectHandle} node
     * @param {number} slot
     * @param {number} components
     * @param {Float32Array | number[]} values
     */
    setInstanceCustom(node, slot, components, values) {
        _assertClass(node, WebObjectHandle);
        const val2 = +slot;
        const val3 = +components;
        const ptr0 = passArrayF32ToWasm0(values, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_setInstanceCustom(this.__wbg_ptr, node.__wbg_ptr, val2, val3, ptr0, len0);
    }
    /**
     * three.js `instanceMatrix` (column-major, 16 per instance) after
     * `needsUpdate`, cut to `count`: the instance count becomes
     * `matrices.length / 16`.
     * @param {WebObjectHandle} node
     * @param {Float32Array | number[]} matrices
     */
    setInstanceMatrices(node, matrices) {
        _assertClass(node, WebObjectHandle);
        const ptr0 = passArrayF32ToWasm0(matrices, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_setInstanceMatrices(this.__wbg_ptr, node.__wbg_ptr, ptr0, len0);
    }
    /**
     * Wind over a sand bed or snow cover: `slabsPerSecond` of Werner's slab
     * moves blowing toward `direction` (`"+x"`, `"-x"`, `"+z"`, `"-z"`) —
     * dunes in sand, drifts in snow; 0 stills it.
     * @param {WebObjectHandle} layer
     * @param {string} direction
     * @param {number} slabs_per_second
     */
    setLayerWind(layer, direction, slabs_per_second) {
        _assertClass(layer, WebObjectHandle);
        const val2 = +slabs_per_second;
        const ptr0 = passStringToWasm0(direction, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_setLayerWind(this.__wbg_ptr, layer.__wbg_ptr, ptr0, len0, val2);
    }
    /**
     * three.js `object.layers.mask`.
     * @param {WebObjectHandle} node
     * @param {number} mask
     */
    setLayersMask(node, mask) {
        _assertClass(node, WebObjectHandle);
        wasm.webscene_setLayersMask(this.__wbg_ptr, node.__wbg_ptr, mask);
    }
    /**
     * `object.matrix.fromArray(e); object.matrixAutoUpdate = false` — any
     * affine matrix, column-major, shear included.
     * @param {WebObjectHandle} handle
     * @param {Float32Array | number[]} elements
     */
    setLocalMatrix(handle, elements) {
        _assertClass(handle, WebObjectHandle);
        const ptr0 = passArrayF32ToWasm0(elements, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_setLocalMatrix(this.__wbg_ptr, handle.__wbg_ptr, ptr0, len0);
    }
    /**
     * three.js `matrixAutoUpdate`.
     * @param {WebObjectHandle} handle
     * @param {boolean} on
     */
    setMatrixAutoUpdate(handle, on) {
        _assertClass(handle, WebObjectHandle);
        wasm.webscene_setMatrixAutoUpdate(this.__wbg_ptr, handle.__wbg_ptr, on);
    }
    /**
     * three.js `matrixWorldAutoUpdate` (honoured on the scene root, as in a
     * three.js render).
     * @param {WebObjectHandle} handle
     * @param {boolean} on
     */
    setMatrixWorldAutoUpdate(handle, on) {
        _assertClass(handle, WebObjectHandle);
        wasm.webscene_setMatrixWorldAutoUpdate(this.__wbg_ptr, handle.__wbg_ptr, on);
    }
    /**
     * three.js `geometry.setDrawRange(start, count)`; `count` may be
     * `Infinity`.
     * @param {WebObjectHandle} handle
     * @param {number} start
     * @param {number} count
     */
    setMeshDrawRange(handle, start, count) {
        _assertClass(handle, WebObjectHandle);
        wasm.webscene_setMeshDrawRange(this.__wbg_ptr, handle.__wbg_ptr, start, count);
    }
    /**
     * three.js `geometry.groups` for a mesh: `[start, count, materialIndex,
     * …]` replaces them (an empty array clears them).
     * @param {WebObjectHandle} handle
     * @param {Uint32Array | number[]} flat
     */
    setMeshGroups(handle, flat) {
        _assertClass(handle, WebObjectHandle);
        const ptr0 = passArray32ToWasm0(flat, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_setMeshGroups(this.__wbg_ptr, handle.__wbg_ptr, ptr0, len0);
    }
    /**
     * Replace entry `index` of the mesh's material array (after a setter on
     * that material).
     * @param {WebObjectHandle} handle
     * @param {number} index
     * @param {WebMaterial} mat
     */
    setMeshMaterialAt(handle, index, mat) {
        _assertClass(handle, WebObjectHandle);
        _assertClass(mat, WebMaterial);
        wasm.webscene_setMeshMaterialAt(this.__wbg_ptr, handle.__wbg_ptr, index, mat.__wbg_ptr);
    }
    /**
     * Point a scene mesh at the current `WebMaterial` Arc (after `setColor` etc.).
     * @param {WebObjectHandle} handle
     * @param {WebMaterial} mat
     */
    setMeshMaterial(handle, mat) {
        _assertClass(handle, WebObjectHandle);
        _assertClass(mat, WebMaterial);
        wasm.webscene_setMeshMaterial(this.__wbg_ptr, handle.__wbg_ptr, mat.__wbg_ptr);
    }
    /**
     * Replace a mesh's geometry normals in place.
     * @param {WebObjectHandle} handle
     * @param {Float32Array | number[]} normals
     */
    setMeshNormals(handle, normals) {
        _assertClass(handle, WebObjectHandle);
        const ptr0 = passArrayF32ToWasm0(normals, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_setMeshNormals(this.__wbg_ptr, handle.__wbg_ptr, ptr0, len0);
    }
    /**
     * Replace a mesh's geometry positions in place. Used for morph-target
     * vertex blending and any dynamic vertex animation.
     * @param {WebObjectHandle} handle
     * @param {Float32Array | number[]} positions
     */
    setMeshPositions(handle, positions) {
        _assertClass(handle, WebObjectHandle);
        const ptr0 = passArrayF32ToWasm0(positions, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_setMeshPositions(this.__wbg_ptr, handle.__wbg_ptr, ptr0, len0);
    }
    /**
     * three.js `geometry.morphAttributes[name][target] = attribute` for a
     * mesh (`name` is `position`, `normal` or `color`). Targets past the end
     * of the list grow it with empty attributes.
     * @param {WebObjectHandle} handle
     * @param {string} name
     * @param {number} target
     * @param {Float32Array | number[]} array
     * @param {number} item_size
     */
    setMorphAttribute(handle, name, target, array, item_size) {
        _assertClass(handle, WebObjectHandle);
        const val3 = +target;
        const val4 = +item_size;
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF32ToWasm0(array, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        wasm.webscene_setMorphAttribute(this.__wbg_ptr, handle.__wbg_ptr, ptr0, len0, val3, ptr1, len1, val4);
    }
    /**
     * three.js `mesh.morphTargetInfluences` (the whole array).
     * @param {WebObjectHandle} handle
     * @param {Float32Array | number[]} influences
     */
    setMorphTargetInfluences(handle, influences) {
        _assertClass(handle, WebObjectHandle);
        const ptr0 = passArrayF32ToWasm0(influences, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_setMorphTargetInfluences(this.__wbg_ptr, handle.__wbg_ptr, ptr0, len0);
    }
    /**
     * The morph targets' names (three.js keeps them on each morph
     * attribute's `name`), by target index.
     * @param {WebObjectHandle} handle
     * @param {string[]} names
     */
    setMorphTargetNames(handle, names) {
        _assertClass(handle, WebObjectHandle);
        const ptr0 = passArrayJsValueToWasm0(names, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_setMorphTargetNames(this.__wbg_ptr, handle.__wbg_ptr, ptr0, len0);
    }
    /**
     * three.js `geometry.morphTargetsRelative`.
     * @param {WebObjectHandle} handle
     * @param {boolean} relative
     */
    setMorphTargetsRelative(handle, relative) {
        _assertClass(handle, WebObjectHandle);
        wasm.webscene_setMorphTargetsRelative(this.__wbg_ptr, handle.__wbg_ptr, relative);
    }
    /**
     * Mirror an object's `name` and `uuid` (what tracks name nodes by).
     * @param {WebObjectHandle} node
     * @param {string} name
     * @param {string} uuid
     */
    setNameUuid(node, name, uuid) {
        _assertClass(node, WebObjectHandle);
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(uuid, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        wasm.webscene_setNameUuid(this.__wbg_ptr, node.__wbg_ptr, ptr0, len0, ptr1, len1);
    }
    /**
     * Set a name on the object identified by `handle`.
     * @param {WebObjectHandle} handle
     * @param {string} name
     */
    setName(handle, name) {
        _assertClass(handle, WebObjectHandle);
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_setName(this.__wbg_ptr, handle.__wbg_ptr, ptr0, len0);
    }
    /**
     * The node's geometry, for every kind that has one. For a line, `mode`
     * as in `createLine` (the strip is re-expanded).
     * @param {WebObjectHandle} node
     * @param {WebGeometry} geom
     * @param {number | null} [mode]
     */
    setNodeGeometry(node, geom, mode) {
        _assertClass(node, WebObjectHandle);
        _assertClass(geom, WebGeometry);
        wasm.webscene_setNodeGeometry(this.__wbg_ptr, node.__wbg_ptr, geom.__wbg_ptr, isLikeNone(mode) ? Number.MAX_SAFE_INTEGER : (mode) >>> 0);
    }
    /**
     * The light a node carries, replaced by a copy of `light` (after a
     * change to its colour, intensity or shape).
     * @param {WebObjectHandle} node
     * @param {WebLight} light
     */
    setNodeLight(node, light) {
        _assertClass(node, WebObjectHandle);
        _assertClass(light, WebLight);
        wasm.webscene_setNodeLight(this.__wbg_ptr, node.__wbg_ptr, light.__wbg_ptr);
    }
    /**
     * The node's (single) material, for every kind that has one. A mesh's
     * material array is set with `clearMeshMaterials` / `pushMeshMaterial`.
     * @param {WebObjectHandle} node
     * @param {WebMaterial} mat
     */
    setNodeMaterial(node, mat) {
        _assertClass(node, WebObjectHandle);
        _assertClass(mat, WebMaterial);
        wasm.webscene_setNodeMaterial(this.__wbg_ptr, node.__wbg_ptr, mat.__wbg_ptr);
    }
    /**
     * three.js `Object3D.castShadow`.
     * @param {WebObjectHandle} handle
     * @param {boolean} cast
     */
    setObjectCastShadow(handle, cast) {
        _assertClass(handle, WebObjectHandle);
        wasm.webscene_setObjectCastShadow(this.__wbg_ptr, handle.__wbg_ptr, cast);
    }
    /**
     * One world-space clipping plane (`Object3D::clip_plane`): fragments
     * where `n·p + constant < 0` are discarded. The shim resolves three.js's
     * `material.clippingPlanes` / `renderer.clippingPlanes` to this each
     * frame. `on = false` removes it.
     * @param {WebObjectHandle} handle
     * @param {number} nx
     * @param {number} ny
     * @param {number} nz
     * @param {number} constant
     * @param {boolean} on
     */
    setObjectClipPlane(handle, nx, ny, nz, constant, on) {
        _assertClass(handle, WebObjectHandle);
        wasm.webscene_setObjectClipPlane(this.__wbg_ptr, handle.__wbg_ptr, nx, ny, nz, constant, on);
    }
    /**
     * three.js `Object3D.receiveShadow`.
     * @param {WebObjectHandle} handle
     * @param {boolean} receive
     */
    setObjectReceiveShadow(handle, receive) {
        _assertClass(handle, WebObjectHandle);
        wasm.webscene_setObjectReceiveShadow(this.__wbg_ptr, handle.__wbg_ptr, receive);
    }
    /**
     * Particles a second from a system's first emitter: turn a stream on
     * and off.
     * @param {WebObjectHandle} particles
     * @param {number} rate
     */
    setParticleRate(particles, rate) {
        _assertClass(particles, WebObjectHandle);
        wasm.webscene_setParticleRate(this.__wbg_ptr, particles.__wbg_ptr, rate);
    }
    /**
     * A system's wind, m/s.
     * @param {WebObjectHandle} particles
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    setParticleWind(particles, x, y, z) {
        _assertClass(particles, WebObjectHandle);
        wasm.webscene_setParticleWind(this.__wbg_ptr, particles.__wbg_ptr, x, y, z);
    }
    /**
     * Bounced light for this scene (`Scene::probe_volume`): a box of
     * irradiance probes from `min` to `max`, `nx × ny × nz` of them (at most
     * 340), with twelve coefficients a probe, x fastest — per channel r, g,
     * b `[a, bx, by, bz]`, so a surface facing `n` receives `a + b·n`; a
     * negative red `a` marks a probe inside geometry. Bake them natively
     * with `threers::raytrace::bake_probe_volume`. Returns false, leaving
     * the scene as it was, for a shape it cannot hold.
     * @param {number} min_x
     * @param {number} min_y
     * @param {number} min_z
     * @param {number} max_x
     * @param {number} max_y
     * @param {number} max_z
     * @param {number} nx
     * @param {number} ny
     * @param {number} nz
     * @param {Float32Array | number[]} coefficients
     * @returns {boolean}
     */
    setProbeVolume(min_x, min_y, min_z, max_x, max_y, max_z, nx, ny, nz, coefficients) {
        const val2 = +min_x;
        const val3 = +min_y;
        const val4 = +min_z;
        const val5 = +max_x;
        const val6 = +max_y;
        const val7 = +max_z;
        const val8 = +nx;
        const val9 = +ny;
        const val10 = +nz;
        const ptr0 = passArrayF32ToWasm0(coefficients, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webscene_setProbeVolume(this.__wbg_ptr, val2, val3, val4, val5, val6, val7, val8, val9, val10, ptr0, len0);
        return ret !== 0;
    }
    /**
     * three.js Object3D.renderOrder — lower draws first within transparency class.
     * @param {WebObjectHandle} handle
     * @param {number} order
     */
    setRenderOrder(handle, order) {
        _assertClass(handle, WebObjectHandle);
        wasm.webscene_setRenderOrder(this.__wbg_ptr, handle.__wbg_ptr, order);
    }
    /**
     * three.js `rotation.set(x, y, z, order)` — any of the six orders
     * (`"XYZ"` when `order` is unknown).
     * @param {WebObjectHandle} handle
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {string} order
     */
    setRotationEuler(handle, x, y, z, order) {
        _assertClass(handle, WebObjectHandle);
        const val2 = +x;
        const val3 = +y;
        const val4 = +z;
        const ptr0 = passStringToWasm0(order, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_setRotationEuler(this.__wbg_ptr, handle.__wbg_ptr, val2, val3, val4, ptr0, len0);
    }
    /**
     * Sand bed `bed`'s look: its colour and its shadows' (linear), ripples
     * (`ripples` 0–1, `rippleWavelength` metres), sand streaking up the
     * windward faces (`streaks`, 0 for none), Journey's high-contrast
     * shading (`stylize` 0–1) and the haze's glow toward the sun
     * (`fogGlow`, as the desert sky's).
     * @param {WebObjectHandle} bed
     * @param {number} r
     * @param {number} g
     * @param {number} b
     * @param {number} sr
     * @param {number} sg
     * @param {number} sb
     * @param {number} ripples
     * @param {number} ripple_wavelength
     * @param {number} streaks
     * @param {number} stylize
     * @param {number} fog_glow
     */
    setSandLook(bed, r, g, b, sr, sg, sb, ripples, ripple_wavelength, streaks, stylize, fog_glow) {
        _assertClass(bed, WebObjectHandle);
        wasm.webscene_setSandLook(this.__wbg_ptr, bed.__wbg_ptr, r, g, b, sr, sg, sb, ripples, ripple_wavelength, streaks, stylize, fog_glow);
    }
    /**
     * How strongly wind ripples mark a sand bed (0–1), lying across wind
     * (`wx`, `wz`).
     * @param {WebObjectHandle} bed
     * @param {number} strength
     * @param {number} wx
     * @param {number} wz
     */
    setSandRipples(bed, strength, wx, wz) {
        _assertClass(bed, WebObjectHandle);
        wasm.webscene_setSandRipples(this.__wbg_ptr, bed.__wbg_ptr, strength, wx, wz);
    }
    /**
     * Set scale.
     * @param {WebObjectHandle} handle
     * @param {number} sx
     * @param {number} sy
     * @param {number} sz
     */
    setScale(handle, sx, sy, sz) {
        _assertClass(handle, WebObjectHandle);
        wasm.webscene_setScale(this.__wbg_ptr, handle.__wbg_ptr, sx, sy, sz);
    }
    /**
     * three.js `skeleton`: the bones (node ids, in skeleton order) and their
     * `boneInverses` (16 per bone). The palette is computed from the bones'
     * world matrices at every world update.
     * @param {WebObjectHandle} node
     * @param {Float64Array | number[]} bones
     * @param {Float32Array | number[]} inverses
     */
    setSkeleton(node, bones, inverses) {
        _assertClass(node, WebObjectHandle);
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passArrayF64ToWasm0(bones, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF32ToWasm0(inverses, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
            throw e;
        }
        wasm.webscene_setSkeleton(this.__wbg_ptr, node.__wbg_ptr, ptr0, len0, ptr1, len1);
    }
    /**
     * Update a skinned mesh's per-vertex joint indices.
     * @param {WebObjectHandle} handle
     * @param {Float32Array | number[]} joints
     */
    setSkinJoints(handle, joints) {
        _assertClass(handle, WebObjectHandle);
        const ptr0 = passArrayF32ToWasm0(joints, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_setSkinJoints(this.__wbg_ptr, handle.__wbg_ptr, ptr0, len0);
    }
    /**
     * Update a skinned mesh's per-vertex bone weights.
     * @param {WebObjectHandle} handle
     * @param {Float32Array | number[]} weights
     */
    setSkinWeights(handle, weights) {
        _assertClass(handle, WebObjectHandle);
        const ptr0 = passArrayF32ToWasm0(weights, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_setSkinWeights(this.__wbg_ptr, handle.__wbg_ptr, ptr0, len0);
    }
    /**
     * three.js `sprite.center`.
     * @param {WebObjectHandle} node
     * @param {number} x
     * @param {number} y
     */
    setSpriteCenter(node, x, y) {
        _assertClass(node, WebObjectHandle);
        wasm.webscene_setSpriteCenter(this.__wbg_ptr, node.__wbg_ptr, x, y);
    }
    /**
     * three.js `position`, `quaternion` and `scale`, with `matrixAutoUpdate`
     * on: the local matrix is composed from them.
     * @param {WebObjectHandle} node
     * @param {number} px
     * @param {number} py
     * @param {number} pz
     * @param {number} qx
     * @param {number} qy
     * @param {number} qz
     * @param {number} qw
     * @param {number} sx
     * @param {number} sy
     * @param {number} sz
     */
    setTRS(node, px, py, pz, qx, qy, qz, qw, sx, sy, sz) {
        _assertClass(node, WebObjectHandle);
        wasm.webscene_setTRS(this.__wbg_ptr, node.__wbg_ptr, px, py, pz, qx, qy, qz, qw, sx, sy, sz);
    }
    /**
     * Update an object's transform (position + quaternion).
     * @param {WebObjectHandle} handle
     * @param {WebVector3} pos
     * @param {WebEuler} rot
     */
    setTransform(handle, pos, rot) {
        _assertClass(handle, WebObjectHandle);
        _assertClass(pos, WebVector3);
        _assertClass(rot, WebEuler);
        wasm.webscene_setTransform(this.__wbg_ptr, handle.__wbg_ptr, pos.__wbg_ptr, rot.__wbg_ptr);
    }
    /**
     * threers `Object3D.uploadPriority`: under an upload budget, higher
     * goes first (see `Object3D::upload_priority`).
     * @param {WebObjectHandle} handle
     * @param {number} priority
     */
    setUploadPriority(handle, priority) {
        _assertClass(handle, WebObjectHandle);
        wasm.webscene_setUploadPriority(this.__wbg_ptr, handle.__wbg_ptr, priority);
    }
    /**
     * Set visibility.
     * @param {WebObjectHandle} handle
     * @param {boolean} visible
     */
    setVisible(handle, visible) {
        _assertClass(handle, WebObjectHandle);
        wasm.webscene_setVisible(this.__wbg_ptr, handle.__wbg_ptr, visible);
    }
    /**
     * Change `weather`'s wind.
     * @param {WebObjectHandle} weather
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    setWeatherWind(weather, x, y, z) {
        _assertClass(weather, WebObjectHandle);
        wasm.webscene_setWeatherWind(this.__wbg_ptr, weather.__wbg_ptr, x, y, z);
    }
    /**
     * Set the background color (clear color).
     * @param {WebColor} color
     */
    set background(color) {
        _assertClass(color, WebColor);
        wasm.webscene_set_background(this.__wbg_ptr, color.__wbg_ptr);
    }
    /**
     * Particles from `particles` land on and pile into `layer` (a snow
     * cover or sand bed).
     * @param {WebObjectHandle} particles
     * @param {WebObjectHandle} layer
     */
    settleParticles(particles, layer) {
        _assertClass(particles, WebObjectHandle);
        _assertClass(layer, WebObjectHandle);
        wasm.webscene_settleParticles(this.__wbg_ptr, particles.__wbg_ptr, layer.__wbg_ptr);
    }
    /**
     * Grow a dune field on sand bed `bed` (replacing its sand): crests
     * about `wavelength` metres apart and `height` high, drawn out
     * `stretch` times across the wind, worked by the wind toward
     * `direction` (`'+x'`, …) for `shaping` slab moves a cell. See
     * `threers::particles::dunes`.
     * @param {WebObjectHandle} bed
     * @param {number} wavelength
     * @param {number} height
     * @param {number} stretch
     * @param {number} shaping
     * @param {number} seed
     * @param {string} direction
     */
    shapeDunes(bed, wavelength, height, stretch, shaping, seed, direction) {
        _assertClass(bed, WebObjectHandle);
        const val2 = +wavelength;
        const val3 = +height;
        const val4 = +stretch;
        const val5 = +shaping;
        const val6 = +seed;
        const ptr0 = passStringToWasm0(direction, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webscene_shapeDunes(this.__wbg_ptr, bed.__wbg_ptr, val2, val3, val4, val5, val6, ptr0, len0);
    }
    /**
     * A sheet of sand `depth` metres deep, give or take `roughness`, over a
     * sand bed.
     * @param {WebObjectHandle} bed
     * @param {number} depth
     * @param {number} roughness
     */
    spreadSand(bed, depth, roughness) {
        _assertClass(bed, WebObjectHandle);
        wasm.webscene_spreadSand(this.__wbg_ptr, bed.__wbg_ptr, depth, roughness);
    }
    /**
     * Flickers every candle's flame and light for `time` seconds.
     * @param {number} time
     */
    stepCandles(time) {
        wasm.webscene_stepCandles(this.__wbg_ptr, time);
    }
    /**
     * Advance every fur object in the scene — wind, flutter and inertia — to
     * `time` seconds, `dt` after the last step. Once a frame, before
     * rendering. (The three.js shim's renderer calls it for you.)
     * @param {number} time
     * @param {number} dt
     */
    stepFur(time, dt) {
        wasm.webscene_stepFur(this.__wbg_ptr, time, dt);
    }
    /**
     * Advance every particle system, snow cover and sand bed `dt` seconds
     * and redraw them, alpha-blended particles sorted from the camera at
     * (`ex`, `ey`, `ez`). Once a frame, before rendering. (The three.js
     * shim's renderer calls it for you.)
     * @param {number} dt
     * @param {number} ex
     * @param {number} ey
     * @param {number} ez
     */
    stepParticles(dt, ex, ey, ez) {
        wasm.webscene_stepParticles(this.__wbg_ptr, dt, ex, ey, ez);
    }
    /**
     * A hand in a fur or hair object's coat (`handle`): within `radius` of
     * (`x`, `y`, `z`, world), strands are pushed by (`px`, `py`, `pz`) — a
     * pull, per unit of their length, along the hand's motion — and parted
     * away from it by `part`. Call it as the hand moves; let go and it
     * fades, the strands springing back (`stepFur` runs that).
     * @param {WebObjectHandle} handle
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} radius
     * @param {number} px
     * @param {number} py
     * @param {number} pz
     * @param {number} part
     */
    strokeFur(handle, x, y, z, radius, px, py, pz, part) {
        _assertClass(handle, WebObjectHandle);
        wasm.webscene_strokeFur(this.__wbg_ptr, handle.__wbg_ptr, x, y, z, radius, px, py, pz, part);
    }
    /**
     * Replace a LineSegments object's geometry after JS-side attribute edits
     * (e.g. `computeLineDistances()` after `scene.add()`).
     * @param {WebObjectHandle} handle
     * @param {WebBufferGeometry} geom
     */
    syncLineGeometry(handle, geom) {
        _assertClass(handle, WebObjectHandle);
        _assertClass(geom, WebBufferGeometry);
        wasm.webscene_syncLineGeometry(this.__wbg_ptr, handle.__wbg_ptr, geom.__wbg_ptr);
    }
    /**
     * Apply a translation to the object's local position.
     * @param {WebObjectHandle} handle
     * @param {number} dx
     * @param {number} dy
     * @param {number} dz
     */
    translate(handle, dx, dy, dz) {
        _assertClass(handle, WebObjectHandle);
        wasm.webscene_translate(this.__wbg_ptr, handle.__wbg_ptr, dx, dy, dz);
    }
    /**
     * Replace a light already in the scene with the wrapper's current state.
     *
     * `addLight` copies the light in, so every setter on the `WebLight`
     * afterwards writes to a handle the renderer never reads again — moving a
     * light, or changing its colour or intensity, silently did nothing once it
     * had been added. This pushes the wrapper's state back over the scene's
     * copy; the shim calls it from every light setter.
     * @param {WebObjectHandle} handle
     * @param {WebLight} light
     */
    updateLight(handle, light) {
        _assertClass(handle, WebObjectHandle);
        _assertClass(light, WebLight);
        wasm.webscene_updateLight(this.__wbg_ptr, handle.__wbg_ptr, light.__wbg_ptr);
    }
    /**
     * three.js `mesh.updateMorphTargets()`: zeroed influences sized to the
     * geometry's targets, and the name dictionary.
     * @param {WebObjectHandle} handle
     */
    updateMorphTargets(handle) {
        _assertClass(handle, WebObjectHandle);
        wasm.webscene_updateMorphTargets(this.__wbg_ptr, handle.__wbg_ptr);
    }
    /**
     * The bounds of a node's vertices, one by one, as three.js walks them
     * (`Box3.expandByObject(object, true)`, `SkinnedMesh.computeBoundingBox`
     * / `computeBoundingSphere`): the node's geometry (a line's strip as
     * authored, a sprite's unit quad), morphed by `influences` and skinned by
     * `skin` (see the shim), then placed by `matrix` (16 numbers,
     * column-major) when given. `mode` 0 returns a box
     * `[minx, miny, minz, maxx, maxy, maxz]`, 1 a sphere grown point by point
     * `[cx, cy, cz, radius]`. Undefined when the node has no positions.
     * @param {WebObjectHandle} node
     * @param {number} mode
     * @param {Float64Array | number[] | null} [matrix]
     * @param {Float64Array | number[] | null} [influences]
     * @param {Float64Array | number[] | null} [skin]
     * @returns {Float64Array | undefined}
     */
    vertexBounds(node, mode, matrix, influences, skin) {
        _assertClass(node, WebObjectHandle);
        const val4 = +mode;
        let ptr0, len0, ptr1, len1, ptr2, len2;
        try {
            ptr0 = isLikeNone(matrix) ? 0 : passArrayF64ToWasm0(matrix, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = isLikeNone(influences) ? 0 : passArrayF64ToWasm0(influences, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = isLikeNone(skin) ? 0 : passArrayF64ToWasm0(skin, wasm.__wbindgen_malloc);
            len2 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 8, 8); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
            throw e;
        }
        const ret = wasm.webscene_vertexBounds(this.__wbg_ptr, node.__wbg_ptr, val4, ptr0, len0, ptr1, len1, ptr2, len2);
        let v5;
        if (ret[0] !== 0) {
            v5 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        }
        return v5;
    }
}
if (Symbol.dispose) WebScene.prototype[Symbol.dispose] = WebScene.prototype.free;

/**
 * A scene graph handed over one object at a time, to be written as OBJ,
 * STL, PLY or glTF.
 */
export class WebSceneExporter {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebSceneExporterFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_websceneexporter_free(ptr, 0);
    }
    /**
     * Register a material; returns its index for [`set_material`]. `kind` is
     * `"standard"` (and physical), `"basic"`, or anything else. Colours are
     * linear RGB, as three.js's `Color` holds them; `side` is 0/1/2.
     *
     * [`set_material`]: Self::set_material
     * @param {string} kind
     * @param {string} name
     * @param {Float32Array | number[]} color
     * @param {number} opacity
     * @param {boolean} transparent
     * @param {number} metalness
     * @param {number} roughness
     * @param {Float32Array | number[]} emissive
     * @param {number} side
     * @param {number} alpha_test
     * @returns {number}
     */
    addMaterial(kind, name, color, opacity, transparent, metalness, roughness, emissive, side, alpha_test) {
        const val5 = +opacity;
        const val6 = +transparent;
        const val7 = +metalness;
        const val8 = +roughness;
        const val9 = +side;
        const val10 = +alpha_test;
        let ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3;
        try {
            ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passArrayF32ToWasm0(color, wasm.__wbindgen_malloc);
            len2 = WASM_VECTOR_LEN;
            ptr3 = passArrayF32ToWasm0(emissive, wasm.__wbindgen_malloc);
            len3 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr3) { wasm.__wbindgen_free(ptr3, len3 * 4, 4); }
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 4, 4); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.websceneexporter_addMaterial(this.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2, val5, val6, val7, val8, ptr3, len3, val9, val10);
        return ret >>> 0;
    }
    /**
     * Add an object; returns its index, which children pass as `parent`
     * (`-1` for none). `kind` is `"mesh"`, `"line"`, `"lineSegments"`,
     * `"lineLoop"`, `"points"` or anything else for a plain node. The local
     * transform is `position` (3), `quaternion` (4, xyzw) and `scale` (3); the
     * world matrix is `matrixWorld.elements` (16, column-major).
     * @param {number} parent
     * @param {string} name
     * @param {string} kind
     * @param {Float64Array | number[]} position
     * @param {Float64Array | number[]} quaternion
     * @param {Float64Array | number[]} scale
     * @param {Float64Array | number[]} matrix_world
     * @returns {number}
     */
    addObject(parent, name, kind, position, quaternion, scale, matrix_world) {
        const val7 = +parent;
        let ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4, ptr5, len5;
        try {
            ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passArrayF64ToWasm0(position, wasm.__wbindgen_malloc);
            len2 = WASM_VECTOR_LEN;
            ptr3 = passArrayF64ToWasm0(quaternion, wasm.__wbindgen_malloc);
            len3 = WASM_VECTOR_LEN;
            ptr4 = passArrayF64ToWasm0(scale, wasm.__wbindgen_malloc);
            len4 = WASM_VECTOR_LEN;
            ptr5 = passArrayF64ToWasm0(matrix_world, wasm.__wbindgen_malloc);
            len5 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr5) { wasm.__wbindgen_free(ptr5, len5 * 8, 8); }
            if (ptr4) { wasm.__wbindgen_free(ptr4, len4 * 8, 8); }
            if (ptr3) { wasm.__wbindgen_free(ptr3, len3 * 8, 8); }
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 8, 8); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.websceneexporter_addObject(this.__wbg_ptr, val7, ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4, ptr5, len5);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] >>> 0;
    }
    /**
     * three.js `GLTFExporter.parse` with `binary: true`: a `.glb`.
     * @param {boolean} trs
     * @param {string | null} [scene_name]
     * @returns {Uint8Array}
     */
    glb(trs, scene_name) {
        const val2 = +trs;
        var ptr0 = isLikeNone(scene_name) ? 0 : passStringToWasm0(scene_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len0 = WASM_VECTOR_LEN;
        const ret = wasm.websceneexporter_glb(this.__wbg_ptr, val2, ptr0, len0);
        var v3 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v3;
    }
    /**
     * three.js `GLTFExporter.parse` with `binary: false`: the JSON text, its
     * buffer inline as a `data:` URI. Roots are the objects added without a
     * parent; `sceneName` names `scenes[0]`.
     * @param {boolean} trs
     * @param {string | null} [scene_name]
     * @returns {string}
     */
    gltf(trs, scene_name) {
        let deferred3_0;
        let deferred3_1;
        try {
            const val2 = +trs;
            var ptr0 = isLikeNone(scene_name) ? 0 : passStringToWasm0(scene_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len0 = WASM_VECTOR_LEN;
            const ret = wasm.websceneexporter_gltf(this.__wbg_ptr, val2, ptr0, len0);
            deferred3_0 = ret[0];
            deferred3_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
        }
    }
    constructor() {
        const ret = wasm.websceneexporter_new();
        this.__wbg_ptr = ret;
        WebSceneExporterFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * three.js `OBJExporter.parse`. `polygons`: threers extension, one face
     * per polygon the geometry remembers.
     * @param {boolean} polygons
     * @returns {string}
     */
    obj(polygons) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.websceneexporter_obj(this.__wbg_ptr, polygons);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * three.js `PLYExporter.parse`: the file's bytes (ASCII text when not
     * `binary`), or `undefined` where three.js returns `null`.
     * @param {boolean} binary
     * @param {boolean} little_endian
     * @param {string[]} exclude_attributes
     * @param {boolean} polygons
     * @returns {Uint8Array | undefined}
     */
    ply(binary, little_endian, exclude_attributes, polygons) {
        const val2 = +binary;
        const val3 = +little_endian;
        const val4 = +polygons;
        const ptr0 = passArrayJsValueToWasm0(exclude_attributes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.websceneexporter_ply(this.__wbg_ptr, val2, val3, ptr0, len0, val4);
        let v5;
        if (ret[0] !== 0) {
            v5 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v5;
    }
    /**
     * The object's geometry, from a JS `BufferGeometry` (`_syncWasmFromJs()`).
     * @param {number} index
     * @param {WebBufferGeometry} geometry
     */
    setBufferGeometry(index, geometry) {
        _assertClass(geometry, WebBufferGeometry);
        const ret = wasm.websceneexporter_setBufferGeometry(this.__wbg_ptr, index, geometry.__wbg_ptr);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * The object's geometry, from a built-in generator's `WebGeometry`.
     * @param {number} index
     * @param {WebGeometry} geometry
     */
    setGeometry(index, geometry) {
        _assertClass(geometry, WebGeometry);
        const ret = wasm.websceneexporter_setGeometry(this.__wbg_ptr, index, geometry.__wbg_ptr);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Give object `index` material `material` (from [`add_material`]).
     *
     * [`add_material`]: Self::add_material
     * @param {number} index
     * @param {number} material
     */
    setMaterial(index, material) {
        const ret = wasm.websceneexporter_setMaterial(this.__wbg_ptr, index, material);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * three.js `STLExporter.parse(…, { binary: false })`.
     * @returns {string}
     */
    stlAscii() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.websceneexporter_stlAscii(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * three.js `STLExporter.parse(…, { binary: true })`.
     * @returns {Uint8Array}
     */
    stlBinary() {
        const ret = wasm.websceneexporter_stlBinary(this.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
}
if (Symbol.dispose) WebSceneExporter.prototype[Symbol.dispose] = WebSceneExporter.prototype.free;

export class WebSdf {
    static __wrap(ptr) {
        const obj = Object.create(WebSdf.prototype);
        obj.__wbg_ptr = ptr;
        WebSdfFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebSdfFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_websdf_free(ptr, 0);
    }
    /**
     * `[minX, minY, minZ, maxX, maxY, maxZ]`, or empty when unbounded.
     * @returns {Float32Array}
     */
    bounds() {
        const ret = wasm.websdf_bounds(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * Half-extents, and how much the edges are rounded.
     * @param {number} hx
     * @param {number} hy
     * @param {number} hz
     * @param {number} round
     * @returns {WebSdf}
     */
    static box(hx, hy, hz, round) {
        const ret = wasm.websdf_box(hx, hy, hz, round);
        return WebSdf.__wrap(ret);
    }
    /**
     * From `a` to `b`, radius `ra` at `a` and `rb` at `b`.
     * @param {number} ax
     * @param {number} ay
     * @param {number} az
     * @param {number} bx
     * @param {number} by
     * @param {number} bz
     * @param {number} ra
     * @param {number} rb
     * @returns {WebSdf}
     */
    static capsule(ax, ay, az, bx, by, bz, ra, rb) {
        const ret = wasm.websdf_capsule(ax, ay, az, bx, by, bz, ra, rb);
        return WebSdf.__wrap(ret);
    }
    /**
     * @param {number} half_height
     * @param {number} r
     * @returns {WebSdf}
     */
    static cylinder(half_height, r) {
        const ret = wasm.websdf_cylinder(half_height, r);
        return WebSdf.__wrap(ret);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {number}
     */
    distance(x, y, z) {
        const ret = wasm.websdf_distance(this.__wbg_ptr, x, y, z);
        return ret;
    }
    /**
     * The field at every point of a flat `[x, y, z, …]` array.
     * @param {Float32Array | number[]} points
     * @returns {Float32Array}
     */
    distances(points) {
        const ptr0 = passArrayF32ToWasm0(points, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.websdf_distances(this.__wbg_ptr, ptr0, len0);
        var v2 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v2;
    }
    /**
     * @param {number} rx
     * @param {number} ry
     * @param {number} rz
     * @returns {WebSdf}
     */
    static ellipsoid(rx, ry, rz) {
        const ret = wasm.websdf_ellipsoid(rx, ry, rz);
        return WebSdf.__wrap(ret);
    }
    /**
     * @param {WebSdf} other
     * @param {number} k
     * @returns {WebSdf}
     */
    intersect(other, k) {
        _assertClass(other, WebSdf);
        const ret = wasm.websdf_intersect(this.__wbg_ptr, other.__wbg_ptr, k);
        return WebSdf.__wrap(ret);
    }
    /**
     * @param {number} t
     * @returns {WebSdf}
     */
    onion(t) {
        const ret = wasm.websdf_onion(this.__wbg_ptr, t);
        return WebSdf.__wrap(ret);
    }
    /**
     * The half-space below `dot(p, n) + offset = 0`.
     * @param {number} nx
     * @param {number} ny
     * @param {number} nz
     * @param {number} offset
     * @returns {WebSdf}
     */
    static plane(nx, ny, nz, offset) {
        const ret = wasm.websdf_plane(nx, ny, nz, offset);
        return WebSdf.__wrap(ret);
    }
    /**
     * @param {number} qx
     * @param {number} qy
     * @param {number} qz
     * @param {number} qw
     * @returns {WebSdf}
     */
    rotate(qx, qy, qz, qw) {
        const ret = wasm.websdf_rotate(this.__wbg_ptr, qx, qy, qz, qw);
        return WebSdf.__wrap(ret);
    }
    /**
     * @param {number} r
     * @returns {WebSdf}
     */
    round(r) {
        const ret = wasm.websdf_round(this.__wbg_ptr, r);
        return WebSdf.__wrap(ret);
    }
    /**
     * @param {number} s
     * @returns {WebSdf}
     */
    scale(s) {
        const ret = wasm.websdf_scale(this.__wbg_ptr, s);
        return WebSdf.__wrap(ret);
    }
    /**
     * @param {number} r
     * @returns {WebSdf}
     */
    static sphere(r) {
        const ret = wasm.websdf_sphere(r);
        return WebSdf.__wrap(ret);
    }
    /**
     * @param {WebSdf} other
     * @param {number} k
     * @returns {WebSdf}
     */
    subtract(other, k) {
        _assertClass(other, WebSdf);
        const ret = wasm.websdf_subtract(this.__wbg_ptr, other.__wbg_ptr, k);
        return WebSdf.__wrap(ret);
    }
    /**
     * Surface nets over the box (or the field's bounds, a cell of margin
     * round them, when `bounds` is empty).
     * @param {number} cell
     * @param {Float32Array | number[]} bounds
     * @returns {WebSurfaceNets}
     */
    surfaceNets(cell, bounds) {
        const val2 = +cell;
        const ptr0 = passArrayF32ToWasm0(bounds, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.websdf_surfaceNets(this.__wbg_ptr, val2, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebSurfaceNets.__wrap(ret[0]);
    }
    /**
     * @param {number} major
     * @param {number} minor
     * @returns {WebSdf}
     */
    static torus(major, minor) {
        const ret = wasm.websdf_torus(major, minor);
        return WebSdf.__wrap(ret);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {WebSdf}
     */
    translate(x, y, z) {
        const ret = wasm.websdf_translate(this.__wbg_ptr, x, y, z);
        return WebSdf.__wrap(ret);
    }
    /**
     * @param {WebSdf} other
     * @param {number} k
     * @returns {WebSdf}
     */
    union(other, k) {
        _assertClass(other, WebSdf);
        const ret = wasm.websdf_union(this.__wbg_ptr, other.__wbg_ptr, k);
        return WebSdf.__wrap(ret);
    }
}
if (Symbol.dispose) WebSdf.prototype[Symbol.dispose] = WebSdf.prototype.free;

/**
 * A custom-shader material, from JavaScript.
 *
 * three.js's `ShaderMaterial` is one of the most-used classes in the library
 * and this had no counterpart at all, so every custom shader in the crate was
 * reachable from Rust and from nowhere else — which for a package that ships
 * to npm is most of the audience.
 *
 * The WGSL contract is the one documented on
 * [`crate::ShaderMaterial`]: a fragment defining
 * `@fragment fn fs_main(in: VsOut) -> @location(0) vec4<f32>`, optionally a
 * vertex stage defining `@vertex fn vs_custom`, both compiled against the
 * renderer's preamble.
 *
 * ```js
 * const m = new THREE.ShaderMaterial(`
 *   @fragment
 *   fn fs_main(in: VsOut) -> @location(0) vec4<f32> {
 *     let tint = u_data.data[0].rgb;
 *     return vec4<f32>(framebuffer_encode(apply_tone_mapping(tint)), 1.0);
 *   }
 * `);
 * m.setData([1.0, 0.3, 0.1, 1.0]);
 * scene.add(new THREE.Mesh(geometry, m.material()));
 * ```
 *
 * On WebGL2 there are no storage buffers, so read the storage slots through
 * `s0(i)`/`s1(i)`/`s2(i)` rather than `u_s0[i]` — those are defined on every
 * backend and fall back to a texture where they have to.
 */
export class WebShaderMaterial {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebShaderMaterialFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webshadermaterial_free(ptr, 0);
    }
    /**
     * Unbind the map slots from `slot` on (they read as opaque white again).
     * @param {number} slot
     */
    clearMaps(slot) {
        wasm.webshadermaterial_clearMaps(this.__wbg_ptr, slot);
    }
    /**
     * Unbind a volume slot (it reads as zero again).
     * @param {number} slot
     */
    clearVolume(slot) {
        wasm.webshadermaterial_clearVolume(this.__wbg_ptr, slot);
    }
    /**
     * The material to hand to a `Mesh`.
     *
     * Every material this returns shares this one's uniform and storage, so
     * `setData`, `setUniform`, `setStorage` and `setStorageRange` afterwards
     * reach meshes that already hold it. The other settings are copied at the
     * time of the call.
     * @returns {WebMaterial}
     */
    material() {
        const ret = wasm.webshadermaterial_material(this.__wbg_ptr);
        return WebMaterial.__wrap(ret);
    }
    /**
     * `fragment` is WGSL defining `@fragment fn fs_main`.
     * @param {string} fragment
     */
    constructor(fragment) {
        const ptr0 = passStringToWasm0(fragment, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webshadermaterial_new(ptr0, len0);
        this.__wbg_ptr = ret;
        WebShaderMaterialFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * three.js `alphaToCoverage`: under MSAA the fragment's alpha is the
     * share of the pixel's samples it covers (return
     * `coverage_alpha(c)`, or write samples with `frag_out`).
     * @param {boolean} on
     */
    setAlphaToCoverage(on) {
        wasm.webshadermaterial_setAlphaToCoverage(this.__wbg_ptr, on);
    }
    /**
     * Consecutive floats of the uniform block starting at float `offset`.
     * @param {number} offset
     * @param {Float32Array | number[]} values
     */
    setDataRange(offset, values) {
        const val2 = +offset;
        const ptr0 = passArrayF32ToWasm0(values, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webshadermaterial_setDataRange(this.__wbg_ptr, val2, ptr0, len0);
    }
    /**
     * The uniform block, as a flat array of floats read four at a time into
     * `u_data.data[0..16]`. Anything past sixty-four floats is ignored.
     *
     * In place: every mesh already holding a `material()` of this one sees
     * it on the next frame, and the cost is one 256-byte write.
     * @param {Float32Array | number[]} data
     */
    setData(data) {
        const ptr0 = passArrayF32ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webshadermaterial_setData(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * Override depth writing: by default opaque writes and blended does not.
     * @param {boolean} write
     */
    setDepthWrite(write) {
        wasm.webshadermaterial_setDepthWrite(this.__wbg_ptr, write);
    }
    /**
     * `setMap` for a texture made from raw data (three.js `DataTexture`).
     * @param {number} slot
     * @param {WebDataTexture} tex
     */
    setMapData(slot, tex) {
        _assertClass(tex, WebDataTexture);
        wasm.webshadermaterial_setMapData(this.__wbg_ptr, slot, tex.__wbg_ptr);
    }
    /**
     * A texture bound as `u_tex{slot}` (0 to 3), sampled with `u_samp`: the
     * material's `maps`, which the renderer uploads and caches itself as it
     * does a standard material's — so on WebGL2 as on WebGPU, with no GPU
     * handle of the page's. The slots are positional: a slot set past the
     * last one fills those between with the same texture.
     * @param {number} slot
     * @param {WebTexture} tex
     */
    setMap(slot, tex) {
        _assertClass(tex, WebTexture);
        wasm.webshadermaterial_setMap(this.__wbg_ptr, slot, tex.__wbg_ptr);
    }
    /**
     * @param {number} opacity
     */
    setOpacity(opacity) {
        wasm.webshadermaterial_setOpacity(this.__wbg_ptr, opacity);
    }
    /**
     * Draw in the screen-space pass, with the opaque scene available to
     * sample — what screen-space refraction needs.
     * @param {boolean} on
     */
    setScreenSpace(on) {
        wasm.webshadermaterial_setScreenSpace(this.__wbg_ptr, on);
    }
    /**
     * `0` FrontSide, `1` BackSide, `2` DoubleSide — three.js's `side`.
     * @param {number} side
     */
    setSide(side) {
        wasm.webshadermaterial_setSide(this.__wbg_ptr, side);
    }
    /**
     * Overwrite part of a storage slot from float `offset` on, and upload only
     * that part. For changing a few objects' attributes out of many.
     * @param {number} slot
     * @param {number} offset
     * @param {Float32Array | number[]} data
     */
    setStorageRange(slot, offset, data) {
        const val2 = +slot;
        const val3 = +offset;
        const ptr0 = passArrayF32ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webshadermaterial_setStorageRange(this.__wbg_ptr, val2, val3, ptr0, len0);
    }
    /**
     * One of the three storage slots, read as `s0(i)`, `s1(i)` or `s2(i)`.
     *
     * Use those rather than `u_s0[i]`: on WebGL2 there are no storage buffers
     * and the same data arrives as a texture instead, which the accessors
     * know about and a raw index does not.
     *
     * In place, like [`setData`](Self::set_data); the whole slot is uploaded
     * once, on the next frame.
     * @param {number} slot
     * @param {Float32Array | number[]} data
     */
    setStorage(slot, data) {
        const val2 = +slot;
        const ptr0 = passArrayF32ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webshadermaterial_setStorage(this.__wbg_ptr, val2, ptr0, len0);
    }
    /**
     * @param {boolean} transparent
     */
    setTransparent(transparent) {
        wasm.webshadermaterial_setTransparent(this.__wbg_ptr, transparent);
    }
    /**
     * One float of the uniform block: `index` 5 is `u_data.data[1].y`.
     * In place, like [`setData`](Self::set_data).
     * @param {number} index
     * @param {number} value
     */
    setUniform(index, value) {
        wasm.webshadermaterial_setUniform(this.__wbg_ptr, index, value);
    }
    /**
     * WGSL defining `@vertex fn vs_custom(in: VsIn, ...) -> VsOut`.
     *
     * For anything whose position has to be computed rather than read — a
     * camera-facing ribbon, a strand, a billboard. `standard_vertex(in)` is
     * the built-in transform, so the usual shape is to take its output and
     * move it.
     * @param {string} vertex
     */
    setVertex(vertex) {
        const ptr0 = passStringToWasm0(vertex, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webshadermaterial_setVertex(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * A `FloatType` `Data3DTexture` (one channel). Stored as `R16Float`, the
     * float format that can be filtered everywhere: the volume slots are
     * declared filterable, which `R32Float` is not without an extension.
     * @param {number} slot
     * @param {Float32Array | number[]} data
     * @param {number} width
     * @param {number} height
     * @param {number} depth
     */
    setVolumeF32(slot, data, width, height, depth) {
        const val2 = +slot;
        const val3 = +width;
        const val4 = +height;
        const val5 = +depth;
        const ptr0 = passArrayF32ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webshadermaterial_setVolumeF32(this.__wbg_ptr, val2, ptr0, len0, val3, val4, val5);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * three.js `Data3DTexture` bound as `u_vol0` (`slot` 0) or `u_vol1` (1),
     * sampled with `u_vol_samp` or read with `textureLoad`. 8-bit data, x
     * fastest: `channels` 1 is `RedFormat` (`R8Unorm`), 4 is `RGBAFormat`.
     *
     * Uploaded to the GPU the WebGPU renderer opened, so a renderer must
     * exist first; WebGL2 has no shared device and is refused.
     * @param {number} slot
     * @param {Uint8Array | number[]} data
     * @param {number} width
     * @param {number} height
     * @param {number} depth
     * @param {number} channels
     */
    setVolume(slot, data, width, height, depth, channels) {
        const val2 = +slot;
        const val3 = +width;
        const val4 = +height;
        const val5 = +depth;
        const val6 = +channels;
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webshadermaterial_setVolume(this.__wbg_ptr, val2, ptr0, len0, val3, val4, val5, val6);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Compile-check the shader, returning the error or `undefined`.
     *
     * Always `undefined` in a browser: naga is not in wgpu's wasm build, so
     * there is nothing to check against and the browser's own WGSL compiler
     * reports to the console instead. `validationAvailable()` says so rather
     * than letting an always-passing check look like a passing one.
     * @returns {string | undefined}
     */
    validate() {
        const ret = wasm.webshadermaterial_validate(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * Whether [`validate`](Self::validate) can check anything here.
     * @returns {boolean}
     */
    static validationAvailable() {
        const ret = wasm.webshadermaterial_validationAvailable();
        return ret !== 0;
    }
}
if (Symbol.dispose) WebShaderMaterial.prototype[Symbol.dispose] = WebShaderMaterial.prototype.free;

export class WebShape {
    static __wrap(ptr) {
        const obj = Object.create(WebShape.prototype);
        obj.__wbg_ptr = ptr;
        WebShapeFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebShapeFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webshape_free(ptr, 0);
    }
    /**
     * @param {WebPath} hole
     */
    addHole(hole) {
        _assertClass(hole, WebPath);
        wasm.webshape_addHole(this.__wbg_ptr, hole.__wbg_ptr);
    }
    /**
     * @param {WebPath} outline
     * @returns {WebShape}
     */
    static fromPath(outline) {
        _assertClass(outline, WebPath);
        const ret = wasm.webshape_fromPath(outline.__wbg_ptr);
        return WebShape.__wrap(ret);
    }
    /**
     * Read SVG path data as an outline plus holes: first subpath is the
     * outline, the rest are holes.
     * @param {string} d
     * @returns {WebShape}
     */
    static fromSvgPathData(d) {
        const ptr0 = passStringToWasm0(d, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webshape_fromSvgPathData(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WebShape.__wrap(ret[0]);
    }
    constructor() {
        const ret = wasm.webshape_new();
        this.__wbg_ptr = ret;
        WebShapeFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Outline then holes, as one `d` string. Fill it with
     * `fill-rule="evenodd"` — see the Rust-side docs for why.
     * @param {number} precision
     * @returns {string}
     */
    toSvgPathData(precision) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.webshape_toSvgPathData(this.__wbg_ptr, precision);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) WebShape.prototype[Symbol.dispose] = WebShape.prototype.free;

/**
 * A three.js `Path` (the shim's `Path`, and the outline of its `Shape`).
 */
export class WebShapeCurvePath {
    static __wrap(ptr) {
        const obj = Object.create(WebShapeCurvePath.prototype);
        obj.__wbg_ptr = ptr;
        WebShapeCurvePathFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebShapeCurvePathFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webshapecurvepath_free(ptr, 0);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} radius
     * @param {number} start
     * @param {number} end
     * @param {boolean} clockwise
     */
    absarc(x, y, radius, start, end, clockwise) {
        wasm.webshapecurvepath_absarc(this.__wbg_ptr, x, y, radius, start, end, clockwise);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} x_radius
     * @param {number} y_radius
     * @param {number} start
     * @param {number} end
     * @param {boolean} clockwise
     * @param {number} rotation
     */
    absellipse(x, y, x_radius, y_radius, start, end, clockwise, rotation) {
        wasm.webshapecurvepath_absellipse(this.__wbg_ptr, x, y, x_radius, y_radius, start, end, clockwise, rotation);
    }
    /**
     * @param {number} x0
     * @param {number} y0
     * @param {number} x1
     * @param {number} y1
     * @param {number} x2
     * @param {number} y2
     * @param {number} x3
     * @param {number} y3
     */
    addCubicCurve(x0, y0, x1, y1, x2, y2, x3, y3) {
        wasm.webshapecurvepath_addCubicCurve(this.__wbg_ptr, x0, y0, x1, y1, x2, y2, x3, y3);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} x_radius
     * @param {number} y_radius
     * @param {number} start
     * @param {number} end
     * @param {boolean} clockwise
     * @param {number} rotation
     */
    addEllipseCurve(x, y, x_radius, y_radius, start, end, clockwise, rotation) {
        wasm.webshapecurvepath_addEllipseCurve(this.__wbg_ptr, x, y, x_radius, y_radius, start, end, clockwise, rotation);
    }
    /**
     * `CurvePath.add(curve)` for each curve type, the pen untouched.
     * @param {number} x1
     * @param {number} y1
     * @param {number} x2
     * @param {number} y2
     */
    addLineCurve(x1, y1, x2, y2) {
        wasm.webshapecurvepath_addLineCurve(this.__wbg_ptr, x1, y1, x2, y2);
    }
    /**
     * @param {number} x0
     * @param {number} y0
     * @param {number} x1
     * @param {number} y1
     * @param {number} x2
     * @param {number} y2
     */
    addQuadraticCurve(x0, y0, x1, y1, x2, y2) {
        wasm.webshapecurvepath_addQuadraticCurve(this.__wbg_ptr, x0, y0, x1, y1, x2, y2);
    }
    /**
     * @param {Float64Array | number[]} points
     */
    addSplineCurve(points) {
        const ptr0 = passArrayF64ToWasm0(points, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webshapecurvepath_addSplineCurve(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} radius
     * @param {number} start
     * @param {number} end
     * @param {boolean} clockwise
     */
    arc(x, y, radius, start, end, clockwise) {
        wasm.webshapecurvepath_arc(this.__wbg_ptr, x, y, radius, start, end, clockwise);
    }
    /**
     * @returns {boolean}
     */
    get autoClose() {
        const ret = wasm.webshapecurvepath_autoClose(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {number} c1x
     * @param {number} c1y
     * @param {number} c2x
     * @param {number} c2y
     * @param {number} x
     * @param {number} y
     */
    bezierCurveTo(c1x, c1y, c2x, c2y, x, y) {
        wasm.webshapecurvepath_bezierCurveTo(this.__wbg_ptr, c1x, c1y, c2x, c2y, x, y);
    }
    clearCurves() {
        wasm.webshapecurvepath_clearCurves(this.__wbg_ptr);
    }
    /**
     * @returns {WebShapeCurvePath}
     */
    clone() {
        const ret = wasm.webshapecurvepath_clone(this.__wbg_ptr);
        return WebShapeCurvePath.__wrap(ret);
    }
    closePath() {
        wasm.webshapecurvepath_closePath(this.__wbg_ptr);
    }
    /**
     * @returns {number}
     */
    get currentX() {
        const ret = wasm.webshapecurvepath_currentX(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get currentY() {
        const ret = wasm.webshapecurvepath_currentY(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    curveCount() {
        const ret = wasm.webshapecurvepath_curveCount(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Curve `i` as `[kind, …parameters]`: 0 line `x1 y1 x2 y2`, 1 quadratic
     * `x0 y0 x1 y1 x2 y2`, 2 cubic `x0 y0 … x3 y3`, 3 spline `x0 y0 …`,
     * 4 ellipse `x y xRadius yRadius start end clockwise rotation`.
     * @param {number} i
     * @returns {Float64Array | undefined}
     */
    curveData(i) {
        const ret = wasm.webshapecurvepath_curveData(this.__wbg_ptr, i);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        }
        return v1;
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} x_radius
     * @param {number} y_radius
     * @param {number} start
     * @param {number} end
     * @param {boolean} clockwise
     * @param {number} rotation
     */
    ellipse(x, y, x_radius, y_radius, start, end, clockwise, rotation) {
        wasm.webshapecurvepath_ellipse(this.__wbg_ptr, x, y, x_radius, y_radius, start, end, clockwise, rotation);
    }
    /**
     * @returns {Float64Array}
     */
    getCurveLengths() {
        const ret = wasm.webshapecurvepath_getCurveLengths(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {number}
     */
    getLength() {
        const ret = wasm.webshapecurvepath_getLength(this.__wbg_ptr);
        return ret;
    }
    /**
     * `getLengths(divisions)` of the whole path.
     * @param {number} divisions
     * @returns {Float64Array}
     */
    getLengths(divisions) {
        const ret = wasm.webshapecurvepath_getLengths(this.__wbg_ptr, divisions);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} u
     * @returns {Float64Array | undefined}
     */
    getPointAt(u) {
        const ret = wasm.webshapecurvepath_getPointAt(this.__wbg_ptr, u);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        }
        return v1;
    }
    /**
     * `getPoint(t)` as `[x, y]`, or `undefined` where three.js has `null`.
     * @param {number} t
     * @returns {Float64Array | undefined}
     */
    getPoint(t) {
        const ret = wasm.webshapecurvepath_getPoint(this.__wbg_ptr, t);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        }
        return v1;
    }
    /**
     * `getPoints(divisions)`, flattened.
     * @param {number} divisions
     * @returns {Float64Array}
     */
    getPoints(divisions) {
        const ret = wasm.webshapecurvepath_getPoints(this.__wbg_ptr, divisions);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `getSpacedPoints(divisions)`, flattened.
     * @param {number} divisions
     * @returns {Float64Array}
     */
    getSpacedPoints(divisions) {
        const ret = wasm.webshapecurvepath_getSpacedPoints(this.__wbg_ptr, divisions);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} u
     * @returns {Float64Array}
     */
    getTangentAt(u) {
        const ret = wasm.webshapecurvepath_getTangentAt(this.__wbg_ptr, u);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} t
     * @returns {Float64Array}
     */
    getTangent(t) {
        const ret = wasm.webshapecurvepath_getTangent(this.__wbg_ptr, t);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} x
     * @param {number} y
     */
    lineTo(x, y) {
        wasm.webshapecurvepath_lineTo(this.__wbg_ptr, x, y);
    }
    /**
     * @param {number} x
     * @param {number} y
     */
    moveTo(x, y) {
        wasm.webshapecurvepath_moveTo(this.__wbg_ptr, x, y);
    }
    constructor() {
        const ret = wasm.webshapecurvepath_new();
        this.__wbg_ptr = ret;
        WebShapeCurvePathFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {number} cpx
     * @param {number} cpy
     * @param {number} x
     * @param {number} y
     */
    quadraticCurveTo(cpx, cpy, x, y) {
        wasm.webshapecurvepath_quadraticCurveTo(this.__wbg_ptr, cpx, cpy, x, y);
    }
    /**
     * @param {number} x
     * @param {number} y
     */
    setCurrentPoint(x, y) {
        wasm.webshapecurvepath_setCurrentPoint(this.__wbg_ptr, x, y);
    }
    /**
     * `new Path(points)` / `setFromPoints`, points flattened `[x0, y0, …]`.
     * @param {Float64Array | number[]} points
     */
    setFromPoints(points) {
        const ptr0 = passArrayF64ToWasm0(points, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webshapecurvepath_setFromPoints(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {boolean} v
     */
    set autoClose(v) {
        wasm.webshapecurvepath_set_autoClose(this.__wbg_ptr, v);
    }
    /**
     * `splineThru(pts)`, points flattened.
     * @param {Float64Array | number[]} points
     */
    splineThru(points) {
        const ptr0 = passArrayF64ToWasm0(points, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.webshapecurvepath_splineThru(this.__wbg_ptr, ptr0, len0);
    }
}
if (Symbol.dispose) WebShapeCurvePath.prototype[Symbol.dispose] = WebShapeCurvePath.prototype.free;

/**
 * Shapes with their holes, as a list — what the shape geometries take and
 * `ShapePath.toShapes` / `Font.generateShapes` return.
 */
export class WebShapeList {
    static __wrap(ptr) {
        const obj = Object.create(WebShapeList.prototype);
        obj.__wbg_ptr = ptr;
        WebShapeListFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebShapeListFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webshapelist_free(ptr, 0);
    }
    /**
     * Append a hole to the last shape.
     * @param {WebShapeCurvePath} hole
     */
    addHole(hole) {
        _assertClass(hole, WebShapeCurvePath);
        wasm.webshapelist_addHole(this.__wbg_ptr, hole.__wbg_ptr);
    }
    /**
     * Append a shape whose outline is (a copy of) `outline`.
     * @param {WebShapeCurvePath} outline
     */
    addShape(outline) {
        _assertClass(outline, WebShapeCurvePath);
        wasm.webshapelist_addShape(this.__wbg_ptr, outline.__wbg_ptr);
    }
    /**
     * @param {number} i
     * @returns {number}
     */
    holeCount(i) {
        const ret = wasm.webshapelist_holeCount(this.__wbg_ptr, i);
        return ret >>> 0;
    }
    /**
     * @param {number} i
     * @param {number} j
     * @returns {WebShapeCurvePath | undefined}
     */
    hole(i, j) {
        const ret = wasm.webshapelist_hole(this.__wbg_ptr, i, j);
        return ret === 0 ? undefined : WebShapeCurvePath.__wrap(ret);
    }
    /**
     * @returns {number}
     */
    get length() {
        const ret = wasm.webshapelist_length(this.__wbg_ptr);
        return ret >>> 0;
    }
    constructor() {
        const ret = wasm.webshapelist_new();
        this.__wbg_ptr = ret;
        WebShapeListFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {number} i
     * @returns {WebShapeCurvePath | undefined}
     */
    outline(i) {
        const ret = wasm.webshapelist_outline(this.__wbg_ptr, i);
        return ret === 0 ? undefined : WebShapeCurvePath.__wrap(ret);
    }
    /**
     * `ShapePath.toShapes(isCCW)`, taking this list's outlines as the
     * subpaths (their holes are ignored).
     * @param {boolean} is_ccw
     * @returns {WebShapeList}
     */
    toShapes(is_ccw) {
        const ret = wasm.webshapelist_toShapes(this.__wbg_ptr, is_ccw);
        return WebShapeList.__wrap(ret);
    }
}
if (Symbol.dispose) WebShapeList.prototype[Symbol.dispose] = WebShapeList.prototype.free;

export class WebSimplexNoise {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebSimplexNoiseFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_websimplexnoise_free(ptr, 0);
    }
    constructor() {
        const ret = wasm.websimplexnoise_new();
        this.__wbg_ptr = ret;
        WebSimplexNoiseFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {number} x
     * @param {number} y
     * @returns {number}
     */
    noise2(x, y) {
        const ret = wasm.websimplexnoise_noise2(this.__wbg_ptr, x, y);
        return ret;
    }
}
if (Symbol.dispose) WebSimplexNoise.prototype[Symbol.dispose] = WebSimplexNoise.prototype.free;

export class WebSphere {
    static __wrap(ptr) {
        const obj = Object.create(WebSphere.prototype);
        obj.__wbg_ptr = ptr;
        WebSphereFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebSphereFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_websphere_free(ptr, 0);
    }
    /**
     * @param {WebVector3} p
     * @returns {boolean}
     */
    containsPoint(p) {
        _assertClass(p, WebVector3);
        const ret = wasm.websphere_containsPoint(this.__wbg_ptr, p.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {WebVector3} center
     * @param {number} radius
     */
    constructor(center, radius) {
        _assertClass(center, WebVector3);
        const ret = wasm.websphere_new(center.__wbg_ptr, radius);
        this.__wbg_ptr = ret;
        WebSphereFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebSphere.prototype[Symbol.dispose] = WebSphere.prototype.free;

export class WebSpherical {
    static __wrap(ptr) {
        const obj = Object.create(WebSpherical.prototype);
        obj.__wbg_ptr = ptr;
        WebSphericalFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebSphericalFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webspherical_free(ptr, 0);
    }
    /**
     * @param {number} radius
     * @param {number} phi
     * @param {number} theta
     */
    constructor(radius, phi, theta) {
        const ret = wasm.webspherical_new(radius, phi, theta);
        this.__wbg_ptr = ret;
        WebSphericalFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {WebVector3} v
     * @returns {WebSpherical}
     */
    static setFromVector3(v) {
        _assertClass(v, WebVector3);
        const ret = wasm.webspherical_setFromVector3(v.__wbg_ptr);
        return WebSpherical.__wrap(ret);
    }
}
if (Symbol.dispose) WebSpherical.prototype[Symbol.dispose] = WebSpherical.prototype.free;

export class WebStats {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebStatsFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webstats_free(ptr, 0);
    }
    begin() {
        wasm.webstats_begin(this.__wbg_ptr);
    }
    end() {
        wasm.webstats_end(this.__wbg_ptr);
    }
    /**
     * @returns {number}
     */
    get fps() {
        const ret = wasm.webstats_fps(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get frameMs() {
        const ret = wasm.webstats_frameMs(this.__wbg_ptr);
        return ret;
    }
    constructor() {
        const ret = wasm.webstats_new();
        this.__wbg_ptr = ret;
        WebStatsFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebStats.prototype[Symbol.dispose] = WebStats.prototype.free;

export class WebStlLoader {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebStlLoaderFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webstlloader_free(ptr, 0);
    }
    constructor() {
        const ret = wasm.webstlloader_new();
        this.__wbg_ptr = ret;
        WebStlLoaderFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {Uint8Array | number[]} bytes
     * @returns {WebGeometry}
     */
    parse(bytes) {
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webstlloader_parse(this.__wbg_ptr, ptr0, len0);
        return WebGeometry.__wrap(ret);
    }
}
if (Symbol.dispose) WebStlLoader.prototype[Symbol.dispose] = WebStlLoader.prototype.free;

/**
 * A mesh from `WebSdf.surfaceNets`, as flat arrays.
 */
export class WebSurfaceNets {
    static __wrap(ptr) {
        const obj = Object.create(WebSurfaceNets.prototype);
        obj.__wbg_ptr = ptr;
        WebSurfaceNetsFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebSurfaceNetsFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_websurfacenets_free(ptr, 0);
    }
    /**
     * @returns {Uint32Array}
     */
    get index() {
        const ret = wasm.websurfacenets_index(this.__wbg_ptr);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {Float32Array}
     */
    get normal() {
        const ret = wasm.websurfacenets_normal(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {Float32Array}
     */
    get position() {
        const ret = wasm.websurfacenets_position(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
}
if (Symbol.dispose) WebSurfaceNets.prototype[Symbol.dispose] = WebSurfaceNets.prototype.free;

export class WebSvgRenderer {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebSvgRendererFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_websvgrenderer_free(ptr, 0);
    }
    /**
     * Go back to taking the background from the scene.
     */
    clearClearColor() {
        wasm.websvgrenderer_clearClearColor(this.__wbg_ptr);
    }
    /**
     * @returns {number}
     */
    get height() {
        const ret = wasm.websvgrenderer_height(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} w
     * @param {number} h
     */
    constructor(w, h) {
        const ret = wasm.websvgrenderer_new(w, h);
        this.__wbg_ptr = ret;
        WebSvgRendererFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {WebScene} scene
     * @param {WebCamera} camera
     * @returns {string}
     */
    renderToString(scene, camera) {
        let deferred1_0;
        let deferred1_1;
        try {
            _assertClass(scene, WebScene);
            _assertClass(camera, WebCamera);
            const ret = wasm.websvgrenderer_renderToString(this.__wbg_ptr, scene.__wbg_ptr, camera.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Emit `scene.background` as a full-canvas rect. Off gives a transparent
     * document that sits on whatever is behind it in the page.
     * @param {boolean} on
     */
    setBackground(on) {
        wasm.websvgrenderer_setBackground(this.__wbg_ptr, on);
    }
    /**
     * Background colour as `0xRRGGBB`, overriding `scene.background`. Mirrors
     * three.js's `setClearColor`.
     * @param {number} hex
     * @param {number} alpha
     */
    setClearColor(hex, alpha) {
        wasm.websvgrenderer_setClearColor(this.__wbg_ptr, hex, alpha);
    }
    /**
     * @param {boolean} on
     */
    setCullBackfaces(on) {
        wasm.websvgrenderer_setCullBackfaces(this.__wbg_ptr, on);
    }
    /**
     * Draw a face's edges as Bézier curves when a straight one would miss the
     * real surface by more than this many pixels. Pass a value of 0 or less to
     * keep every edge straight.
     * @param {number} px
     */
    setCurveTolerance(px) {
        wasm.websvgrenderer_setCurveTolerance(this.__wbg_ptr, px);
    }
    /**
     * Split faces spanning more than this fraction of their own distance from
     * the camera, so the depth sort has something meaningful to order. 0 or
     * less disables splitting.
     * @param {number} tolerance
     */
    setDepthSplit(tolerance) {
        wasm.websvgrenderer_setDepthSplit(this.__wbg_ptr, tolerance);
    }
    /**
     * Decimal places kept on coordinates. Lower is a smaller document.
     * @param {number} places
     */
    setPrecision(places) {
        wasm.websvgrenderer_setPrecision(this.__wbg_ptr, places);
    }
    /**
     * Hairline stroke per face, in pixels, that hides the light seams SVG
     * leaves along shared edges. 0 disables it.
     * @param {number} px
     */
    setSeamStroke(px) {
        wasm.websvgrenderer_setSeamStroke(this.__wbg_ptr, px);
    }
    /**
     * `0` lit (default), `1` flat material colour, `2` wireframe.
     * @param {number} mode
     */
    setShading(mode) {
        wasm.websvgrenderer_setShading(this.__wbg_ptr, mode);
    }
    /**
     * Resize the canvas, keeping every option set so far.
     * @param {number} width
     * @param {number} height
     */
    setSize(width, height) {
        wasm.websvgrenderer_setSize(this.__wbg_ptr, width, height);
    }
    /**
     * Depth-sort faces back to front. Off only makes sense when the caller has
     * already ordered the scene.
     * @param {boolean} on
     */
    setSort(on) {
        wasm.websvgrenderer_setSort(this.__wbg_ptr, on);
    }
    /**
     * Same three.js constants as
     * [`WebRenderer::setToneMapping`](WebRenderer::set_tone_mapping): `0`
     * NoToneMapping, `1` Linear, `4` ACESFilmic.
     * @param {number} mode
     * @param {number} exposure
     */
    setToneMapping(mode, exposure) {
        wasm.websvgrenderer_setToneMapping(this.__wbg_ptr, mode, exposure);
    }
    /**
     * @returns {number}
     */
    get width() {
        const ret = wasm.websvgrenderer_width(this.__wbg_ptr);
        return ret >>> 0;
    }
}
if (Symbol.dispose) WebSvgRenderer.prototype[Symbol.dispose] = WebSvgRenderer.prototype.free;

export class WebTexture {
    static __wrap(ptr) {
        const obj = Object.create(WebTexture.prototype);
        obj.__wbg_ptr = ptr;
        WebTextureFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebTextureFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webtexture_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    height() {
        const ret = wasm.webtexture_height(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} width
     * @param {number} height
     * @param {Uint8Array | number[]} data
     */
    constructor(width, height, data) {
        const val2 = +width;
        const val3 = +height;
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webtexture_new(val2, val3, ptr0, len0);
        this.__wbg_ptr = ret;
        WebTextureFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * three.js `Texture.channel`: the uv set the texture is read through —
     * 0 the geometry's `uv`, 1–3 its `uv1`, `uv2`, `uv3`.
     * @param {number} channel
     */
    setChannel(channel) {
        wasm.webtexture_setChannel(this.__wbg_ptr, channel);
    }
    /**
     * Set sampler filter/wrap — see [`set_texture_filters`].
     * @param {number} mag
     * @param {number} min
     * @param {number} wrap_s
     * @param {number} wrap_t
     */
    setFilters(mag, min, wrap_s, wrap_t) {
        wasm.webtexture_setFilters(this.__wbg_ptr, mag, min, wrap_s, wrap_t);
    }
    /**
     * three.js `texture.colorSpace`: `true` for `SRGBColorSpace` (the bytes
     * are sRGB-encoded and the sampler decodes them), `false` for none or
     * linear. Applies to every format with an sRGB twin (8-bit RGBA and the
     * BC1, BC3, BC7, ETC2 and ASTC colour formats); others are left as they are.
     * A material bound to the texture before the change keeps the old one
     * until it is bound again.
     * @param {boolean} srgb
     */
    setSrgb(srgb) {
        wasm.webtexture_setSrgb(this.__wbg_ptr, srgb);
    }
    /**
     * three.js `Texture.matrix` as its top two rows, `(a, b, c)` and
     * `(d, e, f)`: `u' = a·u + b·v + c`, `v' = d·u + e·v + f`. What
     * `offset`, `repeat`, `rotation` and `center` compose to
     * (`Matrix3.setUvTransform`), or a matrix set by hand.
     * @param {number} a
     * @param {number} b
     * @param {number} c
     * @param {number} d
     * @param {number} e
     * @param {number} f
     */
    setUvMatrix(a, b, c, d, e, f) {
        wasm.webtexture_setUvMatrix(this.__wbg_ptr, a, b, c, d, e, f);
    }
    /**
     * three.js `Texture.offset` / `Texture.repeat` — the UV sub-rectangle this
     * texture covers. What lets several meshes share one atlas.
     * @param {number} ox
     * @param {number} oy
     * @param {number} rx
     * @param {number} ry
     */
    setUvTransform(ox, oy, rx, ry) {
        wasm.webtexture_setUvTransform(this.__wbg_ptr, ox, oy, rx, ry);
    }
    /**
     * @param {number} r
     * @param {number} g
     * @param {number} b
     * @param {number} a
     * @returns {WebTexture}
     */
    static solid(r, g, b, a) {
        const ret = wasm.webtexture_solid(r, g, b, a);
        return WebTexture.__wrap(ret);
    }
    /**
     * The texture's id, for `WebRenderer.releaseTextureId` (three.js
     * `texture.dispose()`). A number: ids stay far below 2^53.
     * @returns {number}
     */
    get textureId() {
        const ret = wasm.webtexture_textureId(this.__wbg_ptr);
        return ret;
    }
    /**
     * A second handle on the same pixels, carrying its own UV transform.
     *
     * `Texture`'s bytes live behind their own `Arc`, so this clones a handle
     * and not an image — and the renderer keys its GPU cache on those bytes,
     * so every view of one buffer shares a single upload between them.
     *
     * This is what lets a body split into patches for tile streaming still
     * cost one texture per map at level 0: eight patches over one map, each
     * addressing its own quarter through `offset`/`repeat`, instead of eight
     * sliced copies uploaded separately.
     * @param {number} ox
     * @param {number} oy
     * @param {number} rx
     * @param {number} ry
     * @returns {WebDataTexture}
     */
    view(ox, oy, rx, ry) {
        const ret = wasm.webtexture_view(this.__wbg_ptr, ox, oy, rx, ry);
        return WebDataTexture.__wrap(ret);
    }
    /**
     * @returns {number}
     */
    width() {
        const ret = wasm.webtexture_width(this.__wbg_ptr);
        return ret >>> 0;
    }
}
if (Symbol.dispose) WebTexture.prototype[Symbol.dispose] = WebTexture.prototype.free;

/**
 * three.js r165's `SimplexNoise`, seeded with the 256 bytes three.js draws
 * as `Math.floor(r.random() * 256)` — see `crate::extras::ThreeSimplexNoise`.
 */
export class WebThreeSimplexNoise {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebThreeSimplexNoiseFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webthreesimplexnoise_free(ptr, 0);
    }
    /**
     * `permutation`: 256 values in `0..=255`.
     * @param {Uint8Array | number[]} permutation
     */
    constructor(permutation) {
        const ptr0 = passArray8ToWasm0(permutation, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webthreesimplexnoise_new(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        WebThreeSimplexNoiseFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {number}
     */
    noise3d(x, y, z) {
        const ret = wasm.webthreesimplexnoise_noise3d(this.__wbg_ptr, x, y, z);
        return ret;
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} w
     * @returns {number}
     */
    noise4d(x, y, z, w) {
        const ret = wasm.webthreesimplexnoise_noise4d(this.__wbg_ptr, x, y, z, w);
        return ret;
    }
    /**
     * @param {number} x
     * @param {number} y
     * @returns {number}
     */
    noise(x, y) {
        const ret = wasm.webthreesimplexnoise_noise(this.__wbg_ptr, x, y);
        return ret;
    }
}
if (Symbol.dispose) WebThreeSimplexNoise.prototype[Symbol.dispose] = WebThreeSimplexNoise.prototype.free;

export class WebTimeSmear {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebTimeSmearFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webtimesmear_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get frameCount() {
        const ret = wasm.webtimesmear_frameCount(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Frame `i` as RGBA8 in a look: `'faithful'`, `'ghost'`, `'raw'`,
     * `'echo'` or `'source'`. `gain` omitted: the look's own.
     * @param {number} i
     * @param {string | null} [look]
     * @param {number | null} [gain]
     * @returns {Uint8Array}
     */
    frame(i, look, gain) {
        const val2 = +i;
        const val3 = +(isLikeNone(gain) ? Number.MAX_SAFE_INTEGER : Math.fround(gain));
        var ptr0 = isLikeNone(look) ? 0 : passStringToWasm0(look, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len0 = WASM_VECTOR_LEN;
        const ret = wasm.webtimesmear_frame(this.__wbg_ptr, val2, ptr0, len0, val3);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v4 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v4;
    }
    /**
     * @returns {number}
     */
    get height() {
        const ret = wasm.webtimesmear_height(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * The same, as an `ImageData` for a 2D canvas's `putImageData`.
     * @param {number} i
     * @param {string | null} [look]
     * @param {number | null} [gain]
     * @returns {ImageData}
     */
    imageData(i, look, gain) {
        const val2 = +i;
        const val3 = +(isLikeNone(gain) ? Number.MAX_SAFE_INTEGER : Math.fround(gain));
        var ptr0 = isLikeNone(look) ? 0 : passStringToWasm0(look, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len0 = WASM_VECTOR_LEN;
        const ret = wasm.webtimesmear_imageData(this.__wbg_ptr, val2, ptr0, len0, val3);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
    }
    /**
     * An empty clip of `width × height` frames; `frames`, if given, is RGBA8
     * frames back to back.
     * @param {number} width
     * @param {number} height
     * @param {Uint8Array | number[] | null} [frames]
     */
    constructor(width, height, frames) {
        const val2 = +width;
        const val3 = +height;
        var ptr0 = isLikeNone(frames) ? 0 : passArray8ToWasm0(frames, wasm.__wbindgen_malloc);
        var len0 = WASM_VECTOR_LEN;
        const ret = wasm.webtimesmear_new(val2, val3, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        WebTimeSmearFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The current settings, as the object `set` takes.
     * @returns {any}
     */
    params() {
        const ret = wasm.webtimesmear_params(this.__wbg_ptr);
        return ret;
    }
    /**
     * Append one RGBA8 frame.
     * @param {Uint8Array | number[]} rgba
     */
    push(rgba) {
        const ptr0 = passArray8ToWasm0(rgba, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webtimesmear_push(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Change any of `{ strength, reach, rotation, workWidth, adaptive }`;
     * the rest keep their values. `rotation` is `'x'`, `'y'`, `'xy'` or
     * `'yx'`; `adaptive` is a bool or `{ motionRef, floor }`. Re-smears now
     * and returns the milliseconds it took.
     * @param {any} params
     * @returns {number}
     */
    set(params) {
        const ret = wasm.webtimesmear_set(this.__wbg_ptr, params);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * @returns {number}
     */
    get width() {
        const ret = wasm.webtimesmear_width(this.__wbg_ptr);
        return ret >>> 0;
    }
}
if (Symbol.dispose) WebTimeSmear.prototype[Symbol.dispose] = WebTimeSmear.prototype.free;

export class WebTrackballControls {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebTrackballControlsFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webtrackballcontrols_free(ptr, 0);
    }
    /**
     * @param {WebCamera} camera
     */
    constructor(camera) {
        _assertClass(camera, WebCamera);
        const ret = wasm.webtrackballcontrols_new(camera.__wbg_ptr);
        this.__wbg_ptr = ret;
        WebTrackballControlsFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {WebCamera} camera
     * @param {number} dx
     * @param {number} dy
     * @param {number} wheel
     * @param {boolean} rotating
     * @param {boolean} panning
     * @param {number} w
     * @param {number} h
     */
    update(camera, dx, dy, wheel, rotating, panning, w, h) {
        _assertClass(camera, WebCamera);
        wasm.webtrackballcontrols_update(this.__wbg_ptr, camera.__wbg_ptr, dx, dy, wheel, rotating, panning, w, h);
    }
}
if (Symbol.dispose) WebTrackballControls.prototype[Symbol.dispose] = WebTrackballControls.prototype.free;

/**
 * three.js r165 `TransformControls`, its gizmo and its drag plane.
 */
export class WebTransformControls {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebTransformControlsFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webtransformcontrols_free(ptr, 0);
    }
    /**
     * @returns {Array<any>}
     */
    detach() {
        const ret = wasm.webtransformcontrols_detach(this.__wbg_ptr);
        return ret;
    }
    /**
     * A property by its three.js name (`axis`, `mode`, `space`, `size`,
     * `dragging`, `enabled`, `translationSnap`, `rotationSnap`,
     * `scaleSnap`, `showX/Y/Z`, `rotationAngle`).
     * @param {string} name
     * @returns {any}
     */
    getProperty(name) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webtransformcontrols_getProperty(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * How many handles the gizmo has (all modes and groups).
     * @returns {number}
     */
    handleCount() {
        const ret = wasm.webtransformcontrols_handleCount(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Handle `i`'s baked geometry: `{ position, normal?, uv?, index? }`.
     * @param {number} i
     * @returns {any}
     */
    handleGeometry(i) {
        const ret = wasm.webtransformcontrols_handleGeometry(this.__wbg_ptr, i);
        return ret;
    }
    /**
     * `{ group: 'gizmo'|'picker'|'helper', mode, name, tag, line, material }`
     * for handle `i`, in the order three.js adds them.
     * @param {number} i
     * @returns {any}
     */
    handleInfo(i) {
        const ret = wasm.webtransformcontrols_handleInfo(this.__wbg_ptr, i);
        return ret;
    }
    /**
     * Per handle `[px, py, pz, qx, qy, qz, qw, sx, sy, sz, visible]`.
     * @returns {Float64Array}
     */
    handleStates() {
        const ret = wasm.webtransformcontrols_handleStates(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {number}
     */
    static materialCount() {
        const ret = wasm.webtransformcontrols_materialCount();
        return ret >>> 0;
    }
    /**
     * `{ line, color, opacity }` for material `i` as three.js creates it.
     * @param {number} i
     * @returns {any}
     */
    static materialInfo(i) {
        const ret = wasm.webtransformcontrols_materialInfo(i);
        return ret;
    }
    /**
     * Per material `[color, opacity]`.
     * @returns {Float64Array}
     */
    materialStates() {
        const ret = wasm.webtransformcontrols_materialStates(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    constructor() {
        const ret = wasm.webtransformcontrols_new();
        this.__wbg_ptr = ret;
        WebTransformControlsFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The drag plane's geometry, `PlaneGeometry(100000, 100000, 2, 2)`.
     * @returns {any}
     */
    static planeGeometry() {
        const ret = wasm.webtransformcontrols_planeGeometry();
        return ret;
    }
    /**
     * The drag plane's `[px, py, pz, qx, qy, qz, qw]`.
     * @returns {Float64Array}
     */
    planeTransform() {
        const ret = wasm.webtransformcontrols_planeTransform(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {boolean} has_pointer
     * @param {number} x
     * @param {number} y
     * @param {number} button
     * @param {Float64Array | number[] | null | undefined} object
     * @param {Float64Array | number[]} camera
     * @returns {Array<any>}
     */
    pointerDown(has_pointer, x, y, button, object, camera) {
        const val3 = +has_pointer;
        const val4 = +x;
        const val5 = +y;
        const val6 = +button;
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = isLikeNone(object) ? 0 : passArrayF64ToWasm0(object, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF64ToWasm0(camera, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
            throw e;
        }
        const ret = wasm.webtransformcontrols_pointerDown(this.__wbg_ptr, val3, val4, val5, val6, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * `pointerHover` with the name of the picker handle the cast hit.
     * @param {string | null} [hit]
     * @returns {Array<any>}
     */
    pointerHover(hit) {
        var ptr0 = isLikeNone(hit) ? 0 : passStringToWasm0(hit, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len0 = WASM_VECTOR_LEN;
        const ret = wasm.webtransformcontrols_pointerHover(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * @param {boolean} has_pointer
     * @param {number} x
     * @param {number} y
     * @param {number} button
     * @param {Float64Array | number[] | null | undefined} object
     * @param {Float64Array | number[]} camera
     * @returns {Array<any>}
     */
    pointerMove(has_pointer, x, y, button, object, camera) {
        const val3 = +has_pointer;
        const val4 = +x;
        const val5 = +y;
        const val6 = +button;
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = isLikeNone(object) ? 0 : passArrayF64ToWasm0(object, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF64ToWasm0(camera, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
            throw e;
        }
        const ret = wasm.webtransformcontrols_pointerMove(this.__wbg_ptr, val3, val4, val5, val6, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * @param {boolean} has_pointer
     * @param {number} button
     * @returns {Array<any>}
     */
    pointerUp(has_pointer, button) {
        const ret = wasm.webtransformcontrols_pointerUp(this.__wbg_ptr, has_pointer, button);
        return ret;
    }
    /**
     * @returns {Array<any>}
     */
    reset() {
        const ret = wasm.webtransformcontrols_reset(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {boolean} on
     */
    setHasObject(on) {
        wasm.webtransformcontrols_setHasObject(this.__wbg_ptr, on);
    }
    /**
     * Set a property; the events three.js's setter dispatches.
     * @param {string} name
     * @param {any} value
     * @returns {Array<any>}
     */
    setProperty(name, value) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.webtransformcontrols_setProperty(this.__wbg_ptr, ptr0, len0, value);
        return ret;
    }
    /**
     * `updateMatrixWorld`: the object (see the shim for the layout; omit
     * for none), the camera, and the control's own `matrixWorld`.
     * @param {Float64Array | number[] | null | undefined} object
     * @param {Float64Array | number[]} camera
     * @param {Float64Array | number[]} controls_world
     */
    updateMatrixWorld(object, camera, controls_world) {
        let ptr0, len0, ptr1, len1, ptr2, len2;
        try {
            ptr0 = isLikeNone(object) ? 0 : passArrayF64ToWasm0(object, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayF64ToWasm0(camera, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passArrayF64ToWasm0(controls_world, wasm.__wbindgen_malloc);
            len2 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 8, 8); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
            throw e;
        }
        wasm.webtransformcontrols_updateMatrixWorld(this.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2);
    }
    /**
     * Whether `pointerHover` casts (an object attached, not dragging).
     * @returns {boolean}
     */
    wantsHover() {
        const ret = wasm.webtransformcontrols_wantsHover(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * `worldPosition, worldPositionStart, worldQuaternion,
     * worldQuaternionStart, cameraPosition, cameraQuaternion, pointStart,
     * pointEnd, rotationAxis, eye` flattened (33 numbers).
     * @returns {Float64Array}
     */
    worldState() {
        const ret = wasm.webtransformcontrols_worldState(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
}
if (Symbol.dispose) WebTransformControls.prototype[Symbol.dispose] = WebTransformControls.prototype.free;

export class WebTriangle {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebTriangleFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webtriangle_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    area() {
        const ret = wasm.webtriangle_area(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {WebVector3} a
     * @param {WebVector3} b
     * @param {WebVector3} c
     */
    constructor(a, b, c) {
        _assertClass(a, WebVector3);
        _assertClass(b, WebVector3);
        _assertClass(c, WebVector3);
        const ret = wasm.webtriangle_new(a.__wbg_ptr, b.__wbg_ptr, c.__wbg_ptr);
        this.__wbg_ptr = ret;
        WebTriangleFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {WebVector3}
     */
    normal() {
        const ret = wasm.webtriangle_normal(this.__wbg_ptr);
        return WebVector3.__wrap(ret);
    }
}
if (Symbol.dispose) WebTriangle.prototype[Symbol.dispose] = WebTriangle.prototype.free;

/**
 * `new TubeGeometry(path, …)`: the geometry and the frames three.js keeps
 * on it.
 */
export class WebTubeResult {
    static __wrap(ptr) {
        const obj = Object.create(WebTubeResult.prototype);
        obj.__wbg_ptr = ptr;
        WebTubeResultFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebTubeResultFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webtuberesult_free(ptr, 0);
    }
    /**
     * Tangents, normals, binormals: each `tubularSegments + 1` xyz.
     * @returns {Float64Array}
     */
    frames() {
        const ret = wasm.webtuberesult_frames(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * The geometry (once).
     * @returns {WebGeometry | undefined}
     */
    geometry() {
        const ret = wasm.webtuberesult_geometry(this.__wbg_ptr);
        return ret === 0 ? undefined : WebGeometry.__wrap(ret);
    }
}
if (Symbol.dispose) WebTubeResult.prototype[Symbol.dispose] = WebTubeResult.prototype.free;

export class WebVector2 {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebVector2Finalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webvector2_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.__wbg_get_webvector2_x(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.__wbg_get_webvector2_y(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set x(arg0) {
        wasm.__wbg_set_webvector2_x(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set y(arg0) {
        wasm.__wbg_set_webvector2_y(this.__wbg_ptr, arg0);
    }
    /**
     * @param {WebVector2} o
     * @returns {number}
     */
    dot(o) {
        _assertClass(o, WebVector2);
        const ret = wasm.webvector2_dot(this.__wbg_ptr, o.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    lengthSq() {
        const ret = wasm.webvector2_lengthSq(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    length() {
        const ret = wasm.webvector2_length(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} x
     * @param {number} y
     */
    constructor(x, y) {
        const ret = wasm.webvector2_new(x, y);
        this.__wbg_ptr = ret;
        WebVector2Finalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebVector2.prototype[Symbol.dispose] = WebVector2.prototype.free;

export class WebVector3 {
    static __wrap(ptr) {
        const obj = Object.create(WebVector3.prototype);
        obj.__wbg_ptr = ptr;
        WebVector3Finalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebVector3Finalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webvector3_free(ptr, 0);
    }
    /**
     * @param {WebVector3} o
     * @returns {WebVector3}
     */
    add(o) {
        _assertClass(o, WebVector3);
        const ret = wasm.webvector3_add(this.__wbg_ptr, o.__wbg_ptr);
        return WebVector3.__wrap(ret);
    }
    /**
     * @param {WebMatrix4} m
     * @returns {WebVector3}
     */
    applyMatrix4(m) {
        _assertClass(m, WebMatrix4);
        const ret = wasm.webvector3_applyMatrix4(this.__wbg_ptr, m.__wbg_ptr);
        return WebVector3.__wrap(ret);
    }
    /**
     * @param {WebQuaternion} q
     * @returns {WebVector3}
     */
    applyQuaternion(q) {
        _assertClass(q, WebQuaternion);
        const ret = wasm.webvector3_applyQuaternion(this.__wbg_ptr, q.__wbg_ptr);
        return WebVector3.__wrap(ret);
    }
    /**
     * @param {WebVector3} o
     * @returns {WebVector3}
     */
    cross(o) {
        _assertClass(o, WebVector3);
        const ret = wasm.webvector3_cross(this.__wbg_ptr, o.__wbg_ptr);
        return WebVector3.__wrap(ret);
    }
    /**
     * @param {WebVector3} o
     * @returns {number}
     */
    distanceTo(o) {
        _assertClass(o, WebVector3);
        const ret = wasm.webvector3_distanceTo(this.__wbg_ptr, o.__wbg_ptr);
        return ret;
    }
    /**
     * @param {WebVector3} o
     * @returns {number}
     */
    dot(o) {
        _assertClass(o, WebVector3);
        const ret = wasm.webvector3_dot(this.__wbg_ptr, o.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    lengthSq() {
        const ret = wasm.webvector3_lengthSq(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    length() {
        const ret = wasm.webvector3_length(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {WebVector3} o
     * @param {number} t
     * @returns {WebVector3}
     */
    lerp(o, t) {
        _assertClass(o, WebVector3);
        const ret = wasm.webvector3_lerp(this.__wbg_ptr, o.__wbg_ptr, t);
        return WebVector3.__wrap(ret);
    }
    /**
     * @param {number} s
     * @returns {WebVector3}
     */
    multiplyScalar(s) {
        const ret = wasm.webvector3_multiplyScalar(this.__wbg_ptr, s);
        return WebVector3.__wrap(ret);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    constructor(x, y, z) {
        const ret = wasm.webvector3_new(x, y, z);
        this.__wbg_ptr = ret;
        WebVector3Finalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {WebVector3}
     */
    normalize() {
        const ret = wasm.webvector3_normalize(this.__wbg_ptr);
        return WebVector3.__wrap(ret);
    }
    /**
     * @param {WebVector3} o
     * @returns {WebVector3}
     */
    sub(o) {
        _assertClass(o, WebVector3);
        const ret = wasm.webvector3_sub(this.__wbg_ptr, o.__wbg_ptr);
        return WebVector3.__wrap(ret);
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.webvector3_x(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.webvector3_y(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get z() {
        const ret = wasm.webvector3_z(this.__wbg_ptr);
        return ret;
    }
}
if (Symbol.dispose) WebVector3.prototype[Symbol.dispose] = WebVector3.prototype.free;

export class WebVector4 {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebVector4Finalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webvector4_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get w() {
        const ret = wasm.__wbg_get_webvector4_w(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.__wbg_get_webvector4_x(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.__wbg_get_webvector4_y(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get z() {
        const ret = wasm.__wbg_get_webvector4_z(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set w(arg0) {
        wasm.__wbg_set_webvector4_w(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set x(arg0) {
        wasm.__wbg_set_webvector4_x(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set y(arg0) {
        wasm.__wbg_set_webvector4_y(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set z(arg0) {
        wasm.__wbg_set_webvector4_z(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    length() {
        const ret = wasm.webvector4_length(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} w
     */
    constructor(x, y, z, w) {
        const ret = wasm.webvector4_new(x, y, z, w);
        this.__wbg_ptr = ret;
        WebVector4Finalization.register(this, this.__wbg_ptr, this);
        return this;
    }
}
if (Symbol.dispose) WebVector4.prototype[Symbol.dispose] = WebVector4.prototype.free;

/**
 * A lazy renderer's pipelines, to be built from a page's event loop. Hold it
 * past the renderer's own borrow: awaiting `run()` does not lock the renderer.
 */
export class WebWarmup {
    static __wrap(ptr) {
        const obj = Object.create(WebWarmup.prototype);
        obj.__wbg_ptr = ptr;
        WebWarmupFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WebWarmupFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_webwarmup_free(ptr, 0);
    }
    /**
     * How many are built so far.
     * @returns {number}
     */
    get built() {
        const ret = wasm.webwarmup_built(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Build the pipelines one after another, yielding to the browser between
     * them. Resolves with the count built; rejects with the validation
     * errors, one per line, if any pipeline was rejected.
     * @returns {Promise<number>}
     */
    run() {
        const ret = wasm.webwarmup_run(this.__wbg_ptr);
        return ret;
    }
    /**
     * How many pipelines the job builds.
     * @returns {number}
     */
    get total() {
        const ret = wasm.webwarmup_total(this.__wbg_ptr);
        return ret >>> 0;
    }
}
if (Symbol.dispose) WebWarmup.prototype[Symbol.dispose] = WebWarmup.prototype.free;

/**
 * Whether there are writes (numeric or string) or releases waiting.
 * @returns {boolean}
 */
export function animationWritesPending() {
    const ret = wasm.animationWritesPending();
    return ret !== 0;
}

/**
 * The time of day `name` (`"dawn"`, `"day"`, `"sunset"`, `"night"`) over
 * the desert, for lighting a scene: `[sun x, y, z (toward it), sun r, g,
 * b, intensity, zenith r, g, b, horizon r, g, b, haze, glow, sky r, g, b,
 * ground r, g, b, sky intensity, sand r, g, b, shadow r, g, b, stars]`,
 * colours linear.
 * @param {string} name
 * @returns {Float32Array}
 */
export function desertTime(name) {
    const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.desertTime(ptr0, len0);
    var v2 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v2;
}

/**
 * Forget a numbered object.
 * @param {number} key
 */
export function dropAnimationNode(key) {
    wasm.dropAnimationNode(key);
}

/**
 * `AnimationUtils.getKeyframeOrder(times)`.
 * @param {Float64Array | number[]} times
 * @returns {Uint32Array}
 */
export function getKeyframeOrder(times) {
    const ptr0 = passArrayF64ToWasm0(times, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.getKeyframeOrder(ptr0, len0);
    var v2 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v2;
}

/**
 * `ArrowHelper` under its own world matrix: the shaft line and the cone.
 * @param {Float64Array | number[]} helper_world
 * @param {number} length
 * @param {number} head_length
 * @param {number} head_width
 * @returns {WebHelperGeometry}
 */
export function helperArrow(helper_world, length, head_length, head_width) {
    const val2 = +length;
    const val3 = +head_length;
    const val4 = +head_width;
    const ptr0 = passArrayF64ToWasm0(helper_world, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.helperArrow(ptr0, len0, val2, val3, val4);
    return WebHelperGeometry.__wrap(ret);
}

/**
 * `ArrowHelper.setDirection(dir)`: the helper's quaternion `[x, y, z, w]`.
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @returns {Float64Array}
 */
export function helperArrowQuaternion(x, y, z) {
    const ret = wasm.helperArrowQuaternion(x, y, z);
    var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v1;
}

/**
 * `BoxHelper`: the edges of a world-space box.
 * @param {Float64Array | number[]} min
 * @param {Float64Array | number[]} max
 * @returns {WebHelperGeometry}
 */
export function helperBox(min, max) {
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
    const ret = wasm.helperBox(ptr0, len0, ptr1, len1);
    return WebHelperGeometry.__wrap(ret);
}

/**
 * `Box3Helper(box)`.
 * @param {Float64Array | number[]} min
 * @param {Float64Array | number[]} max
 * @returns {WebHelperGeometry}
 */
export function helperBox3(min, max) {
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
    const ret = wasm.helperBox3(ptr0, len0, ptr1, len1);
    return WebHelperGeometry.__wrap(ret);
}

/**
 * `BoxHelper(object)`: the edges of `Box3.setFromObject(object)`, given
 * each mesh's world matrix (16 numbers apiece in `worlds`) and its vertices
 * (`positions`, `counts[i]` floats for mesh `i`). Empty for no vertices.
 * @param {Float64Array | number[]} worlds
 * @param {Float32Array | number[]} positions
 * @param {Uint32Array | number[]} counts
 * @returns {WebHelperGeometry}
 */
export function helperBoxOfObjects(worlds, positions, counts) {
    let ptr0, len0, ptr1, len1, ptr2, len2;
    try {
        ptr0 = passArrayF64ToWasm0(worlds, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArrayF32ToWasm0(positions, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
        ptr2 = passArray32ToWasm0(counts, wasm.__wbindgen_malloc);
        len2 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 4, 4); }
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
        throw e;
    }
    const ret = wasm.helperBoxOfObjects(ptr0, len0, ptr1, len1, ptr2, len2);
    return WebHelperGeometry.__wrap(ret);
}

/**
 * `CameraHelper(camera)` from the camera's projection matrix (inverted
 * here, as `projectionMatrixInverse`) and world matrix, with
 * `setColors(frustum, cone, up, target, cross)`.
 * @param {Float64Array | number[]} projection
 * @param {Float64Array | number[]} camera_world
 * @param {WebColor} frustum
 * @param {WebColor} cone
 * @param {WebColor} up
 * @param {WebColor} target
 * @param {WebColor} cross
 * @returns {WebHelperGeometry}
 */
export function helperCamera(projection, camera_world, frustum, cone, up, target, cross) {
    _assertClass(frustum, WebColor);
    _assertClass(cone, WebColor);
    _assertClass(up, WebColor);
    _assertClass(target, WebColor);
    _assertClass(cross, WebColor);
    let ptr0, len0, ptr1, len1;
    try {
        ptr0 = passArrayF64ToWasm0(projection, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArrayF64ToWasm0(camera_world, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
        throw e;
    }
    const ret = wasm.helperCamera(ptr0, len0, ptr1, len1, frustum.__wbg_ptr, cone.__wbg_ptr, up.__wbg_ptr, target.__wbg_ptr, cross.__wbg_ptr);
    return WebHelperGeometry.__wrap(ret);
}

/**
 * `DirectionalLightHelper(light, size)`.
 * @param {Float64Array | number[]} light_world
 * @param {number} tx
 * @param {number} ty
 * @param {number} tz
 * @param {number} size
 * @returns {WebHelperGeometry}
 */
export function helperDirectionalLight(light_world, tx, ty, tz, size) {
    const val2 = +tx;
    const val3 = +ty;
    const val4 = +tz;
    const val5 = +size;
    const ptr0 = passArrayF64ToWasm0(light_world, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.helperDirectionalLight(ptr0, len0, val2, val3, val4, val5);
    return WebHelperGeometry.__wrap(ret);
}

/**
 * `HemisphereLightHelper(light, size)`; pass a fixed colour as both.
 * @param {Float64Array | number[]} light_world
 * @param {number} size
 * @param {WebColor} sky
 * @param {WebColor} ground
 * @returns {WebHelperGeometry}
 */
export function helperHemisphereLight(light_world, size, sky, ground) {
    _assertClass(sky, WebColor);
    _assertClass(ground, WebColor);
    const val2 = +size;
    const ptr0 = passArrayF64ToWasm0(light_world, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.helperHemisphereLight(ptr0, len0, val2, sky.__wbg_ptr, ground.__wbg_ptr);
    return WebHelperGeometry.__wrap(ret);
}

/**
 * `OrthographicCamera.updateProjectionMatrix`.
 * @param {number} left
 * @param {number} right
 * @param {number} top
 * @param {number} bottom
 * @param {number} near
 * @param {number} far
 * @param {number} zoom
 * @param {Float64Array | number[] | null} [view]
 * @returns {Float64Array}
 */
export function helperOrthographicProjection(left, right, top, bottom, near, far, zoom, view) {
    const val2 = +left;
    const val3 = +right;
    const val4 = +top;
    const val5 = +bottom;
    const val6 = +near;
    const val7 = +far;
    const val8 = +zoom;
    var ptr0 = isLikeNone(view) ? 0 : passArrayF64ToWasm0(view, wasm.__wbindgen_malloc);
    var len0 = WASM_VECTOR_LEN;
    const ret = wasm.helperOrthographicProjection(val2, val3, val4, val5, val6, val7, val8, ptr0, len0);
    var v9 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v9;
}

/**
 * `PerspectiveCamera.updateProjectionMatrix` (`view` is `[fullWidth,
 * fullHeight, offsetX, offsetY, width, height]` when enabled).
 * @param {number} fov
 * @param {number} aspect
 * @param {number} near
 * @param {number} far
 * @param {number} zoom
 * @param {number} film_offset
 * @param {number} film_width
 * @param {Float64Array | number[] | null} [view]
 * @returns {Float64Array}
 */
export function helperPerspectiveProjection(fov, aspect, near, far, zoom, film_offset, film_width, view) {
    const val2 = +fov;
    const val3 = +aspect;
    const val4 = +near;
    const val5 = +far;
    const val6 = +zoom;
    const val7 = +film_offset;
    const val8 = +film_width;
    var ptr0 = isLikeNone(view) ? 0 : passArrayF64ToWasm0(view, wasm.__wbindgen_malloc);
    var len0 = WASM_VECTOR_LEN;
    const ret = wasm.helperPerspectiveProjection(val2, val3, val4, val5, val6, val7, val8, ptr0, len0);
    var v9 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v9;
}

/**
 * `PlaneHelper(plane, size)`: outline and translucent fill.
 * @param {number} nx
 * @param {number} ny
 * @param {number} nz
 * @param {number} constant
 * @param {number} size
 * @returns {WebHelperGeometry}
 */
export function helperPlane(nx, ny, nz, constant, size) {
    const ret = wasm.helperPlane(nx, ny, nz, constant, size);
    return WebHelperGeometry.__wrap(ret);
}

/**
 * `PointLightHelper(light, sphereSize)`.
 * @param {Float64Array | number[]} light_world
 * @param {number} sphere_size
 * @returns {WebHelperGeometry}
 */
export function helperPointLight(light_world, sphere_size) {
    const val2 = +sphere_size;
    const ptr0 = passArrayF64ToWasm0(light_world, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.helperPointLight(ptr0, len0, val2);
    return WebHelperGeometry.__wrap(ret);
}

/**
 * `RectAreaLightHelper(light)`: outline and back-facing fill.
 * @param {Float64Array | number[]} light_world
 * @param {number} width
 * @param {number} height
 * @returns {WebHelperGeometry}
 */
export function helperRectAreaLight(light_world, width, height) {
    const val2 = +width;
    const val3 = +height;
    const ptr0 = passArrayF64ToWasm0(light_world, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.helperRectAreaLight(ptr0, len0, val2, val3);
    return WebHelperGeometry.__wrap(ret);
}

/**
 * `RectAreaLightHelper`'s colour when none is fixed: the light's linear
 * colour times its intensity, kept in range without a hue shift, as linear
 * `[r, g, b]`.
 * @param {WebColor} color
 * @param {number} intensity
 * @returns {Float32Array}
 */
export function helperRectAreaLightColor(color, intensity) {
    _assertClass(color, WebColor);
    const ret = wasm.helperRectAreaLightColor(color.__wbg_ptr, intensity);
    var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v1;
}

/**
 * `SkeletonHelper(object)`: `bone_worlds` is every bone's `matrixWorld`,
 * 16 numbers each, in `getBoneList` order; `parents[i]` the index of bone
 * `i`'s parent bone, or -1.
 * @param {Float64Array | number[]} root_world
 * @param {Float64Array | number[]} bone_worlds
 * @param {Int32Array | number[]} parents
 * @returns {WebHelperGeometry}
 */
export function helperSkeleton(root_world, bone_worlds, parents) {
    let ptr0, len0, ptr1, len1, ptr2, len2;
    try {
        ptr0 = passArrayF64ToWasm0(root_world, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArrayF64ToWasm0(bone_worlds, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
        ptr2 = passArray32ToWasm0(parents, wasm.__wbindgen_malloc);
        len2 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 4, 4); }
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
        throw e;
    }
    const ret = wasm.helperSkeleton(ptr0, len0, ptr1, len1, ptr2, len2);
    return WebHelperGeometry.__wrap(ret);
}

/**
 * `SpotLightHelper(light)`.
 * @param {Float64Array | number[]} light_world
 * @param {number} tx
 * @param {number} ty
 * @param {number} tz
 * @param {number} distance
 * @param {number} angle
 * @returns {WebHelperGeometry}
 */
export function helperSpotLight(light_world, tx, ty, tz, distance, angle) {
    const val2 = +tx;
    const val3 = +ty;
    const val4 = +tz;
    const val5 = +distance;
    const val6 = +angle;
    const ptr0 = passArrayF64ToWasm0(light_world, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.helperSpotLight(ptr0, len0, val2, val3, val4, val5, val6);
    return WebHelperGeometry.__wrap(ret);
}

/**
 * `VertexNormalsHelper(object, size)`.
 * @param {Float64Array | number[]} object_world
 * @param {Float32Array | number[]} positions
 * @param {Float32Array | number[]} normals
 * @param {number} size
 * @returns {WebHelperGeometry}
 */
export function helperVertexNormals(object_world, positions, normals, size) {
    const val4 = +size;
    let ptr0, len0, ptr1, len1, ptr2, len2;
    try {
        ptr0 = passArrayF64ToWasm0(object_world, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArrayF32ToWasm0(positions, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
        ptr2 = passArrayF32ToWasm0(normals, wasm.__wbindgen_malloc);
        len2 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 4, 4); }
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
        throw e;
    }
    const ret = wasm.helperVertexNormals(ptr0, len0, ptr1, len1, ptr2, len2, val4);
    return WebHelperGeometry.__wrap(ret);
}

/**
 * What is wrong with a mesh, if anything: `{triangles, degenerate, openEdges,
 * flippedEdges, crowdedEdges, isSolid}`.
 * @param {WebGeometry} geometry
 * @returns {any}
 */
export function meshReport(geometry) {
    _assertClass(geometry, WebGeometry);
    const ret = wasm.meshReport(geometry.__wbg_ptr);
    return ret;
}

/**
 * `PropertyBinding.parseTrackName(name)`: `[directoryName, nodeName,
 * objectName, objectIndex, propertyName, propertyIndex]` (absent parts
 * `undefined`), or an error to throw.
 * @param {string} name
 * @returns {Array<any>}
 */
export function parseTrackName(name) {
    const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.parseTrackName(ptr0, len0);
    if (ret[2]) {
        throw takeFromExternrefTable0(ret[1]);
    }
    return takeFromExternrefTable0(ret[0]);
}

/**
 * The next number from that stream — what the shim's seeded `Math.random`
 * returns, so JavaScript and the passes share one sequence.
 * @returns {number}
 */
export function random() {
    const ret = wasm.random();
    return ret;
}

/**
 * `PropertyBinding.sanitizeNodeName(name)`.
 * @param {string} name
 * @returns {string}
 */
export function sanitizeNodeName(name) {
    let deferred2_0;
    let deferred2_1;
    try {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.sanitizeNodeName(ptr0, len0);
        deferred2_0 = ret[0];
        deferred2_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
    }
}

/**
 * Seed the random stream the passes draw from (`GlitchPass`, `SSAOPass`):
 * the parity LCG, as the scenes' `seedRandom` installs for `Math.random`.
 * @param {number} seed
 */
export function seedRandom(seed) {
    wasm.seedRandom(seed);
}

/**
 * Install the shim's callbacks: `findNode(rootKey, nodeName) → key`,
 * `bind(target, nodeKey, objectName, objectIndex, propertyName,
 * propertyIndex, valueTypeName, valueSize, path, nodeName) → width` (0:
 * unavailable) and `read(target) → value(s)`.
 * @param {Function} find
 * @param {Function} bind
 * @param {Function} read
 */
export function setAnimationCallbacks(find, bind, read) {
    wasm.setAnimationCallbacks(find, bind, read);
}

/**
 * The uuid three.js keys the mixer's caches by, for an object the shim
 * numbered `key` (roots and group members).
 * @param {number} key
 * @param {string} uuid
 */
export function setAnimationNodeUuid(key, uuid) {
    const val2 = +key;
    const ptr0 = passStringToWasm0(uuid, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    wasm.setAnimationNodeUuid(val2, ptr0, len0);
}

/**
 * three.js `ShapeUtils.area(contour)`, points flattened.
 * @param {Float64Array | number[]} contour
 * @returns {number}
 */
export function shapeUtilsArea(contour) {
    const ptr0 = passArrayF64ToWasm0(contour, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.shapeUtilsArea(ptr0, len0);
    return ret;
}

/**
 * three.js `ShapeUtils.triangulateShape(contour, holes)`. Holes are
 * concatenated in `holes`, `hole_lengths[i]` points each. Returns
 * `[contourTrimmed, hole0Trimmed, …, a0, b0, c0, a1, …]`: first one flag
 * per contour (1 where three.js would pop a repeated closing point from the
 * caller's array), then the triangles.
 * @param {Float64Array | number[]} contour
 * @param {Float64Array | number[]} holes
 * @param {Uint32Array | number[]} hole_lengths
 * @returns {Uint32Array}
 */
export function shapeUtilsTriangulate(contour, holes, hole_lengths) {
    let ptr0, len0, ptr1, len1, ptr2, len2;
    try {
        ptr0 = passArrayF64ToWasm0(contour, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArrayF64ToWasm0(holes, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
        ptr2 = passArray32ToWasm0(hole_lengths, wasm.__wbindgen_malloc);
        len2 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 4, 4); }
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
        throw e;
    }
    const ret = wasm.shapeUtilsTriangulate(ptr0, len0, ptr1, len1, ptr2, len2);
    var v4 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v4;
}

/**
 * Wrap an RGBA frame — typically read back off a canvas — in an SVG document
 * as an embedded PNG. The counterpart to [`WebSvgRenderer`] for when the scene
 * needs the real renderer's textures, shadows or post-fx and a per-face
 * painter's algorithm will not do.
 * @param {number} width
 * @param {number} height
 * @param {Uint8Array | number[]} rgba
 * @returns {string}
 */
export function svgFromRgba(width, height, rgba) {
    let deferred5_0;
    let deferred5_1;
    try {
        const val2 = +width;
        const val3 = +height;
        const ptr0 = passArray8ToWasm0(rgba, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.svgFromRgba(val2, val3, ptr0, len0);
        var ptr4 = ret[0];
        var len4 = ret[1];
        if (ret[3]) {
            ptr4 = 0; len4 = 0;
            throw takeFromExternrefTable0(ret[2]);
        }
        deferred5_0 = ptr4;
        deferred5_1 = len4;
        return getStringFromWasm0(ptr4, len4);
    } finally {
        wasm.__wbindgen_free(deferred5_0, deferred5_1, 1);
    }
}

/**
 * Bound properties no binding uses any more.
 * @returns {Uint32Array}
 */
export function takeAnimationReleased() {
    const ret = wasm.takeAnimationReleased();
    var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
    return v1;
}

/**
 * String-track writes since the last call: `[target, [values…], …]`.
 * @returns {Array<any>}
 */
export function takeAnimationStringWrites() {
    const ret = wasm.takeAnimationStringWrites();
    return ret;
}

/**
 * Values written since the last call, `[target, n, v0 … vn-1, target, …]`.
 * @returns {Float64Array}
 */
export function takeAnimationWrites() {
    const ret = wasm.takeAnimationWrites();
    var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v1;
}

/**
 * `TrackModifier.applyValue(modifiers, values, t)`.
 * @param {Uint8Array | number[]} kinds
 * @param {Float64Array | number[]} params
 * @param {Float64Array | number[]} values
 * @param {number} t
 * @returns {Float64Array}
 */
export function trackModifierApplyValue(kinds, params, values, t) {
    const val4 = +t;
    let ptr0, len0, ptr1, len1, ptr2, len2;
    try {
        ptr0 = passArray8ToWasm0(kinds, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArrayF64ToWasm0(params, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
        ptr2 = passArrayF64ToWasm0(values, wasm.__wbindgen_malloc);
        len2 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 8, 8); }
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
        throw e;
    }
    const ret = wasm.trackModifierApplyValue(ptr0, len0, ptr1, len1, ptr2, len2, val4);
    var v5 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
    return v5;
}

/**
 * `TrackModifier.remapTime(modifiers, t, track)` (`duration`: the track's
 * last key time).
 * @param {Uint8Array | number[]} kinds
 * @param {Float64Array | number[]} params
 * @param {number} t
 * @param {number} duration
 * @returns {number}
 */
export function trackModifierRemapTime(kinds, params, t, duration) {
    const val3 = +t;
    const val4 = +duration;
    let ptr0, len0, ptr1, len1;
    try {
        ptr0 = passArray8ToWasm0(kinds, wasm.__wbindgen_malloc);
        len0 = WASM_VECTOR_LEN;
        ptr1 = passArrayF64ToWasm0(params, wasm.__wbindgen_malloc);
        len1 = WASM_VECTOR_LEN;
    } catch (e) {
        if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 8, 8); }
        if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
        throw e;
    }
    const ret = wasm.trackModifierRemapTime(ptr0, len0, ptr1, len1, val3, val4);
    return ret;
}

export function unseedRandom() {
    wasm.unseedRandom();
}

/**
 * Polylines to G-code. `paths` is flat `x, y, z` triples, `counts` the
 * points in each path; `safeZ` NaN rapids straight between paths.
 * @param {Float64Array | number[]} paths
 * @param {Uint32Array | number[]} counts
 * @param {number} feed_rate
 * @param {number} safe_z
 * @param {string[]} tool_on
 * @param {string[]} tool_off
 * @returns {string}
 */
export function writeGcode(paths, counts, feed_rate, safe_z, tool_on, tool_off) {
    let deferred8_0;
    let deferred8_1;
    try {
        const val5 = +feed_rate;
        const val6 = +safe_z;
        let ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3;
        try {
            ptr0 = passArrayF64ToWasm0(paths, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArray32ToWasm0(counts, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passArrayJsValueToWasm0(tool_on, wasm.__wbindgen_malloc);
            len2 = WASM_VECTOR_LEN;
            ptr3 = passArrayJsValueToWasm0(tool_off, wasm.__wbindgen_malloc);
            len3 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr3) { wasm.__externref_drop_slice(ptr3, len3); wasm.__wbindgen_free(ptr3, len3 * 4, 4); }
            if (ptr2) { wasm.__externref_drop_slice(ptr2, len2); wasm.__wbindgen_free(ptr2, len2 * 4, 4); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
            throw e;
        }
        const ret = wasm.writeGcode(ptr0, len0, ptr1, len1, val5, val6, ptr2, len2, ptr3, len3);
        var ptr7 = ret[0];
        var len7 = ret[1];
        if (ret[3]) {
            ptr7 = 0; len7 = 0;
            throw takeFromExternrefTable0(ret[2]);
        }
        deferred8_0 = ptr7;
        deferred8_1 = len7;
        return getStringFromWasm0(ptr7, len7);
    } finally {
        wasm.__wbindgen_free(deferred8_0, deferred8_1, 1);
    }
}
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg_Error_208446807d0d1e30: function(arg0, arg1) {
            const ret = Error(getStringFromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_Window_2805651c516cb7aa: function(arg0) {
            const ret = arg0.Window;
            return ret;
        },
        __wbg_WorkerGlobalScope_174390815d0a4893: function(arg0) {
            const ret = arg0.WorkerGlobalScope;
            return ret;
        },
        __wbg___wbindgen_boolean_get_4f1baf9a00be3c74: function(arg0) {
            const v = arg0;
            const ret = typeof(v) === 'boolean' ? v : undefined;
            return isLikeNone(ret) ? 0xFFFFFF : ret ? 1 : 0;
        },
        __wbg___wbindgen_debug_string_f249a2a76caa9a55: function(arg0, arg1) {
            const ret = debugString(arg1);
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_is_falsy_d864b623500ae65d: function(arg0) {
            const ret = !arg0;
            return ret;
        },
        __wbg___wbindgen_is_function_741ff2bb612836f5: function(arg0) {
            const ret = typeof(arg0) === 'function';
            return ret;
        },
        __wbg___wbindgen_is_null_c22311b1cc228e3a: function(arg0) {
            const ret = arg0 === null;
            return ret;
        },
        __wbg___wbindgen_is_object_8b968c3ab8e96595: function(arg0) {
            const val = arg0;
            const ret = typeof(val) === 'object' && val !== null;
            return ret;
        },
        __wbg___wbindgen_is_string_fc456fee5d3317de: function(arg0) {
            const ret = typeof(arg0) === 'string';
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
        __wbg_acos_9e2b5a7efa3785bd: function(arg0) {
            const ret = Math.acos(arg0);
            return ret;
        },
        __wbg_activeTexture_45b425a49df733ce: function(arg0, arg1) {
            arg0.activeTexture(arg1 >>> 0);
        },
        __wbg_activeTexture_89cef8c297ad0698: function(arg0, arg1) {
            arg0.activeTexture(arg1 >>> 0);
        },
        __wbg_adapterInfo_2a0efcee966b3fd5: function(arg0) {
            const ret = arg0.adapterInfo;
            return ret;
        },
        __wbg_apply_bfe2b07b146427e2: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.apply(arg1, arg2);
            return ret;
        }, arguments); },
        __wbg_atan2_8c50b817bf740c33: function(arg0, arg1) {
            const ret = Math.atan2(arg0, arg1);
            return ret;
        },
        __wbg_attachShader_3ed301cc92db59f6: function(arg0, arg1, arg2) {
            arg0.attachShader(arg1, arg2);
        },
        __wbg_attachShader_817dcec9e79fd18f: function(arg0, arg1, arg2) {
            arg0.attachShader(arg1, arg2);
        },
        __wbg_beginComputePass_b9a325184985e6ff: function(arg0, arg1) {
            const ret = arg0.beginComputePass(arg1);
            return ret;
        },
        __wbg_beginQuery_f800947e639433e8: function(arg0, arg1, arg2) {
            arg0.beginQuery(arg1 >>> 0, arg2);
        },
        __wbg_beginRenderPass_597e3973321fd369: function() { return handleError(function (arg0, arg1) {
            const ret = arg0.beginRenderPass(arg1);
            return ret;
        }, arguments); },
        __wbg_bindAttribLocation_40c41e6185822b52: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.bindAttribLocation(arg1, arg2 >>> 0, getStringFromWasm0(arg3, arg4));
        },
        __wbg_bindAttribLocation_b51bf2d65ded8f70: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.bindAttribLocation(arg1, arg2 >>> 0, getStringFromWasm0(arg3, arg4));
        },
        __wbg_bindBufferRange_da5accbcd5d223ad: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.bindBufferRange(arg1 >>> 0, arg2 >>> 0, arg3, arg4, arg5);
        },
        __wbg_bindBuffer_b3bb001fdbee089a: function(arg0, arg1, arg2) {
            arg0.bindBuffer(arg1 >>> 0, arg2);
        },
        __wbg_bindBuffer_cbc9075f76fffa51: function(arg0, arg1, arg2) {
            arg0.bindBuffer(arg1 >>> 0, arg2);
        },
        __wbg_bindFramebuffer_79534f24b57b7b95: function(arg0, arg1, arg2) {
            arg0.bindFramebuffer(arg1 >>> 0, arg2);
        },
        __wbg_bindFramebuffer_b245cd93a150dd96: function(arg0, arg1, arg2) {
            arg0.bindFramebuffer(arg1 >>> 0, arg2);
        },
        __wbg_bindRenderbuffer_3458a69a6dc55057: function(arg0, arg1, arg2) {
            arg0.bindRenderbuffer(arg1 >>> 0, arg2);
        },
        __wbg_bindRenderbuffer_612f27d9b3b97b9f: function(arg0, arg1, arg2) {
            arg0.bindRenderbuffer(arg1 >>> 0, arg2);
        },
        __wbg_bindSampler_0fb033a6ffd5d7b3: function(arg0, arg1, arg2) {
            arg0.bindSampler(arg1 >>> 0, arg2);
        },
        __wbg_bindTexture_6f822943b2790466: function(arg0, arg1, arg2) {
            arg0.bindTexture(arg1 >>> 0, arg2);
        },
        __wbg_bindTexture_a23350e1b573ddfd: function(arg0, arg1, arg2) {
            arg0.bindTexture(arg1 >>> 0, arg2);
        },
        __wbg_bindVertexArrayOES_5161c1f5b1fea3f9: function(arg0, arg1) {
            arg0.bindVertexArrayOES(arg1);
        },
        __wbg_bindVertexArray_cc64c48bf67ab8d4: function(arg0, arg1) {
            arg0.bindVertexArray(arg1);
        },
        __wbg_blendColor_8631cab46394c93b: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.blendColor(arg1, arg2, arg3, arg4);
        },
        __wbg_blendColor_957c8ddad53063a2: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.blendColor(arg1, arg2, arg3, arg4);
        },
        __wbg_blendEquationSeparate_0dceb23863585a87: function(arg0, arg1, arg2) {
            arg0.blendEquationSeparate(arg1 >>> 0, arg2 >>> 0);
        },
        __wbg_blendEquationSeparate_156fe040a9aebfd6: function(arg0, arg1, arg2) {
            arg0.blendEquationSeparate(arg1 >>> 0, arg2 >>> 0);
        },
        __wbg_blendEquation_847eb360af3b2786: function(arg0, arg1) {
            arg0.blendEquation(arg1 >>> 0);
        },
        __wbg_blendEquation_cd72c0ac181cd88d: function(arg0, arg1) {
            arg0.blendEquation(arg1 >>> 0);
        },
        __wbg_blendFuncSeparate_6db2212299fd7f1e: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.blendFuncSeparate(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0, arg4 >>> 0);
        },
        __wbg_blendFuncSeparate_eb9098d760f4a25c: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.blendFuncSeparate(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0, arg4 >>> 0);
        },
        __wbg_blendFunc_378a3be8ab6cb7d0: function(arg0, arg1, arg2) {
            arg0.blendFunc(arg1 >>> 0, arg2 >>> 0);
        },
        __wbg_blendFunc_68b4cfb9bd98a13f: function(arg0, arg1, arg2) {
            arg0.blendFunc(arg1 >>> 0, arg2 >>> 0);
        },
        __wbg_blitFramebuffer_d17b7bddf5e86dbc: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
            arg0.blitFramebuffer(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 >>> 0, arg10 >>> 0);
        },
        __wbg_bufferData_2fb8740d60478bf0: function(arg0, arg1, arg2, arg3) {
            arg0.bufferData(arg1 >>> 0, arg2, arg3 >>> 0);
        },
        __wbg_bufferData_41b591a9f2d502ad: function(arg0, arg1, arg2, arg3) {
            arg0.bufferData(arg1 >>> 0, arg2, arg3 >>> 0);
        },
        __wbg_bufferData_9305dba3ba9cba4e: function(arg0, arg1, arg2, arg3) {
            arg0.bufferData(arg1 >>> 0, arg2, arg3 >>> 0);
        },
        __wbg_bufferData_9eb9c4c5053ac480: function(arg0, arg1, arg2, arg3) {
            arg0.bufferData(arg1 >>> 0, arg2, arg3 >>> 0);
        },
        __wbg_bufferSubData_8acfdcd4b9f7edeb: function(arg0, arg1, arg2, arg3) {
            arg0.bufferSubData(arg1 >>> 0, arg2, arg3);
        },
        __wbg_bufferSubData_9bec93d67e98757e: function(arg0, arg1, arg2, arg3) {
            arg0.bufferSubData(arg1 >>> 0, arg2, arg3);
        },
        __wbg_call_275b78b3b6520b92: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4) {
            const ret = arg0.call(arg1, arg2, arg3, arg4);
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
        __wbg_clearBufferfv_474b28c18db287a8: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.clearBufferfv(arg1 >>> 0, arg2, getArrayF32FromWasm0(arg3, arg4));
        },
        __wbg_clearBufferiv_a89cfdf7da6f2819: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.clearBufferiv(arg1 >>> 0, arg2, getArrayI32FromWasm0(arg3, arg4));
        },
        __wbg_clearBufferuiv_e723936f302725de: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.clearBufferuiv(arg1 >>> 0, arg2, getArrayU32FromWasm0(arg3, arg4));
        },
        __wbg_clearDepth_3417be30229e823a: function(arg0, arg1) {
            arg0.clearDepth(arg1);
        },
        __wbg_clearDepth_3dc1f52f96f29526: function(arg0, arg1) {
            arg0.clearDepth(arg1);
        },
        __wbg_clearStencil_29f687031586f5e6: function(arg0, arg1) {
            arg0.clearStencil(arg1);
        },
        __wbg_clearStencil_59a8a925116b24ec: function(arg0, arg1) {
            arg0.clearStencil(arg1);
        },
        __wbg_clear_3ffa1ed794f92a04: function(arg0, arg1) {
            arg0.clear(arg1 >>> 0);
        },
        __wbg_clear_ccb3d618da90fea3: function(arg0, arg1) {
            arg0.clear(arg1 >>> 0);
        },
        __wbg_clientWaitSync_fee803cb72073198: function(arg0, arg1, arg2, arg3) {
            const ret = arg0.clientWaitSync(arg1, arg2 >>> 0, arg3 >>> 0);
            return ret;
        },
        __wbg_close_a3d5c66e74ae37c5: function(arg0) {
            arg0.close();
        },
        __wbg_colorMask_24c1b6c3ec53f8c8: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.colorMask(arg1 !== 0, arg2 !== 0, arg3 !== 0, arg4 !== 0);
        },
        __wbg_colorMask_cfc2d619716d01ed: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.colorMask(arg1 !== 0, arg2 !== 0, arg3 !== 0, arg4 !== 0);
        },
        __wbg_compileShader_11eb6754e9b15970: function(arg0, arg1) {
            arg0.compileShader(arg1);
        },
        __wbg_compileShader_54c3771819e6caba: function(arg0, arg1) {
            arg0.compileShader(arg1);
        },
        __wbg_compressedTexSubImage2D_8706ea3fb9e0180c: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
            arg0.compressedTexSubImage2D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7 >>> 0, arg8);
        },
        __wbg_compressedTexSubImage2D_b6a8807f715c2782: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
            arg0.compressedTexSubImage2D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7 >>> 0, arg8, arg9);
        },
        __wbg_compressedTexSubImage2D_d66b16b23793038b: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
            arg0.compressedTexSubImage2D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7 >>> 0, arg8);
        },
        __wbg_compressedTexSubImage3D_74b7bfbc9a7fc90f: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11) {
            arg0.compressedTexSubImage3D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 >>> 0, arg10, arg11);
        },
        __wbg_compressedTexSubImage3D_e1d361485803b713: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
            arg0.compressedTexSubImage3D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 >>> 0, arg10);
        },
        __wbg_configure_8e04ab1a867d31e1: function() { return handleError(function (arg0, arg1) {
            arg0.configure(arg1);
        }, arguments); },
        __wbg_copyBufferSubData_b10635982222cbc4: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.copyBufferSubData(arg1 >>> 0, arg2 >>> 0, arg3, arg4, arg5);
        },
        __wbg_copyBufferToBuffer_0c93ff5b22a585e9: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.copyBufferToBuffer(arg1, arg2, arg3, arg4, arg5);
        }, arguments); },
        __wbg_copyBufferToBuffer_d04fe4341d6e0f6a: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4) {
            arg0.copyBufferToBuffer(arg1, arg2, arg3, arg4);
        }, arguments); },
        __wbg_copyExternalImageToTexture_9d1383f644366eae: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            arg0.copyExternalImageToTexture(arg1, arg2, arg3);
        }, arguments); },
        __wbg_copyTexSubImage2D_0cc80bc35bca1d8e: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
            arg0.copyTexSubImage2D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
        },
        __wbg_copyTexSubImage2D_be50078e0f0575f1: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
            arg0.copyTexSubImage2D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
        },
        __wbg_copyTexSubImage3D_e35f615c7c8244ba: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
            arg0.copyTexSubImage3D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
        },
        __wbg_copyTextureToBuffer_2a1eda98bb347f8c: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            arg0.copyTextureToBuffer(arg1, arg2, arg3);
        }, arguments); },
        __wbg_copyTextureToTexture_5b1e42cbca311fee: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            arg0.copyTextureToTexture(arg1, arg2, arg3);
        }, arguments); },
        __wbg_cos_b569947c6f6d8b6b: function(arg0) {
            const ret = Math.cos(arg0);
            return ret;
        },
        __wbg_createBindGroupLayout_5699617270d84042: function() { return handleError(function (arg0, arg1) {
            const ret = arg0.createBindGroupLayout(arg1);
            return ret;
        }, arguments); },
        __wbg_createBindGroup_f539b26ca341308f: function(arg0, arg1) {
            const ret = arg0.createBindGroup(arg1);
            return ret;
        },
        __wbg_createBuffer_2c27ad5f899d418d: function(arg0) {
            const ret = arg0.createBuffer();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createBuffer_b8c5b520d2c822b8: function() { return handleError(function (arg0, arg1) {
            const ret = arg0.createBuffer(arg1);
            return ret;
        }, arguments); },
        __wbg_createBuffer_ca6ca40e9fb13678: function(arg0) {
            const ret = arg0.createBuffer();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createCommandEncoder_3352d1ffc36c6fc0: function(arg0, arg1) {
            const ret = arg0.createCommandEncoder(arg1);
            return ret;
        },
        __wbg_createComputePipeline_224fa2618d9948a0: function(arg0, arg1) {
            const ret = arg0.createComputePipeline(arg1);
            return ret;
        },
        __wbg_createElement_de4a31ed2fb252be: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.createElement(getStringFromWasm0(arg1, arg2));
            return ret;
        }, arguments); },
        __wbg_createFramebuffer_cdf686778c61014d: function(arg0) {
            const ret = arg0.createFramebuffer();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createFramebuffer_f52399034cb1a200: function(arg0) {
            const ret = arg0.createFramebuffer();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createPipelineLayout_6eab52c327118937: function(arg0, arg1) {
            const ret = arg0.createPipelineLayout(arg1);
            return ret;
        },
        __wbg_createProgram_de0881c688a8e43b: function(arg0) {
            const ret = arg0.createProgram();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createProgram_ea784724f6f0074f: function(arg0) {
            const ret = arg0.createProgram();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createQuerySet_4a3a1eb942cab7ca: function() { return handleError(function (arg0, arg1) {
            const ret = arg0.createQuerySet(arg1);
            return ret;
        }, arguments); },
        __wbg_createQuery_8f0481bdf42276b8: function(arg0) {
            const ret = arg0.createQuery();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createRenderBundleEncoder_70a8666f65bfd9ee: function() { return handleError(function (arg0, arg1) {
            const ret = arg0.createRenderBundleEncoder(arg1);
            return ret;
        }, arguments); },
        __wbg_createRenderPipeline_58390ba302107691: function() { return handleError(function (arg0, arg1) {
            const ret = arg0.createRenderPipeline(arg1);
            return ret;
        }, arguments); },
        __wbg_createRenderbuffer_19c2eec619a37a15: function(arg0) {
            const ret = arg0.createRenderbuffer();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createRenderbuffer_e45c14c918a72668: function(arg0) {
            const ret = arg0.createRenderbuffer();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createSampler_5bc030b64ed02c52: function(arg0) {
            const ret = arg0.createSampler();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createSampler_9bd91d7e928c0060: function(arg0, arg1) {
            const ret = arg0.createSampler(arg1);
            return ret;
        },
        __wbg_createShaderModule_cefa51336cb288ae: function(arg0, arg1) {
            const ret = arg0.createShaderModule(arg1);
            return ret;
        },
        __wbg_createShader_9754a1e4ef374e84: function(arg0, arg1) {
            const ret = arg0.createShader(arg1 >>> 0);
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createShader_d2d90020273cef2b: function(arg0, arg1) {
            const ret = arg0.createShader(arg1 >>> 0);
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createTexture_2c95e64f50008aea: function() { return handleError(function (arg0, arg1) {
            const ret = arg0.createTexture(arg1);
            return ret;
        }, arguments); },
        __wbg_createTexture_3287f26407473071: function(arg0) {
            const ret = arg0.createTexture();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createTexture_eec9a1994aabeca7: function(arg0) {
            const ret = arg0.createTexture();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createVertexArrayOES_3eaf087ef22da1cb: function(arg0) {
            const ret = arg0.createVertexArrayOES();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createVertexArray_1293d2ffa8346be2: function(arg0) {
            const ret = arg0.createVertexArray();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_createView_96e5e405cc3c01e8: function() { return handleError(function (arg0, arg1) {
            const ret = arg0.createView(arg1);
            return ret;
        }, arguments); },
        __wbg_cullFace_208151a46885a1fa: function(arg0, arg1) {
            arg0.cullFace(arg1 >>> 0);
        },
        __wbg_cullFace_9eaca57652d7ed37: function(arg0, arg1) {
            arg0.cullFace(arg1 >>> 0);
        },
        __wbg_deleteBuffer_673584ba5a55669d: function(arg0, arg1) {
            arg0.deleteBuffer(arg1);
        },
        __wbg_deleteBuffer_ffa760fd3b0b5ef1: function(arg0, arg1) {
            arg0.deleteBuffer(arg1);
        },
        __wbg_deleteFramebuffer_0ec884f89db72a3e: function(arg0, arg1) {
            arg0.deleteFramebuffer(arg1);
        },
        __wbg_deleteFramebuffer_ffdb1bee4c92ae4c: function(arg0, arg1) {
            arg0.deleteFramebuffer(arg1);
        },
        __wbg_deleteProgram_8c38fff0f4a88dea: function(arg0, arg1) {
            arg0.deleteProgram(arg1);
        },
        __wbg_deleteProgram_c07d952a1b0c1cb6: function(arg0, arg1) {
            arg0.deleteProgram(arg1);
        },
        __wbg_deleteQuery_dfd665f6d8652e22: function(arg0, arg1) {
            arg0.deleteQuery(arg1);
        },
        __wbg_deleteRenderbuffer_3a6e1676ab926e0f: function(arg0, arg1) {
            arg0.deleteRenderbuffer(arg1);
        },
        __wbg_deleteRenderbuffer_895ff607251243a9: function(arg0, arg1) {
            arg0.deleteRenderbuffer(arg1);
        },
        __wbg_deleteSampler_2b73428131e403e1: function(arg0, arg1) {
            arg0.deleteSampler(arg1);
        },
        __wbg_deleteShader_320530dd636bc187: function(arg0, arg1) {
            arg0.deleteShader(arg1);
        },
        __wbg_deleteShader_ac74568b64a1c3c7: function(arg0, arg1) {
            arg0.deleteShader(arg1);
        },
        __wbg_deleteSync_eede535e5826f144: function(arg0, arg1) {
            arg0.deleteSync(arg1);
        },
        __wbg_deleteTexture_1653a9994a44215e: function(arg0, arg1) {
            arg0.deleteTexture(arg1);
        },
        __wbg_deleteTexture_89bd1d49ae4fb309: function(arg0, arg1) {
            arg0.deleteTexture(arg1);
        },
        __wbg_deleteVertexArrayOES_2214ecdf65be031d: function(arg0, arg1) {
            arg0.deleteVertexArrayOES(arg1);
        },
        __wbg_deleteVertexArray_2589b74b67ba20c8: function(arg0, arg1) {
            arg0.deleteVertexArray(arg1);
        },
        __wbg_depthFunc_04abd9f6ff980ba9: function(arg0, arg1) {
            arg0.depthFunc(arg1 >>> 0);
        },
        __wbg_depthFunc_584bfa0174e7628a: function(arg0, arg1) {
            arg0.depthFunc(arg1 >>> 0);
        },
        __wbg_depthMask_276856a569045897: function(arg0, arg1) {
            arg0.depthMask(arg1 !== 0);
        },
        __wbg_depthMask_2ba7e83178c3cec3: function(arg0, arg1) {
            arg0.depthMask(arg1 !== 0);
        },
        __wbg_depthRange_8b4b69a7c91ff92b: function(arg0, arg1, arg2) {
            arg0.depthRange(arg1, arg2);
        },
        __wbg_depthRange_942825e3232596de: function(arg0, arg1, arg2) {
            arg0.depthRange(arg1, arg2);
        },
        __wbg_description_7a568e202a00293f: function(arg0, arg1) {
            const ret = arg1.description;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg_disableVertexAttribArray_011898581287ef1e: function(arg0, arg1) {
            arg0.disableVertexAttribArray(arg1 >>> 0);
        },
        __wbg_disableVertexAttribArray_5c66375eba552ee7: function(arg0, arg1) {
            arg0.disableVertexAttribArray(arg1 >>> 0);
        },
        __wbg_disable_2ead6c11cefd0322: function(arg0, arg1) {
            arg0.disable(arg1 >>> 0);
        },
        __wbg_disable_8a9e81e6d64d046b: function(arg0, arg1) {
            arg0.disable(arg1 >>> 0);
        },
        __wbg_dispatchWorkgroups_56b943172790add0: function(arg0, arg1, arg2, arg3) {
            arg0.dispatchWorkgroups(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0);
        },
        __wbg_displayHeight_fb2700c23cca6739: function(arg0) {
            const ret = arg0.displayHeight;
            return ret;
        },
        __wbg_displayWidth_9e9d6031a3036613: function(arg0) {
            const ret = arg0.displayWidth;
            return ret;
        },
        __wbg_document_3b5c3071b43e97ee: function(arg0) {
            const ret = arg0.document;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_drawArraysInstancedANGLE_635e10224985b842: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.drawArraysInstancedANGLE(arg1 >>> 0, arg2, arg3, arg4);
        },
        __wbg_drawArraysInstanced_762b36f2147c7a85: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.drawArraysInstanced(arg1 >>> 0, arg2, arg3, arg4);
        },
        __wbg_drawArrays_a9c18db2e94f4a82: function(arg0, arg1, arg2, arg3) {
            arg0.drawArrays(arg1 >>> 0, arg2, arg3);
        },
        __wbg_drawArrays_fe5a51410bfabb5b: function(arg0, arg1, arg2, arg3) {
            arg0.drawArrays(arg1 >>> 0, arg2, arg3);
        },
        __wbg_drawBuffersWEBGL_49c672d0ddcdfe71: function(arg0, arg1) {
            arg0.drawBuffersWEBGL(arg1);
        },
        __wbg_drawBuffers_e296659ce384e721: function(arg0, arg1) {
            arg0.drawBuffers(arg1);
        },
        __wbg_drawElementsInstancedANGLE_470ce8b489eeafa5: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.drawElementsInstancedANGLE(arg1 >>> 0, arg2, arg3 >>> 0, arg4, arg5);
        },
        __wbg_drawElementsInstanced_3240c0c168d6af87: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.drawElementsInstanced(arg1 >>> 0, arg2, arg3 >>> 0, arg4, arg5);
        },
        __wbg_drawIndexed_0e65c5eea5e77337: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.drawIndexed(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0, arg4, arg5 >>> 0);
        },
        __wbg_drawIndexed_638959aae942557c: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.drawIndexed(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0, arg4, arg5 >>> 0);
        },
        __wbg_draw_086a9578fc9898c2: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.draw(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0, arg4 >>> 0);
        },
        __wbg_draw_ed2a034b8c91fba0: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.draw(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0, arg4 >>> 0);
        },
        __wbg_enableVertexAttribArray_d485706ade6bebf8: function(arg0, arg1) {
            arg0.enableVertexAttribArray(arg1 >>> 0);
        },
        __wbg_enableVertexAttribArray_eeecc6185af24227: function(arg0, arg1) {
            arg0.enableVertexAttribArray(arg1 >>> 0);
        },
        __wbg_enable_c3c00565c89d3175: function(arg0, arg1) {
            arg0.enable(arg1 >>> 0);
        },
        __wbg_enable_e955d456ef6b93f7: function(arg0, arg1) {
            arg0.enable(arg1 >>> 0);
        },
        __wbg_endQuery_f052a8f0f3589d3b: function(arg0, arg1) {
            arg0.endQuery(arg1 >>> 0);
        },
        __wbg_end_82fd0c12ba185009: function(arg0) {
            arg0.end();
        },
        __wbg_end_b57473834b877409: function(arg0) {
            arg0.end();
        },
        __wbg_error_4e2c22b7e3952509: function(arg0) {
            const ret = arg0.error;
            return ret;
        },
        __wbg_error_757e9472f8410341: function(arg0, arg1) {
            let deferred0_0;
            let deferred0_1;
            try {
                deferred0_0 = arg0;
                deferred0_1 = arg1;
                console.error(getStringFromWasm0(arg0, arg1));
            } finally {
                wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
            }
        },
        __wbg_error_d1fc0193610e0e39: function(arg0) {
            console.error(arg0);
        },
        __wbg_executeBundles_3fdfe6a4384e53a3: function(arg0, arg1, arg2) {
            arg0.executeBundles(getArrayJsValueViewFromWasm0(arg1, arg2));
        },
        __wbg_features_7b0a0ba10b61a5e4: function(arg0) {
            const ret = arg0.features;
            return ret;
        },
        __wbg_features_d5d767fa7757f783: function(arg0) {
            const ret = arg0.features;
            return ret;
        },
        __wbg_fenceSync_53f6f24f4bb43d24: function(arg0, arg1, arg2) {
            const ret = arg0.fenceSync(arg1 >>> 0, arg2 >>> 0);
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_finish_09ec094c10f41e7b: function(arg0) {
            const ret = arg0.finish();
            return ret;
        },
        __wbg_finish_35a235b8e4d8ffdc: function(arg0) {
            const ret = arg0.finish();
            return ret;
        },
        __wbg_finish_783de9bff3b56540: function(arg0) {
            arg0.finish();
        },
        __wbg_finish_7f9758f81416e0b9: function(arg0, arg1) {
            const ret = arg0.finish(arg1);
            return ret;
        },
        __wbg_finish_abf9726b03095270: function(arg0) {
            arg0.finish();
        },
        __wbg_finish_ec1c191f66a895b1: function(arg0, arg1) {
            const ret = arg0.finish(arg1);
            return ret;
        },
        __wbg_flush_4911c503a18d091d: function(arg0) {
            arg0.flush();
        },
        __wbg_flush_a9981e0bd1a44897: function(arg0) {
            arg0.flush();
        },
        __wbg_framebufferRenderbuffer_1c89563506a7d0ac: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.framebufferRenderbuffer(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0, arg4);
        },
        __wbg_framebufferRenderbuffer_ffaba93222aea77c: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.framebufferRenderbuffer(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0, arg4);
        },
        __wbg_framebufferTexture2D_2c69ac0ce67faf7d: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.framebufferTexture2D(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0, arg4, arg5);
        },
        __wbg_framebufferTexture2D_b6250a0c37eb48c2: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.framebufferTexture2D(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0, arg4, arg5);
        },
        __wbg_framebufferTextureLayer_2f6e24e2dbf9b214: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.framebufferTextureLayer(arg1 >>> 0, arg2 >>> 0, arg3, arg4, arg5);
        },
        __wbg_framebufferTextureMultiviewOVR_63308e847d8b8f6c: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
            arg0.framebufferTextureMultiviewOVR(arg1 >>> 0, arg2 >>> 0, arg3, arg4, arg5, arg6);
        },
        __wbg_from_eac91875c8a5ffa4: function(arg0) {
            const ret = Array.from(arg0);
            return ret;
        },
        __wbg_frontFace_124bb11a73cc0dd1: function(arg0, arg1) {
            arg0.frontFace(arg1 >>> 0);
        },
        __wbg_frontFace_8bbd77ca3b8f90a6: function(arg0, arg1) {
            arg0.frontFace(arg1 >>> 0);
        },
        __wbg_getBufferSubData_4a9f8244f0e59e63: function(arg0, arg1, arg2, arg3) {
            arg0.getBufferSubData(arg1 >>> 0, arg2, arg3);
        },
        __wbg_getContext_1938edb9a972f63d: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.getContext(getStringFromWasm0(arg1, arg2));
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        }, arguments); },
        __wbg_getContext_9d32151c28a36ed6: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            const ret = arg0.getContext(getStringFromWasm0(arg1, arg2), arg3);
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        }, arguments); },
        __wbg_getContext_d93f904b714852ae: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.getContext(getStringFromWasm0(arg1, arg2));
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        }, arguments); },
        __wbg_getContext_f2ea37484e3f8ff4: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            const ret = arg0.getContext(getStringFromWasm0(arg1, arg2), arg3);
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        }, arguments); },
        __wbg_getCurrentTexture_c3b1727224d7f6e6: function() { return handleError(function (arg0) {
            const ret = arg0.getCurrentTexture();
            return ret;
        }, arguments); },
        __wbg_getExtension_30c10f49f67eb05d: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.getExtension(getStringFromWasm0(arg1, arg2));
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        }, arguments); },
        __wbg_getIndexedParameter_5d1c39ef8e171053: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.getIndexedParameter(arg1 >>> 0, arg2 >>> 0);
            return ret;
        }, arguments); },
        __wbg_getMappedRange_28e816a763520e01: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.getMappedRange(arg1, arg2);
            return ret;
        }, arguments); },
        __wbg_getParameter_4c67158a3cef7a34: function() { return handleError(function (arg0, arg1) {
            const ret = arg0.getParameter(arg1 >>> 0);
            return ret;
        }, arguments); },
        __wbg_getParameter_7fbe79a0114e119f: function() { return handleError(function (arg0, arg1) {
            const ret = arg0.getParameter(arg1 >>> 0);
            return ret;
        }, arguments); },
        __wbg_getPreferredCanvasFormat_0ef5034c8902201b: function(arg0) {
            const ret = arg0.getPreferredCanvasFormat();
            return (__wbindgen_enum_GpuTextureFormat.indexOf(ret) + 1 || 102) - 1;
        },
        __wbg_getProgramInfoLog_01799fd7b07b7f3c: function(arg0, arg1, arg2) {
            const ret = arg1.getProgramInfoLog(arg2);
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg_getProgramInfoLog_92d61551e1ab39ea: function(arg0, arg1, arg2) {
            const ret = arg1.getProgramInfoLog(arg2);
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg_getProgramParameter_1e7562e7d66170c3: function(arg0, arg1, arg2) {
            const ret = arg0.getProgramParameter(arg1, arg2 >>> 0);
            return ret;
        },
        __wbg_getProgramParameter_3edd526f9e5f6c10: function(arg0, arg1, arg2) {
            const ret = arg0.getProgramParameter(arg1, arg2 >>> 0);
            return ret;
        },
        __wbg_getQueryParameter_0beb5dc153d8ca4f: function(arg0, arg1, arg2) {
            const ret = arg0.getQueryParameter(arg1, arg2 >>> 0);
            return ret;
        },
        __wbg_getShaderInfoLog_3cfe5b3e097d0f2d: function(arg0, arg1, arg2) {
            const ret = arg1.getShaderInfoLog(arg2);
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg_getShaderInfoLog_8758e8aea7960121: function(arg0, arg1, arg2) {
            const ret = arg1.getShaderInfoLog(arg2);
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg_getShaderParameter_a346f74d5ba41c4b: function(arg0, arg1, arg2) {
            const ret = arg0.getShaderParameter(arg1, arg2 >>> 0);
            return ret;
        },
        __wbg_getShaderParameter_fc64069fbc010d19: function(arg0, arg1, arg2) {
            const ret = arg0.getShaderParameter(arg1, arg2 >>> 0);
            return ret;
        },
        __wbg_getSupportedExtensions_f48b337512e8f8ce: function(arg0) {
            const ret = arg0.getSupportedExtensions();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_getSupportedProfiles_b5cc35261935c0c9: function(arg0) {
            const ret = arg0.getSupportedProfiles();
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_getSyncParameter_8b7b36e9efd95806: function(arg0, arg1, arg2) {
            const ret = arg0.getSyncParameter(arg1, arg2 >>> 0);
            return ret;
        },
        __wbg_getUniformBlockIndex_0742ae35f926850a: function(arg0, arg1, arg2, arg3) {
            const ret = arg0.getUniformBlockIndex(arg1, getStringFromWasm0(arg2, arg3));
            return ret;
        },
        __wbg_getUniformLocation_6352e0669c8f5393: function(arg0, arg1, arg2, arg3) {
            const ret = arg0.getUniformLocation(arg1, getStringFromWasm0(arg2, arg3));
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_getUniformLocation_e0d11c86376cdd26: function(arg0, arg1, arg2, arg3) {
            const ret = arg0.getUniformLocation(arg1, getStringFromWasm0(arg2, arg3));
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_get_0c55869fe53c7d14: function(arg0, arg1) {
            const ret = arg0[arg1 >>> 0];
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_get_2080c49015e35254: function() { return handleError(function (arg0, arg1) {
            const ret = Reflect.get(arg0, arg1);
            return ret;
        }, arguments); },
        __wbg_get_index_4b7ea14f5ecf64df: function(arg0, arg1) {
            const ret = arg0[arg1 >>> 0];
            return ret;
        },
        __wbg_get_unchecked_e6325ad374eff861: function(arg0, arg1) {
            const ret = arg0[arg1 >>> 0];
            return ret;
        },
        __wbg_gpu_514705c6dd1f0dab: function(arg0) {
            const ret = arg0.gpu;
            return ret;
        },
        __wbg_has_eafa12e457ea88fb: function(arg0, arg1, arg2) {
            const ret = arg0.has(getStringFromWasm0(arg1, arg2));
            return ret;
        },
        __wbg_height_1934e7a5ea0b477e: function(arg0) {
            const ret = arg0.height;
            return ret;
        },
        __wbg_height_63914f938cb8dcb6: function(arg0) {
            const ret = arg0.height;
            return ret;
        },
        __wbg_height_a587c99454238459: function(arg0) {
            const ret = arg0.height;
            return ret;
        },
        __wbg_height_a6466ebf29036658: function(arg0) {
            const ret = arg0.height;
            return ret;
        },
        __wbg_height_ac6f1c3f49c13fe2: function(arg0) {
            const ret = arg0.height;
            return ret;
        },
        __wbg_includes_40dae55ee37516e5: function(arg0, arg1, arg2) {
            const ret = arg0.includes(arg1, arg2);
            return ret;
        },
        __wbg_info_8554cb7af37427b6: function(arg0) {
            const ret = arg0.info;
            return ret;
        },
        __wbg_instanceof_CanvasRenderingContext2d_72a60be8aaadecab: function(arg0) {
            let result;
            try {
                result = arg0 instanceof CanvasRenderingContext2D;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Float32Array_94718abab7dc1d7f: function(arg0) {
            let result;
            try {
                result = arg0 instanceof Float32Array;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Float64Array_4acace5b49aaf791: function(arg0) {
            let result;
            try {
                result = arg0 instanceof Float64Array;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_GpuOutOfMemoryError_7126123117d274a4: function(arg0) {
            let result;
            try {
                result = arg0 instanceof GPUOutOfMemoryError;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_GpuValidationError_f18d09609dc737d7: function(arg0) {
            let result;
            try {
                result = arg0 instanceof GPUValidationError;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_HtmlCanvasElement_89f280683e987b9e: function(arg0) {
            let result;
            try {
                result = arg0 instanceof HTMLCanvasElement;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_HtmlVideoElement_64f13b58baf30810: function(arg0) {
            let result;
            try {
                result = arg0 instanceof HTMLVideoElement;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_OffscreenCanvas_fcf6ec01367f54ec: function(arg0) {
            let result;
            try {
                result = arg0 instanceof OffscreenCanvas;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_VideoFrame_cd5d3aac6098cfc2: function(arg0) {
            let result;
            try {
                result = arg0 instanceof VideoFrame;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_WebGl2RenderingContext_de6feb460369d6c6: function(arg0) {
            let result;
            try {
                result = arg0 instanceof WebGL2RenderingContext;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Window_5cf453f5639aa1a2: function(arg0) {
            let result;
            try {
                result = arg0 instanceof Window;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_invalidateFramebuffer_33206c632642a1bd: function() { return handleError(function (arg0, arg1, arg2) {
            arg0.invalidateFramebuffer(arg1 >>> 0, arg2);
        }, arguments); },
        __wbg_isArray_bcf1376d0d732d08: function(arg0) {
            const ret = Array.isArray(arg0);
            return ret;
        },
        __wbg_isFallbackAdapter_6a4fa7356d18310b: function(arg0) {
            const ret = arg0.isFallbackAdapter;
            return ret;
        },
        __wbg_is_2248ff2b575d60c7: function(arg0, arg1) {
            const ret = Object.is(arg0, arg1);
            return ret;
        },
        __wbg_label_fceb40a43a358e62: function(arg0, arg1) {
            const ret = arg1.label;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg_length_186163212ffe79c3: function(arg0) {
            const ret = arg0.length;
            return ret;
        },
        __wbg_length_5a8bb8abe1e54e15: function(arg0) {
            const ret = arg0.length;
            return ret;
        },
        __wbg_length_6e9d2869242cabf3: function(arg0) {
            const ret = arg0.length;
            return ret;
        },
        __wbg_length_b03a0fabb109b1e9: function(arg0) {
            const ret = arg0.length;
            return ret;
        },
        __wbg_limits_4e444eb8c2e61c45: function(arg0) {
            const ret = arg0.limits;
            return ret;
        },
        __wbg_limits_98515cc885d709ef: function(arg0) {
            const ret = arg0.limits;
            return ret;
        },
        __wbg_linkProgram_99848b73f1ebab5f: function(arg0, arg1) {
            arg0.linkProgram(arg1);
        },
        __wbg_linkProgram_dee7cda98bacb12f: function(arg0, arg1) {
            arg0.linkProgram(arg1);
        },
        __wbg_mapAsync_b0597127f5037286: function(arg0, arg1, arg2, arg3) {
            const ret = arg0.mapAsync(arg1 >>> 0, arg2, arg3);
            return ret;
        },
        __wbg_matchMedia_b53687d22ec43649: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.matchMedia(getStringFromWasm0(arg1, arg2));
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        }, arguments); },
        __wbg_matches_a47c420646498c64: function(arg0) {
            const ret = arg0.matches;
            return ret;
        },
        __wbg_maxBindGroupsPlusVertexBuffers_1face4afb5363937: function(arg0) {
            const ret = arg0.maxBindGroupsPlusVertexBuffers;
            return ret;
        },
        __wbg_maxBindGroups_a0b7e55762f095b9: function(arg0) {
            const ret = arg0.maxBindGroups;
            return ret;
        },
        __wbg_maxBindingsPerBindGroup_ec9067be38d6ec72: function(arg0) {
            const ret = arg0.maxBindingsPerBindGroup;
            return ret;
        },
        __wbg_maxBufferSize_a9ce15e541c64cd2: function(arg0) {
            const ret = arg0.maxBufferSize;
            return ret;
        },
        __wbg_maxColorAttachmentBytesPerSample_44089e129e1a2a1d: function(arg0) {
            const ret = arg0.maxColorAttachmentBytesPerSample;
            return ret;
        },
        __wbg_maxColorAttachments_6bd8156394ba618c: function(arg0) {
            const ret = arg0.maxColorAttachments;
            return ret;
        },
        __wbg_maxComputeInvocationsPerWorkgroup_7b086f15ef868934: function(arg0) {
            const ret = arg0.maxComputeInvocationsPerWorkgroup;
            return ret;
        },
        __wbg_maxComputeWorkgroupSizeX_8bbe505e0ac8dc18: function(arg0) {
            const ret = arg0.maxComputeWorkgroupSizeX;
            return ret;
        },
        __wbg_maxComputeWorkgroupSizeY_7228ed3935eecc31: function(arg0) {
            const ret = arg0.maxComputeWorkgroupSizeY;
            return ret;
        },
        __wbg_maxComputeWorkgroupSizeZ_6092b56a967f6f8d: function(arg0) {
            const ret = arg0.maxComputeWorkgroupSizeZ;
            return ret;
        },
        __wbg_maxComputeWorkgroupStorageSize_4773e3bd3936df36: function(arg0) {
            const ret = arg0.maxComputeWorkgroupStorageSize;
            return ret;
        },
        __wbg_maxComputeWorkgroupsPerDimension_79222bf8e8a90fbd: function(arg0) {
            const ret = arg0.maxComputeWorkgroupsPerDimension;
            return ret;
        },
        __wbg_maxDynamicStorageBuffersPerPipelineLayout_3ab5762b1b2c7fc2: function(arg0) {
            const ret = arg0.maxDynamicStorageBuffersPerPipelineLayout;
            return ret;
        },
        __wbg_maxDynamicUniformBuffersPerPipelineLayout_722da31d0de1c256: function(arg0) {
            const ret = arg0.maxDynamicUniformBuffersPerPipelineLayout;
            return ret;
        },
        __wbg_maxInterStageShaderVariables_821096d4b3020715: function(arg0) {
            const ret = arg0.maxInterStageShaderVariables;
            return ret;
        },
        __wbg_maxSampledTexturesPerShaderStage_c6aea9e05c0a02ca: function(arg0) {
            const ret = arg0.maxSampledTexturesPerShaderStage;
            return ret;
        },
        __wbg_maxSamplersPerShaderStage_3aa30f6c002d3a99: function(arg0) {
            const ret = arg0.maxSamplersPerShaderStage;
            return ret;
        },
        __wbg_maxStorageBufferBindingSize_84a2c2433627fca2: function(arg0) {
            const ret = arg0.maxStorageBufferBindingSize;
            return ret;
        },
        __wbg_maxStorageBuffersPerShaderStage_25b96748df28dc20: function(arg0) {
            const ret = arg0.maxStorageBuffersPerShaderStage;
            return ret;
        },
        __wbg_maxStorageTexturesPerShaderStage_53ed734f26e6c1ad: function(arg0) {
            const ret = arg0.maxStorageTexturesPerShaderStage;
            return ret;
        },
        __wbg_maxTextureArrayLayers_9ec487f1ce102992: function(arg0) {
            const ret = arg0.maxTextureArrayLayers;
            return ret;
        },
        __wbg_maxTextureDimension1D_faef91b2e9fa6740: function(arg0) {
            const ret = arg0.maxTextureDimension1D;
            return ret;
        },
        __wbg_maxTextureDimension2D_3a923eb2df4d9124: function(arg0) {
            const ret = arg0.maxTextureDimension2D;
            return ret;
        },
        __wbg_maxTextureDimension3D_943321fe5945464e: function(arg0) {
            const ret = arg0.maxTextureDimension3D;
            return ret;
        },
        __wbg_maxUniformBufferBindingSize_21e89ff761d576db: function(arg0) {
            const ret = arg0.maxUniformBufferBindingSize;
            return ret;
        },
        __wbg_maxUniformBuffersPerShaderStage_19a0bfb0189f7254: function(arg0) {
            const ret = arg0.maxUniformBuffersPerShaderStage;
            return ret;
        },
        __wbg_maxVertexAttributes_49aef6c51d07a280: function(arg0) {
            const ret = arg0.maxVertexAttributes;
            return ret;
        },
        __wbg_maxVertexBufferArrayStride_f68c4029e6f047ec: function(arg0) {
            const ret = arg0.maxVertexBufferArrayStride;
            return ret;
        },
        __wbg_maxVertexBuffers_ce9f15a623f9aac7: function(arg0) {
            const ret = arg0.maxVertexBuffers;
            return ret;
        },
        __wbg_message_408f555d03641e84: function(arg0, arg1) {
            const ret = arg1.message;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg_minStorageBufferOffsetAlignment_529f1f52e61188fc: function(arg0) {
            const ret = arg0.minStorageBufferOffsetAlignment;
            return ret;
        },
        __wbg_minUniformBufferOffsetAlignment_519e26287e1996a3: function(arg0) {
            const ret = arg0.minUniformBufferOffsetAlignment;
            return ret;
        },
        __wbg_navigator_9641ab32fa612dd1: function(arg0) {
            const ret = arg0.navigator;
            return ret;
        },
        __wbg_navigator_c17f443a6fe5d38d: function(arg0) {
            const ret = arg0.navigator;
            return ret;
        },
        __wbg_new_2bfd0f45e60518b1: function() { return handleError(function (arg0, arg1) {
            const ret = new OffscreenCanvas(arg0 >>> 0, arg1 >>> 0);
            return ret;
        }, arguments); },
        __wbg_new_37eb45aaf5eeb820: function() {
            const ret = new Array();
            return ret;
        },
        __wbg_new_4416a2fe2fac9c65: function(arg0, arg1) {
            const ret = new TypeError(getStringFromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_new_787b9fb330d55d78: function(arg0, arg1) {
            const ret = new Error(getStringFromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_new_787c6ba65fdb1b00: function(arg0) {
            const ret = new Float32Array(arg0);
            return ret;
        },
        __wbg_new_ba40181b3f24ac80: function(arg0, arg1) {
            try {
                var state0 = {a: arg0, b: arg1};
                var cb0 = (arg0, arg1) => {
                    const a = state0.a;
                    state0.a = 0;
                    try {
                        return wasm_bindgen_4db06656a52ab062___convert__closures_____invoke___js_sys_fcc9f07cdc7d0452___Function_fn_wasm_bindgen_4db06656a52ab062___JsValue_____wasm_bindgen_4db06656a52ab062___sys__Undefined___js_sys_fcc9f07cdc7d0452___Function_fn_wasm_bindgen_4db06656a52ab062___JsValue_____wasm_bindgen_4db06656a52ab062___sys__Undefined_______true_(a, state0.b, arg0, arg1);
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
        __wbg_new_bb74001155cb8ca8: function() {
            const ret = new Error();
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
        __wbg_new_from_slice_aaf85a9746711968: function(arg0, arg1) {
            const ret = new Float64Array(getArrayF64FromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_new_from_slice_b8daf545a41c6aa0: function(arg0, arg1) {
            const ret = new Uint8Array(getArrayU8FromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_new_typed_6b60b99917da27d6: function() {
            const ret = new Object();
            return ret;
        },
        __wbg_new_typed_e09da9dae6ee5935: function(arg0, arg1) {
            try {
                var state0 = {a: arg0, b: arg1};
                var cb0 = (arg0, arg1) => {
                    const a = state0.a;
                    state0.a = 0;
                    try {
                        return wasm_bindgen_4db06656a52ab062___convert__closures_____invoke___js_sys_fcc9f07cdc7d0452___Function_fn_wasm_bindgen_4db06656a52ab062___JsValue_____wasm_bindgen_4db06656a52ab062___sys__Undefined___js_sys_fcc9f07cdc7d0452___Function_fn_wasm_bindgen_4db06656a52ab062___JsValue_____wasm_bindgen_4db06656a52ab062___sys__Undefined_______true_(a, state0.b, arg0, arg1);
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
        __wbg_new_with_byte_offset_and_length_3cd32055a417f095: function(arg0, arg1, arg2) {
            const ret = new Uint8Array(arg0, arg1 >>> 0, arg2 >>> 0);
            return ret;
        },
        __wbg_new_with_length_01b143a7e5dd5a3e: function(arg0) {
            const ret = new Uint8Array(arg0 >>> 0);
            return ret;
        },
        __wbg_new_with_u8_clamped_array_and_sh_e5d757b60792d996: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            const ret = new ImageData(getClampedArrayU8FromWasm0(arg0, arg1), arg2 >>> 0, arg3 >>> 0);
            return ret;
        }, arguments); },
        __wbg_now_463ac581d2fc7ea3: function() {
            const ret = Date.now();
            return ret;
        },
        __wbg_now_e7c6795a7f81e10f: function(arg0) {
            const ret = arg0.now();
            return ret;
        },
        __wbg_of_027eb15371aac932: function(arg0) {
            const ret = Array.of(arg0);
            return ret;
        },
        __wbg_onSubmittedWorkDone_1190213cee1ecf7e: function(arg0) {
            const ret = arg0.onSubmittedWorkDone();
            return ret;
        },
        __wbg_performance_7e4e4494fdc9d07a: function(arg0) {
            const ret = arg0.performance;
            return ret;
        },
        __wbg_pixelStorei_43dc7945a0d4d49c: function(arg0, arg1, arg2) {
            arg0.pixelStorei(arg1 >>> 0, arg2);
        },
        __wbg_pixelStorei_6dd56b4da047c480: function(arg0, arg1, arg2) {
            arg0.pixelStorei(arg1 >>> 0, arg2);
        },
        __wbg_polygonOffset_41bc1f487e5f53fe: function(arg0, arg1, arg2) {
            arg0.polygonOffset(arg1, arg2);
        },
        __wbg_polygonOffset_acf166e60739dbfa: function(arg0, arg1, arg2) {
            arg0.polygonOffset(arg1, arg2);
        },
        __wbg_popErrorScope_182b8e03671d81ef: function(arg0) {
            const ret = arg0.popErrorScope();
            return ret;
        },
        __wbg_prototypesetcall_13162965d1fe7aa3: function(arg0, arg1, arg2) {
            Uint8Array.prototype.set.call(getArrayU8FromWasm0(arg0, arg1), arg2);
        },
        __wbg_prototypesetcall_22b1bb88c4ec5c5a: function(arg0, arg1, arg2) {
            Float32Array.prototype.set.call(getArrayF32FromWasm0(arg0, arg1), arg2);
        },
        __wbg_prototypesetcall_a366c038a3918afa: function(arg0, arg1, arg2) {
            Float64Array.prototype.set.call(getArrayF64FromWasm0(arg0, arg1), arg2);
        },
        __wbg_pushErrorScope_fa7df784c43bdb51: function(arg0, arg1) {
            arg0.pushErrorScope(__wbindgen_enum_GpuErrorFilter[arg1]);
        },
        __wbg_push_c9f4893fc209f768: function(arg0, arg1) {
            const ret = arg0.push(arg1);
            return ret;
        },
        __wbg_queryCounterEXT_d43bae4582de7efd: function(arg0, arg1, arg2) {
            arg0.queryCounterEXT(arg1, arg2 >>> 0);
        },
        __wbg_querySelectorAll_6c1bd81d448fb480: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.querySelectorAll(getStringFromWasm0(arg1, arg2));
            return ret;
        }, arguments); },
        __wbg_querySelector_72201b7c62dc196b: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.querySelector(getStringFromWasm0(arg1, arg2));
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        }, arguments); },
        __wbg_queueMicrotask_1e8503a8a690f0a3: function(arg0) {
            const ret = arg0.queueMicrotask;
            return ret;
        },
        __wbg_queueMicrotask_4a1a4d8dd332373b: function(arg0) {
            queueMicrotask(arg0);
        },
        __wbg_queue_e250e2ebc49b39e0: function(arg0) {
            const ret = arg0.queue;
            return ret;
        },
        __wbg_random_df36b90cd78a7d54: function() {
            const ret = Math.random();
            return ret;
        },
        __wbg_readBuffer_49d4b278b9838d40: function(arg0, arg1) {
            arg0.readBuffer(arg1 >>> 0);
        },
        __wbg_readPixels_22316d250d820aff: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
            arg0.readPixels(arg1, arg2, arg3, arg4, arg5 >>> 0, arg6 >>> 0, arg7);
        }, arguments); },
        __wbg_readPixels_56a96c4d106afcbc: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
            arg0.readPixels(arg1, arg2, arg3, arg4, arg5 >>> 0, arg6 >>> 0, arg7);
        }, arguments); },
        __wbg_readPixels_7c7b54a733248182: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
            arg0.readPixels(arg1, arg2, arg3, arg4, arg5 >>> 0, arg6 >>> 0, arg7);
        }, arguments); },
        __wbg_reject_334b730b3c00849b: function(arg0) {
            const ret = Promise.reject(arg0);
            return ret;
        },
        __wbg_renderbufferStorageMultisample_d5b01825cc08514b: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.renderbufferStorageMultisample(arg1 >>> 0, arg2, arg3 >>> 0, arg4, arg5);
        },
        __wbg_renderbufferStorage_0d080ee86520d3bd: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.renderbufferStorage(arg1 >>> 0, arg2 >>> 0, arg3, arg4);
        },
        __wbg_renderbufferStorage_ebe429f577dae949: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.renderbufferStorage(arg1 >>> 0, arg2 >>> 0, arg3, arg4);
        },
        __wbg_requestAdapter_a539af006419f2e9: function(arg0, arg1) {
            const ret = arg0.requestAdapter(arg1);
            return ret;
        },
        __wbg_requestDevice_5cb8a582e55d08cb: function(arg0, arg1) {
            if (arg1) {
                const desc = { ...arg1 };
                if (desc.requiredLimits) {
                    const _rl = {};
                    for (const [_k, _v] of Object.entries(desc.requiredLimits)) {
                        if (_k !== "maxInterStageShaderComponents") _rl[_k] = _v;
                    }
                    if (Object.keys(_rl).length) desc.requiredLimits = _rl;
                    else delete desc.requiredLimits;
                }
                delete desc.maxInterStageShaderComponents;
                arg1 = desc;
            }
            const ret = arg0.requestDevice(arg1);
            return ret;
        },
        __wbg_resolveQuerySet_770f23fabac49845: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.resolveQuerySet(arg1, arg2 >>> 0, arg3 >>> 0, arg4, arg5 >>> 0);
        },
        __wbg_resolve_dbf78ab4942478b0: function(arg0) {
            const ret = Promise.resolve(arg0);
            return ret;
        },
        __wbg_samplerParameterf_1fb6c6796e22f10f: function(arg0, arg1, arg2, arg3) {
            arg0.samplerParameterf(arg1, arg2 >>> 0, arg3);
        },
        __wbg_samplerParameteri_defcb3b230e696e7: function(arg0, arg1, arg2, arg3) {
            arg0.samplerParameteri(arg1, arg2 >>> 0, arg3);
        },
        __wbg_scissor_17956d9d23dfe025: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.scissor(arg1, arg2, arg3, arg4);
        },
        __wbg_scissor_bb7201f050f220ac: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.scissor(arg1, arg2, arg3, arg4);
        },
        __wbg_setBindGroup_278f2c2f2f12dc70: function(arg0, arg1, arg2) {
            arg0.setBindGroup(arg1 >>> 0, arg2);
        },
        __wbg_setBindGroup_418c3e0eb6943ce0: function(arg0, arg1, arg2) {
            arg0.setBindGroup(arg1 >>> 0, arg2);
        },
        __wbg_setBindGroup_4aa88516c8ab99c4: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
            arg0.setBindGroup(arg1 >>> 0, arg2, getArrayU32FromWasm0(arg3, arg4), arg5, arg6 >>> 0);
        }, arguments); },
        __wbg_setBindGroup_548e9e641667fb74: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
            arg0.setBindGroup(arg1 >>> 0, arg2, getArrayU32FromWasm0(arg3, arg4), arg5, arg6 >>> 0);
        }, arguments); },
        __wbg_setBindGroup_82d014e8f799f053: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
            arg0.setBindGroup(arg1 >>> 0, arg2, getArrayU32FromWasm0(arg3, arg4), arg5, arg6 >>> 0);
        }, arguments); },
        __wbg_setBindGroup_c83391351ce68826: function(arg0, arg1, arg2) {
            arg0.setBindGroup(arg1 >>> 0, arg2);
        },
        __wbg_setBlendConstant_a780efbc7e480abb: function() { return handleError(function (arg0, arg1) {
            arg0.setBlendConstant(arg1);
        }, arguments); },
        __wbg_setIndexBuffer_01327df91742b73e: function(arg0, arg1, arg2, arg3) {
            arg0.setIndexBuffer(arg1, __wbindgen_enum_GpuIndexFormat[arg2], arg3);
        },
        __wbg_setIndexBuffer_241097e303986c14: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.setIndexBuffer(arg1, __wbindgen_enum_GpuIndexFormat[arg2], arg3, arg4);
        },
        __wbg_setIndexBuffer_2741c032c0445332: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.setIndexBuffer(arg1, __wbindgen_enum_GpuIndexFormat[arg2], arg3, arg4);
        },
        __wbg_setIndexBuffer_899b8e4c46d9148d: function(arg0, arg1, arg2, arg3) {
            arg0.setIndexBuffer(arg1, __wbindgen_enum_GpuIndexFormat[arg2], arg3);
        },
        __wbg_setPipeline_5146f7b8d2b4af5c: function(arg0, arg1) {
            arg0.setPipeline(arg1);
        },
        __wbg_setPipeline_b6f981027e02cd16: function(arg0, arg1) {
            arg0.setPipeline(arg1);
        },
        __wbg_setPipeline_d05f9ebd76b47bd2: function(arg0, arg1) {
            arg0.setPipeline(arg1);
        },
        __wbg_setScissorRect_889235eeb784732b: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.setScissorRect(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0, arg4 >>> 0);
        },
        __wbg_setVertexBuffer_1481d72bb832c0db: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.setVertexBuffer(arg1 >>> 0, arg2, arg3, arg4);
        },
        __wbg_setVertexBuffer_6db3b60e99280744: function(arg0, arg1, arg2, arg3) {
            arg0.setVertexBuffer(arg1 >>> 0, arg2, arg3);
        },
        __wbg_setVertexBuffer_bb2f3956be411992: function(arg0, arg1, arg2, arg3) {
            arg0.setVertexBuffer(arg1 >>> 0, arg2, arg3);
        },
        __wbg_setVertexBuffer_cbf4ca1627c02f4c: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.setVertexBuffer(arg1 >>> 0, arg2, arg3, arg4);
        },
        __wbg_setViewport_c0be08dcc8965ccf: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
            arg0.setViewport(arg1, arg2, arg3, arg4, arg5, arg6);
        },
        __wbg_set_118fefd528ab0a79: function(arg0, arg1, arg2) {
            arg0.set(arg1, arg2 >>> 0);
        },
        __wbg_set_2793479888329cb6: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = Reflect.set(arg0, arg1, arg2);
            return ret;
        }, arguments); },
        __wbg_set_a_1c94f1413a06c773: function(arg0, arg1) {
            arg0.a = arg1;
        },
        __wbg_set_access_b0a6fbebfbe53242: function(arg0, arg1) {
            arg0.access = __wbindgen_enum_GpuStorageTextureAccess[arg1];
        },
        __wbg_set_address_mode_u_a39aefdf030758ae: function(arg0, arg1) {
            arg0.addressModeU = __wbindgen_enum_GpuAddressMode[arg1];
        },
        __wbg_set_address_mode_v_999ec6ed4d587e8c: function(arg0, arg1) {
            arg0.addressModeV = __wbindgen_enum_GpuAddressMode[arg1];
        },
        __wbg_set_address_mode_w_a936c884ccf08234: function(arg0, arg1) {
            arg0.addressModeW = __wbindgen_enum_GpuAddressMode[arg1];
        },
        __wbg_set_alpha_84214d12347c6647: function(arg0, arg1) {
            arg0.alpha = arg1;
        },
        __wbg_set_alpha_mode_278c6649365aff36: function(arg0, arg1) {
            arg0.alphaMode = __wbindgen_enum_GpuCanvasAlphaMode[arg1];
        },
        __wbg_set_alpha_to_coverage_enabled_1e879520cab4bb05: function(arg0, arg1) {
            arg0.alphaToCoverageEnabled = arg1 !== 0;
        },
        __wbg_set_array_layer_count_bd7a074559a0abaa: function(arg0, arg1) {
            arg0.arrayLayerCount = arg1 >>> 0;
        },
        __wbg_set_array_stride_f64_b132c6a79afeae43: function(arg0, arg1) {
            arg0.arrayStride = arg1;
        },
        __wbg_set_aspect_1db857832468d61f: function(arg0, arg1) {
            arg0.aspect = __wbindgen_enum_GpuTextureAspect[arg1];
        },
        __wbg_set_aspect_3b0dceed92671cc1: function(arg0, arg1) {
            arg0.aspect = __wbindgen_enum_GpuTextureAspect[arg1];
        },
        __wbg_set_aspect_8c866a3891032753: function(arg0, arg1) {
            arg0.aspect = __wbindgen_enum_GpuTextureAspect[arg1];
        },
        __wbg_set_attributes_67bbc44b08e038d6: function(arg0, arg1, arg2) {
            arg0.attributes = getArrayJsValueViewFromWasm0(arg1, arg2);
        },
        __wbg_set_b_a93bcfdd1c29a0bd: function(arg0, arg1) {
            arg0.b = arg1;
        },
        __wbg_set_base_array_layer_e745f84c2e5437e2: function(arg0, arg1) {
            arg0.baseArrayLayer = arg1 >>> 0;
        },
        __wbg_set_base_mip_level_fe08854fab09de85: function(arg0, arg1) {
            arg0.baseMipLevel = arg1 >>> 0;
        },
        __wbg_set_beginning_of_pass_write_index_a13b608f19d6a2f0: function(arg0, arg1) {
            arg0.beginningOfPassWriteIndex = arg1 >>> 0;
        },
        __wbg_set_beginning_of_pass_write_index_c49071ff9c074e31: function(arg0, arg1) {
            arg0.beginningOfPassWriteIndex = arg1 >>> 0;
        },
        __wbg_set_bind_group_layouts_383f681565a30d8a: function(arg0, arg1, arg2) {
            arg0.bindGroupLayouts = getArrayJsValueViewFromWasm0(arg1, arg2);
        },
        __wbg_set_binding_bd7d6b01bb08823a: function(arg0, arg1) {
            arg0.binding = arg1 >>> 0;
        },
        __wbg_set_binding_dbed4a234264971a: function(arg0, arg1) {
            arg0.binding = arg1 >>> 0;
        },
        __wbg_set_blend_1f3e5b36f9c246cb: function(arg0, arg1) {
            arg0.blend = arg1;
        },
        __wbg_set_buffer_292fb3c30928dc50: function(arg0, arg1) {
            arg0.buffer = arg1;
        },
        __wbg_set_buffer_76841cdbff393f1d: function(arg0, arg1) {
            arg0.buffer = arg1;
        },
        __wbg_set_buffer_91f4e8e05066c37a: function(arg0, arg1) {
            arg0.buffer = arg1;
        },
        __wbg_set_buffers_47665c552e27672c: function(arg0, arg1, arg2) {
            arg0.buffers = getArrayJsValueViewFromWasm0(arg1, arg2);
        },
        __wbg_set_bytes_per_row_4ef9c2c51932b041: function(arg0, arg1) {
            arg0.bytesPerRow = arg1 >>> 0;
        },
        __wbg_set_bytes_per_row_75441352f606ebc8: function(arg0, arg1) {
            arg0.bytesPerRow = arg1 >>> 0;
        },
        __wbg_set_clear_value_gpu_color_dict_303e0009591e5d26: function(arg0, arg1) {
            arg0.clearValue = arg1;
        },
        __wbg_set_code_130aebc49c4cadd3: function(arg0, arg1, arg2) {
            arg0.code = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_color_6d2de56a2224ec57: function(arg0, arg1) {
            arg0.color = arg1;
        },
        __wbg_set_color_attachments_e83f79badceda8b4: function(arg0, arg1, arg2) {
            arg0.colorAttachments = getArrayJsValueViewFromWasm0(arg1, arg2);
        },
        __wbg_set_color_formats_4c9b0372fa62c709: function(arg0, arg1, arg2) {
            arg0.colorFormats = getArrayJsValueViewFromWasm0(arg1, arg2);
        },
        __wbg_set_compare_159af15eb77dbcd2: function(arg0, arg1) {
            arg0.compare = __wbindgen_enum_GpuCompareFunction[arg1];
        },
        __wbg_set_compare_4db27ced1edc0322: function(arg0, arg1) {
            arg0.compare = __wbindgen_enum_GpuCompareFunction[arg1];
        },
        __wbg_set_compute_800b1231f347606b: function(arg0, arg1) {
            arg0.compute = arg1;
        },
        __wbg_set_count_4d1e9559a7f1b993: function(arg0, arg1) {
            arg0.count = arg1 >>> 0;
        },
        __wbg_set_count_dc87e26bec5f6dc3: function(arg0, arg1) {
            arg0.count = arg1 >>> 0;
        },
        __wbg_set_cull_mode_31293d13bc064271: function(arg0, arg1) {
            arg0.cullMode = __wbindgen_enum_GpuCullMode[arg1];
        },
        __wbg_set_depth_bias_b30728f3ab3f643e: function(arg0, arg1) {
            arg0.depthBias = arg1;
        },
        __wbg_set_depth_bias_clamp_5b58fd4819283038: function(arg0, arg1) {
            arg0.depthBiasClamp = arg1;
        },
        __wbg_set_depth_bias_slope_scale_8b8b20db6b43c43b: function(arg0, arg1) {
            arg0.depthBiasSlopeScale = arg1;
        },
        __wbg_set_depth_clear_value_1165941523836019: function(arg0, arg1) {
            arg0.depthClearValue = arg1;
        },
        __wbg_set_depth_compare_81dd71de7e433cc2: function(arg0, arg1) {
            arg0.depthCompare = __wbindgen_enum_GpuCompareFunction[arg1];
        },
        __wbg_set_depth_fail_op_ddf822c573cdf0c1: function(arg0, arg1) {
            arg0.depthFailOp = __wbindgen_enum_GpuStencilOperation[arg1];
        },
        __wbg_set_depth_load_op_ca270acab0c1ca69: function(arg0, arg1) {
            arg0.depthLoadOp = __wbindgen_enum_GpuLoadOp[arg1];
        },
        __wbg_set_depth_or_array_layers_e59f3988a095ccac: function(arg0, arg1) {
            arg0.depthOrArrayLayers = arg1 >>> 0;
        },
        __wbg_set_depth_read_only_49ca399f98b97955: function(arg0, arg1) {
            arg0.depthReadOnly = arg1 !== 0;
        },
        __wbg_set_depth_read_only_a8c30edb221249dd: function(arg0, arg1) {
            arg0.depthReadOnly = arg1 !== 0;
        },
        __wbg_set_depth_stencil_41e94739225cb2c3: function(arg0, arg1) {
            arg0.depthStencil = arg1;
        },
        __wbg_set_depth_stencil_attachment_36ce3695dfcb6b85: function(arg0, arg1) {
            arg0.depthStencilAttachment = arg1;
        },
        __wbg_set_depth_stencil_format_737fea8834d31cd0: function(arg0, arg1) {
            arg0.depthStencilFormat = __wbindgen_enum_GpuTextureFormat[arg1];
        },
        __wbg_set_depth_store_op_6cd6bdde49f9050d: function(arg0, arg1) {
            arg0.depthStoreOp = __wbindgen_enum_GpuStoreOp[arg1];
        },
        __wbg_set_depth_write_enabled_4b5da11c77fbdab7: function(arg0, arg1) {
            arg0.depthWriteEnabled = arg1 !== 0;
        },
        __wbg_set_device_1940fd5f9e2a7fee: function(arg0, arg1) {
            arg0.device = arg1;
        },
        __wbg_set_dimension_88d0c9f16bb079fb: function(arg0, arg1) {
            arg0.dimension = __wbindgen_enum_GpuTextureDimension[arg1];
        },
        __wbg_set_dimension_bab9530fa3e311d8: function(arg0, arg1) {
            arg0.dimension = __wbindgen_enum_GpuTextureViewDimension[arg1];
        },
        __wbg_set_dst_factor_80c13f29a3e117cb: function(arg0, arg1) {
            arg0.dstFactor = __wbindgen_enum_GpuBlendFactor[arg1];
        },
        __wbg_set_end_of_pass_write_index_793fcfe3141dc357: function(arg0, arg1) {
            arg0.endOfPassWriteIndex = arg1 >>> 0;
        },
        __wbg_set_end_of_pass_write_index_891ac71cf6a560c5: function(arg0, arg1) {
            arg0.endOfPassWriteIndex = arg1 >>> 0;
        },
        __wbg_set_entries_552f52b2aa3b346d: function(arg0, arg1, arg2) {
            arg0.entries = getArrayJsValueViewFromWasm0(arg1, arg2);
        },
        __wbg_set_entries_d9929dbfa2aaa9a7: function(arg0, arg1, arg2) {
            arg0.entries = getArrayJsValueViewFromWasm0(arg1, arg2);
        },
        __wbg_set_entry_point_0eacf7b26b3637b0: function(arg0, arg1, arg2) {
            arg0.entryPoint = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_entry_point_6c86140cb6e5243a: function(arg0, arg1, arg2) {
            arg0.entryPoint = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_entry_point_bb3692db4a6065d0: function(arg0, arg1, arg2) {
            arg0.entryPoint = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_external_texture_1bef5ba626275d0a: function(arg0, arg1) {
            arg0.externalTexture = arg1;
        },
        __wbg_set_fail_op_739cc3815d38c95f: function(arg0, arg1) {
            arg0.failOp = __wbindgen_enum_GpuStencilOperation[arg1];
        },
        __wbg_set_feb3714f475485ba: function(arg0, arg1, arg2) {
            arg0.set(getArrayU8FromWasm0(arg1, arg2));
        },
        __wbg_set_flip_y_ab62f34abbe69be1: function(arg0, arg1) {
            arg0.flipY = arg1 !== 0;
        },
        __wbg_set_format_1119b9930bd324e1: function(arg0, arg1) {
            arg0.format = __wbindgen_enum_GpuTextureFormat[arg1];
        },
        __wbg_set_format_443ea19e2d25a1e2: function(arg0, arg1) {
            arg0.format = __wbindgen_enum_GpuTextureFormat[arg1];
        },
        __wbg_set_format_459792306baadae5: function(arg0, arg1) {
            arg0.format = __wbindgen_enum_GpuTextureFormat[arg1];
        },
        __wbg_set_format_46b1c6b3acc10b24: function(arg0, arg1) {
            arg0.format = __wbindgen_enum_GpuTextureFormat[arg1];
        },
        __wbg_set_format_5a62f31a4690f935: function(arg0, arg1) {
            arg0.format = __wbindgen_enum_GpuVertexFormat[arg1];
        },
        __wbg_set_format_efec4f7d9471ddbb: function(arg0, arg1) {
            arg0.format = __wbindgen_enum_GpuTextureFormat[arg1];
        },
        __wbg_set_format_fd579d96fa4e468c: function(arg0, arg1) {
            arg0.format = __wbindgen_enum_GpuTextureFormat[arg1];
        },
        __wbg_set_fragment_bea523f8973c326e: function(arg0, arg1) {
            arg0.fragment = arg1;
        },
        __wbg_set_front_face_30951d0404e9e6d4: function(arg0, arg1) {
            arg0.frontFace = __wbindgen_enum_GpuFrontFace[arg1];
        },
        __wbg_set_g_90eacc6608e549f8: function(arg0, arg1) {
            arg0.g = arg1;
        },
        __wbg_set_has_dynamic_offset_6e5f3385eb579529: function(arg0, arg1) {
            arg0.hasDynamicOffset = arg1 !== 0;
        },
        __wbg_set_height_3f64e19acf29f5fb: function(arg0, arg1) {
            arg0.height = arg1 >>> 0;
        },
        __wbg_set_height_ae0610d318c3428c: function(arg0, arg1) {
            arg0.height = arg1 >>> 0;
        },
        __wbg_set_height_ae24c2f7d580ae0a: function(arg0, arg1) {
            arg0.height = arg1 >>> 0;
        },
        __wbg_set_label_08745022b1ec7b66: function(arg0, arg1, arg2) {
            arg0.label = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_label_11c9eb57693a8459: function(arg0, arg1, arg2) {
            arg0.label = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_label_20c42b4ebeb250d5: function(arg0, arg1, arg2) {
            arg0.label = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_label_22e3966c8d513ba6: function(arg0, arg1, arg2) {
            arg0.label = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_label_5347fc976d15e94c: function(arg0, arg1, arg2) {
            arg0.label = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_label_644bc1b32c7917b0: function(arg0, arg1, arg2) {
            arg0.label = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_label_73c99dab6708c962: function(arg0, arg1, arg2) {
            arg0.label = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_label_85a21b5fdd57fd91: function(arg0, arg1, arg2) {
            arg0.label = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_label_891876dd0e225368: function(arg0, arg1, arg2) {
            arg0.label = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_label_89d2ffaf598df6a4: function(arg0, arg1, arg2) {
            arg0.label = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_label_9e68078b9533426b: function(arg0, arg1, arg2) {
            arg0.label = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_label_a7095396911c5801: function(arg0, arg1, arg2) {
            arg0.label = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_label_a80ced9a51c33d0f: function(arg0, arg1, arg2) {
            arg0.label = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_label_b44fb6392fc5e50c: function(arg0, arg1, arg2) {
            arg0.label = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_label_c3d54b51175cac8c: function(arg0, arg1, arg2) {
            arg0.label = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_label_cba03ffef7ae90a3: function(arg0, arg1, arg2) {
            arg0.label = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_label_d0d693a97f5be626: function(arg0, arg1, arg2) {
            arg0.label = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_label_f654bcb731d4d9ca: function(arg0, arg1, arg2) {
            arg0.label = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_layout_200fc3b143da0a9e: function(arg0, arg1) {
            arg0.layout = arg1;
        },
        __wbg_set_layout_3f0cb99635c33123: function(arg0, arg1) {
            arg0.layout = arg1;
        },
        __wbg_set_layout_599d761209e4b03f: function(arg0, arg1) {
            arg0.layout = arg1;
        },
        __wbg_set_layout_gpu_auto_layout_mode_2e8a53f8643b4f69: function(arg0, arg1) {
            arg0.layout = __wbindgen_enum_GpuAutoLayoutMode[arg1];
        },
        __wbg_set_layout_gpu_auto_layout_mode_eb40dfd1eca5b9d3: function(arg0, arg1) {
            arg0.layout = __wbindgen_enum_GpuAutoLayoutMode[arg1];
        },
        __wbg_set_load_op_e8c33d4bdd2772aa: function(arg0, arg1) {
            arg0.loadOp = __wbindgen_enum_GpuLoadOp[arg1];
        },
        __wbg_set_lod_max_clamp_fcbef26e87120fac: function(arg0, arg1) {
            arg0.lodMaxClamp = arg1;
        },
        __wbg_set_lod_min_clamp_f5b6ddca1e4d813f: function(arg0, arg1) {
            arg0.lodMinClamp = arg1;
        },
        __wbg_set_mag_filter_ba0a2f25ad41eea8: function(arg0, arg1) {
            arg0.magFilter = __wbindgen_enum_GpuFilterMode[arg1];
        },
        __wbg_set_mapped_at_creation_8af5b87ccb898bbe: function(arg0, arg1) {
            arg0.mappedAtCreation = arg1 !== 0;
        },
        __wbg_set_mask_0de0e782abec3c25: function(arg0, arg1) {
            arg0.mask = arg1 >>> 0;
        },
        __wbg_set_max_anisotropy_8361213d3df93532: function(arg0, arg1) {
            arg0.maxAnisotropy = arg1;
        },
        __wbg_set_min_binding_size_f64_c6d68d773b7051d3: function(arg0, arg1) {
            arg0.minBindingSize = arg1;
        },
        __wbg_set_min_filter_8aa8b0f7523a0281: function(arg0, arg1) {
            arg0.minFilter = __wbindgen_enum_GpuFilterMode[arg1];
        },
        __wbg_set_mip_level_102afeb158e4f728: function(arg0, arg1) {
            arg0.mipLevel = arg1 >>> 0;
        },
        __wbg_set_mip_level_count_c0ac46de264d83ec: function(arg0, arg1) {
            arg0.mipLevelCount = arg1 >>> 0;
        },
        __wbg_set_mip_level_count_cd650972803ed9eb: function(arg0, arg1) {
            arg0.mipLevelCount = arg1 >>> 0;
        },
        __wbg_set_mip_level_f0c5ed95eedda453: function(arg0, arg1) {
            arg0.mipLevel = arg1 >>> 0;
        },
        __wbg_set_mipmap_filter_1cbdec28d1b54d9d: function(arg0, arg1) {
            arg0.mipmapFilter = __wbindgen_enum_GpuMipmapFilterMode[arg1];
        },
        __wbg_set_mode_51d2c5a5ac0f7ac9: function(arg0, arg1) {
            arg0.mode = __wbindgen_enum_GpuCanvasToneMappingMode[arg1];
        },
        __wbg_set_module_05c14f520e88acaa: function(arg0, arg1) {
            arg0.module = arg1;
        },
        __wbg_set_module_3dec1a50bca7870a: function(arg0, arg1) {
            arg0.module = arg1;
        },
        __wbg_set_module_b42baf3925e2a94a: function(arg0, arg1) {
            arg0.module = arg1;
        },
        __wbg_set_multisample_6af76792fae6efb1: function(arg0, arg1) {
            arg0.multisample = arg1;
        },
        __wbg_set_multisampled_ae3f9f01a324f57c: function(arg0, arg1) {
            arg0.multisampled = arg1 !== 0;
        },
        __wbg_set_offset_f64_15176b737de7dde0: function(arg0, arg1) {
            arg0.offset = arg1;
        },
        __wbg_set_offset_f64_18de9c771f307302: function(arg0, arg1) {
            arg0.offset = arg1;
        },
        __wbg_set_offset_f64_52f728fc5c98a52c: function(arg0, arg1) {
            arg0.offset = arg1;
        },
        __wbg_set_offset_f64_9374d9e912985773: function(arg0, arg1) {
            arg0.offset = arg1;
        },
        __wbg_set_onuncapturederror_19ad0d0daa325d10: function(arg0, arg1) {
            arg0.onuncapturederror = arg1;
        },
        __wbg_set_operation_e103287df7ac9cf6: function(arg0, arg1) {
            arg0.operation = __wbindgen_enum_GpuBlendOperation[arg1];
        },
        __wbg_set_origin_gpu_origin_2d_dict_0e541bd50713ae04: function(arg0, arg1) {
            arg0.origin = arg1;
        },
        __wbg_set_origin_gpu_origin_3d_dict_26016670147a706c: function(arg0, arg1) {
            arg0.origin = arg1;
        },
        __wbg_set_origin_gpu_origin_3d_dict_4e6802818d9d43c7: function(arg0, arg1) {
            arg0.origin = arg1;
        },
        __wbg_set_pass_op_4d08c3105f64a17a: function(arg0, arg1) {
            arg0.passOp = __wbindgen_enum_GpuStencilOperation[arg1];
        },
        __wbg_set_power_preference_6bc1d2697a0e7374: function(arg0, arg1) {
            arg0.powerPreference = __wbindgen_enum_GpuPowerPreference[arg1];
        },
        __wbg_set_premultiplied_alpha_3625f78af5f2fed6: function(arg0, arg1) {
            arg0.premultipliedAlpha = arg1 !== 0;
        },
        __wbg_set_primitive_ef867d733c4efb1c: function(arg0, arg1) {
            arg0.primitive = arg1;
        },
        __wbg_set_query_set_6acda8912691b8d6: function(arg0, arg1) {
            arg0.querySet = arg1;
        },
        __wbg_set_query_set_765c4c9ab99342cb: function(arg0, arg1) {
            arg0.querySet = arg1;
        },
        __wbg_set_r_1116d6a5f656263d: function(arg0, arg1) {
            arg0.r = arg1;
        },
        __wbg_set_required_features_5bda1420e19461b2: function(arg0, arg1, arg2) {
            arg0.requiredFeatures = getArrayJsValueViewFromWasm0(arg1, arg2);
        },
        __wbg_set_required_limits_e78b923d73f9b596: function(arg0, arg1) {
            arg0.requiredLimits = arg1;
        },
        __wbg_set_resolve_target_gpu_texture_view_a7a97a7c04d84698: function(arg0, arg1) {
            arg0.resolveTarget = arg1;
        },
        __wbg_set_resource_0f960a4279e7e400: function(arg0, arg1) {
            arg0.resource = arg1;
        },
        __wbg_set_resource_gpu_buffer_binding_53a2189a77dd38be: function(arg0, arg1) {
            arg0.resource = arg1;
        },
        __wbg_set_resource_gpu_texture_view_9153a2356b958667: function(arg0, arg1) {
            arg0.resource = arg1;
        },
        __wbg_set_rows_per_image_11e9552fb5c5c5ab: function(arg0, arg1) {
            arg0.rowsPerImage = arg1 >>> 0;
        },
        __wbg_set_rows_per_image_df6af33a5492c1cf: function(arg0, arg1) {
            arg0.rowsPerImage = arg1 >>> 0;
        },
        __wbg_set_sample_count_571326801a988595: function(arg0, arg1) {
            arg0.sampleCount = arg1 >>> 0;
        },
        __wbg_set_sample_count_8262aacc91878e4d: function(arg0, arg1) {
            arg0.sampleCount = arg1 >>> 0;
        },
        __wbg_set_sample_type_563589178fc892fe: function(arg0, arg1) {
            arg0.sampleType = __wbindgen_enum_GpuTextureSampleType[arg1];
        },
        __wbg_set_sampler_ccdca76ef8e642ca: function(arg0, arg1) {
            arg0.sampler = arg1;
        },
        __wbg_set_shader_location_31dc427c303a32aa: function(arg0, arg1) {
            arg0.shaderLocation = arg1 >>> 0;
        },
        __wbg_set_size_f64_3ff72c0d736c42a1: function(arg0, arg1) {
            arg0.size = arg1;
        },
        __wbg_set_size_f64_9b65e4916b2eb111: function(arg0, arg1) {
            arg0.size = arg1;
        },
        __wbg_set_size_gpu_extent_3d_dict_bba6669c79c26190: function(arg0, arg1) {
            arg0.size = arg1;
        },
        __wbg_set_source_b5f82926b86ec9d9: function(arg0, arg1) {
            arg0.source = arg1;
        },
        __wbg_set_source_html_canvas_element_a9840c24a328a44e: function(arg0, arg1) {
            arg0.source = arg1;
        },
        __wbg_set_source_html_image_element_b2803013cdaaa4f6: function(arg0, arg1) {
            arg0.source = arg1;
        },
        __wbg_set_source_html_video_element_9fd22376f74c9aff: function(arg0, arg1) {
            arg0.source = arg1;
        },
        __wbg_set_source_image_data_2d6a4979315db9d8: function(arg0, arg1) {
            arg0.source = arg1;
        },
        __wbg_set_source_offscreen_canvas_ef8e002b1f9c1fd8: function(arg0, arg1) {
            arg0.source = arg1;
        },
        __wbg_set_source_video_frame_e98ea9a6467ae147: function(arg0, arg1) {
            arg0.source = arg1;
        },
        __wbg_set_src_factor_7e90d4b7d8227fc5: function(arg0, arg1) {
            arg0.srcFactor = __wbindgen_enum_GpuBlendFactor[arg1];
        },
        __wbg_set_stencil_back_6b5aeefbb90ae3ae: function(arg0, arg1) {
            arg0.stencilBack = arg1;
        },
        __wbg_set_stencil_clear_value_56fa848198a9b430: function(arg0, arg1) {
            arg0.stencilClearValue = arg1 >>> 0;
        },
        __wbg_set_stencil_front_4ffeca9473bca095: function(arg0, arg1) {
            arg0.stencilFront = arg1;
        },
        __wbg_set_stencil_load_op_b7a9fe3ad789b6c6: function(arg0, arg1) {
            arg0.stencilLoadOp = __wbindgen_enum_GpuLoadOp[arg1];
        },
        __wbg_set_stencil_read_mask_7cfe0945679de134: function(arg0, arg1) {
            arg0.stencilReadMask = arg1 >>> 0;
        },
        __wbg_set_stencil_read_only_0dde0c073192b5fa: function(arg0, arg1) {
            arg0.stencilReadOnly = arg1 !== 0;
        },
        __wbg_set_stencil_read_only_80c5f02cfe70ca98: function(arg0, arg1) {
            arg0.stencilReadOnly = arg1 !== 0;
        },
        __wbg_set_stencil_store_op_d320bcbb72456a4c: function(arg0, arg1) {
            arg0.stencilStoreOp = __wbindgen_enum_GpuStoreOp[arg1];
        },
        __wbg_set_stencil_write_mask_765017d5830ee98a: function(arg0, arg1) {
            arg0.stencilWriteMask = arg1 >>> 0;
        },
        __wbg_set_step_mode_2b1318f00e2ddc02: function(arg0, arg1) {
            arg0.stepMode = __wbindgen_enum_GpuVertexStepMode[arg1];
        },
        __wbg_set_storage_texture_b9e95e260c9d49a3: function(arg0, arg1) {
            arg0.storageTexture = arg1;
        },
        __wbg_set_store_op_e2b740eddfd2713f: function(arg0, arg1) {
            arg0.storeOp = __wbindgen_enum_GpuStoreOp[arg1];
        },
        __wbg_set_strip_index_format_22ddab1b8f352c1d: function(arg0, arg1) {
            arg0.stripIndexFormat = __wbindgen_enum_GpuIndexFormat[arg1];
        },
        __wbg_set_targets_07e15f3cca640faf: function(arg0, arg1, arg2) {
            arg0.targets = getArrayJsValueViewFromWasm0(arg1, arg2);
        },
        __wbg_set_texture_7b9ace323bfe7938: function(arg0, arg1) {
            arg0.texture = arg1;
        },
        __wbg_set_texture_84a5f84f0f451291: function(arg0, arg1) {
            arg0.texture = arg1;
        },
        __wbg_set_texture_b35a4d6a35c491fa: function(arg0, arg1) {
            arg0.texture = arg1;
        },
        __wbg_set_timestamp_writes_1d304b9eb09ff227: function(arg0, arg1) {
            arg0.timestampWrites = arg1;
        },
        __wbg_set_timestamp_writes_78a9445dbac5c902: function(arg0, arg1) {
            arg0.timestampWrites = arg1;
        },
        __wbg_set_tone_mapping_23fcd4f846a61048: function(arg0, arg1) {
            arg0.toneMapping = arg1;
        },
        __wbg_set_topology_b29804e5549370f5: function(arg0, arg1) {
            arg0.topology = __wbindgen_enum_GpuPrimitiveTopology[arg1];
        },
        __wbg_set_type_813f0d8c7822259c: function(arg0, arg1) {
            arg0.type = __wbindgen_enum_GpuQueryType[arg1];
        },
        __wbg_set_type_ac87cc570da17000: function(arg0, arg1) {
            arg0.type = __wbindgen_enum_GpuBufferBindingType[arg1];
        },
        __wbg_set_type_f3d1ad35dc7889f9: function(arg0, arg1) {
            arg0.type = __wbindgen_enum_GpuSamplerBindingType[arg1];
        },
        __wbg_set_unclipped_depth_59155eb615f193fe: function(arg0, arg1) {
            arg0.unclippedDepth = arg1 !== 0;
        },
        __wbg_set_usage_5ba672bf81ba9859: function(arg0, arg1) {
            arg0.usage = arg1 >>> 0;
        },
        __wbg_set_usage_b0070c2ce47149a6: function(arg0, arg1) {
            arg0.usage = arg1 >>> 0;
        },
        __wbg_set_usage_bac3cabe90090275: function(arg0, arg1) {
            arg0.usage = arg1 >>> 0;
        },
        __wbg_set_usage_f3e1a48118ff483a: function(arg0, arg1) {
            arg0.usage = arg1 >>> 0;
        },
        __wbg_set_vertex_00b1e17dc3fe7fb3: function(arg0, arg1) {
            arg0.vertex = arg1;
        },
        __wbg_set_view_dimension_e9e9cd07d7ad686d: function(arg0, arg1) {
            arg0.viewDimension = __wbindgen_enum_GpuTextureViewDimension[arg1];
        },
        __wbg_set_view_dimension_eb197c35c45e572c: function(arg0, arg1) {
            arg0.viewDimension = __wbindgen_enum_GpuTextureViewDimension[arg1];
        },
        __wbg_set_view_formats_2540cdb8dde31055: function(arg0, arg1, arg2) {
            arg0.viewFormats = getArrayJsValueViewFromWasm0(arg1, arg2);
        },
        __wbg_set_view_formats_845b425c1d19e1af: function(arg0, arg1, arg2) {
            arg0.viewFormats = getArrayJsValueViewFromWasm0(arg1, arg2);
        },
        __wbg_set_view_gpu_texture_view_9a3c34ba4d1969b8: function(arg0, arg1) {
            arg0.view = arg1;
        },
        __wbg_set_view_gpu_texture_view_efa644c1ce3c4deb: function(arg0, arg1) {
            arg0.view = arg1;
        },
        __wbg_set_visibility_65413465e7b24eb6: function(arg0, arg1) {
            arg0.visibility = arg1 >>> 0;
        },
        __wbg_set_width_5f89a551b5472887: function(arg0, arg1) {
            arg0.width = arg1 >>> 0;
        },
        __wbg_set_width_a2410cafbdefeb5a: function(arg0, arg1) {
            arg0.width = arg1 >>> 0;
        },
        __wbg_set_width_eb3001e1dcabb909: function(arg0, arg1) {
            arg0.width = arg1 >>> 0;
        },
        __wbg_set_write_mask_39ce121635fd4296: function(arg0, arg1) {
            arg0.writeMask = arg1 >>> 0;
        },
        __wbg_set_x_b078c58009aa57bd: function(arg0, arg1) {
            arg0.x = arg1 >>> 0;
        },
        __wbg_set_x_d851b2611b154969: function(arg0, arg1) {
            arg0.x = arg1 >>> 0;
        },
        __wbg_set_y_3df92c4bcff23616: function(arg0, arg1) {
            arg0.y = arg1 >>> 0;
        },
        __wbg_set_y_76a6f85fc60d74e5: function(arg0, arg1) {
            arg0.y = arg1 >>> 0;
        },
        __wbg_set_z_3633c53887a9ff5e: function(arg0, arg1) {
            arg0.z = arg1 >>> 0;
        },
        __wbg_shaderSource_519d0f56b613b2f9: function(arg0, arg1, arg2, arg3) {
            arg0.shaderSource(arg1, getStringFromWasm0(arg2, arg3));
        },
        __wbg_shaderSource_c4c06a3cbc2e7bf3: function(arg0, arg1, arg2, arg3) {
            arg0.shaderSource(arg1, getStringFromWasm0(arg2, arg3));
        },
        __wbg_sin_02715b9d8a90357f: function(arg0) {
            const ret = Math.sin(arg0);
            return ret;
        },
        __wbg_stack_575c4e0918581b9c: function(arg0, arg1) {
            const ret = arg1.stack;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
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
        __wbg_stencilFuncSeparate_bd578fbb298ad0e6: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.stencilFuncSeparate(arg1 >>> 0, arg2 >>> 0, arg3, arg4 >>> 0);
        },
        __wbg_stencilFuncSeparate_c4e19ab2f6a233b9: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.stencilFuncSeparate(arg1 >>> 0, arg2 >>> 0, arg3, arg4 >>> 0);
        },
        __wbg_stencilMaskSeparate_41c3f5591b508051: function(arg0, arg1, arg2) {
            arg0.stencilMaskSeparate(arg1 >>> 0, arg2 >>> 0);
        },
        __wbg_stencilMaskSeparate_b009d9ab29dc5926: function(arg0, arg1, arg2) {
            arg0.stencilMaskSeparate(arg1 >>> 0, arg2 >>> 0);
        },
        __wbg_stencilMask_1fe24adb96500c11: function(arg0, arg1) {
            arg0.stencilMask(arg1 >>> 0);
        },
        __wbg_stencilMask_6d5dbf91337de94e: function(arg0, arg1) {
            arg0.stencilMask(arg1 >>> 0);
        },
        __wbg_stencilOpSeparate_9a2068a0767d6507: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.stencilOpSeparate(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0, arg4 >>> 0);
        },
        __wbg_stencilOpSeparate_f4319497016868f8: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.stencilOpSeparate(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0, arg4 >>> 0);
        },
        __wbg_subarray_a0209b8cbed46191: function(arg0, arg1, arg2) {
            const ret = arg0.subarray(arg1 >>> 0, arg2 >>> 0);
            return ret;
        },
        __wbg_subgroupMaxSize_3586e822dc3603f6: function(arg0) {
            const ret = arg0.subgroupMaxSize;
            return ret;
        },
        __wbg_subgroupMinSize_17f758985cdd1dab: function(arg0) {
            const ret = arg0.subgroupMinSize;
            return ret;
        },
        __wbg_submit_077c85cc28e36892: function(arg0, arg1, arg2) {
            arg0.submit(getArrayJsValueViewFromWasm0(arg1, arg2));
        },
        __wbg_tan_c2e406df6a246277: function(arg0) {
            const ret = Math.tan(arg0);
            return ret;
        },
        __wbg_texImage2D_20b5002326193fe6: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
            arg0.texImage2D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7 >>> 0, arg8 >>> 0, arg9);
        }, arguments); },
        __wbg_texImage2D_5048d2cd8540da16: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
            arg0.texImage2D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7 >>> 0, arg8 >>> 0, arg9);
        }, arguments); },
        __wbg_texImage2D_84bdef619a1ea935: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
            arg0.texImage2D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7 >>> 0, arg8 >>> 0, arg9);
        }, arguments); },
        __wbg_texImage3D_5b7fe3781e1db22a: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
            arg0.texImage3D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7, arg8 >>> 0, arg9 >>> 0, arg10);
        }, arguments); },
        __wbg_texImage3D_abf2fdb0f8c4c1b6: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
            arg0.texImage3D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7, arg8 >>> 0, arg9 >>> 0, arg10);
        }, arguments); },
        __wbg_texParameteri_0afc5d515132fed2: function(arg0, arg1, arg2, arg3) {
            arg0.texParameteri(arg1 >>> 0, arg2 >>> 0, arg3);
        },
        __wbg_texParameteri_e24e4fdc17153838: function(arg0, arg1, arg2, arg3) {
            arg0.texParameteri(arg1 >>> 0, arg2 >>> 0, arg3);
        },
        __wbg_texStorage2D_e0ebb5940fa1fc5e: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.texStorage2D(arg1 >>> 0, arg2, arg3 >>> 0, arg4, arg5);
        },
        __wbg_texStorage3D_a82e5be79cb278dc: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
            arg0.texStorage3D(arg1 >>> 0, arg2, arg3 >>> 0, arg4, arg5, arg6);
        },
        __wbg_texSubImage2D_0fed1a7412bc7a63: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
            arg0.texSubImage2D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7 >>> 0, arg8 >>> 0, arg9);
        }, arguments); },
        __wbg_texSubImage2D_1434c994889108aa: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
            arg0.texSubImage2D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7 >>> 0, arg8 >>> 0, arg9);
        }, arguments); },
        __wbg_texSubImage2D_4343af4633b8b8f8: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
            arg0.texSubImage2D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7 >>> 0, arg8 >>> 0, arg9);
        }, arguments); },
        __wbg_texSubImage2D_4aef07460a86c81e: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
            arg0.texSubImage2D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7 >>> 0, arg8 >>> 0, arg9);
        }, arguments); },
        __wbg_texSubImage2D_9c7e2d1250b1f95f: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
            arg0.texSubImage2D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7 >>> 0, arg8 >>> 0, arg9);
        }, arguments); },
        __wbg_texSubImage2D_a26a8700e734449a: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
            arg0.texSubImage2D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7 >>> 0, arg8 >>> 0, arg9);
        }, arguments); },
        __wbg_texSubImage2D_a271f112c3b60b18: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
            arg0.texSubImage2D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7 >>> 0, arg8 >>> 0, arg9);
        }, arguments); },
        __wbg_texSubImage2D_baff05c8a8de2e17: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
            arg0.texSubImage2D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7 >>> 0, arg8 >>> 0, arg9);
        }, arguments); },
        __wbg_texSubImage3D_00e908f23d33228d: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11) {
            arg0.texSubImage3D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 >>> 0, arg10 >>> 0, arg11);
        }, arguments); },
        __wbg_texSubImage3D_286489de7bf7239a: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11) {
            arg0.texSubImage3D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 >>> 0, arg10 >>> 0, arg11);
        }, arguments); },
        __wbg_texSubImage3D_32223c3dd7dcdd78: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11) {
            arg0.texSubImage3D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 >>> 0, arg10 >>> 0, arg11);
        }, arguments); },
        __wbg_texSubImage3D_5e8b27dc040faf8d: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11) {
            arg0.texSubImage3D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 >>> 0, arg10 >>> 0, arg11);
        }, arguments); },
        __wbg_texSubImage3D_b1b631c3011a209e: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11) {
            arg0.texSubImage3D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 >>> 0, arg10 >>> 0, arg11);
        }, arguments); },
        __wbg_texSubImage3D_e8f20815b70bc7cb: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11) {
            arg0.texSubImage3D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 >>> 0, arg10 >>> 0, arg11);
        }, arguments); },
        __wbg_texSubImage3D_ed8982daddcccd1e: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11) {
            arg0.texSubImage3D(arg1 >>> 0, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 >>> 0, arg10 >>> 0, arg11);
        }, arguments); },
        __wbg_then_656f253a5dd7d8ea: function(arg0, arg1, arg2) {
            const ret = arg0.then(arg1, arg2);
            return ret;
        },
        __wbg_then_e3f7f2d365708be8: function(arg0, arg1) {
            const ret = arg0.then(arg1);
            return ret;
        },
        __wbg_unconfigure_835307f58dc68d80: function(arg0) {
            arg0.unconfigure();
        },
        __wbg_uniform1f_0b36dc15cb2b4991: function(arg0, arg1, arg2) {
            arg0.uniform1f(arg1, arg2);
        },
        __wbg_uniform1f_fe417acc7c7a1dc5: function(arg0, arg1, arg2) {
            arg0.uniform1f(arg1, arg2);
        },
        __wbg_uniform1i_385ebc488d4d763f: function(arg0, arg1, arg2) {
            arg0.uniform1i(arg1, arg2);
        },
        __wbg_uniform1i_778a02a48ecdceed: function(arg0, arg1, arg2) {
            arg0.uniform1i(arg1, arg2);
        },
        __wbg_uniform1ui_79071fccd0396b88: function(arg0, arg1, arg2) {
            arg0.uniform1ui(arg1, arg2 >>> 0);
        },
        __wbg_uniform2fv_486658e6bcddfbaf: function(arg0, arg1, arg2, arg3) {
            arg0.uniform2fv(arg1, getArrayF32FromWasm0(arg2, arg3));
        },
        __wbg_uniform2fv_71fe605c72879b61: function(arg0, arg1, arg2, arg3) {
            arg0.uniform2fv(arg1, getArrayF32FromWasm0(arg2, arg3));
        },
        __wbg_uniform2iv_80c1acefe7258756: function(arg0, arg1, arg2, arg3) {
            arg0.uniform2iv(arg1, getArrayI32FromWasm0(arg2, arg3));
        },
        __wbg_uniform2iv_d6efe574c69f5aed: function(arg0, arg1, arg2, arg3) {
            arg0.uniform2iv(arg1, getArrayI32FromWasm0(arg2, arg3));
        },
        __wbg_uniform2uiv_f9619772d6706c37: function(arg0, arg1, arg2, arg3) {
            arg0.uniform2uiv(arg1, getArrayU32FromWasm0(arg2, arg3));
        },
        __wbg_uniform3fv_431207a9407b7d29: function(arg0, arg1, arg2, arg3) {
            arg0.uniform3fv(arg1, getArrayF32FromWasm0(arg2, arg3));
        },
        __wbg_uniform3fv_58fa948c65cb5f6c: function(arg0, arg1, arg2, arg3) {
            arg0.uniform3fv(arg1, getArrayF32FromWasm0(arg2, arg3));
        },
        __wbg_uniform3iv_11889262cf74698c: function(arg0, arg1, arg2, arg3) {
            arg0.uniform3iv(arg1, getArrayI32FromWasm0(arg2, arg3));
        },
        __wbg_uniform3iv_e9d02a45a4149457: function(arg0, arg1, arg2, arg3) {
            arg0.uniform3iv(arg1, getArrayI32FromWasm0(arg2, arg3));
        },
        __wbg_uniform3uiv_b71a1165273e4af4: function(arg0, arg1, arg2, arg3) {
            arg0.uniform3uiv(arg1, getArrayU32FromWasm0(arg2, arg3));
        },
        __wbg_uniform4f_14a3638afe93aa8f: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.uniform4f(arg1, arg2, arg3, arg4, arg5);
        },
        __wbg_uniform4f_5c31fb6dab645ad8: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.uniform4f(arg1, arg2, arg3, arg4, arg5);
        },
        __wbg_uniform4fv_a1415c11925ac651: function(arg0, arg1, arg2, arg3) {
            arg0.uniform4fv(arg1, getArrayF32FromWasm0(arg2, arg3));
        },
        __wbg_uniform4fv_d3afea28181f5342: function(arg0, arg1, arg2, arg3) {
            arg0.uniform4fv(arg1, getArrayF32FromWasm0(arg2, arg3));
        },
        __wbg_uniform4iv_c9e8520342091b0a: function(arg0, arg1, arg2, arg3) {
            arg0.uniform4iv(arg1, getArrayI32FromWasm0(arg2, arg3));
        },
        __wbg_uniform4iv_fa18eabf499f4df7: function(arg0, arg1, arg2, arg3) {
            arg0.uniform4iv(arg1, getArrayI32FromWasm0(arg2, arg3));
        },
        __wbg_uniform4uiv_7a5b848aa1084b38: function(arg0, arg1, arg2, arg3) {
            arg0.uniform4uiv(arg1, getArrayU32FromWasm0(arg2, arg3));
        },
        __wbg_uniformBlockBinding_61c5a97721e0f36b: function(arg0, arg1, arg2, arg3) {
            arg0.uniformBlockBinding(arg1, arg2 >>> 0, arg3 >>> 0);
        },
        __wbg_uniformMatrix2fv_0a42d3c91d7cb169: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.uniformMatrix2fv(arg1, arg2 !== 0, getArrayF32FromWasm0(arg3, arg4));
        },
        __wbg_uniformMatrix2fv_8b3774cc1f2dd2af: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.uniformMatrix2fv(arg1, arg2 !== 0, getArrayF32FromWasm0(arg3, arg4));
        },
        __wbg_uniformMatrix2x3fv_f9e50997fac55ae7: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.uniformMatrix2x3fv(arg1, arg2 !== 0, getArrayF32FromWasm0(arg3, arg4));
        },
        __wbg_uniformMatrix2x4fv_080d208b4f9c72be: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.uniformMatrix2x4fv(arg1, arg2 !== 0, getArrayF32FromWasm0(arg3, arg4));
        },
        __wbg_uniformMatrix3fv_15b2b1f5505b8506: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.uniformMatrix3fv(arg1, arg2 !== 0, getArrayF32FromWasm0(arg3, arg4));
        },
        __wbg_uniformMatrix3fv_df1958f8b617c8d6: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.uniformMatrix3fv(arg1, arg2 !== 0, getArrayF32FromWasm0(arg3, arg4));
        },
        __wbg_uniformMatrix3x2fv_6730abc8ef13d7d3: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.uniformMatrix3x2fv(arg1, arg2 !== 0, getArrayF32FromWasm0(arg3, arg4));
        },
        __wbg_uniformMatrix3x4fv_3eb72e0d85856655: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.uniformMatrix3x4fv(arg1, arg2 !== 0, getArrayF32FromWasm0(arg3, arg4));
        },
        __wbg_uniformMatrix4fv_cd0ba72d1d780759: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.uniformMatrix4fv(arg1, arg2 !== 0, getArrayF32FromWasm0(arg3, arg4));
        },
        __wbg_uniformMatrix4fv_edd2b51dbb1caffd: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.uniformMatrix4fv(arg1, arg2 !== 0, getArrayF32FromWasm0(arg3, arg4));
        },
        __wbg_uniformMatrix4x2fv_b0c23910facd8e86: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.uniformMatrix4x2fv(arg1, arg2 !== 0, getArrayF32FromWasm0(arg3, arg4));
        },
        __wbg_uniformMatrix4x3fv_b6f9b241f392f245: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.uniformMatrix4x3fv(arg1, arg2 !== 0, getArrayF32FromWasm0(arg3, arg4));
        },
        __wbg_unmap_6a96b14c9ef5f7f5: function(arg0) {
            arg0.unmap();
        },
        __wbg_useProgram_d9c24a7d8632c4c1: function(arg0, arg1) {
            arg0.useProgram(arg1);
        },
        __wbg_useProgram_f6341ea2eeea1e5a: function(arg0, arg1) {
            arg0.useProgram(arg1);
        },
        __wbg_valueOf_2ad4a09774ac959e: function(arg0) {
            const ret = arg0.valueOf();
            return ret;
        },
        __wbg_vertexAttribDivisorANGLE_5bec9a774ccd1cf8: function(arg0, arg1, arg2) {
            arg0.vertexAttribDivisorANGLE(arg1 >>> 0, arg2 >>> 0);
        },
        __wbg_vertexAttribDivisor_5b64fc697c0496e1: function(arg0, arg1, arg2) {
            arg0.vertexAttribDivisor(arg1 >>> 0, arg2 >>> 0);
        },
        __wbg_vertexAttribIPointer_a6240b64263fb63b: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.vertexAttribIPointer(arg1 >>> 0, arg2, arg3 >>> 0, arg4, arg5);
        },
        __wbg_vertexAttribPointer_39b706eb26c50057: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
            arg0.vertexAttribPointer(arg1 >>> 0, arg2, arg3 >>> 0, arg4 !== 0, arg5, arg6);
        },
        __wbg_vertexAttribPointer_9e0e4517b8d274bd: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
            arg0.vertexAttribPointer(arg1 >>> 0, arg2, arg3 >>> 0, arg4 !== 0, arg5, arg6);
        },
        __wbg_videoHeight_0d108b7f03cde4ef: function(arg0) {
            const ret = arg0.videoHeight;
            return ret;
        },
        __wbg_videoWidth_34b4e257cb35c6ca: function(arg0) {
            const ret = arg0.videoWidth;
            return ret;
        },
        __wbg_viewport_aaac6dd8cff1831a: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.viewport(arg1, arg2, arg3, arg4);
        },
        __wbg_viewport_cdae9e8b2f33343d: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.viewport(arg1, arg2, arg3, arg4);
        },
        __wbg_warn_228ff2257384d295: function(arg0) {
            console.warn(arg0);
        },
        __wbg_webanimclip_new: function(arg0) {
            const ret = WebAnimClip.__wrap(arg0);
            return ret;
        },
        __wbg_webbuffergeometry_new: function(arg0) {
            const ret = WebBufferGeometry.__wrap(arg0);
            return ret;
        },
        __wbg_webgeometry_new: function(arg0) {
            const ret = WebGeometry.__wrap(arg0);
            return ret;
        },
        __wbg_weblight_new: function(arg0) {
            const ret = WebLight.__wrap(arg0);
            return ret;
        },
        __wbg_webmaterial_new: function(arg0) {
            const ret = WebMaterial.__wrap(arg0);
            return ret;
        },
        __wbg_webrenderer_new: function(arg0) {
            const ret = WebRenderer.__wrap(arg0);
            return ret;
        },
        __wbg_webtexture_new: function(arg0) {
            const ret = WebTexture.__wrap(arg0);
            return ret;
        },
        __wbg_width_000813f5f73b7341: function(arg0) {
            const ret = arg0.width;
            return ret;
        },
        __wbg_width_5f6c6b065ab41588: function(arg0) {
            const ret = arg0.width;
            return ret;
        },
        __wbg_width_babc5dc7654771b1: function(arg0) {
            const ret = arg0.width;
            return ret;
        },
        __wbg_width_e84eb9f231f9e62a: function(arg0) {
            const ret = arg0.width;
            return ret;
        },
        __wbg_width_f84552448726a9a9: function(arg0) {
            const ret = arg0.width;
            return ret;
        },
        __wbg_writeBuffer_d7640e64ceb69371: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
            arg0.writeBuffer(arg1, arg2, getArrayU8FromWasm0(arg3, arg4), arg5, arg6);
        }, arguments); },
        __wbg_writeTexture_dba1e801af087dfd: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.writeTexture(arg1, getArrayU8FromWasm0(arg2, arg3), arg4, arg5);
        }, arguments); },
        __wbindgen_generic_0000000000000001: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [Externref], shim_idx: 3487, ret: Result(Unit), inner_ret: Some(Result(Unit)) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen_4db06656a52ab062___convert__closures_____invoke___wasm_bindgen_4db06656a52ab062___JsValue__core_6a51abefd5362b2___result__Result_____wasm_bindgen_4db06656a52ab062___JsError___true_);
            return ret;
        },
        __wbindgen_generic_0000000000000002: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [NamedExternref("GPUDevice")], shim_idx: 1730, ret: Result(Unit), inner_ret: Some(Result(Unit)) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen_4db06656a52ab062___convert__closures_____invoke___wasm_bindgen_4db06656a52ab062___sys__JsNullable_wgpu_acfc9ea43d1f589___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_6a51abefd5362b2___result__Result_____wasm_bindgen_4db06656a52ab062___JsError___true_);
            return ret;
        },
        __wbindgen_generic_0000000000000003: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [NamedExternref("GPUUncapturedErrorEvent")], shim_idx: 1731, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen_4db06656a52ab062___convert__closures_____invoke___wgpu_acfc9ea43d1f589___backend__webgpu__webgpu_sys__gen_GpuDeviceLostInfo__GpuDeviceLostInfo______true_);
            return ret;
        },
        __wbindgen_generic_0000000000000004: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [NamedExternref("any")], shim_idx: 1730, ret: Result(Unit), inner_ret: Some(Result(Unit)) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen_4db06656a52ab062___convert__closures_____invoke___wasm_bindgen_4db06656a52ab062___sys__JsNullable_wgpu_acfc9ea43d1f589___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_6a51abefd5362b2___result__Result_____wasm_bindgen_4db06656a52ab062___JsError___true__1395);
            return ret;
        },
        __wbindgen_generic_0000000000000005: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [NamedExternref("undefined")], shim_idx: 1730, ret: Result(Unit), inner_ret: Some(Result(Unit)) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen_4db06656a52ab062___convert__closures_____invoke___wasm_bindgen_4db06656a52ab062___sys__JsNullable_wgpu_acfc9ea43d1f589___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_6a51abefd5362b2___result__Result_____wasm_bindgen_4db06656a52ab062___JsError___true__1396);
            return ret;
        },
        __wbindgen_generic_0000000000000006: function(arg0) {
            // Cast intrinsic for `F64 -> Externref`.
            const ret = arg0;
            return ret;
        },
        __wbindgen_generic_0000000000000007: function(arg0, arg1) {
            // Cast intrinsic for `Ref(Slice(F32)) -> NamedExternref("Float32Array")`.
            const ret = getArrayF32FromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_generic_0000000000000008: function(arg0, arg1) {
            // Cast intrinsic for `Ref(Slice(I16)) -> NamedExternref("Int16Array")`.
            const ret = getArrayI16FromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_generic_0000000000000009: function(arg0, arg1) {
            // Cast intrinsic for `Ref(Slice(I32)) -> NamedExternref("Int32Array")`.
            const ret = getArrayI32FromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_generic_000000000000000a: function(arg0, arg1) {
            // Cast intrinsic for `Ref(Slice(I8)) -> NamedExternref("Int8Array")`.
            const ret = getArrayI8FromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_generic_000000000000000b: function(arg0, arg1) {
            // Cast intrinsic for `Ref(Slice(U16)) -> NamedExternref("Uint16Array")`.
            const ret = getArrayU16FromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_generic_000000000000000c: function(arg0, arg1) {
            // Cast intrinsic for `Ref(Slice(U32)) -> NamedExternref("Uint32Array")`.
            const ret = getArrayU32FromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_generic_000000000000000d: function(arg0, arg1) {
            // Cast intrinsic for `Ref(Slice(U8)) -> NamedExternref("Uint8Array")`.
            const ret = getArrayU8FromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_generic_000000000000000e: function(arg0, arg1) {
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
        "./threers_bg.js": import0,
    };
}

function wasm_bindgen_4db06656a52ab062___convert__closures_____invoke___wgpu_acfc9ea43d1f589___backend__webgpu__webgpu_sys__gen_GpuDeviceLostInfo__GpuDeviceLostInfo______true_(arg0, arg1, arg2) {
    wasm.wasm_bindgen_4db06656a52ab062___convert__closures_____invoke___wgpu_acfc9ea43d1f589___backend__webgpu__webgpu_sys__gen_GpuDeviceLostInfo__GpuDeviceLostInfo______true_(arg0, arg1, arg2);
}

function wasm_bindgen_4db06656a52ab062___convert__closures_____invoke___wasm_bindgen_4db06656a52ab062___JsValue__core_6a51abefd5362b2___result__Result_____wasm_bindgen_4db06656a52ab062___JsError___true_(arg0, arg1, arg2) {
    const ret = wasm.wasm_bindgen_4db06656a52ab062___convert__closures_____invoke___wasm_bindgen_4db06656a52ab062___JsValue__core_6a51abefd5362b2___result__Result_____wasm_bindgen_4db06656a52ab062___JsError___true_(arg0, arg1, arg2);
    if (ret[1]) {
        throw takeFromExternrefTable0(ret[0]);
    }
}

function wasm_bindgen_4db06656a52ab062___convert__closures_____invoke___wasm_bindgen_4db06656a52ab062___sys__JsNullable_wgpu_acfc9ea43d1f589___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_6a51abefd5362b2___result__Result_____wasm_bindgen_4db06656a52ab062___JsError___true_(arg0, arg1, arg2) {
    const ret = wasm.wasm_bindgen_4db06656a52ab062___convert__closures_____invoke___wasm_bindgen_4db06656a52ab062___sys__JsNullable_wgpu_acfc9ea43d1f589___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_6a51abefd5362b2___result__Result_____wasm_bindgen_4db06656a52ab062___JsError___true_(arg0, arg1, arg2);
    if (ret[1]) {
        throw takeFromExternrefTable0(ret[0]);
    }
}

function wasm_bindgen_4db06656a52ab062___convert__closures_____invoke___wasm_bindgen_4db06656a52ab062___sys__JsNullable_wgpu_acfc9ea43d1f589___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_6a51abefd5362b2___result__Result_____wasm_bindgen_4db06656a52ab062___JsError___true__1395(arg0, arg1, arg2) {
    const ret = wasm.wasm_bindgen_4db06656a52ab062___convert__closures_____invoke___wasm_bindgen_4db06656a52ab062___sys__JsNullable_wgpu_acfc9ea43d1f589___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_6a51abefd5362b2___result__Result_____wasm_bindgen_4db06656a52ab062___JsError___true__1395(arg0, arg1, arg2);
    if (ret[1]) {
        throw takeFromExternrefTable0(ret[0]);
    }
}

function wasm_bindgen_4db06656a52ab062___convert__closures_____invoke___wasm_bindgen_4db06656a52ab062___sys__JsNullable_wgpu_acfc9ea43d1f589___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_6a51abefd5362b2___result__Result_____wasm_bindgen_4db06656a52ab062___JsError___true__1396(arg0, arg1, arg2) {
    const ret = wasm.wasm_bindgen_4db06656a52ab062___convert__closures_____invoke___wasm_bindgen_4db06656a52ab062___sys__JsNullable_wgpu_acfc9ea43d1f589___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_6a51abefd5362b2___result__Result_____wasm_bindgen_4db06656a52ab062___JsError___true__1396(arg0, arg1, arg2);
    if (ret[1]) {
        throw takeFromExternrefTable0(ret[0]);
    }
}

function wasm_bindgen_4db06656a52ab062___convert__closures_____invoke___js_sys_fcc9f07cdc7d0452___Function_fn_wasm_bindgen_4db06656a52ab062___JsValue_____wasm_bindgen_4db06656a52ab062___sys__Undefined___js_sys_fcc9f07cdc7d0452___Function_fn_wasm_bindgen_4db06656a52ab062___JsValue_____wasm_bindgen_4db06656a52ab062___sys__Undefined_______true_(arg0, arg1, arg2, arg3) {
    wasm.wasm_bindgen_4db06656a52ab062___convert__closures_____invoke___js_sys_fcc9f07cdc7d0452___Function_fn_wasm_bindgen_4db06656a52ab062___JsValue_____wasm_bindgen_4db06656a52ab062___sys__Undefined___js_sys_fcc9f07cdc7d0452___Function_fn_wasm_bindgen_4db06656a52ab062___JsValue_____wasm_bindgen_4db06656a52ab062___sys__Undefined_______true_(arg0, arg1, arg2, arg3);
}


const __wbindgen_enum_GpuAddressMode = ["clamp-to-edge", "repeat", "mirror-repeat"];


const __wbindgen_enum_GpuAutoLayoutMode = ["auto"];


const __wbindgen_enum_GpuBlendFactor = ["zero", "one", "src", "one-minus-src", "src-alpha", "one-minus-src-alpha", "dst", "one-minus-dst", "dst-alpha", "one-minus-dst-alpha", "src-alpha-saturated", "constant", "one-minus-constant", "src1", "one-minus-src1", "src1-alpha", "one-minus-src1-alpha"];


const __wbindgen_enum_GpuBlendOperation = ["add", "subtract", "reverse-subtract", "min", "max"];


const __wbindgen_enum_GpuBufferBindingType = ["uniform", "storage", "read-only-storage"];


const __wbindgen_enum_GpuCanvasAlphaMode = ["opaque", "premultiplied"];


const __wbindgen_enum_GpuCanvasToneMappingMode = ["standard", "extended"];


const __wbindgen_enum_GpuCompareFunction = ["never", "less", "equal", "less-equal", "greater", "not-equal", "greater-equal", "always"];


const __wbindgen_enum_GpuCullMode = ["none", "front", "back"];


const __wbindgen_enum_GpuErrorFilter = ["validation", "out-of-memory", "internal"];


const __wbindgen_enum_GpuFilterMode = ["nearest", "linear"];


const __wbindgen_enum_GpuFrontFace = ["ccw", "cw"];


const __wbindgen_enum_GpuIndexFormat = ["uint16", "uint32"];


const __wbindgen_enum_GpuLoadOp = ["load", "clear"];


const __wbindgen_enum_GpuMipmapFilterMode = ["nearest", "linear"];


const __wbindgen_enum_GpuPowerPreference = ["low-power", "high-performance"];


const __wbindgen_enum_GpuPrimitiveTopology = ["point-list", "line-list", "line-strip", "triangle-list", "triangle-strip"];


const __wbindgen_enum_GpuQueryType = ["occlusion", "timestamp"];


const __wbindgen_enum_GpuSamplerBindingType = ["filtering", "non-filtering", "comparison"];


const __wbindgen_enum_GpuStencilOperation = ["keep", "zero", "replace", "invert", "increment-clamp", "decrement-clamp", "increment-wrap", "decrement-wrap"];


const __wbindgen_enum_GpuStorageTextureAccess = ["write-only", "read-only", "read-write"];


const __wbindgen_enum_GpuStoreOp = ["store", "discard"];


const __wbindgen_enum_GpuTextureAspect = ["all", "stencil-only", "depth-only"];


const __wbindgen_enum_GpuTextureDimension = ["1d", "2d", "3d"];


const __wbindgen_enum_GpuTextureFormat = ["r8unorm", "r8snorm", "r8uint", "r8sint", "r16unorm", "r16snorm", "r16uint", "r16sint", "r16float", "rg8unorm", "rg8snorm", "rg8uint", "rg8sint", "r32uint", "r32sint", "r32float", "rg16unorm", "rg16snorm", "rg16uint", "rg16sint", "rg16float", "rgba8unorm", "rgba8unorm-srgb", "rgba8snorm", "rgba8uint", "rgba8sint", "bgra8unorm", "bgra8unorm-srgb", "rgb9e5ufloat", "rgb10a2uint", "rgb10a2unorm", "rg11b10ufloat", "rg32uint", "rg32sint", "rg32float", "rgba16unorm", "rgba16snorm", "rgba16uint", "rgba16sint", "rgba16float", "rgba32uint", "rgba32sint", "rgba32float", "stencil8", "depth16unorm", "depth24plus", "depth24plus-stencil8", "depth32float", "depth32float-stencil8", "bc1-rgba-unorm", "bc1-rgba-unorm-srgb", "bc2-rgba-unorm", "bc2-rgba-unorm-srgb", "bc3-rgba-unorm", "bc3-rgba-unorm-srgb", "bc4-r-unorm", "bc4-r-snorm", "bc5-rg-unorm", "bc5-rg-snorm", "bc6h-rgb-ufloat", "bc6h-rgb-float", "bc7-rgba-unorm", "bc7-rgba-unorm-srgb", "etc2-rgb8unorm", "etc2-rgb8unorm-srgb", "etc2-rgb8a1unorm", "etc2-rgb8a1unorm-srgb", "etc2-rgba8unorm", "etc2-rgba8unorm-srgb", "eac-r11unorm", "eac-r11snorm", "eac-rg11unorm", "eac-rg11snorm", "astc-4x4-unorm", "astc-4x4-unorm-srgb", "astc-5x4-unorm", "astc-5x4-unorm-srgb", "astc-5x5-unorm", "astc-5x5-unorm-srgb", "astc-6x5-unorm", "astc-6x5-unorm-srgb", "astc-6x6-unorm", "astc-6x6-unorm-srgb", "astc-8x5-unorm", "astc-8x5-unorm-srgb", "astc-8x6-unorm", "astc-8x6-unorm-srgb", "astc-8x8-unorm", "astc-8x8-unorm-srgb", "astc-10x5-unorm", "astc-10x5-unorm-srgb", "astc-10x6-unorm", "astc-10x6-unorm-srgb", "astc-10x8-unorm", "astc-10x8-unorm-srgb", "astc-10x10-unorm", "astc-10x10-unorm-srgb", "astc-12x10-unorm", "astc-12x10-unorm-srgb", "astc-12x12-unorm", "astc-12x12-unorm-srgb"];


const __wbindgen_enum_GpuTextureSampleType = ["float", "unfilterable-float", "depth", "sint", "uint"];


const __wbindgen_enum_GpuTextureViewDimension = ["1d", "2d", "2d-array", "cube", "cube-array", "3d"];


const __wbindgen_enum_GpuVertexFormat = ["uint8", "uint8x2", "uint8x4", "sint8", "sint8x2", "sint8x4", "unorm8", "unorm8x2", "unorm8x4", "snorm8", "snorm8x2", "snorm8x4", "uint16", "uint16x2", "uint16x4", "sint16", "sint16x2", "sint16x4", "unorm16", "unorm16x2", "unorm16x4", "snorm16", "snorm16x2", "snorm16x4", "float16", "float16x2", "float16x4", "float32", "float32x2", "float32x3", "float32x4", "uint32", "uint32x2", "uint32x3", "uint32x4", "sint32", "sint32x2", "sint32x3", "sint32x4", "unorm10-10-10-2", "unorm8x4-bgra"];


const __wbindgen_enum_GpuVertexStepMode = ["vertex", "instance"];
const MeshBuilderFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_meshbuilder_free(ptr, 1));
const WebAlembicLoaderFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webalembicloader_free(ptr, 1));
const WebAnimClipFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webanimclip_free(ptr, 1));
const WebAnimTrackFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webanimtrack_free(ptr, 1));
const WebAnimationMixerFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webanimationmixer_free(ptr, 1));
const WebAnimationObjectGroupFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webanimationobjectgroup_free(ptr, 1));
const WebArcballControlsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webarcballcontrols_free(ptr, 1));
const WebAudioFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webaudio_free(ptr, 1));
const WebAudioListenerFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webaudiolistener_free(ptr, 1));
const WebAxesHelperFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webaxeshelper_free(ptr, 1));
const WebBox2Finalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webbox2_free(ptr, 1));
const WebBox3Finalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webbox3_free(ptr, 1));
const WebBoxHelperFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webboxhelper_free(ptr, 1));
const WebBufferAttributeFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webbufferattribute_free(ptr, 1));
const WebBufferGeometryFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webbuffergeometry_free(ptr, 1));
const WebCameraFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webcamera_free(ptr, 1));
const WebClockFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webclock_free(ptr, 1));
const WebColladaLoaderFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webcolladaloader_free(ptr, 1));
const WebColorFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webcolor_free(ptr, 1));
const WebColorScaleFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webcolorscale_free(ptr, 1));
const WebConvexHullFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webconvexhull_free(ptr, 1));
const WebCss2dRendererFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webcss2drenderer_free(ptr, 1));
const WebCubeRenderTargetFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webcuberendertarget_free(ptr, 1));
const WebCubeTextureFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webcubetexture_free(ptr, 1));
const WebCurveFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webcurve_free(ptr, 1));
const WebCylindricalFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webcylindrical_free(ptr, 1));
const WebDataTextureFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webdatatexture_free(ptr, 1));
const WebDracoLoaderFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webdracoloader_free(ptr, 1));
const WebDragControlsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webdragcontrols_free(ptr, 1));
const WebEffectComposerFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webeffectcomposer_free(ptr, 1));
const WebEulerFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webeuler_free(ptr, 1));
const WebExrLoaderFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webexrloader_free(ptr, 1));
const WebExtrudeResultFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webextruderesult_free(ptr, 1));
const WebFbxLoaderFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webfbxloader_free(ptr, 1));
const WebFirstPersonControlsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webfirstpersoncontrols_free(ptr, 1));
const WebFlyControlsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webflycontrols_free(ptr, 1));
const WebFontFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webfont_free(ptr, 1));
const WebFrustumFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webfrustum_free(ptr, 1));
const WebFurMaterialFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webfurmaterial_free(ptr, 1));
const WebGcodeLoaderFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webgcodeloader_free(ptr, 1));
const WebGcodeToolpathFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webgcodetoolpath_free(ptr, 1));
const WebGeometryFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webgeometry_free(ptr, 1));
const WebGeometryNodesSimulatorFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webgeometrynodessimulator_free(ptr, 1));
const WebGltfExporterFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webgltfexporter_free(ptr, 1));
const WebGltfParserFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webgltfparser_free(ptr, 1));
const WebGridHelperFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webgridhelper_free(ptr, 1));
const WebHdrLoaderFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webhdrloader_free(ptr, 1));
const WebHelperGeometryFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webhelpergeometry_free(ptr, 1));
const WebIkServoPlantFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webikservoplant_free(ptr, 1));
const WebInterpolantFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webinterpolant_free(ptr, 1));
const WebKtx2LoaderFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webktx2loader_free(ptr, 1));
const WebKtx2TextureFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webktx2texture_free(ptr, 1));
const WebLightFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_weblight_free(ptr, 1));
const WebLine3Finalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webline3_free(ptr, 1));
const WebMarchingCubesFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webmarchingcubes_free(ptr, 1));
const WebMaterialFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webmaterial_free(ptr, 1));
const WebMathUtilsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webmathutils_free(ptr, 1));
const WebMatrix3Finalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webmatrix3_free(ptr, 1));
const WebMatrix4Finalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webmatrix4_free(ptr, 1));
const WebMeshFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webmesh_free(ptr, 1));
const WebObjLoaderFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webobjloader_free(ptr, 1));
const WebObject3DFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webobject3d_free(ptr, 1));
const WebObjectHandleFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webobjecthandle_free(ptr, 1));
const WebOctreeFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_weboctree_free(ptr, 1));
const WebOrbitControlsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_weborbitcontrols_free(ptr, 1));
const WebParticleSystemFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webparticlesystem_free(ptr, 1));
const WebPassFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webpass_free(ptr, 1));
const WebPathFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webpath_free(ptr, 1));
const WebPlaneFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webplane_free(ptr, 1));
const WebPlyLoaderFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webplyloader_free(ptr, 1));
const WebPmremGeneratorFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webpmremgenerator_free(ptr, 1));
const WebPointerLockControlsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webpointerlockcontrols_free(ptr, 1));
const WebPolarGridHelperFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webpolargridhelper_free(ptr, 1));
const WebPropertyMixerFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webpropertymixer_free(ptr, 1));
const WebQuadViewFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webquadview_free(ptr, 1));
const WebQuaternionFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webquaternion_free(ptr, 1));
const WebRayFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webray_free(ptr, 1));
const WebRaycasterFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webraycaster_free(ptr, 1));
const WebRenderTargetFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webrendertarget_free(ptr, 1));
const WebRendererFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webrenderer_free(ptr, 1));
const WebSceneFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webscene_free(ptr, 1));
const WebSceneExporterFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_websceneexporter_free(ptr, 1));
const WebSdfFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_websdf_free(ptr, 1));
const WebShaderMaterialFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webshadermaterial_free(ptr, 1));
const WebShapeFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webshape_free(ptr, 1));
const WebShapeCurvePathFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webshapecurvepath_free(ptr, 1));
const WebShapeListFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webshapelist_free(ptr, 1));
const WebSimplexNoiseFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_websimplexnoise_free(ptr, 1));
const WebSphereFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_websphere_free(ptr, 1));
const WebSphericalFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webspherical_free(ptr, 1));
const WebStatsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webstats_free(ptr, 1));
const WebStlLoaderFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webstlloader_free(ptr, 1));
const WebSurfaceNetsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_websurfacenets_free(ptr, 1));
const WebSvgRendererFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_websvgrenderer_free(ptr, 1));
const WebTextureFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webtexture_free(ptr, 1));
const WebThreeSimplexNoiseFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webthreesimplexnoise_free(ptr, 1));
const WebTimeSmearFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webtimesmear_free(ptr, 1));
const WebTrackballControlsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webtrackballcontrols_free(ptr, 1));
const WebTransformControlsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webtransformcontrols_free(ptr, 1));
const WebTriangleFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webtriangle_free(ptr, 1));
const WebTubeResultFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webtuberesult_free(ptr, 1));
const WebVector2Finalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webvector2_free(ptr, 1));
const WebVector3Finalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webvector3_free(ptr, 1));
const WebVector4Finalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webvector4_free(ptr, 1));
const WebWarmupFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_webwarmup_free(ptr, 1));

function addToExternrefTable0(obj) {
    const idx = wasm.__externref_table_alloc();
    wasm.__wbindgen_externrefs.set(idx, obj);
    return idx;
}

function _assertClass(instance, klass) {
    if (!(instance instanceof klass)) {
        throw new Error(`expected instance of ${klass.name}`);
    }
}

const CLOSURE_DTORS = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(state => wasm.__wbindgen_destroy_closure(state.a, state.b));

function debugString(val) {
    switch (typeof val) {
        // primitive types
        case 'number':
        case 'boolean':
        case 'undefined':
        return `${val}`;
        case 'string':
        return JSON.stringify(val);
        case 'bigint':
        return `${val}n`;
        case 'symbol':
        return val.description !== undefined
            ? `Symbol(${val.description})`
            : 'Symbol';
        case 'function':
        return typeof val.name === 'string' && val.name !== ''
            ? `Function(${val.name})`
            : 'Function';
        case 'object': {
            if (val === null) {
                return 'null';
            }
            // objects
            if (Array.isArray(val)) {
                return '[' + Array.from(val, debugString).join(', ') + ']';
            }
            // errors
            if (val instanceof Error) {
                return `${val.name}: ${val.message}\n${val.stack}`;
            }

            const toStringOutput = toString.call(val);
            // Test for built-in
            const className = /\[object ([^\]]+)\]/.exec(toStringOutput)?.[1];

            // Failed to match the standard '[object ClassName]'
            if (className === undefined) {
                return toStringOutput;
            }
            if (className === 'Object') {
                // we're a user defined class or Object
                // JSON.stringify avoids problems with cycles, and is generally much
                // easier than looping through ownProperties of `val`.
                try {
                    return 'Object(' + JSON.stringify(val) + ')';
                } catch (_) {
                    return 'Object';
                }
            }
            // TODO we could test for more things here, like `Set`s and `Map`s.
            return className;
        }
        // Per MDN: 'This list of values is exhaustive.'
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof#description
    }
}

function getArrayF32FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getFloat32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
}

function getArrayF64FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getFloat64ArrayMemory0().subarray(ptr / 8, ptr / 8 + len);
}

function getArrayI16FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getInt16ArrayMemory0().subarray(ptr / 2, ptr / 2 + len);
}

function getArrayI32FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getInt32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
}

function getArrayI8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getInt8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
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

function getArrayJsValueViewFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    const mem = getDataViewMemory0();
    const result = [];
    for (let i = ptr; i < ptr + 4 * len; i += 4) {
        result.push(wasm.__wbindgen_externrefs.get(mem.getUint32(i, true)));
    }
    return result;
}

function getArrayU16FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint16ArrayMemory0().subarray(ptr / 2, ptr / 2 + len);
}

function getArrayU32FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}

function getClampedArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ClampedArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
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

let cachedInt16ArrayMemory0 = null;
function getInt16ArrayMemory0() {
    if (cachedInt16ArrayMemory0 === null || cachedInt16ArrayMemory0.byteLength === 0) {
        cachedInt16ArrayMemory0 = new Int16Array(wasm.memory.buffer);
    }
    return cachedInt16ArrayMemory0;
}

let cachedInt32ArrayMemory0 = null;
function getInt32ArrayMemory0() {
    if (cachedInt32ArrayMemory0 === null || cachedInt32ArrayMemory0.byteLength === 0) {
        cachedInt32ArrayMemory0 = new Int32Array(wasm.memory.buffer);
    }
    return cachedInt32ArrayMemory0;
}

let cachedInt8ArrayMemory0 = null;
function getInt8ArrayMemory0() {
    if (cachedInt8ArrayMemory0 === null || cachedInt8ArrayMemory0.byteLength === 0) {
        cachedInt8ArrayMemory0 = new Int8Array(wasm.memory.buffer);
    }
    return cachedInt8ArrayMemory0;
}

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return decodeText(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

let cachedUint16ArrayMemory0 = null;
function getUint16ArrayMemory0() {
    if (cachedUint16ArrayMemory0 === null || cachedUint16ArrayMemory0.byteLength === 0) {
        cachedUint16ArrayMemory0 = new Uint16Array(wasm.memory.buffer);
    }
    return cachedUint16ArrayMemory0;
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

let cachedUint8ClampedArrayMemory0 = null;
function getUint8ClampedArrayMemory0() {
    if (cachedUint8ClampedArrayMemory0 === null || cachedUint8ClampedArrayMemory0.byteLength === 0) {
        cachedUint8ClampedArrayMemory0 = new Uint8ClampedArray(wasm.memory.buffer);
    }
    return cachedUint8ClampedArrayMemory0;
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

function passArray32ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 4, 4) >>> 0;
    getUint32ArrayMemory0().set(arg, ptr / 4);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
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
    cachedInt16ArrayMemory0 = null;
    cachedInt32ArrayMemory0 = null;
    cachedInt8ArrayMemory0 = null;
    cachedUint16ArrayMemory0 = null;
    cachedUint32ArrayMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    cachedUint8ClampedArrayMemory0 = null;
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
            module = module.module;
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
            module_or_path = module_or_path.module_or_path;
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('threers_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };
