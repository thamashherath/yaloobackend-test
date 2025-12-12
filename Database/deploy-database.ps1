# Gift Card Database Deployment Script
# PowerShell script for Windows

param(
    [switch]$Interactive,
    [switch]$Help,
    [string]$Host = "localhost",
    [int]$Port = 3306,
    [string]$User = "root",
    [string]$Password = ""
)

if ($Help) {
    Write-Host @"
🎯 Gift Card Database Deployment Tool

Usage: .\deploy-database.ps1 [options]

Parameters:
  -Interactive        Run in interactive mode to configure database settings
  -Help              Show this help message
  -Host <hostname>   Database host (default: localhost)
  -Port <port>       Database port (default: 3306)
  -User <username>   Database user (default: root)
  -Password <pass>   Database password (default: empty)

Examples:
  .\deploy-database.ps1
  .\deploy-database.ps1 -Interactive
  .\deploy-database.ps1 -Host "192.168.1.100" -User "admin" -Password "secret"

Environment Variables (alternative to parameters):
  DB_HOST, DB_PORT, DB_USER, DB_PASSWORD
"@
    exit 0
}

# Set environment variables if parameters are provided
if ($Host -ne "localhost") { $env:DB_HOST = $Host }
if ($Port -ne 3306) { $env:DB_PORT = $Port.ToString() }
if ($User -ne "root") { $env:DB_USER = $User }
if ($Password -ne "") { $env:DB_PASSWORD = $Password }

Write-Host "🚀 Starting Gift Card Database Deployment..." -ForegroundColor Green
Write-Host "=================================" -ForegroundColor Cyan

# Check if Node.js is installed
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js found: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found. Please install Node.js first." -ForegroundColor Red
    Write-Host "Download from: https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

# Navigate to Database directory
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptPath

Write-Host "📁 Current directory: $(Get-Location)" -ForegroundColor Cyan

# Check if package.json exists
if (-not (Test-Path "package.json")) {
    Write-Host "✗ package.json not found in current directory" -ForegroundColor Red
    exit 1
}

# Install dependencies
Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
try {
    npm install
    Write-Host "✓ Dependencies installed successfully" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed to install dependencies" -ForegroundColor Red
    Write-Host "Trying to install required packages individually..." -ForegroundColor Yellow
    try {
        npm install mysql2 dotenv
        Write-Host "✓ Dependencies installed successfully" -ForegroundColor Green
    } catch {
        Write-Host "✗ Failed to install dependencies even individually" -ForegroundColor Red
        exit 1
    }
}

# Run deployment
Write-Host "🎯 Starting database deployment..." -ForegroundColor Yellow

$arguments = @()
if ($Interactive) {
    $arguments += "--interactive"
}

try {
    if ($arguments.Count -gt 0) {
        & node deploy.js $arguments
    } else {
        & node deploy.js
    }
    
    $exitCode = $LASTEXITCODE
    if ($exitCode -eq 0) {
        Write-Host "🎉 Database deployment completed successfully!" -ForegroundColor Green
    } else {
        Write-Host "⚠ Database deployment completed with errors. Check the log for details." -ForegroundColor Yellow
    }
    exit $exitCode
} catch {
    Write-Host "💥 Deployment failed: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
