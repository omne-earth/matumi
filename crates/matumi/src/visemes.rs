//! The mouth's shapes from the voice's own phonemes: a sentence's IPA (espeak-ng's, as the voice read it, its
//! punctuation kept) made the track the avatar's mouth plays — [{ shape, at, until }], seconds from the sound's
//! start, each shape one of the avatar's 15. The same in the page and in Node (a check), through the shim.
//!
//! The voice says how long it held each codepoint of its IPA (`times`), so where they are given the times are the
//! voice's own: each unit lasts as long as the codepoints it is made of, the lead-in and the tail shut. Where they
//! are not given, they are reckoned:
//!   1. the IPA cut into units — a sound and how long it is held beside the others (its weight: a long vowel or a
//!      diphthong longest, a stressed vowel longer than an unstressed one, a schwa and a stop shortest), a
//!      diphthong two shapes gliding, a pause where the text has punctuation;
//!   2. the sound's silences found in its samples (its lead-in, its tail, its pauses: runs of quiet), and the
//!      units' pauses laid on them in order — so each run of speech between two pauses has its own span, as it
//!      was truly spoken, and nothing drifts past a pause;
//!   3. each run's units given their share of its span, by their weights.
//! The units and their shapes are the same either way.

use serde::{Deserialize, Serialize, Serializer};
use std::collections::BTreeMap;
use unicode_normalization::UnicodeNormalization;

// each sound's shape; what is not here makes no shape of its own (h, the glottal stop: the next sound's)
fn shape_of(c: char) -> Option<&'static str> {
    Some(match c {
        'p' | 'b' | 'm' => "PP",
        'f' | 'v' => "FF",
        'θ' | 'ð' => "TH",
        't' | 'd' | 'ɾ' => "DD",
        'k' | 'g' | 'ɡ' | 'ŋ' | 'x' => "kk",
        'ʃ' | 'ʒ' => "CH",
        's' | 'z' => "SS",
        'n' | 'l' | 'ɫ' => "nn",
        'ɹ' | 'r' | 'ɚ' | 'ɝ' => "RR",
        'a' | 'ɑ' | 'æ' | 'ʌ' | 'ɐ' => "aa",
        'e' | 'ɛ' | 'ə' | 'ɜ' => "E",
        'i' | 'ɪ' | 'j' | 'ᵻ' => "I",
        'ɒ' | 'ɔ' | 'o' => "O",
        'u' | 'ʊ' | 'w' => "U",
        // (Kokoro's own: its affricates one letter, a small schwa)
        'ʧ' | 'ʤ' => "CH",
        'ᵊ' => "E",
        _ => return None,
    })
}
// (Kokoro's diphthongs, each one letter: its two sounds, gliding)
fn diphthong(c: char) -> Option<(char, char)> {
    Some(match c {
        'A' => ('e', 'ɪ'),
        'I' => ('a', 'ɪ'),
        'O' => ('o', 'ʊ'),
        'Q' => ('ə', 'ʊ'),
        'W' => ('a', 'ʊ'),
        'Y' => ('ɔ', 'ɪ'),
        _ => return None,
    })
}
fn is_vowel_shape(s: &str) -> bool {
    matches!(s, "aa" | "E" | "I" | "O" | "U")
}
// (how long each kind is held beside the others: about seconds at an even pace, before they are fitted to the sound)
fn held_of(shape: &str) -> f64 {
    match shape {
        "PP" => 0.07,
        "FF" => 0.09,
        "TH" => 0.08,
        "DD" => 0.06,
        "kk" => 0.07,
        "CH" => 0.1,
        "SS" => 0.1,
        "nn" => 0.065,
        "RR" => 0.06,
        _ => 0.045,
    }
}
const HELD_VOWEL: f64 = 0.085;
const HELD_SCHWA: f64 = 0.05;
const HELD_GLIDE: f64 = 0.055;
const HELD_NONE: f64 = 0.045;
fn weak(c: char) -> bool {
    matches!(c, 'ə' | 'ɐ' | 'ᵻ' | 'ᵊ')
}
fn glide(c: char) -> bool {
    matches!(c, 'j' | 'w')
}
// (a pause's length where no silence is found for it, by its mark)
fn pause_of(c: char) -> Option<f64> {
    Some(match c {
        ',' => 0.18,
        ';' | ':' => 0.25,
        '.' | '!' | '?' => 0.3,
        '—' | '–' => 0.2,
        _ => return None,
    })
}

