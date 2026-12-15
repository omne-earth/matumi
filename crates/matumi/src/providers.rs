//! The brains a visitor may give a key for, and how each is asked: one way in (a chat's request — messages, the
//! tools, how hard to think — as the brain makes it) and one way out (its message — words, calls — why it ended,
//! and what it used, as the service itself counted it), whichever service answers. What is the network's — the
//! request sent, its answer's bytes read, a wait — is the shim's; what a request is and what its answer says is here.
//!   subq       SubQ Savant, through its Chat Completions API: the request as it is (another service's own blocks of
//!              an earlier answer left out)
//!   anthropic  Claude, through its Messages API: the request turned into its shape and its answer turned back (its
//!              thinking kept as it gave it, and given back with the calls' answers, as it asks)

use serde_json::{Map, Value, json};
use wasm_bindgen::prelude::*;

/// The providers: each its name, its model, where its key is kept, how hard it may be asked to think (least first),
/// how much it holds where that is known.
pub fn providers() -> Value {
    json!({
        "subq": { "name": "SubQ", "model": "subq-savant-1.4", "secret": "SUBQ_API_KEY", "store": "matumi.subq-key", "efforts": ["minimal", "low", "medium", "high", "xhigh", "max"],
            // (its models' list says no size: the 4M tokens its makers say of Savant)
            "window": 4_000_000 },
        "anthropic": { "name": "Anthropic", "model": "claude-fable-5-2", "secret": "ANTHROPIC_API_KEY", "store": "matumi.anthropic-key", "efforts": ["low", "medium", "high", "xhigh", "max"], "window": null },
    })
}

fn s(v: &Value) -> &str {
    v.as_str().unwrap_or("")
}

/// What a service said went wrong, said plainly: the visitor's to mend (its key, its organization's settings), or to
/// wait out. Its own words kept where it gave them.
pub fn refusal(name: &str, status: u16, text: &str) -> String {
    let why = serde_json::from_str::<Value>(text).ok().map(|j| j["error"]["message"].as_str().or(j["message"].as_str()).unwrap_or("").to_string()).unwrap_or_default();
    if status == 401 || status == 403 {
        return if why.to_lowercase().contains("cors") { format!("{name} does not take this key from a web page: {why}") } else { format!("{name} did not take the key: check it (the key above){}", if why.is_empty() { String::new() } else { format!(" — {why}") }) };
    }
    if status == 429 || status == 529 {
        return format!("{name} is busy: try again in a minute");
    }
    let said = if why.is_empty() { text } else { why.as_str() };
    format!("{name} answered {status}{}", if said.is_empty() { String::new() } else { format!(": {}", said.chars().take(300).collect::<String>()) })
}

