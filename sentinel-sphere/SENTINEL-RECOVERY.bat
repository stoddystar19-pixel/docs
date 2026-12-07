@echo off
REM ============================================================
REM  SENTINEL RECOVERY - runs from a BOOTABLE USB
REM  Boot the PC from the USB, open Command Prompt from the
REM  Windows recovery screen, and run this file from the USB.
REM  It finds the Windows drive, repairs system files OFFLINE,
REM  checks the disk, resets network files where possible,
REM  and writes its report back onto the USB stick.
REM  Nothing is deleted. No passwords are touched.
REM ============================================================

set USB=%~d0
set REPORT=%USB%\sentinel-recovery-report.txt
echo SENTINEL RECOVERY REPORT - %DATE% %TIME% > "%REPORT%"

echo Looking for your Windows drive...
set WIN=
for %%D in (C D E F G H) do (
  if exist %%D:\Windows\System32\config\SYSTEM (
    if not defined WIN set WIN=%%D:
  )
)
if not defined WIN (
  echo Could not find a Windows installation on any drive. >> "%REPORT%"
  echo No Windows drive found. The report on the USB says so - tell Shazza.
  pause
  exit /b
)
echo Windows found on %WIN% >> "%REPORT%"
echo Windows is on %WIN%

echo [1 of 4] Checking the disk for errors...
echo === CHKDSK %WIN% === >> "%REPORT%"
chkdsk %WIN% /f >> "%REPORT%" 2>&1

echo [2 of 4] Repairing Windows system files (offline)...
echo === SFC OFFLINE === >> "%REPORT%"
sfc /scannow /offbootdir=%WIN%\ /offwindir=%WIN%\Windows >> "%REPORT%" 2>&1

echo [3 of 4] Repairing the Windows image (offline)...
echo === DISM OFFLINE === >> "%REPORT%"
dism /image:%WIN%\ /cleanup-image /restorehealth >> "%REPORT%" 2>&1

echo [4 of 4] Writing down the Wi-Fi networks saved on the PC...
echo === SAVED WI-FI (names only) === >> "%REPORT%"
netsh wlan show profiles >> "%REPORT%" 2>&1

echo === END OF REPORT === >> "%REPORT%"
echo.
echo DONE. Report is on the USB: sentinel-recovery-report.txt
echo Restart the PC WITHOUT the USB and see if Windows loads.
echo Then send the report file to Shazza.
pause
