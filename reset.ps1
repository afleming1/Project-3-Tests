Push-Location $PSScriptRoot

java -jar Planetarium.jar --database-url "http://localhost" --planetarium-url localhost:8080 --environment test

Start-Sleep -Seconds 5
curl.exe -X POST http://localhost:8080/reset
Write-Host "planetarium.db is reset."

Pop-Location