/// A codepoint of a unit: its index (of the IPA in NFD), or a one-letter diphthong's half — its index and its part.
#[derive(Clone, Debug, PartialEq)]
pub enum Cp {
    At(usize),
    Part(usize, f64),
}
impl Serialize for Cp {
    fn serialize<S: Serializer>(&self, s: S) -> Result<S::Ok, S::Error> {
        match self {
            Cp::At(k) => s.serialize_u64(*k as u64),
            Cp::Part(k, p) => (*k, *p).serialize(s),
        }
    }
}

/// A unit of a sentence's IPA: a sound — its shape (none: the next sound's), how long it is held beside the others —
/// or a mark of punctuation (pause: a silence of about that long); the codepoints it is made of.
#[derive(Clone, Debug, Serialize)]
pub struct Unit {
    pub ipa: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub pause: Option<f64>,
    #[serde(skip_serializing_if = "is_pause_shape")]
    pub shape: Shape,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub held: Option<f64>,
    #[serde(skip_serializing_if = "std::ops::Not::not")]
    pub vowel: bool,
    #[serde(skip_serializing_if = "std::ops::Not::not")]
    pub second: bool,
    pub cps: Vec<Cp>,
}
/// A sound's shape as JSON has it: a name, or null (no shape of its own); a pause has none at all.
#[derive(Clone, Debug, PartialEq)]
pub enum Shape {
    Pause,
    None,
    Of(String),
}
fn is_pause_shape(s: &Shape) -> bool {
    *s == Shape::Pause
}
impl Serialize for Shape {
    fn serialize<S: Serializer>(&self, s: S) -> Result<S::Ok, S::Error> {
        match self {
            Shape::Of(n) => s.serialize_str(n),
            _ => s.serialize_none(),
        }
    }
}
impl Unit {
    fn shape(&self) -> Option<&str> {
        match &self.shape {
            Shape::Of(n) => Some(n),
            _ => None,
        }
    }
    fn weight(&self) -> f64 {
        self.pause.or(self.held).unwrap_or(0.0)
    }
}

