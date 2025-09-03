$ErrorActionPreference = "Stop"
Push-Location "packages\shared"
npm install
Pop-Location
Push-Location "apps\server"
npm install
Pop-Location
Push-Location "apps\web"
npm install
Pop-Location
Write-Host "依赖安装完成"