/// A chat's messages as the Messages API takes them: the system's text apart; an assistant's message its blocks (as
/// it gave them, when it did: its thinking with its calls); a tool's answer a tool_result in a user's message, a
/// picture an image — one message a role's run, the tools' answers first in it.
pub fn to_anthropic(messages: &[Value]) -> Value {
    let system = messages.iter().filter(|m| m["role"] == "system").map(|m| s(&m["content"]).to_string()).collect::<Vec<_>>().join("\n\n");
    let mut out: Vec<Value> = vec![];
    let mut push = |role: &str, blocks: Vec<Value>| {
        if let Some(last) = out.last_mut()
            && last["role"] == role
        {
            last["content"].as_array_mut().unwrap().extend(blocks);
        } else {
            out.push(json!({ "role": role, "content": blocks }));
        }
    };
    for m in messages {
        match s(&m["role"]) {
            "system" => {}
            "assistant" => {
                let blocks: Vec<Value> = match m["blocks"].as_array() {
                    Some(b) => b.clone(),
                    None => {
                        let mut b = vec![];
                        if let Some(c) = m["content"].as_str().filter(|c| !c.is_empty()) {
                            b.push(json!({ "type": "text", "text": c }));
                        }
                        for c in m["tool_calls"].as_array().into_iter().flatten() {
                            let input: Value = serde_json::from_str(c["function"]["arguments"].as_str().filter(|a| !a.is_empty()).unwrap_or("{}")).unwrap_or(json!({}));
                            b.push(json!({ "type": "tool_use", "id": c["id"], "name": c["function"]["name"], "input": input }));
                        }
                        b
                    }
                };
                if !blocks.is_empty() {
                    push("assistant", blocks);
                }
            }
            "tool" => {
                let content = match &m["content"] {
                    Value::Null => String::new(),
                    Value::String(t) => t.clone(),
                    v => v.to_string(),
                };
                push("user", vec![json!({ "type": "tool_result", "tool_use_id": m["tool_call_id"], "content": content })]);
            }
            _ => {
                let blocks = match &m["content"] {
                    Value::String(t) => vec![json!({ "type": "text", "text": t })],
                    Value::Array(parts) => parts
                        .iter()
                        .map(|p| {
                            if s(&p["type"]) != "image_url" {
                                return json!({ "type": "text", "text": s(&p["text"]) });
                            }
                            let url = s(&p["image_url"]["url"]);
                            match url.strip_prefix("data:").and_then(|r| r.split_once(";base64,")) {
                                Some((media, data)) if !media.contains(';') && !data.is_empty() => json!({ "type": "image", "source": { "type": "base64", "media_type": media, "data": data } }),
                                _ => json!({ "type": "text", "text": "(a picture that could not be read)" }),
                            }
                        })
                        .collect(),
                    _ => vec![],
                };
                push("user", blocks);
            }
        }
    }
    // (a tool's answers come first in the message that carries them)
    for m in out.iter_mut().filter(|m| m["role"] == "user") {
        if let Some(c) = m["content"].as_array_mut() {
            c.sort_by_key(|b| b["type"] != "tool_result");
        }
    }
    json!({ "system": system, "messages": out })
}

/// A chat's request as SubQ takes it: as it is, its model said, another service's blocks of an earlier answer left out.
pub fn subq_request(body: &Value, model: &str) -> Value {
    let mut o = body.as_object().cloned().unwrap_or_default();
    o.insert("model".into(), json!(model));
    let messages: Vec<Value> = body["messages"]
        .as_array()
        .into_iter()
        .flatten()
        .map(|m| {
            let mut m = m.as_object().cloned().unwrap_or_default();
            m.remove("blocks");
            Value::Object(m)
        })
        .collect();
    o.insert("messages".into(), Value::Array(messages));
    Value::Object(o)
}

/// A chat's request as Anthropic's Messages API takes it — its cache: the prompt's fixed head (the tools, the
/// system's text) and the conversation up to here, each marked.
pub fn anthropic_request(body: &Value, model: &str) -> Value {
    let a = to_anthropic(body["messages"].as_array().map(|v| v.as_slice()).unwrap_or(&[]));
    let mut messages = a["messages"].as_array().cloned().unwrap_or_default();
    if let Some(last) = messages.last_mut()
        && let Some(blocks) = last["content"].as_array_mut()
        && let Some(b) = blocks.last_mut()
    {
        b["cache_control"] = json!({ "type": "ephemeral" });
    }
    let mut r = Map::new();
    r.insert("model".into(), json!(model));
    r.insert("max_tokens".into(), json!(body["max_tokens"].as_f64().unwrap_or(32000.0).min(64000.0) as u64));
    r.insert("stream".into(), json!(true));
    r.insert("system".into(), json!([{ "type": "text", "text": a["system"], "cache_control": { "type": "ephemeral" } }]));
    r.insert("messages".into(), Value::Array(messages));
    r.insert("tools".into(), Value::Array(body["tools"].as_array().into_iter().flatten().map(|t| json!({ "name": t["function"]["name"], "description": t["function"]["description"], "input_schema": t["function"]["parameters"] })).collect()));
    if let Some(e) = body["reasoning_effort"].as_str().filter(|e| !e.is_empty()) {
        r.insert("output_config".into(), json!({ "effort": e }));
    }
    Value::Object(r)
}

