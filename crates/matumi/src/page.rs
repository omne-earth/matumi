//! The page's own reckonings that are not the browser's: a thing's triangles read from its .glb (what many things
//! are joined into a tile with, and what a landmark's glow is made of), a world's code's print (what a conversation
//! keeps of what she has of the world), the grid's round sizes, and the order things are placed in.

use js_sys::{Array, Float32Array, Object, Reflect, Uint32Array};
use serde_json::Value;
use wasm_bindgen::prelude::*;

/// A part of a .glb: its positions and normals (x, y, z each), its triangles' indices, its stuff's colour factor
/// (linear, as glTF's), roughness and metal.
#[derive(Debug, Clone, PartialEq)]
pub struct Part {
    pub pos: Vec<f32>,
    pub nrm: Option<Vec<f32>>,
    pub idx: Option<Vec<u32>>,
    pub color: [f64; 4],
    pub rough: f64,
    pub metal: f64,
}

/// A thing's triangles read from its own .glb: each part's positions, normals, indices and its stuff — or None where
/// it is not plain: a picture on it, something seen through, a part placed by a transform of its own, a skin, a
/// motion, a morph, triangles not in a list.
pub fn glb_parts(b: &[u8]) -> Option<Vec<Part>> {
    let u32_at = |i: usize| -> Option<u32> { b.get(i..i + 4).map(|s| u32::from_le_bytes([s[0], s[1], s[2], s[3]])) };
    let jlen = u32_at(12)? as usize;
    let json: Value = serde_json::from_slice(b.get(20..20 + jlen)?).ok()?;
    let blen = u32_at(20 + jlen)? as usize;
    let bin = b.get(20 + jlen + 8..20 + jlen + 8 + blen)?;
    let nonempty = |k: &str| json.get(k).and_then(Value::as_array).is_some_and(|a| !a.is_empty());
    if nonempty("images") || nonempty("skins") || nonempty("animations") {
        return None;
    }
    if json.get("nodes").and_then(Value::as_array).is_some_and(|ns| ns.iter().any(|n| ["matrix", "translation", "rotation", "scale"].iter().any(|k| n.get(*k).is_some()))) {
        return None;
    }
    let accessors = json.get("accessors")?.as_array()?;
    let views = json.get("bufferViews")?.as_array()?;
    // (an accessor's bytes, tightly packed: else not plain)
    let bytes_of = |i: usize, size: usize, comps: usize| -> Option<&[u8]> {
        let a = accessors.get(i)?;
        if a.get("sparse").is_some() {
            return None;
        }
        let v = views.get(a.get("bufferView")?.as_u64()? as usize)?;
        if let Some(stride) = v.get("byteStride").and_then(Value::as_u64)
            && stride as usize != comps * size
        {
            return None;
        }
        let off = v.get("byteOffset").and_then(Value::as_u64).unwrap_or(0) as usize + a.get("byteOffset").and_then(Value::as_u64).unwrap_or(0) as usize;
        let count = a.get("count")?.as_u64()? as usize;
        bin.get(off..off + count * comps * size)
    };
    let f32s = |i: usize, comps: usize| -> Option<Vec<f32>> { Some(bytes_of(i, 4, comps)?.chunks_exact(4).map(|c| f32::from_le_bytes([c[0], c[1], c[2], c[3]])).collect()) };
    let mut parts = vec![];
    for m in json.get("meshes").and_then(Value::as_array).into_iter().flatten() {
        for p in m.get("primitives").and_then(Value::as_array).into_iter().flatten() {
            let attrs = p.get("attributes")?;
            if p.get("mode").and_then(Value::as_u64).unwrap_or(4) != 4 || attrs.get("POSITION").is_none() || p.get("targets").is_some() {
                return None;
            }
            let mat = p.get("material").and_then(Value::as_u64).and_then(|i| json.get("materials")?.as_array()?.get(i as usize).cloned()).unwrap_or(Value::Null);
            let pbr = mat.get("pbrMetallicRoughness").cloned().unwrap_or(Value::Null);
            let color: Vec<f64> = pbr.get("baseColorFactor").and_then(Value::as_array).map(|a| a.iter().filter_map(Value::as_f64).collect()).unwrap_or_else(|| vec![1.0, 1.0, 1.0, 1.0]);
            if mat.get("alphaMode").and_then(Value::as_str) == Some("BLEND") || pbr.get("baseColorTexture").is_some() || color.get(3).copied().unwrap_or(1.0) < 1.0 {
                return None;
            }
            let idx = match p.get("indices").and_then(Value::as_u64) {
                None => None,
                Some(i) => {
                    let ct = accessors.get(i as usize)?.get("componentType")?.as_u64()?;
                    Some(match ct {
                        5125 => bytes_of(i as usize, 4, 1)?.chunks_exact(4).map(|c| u32::from_le_bytes([c[0], c[1], c[2], c[3]])).collect(),
                        5123 => bytes_of(i as usize, 2, 1)?.chunks_exact(2).map(|c| u16::from_le_bytes([c[0], c[1]]) as u32).collect(),
                        _ => bytes_of(i as usize, 1, 1)?.iter().map(|&c| c as u32).collect(),
                    })
                }
            };
            parts.push(Part {
                pos: f32s(attrs.get("POSITION")?.as_u64()? as usize, 3)?,
                nrm: match attrs.get("NORMAL").and_then(Value::as_u64) {
                    Some(i) => Some(f32s(i as usize, 3)?),
                    None => None,
                },
                idx,
                color: [color.first().copied().unwrap_or(1.0), color.get(1).copied().unwrap_or(1.0), color.get(2).copied().unwrap_or(1.0), color.get(3).copied().unwrap_or(1.0)],
                rough: pbr.get("roughnessFactor").and_then(Value::as_f64).unwrap_or(1.0),
                metal: pbr.get("metallicFactor").and_then(Value::as_f64).unwrap_or(1.0),
            });
        }
    }
    if parts.is_empty() { None } else { Some(parts) }
}

