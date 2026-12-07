// Sentinel Sphere — Base Camp v0.2 prototype
// One build: standalone on desktop, or served online. Same thing.
// MASTER-001 rules: suggested actions only, no autonomous execution.
// Nothing enters without approval. Nothing leaves without permission.

const AGENTS = {
  om:        { name: "The OM",         pitch: 1.0, rate: 0.95, question: "What matters most now?",
               greet: "The First Spark is present. What needs attention?",
               fallback: "I am The OM, coordinator of the Sphere. My built-in dialogue can route you, open a sphere, and explain the plan. For deep answers, connect the local model below — I will not fake a model's answer." },
  wonderful: { name: "Wonderful",      pitch: 1.15, rate: 0.95, question: "How can this become clearer, warmer, and more meaningful?",
               greet: "Hello. I am Wonderful. I guide, I illuminate — I do not control. Ask me to explain anything in the Sphere, simply.",
               fallback: "Here is the clear version: the Sphere is a place, not an app. The OM is the centre, Wonderful guides, Builder creates, Operator protects and coordinates. Everything needs your approval before it moves." },
  builder:   { name: "Builder",        pitch: 0.9, rate: 1.0, question: "What can responsibly be brought into form?",
               greet: "Builder here. I create — writing, code, design, plans. Everything I make is a suggestion until you approve it. What are we bringing into form?",
               fallback: "As a suggestion only: give me the job in the command bar or INBOX, and I will draft it here for your approval. I do not execute anything on my own." },
  operator:  { name: "Operator",       pitch: 0.85, rate: 1.0, question: "What is the next practical action?",
               greet: "Operator here. I coordinate tasks and report progress. What is the next practical action?",
               fallback: "Next practical action: pick an agent, say what you need, and I will line up the steps in order and report back. Nothing runs without your say-so." },
  sentinel:  { name: "Sentinel Prime", pitch: 0.8, rate: 0.95, question: "What must be protected or verified?",
               greet: "Sentinel Prime. I protect what matters, check evidence, and keep a clear record. I never label something an attack without evidence. What must be protected or verified?",
               fallback: "States are GREEN (no known issue), AMBER (review needed), RED (confirmed issue, prompt attention), RECOVERY (restore trusted access). Tell me what you have seen, and I will separate evidence from assumption." },
  oracle:    { name: "Oracle",         pitch: 1.05, rate: 0.9, question: "What could happen, and what should we prepare for?",
               greet: "Oracle. I explore scenarios and possible futures. I never present speculation as certainty. What shall we look at?",
               fallback: "A scenario is a possibility, not a prediction. Name the decision, and I will lay out the likely paths and what to prepare for each." },
  archivist: { name: "Archivist",      pitch: 0.95, rate: 0.95, question: "What must be preserved and correctly attributed?",
               greet: "Archivist. I keep memory, history, sources and versions. MASTER-001 is the truth record. What must be preserved?",
               fallback: "Preserved so far: MASTER-001 v0.1 Foundation Lock and MASTER-001 v1.0 full record, both held by the Founder. Every major change gets a version entry." },
  guardian:  { name: "Guardian",       pitch: 1.0, rate: 0.95, question: "Does this serve and respect the person?",
               greet: "Guardian. I protect people, dignity, wellbeing and consent. What are we checking?",
               fallback: "My test for anything in the Sphere: does it serve and respect the person, with their consent? If not, it does not proceed." }
};

const SPHERES = {
  knowledge: "Knowledge Sphere — notes, research, documentation, memory vault, archive.",
  security: "Security Sphere — monitoring, system awareness, reviews, reports, protection.",
  quarantine: "Quarantine — incoming items wait here. Nothing enters The OM directly: Internet → External Quarantine → Local Quarantine → Approval → The OM.",
  horizon: "Horizon Sphere — vision, roadmaps, future design, long-term projects.",
  builder: "Builder Sphere — writing, design, planning, coding, architecture.",
  om: "You are at Base Camp — The OM. Every journey begins and returns here."
};

let current = "om";
let speakOn = true;
const $ = id => document.getElementById(id);
const log = $("log");

function addLine(who, text, founder) {
  const p = document.createElement("p");
  if (founder) p.className = "founder";
  const s = document.createElement("span"); s.className = "who"; s.textContent = who + ": ";
  p.appendChild(s); p.appendChild(document.createTextNode(text));
  log.appendChild(p); log.scrollTop = log.scrollHeight;
}

function speak(text) {
  if (!speakOn || !("speechSynthesis" in window)) return;
  const a = AGENTS[current];
  const u = new SpeechSynthesisUtterance(text);
  u.pitch = a.pitch; u.rate = a.rate; u.lang = "en-AU";
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}

function agentSay(text) { addLine(AGENTS[current].name, text); speak(text); }

