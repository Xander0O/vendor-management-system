# SGC Procurement Pro - Local PowerShell Server with SMTP Email Engine
# Serves static files on port 8080 + handles POST /api/send-email via Gmail SMTP

$port = 8090
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")

function Send-SmtpEmail {
    param(
        [string]$SenderEmail,
        [string]$SenderPassword,
        [string]$RecipientEmail,
        [string]$Subject,
        [string]$Body
    )

    try {
        # Force TLS 1.2 — required by Gmail SMTP
        [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.SecurityProtocolType]::Tls12

        $smtpClient = New-Object System.Net.Mail.SmtpClient("smtp.gmail.com", 587)
        $smtpClient.EnableSsl = $true
        $smtpClient.Credentials = New-Object System.Net.NetworkCredential($SenderEmail, $SenderPassword)
        $smtpClient.Timeout = 30000  # 30 seconds timeout

        $mailMessage = New-Object System.Net.Mail.MailMessage
        $mailMessage.From = New-Object System.Net.Mail.MailAddress($SenderEmail, "SGC Procurement System")
        $mailMessage.To.Add($RecipientEmail)
        $mailMessage.Subject = $Subject
        $mailMessage.Body = $Body
        $mailMessage.IsBodyHtml = $false

        $smtpClient.Send($mailMessage)
        $smtpClient.Dispose()
        $mailMessage.Dispose()

        Write-Host "  [EMAIL SENT] To: $RecipientEmail | Subject: $Subject" -ForegroundColor Green
        return @{ success = $true; message = "Email delivered successfully to $RecipientEmail" }
    }
    catch {
        $errMsg = $_.Exception.Message
        # Provide actionable guidance on common errors
        if ($errMsg -match "Authentication Required" -or $errMsg -match "5\.7\.0") {
            $errMsg = "Gmail authentication failed. Make sure you're using a Google App Password (NOT your regular Gmail password). Go to myaccount.google.com > Security > 2-Step Verification > App Passwords to generate one."
        }
        elseif ($errMsg -match "5\.7\.8" -or $errMsg -match "Username and Password not accepted") {
            $errMsg = "Gmail rejected the credentials. The App Password may be wrong or revoked. Generate a new one at myaccount.google.com > Security > App Passwords."
        }
        Write-Host "  [EMAIL FAILED] To: $RecipientEmail | Error: $errMsg" -ForegroundColor Red
        return @{ success = $false; message = "SMTP Error: $errMsg" }
    }
}

function Read-RequestBody {
    param($Request)
    $reader = New-Object System.IO.StreamReader($Request.InputStream, $Request.ContentEncoding)
    $body = $reader.ReadToEnd()
    $reader.Close()
    return $body
}

try {
    $listener.Start()
    Write-Host ""
    Write-Host "  ====================================================" -ForegroundColor Cyan
    Write-Host "   SGC Procurement Pro - Server Active" -ForegroundColor Green
    Write-Host "   http://localhost:$port/" -ForegroundColor Yellow
    Write-Host "  ====================================================" -ForegroundColor Cyan
    Write-Host "  Static Files: Serving from $(Get-Location)"
    Write-Host "  Email Engine: Gmail SMTP on port 587 (TLS)"
    Write-Host "  Press Ctrl+C to stop." -ForegroundColor DarkGray
    Write-Host ""

    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $req = $context.Request
        $res = $context.Response

        # Add CORS headers for localhost
        $res.Headers.Add("Access-Control-Allow-Origin", "*")
        $res.Headers.Add("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        $res.Headers.Add("Access-Control-Allow-Headers", "Content-Type")

        # Handle CORS preflight
        if ($req.HttpMethod -eq "OPTIONS") {
            $res.StatusCode = 204
            $res.Close()
            continue
        }

        $rawPath = $req.Url.LocalPath

        # ============================
        # API ROUTE: POST /api/send-email
        # ============================
        if ($rawPath -eq "/api/send-email" -and $req.HttpMethod -eq "POST") {
            Write-Host "[$(Get-Date -Format 'HH:mm:ss')] POST /api/send-email" -ForegroundColor Magenta

            $bodyJson = Read-RequestBody -Request $req
            try {
                $data = $bodyJson | ConvertFrom-Json

                $senderEmail    = $data.sender_email
                $senderPassword = $data.sender_password
                $recipientEmail = $data.recipient_email
                $subject        = $data.subject
                $emailBody      = $data.body

                if (-not $senderEmail -or -not $senderPassword -or -not $recipientEmail) {
                    $result = @{ success = $false; message = "Missing required fields: sender_email, sender_password, recipient_email" }
                } else {
                    $result = Send-SmtpEmail -SenderEmail $senderEmail -SenderPassword $senderPassword -RecipientEmail $recipientEmail -Subject $subject -Body $emailBody
                }
            } catch {
                $result = @{ success = $false; message = "Invalid JSON body: $($_.Exception.Message)" }
            }

            $responseJson = $result | ConvertTo-Json
            $responseBytes = [System.Text.Encoding]::UTF8.GetBytes($responseJson)
            $res.ContentType = "application/json; charset=utf-8"
            $res.StatusCode = if ($result.success) { 200 } else { 400 }
            $res.ContentLength64 = $responseBytes.Length
            $res.OutputStream.Write($responseBytes, 0, $responseBytes.Length)
            $res.Close()
            continue
        }

        # ============================
        # API ROUTE: GET /api/health
        # ============================
        if ($rawPath -eq "/api/health" -and $req.HttpMethod -eq "GET") {
            $healthJson = '{"status":"ok","email_engine":"gmail_smtp","server":"powershell"}'
            $healthBytes = [System.Text.Encoding]::UTF8.GetBytes($healthJson)
            $res.ContentType = "application/json; charset=utf-8"
            $res.StatusCode = 200
            $res.ContentLength64 = $healthBytes.Length
            $res.OutputStream.Write($healthBytes, 0, $healthBytes.Length)
            $res.Close()
            continue
        }

        # ============================
        # STATIC FILE SERVER
        # ============================
        if ($rawPath -eq "/") { $rawPath = "/index.html" }
        if ($rawPath.StartsWith("/")) { $rawPath = $rawPath.Substring(1) }

        $localPath = Join-Path (Get-Location) $rawPath

        if (Test-Path $localPath -PathType Leaf) {
            $bytes = [System.IO.File]::ReadAllBytes($localPath)

            $ext = [System.IO.Path]::GetExtension($localPath).ToLower()
            switch ($ext) {
                ".html" { $res.ContentType = "text/html; charset=utf-8" }
                ".css"  { $res.ContentType = "text/css; charset=utf-8" }
                ".js"   { $res.ContentType = "application/javascript; charset=utf-8" }
                ".json" { $res.ContentType = "application/json; charset=utf-8" }
                ".png"  { $res.ContentType = "image/png" }
                ".jpg"  { $res.ContentType = "image/jpeg" }
                ".gif"  { $res.ContentType = "image/gif" }
                ".svg"  { $res.ContentType = "image/svg+xml" }
                ".ico"  { $res.ContentType = "image/x-icon" }
                default { $res.ContentType = "application/octet-stream" }
            }

            $res.ContentLength64 = $bytes.Length
            $res.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $res.StatusCode = 404
            $errorMsg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $rawPath")
            $res.ContentLength64 = $errorMsg.Length
            $res.OutputStream.Write($errorMsg, 0, $errorMsg.Length)
        }
        $res.Close()
    }
} catch {
    Write-Error "Server Error: $_"
} finally {
    $listener.Close()
    Write-Host "Server stopped."
}
