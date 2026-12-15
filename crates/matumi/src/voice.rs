//! The voice's and the ear's own reckonings in the page. Her voice: a run of sentences one track — the next one's
//! shapes added to it where its sound starts, its loudness laid in beside the last's — a new run once the last has
//! ended, and how far her mouth opens at a time of it (the sound's loudness there). Her ear: shut while she speaks or
//! her brain works, and a moment after (a room's echo of her voice). The sound, its clock, the workers and the
//! microphone are the page's.

use serde_json::{Value, json};
use wasm_bindgen::prelude::*;

use crate::visemes::gain_of;

/// Math.round's: halves up.
fn js_round(x: f64) -> f64 {
    let f = x.floor();
    if x - f >= 0.5 { f + 1.0 } else { f }
}

struct Run {
    origin: f64,
    loud: Vec<f64>,
    peak: f64,
    step: f64,
    ends_at: f64,
}

/// Her voice's runs: one at a time.
#[wasm_bindgen]
#[derive(Default)]
pub struct Runs {
    run: Option<Run>,
}

impl Runs {
    /// A sentence's sound placed: started at `start_at`, ending at `ends_at`, now `now` (the sound's clock); its track,
    /// its loudness each `step` seconds and its peak. Says whether it began a run (its track the run's first, to be
    /// spoken on the run's own clock) and the shapes to add to the run's track (where its sound starts in it).
    pub fn place(&mut self, now: f64, start_at: f64, ends_at: f64, track: &[Value], loud: &[f64], peak: f64, step: f64) -> (bool, Vec<Value>) {
        let fresh = self.run.as_ref().is_none_or(|r| now >= r.ends_at);
        let shapes: Vec<Value> = if fresh {
            self.run = Some(Run { origin: start_at, loud: vec![], peak, step, ends_at });
            track.to_vec()
        } else {
            let r = self.run.as_mut().unwrap();
            let by = start_at - r.origin;
            r.peak = f64::max(r.peak, peak);
            track
                .iter()
                .map(|e| json!({ "shape": e["shape"], "at": e["at"].as_f64().unwrap_or(f64::NAN) + by, "until": e["until"].as_f64().unwrap_or(f64::NAN) + by }))
                .collect()
        };
        let r = self.run.as_mut().unwrap();
        let from = js_round((start_at - r.origin) / r.step);
        if from.is_finite() && from >= 0.0 {
            let from = from as usize;
            if r.loud.len() < from + loud.len() {
                r.loud.resize(from + loud.len(), 0.0);
            }
            r.loud[from..from + loud.len()].copy_from_slice(loud);
        }
        r.ends_at = ends_at;
        (fresh, shapes)
    }
    /// How far her mouth opens at t (seconds from the run's start): the sound's loudness there, against its peak.
    pub fn open_at(&self, t: f64) -> f64 {
        let Some(r) = &self.run else { return gain_of(0.0, 0.0) };
        let i = js_round(t / r.step);
        let v = if i.is_finite() && i >= 0.0 { r.loud.get(i as usize).copied().unwrap_or(0.0) } else { 0.0 };
        gain_of(v, r.peak)
    }
}

#[wasm_bindgen]
impl Runs {
    #[wasm_bindgen(constructor)]
    pub fn new() -> Runs {
        Runs::default()
    }
    /// A sentence's sound placed (its track JSON, its loudness): JSON { fresh, shapes }.
    #[allow(clippy::too_many_arguments)]
    #[wasm_bindgen(js_name = place)]
    pub fn place_js(&mut self, now: f64, start_at: f64, ends_at: f64, track: &str, loud: &[f64], peak: f64, step: f64) -> String {
        let t: Vec<Value> = serde_json::from_str(track).unwrap_or_default();
        let (fresh, shapes) = self.place(now, start_at, ends_at, &t, loud, peak, step);
        json!({ "fresh": fresh, "shapes": shapes }).to_string()
    }
    /// The run's origin (where its clock starts), or nothing.
    #[wasm_bindgen(getter)]
    pub fn origin(&self) -> Option<f64> {
        self.run.as_ref().map(|r| r.origin)
    }
    #[wasm_bindgen(js_name = openAt)]
    pub fn open_at_js(&self, t: f64) -> f64 {
        self.open_at(t)
    }
    /// The run ended (what is said is stopped).
    pub fn stop(&mut self) {
        self.run = None;
    }
}

/// Her ear's gate: shut while she must not be heard (`shut`), and `after` ms past it.
#[wasm_bindgen]
pub struct Gate {
    until: f64,
    open: bool,
    after: f64,
}
#[wasm_bindgen]
impl Gate {
    #[wasm_bindgen(constructor)]
    pub fn new(after: f64) -> Gate {
        Gate { until: 0.0, open: true, after }
    }
    /// At `now` (ms), she must not be heard (`shut`) or may: whether the ear is open, where that has changed.
    pub fn tick(&mut self, now: f64, shut: bool) -> Option<bool> {
        if shut {
            self.until = now + self.after;
        }
        let open = now >= self.until;
        if open == self.open {
            return None;
        }
        self.open = open;
        Some(open)
    }
    #[wasm_bindgen(getter)]
    pub fn open(&self) -> bool {
        self.open
    }
    /// Opened again (listening begun).
    pub fn reset(&mut self) {
        self.until = 0.0;
        self.open = true;
    }
}

