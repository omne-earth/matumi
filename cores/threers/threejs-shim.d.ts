/**
 * TypeScript definitions for threers `threejs-shim.js` (three.js-compatible browser API).
 *
 * AUTO-GENERATED — do not edit by hand. Run: `node web/scripts/generate-shim-types.mjs`
 *
 * For overlapping APIs, shapes follow three.js r165. Install `three` for richer
 * types when porting existing three.js code:
 *   npm install three @types/three
 */

export * from './pkg/threers.js';



/** Wasm init — pass a wasm URL string or `{ module_or_path }` options object. */
export function initThreers(options?: ThreersInitOptions | string): Promise<void>;

export interface ThreersInitOptions {
    module_or_path?: string | URL | Request | Response | Promise<Response>;
    /** The wasm at `module_or_path` is gzipped (implied by a `.gz` URL); unpacked as it streams. */
    gzip?: boolean;
}

/** three.js event listener shape, for `dispose` and friends. */
export interface ThreersEventTarget {
    addEventListener(type: string, listener: (event: { type: string; target: unknown }) => void): void;
    removeEventListener(type: string, listener: (event: { type: string; target: unknown }) => void): void;
    hasEventListener(type: string, listener: (event: { type: string; target: unknown }) => void): boolean;
    dispatchEvent(event: { type: string; [key: string]: unknown }): void;
}

/** threers parameters of `WebGLRenderer.create`, on top of three.js's. */
export interface ThreersRendererParameters {
    canvas?: HTMLCanvasElement | OffscreenCanvas;
    /** Default false; true is 4× MSAA. */
    antialias?: boolean;
    /** `'auto'` (default): WebGPU, else WebGL2 where the build has it. `'webgl2'` needs a `WEBGL=1` build. */
    backend?: 'auto' | 'webgpu' | 'webgl2';
    /** Build pipelines on first use; `await compileAsync` while a loading state shows. */
    lazy?: boolean;
    /** Bytes of new geometry one render uploads (see `WebGLRenderer.uploadBudget`). */
    uploadBudget?: number | null;
    /** With `'auto'`, retry on WebGL2 on a fresh copy of the canvas when WebGPU fails. Default true. */
    fallback?: boolean;
}

/** Marker for wasm-backed shim objects. */
export interface ThreersHandle {
    /** @internal wasm object handle */
    _w?: unknown;
}

export type ThreersColorInput = number | string | Color | { r: number; g: number; b: number };

// ---- Math (mirrors three.js; backed by wasm) ----

export class Color {
    r: number;
    g: number;
    b: number;
    constructor(color?: ThreersColorInput);
    set(color: ThreersColorInput): this;
    getHex(): number;
    copy(c: Color): this;
}

export class Vector2 {
    x: number;
    y: number;
    constructor(x?: number, y?: number);
    set(x: number, y: number): this;
    copy(v: Vector2): this;
}

export class Vector3 {
    x: number;
    y: number;
    z: number;
    constructor(x?: number, y?: number, z?: number);
    set(x: number, y?: number, z?: number): this;
    copy(v: Vector3): this;
    clone(): Vector3;
}

export class Euler {
    x: number;
    y: number;
    z: number;
    order: string;
    constructor(x?: number, y?: number, z?: number, order?: string);
}

export class Quaternion {
    x: number;
    y: number;
    z: number;
    w: number;
    constructor(x?: number, y?: number, z?: number, w?: number);
    setFromEuler(e: Euler): this;
}

// ---- Scene graph ----

export class Scene implements ThreersHandle {
    _w?: unknown;
    children: unknown[];
    background: Color | ThreersColorInput | null;
    fog: Fog | FogExp2 | null;
    environment: CubeTexture | Texture | null;
    constructor();
    add(...object: unknown[]): this;
    remove(...object: unknown[]): this;
}

export class Group implements ThreersHandle {
    _w?: unknown;
    position: Vector3;
    rotation: Euler;
    scale: Vector3;
    constructor();
    add(child: unknown): this;
}

export class Mesh implements ThreersHandle {
    _w?: unknown;
    geometry: BufferGeometry | unknown;
    material: Material | Material[] | unknown;
    position: Vector3;
    rotation: Euler;
    quaternion: Quaternion;
    scale: Vector3;
    visible: boolean;
    morphTargetInfluences: number[];
    /** three.js draw order within a transparency class. */
    renderOrder: number;
    /** threers: under `renderer.uploadBudget`, higher goes first (then in view, then scene order). Default 0. */
    uploadPriority: number;
    constructor(geometry: unknown, material: unknown);
    raycast(raycaster: Raycaster, intersects: unknown[]): void;
    updateMorphTargets(): void;
}

export class PerspectiveCamera implements ThreersHandle {
    _w?: unknown;
    position: Vector3;
    aspect: number;
    near: number;
    far: number;
    fov: number;
    constructor(fov: number, aspect: number, near?: number, far?: number);
    lookAt(x: number, y: number, z: number): this;
    lookAt(v: Vector3): this;
    updateProjectionMatrix(): void;
}

export class OrthographicCamera implements ThreersHandle {
    _w?: unknown;
    position: Vector3;
    near: number;
    far: number;
    constructor(left: number, right: number, top: number, bottom: number, near?: number, far?: number);
    lookAt(x: number, y: number, z: number): this;
}

// ---- XR (three.js `renderer.xr`, over threers' WebXR session) ----

/** three.js `WebXRManager`: both eyes drawn into a headset by the wasm `WebXr`. */
export class WebXRManager {
    enabled: boolean;
    isPresenting: boolean;
    cameraAutoUpdate: boolean;
    /** Opens a session (call from a click) and presents into it. */
    start(mode?: 'immersive-vr' | 'immersive-ar', init?: { requiredFeatures?: string[]; optionalFeatures?: string[] }): Promise<any>;
    setSession(session: any | null): Promise<any>;
    getSession(): any | null;
    getReferenceSpace(): any | null;
    /** Before a session starts; default `'local-floor'`. */
    setReferenceSpaceType(type: 'viewer' | 'local' | 'local-floor' | 'bounded-floor' | 'unbounded'): void;
    setFramebufferScaleFactor(scale: number): void;
    getEnvironmentBlendMode(): 'opaque' | 'alpha-blend' | undefined;
    getFrame(): any | null;
    getCamera(): ArrayCamera;
    getController(index: number): Group;
    getControllerGrip(index: number): Group;
    /** `joints[name]` per WebXR joint name, each with `jointRadius`. */
    getHand(index: number): Group & { joints: Record<string, Group & { jointRadius?: number }> };
    addEventListener(type: 'sessionstart' | 'sessionend', listener: (event: { type: string }) => void): void;
    removeEventListener(type: string, listener: (event: any) => void): void;
}

/** @see three.js `VRButton`: says "VR NOT SUPPORTED" without WebXR or the `xr` feature. */
export class VRButton {
    static createButton(renderer: WebGLRenderer, init?: { requiredFeatures?: string[]; optionalFeatures?: string[] }): HTMLButtonElement;
}

/** @see three.js `ARButton`: says "AR NOT SUPPORTED" without WebXR or the `xr` feature. */
export class ARButton {
    static createButton(renderer: WebGLRenderer, init?: { requiredFeatures?: string[]; optionalFeatures?: string[] }): HTMLButtonElement;
}

/** threers extension: a candle (wax, wick, flame, light), flickered on the renderer's clock. Sizes in metres; `realistic` draws a volumetric flame. */
export class Candle extends Object3D {
    constructor(options?: { realistic?: boolean; height?: number; radius?: number; wax?: number | Color; flameHeight?: number; intensity?: number; steps?: number; seed?: number; castShadow?: boolean });
    readonly isCandle: true;
    readonly realistic: boolean;
}

// ---- Renderer (async factory — threers-specific) ----

export class WebGLRenderer implements ThreersHandle {
    _w?: unknown;
    domElement: HTMLCanvasElement;
    shadowMap: { enabled: boolean; type: number };
    /** three.js `renderer.xr` (needs a wasm build with the `xr` feature). */
    xr: WebXRManager;
    /** `callback(time, frame)` each display frame, or each headset frame while presenting; null stops it. */
    setAnimationLoop(callback: ((time: number, frame?: any) => void) | null): void;
    /** @deprecated use WebGLRenderer.create(canvas) */
    private constructor();
    /** three.js `new WebGLRenderer(parameters)`; `antialias` (default false) turns on 4× MSAA. The canvas may be an `OffscreenCanvas` (in a worker). */
    static create(canvas: HTMLCanvasElement | OffscreenCanvas, parameters?: ThreersRendererParameters): Promise<WebGLRenderer>;
    static create(parameters: ThreersRendererParameters & { canvas: HTMLCanvasElement | OffscreenCanvas }): Promise<WebGLRenderer>;
    /** The backend this renderer got. On `'gl'` (WebGL2) the compute-backed effects are off. */
    readonly backend: 'webgpu' | 'gl' | string;
    /** Whether compute passes run (false on WebGL2). */
    readonly supportsCompute: boolean;
    /** MSAA samples on the canvas pass: 1 or 4. Any value above 1 sets 4. */
    msaa: number;
    /** threers: one antialiasing setting — `'off'`, `'fast'` (4× MSAA) or `'high'` (4× MSAA and temporal AA); changeable at any time. */
    antialiasLevel: 'off' | 'fast' | 'high';
    /** Bytes of new geometry one render uploads; null (default) is no limit. Past it a new mesh waits for a later render. */
    uploadBudget: number | null;
    /** New meshes the last render left for a later one under `uploadBudget`: keep rendering while above 0. */
    readonly deferredUploads: number;
    /** What is on the GPU now. */
    readonly info: { memory: { geometries: number; geometryBytes: number; textures: number; bufferPool: { bytes: number; reused: number } }; render: { frame: number; /** GPU ms of the main pass, on the GPU's clock, a few frames old; null on WebGL2 or before the first lands. */ gpuMs: number | null; /** The same for the shadow passes (null when none drew). */ shadowGpuMs: number | null }; programs: null; autoReset: boolean; reset(): void };
    /** Bytes of buffers from replaced or disposed geometry kept for reuse (default 64 MiB); 0 frees them outright. */
    bufferPoolBytes: number;
    /** Build every pipeline the scene needs and upload its geometry and textures, off screen. */
    compile(scene: Scene, camera: PerspectiveCamera | OrthographicCamera): Set<unknown>;
    /** `compile`, plus a lazy renderer's built-in pipelines, with validation awaited. */
    compileAsync(scene: Scene, camera: PerspectiveCamera | OrthographicCamera): Promise<Set<unknown>>;
    /** Stop the animation loop and free the renderer. */
    dispose(): void;
    /** CSS pixels; the drawing buffer becomes `floor(size × pixelRatio)`. Resets the viewport. */
    setSize(width: number, height: number, updateStyle?: boolean): void;
    /** Size in CSS pixels. */
    getSize(target?: Vector2): Vector2;
    setPixelRatio(value: number): void;
    getPixelRatio(): number;
    /** Drawing-buffer size in device pixels. */
    getDrawingBufferSize(target?: Vector2): Vector2;
    setDrawingBufferSize(width: number, height: number, pixelRatio: number): void;
    /** Bottom-left origin, CSS pixels (scaled by the pixel ratio). */
    setViewport(x: number | Vector4, y?: number, width?: number, height?: number): void;
    getViewport(target?: Vector4): Vector4;
    setScissor(x: number | Vector4, y?: number, width?: number, height?: number): void;
    getScissor(target?: Vector4): Vector4;
    setScissorTest(enabled: boolean): void;
    getScissorTest(): boolean;
    /** Default true. Off, `render` keeps the colour already there (depth is still cleared). */
    autoClear: boolean;
    /** three.js: honour each material's `clippingPlanes` (default false). */
    localClippingEnabled: boolean;
    /** World-space planes that clip every object. threers clips one plane per object. */
    clippingPlanes: Plane[];
    /** What `clear()` fills with, and the background when `scene.background` is null. */
    setClearColor(color: ThreersColorInput, alpha?: number): void;
    getClearColor(target?: Color): Color;
    setClearAlpha(alpha: number): void;
    getClearAlpha(): number;
    /** Fill with the clear colour — inside the scissor while the scissor test is on. */
    clear(color?: boolean, depth?: boolean, stencil?: boolean): void;
    clearColor(): void;
    clearDepth(): void;
    clearStencil(): void;
    render(scene: Scene, camera: PerspectiveCamera | OrthographicCamera): void;
    /** Attach a caption overlay drawn by every `render()`; `null` detaches. */
    setCaptions(overlay: CaptionOverlay | null): this;
    /** Playback clock in seconds that selects which cue `render()` draws. */
    captionTime: number;
    setRenderTarget(target: WebGLRenderTarget | null): void;
    getRenderTarget(): WebGLRenderTarget | null;
    applyPostFx(
        inputRT: WebGLRenderTarget,
        effectKind: number,
        time?: number,
        p2?: [number, number, number, number],
        additive?: boolean,
        depthRT?: WebGLRenderTarget | null,
        normalRT?: WebGLRenderTarget | null,
        cam?: unknown,
        p3?: [number, number, number, number],
    ): void;
    readRenderTargetPixels(
        target: WebGLRenderTarget,
        x: number,
        y: number,
        width: number,
        height: number,
        buffer?: Uint8Array,
    ): Promise<Uint8Array | void>;
}