/// A sentence's IPA as its units, in order. Stress marks lengthen the vowel after them, the length mark the sound
/// before it; what the voice has no sound for is passed over. Each unit's cps: the indices of the codepoints (of the
/// IPA in NFD) it is made of — a stress mark the next sound's, a length mark, a space and what makes no sound the
/// sound's before it — so every codepoint is one unit's; a one-letter diphthong's halves share theirs.
pub fn units_of(ipa: &str) -> Vec<Unit> {
    struct S {
        out: Vec<Unit>,
        stress: f64,
        gap: bool,
        waiting: Vec<Cp>,
        part: Option<f64>,
    }
    impl S {
        fn unit(&mut self, mut u: Unit, k: usize) {
            let mut cps = std::mem::take(&mut self.waiting);
            cps.push(Cp::At(k));
            u.cps = cps;
            self.out.push(u);
        }
        fn on_last(&mut self, k: usize) {
            match self.out.last_mut() {
                Some(last) => last.cps.push(Cp::At(k)),
                None => self.waiting.push(Cp::At(k)),
            }
        }
        fn each(&mut self, c: char, k: usize) {
            if let Some((a, b)) = diphthong(c) {
                self.part = Some(0.6);
                self.each(a, k);
                self.part = Some(0.4);
                self.each(b, k);
                self.part = None;
                return;
            }
            // (a space: the next word's first sound follows no sound of this one)
            if c == ' ' {
                self.gap = true;
                self.on_last(k);
                return;
            }
            if c == 'ˈ' {
                self.stress = 1.3;
                self.waiting.push(Cp::At(k));
                return;
            }
            if c == 'ˌ' {
                self.stress = 1.12;
                self.waiting.push(Cp::At(k));
                return;
            }
            if c == 'ː' {
                if let Some(last) = self.out.last_mut()
                    && last.pause.is_none()
                    && let Some(h) = last.held.as_mut()
                {
                    *h *= 1.6;
                }
                self.on_last(k);
                return;
            }
            if let Some(p) = pause_of(c) {
                match self.out.last_mut() {
                    Some(last) if last.pause.is_some() => {
                        last.pause = Some(last.pause.unwrap().max(p));
                        last.cps.push(Cp::At(k));
                    }
                    _ => self.unit(Unit { ipa: c.to_string(), pause: Some(p), shape: Shape::Pause, held: None, vowel: false, second: false, cps: vec![] }, k),
                }
                self.stress = 1.0;
                self.gap = true;
                return;
            }
            if matches!(c, 'h' | 'ʔ' | 'ɦ') {
                self.unit(Unit { ipa: c.to_string(), pause: None, shape: Shape::None, held: Some(HELD_NONE), vowel: false, second: false, cps: vec![] }, k);
                self.gap = false;
                return;
            }
            let Some(shape) = shape_of(c) else {
                self.on_last(k);
                return;
            };
            let vowel = is_vowel_shape(shape) && !glide(c);
            // (t and ʃ, d and ʒ, said as one: the second's shape, a little longer)
            if let Some(last) = self.out.last_mut()
                && ((c == 'ʃ' && last.ipa == "t") || (c == 'ʒ' && last.ipa == "d"))
            {
                last.ipa.push(c);
                last.shape = Shape::Of("CH".into());
                last.held = Some(held_of("CH"));
                last.cps.push(Cp::At(k));
                return;
            }
            // (a vowel straight after a vowel: a diphthong's second half — together about one long vowel, the second the shorter)
            let glides = vowel && !self.gap && self.out.last().is_some_and(|l| l.vowel && !l.second);
            let held = if vowel {
                (if weak(c) { HELD_SCHWA } else { HELD_VOWEL }) * if glides { 0.6 } else { self.stress }
            } else if glide(c) {
                HELD_GLIDE
            } else {
                held_of(shape)
            };
            self.unit(Unit { ipa: c.to_string(), pause: None, shape: Shape::Of(shape.into()), held: Some(held), vowel, second: glides, cps: vec![] }, k);
            self.gap = false;
            if vowel {
                self.stress = 1.0;
            }
            if let Some(p) = self.part {
                let u = self.out.last_mut().unwrap();
                let n = u.cps.len();
                u.cps[n - 1] = Cp::Part(k, p);
            }
        }
    }
    let mut s = S { out: vec![], stress: 1.0, gap: true, waiting: vec![], part: None };
    for (k, c) in ipa.nfd().enumerate() {
        s.each(c, k);
    }
    // (stress marks with no sound after them: the last sound's)
    if !s.waiting.is_empty()
        && let Some(last) = s.out.last_mut()
    {
        last.cps.append(&mut s.waiting);
    }
    s.out
}

/// A quiet run of a sound, in seconds.
#[derive(Clone, Copy, Debug, Serialize, Deserialize, PartialEq)]
pub struct Run {
    pub at: f64,
    pub until: f64,
}
/// A sound's loudness (a value each `step` seconds: the root of its samples' mean square), its loudest, its quiet
/// runs, its length.
#[derive(Clone, Debug, Serialize)]
pub struct Sound {
    pub loud: Vec<f64>,
    pub step: f64,
    pub peak: f64,
    pub runs: Vec<Run>,
    pub length: f64,
}