/// A world's code's print: FNV-1a over its UTF-16 units, and its length in them — "hex:length", as the page has
/// always kept it (a conversation's record holds it).
pub fn print_of(text: &str) -> String {
    let mut h: u32 = 0x811c9dc5;
    let mut n = 0usize;
    for u in text.encode_utf16() {
        h ^= u as u32;
        h = h.wrapping_mul(0x01000193);
        n += 1;
    }
    format!("{h:x}:{n}")
}

/// A size rounded up to a round one: 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8 of a power of ten (the grid's lines at round
/// spacings).
pub fn round_up(v: f64) -> f64 {
    let k = 10f64.powf(v.log10().floor());
    for m in [1.0, 1.5, 2.0, 2.5, 3.0, 4.0, 5.0, 6.0, 8.0, 10.0] {
        if m * k >= v - 1e-9 {
            return m * k;
        }
    }
    10.0 * k
}

/// Things in the order they are placed: what stands on another after it (each thing's supports first), else as
/// given. names[i] stands on on[i] (empty: on nothing); the answer: indices into names.
pub fn in_order(names: &[String], on: &[String]) -> Vec<usize> {
    let by: std::collections::HashMap<&str, usize> = names.iter().enumerate().map(|(i, n)| (n.as_str(), i)).collect();
    let mut seen = vec![false; names.len()];
    let mut out = vec![];
    fn visit(i: usize, names: &[String], on: &[String], by: &std::collections::HashMap<&str, usize>, seen: &mut [bool], out: &mut Vec<usize>) {
        if seen[i] {
            return;
        }
        seen[i] = true;
        if let Some(&j) = on.get(i).filter(|s| !s.is_empty()).and_then(|s| by.get(s.as_str())) {
            visit(j, names, on, by, seen, out);
        }
        out.push(i);
    }
    for i in 0..names.len() {
        visit(i, names, on, &by, &mut seen, &mut out);
    }
    out
}

// --- many things drawn as few ---------------------------------------------------------------------------------------

/// A matrix's work on a point (column-major, as three.js keeps it: its w divided through).
fn at_m4(m: &[f64; 16], p: [f64; 3]) -> [f64; 3] {
    let w = m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15];
    let w = if w == 0.0 { 1.0 } else { 1.0 / w };
    [
        (m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12]) * w,
        (m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13]) * w,
        (m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]) * w,
    ]
}
/// A matrix's normal matrix: its upper 3×3, inverted and turned (three.js's getNormalMatrix), row by row.
fn normal_of(m: &[f64; 16]) -> [f64; 9] {
    // (the 3×3 in rows: a b c / d e f / g h i, from the column-major 4×4)
    let (a, b, c, d, e, f, g, h, i) = (m[0], m[4], m[8], m[1], m[5], m[9], m[2], m[6], m[10]);
    let (ca, cb, cc) = (e * i - f * h, f * g - d * i, d * h - e * g);
    let det = a * ca + b * cb + c * cc;
    if det == 0.0 {
        return [0.0; 9];
    }
    let k = 1.0 / det;
    // (the inverse's transpose: the cofactors over the determinant)
    [ca * k, cb * k, cc * k, (c * h - b * i) * k, (a * i - c * g) * k, (b * g - a * h) * k, (b * f - c * e) * k, (c * d - a * f) * k, (a * e - b * d) * k]
}
fn turn_normal(n: &[f64; 9], v: [f64; 3]) -> [f64; 3] {
    let r = [n[0] * v[0] + n[1] * v[1] + n[2] * v[2], n[3] * v[0] + n[4] * v[1] + n[5] * v[2], n[6] * v[0] + n[7] * v[1] + n[8] * v[2]];
    let l = (r[0] * r[0] + r[1] * r[1] + r[2] * r[2]).sqrt();
    let l = if l == 0.0 { 1.0 } else { l };
    [r[0] / l, r[1] / l, r[2] / l]
}

