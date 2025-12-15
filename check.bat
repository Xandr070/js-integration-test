@echo off
echo ========================================
echo    Проверка проекта Jenkins JS Integration
echo ========================================
echo.

echo [1/5] Проверка версий Node.js и npm...
node --version
npm --version
echo.

echo [2/5] Проверка структуры файлов...
dir /b /s *.js *.json Jenkinsfile
echo.

echo [3/5] Установка зависимостей...
call npm install
echo.

echo [4/5] Проверка установленных пакетов...
call npm list --depth=0
echo.

echo [5/5] Запуск интеграционных тестов...
call npm run test:integration -- --verbose
echo.

echo ========================================
echo    Проверка завершена!
echo ========================================
pause

