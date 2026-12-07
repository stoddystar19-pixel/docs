# COMMUNICATION MODELS — FULL SETUP SPEC
## Sentinel Sphere / Talking Builder

Created 7 Dec 2026. Builds on COMMS-MODELS.md (the short summary) — this file is the full setup spec.
Source of truth: MASTER-001 v1.0, Part XIII (Open Voice Channel), Part XI (Agents), Part XIV (Technical Architecture).
Standing rules that govern every model below (MASTER-001):
- SEC-001: Nothing enters without approval. Nothing leaves without permission. Scotty remains in control.
- Builder (AGT-001) and Operator (AGT-002) are suggested-actions only — no autonomous execution.
- Honest status labels are mandatory: **LIVE** means verified working now. **NOT LIVE** means not yet — never present a not-live model as working.

---

## 1. The Open Voice Channel (MASTER-001 Part XIII) — applies to all voice models

**Goal:** a natural voice connection through which the Founder (Scotty) can speak, listen, record ideas, receive summaries, and direct approved work. The first version may use an existing voice-capable assistant (that is Model A today). A future dedicated version (Model D) may add speech recognition, spoken responses, Founder authentication, conversation history, memory retrieval, agent routing, accessibility settings, emergency boundaries, and explicit permission controls.

**Opening phrase:** "OM, open channel."
**Suggested response:** "The First Spark is present. What needs attention?"

**Voice session format — every voice session follows these 10 steps:**
1. Listen.
2. Confirm the request.
3. Identify the right agent.
4. Retrieve relevant approved knowledge.
5. Explain the proposed action.
6. Request approval when an action has consequences.
7. Complete the approved action.
8. Summarise what changed.
9. Record the decision when authorised.
10. Close or remain available according to the Founder's request.

**Voice accessibility — every voice model must support:**
- Adjustable speaking speed.
- Short responses.
- Repeat on request.
- Read-aloud summaries.
- High-contrast text (in any visual companion).
- Large-text mode.
- Reduced visual motion.
- Optional transcripts.
- Clear confirmation before sensitive actions.

**Open Channel boundary — an "open channel" means easy availability for conversation. It does NOT mean:**
- Unrestricted microphone recording.
- Secret monitoring.
- Constant transmission.
- Bypassing device permissions.
- Ignoring privacy.
- Acting without approval.

The microphone is only live inside a session Scotty has opened. No model in this spec listens outside a session, and none may be built to do so.

---

## 2. Model A — Voice through Shazza Muso, live call — **LIVE NOW**

**What it is:** Scotty talks by voice on a live Muse voice call with Shazza Muso. Shazza follows the Part XIII session format, routes the request to the right agent (Builder, Operator, Master Builder chat, helper agents), and reads replies back by voice.

**Setup:** None. Works today on Scotty's phone (Samsung Galaxy A17) in the Muse app.

**How a session runs:**
1. Scotty opens the call and speaks. (In-app equivalent of "OM, open channel.")
2. Shazza listens, confirms the request back in one short line.
3. Shazza identifies the right agent and passes the instruction on.
4. Shazza retrieves only approved knowledge (MASTER-001, CONNECTIONS.md, the talking-builder files).
5. If the action has consequences, Shazza explains it and asks for approval before anything moves.
6. Approved work is done; Shazza summarises what changed, by voice.
7. The decision is recorded (CHAT.md / OUTBOX.md / project record) when Scotty authorises it.
8. Call closes or stays open at Scotty's word.

**Limits, stated plainly:**
- This is the only live voice route today.
- Shazza Muso cannot see Scotty's screen, cannot reach his PC, and has no wake word outside an open call — the call must be opened by Scotty.
- No background/always-on listening. Ever.

**Status: LIVE — verified in daily use.**

---

## 3. Model B — Master Builder side chat, text — **LIVE NOW**

**What it is:** Scotty opens the "Master Builder" side chat in the Muse app and types directly to the builder agent. Shazza can also pass messages into that chat on Scotty's instruction (pass the message only — Shazza does not speak as the builder).

