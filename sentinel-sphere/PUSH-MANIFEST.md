# PUSH MANIFEST — ready to push, prepared 7 Dec 2026

Target: PRIVATE repo `talking-builder`, owner `stoddystar19-pixel` (GitHub id 361369619).

## Blocker (verified 7 Dec 2026)

- The repo does **not exist yet**: `get_file_contents` on stoddystar19-pixel/talking-builder returned 404 Not Found, and `search_repositories` for that account returned 0 accessible items.
- The Muse GitHub App cannot create repos on this account (recorded 7 Dec). **Scotty's step:** create a private repo named `talking-builder` at github.com/new. After that, this staging set can be pushed with `github push-files` (UTF-8 snapshot, branch `main`).
- Nothing has been pushed. Nothing has been made public.

## Files in this staging set (25, all UTF-8 text)

Root (MASTER-001 §901 roles): MASTER-001.md (Truth), CONNECTIONS.md (Map), INBOX.md (Incoming), OUTBOX.md (Completed), index.html (Experience), README.md, PUSH-MANIFEST.md.
Comms: COMMS-MODELS.md, COMMS-LINK.md.
Agents: agents/BUILDER-AGT-001.md, agents/OPERATOR-AGT-002.md, agents/SENTINEL-PRIME.md, agents/COMMS-SETUP.md, agents/LANGUAGE-MODELS.md.
Prototype (Base Camp v0.2): prototype/index.html, prototype/app.css, prototype/app.js.
Sentinel pack (individual text files): PACK-README.txt, CONNOR-START.bat, SENTINEL-PC-FIX.bat, SENTINEL-USB-FIX.bat, SENTINEL-RECOVERY.bat, startnet.cmd, BOOT-USB-STEPS.txt, READ-ME-FIRST-USB.txt.

## Excluded, and why

- MASTER-001-v1.0.md — Scotty's private master record. "Save it. Keep it. Private. With me." Not pushed or uploaded anywhere.
- SENTINEL-PACK.zip — binary; the snapshot push tool only accepts UTF-8 text. Every file inside the zip is included above individually (verified against the zip listing).
- The source folder's old README.md ("Private builder bot…") — superseded by the README.md in this staging set for the repo.
- No credentials: a scan of the staging set found no password, passkey, code, token value, .env or secret — only rules stating that credentials are Scotty's hands only, and a placeholder `token` variable in the LANGUAGE-MODELS.md code notes (no actual value).

## Copilot note

Copilot has written nothing in the talking-builder folder (checked live from Drive 7 Dec, 10:51 AEDT: CHAT.md no messages, OUTBOX.md empty, CONNECTIONS.md/INBOX.md only Shazza's writes). There are no Copilot-authored instructions in these files. Per CONNECTIONS.md, the route is: Shazza reads all files in the folder and takes Copilot's information/instructions from CONNECTIONS.md, and assists — that is what this organisation follows.