/// The sound's loudness and its quiet runs — each run of at least `least` seconds under `under` of its loudest; its
/// lead-in and its tail among them (however short).
pub fn silences_of(pcm: &[f32], rate: f64, step: f64, least: f64, under: f64) -> Sound {
    // (a whole number of samples a value: its true length the step said back)
    let n = ((rate * step).round() as usize).max(1);
    let dt = n as f64 / rate;
    let length = pcm.len() as f64 / rate;
    let mut loud = vec![];
    let mut peak = 0f64;
    let mut i = 0;
    while i < pcm.len() {
        let end = (i + n).min(pcm.len());
        let s: f64 = pcm[i..end].iter().map(|&v| (v as f64) * (v as f64)).sum();
        let v = (s / (end - i) as f64).sqrt();
        loud.push(v);
        if v > peak {
            peak = v;
        }
        i += n;
    }
    let quiet: Vec<bool> = loud.iter().map(|&v| v < peak * under).collect();
    let mut runs = vec![];
    let mut i = 0;
    while i < quiet.len() {
        if !quiet[i] {
            i += 1;
            continue;
        }
        let mut j = i;
        while j < quiet.len() && quiet[j] {
            j += 1;
        }
        if i == 0 || j == quiet.len() || (j - i) as f64 * dt >= least {
            runs.push(Run { at: i as f64 * dt, until: if j == quiet.len() { length } else { j as f64 * dt } });
        }
        i = j;
    }
    Sound { loud, step: dt, peak, runs, length }
}

/// A shape of the track, from `at` to `until` seconds.
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
pub struct Shaped {
    pub shape: String,
    pub at: f64,
    pub until: f64,
}
/// The voice's own times: its lead-in, each codepoint of the IPA's, its tail (seconds).
#[derive(Clone, Debug, Deserialize)]
pub struct Times {
    pub lead: f64,
    pub each: Vec<f64>,
    pub tail: f64,
}
/// A sentence's track: its shapes, its units, its sound, how many of the text's pauses were found in the sound (of
/// how many), whether its times are the voice's.
#[derive(Clone, Debug, Serialize)]
pub struct Track {
    pub track: Vec<Shaped>,
    pub units: Vec<Unit>,
    pub sound: Sound,
    pub pauses: [usize; 2],
    pub timed: bool,
}

// (JS's Math.round(x * 1000) / 1000, as the page's track had it)
fn ms(x: f64) -> f64 {
    (x * 1000.0 + 0.5).floor() / 1000.0
}

// (a sound with no shape of its own takes the next sound's: an h is said with the mouth already at its vowel)
fn shape_at(units: &[Unit], i: usize) -> String {
    if let Some(s) = units[i].shape() {
        return s.into();
    }
    for u in &units[i + 1..] {
        if u.pause.is_some() {
            break;
        }
        if let Some(s) = u.shape() {
            return s.into();
        }
    }
    "sil".into()
}

