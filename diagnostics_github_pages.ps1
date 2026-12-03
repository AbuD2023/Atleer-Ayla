# Diagnostics script for GitHub Pages connectivity
# Generates diagnostics_output.txt in the current folder.

$outFile = "diagnostics_output.txt"
"Diagnostics run at: $(Get-Date -Format 'u')" | Out-File -FilePath $outFile -Encoding utf8
"" | Out-File -FilePath $outFile -Encoding utf8 -Append

function Run-Cmd([string]$title, [ScriptBlock]$cmd) {
    "=== $title ===" | Out-File -FilePath $outFile -Append -Encoding utf8
    try {
        & $cmd 2>&1 | Out-File -FilePath $outFile -Append -Encoding utf8
    } catch {
        $_ | Out-File -FilePath $outFile -Append -Encoding utf8
    }
    "" | Out-File -FilePath $outFile -Append -Encoding utf8
}

# Target
$domain = "abud2023.github.io"
$projectUrl = "https://abud2023.github.io/Atleer-Ayla/"

Run-Cmd "Resolve DNS (nslookup) - system default" { nslookup $domain }
Run-Cmd "Resolve DNS (nslookup) via Cloudflare 1.1.1.1" { nslookup $domain 1.1.1.1 }
Run-Cmd "Resolve DNS (nslookup) via Google 8.8.8.8" { nslookup $domain 8.8.8.8 }

Run-Cmd "Get DNS client server addresses (IPv4)" { try { Get-DnsClientServerAddress -AddressFamily IPv4 } catch { ipconfig /all } }

Run-Cmd "Traceroute (tracert)" { tracert $domain }
Run-Cmd "TraceRoute Test-NetConnection" { Test-NetConnection $domain -TraceRoute }

Run-Cmd "Flush DNS cache (ipconfig /flushdns)" { ipconfig /flushdns }

Run-Cmd "Ping host (4 packets)" { ping $domain -n 4 }

Run-Cmd "Invoke-WebRequest (project URL) - verbose" { try { Invoke-WebRequest -Uri $projectUrl -UseBasicParsing -Verbose -TimeoutSec 15 } catch { $_ } }

Run-Cmd "curl verbose (if available)" { try { curl -v $projectUrl } catch { "curl not available or failed" } }

Run-Cmd "WinHTTP proxy settings" { netsh winhttp show proxy }

Run-Cmd "Show IPv6 interfaces" { netsh interface ipv6 show interfaces }

# Read hosts file
$hostsPath = "$env:SystemRoot\System32\drivers\etc\hosts"
Run-Cmd "Hosts file content ($hostsPath)" { try { Get-Content -Path $hostsPath -ErrorAction Stop } catch { "Cannot read hosts file (permission?)" } }

Run-Cmd "Network adapters (ipconfig /all)" { ipconfig /all }

Run-Cmd "Route print (first 60 lines)" { route print | Select-Object -First 60 }

"Diagnostics saved to: $pwd\$outFile" | Out-File -FilePath $outFile -Append -Encoding utf8

Write-Host "Diagnostics complete. See file: $pwd\$outFile"
Write-Host "If you want, attach the file here or paste its content for analysis." -ForegroundColor Yellow
