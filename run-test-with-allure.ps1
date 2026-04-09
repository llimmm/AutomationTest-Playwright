#!/usr/bin/env pwsh

Write-Host "Cleaning previous test results..." -ForegroundColor Yellow
Remove-Item -Recurse -Force allure-results -ErrorAction SilentlyContinue

Write-Host "Running Playwright tests with Allure reporter..." -ForegroundColor Green
npx playwright test --headed --project=chromium --reporter=allure-playwright

Write-Host "Generating Allure report..." -ForegroundColor Blue
allure generate allure-results --clean -o allure-report

Write-Host "Opening Allure report..." -ForegroundColor Magenta
allure open allure-report

Write-Host "Done!" -ForegroundColor Green