/// The track of a sentence's sound: its IPA's units laid over its samples — on the voice's own times where they are
/// given and fit the IPA, else reckoned.
pub fn track_of(ipa: &str, pcm: &[f32], rate: f64, times: Option<&Times>) -> Track {
    let units = units_of(ipa);
    let sound = silences_of(pcm, rate, 0.01, 0.09, 0.045);
    let mut track: Vec<Shaped> = vec![];
    let mut put = |shape: &str, at: f64, until: f64| {
        if until > at {
            track.push(Shaped { shape: shape.into(), at: ms(at), until: ms(until) });
        }
    };
    // (the times by the IPA's codepoints in NFD, as the units are: a codepoint made two, its time the first's)
    let raw: Vec<char> = ipa.chars().collect();
    if let Some(times) = times
        && times.each.len() == raw.len()
    {
        let cp: Vec<f64> = raw.iter().enumerate().flat_map(|(k, c)| c.to_string().nfd().enumerate().map(move |(m, _)| if m == 0 { times.each[k] } else { 0.0 }).collect::<Vec<_>>()).collect();
        let at = |e: &Cp| match *e {
            Cp::At(k) => cp.get(k).copied().unwrap_or(0.0),
            Cp::Part(k, p) => cp.get(k).copied().unwrap_or(0.0) * p,
        };
        // (the lead-in and the tail shut)
        let mut t = times.lead;
        put("sil", 0.0, t);
        for (i, u) in units.iter().enumerate() {
            let d: f64 = u.cps.iter().map(at).sum();
            let shape = if u.pause.is_some() { "sil".to_string() } else { shape_at(&units, i) };
            put(&shape, t, t + d);
            t += d;
        }
        // (the tail to the sound's end: the voice's lengths are whole frames, the sound its samples)
        put("sil", t, sound.length);
        let marks = units.iter().filter(|u| u.pause.is_some()).count();
        return Track { track, units, sound, pauses: [marks, marks], timed: true };
    }
    // where speech begins and ends: after the lead-in, before the tail
    let first = match sound.runs.first() {
        Some(r) if r.at == 0.0 => r.until,
        _ => 0.0,
    };
    let last = match sound.runs.last() {
        Some(r) if r.until >= sound.length - 1e-6 && r.at > first => r.at,
        _ => sound.length,
    };
    // (the text's last marks are the tail's: its units end at its last sound)
    let mut end = units.len();
    while end > 0 && units[end - 1].pause.is_some() {
        end -= 1;
    }
    let marks: Vec<usize> = (0..end).filter(|&i| units[i].pause.is_some() && units[..i].iter().any(|x| x.pause.is_none())).collect();
    // the text's pauses laid on the sound's quiet runs. A span of units [from, to) over a span of the sound [at,
    // until): its longest quiet run is a pause of the text if a mark is reckoned near it (the marks' places by the
    // units' weights, fitted to the span) — then each side of it is a span of its own, its marks and its runs found
    // the same way. A quiet run with no mark near it is a quiet sound (a soft th, an f), not a pause; a mark with no
    // run is spoken through.
    let mut taken: BTreeMap<usize, Run> = BTreeMap::new();
    #[allow(clippy::too_many_arguments)]
    fn find(units: &[Unit], marks: &[usize], taken: &mut BTreeMap<usize, Run>, from: usize, to: usize, at: f64, until: f64, runs: Vec<Run>) {
        let mine: Vec<usize> = marks.iter().copied().filter(|&m| m >= from && m < to && !taken.contains_key(&m)).collect();
        if mine.is_empty() || runs.is_empty() {
            return;
        }
        let whole = units[from..to].iter().map(Unit::weight).sum::<f64>();
        let whole = if whole == 0.0 { 1e-6 } else { whole };
        let place = |m: usize| at + (units[from..m].iter().map(Unit::weight).sum::<f64>() / whole) * (until - at);
        let near = 0.3f64.max(0.22 * (until - at));
        let mut sorted = runs.clone();
        sorted.sort_by(|a, b| (b.until - b.at).partial_cmp(&(a.until - a.at)).unwrap_or(std::cmp::Ordering::Equal));
        for run in sorted {
            let mut best: Option<usize> = None;
            let mut far = f64::INFINITY;
            for &m in &mine {
                let d = (place(m) - (run.at + run.until) / 2.0).abs();
                if d < far {
                    far = d;
                    best = Some(m);
                }
            }
            let Some(best) = best else { continue };
            if far > near {
                continue;
            }
            taken.insert(best, run);
            find(units, marks, taken, from, best, at, run.at, runs.iter().copied().filter(|r| r.until <= run.at).collect());
            find(units, marks, taken, best + 1, to, run.until, until, runs.iter().copied().filter(|r| r.at >= run.until).collect());
            return;
        }
    }
    let inner: Vec<Run> = sound.runs.iter().copied().filter(|r| r.at > first && r.until < last).collect();
    find(&units, &marks, &mut taken, 0, end, first, last, inner);
    // each run of speech between the pauses found: its span, its units' shares of it by their weights
    put("sil", 0.0, first);
    let mut from = 0;
    let mut at = first;
    let lay = |put: &mut dyn FnMut(&str, f64, f64), from: usize, at: f64, to: usize, until: f64| {
        let whole = units[from..to].iter().map(Unit::weight).sum::<f64>();
        let whole = if whole == 0.0 { 1e-6 } else { whole };
        let mut t = at;
        for i in from..to {
            let u = &units[i];
            let d = (u.weight() / whole) * (until - at);
            let shape = if u.pause.is_some() { "sil".to_string() } else { shape_at(&units, i) };
            put(&shape, t, t + d);
            t += d;
        }
    };
    for (&m, run) in &taken {
        lay(&mut put, from, at, m, run.at);
        put("sil", run.at, run.until);
        from = m + 1;
        at = run.until;
    }
    lay(&mut put, from, at, end, last);
    put("sil", last, sound.length);
    let found = taken.len();
    Track { track, units, sound, pauses: [found, marks.len()], timed: false }
}

