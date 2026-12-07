# LANGUAGE MODELS — Integration Spec & Starter Code Notes
Sentinel Sphere™ / Talking Builder — Base Camp app
Drafted 7 Dec 2026. Source of truth: MASTER-001 v1.0 (Parts XI, XIV, XVI) and the v0.1 Foundation Lock.

## Governing rules (MASTER-001, non-negotiable)
- **Suggested actions only. No autonomous execution.** A language model proposes; Scotty disposes.
- **SEC-001:** Nothing enters without approval. Nothing leaves without permission.
- **Scotty remains in control.** Every consequential action stops for his confirmation (Part XVI).
- Model output is **incoming material** — it goes through the same Quarantine thinking as anything else:
  it is a suggestion in the Approval Centre, never an instruction the app obeys on its own.
- Honest status labels: a provider is only called LIVE after a real health check passes on Scotty's machine.
  Today, from Shazza Muso's side, Ollama and Open WebUI are **NOT CONNECTED** (see CONNECTIONS.md) —
  they run on Scotty's PC, and the app talks to them locally on that PC, not through Shazza.

---

## 1. Architecture at a glance

```
Base Camp app (index.html, one build — standalone desktop AND served online, interchangeable)
        |
        v
Provider layer (provider.js) — one interface, three providers, tried in order
        |
        +-- 1. Ollama        http://localhost:11434   (primary, local, private)
        +-- 2. Open WebUI    http://localhost:3000    (secondary, local, Scotty's own instance)
        +-- 3. Fallback      no model                 (always available, see §5)
        |
        v
Agent router (router.js) — picks agent(s) per Part XI, builds the prompt
        |
        v
Request pipeline (handleRequest) — Part XVI operating logic, see §4
        |
        v
Approval Centre — consequential proposals wait here for Scotty
        |
        v
Audit log (local, append-only) — what was asked, proposed, approved, done, verified
```

Design notes:
- The provider layer is the ONLY code that talks to a model endpoint. Agents never call endpoints directly.
- Everything runs client-side in the browser (Edge/Chrome) for the standalone build. No external/cloud
  model calls in v1 — adding one later is a new provider + Scotty's approval, per the approved-scope rule.
- Prompts, routing and audit live in plain JS modules so the same files drop into the served build unchanged.

---

## 2. Provider 1 — Ollama (primary)

- Base URL: `http://localhost:11434`
- Model: `shazza:latest` (shown in Open WebUI as "Shazza / latest")
- Health check: `GET /api/tags` → 200 and `shazza:latest` present in `models[]` = LIVE.
  Anything else (timeout, 404 model missing) = NOT LIVE, fall through to Provider 2, tell Scotty plainly.
- Chat call: `POST /api/chat` with `{ model, messages, stream: false }`.
  Use `stream: true` later only for the voice/chat UI typing effect; keep `false` for agent work
  so a reply is one complete, reviewable suggestion.
- No API key. Ollama is localhost-only by default — do NOT set `OLLAMA_HOST` to a network address
  in any starter config; that would break SEC-001's "nothing leaves" posture.

Starter code (provider-ollama.js):

```js
const OLLAMA = "http://localhost:11434";
const MODEL = "shazza:latest";

export async function ollamaHealth() {
  try {
    const r = await fetch(`${OLLAMA}/api/tags`);
    if (!r.ok) return { live: false, reason: "Ollama answered but not OK" };
    const data = await r.json();
    const has = (data.models || []).some(m => m.name === MODEL);
    return has ? { live: true } : { live: false, reason: `Model ${MODEL} not loaded in Ollama` };
  } catch {
    return { live: false, reason: "Ollama not reachable at localhost:11434" };
  }
}

export async function ollamaChat(messages) {
  const r = await fetch(`${OLLAMA}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: MODEL, messages, stream: false })
  });
  if (!r.ok) throw new Error(`Ollama chat failed: ${r.status}`);
  const data = await r.json();
  return data.message.content; // a SUGGESTION — goes to the Approval Centre, never auto-run
}
```

Browser note: a page served from the internet build calling `localhost` can be blocked as mixed/private-network
access in some browsers. The standalone desktop build (page opened locally / installed as PWA) is the
reliable route for Ollama; if the served build can't reach it, the provider reports NOT LIVE and falls
through — it must never silently retry against a remote endpoint instead.

---

## 3. Provider 2 — Open WebUI (secondary)

- Base URL: `http://localhost:3000`
- Role: Scotty's own front-end over the same local models. Useful when Ollama is up but Scotty prefers
  the model/persona as configured inside Open WebUI, or when a model exists there that Ollama CLI hasn't pulled.
- Health check: `GET /` loads = service up (weak check); a real chat needs Scotty's Open WebUI account.
- Chat call: Open WebUI exposes an OpenAI-style endpoint —
  `POST http://localhost:3000/api/chat/completions` with `{ model: "shazza:latest", messages }`
  and an `Authorization: Bearer <token>` header.