export type WebGPURenderer = WebGLRenderer;

// ---- Subtitles / captions (threers-specific) ----

/** Look of burned-in / on-screen captions. Colors take `'#rrggbb'`, `'#rrggbbaa'`, `0xRRGGBB`, or `[r,g,b,a]` bytes. */
export interface CaptionStyleOptions {
    fontSize?: number;
    color?: string | number | [number, number, number, number?];
    outlineColor?: string | number | [number, number, number, number?];
    outlineWidth?: number;
    background?: string | number | [number, number, number, number?];
    shadowColor?: string | number | [number, number, number, number?];
    shadowOffset?: [number, number];
    margin?: number;
    padding?: number;
    lineHeight?: number;
    maxWidth?: number;
    align?: 'left' | 'center' | 'right';
    anchor?: 'top' | 'middle' | 'bottom';
}

/** A subtitle / caption track: cues with start and end times. */
export class SVGRenderer implements ThreersHandle {
    _w?: unknown;
    /** The live `<svg>` element. Append it to the page to turn the renderer on. */
    domElement: SVGSVGElement | null;
    /** Replace the previous frame instead of appending to it. Default `true`. */
    autoClear: boolean;
    /** Counts from the last `render`. `faces` is the number of `<path>` elements. */
    info: { render: { vertices: number; faces: number } };
    constructor();
    /** Draw into `domElement`, and return the same markup. */
    render(scene: Scene, camera: PerspectiveCamera | OrthographicCamera): string;
    /** The document as markup, without touching the DOM. */
    renderToString(scene: Scene, camera: PerspectiveCamera | OrthographicCamera): string;
    /** Resize the canvas. Options set beforehand are kept. */
    setSize(width: number, height: number): void;
    /** Empty `domElement`. */
    clear(): void;
    /** Background colour, overriding `scene.background`. */
    setClearColor(color: ThreersColorInput, alpha?: number): void;
    /** Decimal places kept on coordinates. `null` restores the default. */
    setPrecision(precision: number | null): void;
    /** `'low'` drops the curves and the seam hairline — most of the file size. */
    setQuality(quality: 'high' | 'low'): void;
    /** No-op: an SVG has no pixels to scale. */
    setPixelRatio(ratio: number): void;
    /** 0 lit (default), 1 flat material colour, 2 wireframe. */
    setShading(mode: 0 | 1 | 2): void;
    /** three.js constants: 0 NoToneMapping, 1 Linear, 4 ACESFilmic. */
    setToneMapping(mode: number, exposure?: number): void;
    /** Draw the background rect at all. Off gives a transparent document. */
    setBackground(on: boolean): void;
    setCullBackfaces(on: boolean): void;
    /** Hairline per face, in pixels, hiding SVG's anti-aliasing seams. */
    setSeamStroke(px: number): void;
    /** Bend edges onto the real surface past this pixel error. 0 disables. */
    setCurveTolerance(px: number): void;
    /** Split faces too deep for one depth to sort. 0 disables. */
    setDepthSplit(tolerance: number): void;
    setSort(on: boolean): void;
}

export class CaptionTrack implements ThreersHandle {
    _w?: unknown;
    constructor(wrapped?: unknown);
    /** Parse SubRip or WebVTT, sniffing the `WEBVTT` magic. */
    static parse(text: string): CaptionTrack;
    static parseSrt(text: string): CaptionTrack;
    static parseVtt(text: string): CaptionTrack;
    addCue(start: number, end: number, text: string): this;
    setLanguage(language: string): this;
    setLabel(label: string): this;
    shift(seconds: number): this;
    readonly length: number;
    readonly duration: number;
    textAt(time: number): string;
    toSrt(): string;
    toVtt(): string;
    /** Object URL of this track as WebVTT, for a `<track src>`. Revoke when done. */
    toTrackUrl(): string;
}

/** Draws a `CaptionTrack` over the rendered frame. */
export class CaptionOverlay implements ThreersHandle {
    _w?: unknown;
    constructor(track: CaptionTrack, style?: CaptionStyleOptions);
    setTrack(track: CaptionTrack): this;
    setStyle(style: CaptionStyleOptions): this;
    /** Use a TrueType face instead of the built-in bitmap one. */
    setFont(ttf: ArrayBuffer | Uint8Array): this;
    /** Rescale the style with the frame height, treating it as authored for 1080p. */
    setAutoScale(enabled?: boolean): this;
    setSize(width: number, height: number): this;
    /** Rasterize for `time` seconds if the cue changed; returns whether it did. */
    update(time: number): boolean;
    readonly visible: boolean;
    /** RGBA8 overlay pixels, transparent where there is no caption. */
    rgba(): Uint8Array;
}

export class WebGLRenderTarget implements ThreersHandle {
    _w?: unknown;
    width: number;
    height: number;
    texture: Texture;
    depthBuffer: boolean;
    stencilBuffer: boolean;
    type: number;
    constructor(width?: number, height?: number, options?: WebGLRenderTargetOptions);
    setSize(width: number, height: number): void;
    clone(): WebGLRenderTarget;
    dispose(): void;
}

export interface WebGLRenderTargetOptions {
    type?: number;
    depthBuffer?: boolean;
    stencilBuffer?: boolean;
}

// ---- Controls ----

export class OrbitControls {
    constructor(camera: PerspectiveCamera, domElement?: HTMLElement | null);
    target: Vector3;
    enableDamping: boolean;
    dampingFactor: number;
    autoRotate: boolean;
    autoRotateSpeed: number;
    minDistance: number;
    maxDistance: number;
    enableZoom: boolean;
    enableRotate: boolean;
    enablePan: boolean;
    /** Pan in the screen plane (default) or over the plane orthogonal to `camera.up`. */
    screenSpacePanning: boolean;
    mouseButtons: { LEFT: number; MIDDLE: number; RIGHT: number };
    touches: { ONE: number; TWO: number };
    addEventListener(type: 'start' | 'change' | 'end', listener: (event: { type: string; target: OrbitControls }) => void): void;
    removeEventListener(type: 'start' | 'change' | 'end', listener: (event: { type: string; target: OrbitControls }) => void): void;
    dispatchEvent(event: { type: string }): void;
    update(
        dx?: number,
        dy?: number,
        wheel?: number,
        rotating?: boolean,
        panning?: boolean,
    ): boolean;
}

/** three.js r165 `FlyControls` (the move state and `update` run in Rust). */
export class FlyControls extends EventDispatcher {
    constructor(object: Object3D, domElement?: HTMLElement);
    object: Object3D;
    domElement: HTMLElement | undefined;
    enabled: boolean;
    movementSpeed: number;
    rollSpeed: number;
    dragToLook: boolean;
    autoForward: boolean;
    readonly movementSpeedMultiplier: number;
    readonly status: number;
    moveState: {
        up: number; down: number; left: number; right: number; forward: number; back: number;
        pitchUp: number; pitchDown: number; yawLeft: number; yawRight: number; rollLeft: number; rollRight: number;
    };
    moveVector: Vector3;
    rotationVector: Vector3;
    update(delta: number): void;
    updateMovementVector(): void;
    updateRotationVector(): void;
    getContainerDimensions(): { size: [number, number]; offset: [number, number] };
    dispose(): void;
}

/** three.js r165 `MapControls`: OrbitControls panning with the left button over the ground. */
export class MapControls extends OrbitControls {}

/** three.js r165 `TransformControlsGizmo`: `gizmo` / `picker` / `helper` groups per mode. */
export class TransformControlsGizmo extends Object3D {
    readonly isTransformControlsGizmo: true;
    gizmo: { translate: Object3D; rotate: Object3D; scale: Object3D };
    picker: { translate: Object3D; rotate: Object3D; scale: Object3D };
    helper: { translate: Object3D; rotate: Object3D; scale: Object3D };
}
/** three.js r165 `TransformControlsPlane`: the invisible drag plane. */
export class TransformControlsPlane extends Mesh {
    readonly isTransformControlsPlane: true;
}
/**
 * three.js r165 `TransformControls`: an Object3D to add to the scene (the
 * gizmo is its child); the gizmo and drag math run in Rust.
 */
export class TransformControls extends Object3D {
    constructor(camera: Camera, domElement?: HTMLElement);
    readonly isTransformControls: true;
    domElement: HTMLElement | null;
    camera: Camera;
    object: Object3D | undefined;
    enabled: boolean;
    axis: string | null;
    mode: 'translate' | 'rotate' | 'scale';
    translationSnap: number | null;
    rotationSnap: number | null;
    scaleSnap: number | null;
    space: 'world' | 'local';
    size: number;
    dragging: boolean;
    showX: boolean;
    showY: boolean;
    showZ: boolean;
    rotationAngle: number;
    worldPosition: Vector3;
    worldPositionStart: Vector3;
    worldQuaternion: Quaternion;
    worldQuaternionStart: Quaternion;
    cameraPosition: Vector3;
    cameraQuaternion: Quaternion;
    pointStart: Vector3;
    pointEnd: Vector3;
    rotationAxis: Vector3;
    eye: Vector3;
    _gizmo: TransformControlsGizmo;
    _plane: TransformControlsPlane;
    attach(object: Object3D): this;
    detach(): this;
    reset(): void;
    getRaycaster(): Raycaster;
    /** r169's spelling; in r165 the control itself is the scene object. */
    getHelper(): this;
    getMode(): 'translate' | 'rotate' | 'scale';
    setMode(mode: 'translate' | 'rotate' | 'scale'): void;
    setTranslationSnap(snap: number | null): void;
    setRotationSnap(snap: number | null): void;
    setScaleSnap(snap: number | null): void;
    setSize(size: number): void;
    setSpace(space: 'world' | 'local'): void;
    pointerHover(pointer: { x: number; y: number; button: number } | null): void;
    pointerDown(pointer: { x: number; y: number; button: number } | null): void;
    pointerMove(pointer: { x: number; y: number; button: number } | null): void;
    pointerUp(pointer: { x: number; y: number; button: number } | null): void;
    dispose(): void;
}

/** Speed remapping: `'linear' | 'smooth' | 'smoother' | 'inOut' | easing name`. */
export function speedRamp(
    kind: string | ((t: number) => number) | null | undefined,
    t: number,
    opts?: { easeIn?: number; easeOut?: number },
): number;

export class CameraPath {
    points: Vector3[];
    kind: string;
    interest: Vector3[];
    lookAhead: number;
    fixedTarget: Vector3 | null;
    ramp: string;
    fov: number | null;
    totalLength: number;
    constructor(opts?: {
        points?: Array<Vector3 | number[] | { x: number; y: number; z: number }>;
        kind?: string;
        interest?: Array<Vector3 | number[] | { x: number; y: number; z: number }>;
        interestKind?: string;
        lookAhead?: number;
        fixedTarget?: Vector3 | number[] | { x: number; y: number; z: number } | null;
        ramp?: string;
        rampOpts?: { easeIn?: number; easeOut?: number };
        fov?: number | null;
    });
    static catmullRom(points: any[], opts?: object): CameraPath;
    static bezier(points: any[], opts?: object): CameraPath;
    static linear(points: any[], opts?: object): CameraPath;
    withInterest(points: any[], kind?: string): this;
    withRamp(ramp: string, rampOpts?: object): this;
    withFixedTarget(target: any): this;
    rebuildArcLength(): this;
    sampleEye(t: number): Vector3;
    sampleTarget(t: number): Vector3;
}

/** Additive cinematic helper — does not replace OrbitControls / AnimationMixer. */
export class CameraAnimator {
    camera: PerspectiveCamera;
    readonly isActive: boolean;
    constructor(camera: PerspectiveCamera);
    stop(): this;
    flyTo(opts?: {
        position?: any; target?: any; fov?: number; duration?: number;
        easing?: string; ramp?: string; easeIn?: number; easeOut?: number;
    }): this;
    orbitBy(opts?: {
        azimuth?: number; elevation?: number; radiusDelta?: number;
        duration?: number; easing?: string; ramp?: string; easeIn?: number; easeOut?: number; fov?: number;
    }): this;
    lookAt(opts?: {
        target?: any; duration?: number; holdEye?: boolean;
        easing?: string; ramp?: string; easeIn?: number; easeOut?: number;
    }): this;
    setFov(opts?: {
        fov?: number; duration?: number;
        easing?: string; ramp?: string; easeIn?: number; easeOut?: number;
    }): this;
    vertigo(opts?: {
        targetFov?: number; duration?: number;
        easing?: string; ramp?: string; easeIn?: number; easeOut?: number;
    }): this;
    followPath(opts?: {
        path?: CameraPath | object; duration?: number;
        ramp?: string; easeIn?: number; easeOut?: number;
    }): this;
    update(dt: number): boolean;
}

export class ShotTimeline {
    shots: any[];
    time: number;
    looping: boolean;
    constructor();
    push(shot: object): number;
    hold(name: string, opts?: object): number;
    fly(name: string, opts?: object): number;
    path(name: string, opts?: object): number;
    duration(): number;
    seek(time: number): this;
    update(dt: number): this;
    sample(): { position: Vector3; target: Vector3; fov: number; shotIndex: number; shotName: string };
    apply(camera: PerspectiveCamera): { position: Vector3; target: Vector3; fov: number; shotIndex: number; shotName: string };
}