/// How open the mouth is at each step of a track (0 shut, 1 a vowel's, less a consonant's): what a check holds
/// against the sound's loudness.
pub fn openness(track: &[Shaped], step: f64, length: f64) -> Vec<f64> {
    let n = (length / step).ceil() as usize;
    let mut out = vec![0.0; n];
    for e in track {
        let v = if e.shape == "sil" {
            0.0
        } else if is_vowel_shape(&e.shape) {
            1.0
        } else if e.shape == "PP" {
            0.05
        } else {
            0.35
        };
        let a = ((e.at / step).floor().max(0.0)) as usize;
        let b = ((e.until / step).ceil() as usize).min(n);
        for o in out.iter_mut().take(b).skip(a) {
            *o = v;
        }
    }
    out
}

/// How far the mouth opens for the sound's loudness (0 to 1): shut in its silences whatever the track reckons, open
/// as the track's shape says once the sound is fairly loud.
pub fn gain_of(loud: f64, peak: f64) -> f64 {
    let p = if peak == 0.0 { 1.0 } else { peak };
    ((loud / p - 0.035) / 0.22).clamp(0.0, 1.0).powf(0.6)
}

// --- the page's: through the shim ---------------------------------------------------------------------------------

use wasm_bindgen::prelude::wasm_bindgen;

/// unitsOf(ipa): its units, as JSON.
#[wasm_bindgen(js_name = visemeUnits)]
pub fn viseme_units(ipa: &str) -> String {
    serde_json::to_string(&units_of(ipa)).unwrap_or_else(|_| "[]".into())
}
/// silencesOf(pcm, rate, step, least, under): the sound, as JSON.
#[wasm_bindgen(js_name = visemeSilences)]
pub fn viseme_silences(pcm: &[f32], rate: f64, step: f64, least: f64, under: f64) -> String {
    serde_json::to_string(&silences_of(pcm, rate, step, least, under)).unwrap_or_else(|_| "{}".into())
}
/// trackOf(ipa, pcm, rate, times): the track, as JSON (times: JSON or empty).
#[wasm_bindgen(js_name = visemeTrack)]
pub fn viseme_track(ipa: &str, pcm: &[f32], rate: f64, times: &str) -> String {
    let times: Option<Times> = if times.is_empty() { None } else { serde_json::from_str(times).ok() };
    serde_json::to_string(&track_of(ipa, pcm, rate, times.as_ref())).unwrap_or_else(|_| "{}".into())
}
/// openness(track, step, length): the mouth's opening at each step (the track as JSON).
#[wasm_bindgen(js_name = visemeOpenness)]
pub fn viseme_openness(track: &str, step: f64, length: f64) -> Vec<f64> {
    let track: Vec<Shaped> = serde_json::from_str(track).unwrap_or_default();
    openness(&track, step, length)
}
/// gainOf(loud, peak).
#[wasm_bindgen(js_name = visemeGain)]
pub fn viseme_gain(loud: f64, peak: f64) -> f64 {
    gain_of(loud, peak)
}

