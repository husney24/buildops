<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store, no-cache, must-revalidate');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed.']);
    exit;
}

// Verify Origin / Referer belongs to allowed hosts when header is present
$allowedHosts = ['buildopstech.com', 'www.buildopstech.com', 'localhost', '127.0.0.1'];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $originHost = strtolower((string)parse_url($origin, PHP_URL_HOST));
    if ($originHost === '' || !in_array($originHost, $allowedHosts, true)) {
        http_response_code(403);
        echo json_encode(['ok' => false, 'error' => 'Origin not permitted.']);
        exit;
    }
}

// Lightweight IP rate limiter (5 requests per 10 minutes per IP)
$clientIp = (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
$ipKey = hash('sha256', $clientIp);
$rateFile = rtrim(sys_get_temp_dir(), '/\\') . DIRECTORY_SEPARATOR . "buildopstech_rl_{$ipKey}.json";
$now = time();
$windowSeconds = 600;
$maxRequests = 5;

$timestamps = [];
if (is_file($rateFile)) {
    $decoded = json_decode((string)@file_get_contents($rateFile), true);
    if (is_array($decoded)) {
        $timestamps = array_values(array_filter(
            $decoded,
            static fn($ts): bool => is_int($ts) && ($now - $ts) < $windowSeconds
        ));
    }
}

if (count($timestamps) >= $maxRequests) {
    http_response_code(429);
    echo json_encode([
        'ok' => false,
        'error' => 'Too many inquiries submitted recently. Please wait a few minutes or email founders@buildopstech.com.'
    ]);
    exit;
}

$rawInput = file_get_contents('php://input');
if ($rawInput !== false && strlen($rawInput) > 32768) {
    http_response_code(413);
    echo json_encode(['ok' => false, 'error' => 'Request payload too large.']);
    exit;
}

$data = json_decode($rawInput ?: '', true);
if (!is_array($data)) {
    $data = $_POST;
}

// Silent honeypot trap for automated bots
if (!empty($data['website_url'])) {
    http_response_code(200);
    echo json_encode(['ok' => true]);
    exit;
}

$cleanHeader = static function (string $val, int $maxLen = 200): string {
    $cleaned = trim(str_replace(["\r", "\n", "\0"], ' ', $val));
    return function_exists('mb_substr') ? mb_substr($cleaned, 0, $maxLen, 'UTF-8') : substr($cleaned, 0, $maxLen);
};

$name             = $cleanHeader((string)($data['name'] ?? ''), 120);
$email            = $cleanHeader((string)($data['email'] ?? ''), 160);
$company          = $cleanHeader((string)($data['company'] ?? ''), 160);
$website          = $cleanHeader((string)($data['website'] ?? ''), 255);
$engagementMode   = $cleanHeader((string)($data['engagementMode'] ?? ($data['timeline'] ?? 'Not specified')), 140);
$serviceInterest  = $cleanHeader((string)($data['serviceInterest'] ?? 'General Business Inquiry'), 200);
$projectStage     = $cleanHeader((string)($data['projectStage'] ?? 'Not specified'), 140);
$budgetRange      = $cleanHeader((string)($data['budgetRange'] ?? 'To be scoped during consultation'), 140);
$preferredContact = $cleanHeader((string)($data['preferredContact'] ?? 'Email'), 80);

$requiredServicesList = [];
if (isset($data['requiredServices']) && is_array($data['requiredServices'])) {
    foreach (array_slice($data['requiredServices'], 0, 20) as $srv) {
        if (is_string($srv)) {
            $item = $cleanHeader($srv, 100);
            if ($item !== '') {
                $requiredServicesList[] = $item;
            }
        }
    }
}

$rawBrief = trim((string)($data['projectBrief'] ?? ''));
$projectBrief = function_exists('mb_substr') ? mb_substr($rawBrief, 0, 5000, 'UTF-8') : substr($rawBrief, 0, 5000);

if ($name === '' || strlen($name) < 2 || $email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Please enter your full name and a valid business email address.']);
    exit;
}

if ($projectBrief === '' || strlen($projectBrief) < 10) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Please include a brief description of your project or business requirements.']);
    exit;
}

