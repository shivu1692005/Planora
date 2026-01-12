# ============================================
# install_requirements.ps1
# ============================================
# Purpose: Install chatbot dependencies globally (no virtual environment)
# ============================================

Write-Host "Installing global Python dependencies..."

# Step 1: Check if Python is installed
if (!(Get-Command python -ErrorAction SilentlyContinue)) {
    Write-Host "Python is not installed. Please install Python 3.10+ first."
    exit
}

# Step 2: Create requirements.txt if not exists
$reqFile = "requirements.txt"

if (!(Test-Path $reqFile)) {
    Write-Host "Creating requirements.txt file..."
    $content = @"
Flask==3.0.3
google-generativeai==0.6.0
pymongo==4.10.1
dnspython==2.6.1
psutil==6.0.0
requests==2.32.3
python-dotenv==1.0.1
"@
    Set-Content -Path $reqFile -Value $content -Encoding UTF8
}

# Step 3: Upgrade pip and install dependencies globally
Write-Host "Upgrading pip and installing all dependencies globally..."
python -m pip install --upgrade pip
python -m pip install -r $reqFile

# Step 4: Verify installation
Write-Host "Installed packages:"
python -m pip list

Write-Host ""
Write-Host "All requirements have been installed globally!"
