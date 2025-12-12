# PowerShell script to add comprehensive logging to all microservices
# This script will add Logger imports and logger instances to all service files

Write-Host "Starting to add comprehensive logging to all microservices..." -ForegroundColor Green

# Define the base directory
$baseDir = "C:\Users\sahan\Desktop\gift-card-app\backend"

# Define all microservices
$services = @(
    "admin-service",
    "auth-service", 
    "complaint-service",
    "giftcard-service",
    "log-service",
    "merchant-service",
    "notification-service",
    "transaction-service",
    "user-service"
)

function Add-LoggerImport {
    param(
        [string]$filePath
    )
    
    if (Test-Path $filePath) {
        $content = Get-Content $filePath -Raw
        
        # Check if Logger is already imported
        if ($content -notmatch "import.*Logger.*from '@nestjs/common'") {
            # Add Logger to existing @nestjs/common import
            if ($content -match "import\s*\{\s*([^}]+)\s*\}\s*from\s*'@nestjs/common'") {
                $imports = $matches[1]
                if ($imports -notmatch "Logger") {
                    $newImports = $imports.Trim() + ", Logger"
                    $content = $content -replace "import\s*\{\s*([^}]+)\s*\}\s*from\s*'@nestjs/common'", "import { $newImports } from '@nestjs/common'"
                }
            }
            # If no @nestjs/common import exists, add it
            elseif ($content -notmatch "from '@nestjs/common'") {
                $content = "import { Logger } from '@nestjs/common';`n" + $content
            }
        }
        
        Set-Content $filePath $content -NoNewline
        Write-Host "Added Logger import to: $filePath" -ForegroundColor Yellow
    }
}

function Add-LoggerInstance {
    param(
        [string]$filePath,
        [string]$className
    )
    
    if (Test-Path $filePath) {
        $content = Get-Content $filePath -Raw
        
        # Check if logger instance already exists
        if ($content -notmatch "private readonly logger = new Logger") {
            # Add logger instance after class declaration
            $pattern = "(@Injectable\(\)\s*export class $className\s*\{)"
            if ($content -match $pattern) {
                $replacement = "$1`n  private readonly logger = new Logger($className.name);`n"
                $content = $content -replace $pattern, $replacement
                
                Set-Content $filePath $content -NoNewline
                Write-Host "Added logger instance to: $filePath" -ForegroundColor Yellow
            }
        }
    }
}

# Process each service
foreach ($service in $services) {
    Write-Host "`nProcessing $service..." -ForegroundColor Cyan
    
    $serviceDir = Join-Path -Path $baseDir -ChildPath $service | Join-Path -ChildPath "src"
    
    if (Test-Path $serviceDir) {
        # Find all TypeScript service and controller files
        $tsFiles = Get-ChildItem -Path $serviceDir -Filter "*.ts" -Recurse | Where-Object { 
            $_.Name -match "\.(service|controller)\.ts$" -and 
            $_.Name -notmatch "\.(spec|test)\.ts$" 
        }
        
        foreach ($file in $tsFiles) {
            Write-Host "  Processing: $($file.Name)" -ForegroundColor White
            
            # Extract class name from file
            $content = Get-Content $file.FullName -Raw
            if ($content -match "export class (\w+)") {
                $className = $matches[1]
                
                # Add Logger import
                Add-LoggerImport -filePath $file.FullName
                
                # Add Logger instance
                Add-LoggerInstance -filePath $file.FullName -className $className
                
                Write-Host "    Updated class: $className" -ForegroundColor Green
            }
        }
    }
    else {
        Write-Host "  Service directory not found: $serviceDir" -ForegroundColor Red
    }
}

Write-Host "`nLogging setup completed for all microservices!" -ForegroundColor Green
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Add logging statements to individual methods in each service" -ForegroundColor White
Write-Host "2. Replace console.log statements with this.logger.log" -ForegroundColor White
Write-Host "3. Add error logging with this.logger.error" -ForegroundColor White
Write-Host "4. Add debug logging with this.logger.debug" -ForegroundColor White