/// A streamed answer read as it comes — its server-sent events, a chunk of text at a time — and given whole at its
/// end, as one not streamed would be: a Chat Completions answer (SubQ), or a Messages API answer turned back (Anthropic).
#[wasm_bindgen]
pub struct Stream {
    anthropic: bool,
    buf: String,
    // (a Chat Completions answer's)
    content: String,
    calls: Vec<Value>,
    finish: Option<String>,
    usage: Value,
    // (a Messages API answer's)
    blocks: Vec<Option<Value>>,
    partial: Vec<String>,
    stop: Option<String>,
    said: String,
    failed: Option<String>,
    au: [f64; 5], // input, made, read, out, thinking
}

impl Stream {
    fn event(&mut self, j: Value) -> bool {
        let mut heard = false;
        if !self.anthropic {
            if j["usage"].is_object() {
                self.usage = j["usage"].clone();
            }
            let ch = &j["choices"][0];
            if ch.is_null() {
                return false;
            }
            let d = &ch["delta"];
            if let Some(c) = d["content"].as_str().filter(|c| !c.is_empty()) {
                self.content.push_str(c);
                heard = true;
            }
            for tc in d["tool_calls"].as_array().into_iter().flatten() {
                let i = tc["index"].as_u64().unwrap_or(0) as usize;
                while self.calls.len() <= i {
                    self.calls.push(json!({ "id": "", "type": "function", "function": { "name": "", "arguments": "" } }));
                }
                let t = &mut self.calls[i];
                if let Some(id) = tc["id"].as_str().filter(|x| !x.is_empty()) {
                    t["id"] = json!(id);
                }
                if let Some(n) = tc["function"]["name"].as_str().filter(|x| !x.is_empty())
                    && s(&t["function"]["name"]).is_empty()
                {
                    t["function"]["name"] = json!(n);
                }
                if let Some(a) = tc["function"]["arguments"].as_str().filter(|x| !x.is_empty()) {
                    let was = s(&t["function"]["arguments"]).to_string();
                    t["function"]["arguments"] = json!(was + a);
                }
            }
            if let Some(f) = ch["finish_reason"].as_str() {
                self.finish = Some(f.to_string());
            }
            return heard;
        }
        let f = |v: &Value| v.as_f64();
        match s(&j["type"]) {
            "message_start" => {
                let u = &j["message"]["usage"];
                self.au[0] = f(&u["input_tokens"]).unwrap_or(0.0);
                self.au[1] = f(&u["cache_creation_input_tokens"]).unwrap_or(0.0);
                self.au[2] = f(&u["cache_read_input_tokens"]).unwrap_or(0.0);
            }
            "content_block_start" => {
                let i = j["index"].as_u64().unwrap_or(0) as usize;
                while self.blocks.len() <= i {
                    self.blocks.push(None);
                    self.partial.push(String::new());
                }
                self.blocks[i] = Some(j["content_block"].clone());
                self.partial[i] = String::new();
            }
            "content_block_delta" => {
                let i = j["index"].as_u64().unwrap_or(0) as usize;
                let d = &j["delta"];
                let Some(Some(b)) = self.blocks.get_mut(i) else { return false };
                let add = |b: &mut Value, k: &str, x: &str| {
                    let was = b[k].as_str().unwrap_or("").to_string();
                    b[k] = json!(was + x);
                };
                match s(&d["type"]) {
                    "text_delta" => {
                        add(b, "text", s(&d["text"]));
                        self.said.push_str(s(&d["text"]));
                        heard = true;
                    }
                    "input_json_delta" => self.partial[i].push_str(s(&d["partial_json"])),
                    "thinking_delta" => add(b, "thinking", s(&d["thinking"])),
                    "signature_delta" => add(b, "signature", s(&d["signature"])),
                    _ => {}
                }
            }
            "content_block_stop" => {
                let i = j["index"].as_u64().unwrap_or(0) as usize;
                let partial = self.partial.get(i).cloned().unwrap_or_default();
                if let Some(Some(b)) = self.blocks.get_mut(i)
                    && b["type"] == "tool_use"
                {
                    b["input"] = if partial.is_empty() { if b["input"].is_null() { json!({}) } else { b["input"].clone() } } else { serde_json::from_str(&partial).unwrap_or_else(|_| json!({ "unread": partial })) };
                }
            }
            "message_delta" => {
                if let Some(r) = j["delta"]["stop_reason"].as_str() {
                    self.stop = Some(r.to_string());
                }
                let u = &j["usage"];
                if let Some(x) = f(&u["output_tokens"]) {
                    self.au[3] = x;
                }
                if let Some(x) = f(&u["output_tokens_details"]["thinking_tokens"]) {
                    self.au[4] = x;
                }
                if let Some(x) = f(&u["input_tokens"]) {
                    self.au[0] = x;
                }
                if let Some(x) = f(&u["cache_read_input_tokens"]) {
                    self.au[2] = x;
                }
                if let Some(x) = f(&u["cache_creation_input_tokens"]) {
                    self.au[1] = x;
                }
            }
            "error" => self.failed = Some(j["error"]["message"].as_str().unwrap_or("an error").to_string()),
            _ => {}
        }
        heard
    }
    fn words(&self) -> &str {
        if self.anthropic { &self.said } else { &self.content }
    }
}