export class TrackModifier {
    static noise(opts?: { amplitude?: number; frequency?: number; seed?: number }): object;
    static cycles(opts?: { before?: number; after?: number }): object;
    static stepped(opts?: { stepSize?: number }): object;
    static limit(opts?: { min?: number; max?: number }): object;
    static remapTime(modifiers: any[] | undefined, t: number, track: any): number;
    static applyValue(modifiers: any[] | undefined, values: Float32Array, t: number): Float32Array;
}

export class Tween {
    constructor(from: any, to: any, duration?: number);
    setEasing(e: string | ((t: number) => number)): this;
    setDelay(d: number): this;
    setRepeat(n: number, yoyo?: boolean): this;
    value(): any;
    isFinished(): boolean;
    update(dt: number): any;
    onUpdate: ((v: any, e: number) => void) | null;
    onComplete: ((v: any) => void) | null;
}

export class Spring {
    value: any;
    velocity: any;
    target: any;
    angularFrequency: number;
    dampingRatio: number;
    restThreshold: number;
    constructor(value: any, angularFrequency?: number, dampingRatio?: number);
    static criticallyDamped(value: any, frequency?: number): Spring;
    setTarget(t: any): this;
    isSettled(): boolean;
    update(dt: number): any;
}

export class Timeline {
    tracks: any[];
    markers: Array<{ time: number; name: string; data?: any }>;
    time: number;
    duration: number;
    speed: number;
    playing: boolean;
    repeat: number;
    constructor();
    add(start: number, duration: number, easing?: string): number;
    then(duration: number, easing?: string): number;
    addMarker(time: number, name: string, data?: any): this;
    setTimeRemap(fnOrSamples: ((t: number) => number) | Array<{ t: number; v: number }> | null): this;
    update(dt: number): this;
    seek(time: number): this;
    progressOf(id: number): number;
    valueOf(id: number, from: any, to: any): any;
    markerAt(time?: number): { time: number; name: string; data?: any } | null;
}

export class ObjectSpring {
    object: any;
    spring: Spring;
    constructor(object: any, opts?: { frequency?: number; damping?: number; property?: string });
    setTarget(target: any): this;
    update(dt: number): any;
}

export class PoseBlend {
    target: any;
    duration: number;
    state: string;
    constructor(target: any, duration?: number);
    goLimp(): this;
    getUp(): this;
    update(dt: number, animated: any, simulated: any): string;
}

export class PropertyBinding {
    path: string;
    rootNode: any;
    node: any;
    constructor(rootNode: any, path: string, parsedPath?: object);
    static parseTrackName(trackName: string): object;
    static findNode(root: any, nodeName: string): any;
    bind(): void;
    unbind(): void;
    getValue(buffer: Float32Array | number[], offset?: number): void;
    setValue(buffer: Float32Array | number[], offset?: number): void;
}

export class PropertyMixer {
    binding: PropertyBinding;
    typeName: string;
    valueSize: number;
    constructor(binding: PropertyBinding, typeName: string, valueSize: number);
    accumulate(offset: number, weight: number): void;
    accumulateAdditive(offset: number, weight: number): void;
    apply(accuIndex?: number): void;
    saveOriginalState(): void;
    restoreOriginalState(): void;
}

export class TrackballControls {
    domElement: HTMLElement | null;
    enabled: boolean;
    constructor(camera: PerspectiveCamera, domElement?: HTMLElement | null);
    update(
        dx?: number,
        dy?: number,
        wheel?: number,
        rotating?: boolean,
        panning?: boolean,
    ): void;
    dispose(): void;
}

export class FirstPersonControls {
    domElement: HTMLElement | null;
    enabled: boolean;
    constructor(camera: PerspectiveCamera, domElement?: HTMLElement | null);
    update(dx?: number, dy?: number, dt?: number, rotating?: boolean): void;
}

export class DragControls implements ThreersHandle {
    _w?: unknown;
    objects: unknown[];
    camera: PerspectiveCamera;
    domElement: HTMLElement | null;
    enabled: boolean;
    constructor(objects: unknown[], camera: PerspectiveCamera, domElement?: HTMLElement | null);
    addEventListener(type: string, listener: (event: { type: string; object?: unknown }) => void): void;
    removeEventListener(type: string, listener: (event: { type: string; object?: unknown }) => void): void;
    dispose(): void;
    update(): void;
}

// ---- Post-processing ----

export class EffectComposer {
    renderer: WebGLRenderer;
    passes: Pass[];
    renderToScreen: boolean;
    renderTarget1: WebGLRenderTarget;
    renderTarget2: WebGLRenderTarget;
    writeBuffer: WebGLRenderTarget;
    readBuffer: WebGLRenderTarget;
    constructor(renderer: WebGLRenderer, renderTarget?: WebGLRenderTarget);
    addPass(pass: Pass): void;
    insertPass(pass: Pass, index: number): void;
    removePass(pass: Pass): void;
    setSize(width: number, height: number): void;
    render(deltaTime?: number): Promise<void>;
    dispose(): void;
}

export interface Pass {
    enabled: boolean;
    needsSwap: boolean;
    renderToScreen: boolean;
    render?(
        renderer: WebGLRenderer,
        writeBuffer: WebGLRenderTarget,
        readBuffer: WebGLRenderTarget,
        deltaTime?: number,
    ): void | Promise<void>;
    setSize?(width: number, height: number): void;
}

export class RenderPass implements Pass {
    scene: Scene;
    camera: PerspectiveCamera | OrthographicCamera;
    enabled: boolean;
    needsSwap: boolean;
    renderToScreen: boolean;
    clear: boolean;
    constructor(scene: Scene, camera: PerspectiveCamera | OrthographicCamera);
    render(
        renderer: WebGLRenderer,
        writeBuffer: WebGLRenderTarget,
        readBuffer: WebGLRenderTarget,
    ): void;
}

export class ShaderPass implements Pass {
    enabled: boolean;
    needsSwap: boolean;
    renderToScreen: boolean;
    uniforms: Record<string, { value: unknown }>;
    constructor(shader: { uniforms?: Record<string, { value: unknown }> }, textureID?: string);
    render(
        renderer: WebGLRenderer,
        writeBuffer: WebGLRenderTarget,
        readBuffer: WebGLRenderTarget,
    ): void;
}

/** three.js `FXAAPass()` (r172): `ShaderPass(FXAAShader)` whose `resolution` follows `setSize`. */
export class FXAAPass extends ShaderPass {
    constructor();
    setSize(width: number, height: number): void;
}

export class GlitchPass implements Pass {
    enabled: boolean;
    needsSwap: boolean;
    renderToScreen: boolean;
    goWild: boolean;
    constructor(dtSize?: number);
    render(
        renderer: WebGLRenderer,
        writeBuffer: WebGLRenderTarget,
        readBuffer: WebGLRenderTarget,
    ): void | Promise<void>;
}

export function seedRandom(seed: number): void;

// ---- Loaders ----

/** What GLTFLoader gives: three.js r165's `GLTF`. */
export interface GLTF {
    scene: Group;
    scenes: Group[];
    animations: AnimationClip[];
    cameras: (PerspectiveCamera | OrthographicCamera)[];
    asset: { version: string; generator?: string; copyright?: string; [key: string]: unknown };
    parser: {
        json: any;
        associations: Map<object, { nodes?: number; meshes?: number; primitives?: number; materials?: number; textures?: number } | undefined>;
        getDependency(type: string, index: number): Promise<any>;
        getDependencies(type: string): Promise<any[]>;
    };
    userData: Record<string, unknown>;
}

/**
 * three.js r165 `GLTFLoader`. The parser is Rust (`src/loaders/gltf`), which
 * also decodes Draco, meshopt, KTX2 and quantized data; the decoder setters
 * are accepted for compatibility.
 */
export class GLTFLoader {
    constructor(manager?: LoadingManager);
    path: string;
    resourcePath: string;
    crossOrigin: string;
    withCredentials: boolean;
    requestHeader: Record<string, string>;
    load(
        url: string,
        onLoad: (gltf: GLTF) => void,
        onProgress?: (event: ProgressEvent) => void,
        onError?: (err: unknown) => void,
    ): void;
    loadAsync(url: string, onProgress?: (event: ProgressEvent) => void): Promise<GLTF>;
    parse(
        data: ArrayBuffer | string | object,
        path: string,
        onLoad: (gltf: GLTF) => void,
        onError?: (err: unknown) => void,
    ): void;
    parseAsync(data: ArrayBuffer | string | object, path: string): Promise<GLTF>;
    setPath(path: string): this;
    setResourcePath(path: string): this;
    setCrossOrigin(crossOrigin: string): this;
    setWithCredentials(value: boolean): this;
    setRequestHeader(header: Record<string, string>): this;
    setDRACOLoader(loader: unknown): this;
    setKTX2Loader(loader: unknown): this;
    setMeshoptDecoder(decoder: unknown): this;
    register(callback: (parser: GLTF['parser']) => { name: string; [hook: string]: unknown }): this;
    unregister(callback: (parser: GLTF['parser']) => unknown): this;
}

export class LoadingManager {
    onStart?: (url: string, loaded: number, total: number) => void;
    onLoad?: () => void;
    onProgress?: (url: string, loaded: number, total: number) => void;
    onError?: (url: string) => void;
}

/**
 * three.js r165 `Raycaster`, run in JS over the shim's objects: meshes (material
 * side, geometry groups + material arrays, morph targets), skinned and instanced
 * meshes, lines and points (`params.Line` / `params.Points` thresholds) and
 * sprites (needs `camera`, which `setFromCamera` sets).
 */
export class Raycaster {
    ray: Ray;
    near: number;
    far: number;
    camera: PerspectiveCamera | OrthographicCamera | null;
    layers: Layers;
    params: {
        Mesh: Record<string, unknown>;
        Line: { threshold: number };
        LOD: Record<string, unknown>;
        Points: { threshold: number };
        Sprite: Record<string, unknown>;
    };
    /**
     * three-mesh-bvh: a mesh with a `geometry.boundsTree` reports only its nearest
     * hit. Takes effect once `acceleratedRaycast` is installed (`installMeshBvh`).
     */
    firstHitOnly: boolean;
    constructor(origin?: Vector3, direction?: Vector3, near?: number, far?: number);
    set(origin: Vector3, direction: Vector3): this;
    setFromCamera(coords: Vector2, camera: PerspectiveCamera | OrthographicCamera): this;
    setFromXRController(controller: unknown): this;
    /** Hits on `object` and, when `recursive` (default true), its descendants, nearest first. */
    intersectObject(object: unknown, recursive?: boolean, intersects?: Intersection[]): Intersection[];
    intersectObjects(objects: unknown[], recursive?: boolean, intersects?: Intersection[]): Intersection[];
}

/** three.js `intersection.face`: the triangle a mesh hit landed on. */
export interface Face {
    a: number;
    b: number;
    c: number;
    /** Geometric normal, in the object's local space. */
    normal: Vector3;
    materialIndex: number;
}

/**
 * A raycast hit, as three.js reports it. Which fields are present depends on what
 * was hit: meshes give `face`, `faceIndex` and (with those attributes) `uv`,
 * `uv1`, `normal`; instanced meshes add `instanceId`; lines give `index` with
 * `face` / `faceIndex` null; points give `index` and `distanceToRay`; sprites
 * give `uv`.
 */
export interface Intersection {
    distance: number;
    point: Vector3;
    object: unknown;
    face?: Face | null;
    faceIndex?: number | null;
    uv?: Vector2 | null;
    uv1?: Vector2 | null;
    /** Interpolated `normal` attribute, local space, facing the ray. */
    normal?: Vector3 | null;
    instanceId?: number;
    index?: number;
    distanceToRay?: number;
    /**
     * threers extension: the polygon (`BufferGeometry.polygons` entry) the hit
     * triangle belongs to — the quad, not half of it — or null without a grouping.
     */
    polygonIndex?: number | null;
    /** threers extension (three.js r166+): the hit's weights on `face.a`, `.b`, `.c`. */
    barycoord?: Vector3;
}

export class Clock {
    autoStart: boolean;
    startTime: number;
    oldTime: number;
    elapsedTime: number;
    running: boolean;
    constructor(autoStart?: boolean);
    start(): void;
    getElapsedTime(): number;
    getDelta(): number;
}

export class Fog {
    color: Color;
    near: number;
    far: number;
    constructor(color: ThreersColorInput, near: number, far: number);
}

export class FogExp2 {
    isFogExp2: true;
    color: Color;
    density: number;
    constructor(color: ThreersColorInput, density: number);
}

export interface Material extends ThreersHandle {
    transparent?: boolean;
    opacity?: number;
    side?: number;
    depthWrite?: boolean;
    depthTest?: boolean;
}

