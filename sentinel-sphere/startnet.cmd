@echo off
REM ============================================================
REM  SENTINEL AUTO-RUN HOOK for a WinPE boot stick (Norton-style)
REM  When this file is placed inside the boot image at
REM  Windows\System32\startnet.cmd, Windows PE runs it
REM  AUTOMATICALLY at boot - no typing, no menus.
REM  It starts networking, then hands over to the Sentinel
REM  recovery program on the stick itself.
REM ============================================================

wpeinit

echo.
echo ============================================
echo   SENTINEL RECOVERY - AUTO START
echo ============================================
echo.

REM Find the drive letter the USB stick landed on
set FOUND=
for %%D in (C D E F G H I J) do (
  if exist %%D:\SENTINEL-RECOVERY.bat set FOUND=%%D:
)
if defined FOUND (
  echo Sentinel found on %FOUND% - starting the fix...
  call %FOUND%\SENTINEL-RECOVERY.bat
) else (
  echo Sentinel program not found on any drive.
  echo Make sure SENTINEL-RECOVERY.bat is on the root of the stick.
)

echo.
echo Sentinel finished. You can restart the PC now.
pause