if ($website !== '' && !preg_match('/^https?:\/\/.+/i', $website)) {
    $website = 'https://' . $website;
}
if ($website !== '' && !filter_var($website, FILTER_VALIDATE_URL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Please enter a valid website URL or leave the website field blank.']);
    exit;
}

$configPath = __DIR__ . '/mail-config.php';
if (!is_file($configPath)) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Mail service is not configured on this server yet. Please email founders@buildopstech.com directly.']);
    exit;
}

$config = require $configPath;
$smtpHost = (string)($config['smtp_host'] ?? 'smtp.hostinger.com');
$smtpPort = (int)($config['smtp_port'] ?? 465);
$smtpUser = (string)($config['smtp_user'] ?? '');
$smtpPass = (string)($config['smtp_pass'] ?? '');
$fromName = (string)($config['from_name'] ?? 'BuildOpsTech Website');
$toEmail  = (string)($config['to_email'] ?? $smtpUser);

if ($smtpUser === '' || $smtpPass === '' || $smtpPass === 'PASTE_YOUR_HOSTINGER_EMAIL_PASSWORD_HERE') {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'Mail credentials are not yet configured. Please email founders@buildopstech.com directly.'
    ]);
    exit;
}

function smtpSendHostinger(
    string $host,
    int $port,
    string $user,
    string $pass,
    string $fromEmail,
    string $fromName,
    string $toEmail,
    string $replyToEmail,
    string $replyToName,
    string $subject,
    string $htmlBody,
    string $textBody
): array {
    $socket = @stream_socket_client(
        "ssl://{$host}:{$port}",
        $errno,
        $errstr,
        15,
        STREAM_CLIENT_CONNECT
    );

    if (!$socket) {
        return [false, "SMTP connection failed ({$errno}): {$errstr}"];
    }

    stream_set_timeout($socket, 15);

    $readResponse = static function () use ($socket): array {
        $lines = '';
        $code = 0;
        while (($line = fgets($socket, 515)) !== false) {
            $lines .= $line;
            if (preg_match('/^(\d{3})([ -])/', $line, $m)) {
                $code = (int)$m[1];
                if ($m[2] === ' ') {
                    break;
                }
            } else {
                break;
            }
        }
        return [$code, trim($lines)];
    };

    $expect = static function (array $expectedCodes, string $step) use ($readResponse, $socket): void {
        [$code, $resp] = $readResponse();
        if (!in_array($code, $expectedCodes, true)) {
            fclose($socket);
            throw new RuntimeException("SMTP error at {$step} ({$code}): {$resp}");
        }
    };

    $writeCmd = static function (string $cmd) use ($socket): void {
        fwrite($socket, $cmd . "\r\n");
    };

    try {
        $expect([220], 'greeting');

        $serverDomain = $_SERVER['HTTP_HOST'] ?? 'buildopstech.com';
        $serverDomain = preg_replace('/[^a-zA-Z0-9.\-]/', '', explode(':', $serverDomain)[0]) ?: 'buildopstech.com';

        $writeCmd("EHLO {$serverDomain}");
        $expect([250], 'EHLO');

        $writeCmd('AUTH LOGIN');
        $expect([334], 'AUTH LOGIN');

        $writeCmd(base64_encode($user));
        $expect([334], 'AUTH USER');

        $writeCmd(base64_encode($pass));
        $expect([235], 'AUTH PASS');

        $writeCmd("MAIL FROM:<{$fromEmail}>");
        $expect([250], 'MAIL FROM');

        $writeCmd("RCPT TO:<{$toEmail}>");
        $expect([250, 251], 'RCPT TO');

        $writeCmd('DATA');
        $expect([354], 'DATA');

        $boundary = 'BuildOpsTech_' . bin2hex(random_bytes(12));
        $fromDomain = str_contains($fromEmail, '@') ? explode('@', $fromEmail, 2)[1] : 'buildopstech.com';
        $messageId = sprintf('<%s.%s@%s>', gmdate('YmdHis'), bin2hex(random_bytes(8)), $fromDomain);

        $formatHeaderText = static function (string $str): string {
            if (preg_match('/[^\x20-\x7E]/', $str)) {
                return '=?UTF-8?B?' . base64_encode($str) . '?=';
            }
            return $str;
        };

        $formatAddressName = static function (string $val) use ($formatHeaderText): string {
            $clean = str_replace(['"', '\\'], '', $val);
            if ($clean === '') {
                return '';
            }
            if (preg_match('/[^\x20-\x7E]/', $clean)) {
                return $formatHeaderText($clean) . ' ';
            }
            return '"' . $clean . '" ';
        };

        $safeFromName  = $formatAddressName($fromName);
        $safeReplyName = $formatAddressName($replyToName);
        $safeSubject   = $formatHeaderText($subject);

        $headers = [
            'Date: ' . date('r'),
            "Message-ID: {$messageId}",
            "From: {$safeFromName}<{$fromEmail}>",
            "To: \"BuildOpsTech\" <{$toEmail}>",
            "Reply-To: {$safeReplyName}<{$replyToEmail}>",
            "Subject: {$safeSubject}",
            'MIME-Version: 1.0',
            "Content-Type: multipart/alternative; boundary=\"{$boundary}\"",
        ];

        $normalizeCrlf = static fn(string $s): string => preg_replace('/\r\n|\r|\n/', "\r\n", $s);

        $body = implode("\r\n", [
            "--{$boundary}",
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: quoted-printable',
            '',
            quoted_printable_encode($normalizeCrlf($textBody)),
            "--{$boundary}",
            'Content-Type: text/html; charset=UTF-8',
            'Content-Transfer-Encoding: quoted-printable',
            '',
            quoted_printable_encode($normalizeCrlf($htmlBody)),
            "--{$boundary}--",
            '',
        ]);

        $message = implode("\r\n", $headers) . "\r\n\r\n" . $body;
        $message = preg_replace('/^\./m', '..', $message);

        fwrite($socket, $message . "\r\n.\r\n");
        $expect([250], 'message body');

        $writeCmd('QUIT');
        fclose($socket);
        return [true, null];
    } catch (Throwable $e) {
        if (is_resource($socket)) {
            @fclose($socket);
        }
        return [false, $e->getMessage()];
    }
}