export interface BufferGeometry extends ThreersHandle, ThreersEventTarget {
    attributes: Record<string, BufferAttribute>;
    /** Free the GPU buffers now, on every renderer (into its buffer pool), and dispatch `dispose`. Drawn again, it is re-uploaded. */
    dispose(): this;
    /** threers: upload at 36 bytes a vertex instead of 64 (normals 16-bit, colours and tangents 8-bit). Default false. */
    compactVertices: boolean;
    index: BufferAttribute | null;
    morphAttributes: { position?: BufferAttribute[] };
    setAttribute(name: string, attr: BufferAttribute): this;
    setIndex(index: BufferAttribute | Uint32Array | null): this;
    /**
     * threers extension: triangles per source polygon, in index order (`2` for a
     * quad). Wireframes then outline polygons instead of fan diagonals. Call after
     * `setIndex` / the last `position` change, which drop it. Throws unless every
     * count is ≥ 1 and they sum to the triangle count.
     */
    setPolygons(counts: Uint32Array | ArrayLike<number> | null): this;
    /** The polygon grouping, or null. */
    readonly polygons: Uint32Array | null;
    /**
     * threers extension: pair adjacent triangles back into quads (Blender's "Tris to
     * Quads"). Reorders the index and sets `polygons`; vertices are untouched.
     * Angles in radians, 40° each by default. Returns how many quads were formed.
     */
    inferQuads(maxFaceAngle?: number, maxShapeAngle?: number): number;
    /**
     * threers extension: Catmull–Clark subdivision, `levels` rounds (default 1,
     * at most 6). Returns a new indexed geometry whose faces are all quads, carried
     * as `polygons`, with `position` and smooth `normal` only (UVs and other
     * attributes are dropped). The cage is this geometry's polygons (its triangles
     * where it has none), welded by position; `sharpBoundary` (default true)
     * holds open borders in place. This geometry is untouched.
     */
    subdivide(levels?: number, options?: { sharpBoundary?: boolean }): BufferGeometry;
}

/** threers extension: a quad from four corners in winding order, meshed as a bilinear patch. */
// Merged into the class below: it has every BufferGeometry member, at run
// time from the shim, so declare them rather than list them twice.
export interface QuadGeometry extends BufferGeometry {}
export class QuadGeometry implements BufferGeometry {
    _w?: unknown;
    attributes: Record<string, BufferAttribute>;
    index: BufferAttribute | null;
    morphAttributes: { position?: BufferAttribute[] };
    type: 'QuadGeometry';
    parameters: { corners: number[]; widthSegments: number; heightSegments: number };
    constructor(
        corners?: Array<Vector3 | [number, number, number]> | ArrayLike<number>,
        widthSegments?: number,
        heightSegments?: number,
    );
    setAttribute(name: string, attr: BufferAttribute): this;
    setIndex(index: BufferAttribute | Uint32Array | null): this;
    setPolygons(counts: Uint32Array | ArrayLike<number> | null): this;
    readonly polygons: Uint32Array | null;
    inferQuads(maxFaceAngle?: number, maxShapeAngle?: number): number;
    subdivide(levels?: number, options?: { sharpBoundary?: boolean }): BufferGeometry;
    [key: string]: any;
}

/**
 * threers extension to the exporters: `polygons: true` writes each geometry's
 * `polygons` (from `inferQuads`, `subdivide`, `setPolygons`) as n-gon faces.
 * Default output is triangles.
 */
export interface ThreersPolygonExportOptions {
    polygons?: boolean;
}

/** @see three.js `OBJExporter` — threers shim implementation */
export class OBJExporter implements ThreersHandle {
    _w?: unknown;
    constructor();
    parse(object: Object3D, options?: ThreersPolygonExportOptions): string;
    [key: string]: any;
}

/** @see three.js `PLYExporter` — threers shim implementation (ASCII) */
export class PLYExporter implements ThreersHandle {
    _w?: unknown;
    constructor();
    parse(object: Object3D, onDone?: unknown, options?: ThreersPolygonExportOptions): string;
    [key: string]: any;
}

export type QuadViewPane = 'top' | 'front' | 'side' | 'perspective';

/**
 * threers extension: CAD quad viewport — top/front/side orthographic panes
 * (Y-up, third-angle) plus a perspective camera on one canvas. Rectangles are
 * bottom-left origin, CSS pixels.
 */
export class QuadView implements ThreersHandle {
    _w?: unknown;
    constructor();
    /** Grid order: top-left, top-right, bottom-left, bottom-right. */
    layout: [QuadViewPane, QuadViewPane, QuadViewPane, QuadViewPane];
    gap: number;
    border: number;
    margin: number;
    /** Gap/border colour; null leaves them untouched. */
    set gapColor(color: ThreersColorInput | null);
    setPaneBackground(pane: QuadViewPane, color: ThreersColorInput | null): this;
    maximized: QuadViewPane | null;
    toggleMaximize(pane: QuadViewPane): this;
    frameBox(box: Box3 | { min: Vector3; max: Vector3 }): this;
    frameScene(scene: Scene): boolean;
    readonly target: Vector3;
    paneRect(pane: QuadViewPane, width: number, height: number): Vector4 | null;
    paneRect(pane: QuadViewPane, renderer: WebGLRenderer): Vector4 | null;
    paneAt(x: number, y: number, width: number, height: number): QuadViewPane | null;
    paneAt(x: number, y: number, renderer: WebGLRenderer): QuadViewPane | null;
    fit(width: number, height: number): this;
    getOrthoCamera(pane: Exclude<QuadViewPane, 'perspective'>): unknown;
    render(renderer: WebGLRenderer, scene: Scene, camera: PerspectiveCamera): void;
}

export class BufferAttribute {
    /** Kept as given (a typed array keeps its type); null once an `onUpload` callback let it go. */
    array: ArrayLike<number> | null;
    itemSize: number;
    count: number;
    normalized: boolean;
    version: number;
    needsUpdate: boolean;
    constructor(array: ArrayLike<number>, itemSize: number);
    /** Runs (with `this` the attribute) once the array has gone to wasm; `function () { this.array = null; }` drops the page's copy. */
    onUpload(callback: (this: BufferAttribute) => void): this;
    onUploadCallback(this: BufferAttribute): void;
}

export class AnimationClip {
    name: string;
    duration: number;
    tracks: KeyframeTrack[];
    blendMode: number;
    constructor(name: string, duration: number, tracks: KeyframeTrack[]);
    static parse(json: unknown): AnimationClip;
    clone(): AnimationClip;
}

export class AnimationMixer {
    root: unknown;
    time: number;
    timeScale: number;
    constructor(root: unknown);
    clipAction(clip: AnimationClip, root?: unknown): AnimationAction;
    existingAction(clip: AnimationClip, root?: unknown): AnimationAction | null;
    stopAllAction(): this;
    update(delta: number): this;
}

export interface AnimationAction {
    clip: AnimationClip;
    enabled: boolean;
    paused: boolean;
    weight: number;
    timeScale: number;
    time: number;
    loop: number;
    blendMode: number;
    isRunning: boolean;
    play(): this;
    stop(): this;
    reset(): this;
    setLoop(mode: number, repetitions?: number): this;
    setEffectiveTimeScale(value: number): this;
    setEffectiveWeight(value: number): this;
    getEffectiveWeight(): number;
    getEffectiveTimeScale(): number;
    fadeIn(duration?: number): this;
    fadeOut(duration?: number): this;
    crossFadeFrom(fadeOutAction: AnimationAction, duration?: number, warp?: boolean): this;
    crossFadeTo(fadeInAction: AnimationAction, duration?: number, warp?: boolean): this;
}

export interface KeyframeTrack {
    name: string;
    times: Float32Array | number[];
    values: Float32Array | number[];
    modifiers?: object[];
    getValueSize?(): number;
}

export class Texture implements ThreersHandle, ThreersEventTarget {
    _w?: unknown;
    addEventListener(type: string, listener: (event: { type: string; target: unknown }) => void): void;
    removeEventListener(type: string, listener: (event: { type: string; target: unknown }) => void): void;
    hasEventListener(type: string, listener: (event: { type: string; target: unknown }) => void): boolean;
    dispatchEvent(event: { type: string; [key: string]: unknown }): void;
    /** Free the GPU copy now, on every renderer, and dispatch `dispose`. Drawn again, it is re-uploaded. */
    dispose(): void;
    image?: unknown;
    wrapS: number;
    wrapT: number;
    magFilter: number;
    minFilter: number;
    flipY: boolean;
    needsUpdate: boolean;
}

export class CubeTexture extends Texture {}

export class DataTexture extends Texture {}

export class CanvasTexture extends Texture {}

export interface MeshStandardMaterialParameters {
    color?: ThreersColorInput;
    roughness?: number;
    metalness?: number;
    map?: Texture | null;
    normalMap?: Texture | null;
    emissive?: ThreersColorInput;
    emissiveIntensity?: number;
    transparent?: boolean;
    opacity?: number;
    side?: number;
}

export class MeshStandardMaterial implements Material {
    _w?: unknown;
    constructor(parameters?: MeshStandardMaterialParameters);
}

export class MeshBasicMaterial implements Material {
    _w?: unknown;
    constructor(parameters?: { color?: ThreersColorInput; map?: Texture | null; transparent?: boolean; opacity?: number; side?: number });
}

export class BoxGeometry {
    _w?: unknown;
    parameters: { width: number; height: number; depth: number };
    constructor(width?: number, height?: number, depth?: number);
}

export class SphereGeometry {
    _w?: unknown;
    constructor(radius?: number, widthSegments?: number, heightSegments?: number);
}

export class PlaneGeometry {
    _w?: unknown;
    constructor(width?: number, height?: number);
}

export class AmbientLight {
    _w?: unknown;
    constructor(color?: ThreersColorInput, intensity?: number);
}

export class DirectionalLight {
    _w?: unknown;
    position: Vector3;
    castShadow: boolean;
    shadow: unknown;
    constructor(color?: ThreersColorInput, intensity?: number);
}

export class PointLight {
    _w?: unknown;
    position: Vector3;
    constructor(color?: ThreersColorInput, intensity?: number, distance?: number, decay?: number);
}

export class SpotLight {
    _w?: unknown;
    position: Vector3;
    constructor(color?: ThreersColorInput, intensity?: number, distance?: number, angle?: number, penumbra?: number, decay?: number);
}

export class HemisphereLight {
    _w?: unknown;
    constructor(skyColor?: ThreersColorInput, groundColor?: ThreersColorInput, intensity?: number);
}

// ---- Video export (native-codec) ----
// Re-exporting does not bring a name into scope; these do, for the
// signatures below that use them.
import {
    VideoFormat,
    BrowserVideoFormat,
    VideoExporter,
    VideoExportResult,
    VideoExportError,
    VideoExportErrorCode,
    VideoExportEvent,
    VideoExportProgressEvent,
    VideoEncodeWorker,
    isVideoExportAvailable,
    assertVideoExportAvailable,
    parseVideoFormat,
    formatVideoProgress,
    emitProgress,
    formatBytes,
    alignVideoSize,
    alignVideoSizeForMp4,
    videoMimeType,
    videoFilename,
    encodeVideoFrames,
    encodeVideoFramesInWorker,
    downloadVideoBytes,
    encodeAndDownloadVideoFrames,
    encodeGifRgba,
    encodeApngRgba,
    encodeWebmRgba,
    encodeMp4Rgba,
    getSharedEncodeWorker,
    transferFrameBuffer,
} from './video-export.js';
import type {
    VideoFormatName,
    BrowserVideoFormatName,
    VideoEncodeOptions,
    VideoExportOptions,
    VideoDownloadOptions,
    VideoExportProgress,
    VideoExportPhase,
    VideoFormatPresetOptions,
    VideoEncodeWorkerOptions,
    VideoEncodeStreamOptions,
    VideoExportStartDetail,
    VideoExportCompleteDetail,
    VideoExportErrorDetail,
} from './video-export.js';

export {
    VideoFormat,
    BrowserVideoFormat,
    VideoExporter,
    VideoExportResult,
    VideoExportError,
    VideoExportErrorCode,
    VideoExportEvent,
    VideoExportProgressEvent,
    VideoEncodeWorker,
    isVideoExportAvailable,
    assertVideoExportAvailable,
    parseVideoFormat,
    formatVideoProgress,
    emitProgress,
    formatBytes,
    alignVideoSize,
    alignVideoSizeForMp4,
    videoMimeType,
    videoFilename,
    encodeVideoFrames,
    encodeVideoFramesInWorker,
    downloadVideoBytes,
    encodeAndDownloadVideoFrames,
    encodeGifRgba,
    encodeApngRgba,
    encodeWebmRgba,
    encodeMp4Rgba,
    getSharedEncodeWorker,
    transferFrameBuffer,
} from './video-export.js';

export type {
    VideoFormatName,
    BrowserVideoFormatName,
    VideoEncodeOptions,
    VideoExportOptions,
    VideoDownloadOptions,
    VideoExportProgress,
    VideoExportPhase,
    VideoFormatPresetOptions,
    VideoEncodeWorkerOptions,
    VideoEncodeStreamOptions,
    VideoExportStartDetail,
    VideoExportCompleteDetail,
    VideoExportErrorDetail,
} from './video-export.js';

