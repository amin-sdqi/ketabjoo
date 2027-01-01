
@echo off
cd /d "%~dp0"

git add .

git commit -m "Update website"

git push

echo.
echo Deployment completed!
pause
