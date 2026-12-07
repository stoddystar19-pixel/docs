# COMMUNICATION MODELS — Sentinel Sphere / Talking Builder
Created 7 Dec 2026 at Scotty's direction. Several models, so if one doesn't work, switch to another.
Honest status labels are mandatory (MASTER-001): LIVE means verified working now, NOT LIVE means not yet.

## Model A — Voice through Shazza Muso (LIVE NOW)
Scotty talks by voice on a live Muse voice call to Shazza Muso.
Shazza passes instructions to the builder agents (Master Builder chat, helper agents) and reads their replies back by voice.
Status: LIVE — this is the only live voice route today.

## Model B — Direct text chat with Master Builder (LIVE NOW)
Scotty opens the "Master Builder" side chat in the Muse app and types directly to the builder.
Shazza can also pass messages into that chat on Scotty's instruction.
Status: LIVE as a text chat. It is NOT a voice call — the builder chat has no voice of its own today.

## Model C — Shared files in Google Drive (LIVE NOW, async)
CHAT.md = conversation, INBOX.md = jobs in, OUTBOX.md = completed, CONNECTIONS.md = map.
Scotty, Shazza and any agent with Drive access read/write the same files in the talking-builder folder.
Status: LIVE, but asynchronous — replies land when an agent checks the files, not instantly.

## Model D — Voice interface inside the standalone app (NOT LIVE — to be built)
Base Camp app (MASTER-001 CMP-006 Voice Interface) using the browser's built-in speech recognition and speech synthesis (Web Speech API) in Microsoft Edge / Chrome on Scotty's desktop.
Same build standalone on desktop and served over the internet (interchangeable, one build).
Status: NOT LIVE — specified in BUILDER-AGT-001.md prototype plan, no code written yet, needs Scotty's approval per build step.

## Model E — Screen share (NOT LIVE)
Scotty wants to share his screen so Shazza / the builders can see what he sees.
Honest state: Shazza Muso cannot see Scotty's screen today — no live screen feed exists.
Workable routes to set up later, in order:
1. Photos/screenshots sent in chat — works now, one picture at a time.
2. RustDesk over Tailscale from Scotty's PC — pack prepared 4 Dec, not run, Scotty's hands only to start it.
Status: NOT LIVE except screenshots in chat.

## Switching rule
If a model fails, fall back in this order: A → B → C. D and E join the list only when verified live.