export type SceneVideoExportOptions = Omit<VideoEncodeOptions, 'width' | 'height'> & {
    /** Defaults to canvas drawing-buffer width when omitted. */
    width?: number;
    /** Defaults to canvas drawing-buffer height when omitted. */
    height?: number;
    /** Frame count (alias: `frames`). Defaults to 30 for `VideoExporter.from()`. */
    frameCount?: number;
    frames?: number;
    /** Alternative to frameCount: `round(duration * fps)` seconds. */
    duration?: number;
    update?: (frameIndex: number, frameCount: number) => void;
    onFrame?: (frameIndex: number, frameCount: number) => void;
    renderTarget?: WebGLRenderTarget;
    /** Ring of targets for pipelined capture (length ≥ concurrency). */
    renderTargets?: WebGLRenderTarget[];
    /** Yield to the event loop between frames (default: true when sequential, false when pipelined). */
    yield?: boolean;
    /**
     * Pipeline GPU readbacks across multiple render targets.
     * `true` → 2 in flight; a number sets concurrency (1–8).
     * Worker encode defaults to 3 when neither `parallel` nor `concurrency` is set.
     */
    parallel?: boolean | number;
    /** Explicit in-flight readback count (1–8). Overrides `parallel`. */
    concurrency?: number;
    /** Encode captured frames in a Web Worker (wasm off main thread; streams frames as they land). */
    encodeInWorker?: boolean;
    worker?: boolean | VideoEncodeWorker;
    wasmUrl?: string;
    workerUrl?: string;
    /** Frames per worker postMessage while streaming (default 4). */
    streamBatchSize?: number;
    /**
     * Clear a top-left corner to alpha=0 each frame (boolean or pixel size).
     * Prefer `mapFrame` for custom transforms.
     */
    transparentCornerPunch?: boolean | number;
};

export type SceneVideoExporter = VideoExporter & {
    frames(n: number): SceneVideoExporter;
    duration(seconds: number): SceneVideoExporter;
    update(fn: (frameIndex: number, frameCount: number) => void): SceneVideoExporter;
    yieldBetweenFrames(on?: boolean): SceneVideoExporter;
    transparentCornerPunch(on?: boolean | number): SceneVideoExporter;
    /** Pipeline readbacks: `true` → 2, or pass 1–8. */
    parallel(n?: boolean | number): SceneVideoExporter;
    concurrency(n: number): SceneVideoExporter;
    /** Encode on a Web Worker; frames stream during capture. */
    worker(on?: boolean): SceneVideoExporter;
    on(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): SceneVideoExporter;
    off(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions): SceneVideoExporter;
    once(type: string, listener: EventListenerOrEventListenerObject): SceneVideoExporter;
    export(overrides?: Partial<SceneVideoExportOptions>): Promise<VideoExportResult>;
    download(
        filenameOrOverrides?: string | Partial<SceneVideoExportOptions>,
    ): Promise<VideoExportResult>;
};

declare module './video-export.js' {
    namespace VideoExporter {
        function from(
            renderer: WebGLRenderer,
            scene: Scene,
            camera: PerspectiveCamera | OrthographicCamera | Camera,
            options?: Partial<SceneVideoExportOptions>,
        ): SceneVideoExporter;
    }
}

export function captureSceneFrames(
    renderer: WebGLRenderer,
    scene: Scene,
    camera: PerspectiveCamera | OrthographicCamera | Camera,
    options?: Partial<SceneVideoExportOptions>,
): Promise<Uint8Array[]>;
export function exportSceneVideo(
    renderer: WebGLRenderer,
    scene: Scene,
    camera: PerspectiveCamera | OrthographicCamera | Camera,
    options?: Partial<SceneVideoExportOptions>,
): Promise<VideoExportResult>;
export function exportAndDownloadSceneVideo(
    renderer: WebGLRenderer,
    scene: Scene,
    camera: PerspectiveCamera | OrthographicCamera | Camera,
    options?: Partial<SceneVideoExportOptions>,
): Promise<VideoExportResult>;

export declare const Material: { new (...args: any[]): Material; prototype: Material; [key: string]: any };
export declare const BufferGeometry: { new (...args: any[]): BufferGeometry; prototype: BufferGeometry; [key: string]: any };
export declare const AnimationAction: { new (...args: any[]): AnimationAction; prototype: AnimationAction; [key: string]: any };
export declare const KeyframeTrack: { new (...args: any[]): KeyframeTrack; prototype: KeyframeTrack; [key: string]: any };
export declare const WebGPURenderer: typeof WebGLRenderer;

