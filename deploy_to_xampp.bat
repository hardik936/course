@echo off
echo Deploying Acadify to XAMPP...

set XAMPP_DIR=C:\xampp\htdocs\acadify

if not exist "C:\xampp\htdocs" (
    echo [ERROR] XAMPP htdocs directory not found at C:\xampp\htdocs.
    echo Please install XAMPP or modify this script with your path.
    pause
    exit /b
)

if not exist "%XAMPP_DIR%" (
    echo Creating directory %XAMPP_DIR%...
    mkdir "%XAMPP_DIR%"
)

echo Copying files...
copy index.html "%XAMPP_DIR%\"
copy style.css "%XAMPP_DIR%\"
copy main.js "%XAMPP_DIR%\"
copy db_schema.sql "%XAMPP_DIR%\"

if not exist "%XAMPP_DIR%\api" mkdir "%XAMPP_DIR%\api"
copy api\*.* "%XAMPP_DIR%\api\"

echo.
echo [SUCCESS] Files deployed to %XAMPP_DIR%
echo 1. Start Apache and MySQL in XAMPP Control Panel.
echo 2. Import 'db_schema.sql' in phpMyAdmin.
echo 3. Open http://localhost/acadify in your browser.
echo.
pause
