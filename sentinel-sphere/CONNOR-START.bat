@echo off
REM ============================================================
REM  CONNOR-START v2 - one double-click, full connection setup
REM  Walks Connor through: (1) Tailscale machine link,
REM  (2) the shared comms folder, (3) building Dad's boot USB.
REM  It only OPENS pages and waits. Installs and sign-ins are
REM  Connor's own clicks. Nothing hidden, stop any time by
REM  closing this window.
REM ============================================================

echo.
echo Hi Connor - thanks for helping your dad.
echo Three short parts. You stay in control the whole time.
echo.
pause

echo.
echo PART 1 of 3: THE MACHINE LINK (Tailscale)
echo This is the secure connection between your PC, Dad's PC,
echo and Shazza. Download it, install it, and sign in with
echo the invite Dad sent you. Once you are signed in, your
echo PC is connected to the family network.
echo.
start https://tailscale.com/download/windows
pause

echo.
echo PART 2 of 3: THE COMMS FOLDER
echo This shared folder is the message channel - it works
echo through both PCs and through Shazza. Open CHAT.md in
echo the folder and write one line under Messages, like:
echo "Connor here, comms working." That is our test message.
echo.
start https://drive.google.com/drive/folders/1ZBHOkhm7qDeL92uT1MZ4JRmfBDF9hTVZ
pause

echo.
echo PART 3 of 3: BUILD DAD'S BOOT USB AND SEND IT BACK
echo Needs a blank USB stick, 16GB or bigger (it gets wiped).
echo The page opening now is Microsoft's free tool page.
echo Full steps are in BOOT-USB-STEPS.txt in the folder:
echo run the Media Creation Tool, choose USB flash drive,
echo then copy SENTINEL-RECOVERY.bat and startnet.cmd onto
echo the stick. Then post the stick back to Dad - that stick
echo is what boots his PC and runs the fix by itself.
echo.
start https://www.microsoft.com/software-download/windows11
pause

echo.
echo All done. Tell Dad: "Connor setup is done."
echo Shazza will check that your PC shows up on the network
echo and that your test message landed in the comms folder.
echo.
pause
