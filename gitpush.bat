
@echo off
title Git Auto Push

echo ================================
echo       Git Auto Push
echo ================================

git add .

set /p commitmsg="Enter commit message (leave empty for random): "

if "%commitmsg%"=="" set "commitmsg=Auto commit %RANDOM%"

git commit -m "%commitmsg%"

git push -u origin main --force-with-lease

echo.
echo ================================
echo       Git Push Completed
echo ================================

pause