- **Token rule:** the token is Scotty's, from his own Open WebUI (Settings → Account → API keys).
  He pastes it into the app's local settings on his PC himself. It is stored only in that browser's
  local storage on his machine — never in this repo, never in Drive, never sent anywhere else.
  If no token is set, Provider 2 reports NOT LIVE ("Open WebUI needs your token — your hands only").
- If both Ollama and Open WebUI are down → Provider 3. No error walls; the app keeps working.

Starter code (provider-openwebui.js):

```js
const OWUI = "http://localhost:3000";

export async function openWebUiChat(messages, token) {
  if (!token) return { live: false, reason: "No Open WebUI token set (Scotty's hands only)" };
  const r = await fetch(`${OWUI}/api/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
    body: JSON.stringify({ model: "shazza:latest", messages })
  });
  if (!r.ok) throw new Error(`Open WebUI chat failed: ${r.status}`);
  const data = await r.json();
  return data.choices[0].message.content; // also a SUGGESTION only
}
```

---

## 4. Request pipeline — Part XVI operating logic, implemented

Every request — typed, spoken (Comms Model D when live), or from CHAT.md/INBOX.md — goes through
the same `handleRequest`. This is MASTER-001 Part XVI turned into steps the code must not skip:

| Part XVI step | Implementation |
|---|---|
| verify_identity(user) | Local session check: Scotty's profile unlocked on his machine. If not verified → safe read-only help only, STOP before anything private/consequential. |
| identify_intent(request) | Router classifies: build / protect / plan / remember / explain / scenario / wellbeing. |
| retrieve_only_authorised_context() | Only files Scotty has approved into the Sphere (Drive talking-builder folder, local project folder). No scraping other folders or accounts. |
| separate facts / uncertain / assumptions / preferences | The model's reply is parsed into these four buckets and SHOWN to Scotty that way. An assumption is never presented as a fact. |
| assess safety, privacy, consent, urgency, reversibility, permissions | Operator checklist (OPERATOR-AGT-002.md). Any red flag → proposal is parked in Quarantine with the reason. |
| select_agent_or_agent_council() | §5 routing. Significant decisions use the full Council order from Part XI. |
| create_proposed_response_or_action() | Model drafts. Draft = proposal in the Approval Centre, status `AWAITING APPROVAL`. |
| explain: known / uncertain / proposed / what changes / how to recover | The Approval Centre card shows all five, in plain words, before any Approve button is enabled. |
| IF sensitive/consequential → request_human_confirmation() | Hard gate in code: the action executor cannot be called from the model path at all — only from Scotty's Approve click/tap/voice "yes". |
| IF approved → minimum permission, do it, verify_result(), audit, summary | Execute with the least access needed; re-read/check the result; write the audit entry; show Scotty the summary. |
| ELSE → preserve_current_state(), offer_safe_alternative() | Nothing changes. The proposal stays on record; a safer alternative may be suggested. |

Security-concern requests branch to Part XVI's Sentinel incident logic
(remain calm, collect observable evidence, distinguish confirmed / suspicious / ordinary / missing,
never accuse without evidence, recommend containment/recovery, escalate to trusted human/professional,
record findings) — implemented in OPERATOR-AGT-002.md, not duplicated here.

Audit entry format (local JSON lines, one per request):

```json
{ "ts": "2026-12-07T12:00:00+11:00", "requester": "Scotty", "agent": "Builder",
  "request": "<short form>", "proposed": "<short form>", "approved": true,
  "result": "verified: <what was checked>", "recovery": "<how to undo>" }