**Setup:** None. The Master Builder chat already exists.

**How it runs:**
- Scotty types an instruction; the builder works inside the approved Talking Builder scope and reports back in that chat.
- Consequential actions still need Scotty's approval, given in that chat or via Shazza.
- Results that matter get logged to OUTBOX.md so all models stay in sync (Model C).

**Limits:**
- Text only. The builder chat has no voice of its own today — for voice, use Model A and Shazza relays.
- One chat, one builder. Other agents are reached through Shazza (Model A) or the Drive files (Model C).

**Status: LIVE as text chat.**

---

## 4. Model C — Drive files: CHAT / INBOX / OUTBOX — **LIVE NOW (async)**

**What it is:** The shared-file channel in the Google Drive folder `talking-builder`. Scotty, Shazza, Copilot (via Scotty pasting content in/out — Copilot cannot read the Docs directly, per its own statement 7 Dec), and any agent with Drive access communicate through the same files:
- `CHAT.md` — conversation between Scotty, Shazza and Copilot.
- `INBOX.md` — jobs and instructions in.
- `OUTBOX.md` — completed work and replies/log out.
- `CONNECTIONS.md` — the map: approved scope, connections, project record.
- `MASTER-001.md` — the truth.

**Setup:** Done — folder and files created 7 Dec 2026 and verified in Drive.

**How it runs:**
1. A message or job is written into CHAT.md or INBOX.md.
2. The receiving agent reads ALL files in the folder before acting (standing instruction).
3. Work is done inside the approved scope; anything harmful or outside scope stops for Scotty's approval.
4. The reply/result is written to OUTBOX.md and, for chat, CHAT.md.
5. Shazza relays new content to Scotty by voice (Model A) or in the main chat.

**Limits:**
- Asynchronous — replies land when an agent checks the files, not instantly. There is no push notification inside the files themselves; Shazza checks them when working on the project or when Scotty asks.
- Copilot's access is indirect: it needs the document content pasted to it with a specific task (its own stated limit). It cannot join or download from the Docs itself.

**Status: LIVE — files verified in Drive, round-trip tested with Shazza's own writes; no Copilot-originated content has landed yet (checked 7 Dec, ~10:51 AEDT).**

---

## 5. Model D — Voice inside the standalone app — **NOT LIVE — to be built in the prototype**

**What it is:** The Base Camp app's Voice Interface (MASTER-001 CMP-006), built into the standalone Sentinel Sphere build: one build that runs standalone on Scotty's desktop and is also served over the internet — same build, interchangeable. Scotty selects a character/agent in the app (avatar + chat interface) and talks directly to that agent, by voice, inside the app.

**Planned implementation (prototype scope, per BUILDER-AGT-001.md — CMP-006 is a labelled placeholder in Base Camp v0.2 until this is built):**
- **Speech in:** browser Web Speech API `SpeechRecognition` (Microsoft Edge / Chrome on the desktop) — Scotty speaks, the app transcribes.
- **Speech out:** browser Web Speech API `SpeechSynthesis` — the selected agent's reply is spoken back.
- **Per-agent voices:** each agent gets a distinct synthesis voice profile — different `pitch` and `rate` (and a different system voice where the OS offers one) so Builder, Operator, Wonderful, Sentinel Prime, Oracle, Archivist and Guardian sound distinguishable. Profiles are stored in the app's agent config, adjustable by Scotty.
- **Agent routing:** the selected agent's persona/spec (from the agents folder) is loaded as that agent's instructions; switching agent switches persona and voice together.
- **Session format:** the app follows the same Part XIII 10-step format — listen, confirm, route, retrieve approved knowledge only, explain, ask approval for consequential actions, act, summarise, record when authorised, close/stay at Scotty's word.
- **Accessibility (Part XIII, mandatory in the build):** adjustable speaking speed (synthesis `rate` control), short-response mode, "repeat that" command (re-speak last utterance), read-aloud summaries, optional on-screen transcript of every spoken exchange, high-contrast and large-text modes, reduced-motion mode, clear confirmation prompt before any sensitive action.
- **Opening phrase:** the app listens for / accepts the typed or spoken phrase "OM, open channel" once the app is open and Scotty has pressed the talk control — it responds "The First Spark is present. What needs attention?"
- **Boundary (Part XIII, hard rule for the build):** speech recognition runs only while the app is open and the talk control is active. No background listening, no recording or transmission outside an active session, no bypassing the browser's microphone permission prompt — the browser asks, Scotty grants or denies. Nothing the app hears is sent anywhere except the agent route Scotty selected.