/// A voice's short name, as its chip says it: "en_US-ljspeech-high" is "ljspeech", "af_heart" itself.
pub fn voice_label(voice: &str) -> String {
    // (its language's tag and a dash first, if it begins so: letters small, "_", letters large, "-")
    let b = voice.as_bytes();
    let mut i = 0;
    while i < b.len() && b[i].is_ascii_lowercase() {
        i += 1;
    }
    let mut rest = voice;
    if i > 0 && i < b.len() && b[i] == b'_' {
        let mut j = i + 1;
        while j < b.len() && b[j].is_ascii_uppercase() {
            j += 1;
        }
        if j > i + 1 && j < b.len() && b[j] == b'-' {
            rest = &voice[j + 1..];
        }
    }
    rest.split('-').next().unwrap_or("").to_string()
}
#[wasm_bindgen(js_name = voiceLabel)]
pub fn voice_label_js(voice: &str) -> String {
    voice_label(voice)
}

/// The voice's own times of a sentence it read: each frame held `hop` samples at `rate`; the frames a lead-in, each
/// phoneme the model knows its `step` frames (Piper's each followed by a pad), then a tail. { lead, each, tail } —
/// each codepoint of the IPA its own (one the model has no id for: none) — or nothing where the frames do not fit
/// the IPA.
pub fn times_of(frames: &[f64], hop: f64, rate: f64, ipa: &str, known: &std::collections::HashSet<String>, step: usize) -> Option<Value> {
    let held: Vec<f64> = frames.iter().map(|f| (f * hop) / rate).collect();
    let cps: Vec<String> = ipa.chars().map(|c| c.to_string()).collect();
    let n = cps.iter().filter(|c| known.contains(*c)).count();
    if held.len() != 2 + step * n {
        return None;
    }
    let mut j = 1;
    let each: Vec<f64> = cps
        .iter()
        .map(|c| {
            if !known.contains(c) {
                return 0.0;
            }
            let mut d = 0.0;
            for _ in 0..step {
                d += held[j];
                j += 1;
            }
            d
        })
        .collect();
    Some(json!({ "lead": held[0], "each": each, "tail": held[held.len() - 1] }))
}

/// A sentence's samples never past full scale: one whose peak would crack turned down to 95% of it.
pub fn limit(pcm: &mut [f32]) {
    let mut peak = 0.0f64;
    for &v in pcm.iter() {
        let v = (v as f64).abs();
        if v > peak {
            peak = v;
        }
    }
    if peak > 0.95 {
        let k = 0.95 / peak;
        for v in pcm.iter_mut() {
            *v = (*v as f64 * k) as f32;
        }
    }
}

/// A voice's reading of its sentences' times: the phonemes it has ids for, and how many frames each holds.
#[wasm_bindgen]
pub struct Timing {
    known: std::collections::HashSet<String>,
    step: usize,
}
#[wasm_bindgen]
impl Timing {
    /// The phonemes it knows (JSON, a list), the frames each holds.
    #[wasm_bindgen(constructor)]
    pub fn new(known: &str, step: usize) -> Timing {
        Timing { known: serde_json::from_str::<Vec<String>>(known).unwrap_or_default().into_iter().collect(), step }
    }
    /// A sentence's times (JSON { lead, each, tail }, or "null").
    pub fn times(&self, frames: &[f64], hop: f64, rate: f64, ipa: &str) -> String {
        times_of(frames, hop, rate, ipa, &self.known, self.step).unwrap_or(Value::Null).to_string()
    }
}
#[wasm_bindgen(js_name = voiceLimit)]
pub fn limit_js(pcm: &mut [f32]) {
    limit(pcm);
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_run_of_sentences_one_track() {
        let mut r = Runs::new();
        let t = vec![json!({ "shape": "aa", "at": 0.0, "until": 0.2 })];
        let (fresh, s) = r.place(0.0, 0.06, 1.06, &t, &[0.5, 1.0], 1.0, 0.01);
        assert!(fresh && s[0]["at"] == 0.0);
        let (fresh, s) = r.place(0.5, 1.06, 2.0, &t, &[0.25], 0.8, 0.01);
        assert!(!fresh && (s[0]["at"].as_f64().unwrap() - 1.0).abs() < 1e-12);
        assert_eq!(r.open_at(1.0), gain_of(0.25, 1.0));
        assert_eq!(r.open_at(0.5), gain_of(0.0, 1.0));
        assert!(r.place(3.0, 3.06, 4.0, &t, &[], 1.0, 0.01).0);
    }

    #[test]
    fn the_gate_shuts_and_opens_after() {
        let mut g = Gate::new(350.0);
        assert_eq!(g.tick(0.0, false), None);
        assert_eq!(g.tick(100.0, true), Some(false));
        assert_eq!(g.tick(300.0, false), None);
        assert_eq!(g.tick(450.0, false), Some(true));
    }

    #[test]
    fn a_sentences_times_and_its_peak() {
        let known: std::collections::HashSet<String> = ["h", "ə"].iter().map(|s| s.to_string()).collect();
        let t = times_of(&[2.0, 4.0, 1.0, 3.0, 1.0, 6.0], 300.0, 24000.0, "hə,", &known, 2).unwrap();
        assert_eq!(t["lead"], 0.025);
        assert_eq!(t["each"], json!([0.0625, 0.05, 0.0]));
        assert!(times_of(&[1.0, 1.0], 300.0, 24000.0, "hə", &known, 2).is_none());
        let mut pcm = [0.5f32, -1.9, 0.2];
        limit(&mut pcm);
        assert!((pcm[1] + 0.95).abs() < 1e-6);
    }

    #[test]
    fn a_voice_by_its_short_name() {
        assert_eq!(voice_label("en_US-ljspeech-high"), "ljspeech");
        assert_eq!(voice_label("af_heart"), "af_heart");
        assert_eq!(voice_label("en_GB-alba-medium"), "alba");
    }
}