fn num(x: f64) -> Value {
    if x.fract() == 0.0 && x.abs() < 9e15 { json!(x as i64) } else { json!(x) }
}

#[wasm_bindgen]
impl Stream {
    /// A stream to read: "anthropic" (Messages API's events), else Chat Completions'.
    #[wasm_bindgen(constructor)]
    pub fn new(kind: &str) -> Stream {
        Stream { anthropic: kind == "anthropic", buf: String::new(), content: String::new(), calls: vec![], finish: None, usage: json!({}), blocks: vec![], partial: vec![], stop: None, said: String::new(), failed: None, au: [0.0; 5] }
    }
    /// The next of its text: each whole line of it read (an event's data, JSON); the words so far, where more came —
    /// else nothing. Throws where an event's data is not JSON.
    pub fn push(&mut self, chunk: &str) -> Result<Option<String>, JsValue> {
        self.buf.push_str(chunk);
        let mut heard = false;
        while let Some(i) = self.buf.find('\n') {
            let line = self.buf[..i].trim().to_string();
            self.buf.drain(..=i);
            let Some(data) = line.strip_prefix("data:") else { continue };
            let data = data.trim();
            if data.is_empty() || data == "[DONE]" {
                continue;
            }
            let j: Value = serde_json::from_str(data).map_err(|e| JsValue::from_str(&e.to_string()))?;
            heard |= self.event(j);
        }
        Ok(if heard { Some(self.words().to_string()) } else { None })
    }
    /// What went wrong, where the service said so in its stream.
    #[wasm_bindgen(getter)]
    pub fn failed(&self) -> Option<String> {
        self.failed.clone()
    }
    /// The answer whole (JSON): { choices: [{ message, finish_reason }], usage, counted }.
    pub fn answer(&self) -> String {
        if !self.anthropic {
            let mut message = Map::new();
            message.insert("role".into(), json!("assistant"));
            message.insert("content".into(), if self.content.is_empty() { Value::Null } else { json!(self.content) });
            if !self.calls.is_empty() {
                message.insert("tool_calls".into(), Value::Array(self.calls.clone()));
            }
            let u = &self.usage;
            let g = |v: &Value| v.as_f64().unwrap_or(0.0);
            // (what the service counted: the prompt, how much of it its cache gave, the thinking, the answer — and all it now holds)
            let counted = json!({ "prompt": num(g(&u["prompt_tokens"])), "cached": num(g(&u["prompt_tokens_details"]["cached_tokens"])), "reasoning": num(g(&u["completion_tokens_details"]["reasoning_tokens"])),
                "out": num(g(&u["completion_tokens"])), "held": if u["prompt_tokens"].is_null() { Value::Null } else { num(g(&u["prompt_tokens"]) + g(&u["completion_tokens"])) } });
            return json!({ "choices": [{ "message": message, "finish_reason": self.finish }], "usage": self.usage, "counted": counted }).to_string();
        }
        let kept: Vec<Value> = self.blocks.iter().flatten().cloned().collect();
        let calls: Vec<Value> = kept.iter().filter(|b| b["type"] == "tool_use").map(|b| json!({ "id": b["id"], "type": "function", "function": { "name": b["name"], "arguments": if b["input"].is_null() { "{}".to_string() } else { b["input"].to_string() } } })).collect();
        let words: String = kept.iter().filter(|b| b["type"] == "text").map(|b| s(&b["text"]).to_string()).collect();
        let mut message = Map::new();
        message.insert("role".into(), json!("assistant"));
        message.insert("content".into(), if words.is_empty() { Value::Null } else { json!(words) });
        if !calls.is_empty() {
            message.insert("tool_calls".into(), Value::Array(calls));
        }
        message.insert("blocks".into(), Value::Array(kept));
        let prompt = self.au[0] + self.au[1] + self.au[2];
        let finish = match self.stop.as_deref() {
            Some("max_tokens") => "length",
            Some("tool_use") => "tool_calls",
            _ => "stop",
        };
        json!({ "choices": [{ "message": message, "finish_reason": finish }],
            "counted": { "prompt": num(prompt), "cached": num(self.au[2]), "reasoning": num(self.au[4]), "out": num(self.au[3]), "held": num(prompt + self.au[3]) } }).to_string()
    }
}