/// Triangles joined: positions, normals and indices, and the stuff they are of.
pub struct Joined {
    pub pos: Vec<f32>,
    pub nrm: Vec<f32>,
    pub idx: Vec<u32>,
    pub color: [f64; 4],
    pub rough: f64,
    pub metal: f64,
}
impl Joined {
    fn add(&mut self, part: &Part, m: &[f64; 16], out: f64) {
        let nm = normal_of(m);
        let off = (self.pos.len() / 3) as u32;
        let count = part.pos.len() / 3;
        for v in 0..count {
            let n = match &part.nrm {
                Some(n) => turn_normal(&nm, [n[3 * v] as f64, n[3 * v + 1] as f64, n[3 * v + 2] as f64]),
                None => [0.0, 1.0, 0.0],
            };
            let p = at_m4(m, [part.pos[3 * v] as f64, part.pos[3 * v + 1] as f64, part.pos[3 * v + 2] as f64]);
            self.pos.extend([(p[0] + n[0] * out) as f32, (p[1] + n[1] * out) as f32, (p[2] + n[2] * out) as f32]);
            self.nrm.extend([n[0] as f32, n[1] as f32, n[2] as f32]);
        }
        match &part.idx {
            Some(i) => self.idx.extend(i.iter().map(|k| k + off)),
            None => self.idx.extend((0..count as u32).map(|k| k + off)),
        }
    }
}

thread_local! {
    // (each plain thing's triangles, by its name: what its tile is joined from, and its glow made of)
    static PARTS: std::cell::RefCell<std::collections::HashMap<String, Vec<Part>>> = std::cell::RefCell::new(std::collections::HashMap::new());
}

/// A tile's things joined: their triangles where each stands (its matrix), one set a stuff (a colour, a roughness, a
/// metal), in the order the stuffs first come.
pub fn join(names: &[String], matrices: &[f64]) -> Vec<Joined> {
    let mut out: Vec<Joined> = vec![];
    PARTS.with(|p| {
        let p = p.borrow();
        for (i, name) in names.iter().enumerate() {
            let Some(parts) = p.get(name) else { continue };
            let Some(m) = matrices.get(16 * i..16 * i + 16) else { continue };
            let m: [f64; 16] = m.try_into().unwrap();
            for part in parts {
                let j = match out.iter_mut().position(|j| j.color == part.color && j.rough == part.rough && j.metal == part.metal) {
                    Some(k) => &mut out[k],
                    None => {
                        out.push(Joined { pos: vec![], nrm: vec![], idx: vec![], color: part.color, rough: part.rough, metal: part.metal });
                        out.last_mut().unwrap()
                    }
                };
                j.add(part, &m, 0.0);
            }
        }
    });
    out
}

/// A thing's shell: its triangles where it stands, each corner pushed out along its normal by `out` metres (a glow
/// about its skin); None where it is not plain.
pub fn shell(name: &str, m: &[f64; 16], out: f64) -> Option<Joined> {
    PARTS.with(|p| {
        let p = p.borrow();
        let parts = p.get(name)?;
        let mut j = Joined { pos: vec![], nrm: vec![], idx: vec![], color: [1.0; 4], rough: 1.0, metal: 0.0 };
        for part in parts {
            j.add(part, m, out);
        }
        Some(j)
    })
}

