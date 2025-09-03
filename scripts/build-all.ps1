$ErrorActionPreference = "Stop"
Push-Location "packages\shared"
npm run build
Pop-Location
Push-Location "apps\server"
npm run build
Pop-Location
Push-Location "apps\web"
npm run build
Pop-Location
Write-Host "所有模块构建完成"
