SENTINEL PACK — the whole setup, same as Scotty's
===================================================
For Connor. Everything in this pack is a plain text or
batch file — you can open any of them and read exactly
what they do before running anything. Nothing hidden.

START HERE
- CONNOR-START.bat ..... double-click this first; it walks
                         you through the FULL setup: machine
                         link, comms folder, and building
                         Dad's boot USB to send back
- COMMS-LINK.md ........ how Connor's PC, Dad's PC and
                         Shazza all talk to each other
- BOOT-USB-STEPS.txt ... how the bootable USB for Dad's PC
                         gets made, and how it's used
- READ-ME-FIRST-USB.txt  plain steps for the USB fix

THE SENTINELS
- agents/SENTINEL-PRIME.md ... the security Sentinel's
                         training and rules (evidence first,
                         suggested actions only, never touches
                         passwords, consent before working on
                         anyone else's machine)
- MASTER-001.md ........ the foundation record this all
                         comes from (Foundation Lock v0.1)

THE FIX PROGRAMS
- SENTINEL-PC-FIX.bat .... run on a working Windows PC:
                         system repair, security scan,
                         Wi-Fi/network check and reset,
                         WSL + Docker check, report to Desktop
- SENTINEL-USB-FIX.bat ... same fix, but run from a USB
                         stick; report saved back to the stick
- SENTINEL-RECOVERY.bat .. runs from a BOOTABLE USB on a PC
                         that won't load Windows; repairs
                         offline and reports back to the stick
- startnet.cmd ........... the auto-run hook that makes the
                         recovery program start by itself
                         when a WinPE boot stick loads
                         (Norton-style), once the stick is
                         built with it inside

RULES THAT COME WITH THE PACK
- The owner of the computer always says yes first.
- Passwords and codes belong to the owner only — no file
  in this pack reads, asks for, or sends them.
- Nothing in this pack deletes anything.