```

---

## 5. Agent routing — Part XI

The OM coordinates; it does not do every job itself. Router v1 = keyword/intent rules first
(deterministic, inspectable), model-assisted classification only as a second opinion.
Each agent = a system-prompt scaffold built from its Part XI role + primary question.

| Agent | ID (v1.0 Part XV) | Route here when the request is about… | Primary question (prompt anchor) |
|---|---|---|---|
| The OM | core | Anything unrouted, multi-part, or "what matters most" — coordination and final summary | "What matters most now?" |
| Sentinel Prime | SECURITY-001 | Security, trust, devices, accounts, recovery, suspicious activity | "What must be protected or verified?" |
| Wonderful | WONDERFUL-001 | Explaining, learning, wording, atmosphere, making things clear/warm | "How can this become clearer, warmer, and more meaningful?" |
| Builder | BUILDER-001 (AGT-001) | Writing, code, design, plans, prototypes, building anything | "What can responsibly be brought into form?" |
| Operator | OPERATOR-001 (AGT-002) | Tasks, workflows, checklists, "what's next", progress | "What is the next practical action?" |
| Oracle | ORACLE-001 | Scenarios, risks, opportunities, "what if" — never presents speculation as certainty | "What could happen, and what should we prepare for?" |
| Archivist | ARCHIVIST-001 | Saving, records, versions, sources, "keep this", history | "What must be preserved and correctly attributed?" |
| Guardian | GUARDIAN-001 | People, consent, wellbeing, accessibility, family/friends impact | "Does this serve and respect the person?" |

System-prompt scaffold (same shape for every agent):

```
You are {agent} inside Sentinel Sphere / The OM, working for Scotty, the Founder.
Your role: {Part XI role}. Your primary question: "{primary question}".
Rules you cannot break:
- You suggest actions only. You never execute anything.
- Nothing enters without approval; nothing leaves without permission.
- Separate confirmed facts, uncertain information, and assumptions in every answer.
- If an action is sensitive or consequential, end with the proposal and wait for Scotty.
- Never claim something is done, live, or verified unless a check in this session proved it.
```

Council mode (significant decisions) follows Part XI exactly, in order:
OM (purpose) → Sentinel (security/trust) → Guardian (human impact/consent) → Archivist (records/history)
→ Oracle (scenarios) → Builder (solutions) → Operator (practical plan) → Wonderful (clear explanation)
→ **Scotty decides.** In code: one model call per step, each step's output feeding the next,
all shown to Scotty as one Approval Centre card — no step is hidden, no step can skip the final gate.

Routing starter code (router.js):

```js
const ROUTES = [
  { agent: "Sentinel Prime", keys: ["security","password","hacked","virus","device","account","recover","scam"] },
  { agent: "Builder",        keys: ["build","make","write","code","design","create","prototype"] },
  { agent: "Archivist",      keys: ["save","keep","record","version","history","preserve","file"] },
  { agent: "Oracle",         keys: ["what if","risk","scenario","future","might happen","chance"] },
  { agent: "Guardian",       keys: ["family","friend","consent","wellbeing","help someone"] },
  { agent: "Operator",       keys: ["next","task","plan","steps","organise","schedule"] },
  { agent: "Wonderful",      keys: ["explain","what does","how does","learn","teach","clearer"] },
];
export function route(text) {
  const t = text.toLowerCase();
  const hit = ROUTES.find(r => r.keys.some(k => t.includes(k)));
  return hit ? hit.agent : "The OM"; // unrouted goes to the coordinator, never nowhere
}
```

---

## 6. Provider 3 — No-model fallback mode (always available)

If neither local provider is LIVE, Base Camp must still be a place, not an error page:

- **Navigation works in full** — The OM, spheres (Knowledge, Security, Quarantine, Horizon, Builder),
  Wonderful visual, status strip — none of that needs a model.
- **Approval Centre works** — Scotty can review, approve, or knock back anything already queued.
- **File mode works** — requests typed in the app are written to INBOX.md (the Drive talking-builder
  folder / local project folder) for Shazza Muso or Master Builder to pick up via Comms Models A–C;
  replies land in OUTBOX.md and the app shows them on next open. Slower, but nothing is lost.
- **Canned guidance only** — the app may show its built-in checklists (Sentinel recovery checklist,
  daily opening questions from Part XXI) verbatim. It must NOT fake model answers:
  any screen that would normally hold a model reply shows "No model connected — Ollama and Open WebUI
  are not answering on this machine. Your request has been saved to INBOX." 
- **Status strip tells the truth** — provider indicator shows `NO MODEL`, amber, with the reason
  from the last health check ("Ollama not reachable", "model shazza:latest not loaded", etc.).
- The moment a health check passes (re-checked on app open and on Scotty tapping the status strip),
  the app upgrades itself to Provider 1 or 2 and says so. No restart, no re-approval needed for
  read-only chat; consequential proposals still go through the §4 gate as always.

Fallback detection starter code (provider.js):

```js
import { ollamaHealth, ollamaChat } from "./provider-ollama.js";
import { openWebUiChat } from "./provider-openwebui.js";

export async function pickProvider(owuiToken) {
  const o = await ollamaHealth();
  if (o.live) return { name: "ollama", live: true };
  try { // probe Open WebUI only if a token exists; no token = not live, don't poke it
    if (owuiToken) return { name: "openwebui", live: true };
  } catch { /* fall through */ }
  return { name: "fallback", live: false, reason: o.reason }; // app keeps working, §6
}
```

---

## 7. Config (all local, all Scotty's)

```json
{
  "ollamaUrl": "http://localhost:11434",
  "openWebUiUrl": "http://localhost:3000",
  "model": "shazza:latest",
  "openWebUiToken": "(set by Scotty in app settings on his PC — never stored in this repo)",
  "providerOrder": ["ollama", "openwebui", "fallback"],
  "auditLog": "local only, append-only",
  "externalModelCalls": false
}
```

## 8. Build order (each step needs Scotty's go at the time, per project approval rule)
1. Provider layer + health checks + status strip (read-only, no model actions yet).
2. Fallback mode end-to-end (navigation, Approval Centre, INBOX/OUTBOX file mode).
3. Router + agent prompt scaffolds, single-agent chat via Ollama.
4. Part XVI pipeline wired to the Approval Centre gate + audit log.
5. Council mode for significant decisions.
6. Open WebUI provider (after Scotty sets his token himself).
7. Voice (Comms Model D) on top of this layer — speech in/out only, same pipeline underneath.

## 9. NOT in this spec (do not build from this document)
- Any cloud/remote model provider, any account sign-up, any spend.
- Any change to Ollama/Open WebUI network exposure beyond localhost.
- Screen share (Comms Model E) — separate spec, separate approval.
- Anything that executes a model suggestion without Scotty's approval. There is no step 0 for that.