/** @see three.js `Vector4` — threers shim implementation */
export class Vector4 implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Matrix3` — threers shim implementation */
export class Matrix3 implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Matrix4` — threers shim implementation */
export class Matrix4 implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Box2` — threers shim implementation */
export class Box2 implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Box3` — threers shim implementation */
export class Box3 implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Sphere` — threers shim implementation */
export class Sphere implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Ray` — threers shim implementation */
export class Ray implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Plane` — threers shim implementation */
export class Plane implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Triangle` — threers shim implementation */
export class Triangle implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Frustum` — threers shim implementation */
export class Frustum implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Spherical` — threers shim implementation */
export class Spherical implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Cylindrical` — threers shim implementation */
export class Cylindrical implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Line3` — threers shim implementation */
export class Line3 implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `BoxLineGeometry` — threers shim implementation */
export class BoxLineGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ShaderMaterial` — threers shim implementation */
export class ShaderMaterial implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `RawShaderMaterial` — threers shim implementation */
export class RawShaderMaterial implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `MeshLambertMaterial` — threers shim implementation */
export class MeshLambertMaterial implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `MeshPhongMaterial` — threers shim implementation */
export class MeshPhongMaterial implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `MeshPhysicalMaterial` — threers shim implementation */
export class MeshPhysicalMaterial implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `MeshNormalMaterial` — threers shim implementation */
export class MeshNormalMaterial implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `MeshDepthMaterial` — threers shim implementation */
export class MeshDepthMaterial implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `MeshToonMaterial` — threers shim implementation */
export class MeshToonMaterial implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `LineBasicMaterial` — threers shim implementation */
export class LineBasicMaterial implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `PointsMaterial` — threers shim implementation */
export class PointsMaterial implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SpriteMaterial` — threers shim implementation */
export class SpriteMaterial implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `AtmosphereMaterial` — threers shim implementation */
export class AtmosphereMaterial implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Layers` — threers shim implementation */
export class Layers implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Object3D` — threers shim implementation */
export class Object3D implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Bone` — threers shim implementation */
export class Bone implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Sprite` — threers shim implementation */
export class Sprite implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Skeleton` — threers shim implementation */
export class Skeleton implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SkinnedMesh` — threers shim implementation */
export class SkinnedMesh implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SDF` — threers shim implementation */
export class SDF implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SoftBody` — threers shim implementation */
export class SoftBody implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Fur` — threers shim implementation */
export class Fur implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Hair` — threers shim implementation */
export class Hair implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Particles` — threers shim implementation */
export class Particles implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SnowCover` — threers shim implementation */
export class SnowCover implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SandBed` — threers shim implementation */
export class SandBed implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `DesertSky` — threers shim implementation */
export class DesertSky implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Spindrift` — threers shim implementation */
export class Spindrift implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Weather` — threers shim implementation */
export class Weather implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `InstancedMesh` — threers shim implementation */
export class InstancedMesh implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `BatchedMesh` — threers shim implementation */
export class BatchedMesh implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `MeshBuilder` — threers shim implementation */
export class MeshBuilder implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Line` — threers shim implementation */
export class Line implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `LineSegments` — threers shim implementation */
export class LineSegments implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `LineLoop` — threers shim implementation */
export class LineLoop implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Points` — threers shim implementation */
export class Points implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Light` — threers shim implementation */
export class Light implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `RectAreaLight` — threers shim implementation */
export class RectAreaLight implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Curve` — threers shim implementation */
export class Curve implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `LineCurve` — threers shim implementation */
export class LineCurve implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `LineCurve3` — threers shim implementation */
export class LineCurve3 implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `QuadraticBezierCurve` — threers shim implementation */
export class QuadraticBezierCurve implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `QuadraticBezierCurve3` — threers shim implementation */
export class QuadraticBezierCurve3 implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CubicBezierCurve` — threers shim implementation */
export class CubicBezierCurve implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CubicBezierCurve3` — threers shim implementation */
export class CubicBezierCurve3 implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SplineCurve` — threers shim implementation */
export class SplineCurve implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CatmullRomCurve3` — threers shim implementation */
export class CatmullRomCurve3 implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `EllipseCurve` — threers shim implementation */
export class EllipseCurve implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ArcCurve` — threers shim implementation */
export class ArcCurve implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CurvePath` — threers shim implementation */
export class CurvePath implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Path` — threers shim implementation */
export class Path implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Shape` — threers shim implementation */
export class Shape implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ShapePath` — threers shim implementation */
export class ShapePath implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Interpolant` — threers shim implementation */
export class Interpolant implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `DiscreteInterpolant` — threers shim implementation */
export class DiscreteInterpolant implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `LinearInterpolant` — threers shim implementation */
export class LinearInterpolant implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CubicInterpolant` — threers shim implementation */
export class CubicInterpolant implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `QuaternionLinearInterpolant` — threers shim implementation */
export class QuaternionLinearInterpolant implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `BooleanKeyframeTrack` — threers shim implementation */
export class BooleanKeyframeTrack implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ColorKeyframeTrack` — threers shim implementation */
export class ColorKeyframeTrack implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `NumberKeyframeTrack` — threers shim implementation */
export class NumberKeyframeTrack implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `QuaternionKeyframeTrack` — threers shim implementation */
export class QuaternionKeyframeTrack implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `StringKeyframeTrack` — threers shim implementation */
export class StringKeyframeTrack implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `VectorKeyframeTrack` — threers shim implementation */
export class VectorKeyframeTrack implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `AnimationObjectGroup` — threers shim implementation */
export class AnimationObjectGroup implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `PointerLockControls` — threers shim implementation */
export class PointerLockControls implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `OBJLoader` — threers shim implementation */
export class OBJLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `STLLoader` — threers shim implementation */
export class STLLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `PLYLoader` — threers shim implementation */
export class PLYLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `RGBELoader` — threers shim implementation */
export class RGBELoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `AudioListener` — threers shim implementation */
export class AudioListener implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Audio` — threers shim implementation */
export class Audio implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `TexturePass` — threers shim implementation */
export class TexturePass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CubeTexturePass` — threers shim implementation */
export class CubeTexturePass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ClearPass` — threers shim implementation */
export class ClearPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `MaskPass` — threers shim implementation */
export class MaskPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ClearMaskPass` — threers shim implementation */
export class ClearMaskPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `OutputPass` — threers shim implementation */
export class OutputPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `UnrealBloomPass` — threers shim implementation */
export class UnrealBloomPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `BloomPass` — threers shim implementation */
export class BloomPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `FilmPass` — threers shim implementation */
export class FilmPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `DotScreenPass` — threers shim implementation */
export class DotScreenPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `HalftonePass` — threers shim implementation */
export class HalftonePass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `AfterimagePass` — threers shim implementation */
export class AfterimagePass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `InvertPass` — threers shim implementation */
export class InvertPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SharpenPass` — threers shim implementation */
export class SharpenPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `GrainPass` — threers shim implementation */
export class GrainPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `MotionBlurPass` — threers shim implementation */
export class MotionBlurPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `GodRaysPass` — threers shim implementation */
export class GodRaysPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `LensFlarePass` — threers shim implementation */
export class LensFlarePass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `DepthOfFieldPass` — threers shim implementation */
export class DepthOfFieldPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `InkEdgesPass` — threers shim implementation */
export class InkEdgesPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `HalationPass` — threers shim implementation */
export class HalationPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `HeightFogPass` — threers shim implementation */
export class HeightFogPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ContactShadowsPass` — threers shim implementation */
export class ContactShadowsPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SSGIPass` — threers shim implementation */
export class SSGIPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SubsurfacePass` — threers shim implementation */
export class SubsurfacePass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `TemporalAAPass` — threers shim implementation */
export class TemporalAAPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `OilPaintPass` — threers shim implementation */
export class OilPaintPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `PixelSortPass` — threers shim implementation */
export class PixelSortPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `AutoExposurePass` — threers shim implementation */
export class AutoExposurePass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `LocalToneMapPass` — threers shim implementation */
export class LocalToneMapPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `DatamoshPass` — threers shim implementation */
export class DatamoshPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `FrameInterpolationPass` — threers shim implementation */
export class FrameInterpolationPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `PrecipitationPass` — threers shim implementation */
export class PrecipitationPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `StereoPass` — threers shim implementation */
export class StereoPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `PencilSketchPass` — threers shim implementation */
export class PencilSketchPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `TemporalUpscalePass` — threers shim implementation */
export class TemporalUpscalePass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `StarburstPass` — threers shim implementation */
export class StarburstPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ScopesPass` — threers shim implementation */
export class ScopesPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `WatercolorPass` — threers shim implementation */
export class WatercolorPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CelShadingPass` — threers shim implementation */
export class CelShadingPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `RollingShutterPass` — threers shim implementation */
export class RollingShutterPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `UnderwaterPass` — threers shim implementation */
export class UnderwaterPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `LUTPass` — threers shim implementation */
export class LUTPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SMAAPass` — threers shim implementation */
export class SMAAPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `BokehPass` — threers shim implementation */
export class BokehPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SSAOPass` — threers shim implementation */
export class SSAOPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SAOPass` — threers shim implementation */
export class SAOPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `GTAOPass` — threers shim implementation */
export class GTAOPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SSRPass` — threers shim implementation */
export class SSRPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `OutlinePass` — threers shim implementation */
export class OutlinePass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SSAARenderPass` — threers shim implementation */
export class SSAARenderPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `TAARenderPass` — threers shim implementation */
export class TAARenderPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `RenderPixelatedPass` — threers shim implementation */
export class RenderPixelatedPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `RenderTransitionPass` — threers shim implementation */
export class RenderTransitionPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `TransitionPass` — threers shim implementation */
export class TransitionPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `AdaptiveToneMappingPass` — threers shim implementation */
export class AdaptiveToneMappingPass implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `AxesHelper` — threers shim implementation */
export class AxesHelper implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `GridHelper` — threers shim implementation */
export class GridHelper implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `PolarGridHelper` — threers shim implementation */
export class PolarGridHelper implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SimplexNoise` — threers shim implementation */
export class SimplexNoise implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Octree` — threers shim implementation */
export class Octree implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CSS2DRenderer` — threers shim implementation */
export class CSS2DRenderer implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Stats` — threers shim implementation */
export class Stats implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Camera` — threers shim implementation */
export class Camera implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `TimeSmear` — threers shim implementation */
export class TimeSmear implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CapsuleGeometry` — threers shim implementation */
export class CapsuleGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CylinderGeometry` — threers shim implementation */
export class CylinderGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ConeGeometry` — threers shim implementation */
export class ConeGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `TorusGeometry` — threers shim implementation */
export class TorusGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CircleGeometry` — threers shim implementation */
export class CircleGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `RingGeometry` — threers shim implementation */
export class RingGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `TorusKnotGeometry` — threers shim implementation */
export class TorusKnotGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `TetrahedronGeometry` — threers shim implementation */
export class TetrahedronGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `OctahedronGeometry` — threers shim implementation */
export class OctahedronGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `IcosahedronGeometry` — threers shim implementation */
export class IcosahedronGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `DodecahedronGeometry` — threers shim implementation */
export class DodecahedronGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `LatheGeometry` — threers shim implementation */
export class LatheGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `TubeGeometry` — threers shim implementation */
export class TubeGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `GeometryNodesGeometry` — threers shim implementation */
export class GeometryNodesGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `GeometryNodesSimulation` — threers shim implementation */
export class GeometryNodesSimulation implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ShapeGeometry` — threers shim implementation */
export class ShapeGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ExtrudeGeometry` — threers shim implementation */
export class ExtrudeGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ConvexHull` — threers shim implementation */
export class ConvexHull implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ConvexGeometry` — threers shim implementation */
export class ConvexGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ParametricGeometry` — threers shim implementation */
export class ParametricGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `DecalGeometry` — threers shim implementation */
export class DecalGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Font` — threers shim implementation */
export class Font implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `TextGeometry` — threers shim implementation */
export class TextGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `EdgesGeometry` — threers shim implementation */
export class EdgesGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `WireframeGeometry` — threers shim implementation */
export class WireframeGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `DirectionalLightHelper` — threers shim implementation */
export class DirectionalLightHelper implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `HemisphereLightHelper` — threers shim implementation */
export class HemisphereLightHelper implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `PointLightHelper` — threers shim implementation */
export class PointLightHelper implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SpotLightHelper` — threers shim implementation */
export class SpotLightHelper implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CameraHelper` — threers shim implementation */
export class CameraHelper implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ArrowHelper` — threers shim implementation */
export class ArrowHelper implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `PlaneHelper` — threers shim implementation */
export class PlaneHelper implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SkeletonHelper` — threers shim implementation */
export class SkeletonHelper implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `BoxHelper` — threers shim implementation */
export class BoxHelper implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Box3Helper` — threers shim implementation */
export class Box3Helper implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `VertexNormalsHelper` — threers shim implementation */
export class VertexNormalsHelper implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `RectAreaLightHelper` — threers shim implementation */
export class RectAreaLightHelper implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `EventDispatcher` — threers shim implementation */
export class EventDispatcher implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `FileLoader` — threers shim implementation */
export class FileLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ImageLoader` — threers shim implementation */
export class ImageLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `TextureLoader` — threers shim implementation */
export class TextureLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `FontLoader` — threers shim implementation */
export class FontLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `MaterialLoader` — threers shim implementation */
export class MaterialLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `BufferGeometryLoader` — threers shim implementation */
export class BufferGeometryLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ObjectLoader` — threers shim implementation */
export class ObjectLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `AnimationLoader` — threers shim implementation */
export class AnimationLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `AudioLoader` — threers shim implementation */
export class AudioLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CubeTextureLoader` — threers shim implementation */
export class CubeTextureLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `AlembicLoader` — threers shim implementation */
export class AlembicLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `USDLoader` — threers shim implementation */
export class USDLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `FBXLoader` — threers shim implementation */
export class FBXLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ColladaLoader` — threers shim implementation */
export class ColladaLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `EXRLoader` — threers shim implementation */
export class EXRLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `KTX2Loader` — threers shim implementation */
export class KTX2Loader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `DRACOLoader` — threers shim implementation */
export class DRACOLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ArcballControls` — threers shim implementation */
export class ArcballControls implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `WebGLCubeRenderTarget` — threers shim implementation */
export class WebGLCubeRenderTarget implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `WebGL3DRenderTarget` — threers shim implementation */
export class WebGL3DRenderTarget implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `LightShadow` — threers shim implementation */
export class LightShadow implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `LightProbe` — threers shim implementation */
export class LightProbe implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ArrayCamera` — threers shim implementation */
export class ArrayCamera implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `StereoCamera` — threers shim implementation */
export class StereoCamera implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CubeCamera` — threers shim implementation */
export class CubeCamera implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `LineDashedMaterial` — threers shim implementation */
export class LineDashedMaterial implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `MeshMatcapMaterial` — threers shim implementation */
export class MeshMatcapMaterial implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `MeshDistanceMaterial` — threers shim implementation */
export class MeshDistanceMaterial implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ShadowMaterial` — threers shim implementation */
export class ShadowMaterial implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `DepthTexture` — threers shim implementation */
export class DepthTexture implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `VideoTexture` — threers shim implementation */
export class VideoTexture implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CompressedTexture` — threers shim implementation */
export class CompressedTexture implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CompressedArrayTexture` — threers shim implementation */
export class CompressedArrayTexture implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CompressedCubeTexture` — threers shim implementation */
export class CompressedCubeTexture implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Data3DTexture` — threers shim implementation */
export class Data3DTexture implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `DataArrayTexture` — threers shim implementation */
export class DataArrayTexture implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `FramebufferTexture` — threers shim implementation */
export class FramebufferTexture implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Source` — threers shim implementation */
export class Source implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Int8BufferAttribute` — threers shim implementation */
export class Int8BufferAttribute implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Int16BufferAttribute` — threers shim implementation */
export class Int16BufferAttribute implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Int32BufferAttribute` — threers shim implementation */
export class Int32BufferAttribute implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Uint8BufferAttribute` — threers shim implementation */
export class Uint8BufferAttribute implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Uint8ClampedBufferAttribute` — threers shim implementation */
export class Uint8ClampedBufferAttribute implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Uint16BufferAttribute` — threers shim implementation */
export class Uint16BufferAttribute implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Uint32BufferAttribute` — threers shim implementation */
export class Uint32BufferAttribute implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Float16BufferAttribute` — threers shim implementation */
export class Float16BufferAttribute implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Float32BufferAttribute` — threers shim implementation */
export class Float32BufferAttribute implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Float64BufferAttribute` — threers shim implementation */
export class Float64BufferAttribute implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `InstancedBufferAttribute` — threers shim implementation */
export class InstancedBufferAttribute implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `InterleavedBuffer` — threers shim implementation */
export class InterleavedBuffer implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `InterleavedBufferAttribute` — threers shim implementation */
export class InterleavedBufferAttribute implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `InstancedInterleavedBuffer` — threers shim implementation */
export class InstancedInterleavedBuffer implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `GLBufferAttribute` — threers shim implementation */
export class GLBufferAttribute implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `InstancedBufferGeometry` — threers shim implementation */
export class InstancedBufferGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `AmbientLightProbe` — threers shim implementation */
export class AmbientLightProbe implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `HemisphereLightProbe` — threers shim implementation */
export class HemisphereLightProbe implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `DirectionalLightShadow` — threers shim implementation */
export class DirectionalLightShadow implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `PointLightShadow` — threers shim implementation */
export class PointLightShadow implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SpotLightShadow` — threers shim implementation */
export class SpotLightShadow implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `LOD` — threers shim implementation */
export class LOD implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Loader` — threers shim implementation */
export class Loader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `LoaderUtils` — threers shim implementation */
export class LoaderUtils implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `DataTextureLoader` — threers shim implementation */
export class DataTextureLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CompressedTextureLoader` — threers shim implementation */
export class CompressedTextureLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ImageBitmapLoader` — threers shim implementation */
export class ImageBitmapLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Cache` — threers shim implementation */
export class Cache implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `SphericalHarmonics3` — threers shim implementation */
export class SphericalHarmonics3 implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Uniform` — threers shim implementation */
export class Uniform implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `UniformsGroup` — threers shim implementation */
export class UniformsGroup implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `AudioContext` — threers shim implementation */
export class AudioContext implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `AudioAnalyser` — threers shim implementation */
export class AudioAnalyser implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `PositionalAudio` — threers shim implementation */
export class PositionalAudio implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `PMREMGenerator` — threers shim implementation */
export class PMREMGenerator implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `OBB` — threers shim implementation */
export class OBB implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Capsule` — threers shim implementation */
export class Capsule implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `ImprovedNoise` — threers shim implementation */
export class ImprovedNoise implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `RoundedBoxGeometry` — threers shim implementation */
export class RoundedBoxGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `TeapotGeometry` — threers shim implementation */
export class TeapotGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `LineMaterial` — threers shim implementation */
export class LineMaterial implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `LineSegmentsGeometry` — threers shim implementation */
export class LineSegmentsGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `LineGeometry` — threers shim implementation */
export class LineGeometry implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `LineSegments2` — threers shim implementation */
export class LineSegments2 implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Line2` — threers shim implementation */
export class Line2 implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Wireframe` — threers shim implementation */
export class Wireframe implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `RoomEnvironment` — threers shim implementation */
export class RoomEnvironment implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `MTLLoader` — threers shim implementation */
export class MTLLoader implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `STLExporter` — threers shim implementation */
export class STLExporter implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `GLTFExporter` — threers shim implementation */
export class GLTFExporter implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Sky` — threers shim implementation */
export class Sky implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Reflector` — threers shim implementation */
export class Reflector implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Refractor` — threers shim implementation */
export class Refractor implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Water` — threers shim implementation */
export class Water implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `Lensflare` — threers shim implementation */
export class Lensflare implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `XRControllerModelFactory` — threers shim implementation */
export class XRControllerModelFactory implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `XRHandModelFactory` — threers shim implementation */
export class XRHandModelFactory implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CSS3DObject` — threers shim implementation */
export class CSS3DObject implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CSS3DSprite` — threers shim implementation */
export class CSS3DSprite implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}

/** @see three.js `CSS3DRenderer` — threers shim implementation */
export class CSS3DRenderer implements ThreersHandle {
    _w?: unknown;
    constructor(...args: any[]);
    [key: string]: any;
}


export function desertTime(...args: any[]): any;

export function meshReport(...args: any[]): any;

export function geometryToBufferGeometry(...args: any[]): any;

export function unseedRandom(...args: any[]): any;


export const FrontSide: any;

export const BackSide: any;

export const DoubleSide: any;

export const NeverDepth: any;

export const AlwaysDepth: any;

export const LessDepth: any;

export const LessEqualDepth: any;

export const EqualDepth: any;

export const GreaterEqualDepth: any;

export const GreaterDepth: any;

export const NotEqualDepth: any;

export const ColorManagement: any;

export const RectAreaLightUniformsLib: any;

export const RectAreaLightTexturesLib: any;

export const LoopOnce: any;

export const NormalAnimationBlendMode: any;

export const InterpolateDiscrete: any;

export const ZeroCurvatureEnding: any;

export const AnimationUtils: any;

export const CopyShader: any;

export const FXAAShader: any;

export const FilmShader: any;

export const DotScreenShader: any;

export const HalftoneShader: any;

export const DigitalGlitch: any;

export const LuminosityShader: any;

export const LuminosityHighPassShader: any;

export const OutputShader: any;

export const BrightnessContrastShader: any;

export const HueSaturationShader: any;

export const ExposureShader: any;

export const GammaCorrectionShader: any;

export const VignetteShader: any;

export const RGBShiftShader: any;

export const SepiaShader: any;

export const ColorifyShader: any;

export const BleachBypassShader: any;

export const TechnicolorShader: any;

export const ColorCorrectionShader: any;

export const SobelOperatorShader: any;

export const HorizontalBlurShader: any;

export const VerticalBlurShader: any;

export const KaleidoShader: any;