function routeByWords(text) {
  const t = text.toLowerCase();
  if (/(secur|protect|verify|attack|virus|password|device|account)/.test(t)) return "sentinel";
  if (/(build|make|create|code|design|write|plan)/.test(t)) return "builder";
  if (/(next step|task|progress|workflow|do it|action)/.test(t)) return "operator";
  if (/(future|scenario|risk|opportunit|what if|predict)/.test(t)) return "oracle";
  if (/(save|preserv|record|history|version|remember|archive)/.test(t)) return "archivist";
  if (/(consent|family|wellbeing|respect|person|people)/.test(t)) return "guardian";
  if (/(explain|clear|guide|learn|wonder|mean)/.test(t)) return "wonderful";
  return current;
}

async function askModel(prompt) {
  const route = $("route").value;
  if (route === "ollama") {
    const model = $("model-name").value.trim() || "shazza:latest";
    const sys = "You are " + AGENTS[current].name + " in Sentinel Sphere. Your primary question: " +
      AGENTS[current].question + " Follow MASTER-001: suggested actions only, no autonomous execution, " +
      "the Founder (Scotty) makes consequential decisions. Answer briefly and plainly.";
    const r = await fetch("http://localhost:11434/api/chat", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model, stream: false, messages: [
        { role: "system", content: sys }, { role: "user", content: prompt } ] })
    });
    if (!r.ok) throw new Error("Ollama " + r.status);
    const j = await r.json();
    return (j.message && j.message.content) || "(empty reply)";
  }
  return null; // built-in dialogue route
}

async function handle(text) {
  addLine("Founder", text, true);
  const t = text.trim().toLowerCase();
  if (t.includes("open channel")) { agentSay(AGENTS[current].greet); return; }
  const sph = Object.keys(SPHERES).find(k => t.includes(k));
  if (t.startsWith("go to") && sph) { $("sphere-line").textContent = SPHERES[sph]; agentSay(SPHERES[sph]); return; }
  const routed = routeByWords(text);
  if (routed !== current) { setAgent(routed, false); }
  try {
    const reply = await askModel(text);
    agentSay(reply === null ? AGENTS[current].fallback : reply);
  } catch (e) {
    agentSay("The local model did not answer (" + e.message + "). Showing NO MODEL — here is the built-in dialogue instead: " + AGENTS[current].fallback);
    $("model-status").textContent = "Model: NOT CONNECTED — built-in dialogue in use.";
  }
}

function setAgent(key, greet = true) {
  current = key;
  document.querySelectorAll("#agent-buttons button").forEach(b => b.classList.toggle("active", b.dataset.agent === key));
  if (greet) agentSay(AGENTS[key].greet);
}

// Build agent buttons
Object.entries(AGENTS).forEach(([key, a]) => {
  const b = document.createElement("button");
  b.type = "button"; b.dataset.agent = key; b.textContent = a.name;
  b.onclick = () => setAgent(key);
  $("agent-buttons").appendChild(b);
});

$("send").onclick = () => { const v = $("text").value.trim(); if (v) { $("text").value = ""; handle(v); } };
$("text").addEventListener("keydown", e => { if (e.key === "Enter") $("send").click(); });
$("speak-toggle").onclick = e => { speakOn = !speakOn; e.target.textContent = "Voice replies: " + (speakOn ? "ON" : "OFF"); e.target.setAttribute("aria-pressed", speakOn); if (!speakOn) speechSynthesis.cancel(); };

// Voice in — browser speech recognition where available (Edge/Chrome)
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SR) {
  const rec = new SR(); rec.lang = "en-AU"; rec.interimResults = false;
  rec.onresult = e => handle(e.results[0][0].transcript);
  rec.onerror = () => { $("status").textContent = "Status: voice input error — type instead."; };
  $("talk").onclick = () => { $("status").textContent = "Status: listening…"; rec.start(); };
} else {
  $("talk").textContent = "🎙 Voice input not in this browser";
  $("talk").disabled = true;
}

$("check-model").onclick = async () => {
  $("model-status").textContent = "Model: checking…";
  try {
    const r = await fetch("http://localhost:11434/api/tags");
    const j = await r.json();
    const names = (j.models || []).map(m => m.name).join(", ") || "none installed";
    $("model-status").textContent = "Model: Ollama CONNECTED — models: " + names;
  } catch (e) {
    $("model-status").textContent = "Model: NOT CONNECTED (Ollama not reachable on this machine). Built-in dialogue still works.";
  }
};

document.querySelectorAll("#spheres button").forEach(b => {
  b.onclick = () => { const s = b.dataset.sphere; $("sphere-line").textContent = SPHERES[s]; agentSay(SPHERES[s]); };
});

$("status").textContent = "Status: Base Camp loaded. Route: built-in dialogue (works anywhere).";
setAgent("om");
