$ErrorActionPreference = "Stop"
Start-Process powershell -ArgumentList "-NoExit","-Command","cd apps\server; npm run dev"
Start-Process powershell -ArgumentList "-NoExit","-Command","cd apps\web; npm run dev"
Write-Host "已启动 server 与 web 开发服务"