export const MirrorShader: any;

export const LensDistortionShader: any;

export const KuwaharaShader: any;

export const CRTShader: any;

export const HeatHazeShader: any;

export const CASShader: any;

export const DitherShader: any;

export const PosterizeShader: any;

export const HatchingShader: any;

export const LensDropsShader: any;

export const ScopeShader: any;

export const PrintShader: any;

export const VisionShader: any;

export const VHSShader: any;

export const ZoomBlurShader: any;

export const LetterboxShader: any;

export const LightLeakShader: any;

export const LensFrostShader: any;

export const ColorVisionShader: any;

export const PaniniShader: any;

export const PaletteShader: any;

export const MosaicShader: any;

export const SelectiveColorShader: any;

export const ChromaKeyShader: any;

export const AsciiShader: any;

export const LensVignetteShader: any;

export const InvertShader: any;

export const MarchingCubes: any;

export const EventDispatcherMixin: any;

export const TOUCH: any;

export const MathUtils: any;

export const REVISION: any;

export const UniformsLib: any;

export const UniformsUtils: any;

export const ShaderChunk: any;

export const ShaderLib: any;

export const ImageUtils: any;

export const DataUtils: any;

export const ShapeUtils: any;

export const ParametricGeometries: any;

export const BufferGeometryUtils: any;

export const SceneUtils: any;

export const SkeletonUtils: any;

export const MeshoptDecoder: any;