fn joined_js(j: Joined) -> JsValue {
    let o = Object::new();
    set(&o, "pos", &Float32Array::from(j.pos.as_slice()).into());
    set(&o, "nrm", &Float32Array::from(j.nrm.as_slice()).into());
    set(&o, "idx", &Uint32Array::from(j.idx.as_slice()).into());
    let c = Array::new();
    for x in j.color {
        c.push(&JsValue::from_f64(x));
    }
    set(&o, "color", &c.into());
    set(&o, "rough", &JsValue::from_f64(j.rough));
    set(&o, "metal", &JsValue::from_f64(j.metal));
    o.into()
}

/// partsKeep(name, bytes): a thing's triangles kept by its name, read from its .glb — whether it is plain (kept).
#[wasm_bindgen(js_name = partsKeep)]
pub fn parts_keep(name: &str, bytes: &[u8]) -> bool {
    match glb_parts(bytes) {
        Some(p) => {
            PARTS.with(|x| x.borrow_mut().insert(name.to_string(), p));
            true
        }
        None => {
            PARTS.with(|x| x.borrow_mut().remove(name));
            false
        }
    }
}
/// partsDrop(name): a thing's triangles let go.
#[wasm_bindgen(js_name = partsDrop)]
pub fn parts_drop(name: &str) {
    PARTS.with(|x| x.borrow_mut().remove(name));
}
/// partsJoin(names, matrices): a tile's things joined, one set a stuff — [{ pos, nrm, idx, color, rough, metal }].
#[wasm_bindgen(js_name = partsJoin)]
pub fn parts_join(names: &str, matrices: &[f64]) -> JsValue {
    let names: Vec<String> = serde_json::from_str(names).unwrap_or_default();
    let out = Array::new();
    for j in join(&names, matrices) {
        out.push(&joined_js(j));
    }
    out.into()
}
/// partsShell(name, matrix, out): a thing's shell { pos, nrm, idx }, or null where it is not plain.
#[wasm_bindgen(js_name = partsShell)]
pub fn parts_shell(name: &str, matrix: &[f64], out: f64) -> JsValue {
    let Ok(m) = <[f64; 16]>::try_from(matrix) else { return JsValue::NULL };
    shell(name, &m, out).map(joined_js).unwrap_or(JsValue::NULL)
}

// --- the page's: through the shim ---------------------------------------------------------------------------------

fn set(o: &Object, k: &str, v: &JsValue) {
    let _ = Reflect::set(o, &JsValue::from_str(k), v);
}

/// rawOf(bytes): each part { pos, nrm, idx, color, rough, metal } (typed arrays), or null where it is not plain.
#[wasm_bindgen(js_name = glbParts)]
pub fn glb_parts_js(bytes: &[u8]) -> JsValue {
    let Some(parts) = glb_parts(bytes) else { return JsValue::NULL };
    let out = Array::new();
    for p in parts {
        let o = Object::new();
        set(&o, "pos", &Float32Array::from(p.pos.as_slice()).into());
        set(&o, "nrm", &p.nrm.map(|n| Float32Array::from(n.as_slice()).into()).unwrap_or(JsValue::NULL));
        set(&o, "idx", &p.idx.map(|i| Uint32Array::from(i.as_slice()).into()).unwrap_or(JsValue::NULL));
        let c = Array::new();
        for x in p.color {
            c.push(&JsValue::from_f64(x));
        }
        set(&o, "color", &c.into());
        set(&o, "rough", &JsValue::from_f64(p.rough));
        set(&o, "metal", &JsValue::from_f64(p.metal));
        out.push(&o.into());
    }
    out.into()
}

/// printOf(text).
#[wasm_bindgen(js_name = printOf)]
pub fn print_of_js(text: &str) -> String {
    print_of(text)
}

/// roundUp(v).
#[wasm_bindgen(js_name = roundUp)]
pub fn round_up_js(v: f64) -> f64 {
    round_up(v)
}