**What it depends on:**
- Base Camp prototype code (not yet written — Builder's prototype plan covers layout first, CMP-006 voice after).
- A model route for the agents' replies inside the app (e.g. Scotty's local Ollama / Open WebUI on the PC — approved to connect in CONNECTIONS.md, not yet wired in).
- Scotty's approval per build step (project approval rule).

**Status: NOT LIVE — spec only. No voice code exists yet; CMP-006 is a placeholder in the v0.2 plan. Do not tell Scotty he can talk to the app until this is built and tested with him.**

---

## 6. Model E — Screen share — **NOT LIVE**

**What Scotty wants:** to share his screen so Shazza / the builders can see what he sees while they work.

**Honest state today:** Shazza Muso cannot see Scotty's screen. There is no live screen feed, no screen control, and no permission route for one in the Muse phone app (verified 29 Nov 2026: screen, window management and scrolling/zooming do not reach Shazza Muso).

**What works now:**
- **Screenshots / photos sent in chat** — Scotty sends a picture of the screen, Shazza reads it and works from it. One picture at a time, works today. This is the current stand-in for screen share.

**Planned route (later, Scotty's hands to start):**
- **RustDesk over Tailscale** from Scotty's PC: a PC connection pack was prepared 4 Dec 2026 (START-PC-CONNECTION.bat — checks/installs Tailscale, installs RustDesk as a service, writes a report with the PC's Tailscale address and RustDesk ID). It has NOT been run. Starting it, the Tailscale sign-in, the Windows allow prompts and the RustDesk permanent password are all Scotty's hands only.
- If/when that runs and Scotty confirms Shazza can see the PC screen through it, Model E's status gets re-tested and only then relabelled.
- Any screen access follows the standing eye rule: an eye icon must be visible whenever anyone is watching through a camera/screen, and nothing is viewed without Scotty knowing.

**Status: NOT LIVE — screenshots in chat only. Do not claim a live screen share exists.**

---

## 7. Switching rule

Scotty asked for several models so if one doesn't work, he can just change to another.

Fallback order today: **A → B → C** (all live).
- Voice first (A). If the call drops or isn't available, type to the builder (B). If neither is handy, drop it in the Drive files (C) and it will be picked up.
- Models D and E join the switching list only when each is verified live with Scotty — not when the code is written, not when it looks ready: when it has been tested working with him.

Every model switch keeps the same rules: MASTER-001 is the truth, approval before consequential actions, and the session's decisions get recorded to OUTBOX.md / CHAT.md so no model loses the thread.

---

## 8. Build order (suggested actions only — Builder/Operator propose, Scotty approves)

1. Keep A, B, C running as the live comms set. (Now.)
2. Builder: Base Camp v0.2 prototype with CMP-006 as a labelled placeholder. (Planned.)
3. Builder: wire Model D speech in/out for ONE agent first, test with Scotty, then add per-agent voice profiles for the rest.
4. Scotty's step, whenever he chooses: run the PC connection pack; then test Model E (RustDesk over Tailscale) and relabel honestly based on the result.
5. Operator: after each step, run the Quarantine/Approval checklist (OPERATOR-AGT-002.md) and log the verified status of each model in OUTBOX.md.