export interface ThreersNamespace {
    ARButton: typeof ARButton;
    AdaptiveToneMappingPass: typeof AdaptiveToneMappingPass;
    AfterimagePass: typeof AfterimagePass;
    AlembicLoader: typeof AlembicLoader;
    AlwaysDepth: typeof AlwaysDepth;
    AmbientLight: typeof AmbientLight;
    AmbientLightProbe: typeof AmbientLightProbe;
    AnimationAction: typeof AnimationAction;
    AnimationClip: typeof AnimationClip;
    AnimationLoader: typeof AnimationLoader;
    AnimationMixer: typeof AnimationMixer;
    AnimationObjectGroup: typeof AnimationObjectGroup;
    AnimationUtils: typeof AnimationUtils;
    ArcCurve: typeof ArcCurve;
    ArcballControls: typeof ArcballControls;
    ArrayCamera: typeof ArrayCamera;
    ArrowHelper: typeof ArrowHelper;
    AsciiShader: typeof AsciiShader;
    AtmosphereMaterial: typeof AtmosphereMaterial;
    Audio: typeof Audio;
    AudioAnalyser: typeof AudioAnalyser;
    AudioContext: typeof AudioContext;
    AudioListener: typeof AudioListener;
    AudioLoader: typeof AudioLoader;
    AutoExposurePass: typeof AutoExposurePass;
    AxesHelper: typeof AxesHelper;
    BackSide: typeof BackSide;
    BatchedMesh: typeof BatchedMesh;
    BleachBypassShader: typeof BleachBypassShader;
    BloomPass: typeof BloomPass;
    BokehPass: typeof BokehPass;
    Bone: typeof Bone;
    BooleanKeyframeTrack: typeof BooleanKeyframeTrack;
    Box2: typeof Box2;
    Box3: typeof Box3;
    Box3Helper: typeof Box3Helper;
    BoxGeometry: typeof BoxGeometry;
    BoxHelper: typeof BoxHelper;
    BoxLineGeometry: typeof BoxLineGeometry;
    BrightnessContrastShader: typeof BrightnessContrastShader;
    BrowserVideoFormat: typeof BrowserVideoFormat;
    BufferAttribute: typeof BufferAttribute;
    BufferGeometry: typeof BufferGeometry;
    BufferGeometryLoader: typeof BufferGeometryLoader;
    BufferGeometryUtils: typeof BufferGeometryUtils;
    CASShader: typeof CASShader;
    CRTShader: typeof CRTShader;
    CSS2DRenderer: typeof CSS2DRenderer;
    CSS3DObject: typeof CSS3DObject;
    CSS3DRenderer: typeof CSS3DRenderer;
    CSS3DSprite: typeof CSS3DSprite;
    Cache: typeof Cache;
    Camera: typeof Camera;
    CameraAnimator: typeof CameraAnimator;
    CameraHelper: typeof CameraHelper;
    CameraPath: typeof CameraPath;
    Candle: typeof Candle;
    CanvasTexture: typeof CanvasTexture;
    Capsule: typeof Capsule;
    CapsuleGeometry: typeof CapsuleGeometry;
    CaptionOverlay: typeof CaptionOverlay;
    CaptionTrack: typeof CaptionTrack;
    CatmullRomCurve3: typeof CatmullRomCurve3;
    CelShadingPass: typeof CelShadingPass;
    ChromaKeyShader: typeof ChromaKeyShader;
    CircleGeometry: typeof CircleGeometry;
    ClearMaskPass: typeof ClearMaskPass;
    ClearPass: typeof ClearPass;
    Clock: typeof Clock;
    ColladaLoader: typeof ColladaLoader;
    Color: typeof Color;
    ColorCorrectionShader: typeof ColorCorrectionShader;
    ColorKeyframeTrack: typeof ColorKeyframeTrack;
    ColorManagement: typeof ColorManagement;
    ColorVisionShader: typeof ColorVisionShader;
    ColorifyShader: typeof ColorifyShader;
    CompressedArrayTexture: typeof CompressedArrayTexture;
    CompressedCubeTexture: typeof CompressedCubeTexture;
    CompressedTexture: typeof CompressedTexture;
    CompressedTextureLoader: typeof CompressedTextureLoader;
    ConeGeometry: typeof ConeGeometry;
    ContactShadowsPass: typeof ContactShadowsPass;
    ConvexGeometry: typeof ConvexGeometry;
    ConvexHull: typeof ConvexHull;
    CopyShader: typeof CopyShader;
    CubeCamera: typeof CubeCamera;
    CubeTexture: typeof CubeTexture;
    CubeTextureLoader: typeof CubeTextureLoader;
    CubeTexturePass: typeof CubeTexturePass;
    CubicBezierCurve: typeof CubicBezierCurve;
    CubicBezierCurve3: typeof CubicBezierCurve3;
    CubicInterpolant: typeof CubicInterpolant;
    Curve: typeof Curve;
    CurvePath: typeof CurvePath;
    CylinderGeometry: typeof CylinderGeometry;
    Cylindrical: typeof Cylindrical;
    DRACOLoader: typeof DRACOLoader;
    Data3DTexture: typeof Data3DTexture;
    DataArrayTexture: typeof DataArrayTexture;
    DataTexture: typeof DataTexture;
    DataTextureLoader: typeof DataTextureLoader;
    DataUtils: typeof DataUtils;
    DatamoshPass: typeof DatamoshPass;
    DecalGeometry: typeof DecalGeometry;
    readonly DefaultLoadingManager: any;
    DepthOfFieldPass: typeof DepthOfFieldPass;
    DepthTexture: typeof DepthTexture;
    DesertSky: typeof DesertSky;
    DigitalGlitch: typeof DigitalGlitch;
    DirectionalLight: typeof DirectionalLight;
    DirectionalLightHelper: typeof DirectionalLightHelper;
    DirectionalLightShadow: typeof DirectionalLightShadow;
    DiscreteInterpolant: typeof DiscreteInterpolant;
    DitherShader: typeof DitherShader;
    DodecahedronGeometry: typeof DodecahedronGeometry;
    DotScreenPass: typeof DotScreenPass;
    DotScreenShader: typeof DotScreenShader;
    DoubleSide: typeof DoubleSide;
    DragControls: typeof DragControls;
    EXRLoader: typeof EXRLoader;
    EdgesGeometry: typeof EdgesGeometry;
    EffectComposer: typeof EffectComposer;
    EllipseCurve: typeof EllipseCurve;
    EqualDepth: typeof EqualDepth;
    Euler: typeof Euler;
    EventDispatcher: typeof EventDispatcher;
    EventDispatcherMixin: typeof EventDispatcherMixin;
    ExposureShader: typeof ExposureShader;
    ExtrudeGeometry: typeof ExtrudeGeometry;
    FBXLoader: typeof FBXLoader;
    FXAAPass: typeof FXAAPass;
    FXAAShader: typeof FXAAShader;
    FileLoader: typeof FileLoader;
    FilmPass: typeof FilmPass;
    FilmShader: typeof FilmShader;
    FirstPersonControls: typeof FirstPersonControls;
    Float16BufferAttribute: typeof Float16BufferAttribute;
    Float32BufferAttribute: typeof Float32BufferAttribute;
    Float64BufferAttribute: typeof Float64BufferAttribute;
    FlyControls: typeof FlyControls;
    Fog: typeof Fog;
    FogExp2: typeof FogExp2;
    Font: typeof Font;
    FontLoader: typeof FontLoader;
    FrameInterpolationPass: typeof FrameInterpolationPass;
    FramebufferTexture: typeof FramebufferTexture;
    FrontSide: typeof FrontSide;
    Frustum: typeof Frustum;
    Fur: typeof Fur;
    GLBufferAttribute: typeof GLBufferAttribute;
    GLTFExporter: typeof GLTFExporter;
    GLTFLoader: typeof GLTFLoader;
    GTAOPass: typeof GTAOPass;
    GammaCorrectionShader: typeof GammaCorrectionShader;
    GeometryNodesGeometry: typeof GeometryNodesGeometry;
    GeometryNodesSimulation: typeof GeometryNodesSimulation;
    GlitchPass: typeof GlitchPass;
    GodRaysPass: typeof GodRaysPass;
    GrainPass: typeof GrainPass;
    GreaterDepth: typeof GreaterDepth;
    GreaterEqualDepth: typeof GreaterEqualDepth;
    GridHelper: typeof GridHelper;
    Group: typeof Group;
    Hair: typeof Hair;
    HalationPass: typeof HalationPass;
    HalftonePass: typeof HalftonePass;
    HalftoneShader: typeof HalftoneShader;
    HatchingShader: typeof HatchingShader;
    HeatHazeShader: typeof HeatHazeShader;
    HeightFogPass: typeof HeightFogPass;
    HemisphereLight: typeof HemisphereLight;
    HemisphereLightHelper: typeof HemisphereLightHelper;
    HemisphereLightProbe: typeof HemisphereLightProbe;
    HorizontalBlurShader: typeof HorizontalBlurShader;
    HueSaturationShader: typeof HueSaturationShader;
    IcosahedronGeometry: typeof IcosahedronGeometry;
    ImageBitmapLoader: typeof ImageBitmapLoader;
    ImageLoader: typeof ImageLoader;
    ImageUtils: typeof ImageUtils;
    ImprovedNoise: typeof ImprovedNoise;
    InkEdgesPass: typeof InkEdgesPass;
    InstancedBufferAttribute: typeof InstancedBufferAttribute;
    InstancedBufferGeometry: typeof InstancedBufferGeometry;
    InstancedInterleavedBuffer: typeof InstancedInterleavedBuffer;
    InstancedMesh: typeof InstancedMesh;
    Int16BufferAttribute: typeof Int16BufferAttribute;
    Int32BufferAttribute: typeof Int32BufferAttribute;
    Int8BufferAttribute: typeof Int8BufferAttribute;
    InterleavedBuffer: typeof InterleavedBuffer;
    InterleavedBufferAttribute: typeof InterleavedBufferAttribute;
    Interpolant: typeof Interpolant;
    InterpolateDiscrete: typeof InterpolateDiscrete;
    InvertPass: typeof InvertPass;
    InvertShader: typeof InvertShader;
    KTX2Loader: typeof KTX2Loader;
    KaleidoShader: typeof KaleidoShader;
    KeyframeTrack: typeof KeyframeTrack;
    KuwaharaShader: typeof KuwaharaShader;
    LOD: typeof LOD;
    LUTPass: typeof LUTPass;
    LatheGeometry: typeof LatheGeometry;
    Layers: typeof Layers;
    LensDistortionShader: typeof LensDistortionShader;
    LensDropsShader: typeof LensDropsShader;
    LensFlarePass: typeof LensFlarePass;
    LensFrostShader: typeof LensFrostShader;
    LensVignetteShader: typeof LensVignetteShader;
    Lensflare: typeof Lensflare;
    LessDepth: typeof LessDepth;
    LessEqualDepth: typeof LessEqualDepth;
    LetterboxShader: typeof LetterboxShader;
    Light: typeof Light;
    LightLeakShader: typeof LightLeakShader;
    LightProbe: typeof LightProbe;
    LightShadow: typeof LightShadow;
    Line: typeof Line;
    Line2: typeof Line2;
    Line3: typeof Line3;
    LineBasicMaterial: typeof LineBasicMaterial;
    LineCurve: typeof LineCurve;
    LineCurve3: typeof LineCurve3;
    LineDashedMaterial: typeof LineDashedMaterial;
    LineGeometry: typeof LineGeometry;
    LineLoop: typeof LineLoop;
    LineMaterial: typeof LineMaterial;
    LineSegments: typeof LineSegments;
    LineSegments2: typeof LineSegments2;
    LineSegmentsGeometry: typeof LineSegmentsGeometry;
    LinearInterpolant: typeof LinearInterpolant;
    Loader: typeof Loader;
    LoaderUtils: typeof LoaderUtils;
    LoadingManager: typeof LoadingManager;
    LocalToneMapPass: typeof LocalToneMapPass;
    LoopOnce: typeof LoopOnce;
    LuminosityHighPassShader: typeof LuminosityHighPassShader;
    LuminosityShader: typeof LuminosityShader;
    MTLLoader: typeof MTLLoader;
    MapControls: typeof MapControls;
    MarchingCubes: typeof MarchingCubes;
    MaskPass: typeof MaskPass;
    Material: typeof Material;
    MaterialLoader: typeof MaterialLoader;
    MathUtils: typeof MathUtils;
    Matrix3: typeof Matrix3;
    Matrix4: typeof Matrix4;
    Mesh: typeof Mesh;
    MeshBasicMaterial: typeof MeshBasicMaterial;
    MeshBuilder: typeof MeshBuilder;
    MeshDepthMaterial: typeof MeshDepthMaterial;
    MeshDistanceMaterial: typeof MeshDistanceMaterial;
    MeshLambertMaterial: typeof MeshLambertMaterial;
    MeshMatcapMaterial: typeof MeshMatcapMaterial;
    MeshNormalMaterial: typeof MeshNormalMaterial;
    MeshPhongMaterial: typeof MeshPhongMaterial;
    MeshPhysicalMaterial: typeof MeshPhysicalMaterial;
    MeshStandardMaterial: typeof MeshStandardMaterial;
    MeshToonMaterial: typeof MeshToonMaterial;
    MeshoptDecoder: typeof MeshoptDecoder;
    MirrorShader: typeof MirrorShader;
    MosaicShader: typeof MosaicShader;
    MotionBlurPass: typeof MotionBlurPass;
    NeverDepth: typeof NeverDepth;
    NormalAnimationBlendMode: typeof NormalAnimationBlendMode;
    NotEqualDepth: typeof NotEqualDepth;
    NumberKeyframeTrack: typeof NumberKeyframeTrack;
    OBB: typeof OBB;
    OBJExporter: typeof OBJExporter;
    OBJLoader: typeof OBJLoader;
    Object3D: typeof Object3D;
    ObjectLoader: typeof ObjectLoader;
    ObjectSpring: typeof ObjectSpring;
    OctahedronGeometry: typeof OctahedronGeometry;
    Octree: typeof Octree;
    OilPaintPass: typeof OilPaintPass;
    OrbitControls: typeof OrbitControls;
    OrthographicCamera: typeof OrthographicCamera;
    OutlinePass: typeof OutlinePass;
    OutputPass: typeof OutputPass;
    OutputShader: typeof OutputShader;
    PLYExporter: typeof PLYExporter;
    PLYLoader: typeof PLYLoader;
    PMREMGenerator: typeof PMREMGenerator;
    PaletteShader: typeof PaletteShader;
    PaniniShader: typeof PaniniShader;
    ParametricGeometries: typeof ParametricGeometries;
    ParametricGeometry: typeof ParametricGeometry;
    Particles: typeof Particles;
    Path: typeof Path;
    PencilSketchPass: typeof PencilSketchPass;
    PerspectiveCamera: typeof PerspectiveCamera;
    PixelSortPass: typeof PixelSortPass;
    Plane: typeof Plane;
    PlaneGeometry: typeof PlaneGeometry;
    PlaneHelper: typeof PlaneHelper;
    PointLight: typeof PointLight;
    PointLightHelper: typeof PointLightHelper;
    PointLightShadow: typeof PointLightShadow;
    PointerLockControls: typeof PointerLockControls;
    Points: typeof Points;
    PointsMaterial: typeof PointsMaterial;
    PolarGridHelper: typeof PolarGridHelper;
    PoseBlend: typeof PoseBlend;
    PositionalAudio: typeof PositionalAudio;
    PosterizeShader: typeof PosterizeShader;
    PrecipitationPass: typeof PrecipitationPass;
    PrintShader: typeof PrintShader;
    PropertyBinding: typeof PropertyBinding;
    PropertyMixer: typeof PropertyMixer;
    QuadGeometry: typeof QuadGeometry;
    QuadView: typeof QuadView;
    QuadraticBezierCurve: typeof QuadraticBezierCurve;
    QuadraticBezierCurve3: typeof QuadraticBezierCurve3;
    Quaternion: typeof Quaternion;
    QuaternionKeyframeTrack: typeof QuaternionKeyframeTrack;
    QuaternionLinearInterpolant: typeof QuaternionLinearInterpolant;
    REVISION: typeof REVISION;
    RGBELoader: typeof RGBELoader;
    RGBShiftShader: typeof RGBShiftShader;
    RawShaderMaterial: typeof RawShaderMaterial;
    Ray: typeof Ray;
    Raycaster: typeof Raycaster;
    RectAreaLight: typeof RectAreaLight;
    RectAreaLightHelper: typeof RectAreaLightHelper;
    RectAreaLightTexturesLib: typeof RectAreaLightTexturesLib;
    RectAreaLightUniformsLib: typeof RectAreaLightUniformsLib;
    Reflector: typeof Reflector;
    Refractor: typeof Refractor;
    RenderPass: typeof RenderPass;
    RenderPixelatedPass: typeof RenderPixelatedPass;
    RenderTransitionPass: typeof RenderTransitionPass;
    RingGeometry: typeof RingGeometry;
    RollingShutterPass: typeof RollingShutterPass;
    RoomEnvironment: typeof RoomEnvironment;
    RoundedBoxGeometry: typeof RoundedBoxGeometry;
    SAOPass: typeof SAOPass;
    SDF: typeof SDF;
    SMAAPass: typeof SMAAPass;
    SSAARenderPass: typeof SSAARenderPass;
    SSAOPass: typeof SSAOPass;
    SSGIPass: typeof SSGIPass;
    SSRPass: typeof SSRPass;
    STLExporter: typeof STLExporter;
    STLLoader: typeof STLLoader;
    SVGRenderer: typeof SVGRenderer;
    SandBed: typeof SandBed;
    Scene: typeof Scene;
    SceneUtils: typeof SceneUtils;
    ScopeShader: typeof ScopeShader;
    ScopesPass: typeof ScopesPass;
    SelectiveColorShader: typeof SelectiveColorShader;
    SepiaShader: typeof SepiaShader;
    ShaderChunk: typeof ShaderChunk;
    ShaderLib: typeof ShaderLib;
    ShaderMaterial: typeof ShaderMaterial;
    ShaderPass: typeof ShaderPass;
    ShadowMaterial: typeof ShadowMaterial;
    Shape: typeof Shape;
    ShapeGeometry: typeof ShapeGeometry;
    ShapePath: typeof ShapePath;
    ShapeUtils: typeof ShapeUtils;
    SharpenPass: typeof SharpenPass;
    ShotTimeline: typeof ShotTimeline;
    SimplexNoise: typeof SimplexNoise;
    Skeleton: typeof Skeleton;
    SkeletonHelper: typeof SkeletonHelper;
    SkeletonUtils: typeof SkeletonUtils;
    SkinnedMesh: typeof SkinnedMesh;
    Sky: typeof Sky;
    SnowCover: typeof SnowCover;
    SobelOperatorShader: typeof SobelOperatorShader;
    SoftBody: typeof SoftBody;
    Source: typeof Source;
    Sphere: typeof Sphere;
    SphereGeometry: typeof SphereGeometry;
    Spherical: typeof Spherical;
    SphericalHarmonics3: typeof SphericalHarmonics3;
    Spindrift: typeof Spindrift;
    SplineCurve: typeof SplineCurve;
    SpotLight: typeof SpotLight;
    SpotLightHelper: typeof SpotLightHelper;
    SpotLightShadow: typeof SpotLightShadow;
    Spring: typeof Spring;
    Sprite: typeof Sprite;
    SpriteMaterial: typeof SpriteMaterial;
    StarburstPass: typeof StarburstPass;
    Stats: typeof Stats;
    StereoCamera: typeof StereoCamera;
    StereoPass: typeof StereoPass;
    StringKeyframeTrack: typeof StringKeyframeTrack;
    SubsurfacePass: typeof SubsurfacePass;
    TAARenderPass: typeof TAARenderPass;
    TOUCH: typeof TOUCH;
    TeapotGeometry: typeof TeapotGeometry;
    TechnicolorShader: typeof TechnicolorShader;
    TemporalAAPass: typeof TemporalAAPass;
    TemporalUpscalePass: typeof TemporalUpscalePass;
    TetrahedronGeometry: typeof TetrahedronGeometry;
    TextGeometry: typeof TextGeometry;
    Texture: typeof Texture;
    TextureLoader: typeof TextureLoader;
    TexturePass: typeof TexturePass;
    TimeSmear: typeof TimeSmear;
    Timeline: typeof Timeline;
    TorusGeometry: typeof TorusGeometry;
    TorusKnotGeometry: typeof TorusKnotGeometry;
    TrackModifier: typeof TrackModifier;
    TrackballControls: typeof TrackballControls;
    TransformControls: typeof TransformControls;
    TransformControlsGizmo: typeof TransformControlsGizmo;
    TransformControlsPlane: typeof TransformControlsPlane;
    TransitionPass: typeof TransitionPass;
    Triangle: typeof Triangle;
    TubeGeometry: typeof TubeGeometry;
    Tween: typeof Tween;
    USDLoader: typeof USDLoader;
    Uint16BufferAttribute: typeof Uint16BufferAttribute;
    Uint32BufferAttribute: typeof Uint32BufferAttribute;
    Uint8BufferAttribute: typeof Uint8BufferAttribute;
    Uint8ClampedBufferAttribute: typeof Uint8ClampedBufferAttribute;
    UnderwaterPass: typeof UnderwaterPass;
    Uniform: typeof Uniform;
    UniformsGroup: typeof UniformsGroup;
    UniformsLib: typeof UniformsLib;
    UniformsUtils: typeof UniformsUtils;
    UnrealBloomPass: typeof UnrealBloomPass;
    VHSShader: typeof VHSShader;
    VRButton: typeof VRButton;
    Vector2: typeof Vector2;
    Vector3: typeof Vector3;
    Vector4: typeof Vector4;
    VectorKeyframeTrack: typeof VectorKeyframeTrack;
    VertexNormalsHelper: typeof VertexNormalsHelper;
    VerticalBlurShader: typeof VerticalBlurShader;
    VideoEncodeWorker: typeof VideoEncodeWorker;
    VideoExportError: typeof VideoExportError;
    VideoExportErrorCode: typeof VideoExportErrorCode;
    VideoExportEvent: typeof VideoExportEvent;
    VideoExportProgressEvent: typeof VideoExportProgressEvent;
    VideoExportResult: typeof VideoExportResult;
    VideoExporter: typeof VideoExporter;
    VideoTexture: typeof VideoTexture;
    VignetteShader: typeof VignetteShader;
    VisionShader: typeof VisionShader;
    Water: typeof Water;
    WatercolorPass: typeof WatercolorPass;
    Weather: typeof Weather;
    WebGL3DRenderTarget: typeof WebGL3DRenderTarget;
    WebGLCubeRenderTarget: typeof WebGLCubeRenderTarget;
    WebGLRenderTarget: typeof WebGLRenderTarget;
    WebGLRenderer: typeof WebGLRenderer;
    WebGPURenderer: typeof WebGPURenderer;
    WebXRManager: typeof WebXRManager;
    Wireframe: typeof Wireframe;
    WireframeGeometry: typeof WireframeGeometry;
    XRControllerModelFactory: typeof XRControllerModelFactory;
    XRHandModelFactory: typeof XRHandModelFactory;
    ZeroCurvatureEnding: typeof ZeroCurvatureEnding;
    ZoomBlurShader: typeof ZoomBlurShader;
    alignVideoSize: typeof alignVideoSize;
    assertVideoExportAvailable: typeof assertVideoExportAvailable;
    readonly but: any;
    captureSceneFrames: typeof captureSceneFrames;
    desertTime: typeof desertTime;
    downloadVideoBytes: typeof downloadVideoBytes;
    emitProgress: typeof emitProgress;
    encodeAndDownloadVideoFrames: typeof encodeAndDownloadVideoFrames;
    encodeApngRgba: typeof encodeApngRgba;
    encodeGifRgba: typeof encodeGifRgba;
    encodeVideoFrames: typeof encodeVideoFrames;
    encodeVideoFramesInWorker: typeof encodeVideoFramesInWorker;
    encodeWebmRgba: typeof encodeWebmRgba;
    exportAndDownloadSceneVideo: typeof exportAndDownloadSceneVideo;
    exportSceneVideo: typeof exportSceneVideo;
    formatBytes: typeof formatBytes;
    formatVideoProgress: typeof formatVideoProgress;
    geometryToBufferGeometry: typeof geometryToBufferGeometry;
    initThreers: typeof initThreers;
    isVideoExportAvailable: typeof isVideoExportAvailable;
    readonly kept: any;
    meshReport: typeof meshReport;
    readonly our: any;
    parseVideoFormat: typeof parseVideoFormat;
    seedRandom: typeof seedRandom;
    speedRamp: typeof speedRamp;
    unseedRandom: typeof unseedRandom;
    videoFilename: typeof videoFilename;
    videoMimeType: typeof videoMimeType;
}

declare const THREE: ThreersNamespace;
export default THREE;