/// inOrder: names and what each stands on (JSON lists) — the order, as indices.
#[wasm_bindgen(js_name = inOrderOf)]
pub fn in_order_js(names: &str, on: &str) -> Vec<u32> {
    let names: Vec<String> = serde_json::from_str(names).unwrap_or_default();
    let on: Vec<String> = serde_json::from_str(on).unwrap_or_default();
    in_order(&names, &on).into_iter().map(|i| i as u32).collect()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_normal_matrix_undoes_a_stretch() {
        // (a scale of 2 along x: a normal along x stays along x, a slant leans back toward y)
        let mut m = [0.0; 16];
        m[0] = 2.0;
        m[5] = 1.0;
        m[10] = 1.0;
        m[15] = 1.0;
        let n = normal_of(&m);
        assert_eq!(turn_normal(&n, [1.0, 0.0, 0.0]), [1.0, 0.0, 0.0]);
        let s = turn_normal(&n, [1.0, 1.0, 0.0]);
        assert!(s[1] > s[0]);
        assert_eq!(at_m4(&m, [1.0, 2.0, 3.0]), [2.0, 2.0, 3.0]);
    }

    #[test]
    fn a_print_is_fnv_over_utf16_as_the_page_kept_it() {
        // (the page's own: printOf("") = "811c9dc5:0"; "a" = e40c292c:1)
        assert_eq!(print_of(""), "811c9dc5:0");
        assert_eq!(print_of("a"), "e40c292c:1");
        // (a character beyond the first plane: two units, as JS counts it)
        assert!(print_of("𝄞").ends_with(":2"));
    }

    #[test]
    fn sizes_round_up_to_round_ones() {
        assert_eq!(round_up(25.0), 25.0);
        assert_eq!(round_up(26.0), 30.0);
        assert_eq!(round_up(2505.0), 3000.0);
        assert_eq!(round_up(3500.0), 4000.0);
        assert_eq!(round_up(9.0), 10.0);
    }

    #[test]
    fn supports_are_placed_first() {
        let names: Vec<String> = ["lamp", "table", "floor"].iter().map(|s| s.to_string()).collect();
        let on: Vec<String> = ["table", "floor", ""].iter().map(|s| s.to_string()).collect();
        assert_eq!(in_order(&names, &on), vec![2, 1, 0]);
    }

    #[test]
    fn a_plain_glb_is_read_and_a_textured_one_is_not() {
        // (a .glb of one triangle: positions, indices, a colour)
        let json = br#"{"asset":{"version":"2.0"},"meshes":[{"primitives":[{"attributes":{"POSITION":0},"indices":1,"material":0}]}],"materials":[{"pbrMetallicRoughness":{"baseColorFactor":[0.5,0.25,0.125,1],"roughnessFactor":0.6,"metallicFactor":0}}],"accessors":[{"bufferView":0,"componentType":5126,"count":3,"type":"VEC3"},{"bufferView":1,"componentType":5123,"count":3,"type":"SCALAR"}],"bufferViews":[{"buffer":0,"byteOffset":0,"byteLength":36},{"buffer":0,"byteOffset":36,"byteLength":6}],"buffers":[{"byteLength":44}],"nodes":[{"mesh":0}]}"#;
        let mut j = json.to_vec();
        while j.len() % 4 != 0 {
            j.push(b' ');
        }
        let mut bin = vec![];
        for f in [0f32, 0., 0., 1., 0., 0., 0., 1., 0.] {
            bin.extend_from_slice(&f.to_le_bytes());
        }
        for i in [0u16, 1, 2] {
            bin.extend_from_slice(&i.to_le_bytes());
        }
        bin.extend_from_slice(&[0, 0]);
        let mut g = vec![];
        g.extend_from_slice(b"glTF");
        g.extend_from_slice(&2u32.to_le_bytes());
        g.extend_from_slice(&((12 + 8 + j.len() + 8 + bin.len()) as u32).to_le_bytes());
        g.extend_from_slice(&(j.len() as u32).to_le_bytes());
        g.extend_from_slice(b"JSON");
        g.extend_from_slice(&j);
        g.extend_from_slice(&(bin.len() as u32).to_le_bytes());
        g.extend_from_slice(b"BIN\0");
        g.extend_from_slice(&bin);
        let parts = glb_parts(&g).expect("plain");
        assert_eq!(parts.len(), 1);
        assert_eq!(parts[0].pos.len(), 9);
        assert_eq!(parts[0].idx, Some(vec![0, 1, 2]));
        assert_eq!(parts[0].color, [0.5, 0.25, 0.125, 1.0]);
        assert_eq!(parts[0].rough, 0.6);
        // (with a picture: not plain)
        let textured = String::from_utf8(j.clone()).unwrap().replace(r#""nodes""#, r#""images":[{"uri":"x.png"}],"nodes""#);
        let mut t = vec![];
        let tj = textured.into_bytes();
        t.extend_from_slice(&g[..12]);
        t.extend_from_slice(&(tj.len() as u32).to_le_bytes());
        t.extend_from_slice(b"JSON");
        t.extend_from_slice(&tj);
        t.extend_from_slice(&(bin.len() as u32).to_le_bytes());
        t.extend_from_slice(b"BIN\0");
        t.extend_from_slice(&bin);
        assert!(glb_parts(&t).is_none());
    }
}
