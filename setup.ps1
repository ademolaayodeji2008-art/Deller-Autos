# Deller Autos Setup Script for Windows
Write-Host "🚗 Deller Autos Setup Script" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js is installed: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js is not installed. Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Check if MongoDB is installed or running
Write-Host "Checking MongoDB..." -ForegroundColor Yellow
$mongoRunning = Get-Process mongod -ErrorAction SilentlyContinue
if ($mongoRunning) {
    Write-Host "✓ MongoDB is running" -ForegroundColor Green
} else {
    Write-Host "⚠ MongoDB is not running. You can:" -ForegroundColor Yellow
    Write-Host "  1. Install MongoDB locally and run 'mongod'" -ForegroundColor Yellow
    Write-Host "  2. Use MongoDB Atlas (cloud) - Update MONGODB_URI in .env" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Installing dependencies..." -ForegroundColor Yellow
Write-Host "=========================" -ForegroundColor Yellow

# Install backend dependencies
Write-Host "Installing backend dependencies..." -ForegroundColor Cyan
npm install

# Install frontend dependencies
Write-Host "Installing frontend dependencies..." -ForegroundColor Cyan
Set-Location client
npm install
Set-Location ..

# Create uploads folder
Write-Host ""
Write-Host "Creating uploads folder..." -ForegroundColor Yellow
New-Item -ItemType Directory -Path "uploads" -Force | Out-Null
Write-Host "✓ Uploads folder created" -ForegroundColor Green

# Check if .env exists
Write-Host ""
if (Test-Path ".env") {
    Write-Host "✓ .env file already exists" -ForegroundColor Green
} else {
    Write-Host "Creating .env file from template..." -ForegroundColor Yellow
    if (Test-Path ".env.example") {
        Copy-Item ".env.example" ".env"
        Write-Host "✓ .env file created. Please update it with your settings!" -ForegroundColor Green
        Write-Host "⚠ Important: Update these values in .env:" -ForegroundColor Yellow
        Write-Host "  - MONGODB_URI (if using Atlas)" -ForegroundColor Yellow
        Write-Host "  - JWT_SECRET (use a random string)" -ForegroundColor Yellow
        Write-Host "  - EMAIL_USER and EMAIL_PASS (for Gmail notifications)" -ForegroundColor Yellow
    } else {
        Write-Host "✗ .env.example not found" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "✓ Setup Complete!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "1. Update .env file with your MongoDB URI and email settings" -ForegroundColor White
Write-Host "2. Start MongoDB if using local installation" -ForegroundColor White
Write-Host "3. Create admin account (see QUICKSTART.md)" -ForegroundColor White
Write-Host "4. Run the application:" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor Cyan
Write-Host ""
Write-Host "For detailed instructions, see QUICKSTART.md" -ForegroundColor Yellow