#[cfg(test)]
mod tests {
    use super::*;
    fn shapes(ipa: &str) -> String {
        units_of(ipa).iter().map(|u| if u.pause.is_some() { "pause".to_string() } else { u.shape().unwrap_or("-").to_string() }).collect::<Vec<_>>().join(" ")
    }

    #[test]
    fn an_affricate_is_one_sound() {
        assert_eq!(shapes("bˈɛntʃ"), "PP E nn CH");
        let u = units_of("dʒ");
        assert_eq!(u.len(), 1);
        assert_eq!(u[0].shape(), Some("CH"));
    }

    #[test]
    fn a_diphthong_is_two_shapes_the_second_shorter() {
        assert_eq!(shapes("maɪ"), "PP aa I");
        let u = units_of("maɪ");
        assert!(u[2].second && u[2].held < u[1].held);
    }

    #[test]
    fn a_long_stressed_vowel_is_held_longer() {
        assert!(units_of("ˈiː")[0].held.unwrap() > units_of("i")[0].held.unwrap() * 1.9);
        assert_eq!(units_of("tuː a").iter().filter(|u| u.second).count(), 0);
    }

    #[test]
    fn an_h_has_no_shape_and_marks_together_are_one_pause() {
        assert_eq!(shapes("həlˈəʊ, ðə"), "- E nn E U pause TH E");
        let u = units_of("a.!?");
        assert_eq!(u.len(), 2);
        assert!(u[1].pause.is_some());
    }

    #[test]
    fn kokoros_one_letter_diphthong_shares_its_codepoint() {
        let u = units_of("mA");
        assert_eq!(shapes("mA"), "PP E I");
        assert_eq!(u[1].cps, vec![Cp::Part(1, 0.6)]);
        assert_eq!(u[2].cps, vec![Cp::Part(1, 0.4)]);
    }

    #[test]
    fn every_codepoint_is_one_units() {
        let ipa = "həlˈəʊ, aɪɐm";
        let n = ipa.nfd().count();
        let mut seen: Vec<usize> = units_of(ipa).iter().flat_map(|u| u.cps.iter().map(|c| match c { Cp::At(k) | Cp::Part(k, _) => *k })).collect();
        seen.sort();
        seen.dedup();
        assert_eq!(seen, (0..n).collect::<Vec<_>>());
    }

    #[test]
    fn silences_find_the_lead_in_and_the_tail() {
        let rate = 1000.0;
        let mut pcm = vec![0f32; 100];
        pcm.extend(std::iter::repeat_n(0.5f32, 300));
        pcm.extend(vec![0f32; 100]);
        let s = silences_of(&pcm, rate, 0.01, 0.09, 0.045);
        assert_eq!(s.runs.first().unwrap().at, 0.0);
        assert!((s.runs.first().unwrap().until - 0.1).abs() < 1e-9);
        assert!((s.runs.last().unwrap().until - s.length).abs() < 1e-9);
    }

    #[test]
    fn a_timed_track_is_the_voices_and_whole() {
        let ipa = "mɑ";
        let times = Times { lead: 0.1, each: vec![0.05, 0.1], tail: 0.05 };
        let pcm = vec![0.1f32; 300];
        let t = track_of(ipa, &pcm, 1000.0, Some(&times));
        assert!(t.timed);
        assert_eq!(t.track.first().unwrap().shape, "sil");
        assert_eq!(t.track[1], Shaped { shape: "PP".into(), at: 0.1, until: 0.15 });
        assert_eq!(t.track[2], Shaped { shape: "aa".into(), at: 0.15, until: 0.25 });
        assert!((t.track.last().unwrap().until - 0.3).abs() < 1e-9);
    }

    #[test]
    fn the_gain_is_shut_when_quiet_and_open_when_loud() {
        assert_eq!(gain_of(0.0, 1.0), 0.0);
        assert_eq!(gain_of(1.0, 1.0), 1.0);
    }
}