$esc = static fn(string $v): string => htmlspecialchars($v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$companyDisplay = $company !== '' ? $company : 'Not specified';
$websiteDisplay = $website !== '' ? $website : 'Not specified';
$servicesDisplay = count($requiredServicesList) > 0 ? implode(', ', $requiredServicesList) : $serviceInterest;
$submittedAt = gmdate('Y-m-d H:i:s') . ' UTC';

$subject = "BuildOpsTech Consultation: {$serviceInterest} - {$name}" . ($company !== '' ? " ({$company})" : '');

$textBody = implode("\n", [
    "BuildOpsTech - New Business Consultation Inquiry",
    "",
    "Client Name:        {$name}",
    "Business Email:     {$email}",
    "Company:            {$companyDisplay}",
    "Website:            {$websiteDisplay}",
    "Project Focus:      {$serviceInterest}",
    "Required Services:  {$servicesDisplay}",
    "Partnership Style:  {$engagementMode}",
    "Business Stage:     {$projectStage}",
    "Scope / Budget:     {$budgetRange}",
    "Preferred Contact:  {$preferredContact}",
    "Submitted (UTC):    {$submittedAt}",
    "",
    "Project Description:",
    $projectBrief,
    "",
    "Reply directly to reach {$name} ({$email}).",
]);

$briefHtml = nl2br($esc($projectBrief));

$htmlBody = <<<HTML
<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:24px;background-color:#F8FAFC;color:#0F172A;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <div style="max-width:620px;margin:0 auto;background-color:#FFFFFF;border:1px solid #E2E8F0;border-top:3px solid #FF5E2B;border-radius:6px;overflow:hidden;">
    <div style="padding:20px 24px;border-bottom:1px solid #E2E8F0;">
      <div style="font-size:11px;font-weight:700;letter-spacing:0.8px;color:#FF5E2B;text-transform:uppercase;">BuildOpsTech - Consultation Inquiry</div>
      <h2 style="margin:6px 0 0;font-size:19px;color:#0F172A;">{$esc($serviceInterest)}</h2>
    </div>
    <div style="padding:24px;">
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        <tr><td style="padding:7px 0;color:#64748B;width:155px;border-bottom:1px solid #F1F5F9;">Name</td><td style="padding:7px 0;color:#0F172A;font-weight:600;border-bottom:1px solid #F1F5F9;">{$esc($name)}</td></tr>
        <tr><td style="padding:7px 0;color:#64748B;border-bottom:1px solid #F1F5F9;">Business Email</td><td style="padding:7px 0;border-bottom:1px solid #F1F5F9;"><a href="mailto:{$esc($email)}" style="color:#EA4C15;text-decoration:none;font-weight:600;">{$esc($email)}</a></td></tr>
        <tr><td style="padding:7px 0;color:#64748B;border-bottom:1px solid #F1F5F9;">Company</td><td style="padding:7px 0;color:#0F172A;border-bottom:1px solid #F1F5F9;">{$esc($companyDisplay)}</td></tr>
        <tr><td style="padding:7px 0;color:#64748B;border-bottom:1px solid #F1F5F9;">Website</td><td style="padding:7px 0;color:#0F172A;border-bottom:1px solid #F1F5F9;">{$esc($websiteDisplay)}</td></tr>
        <tr><td style="padding:7px 0;color:#64748B;border-bottom:1px solid #F1F5F9;">Required Services</td><td style="padding:7px 0;color:#0F172A;border-bottom:1px solid #F1F5F9;">{$esc($servicesDisplay)}</td></tr>
        <tr><td style="padding:7px 0;color:#64748B;border-bottom:1px solid #F1F5F9;">Engagement Scope</td><td style="padding:7px 0;color:#0F172A;border-bottom:1px solid #F1F5F9;">{$esc($engagementMode)}</td></tr>
        <tr><td style="padding:7px 0;color:#64748B;border-bottom:1px solid #F1F5F9;">Business Stage</td><td style="padding:7px 0;color:#0F172A;border-bottom:1px solid #F1F5F9;">{$esc($projectStage)}</td></tr>
        <tr><td style="padding:7px 0;color:#64748B;border-bottom:1px solid #F1F5F9;">Budget / Scope</td><td style="padding:7px 0;color:#0F172A;border-bottom:1px solid #F1F5F9;">{$esc($budgetRange)}</td></tr>
        <tr><td style="padding:7px 0;color:#64748B;border-bottom:1px solid #F1F5F9;">Preferred Contact</td><td style="padding:7px 0;color:#059669;font-weight:600;border-bottom:1px solid #F1F5F9;">{$esc($preferredContact)}</td></tr>
        <tr><td style="padding:7px 0;color:#64748B;">Submitted (UTC)</td><td style="padding:7px 0;color:#64748B;">{$submittedAt}</td></tr>
      </table>

      <div style="margin-top:20px;padding:16px;background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:5px;">
        <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#64748B;margin-bottom:8px;">Project Description</div>
        <div style="font-size:13px;line-height:1.6;color:#1E293B;">{$briefHtml}</div>
      </div>
    </div>
  </div>
</body>
</html>
HTML;

[$sent, $error] = smtpSendHostinger(
    $smtpHost,
    $smtpPort,
    $smtpUser,
    $smtpPass,
    $smtpUser,
    $fromName,
    $toEmail,
    $email,
    $name,
    $subject,
    $htmlBody,
    $textBody
);

if (!$sent) {
    error_log('BuildOpsTech SMTP failure: ' . ($error ?? 'unknown error'));
    http_response_code(502);
    echo json_encode([
        'ok' => false,
        'error' => 'Unable to send inquiry right now. Please email founders@buildopstech.com directly.'
    ]);
    exit;
}

// Record rate-limit timestamp only on accepted delivery
$timestamps[] = $now;
@file_put_contents($rateFile, json_encode($timestamps), LOCK_EX);

http_response_code(200);
echo json_encode(['ok' => true, 'message' => 'Consultation inquiry delivered to founders@buildopstech.com']);