// --- the shim's -----------------------------------------------------------------------------------------------------

#[wasm_bindgen(js_name = providersJson)]
pub fn providers_json() -> String {
    providers().to_string()
}
#[wasm_bindgen(js_name = refusalOf)]
pub fn refusal_js(name: &str, status: u16, text: &str) -> String {
    refusal(name, status, text)
}
/// toAnthropic(messages): JSON in, JSON out.
#[wasm_bindgen(js_name = toAnthropic)]
pub fn to_anthropic_js(messages: &str) -> String {
    let m: Value = serde_json::from_str(messages).unwrap_or(json!([]));
    to_anthropic(m.as_array().map(|v| v.as_slice()).unwrap_or(&[])).to_string()
}
/// A chat's request (JSON) as a provider takes it (JSON): "subq" or "anthropic".
#[wasm_bindgen(js_name = requestOf)]
pub fn request_of(provider: &str, body: &str, model: &str) -> String {
    let b: Value = serde_json::from_str(body).unwrap_or(json!({}));
    if provider == "anthropic" { anthropic_request(&b, model) } else { subq_request(&b, model) }.to_string()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_conversation_as_the_messages_api_takes_it() {
        let m = vec![
            json!({ "role": "system", "content": "be kind" }),
            json!({ "role": "user", "content": "hi" }),
            json!({ "role": "assistant", "content": "a bench", "tool_calls": [{ "id": "c1", "type": "function", "function": { "name": "do", "arguments": "{\"x\":1}" } }] }),
            json!({ "role": "tool", "tool_call_id": "c1", "content": "applied" }),
            json!({ "role": "user", "content": [{ "type": "text", "text": "look" }, { "type": "image_url", "image_url": { "url": "data:image/png;base64,AAAA" } }] }),
        ];
        let a = to_anthropic(&m);
        assert_eq!(a["system"], "be kind");
        let roles: Vec<&str> = a["messages"].as_array().unwrap().iter().map(|x| x["role"].as_str().unwrap()).collect();
        assert_eq!(roles, ["user", "assistant", "user"]);
        let last = &a["messages"][2]["content"];
        assert_eq!(last[0]["type"], "tool_result");
        assert_eq!(last[2]["type"], "image");
        assert_eq!(a["messages"][1]["content"][1]["input"]["x"], 1);
    }

    #[test]
    fn a_chat_stream_is_read_whole() {
        let mut st = Stream::new("chat");
        let w = st.push("data: {\"choices\":[{\"delta\":{\"content\":\"Hel\"}}]}\n\ndata: {\"choices\":[{\"delta\":{\"content\":\"lo\"}}]}\n").unwrap();
        assert_eq!(w.as_deref(), Some("Hello"));
        st.push("data: {\"choices\":[{\"delta\":{\"tool_calls\":[{\"index\":0,\"id\":\"c\",\"function\":{\"name\":\"do\",\"arguments\":\"{\\\"a\\\"\"}}]}}]}\n").unwrap();
        st.push("data: {\"choices\":[{\"delta\":{\"tool_calls\":[{\"index\":0,\"function\":{\"arguments\":\":1}\"}}]},\"finish_reason\":\"tool_calls\"}],\"usage\":{\"prompt_tokens\":10,\"completion_tokens\":2}}\ndata: [DONE]\n").unwrap();
        let a: Value = serde_json::from_str(&st.answer()).unwrap();
        assert_eq!(a["choices"][0]["message"]["content"], "Hello");
        assert_eq!(a["choices"][0]["message"]["tool_calls"][0]["function"]["arguments"], "{\"a\":1}");
        assert_eq!(a["choices"][0]["finish_reason"], "tool_calls");
        assert_eq!(a["counted"]["held"], 12);
    }

    #[test]
    fn a_messages_stream_is_turned_back() {
        let mut st = Stream::new("anthropic");
        let ev = |j: Value| format!("event: x\ndata: {j}\n\n");
        let mut text = String::new();
        text += &ev(json!({ "type": "message_start", "message": { "usage": { "input_tokens": 5, "cache_read_input_tokens": 100 } } }));
        text += &ev(json!({ "type": "content_block_start", "index": 0, "content_block": { "type": "text", "text": "" } }));
        text += &ev(json!({ "type": "content_block_delta", "index": 0, "delta": { "type": "text_delta", "text": "Hi" } }));
        text += &ev(json!({ "type": "content_block_start", "index": 1, "content_block": { "type": "tool_use", "id": "t", "name": "do", "input": {} } }));
        text += &ev(json!({ "type": "content_block_delta", "index": 1, "delta": { "type": "input_json_delta", "partial_json": "{\"v\":" } }));
        text += &ev(json!({ "type": "content_block_delta", "index": 1, "delta": { "type": "input_json_delta", "partial_json": "2}" } }));
        text += &ev(json!({ "type": "content_block_stop", "index": 1 }));
        text += &ev(json!({ "type": "message_delta", "delta": { "stop_reason": "tool_use" }, "usage": { "output_tokens": 7 } }));
        assert_eq!(st.push(&text).unwrap().as_deref(), Some("Hi"));
        let a: Value = serde_json::from_str(&st.answer()).unwrap();
        assert_eq!(a["choices"][0]["finish_reason"], "tool_calls");
        assert_eq!(a["choices"][0]["message"]["tool_calls"][0]["function"]["arguments"], "{\"v\":2}");
        assert_eq!(a["counted"]["prompt"], 105);
        assert_eq!(a["counted"]["held"], 112);
    }

    #[test]
    fn a_refusal_is_said_plainly() {
        assert_eq!(refusal("SubQ", 401, "{\"error\":{\"message\":\"bad key\"}}"), "SubQ did not take the key: check it (the key above) — bad key");
        assert_eq!(refusal("SubQ", 429, ""), "SubQ is busy: try again in a minute");
        assert_eq!(refusal("X", 500, "oops"), "X answered 500: oops");
    }

    #[test]
    fn a_request_is_shaped_for_its_provider() {
        let body = json!({ "messages": [{ "role": "system", "content": "s" }, { "role": "user", "content": "u" }, { "role": "assistant", "content": "a", "blocks": [{ "type": "text", "text": "a" }] }], "tools": [{ "type": "function", "function": { "name": "do", "description": "d", "parameters": {} } }], "max_tokens": 64000, "reasoning_effort": "medium" });
        let q = subq_request(&body, "m");
        assert!(q["messages"][2].get("blocks").is_none());
        assert_eq!(q["model"], "m");
        let a = anthropic_request(&body, "c");
        assert_eq!(a["system"][0]["cache_control"]["type"], "ephemeral");
        assert_eq!(a["tools"][0]["input_schema"], json!({}));
        assert_eq!(a["output_config"]["effort"], "medium");
        let last = a["messages"].as_array().unwrap().last().unwrap();
        assert_eq!(last["content"].as_array().unwrap().last().unwrap()["cache_control"]["type"], "ephemeral");
    }
}
