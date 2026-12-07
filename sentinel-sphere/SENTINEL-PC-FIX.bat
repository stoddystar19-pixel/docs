@echo off
REM ============================================================
REM  SENTINEL PC FIX - Sentinel Sphere / Sentinel Prime
REM  One file. Double-click it. It asks for admin, then runs:
REM  system health repair, Windows security scan, and writes
REM  a report on the Desktop called sentinel-pc-report.txt
REM  Nothing is deleted. No passwords are touched.
REM ============================================================

REM --- Get admin rights ---
net session >nul 2>&1
if %errorlevel% neq 0 (
  echo Asking Windows for admin permission...
  powershell -Command "Start-Process '%~f0' -Verb RunAs"
  exit /b
)

set REPORT=%USERPROFILE%\Desktop\sentinel-pc-report.txt
echo SENTINEL PC REPORT - %DATE% %TIME% > "%REPORT%"
echo Computer: %COMPUTERNAME% >> "%REPORT%"
echo User: %USERNAME% >> "%REPORT%"
echo. >> "%REPORT%"

echo [1 of 6] Writing down the PC basics...
echo === SYSTEM === >> "%REPORT%"
systeminfo | findstr /B /C:"OS Name" /C:"OS Version" /C:"Total Physical Memory" /C:"Available Physical Memory" >> "%REPORT%" 2>&1
echo. >> "%REPORT%"

echo [2 of 6] Repairing Windows system files - this can take a while...
echo === DISM RESTORE HEALTH === >> "%REPORT%"
DISM /Online /Cleanup-Image /RestoreHealth >> "%REPORT%" 2>&1
echo === SFC SCAN === >> "%REPORT%"
sfc /scannow >> "%REPORT%" 2>&1
echo. >> "%REPORT%"

echo [3 of 6] Running a Windows Security quick scan...
echo === DEFENDER QUICK SCAN === >> "%REPORT%"
"%ProgramFiles%\Windows Defender\MpCmdRun.exe" -Scan -ScanType 1 >> "%REPORT%" 2>&1
echo Defender scan finished. >> "%REPORT%"
echo. >> "%REPORT%"

echo [4 of 6] Checking the Linux side (WSL) that Docker needs...
echo === WSL STATUS === >> "%REPORT%"
wsl --status >> "%REPORT%" 2>&1
wsl --update >> "%REPORT%" 2>&1
echo. >> "%REPORT%"

echo [5 of 6] Checking Docker...
echo === DOCKER === >> "%REPORT%"
docker ps >> "%REPORT%" 2>&1
if %errorlevel% neq 0 echo Docker did not answer - it may not be running. >> "%REPORT%"
echo. >> "%REPORT%"
echo === END OF REPORT === >> "%REPORT%"


echo [6 of 6] Checking and resetting Wi-Fi and network settings...
echo === WI-FI AND NETWORK === >> "%REPORT%"
echo --- Saved Wi-Fi networks (names only, no passwords read) --- >> "%REPORT%"
netsh wlan show profiles >> "%REPORT%" 2>&1
echo --- Network adapters --- >> "%REPORT%"
ipconfig /all >> "%REPORT%" 2>&1
echo --- Firewall state --- >> "%REPORT%"
netsh advfirewall show allprofiles state >> "%REPORT%" 2>&1
echo --- Hosts file (should be almost empty - extra lines can hijack websites) --- >> "%REPORT%"
type %SystemRoot%\System32\drivers\etc\hosts >> "%REPORT%" 2>&1
echo --- Resetting network (DNS flush, Winsock reset, IP reset) --- >> "%REPORT%"
ipconfig /flushdns >> "%REPORT%" 2>&1
netsh winsock reset >> "%REPORT%" 2>&1
netsh int ip reset >> "%REPORT%" 2>&1
echo Network reset done. A restart is needed for the reset to finish. >> "%REPORT%"
echo. >> "%REPORT%"

echo.
echo DONE. The report is on your Desktop: sentinel-pc-report.txt
echo Send that file to Shazza and she will read what it found.
pause
