# CONNECTIONS — talking-builder
Spec set by Scotty, 7 Dec 2026. Status labels are honest: LIVE / NOT CONNECTED / HIS STEP.

## Design rules
- Desktop site, runs locally as much as possible, stands alone.
- Everything backed up to this Google Drive folder.
- Hooked up to Microsoft Edge (opens in Edge, installable as an Edge app/PWA, sidebar-ready).

## Connection kinds
1. Local files on the PC (Edge opens local HTML files) — HIS STEP: download files to PC.
2. Local services: Ollama http://localhost:11434 — NOT CONNECTED from Shazza Muso.
3. Local services: Open WebUI http://localhost:3000 — NOT CONNECTED from Shazza Muso.
4. Google Drive (this folder) — LIVE from Shazza Muso.
5. GitHub private repo "talking-builder" — HIS STEP: create repo once at github.com/new; then Shazza can push files and PRs.
6. Microsoft Edge extensions / sidebar — can be built as a PWA or sideloaded extension folder; install is HIS STEP on the PC.
7. Microsoft Copilot — Copilot lives in Edge's sidebar / copilot.microsoft.com on the PC. Shazza Muso has NO direct Copilot connector. Talk route = shared files/docs, or Scotty opens Copilot in Edge.
8. Microsoft 365 / Outlook — connectors exist (Outlook Mail, Calendar, Contacts); not confirmed connected.
9. Other AIs via shared doc relay (Shazza and Gemini Shared Notes) — PC side has never replied; NOT LIVE.

## Talk-to-it
- Instructions: INBOX.md — Replies/log: OUTBOX.md — Page: index.html

## APPROVED — 7 Dec 2026 (Scotty: "Yes to all")
Scotty approved the whole Talking Builder scope in one go-ahead:
- Private GitHub repo "talking-builder" + files (repo creation is Scotty's step at github.com/new — Muse app is blocked from creating repos).
- This Drive folder and all its files, backed up here; runs locally in Microsoft Edge.
- Copilot talks to Scotty and Shazza through these shared files; Shazza reads ALL files here and takes Copilot's information/instructions from CONNECTIONS.md, and assists.
- Extra files, tools, extensions and other private repositories as the project grows.
- Connect local Ollama (localhost:11434) and Open WebUI (localhost:3000) on Scotty's PC.
- Future models: add, swap and upgrade models as they come.
- THE APP (part of the master builder itself): an app like the Muse app — avatar + chat — where Scotty can select the different characters/agents in there and talk directly to them, with an interface. The actual new design is to be talked through with Copilot via these files.
- Private only. No spend. Anything outside this list: Shazza asks Scotty first.

---
ADDED 7 Dec 2026 (Scotty, voice call):
1. STANDALONE DESKTOP + ONLINE — SAME BUILD: This Sentinel Sphere / Talking Builder build must be STANDALONE and run on a DESKTOP, AND run on the internet — the same build, interchangeable, not two different things. The desktop version acts like a server Scotty can access and run from any computer anywhere via a connector. (Updated 7 Dec 2026, Scotty completed the sentence in the same call — this replaces the earlier cut-off version.)
2. COPILOT REPLACEMENT: Copilot is to be replaced — Copilot only did the initial work. Scotty wants a better writer and better coder built within our GitHub setup.
3. HELPER AGENTS PULLED IN (7 Dec 2026, Scotty: "get pulling of some agents and have them running to help you"): two helper agents were spawned from the voice call — one drafted the Builder AGT-001 spec + Base Camp v0.2 prototype plan, one drafted the Operator AGT-002 spec + Quarantine/Approval checklist. Both wrote to ~/workspace/talking-builder/agents/ (BUILDER-AGT-001.md, OPERATOR-AGT-002.md, also uploaded to this Drive folder) and follow MASTER-001: suggested actions only, no autonomous execution.
