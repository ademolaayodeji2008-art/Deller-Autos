# Script to create admin account for Deller Autos
Write-Host "🔐 Deller Autos - Create Admin Account" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# Check if server is running
Write-Host "Checking if server is running..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/health" -Method Get -ErrorAction Stop
    Write-Host "✓ Server is running" -ForegroundColor Green
} catch {
    Write-Host "✗ Server is not running. Please start the server first:" -ForegroundColor Red
    Write-Host "  npm run server" -ForegroundColor Yellow
    Write-Host ""
    exit 1
}

Write-Host ""
Write-Host "Enter admin details:" -ForegroundColor Yellow
Write-Host ""

# Get admin details
$username = Read-Host "Username (default: admin)"
if ([string]::IsNullOrWhiteSpace($username)) {
    $username = "admin"
}

$email = Read-Host "Email (default: admin@dellerautos.com)"
if ([string]::IsNullOrWhiteSpace($email)) {
    $email = "admin@dellerautos.com"
}

$password = Read-Host "Password (default: admin123)" -AsSecureString
$passwordPlain = [Runtime.InteropServices.Marshal]::PtrToStringAuto(
    [Runtime.InteropServices.Marshal]::SecureStringToBSTR($password)
)
if ([string]::IsNullOrWhiteSpace($passwordPlain)) {
    $passwordPlain = "admin123"
}

Write-Host ""
Write-Host "Creating admin account..." -ForegroundColor Yellow

# Create admin
$body = @{
    username = $username
    email = $email
    password = $passwordPlain
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method Post -Body $body -ContentType "application/json"
    Write-Host ""
    Write-Host "✓ Admin account created successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Login Details:" -ForegroundColor Cyan
    Write-Host "  Username: $username" -ForegroundColor White
    Write-Host "  Password: $passwordPlain" -ForegroundColor White
    Write-Host "  Email: $email" -ForegroundColor White
    Write-Host ""
    Write-Host "You can now login at: http://localhost:3000/admin/login" -ForegroundColor Yellow
} catch {
    $errorMessage = $_.Exception.Message
    Write-Host ""
    Write-Host "✗ Failed to create admin account" -ForegroundColor Red
    
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $reader.BaseStream.Position = 0
        $responseBody = $reader.ReadToEnd()
        Write-Host "Error: $responseBody" -ForegroundColor Red
    } else {
        Write-Host "Error: $errorMessage" -ForegroundColor Red
    }
    
    Write-Host ""
    Write-Host "Common issues:" -ForegroundColor Yellow
    Write-Host "  - Admin already exists (use different username/email)" -ForegroundColor White
    Write-Host "  - MongoDB not connected" -ForegroundColor White
    Write-Host "  - Server not running properly" -ForegroundColor White
}

Write-Host ""
