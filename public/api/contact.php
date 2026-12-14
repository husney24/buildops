<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

// Allow same-origin and local dev preflight cleanly
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$rawInput = file_get_contents('php://input');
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

$cleanHeader = static function (string $val): string {
    return trim(str_replace(["\r", "\n", "\0"], ' ', $val));
};

$name            = $cleanHeader((string)($data['name'] ?? ''));
$email           = $cleanHeader((string)($data['email'] ?? ''));
$company         = $cleanHeader((string)($data['company'] ?? 'Not specified'));
$serviceInterest = $cleanHeader((string)($data['serviceInterest'] ?? 'General Engineering Inquiry'));
$projectStage    = $cleanHeader((string)($data['projectStage'] ?? 'Not specified'));
$timeline        = $cleanHeader((string)($data['timeline'] ?? 'Not specified'));
$projectBrief    = trim((string)($data['projectBrief'] ?? ''));

if ($name === '' || $email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Please enter a valid full name and work email address.']);
    exit;
}

$configPath = __DIR__ . '/mail-config.php';
if (!is_file($configPath)) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Mail configuration file is missing on server.']);
    exit;
}

$config = require $configPath;
$smtpHost = (string)($config['smtp_host'] ?? 'smtp.hostinger.com');
$smtpPort = (int)($config['smtp_port'] ?? 465);
$smtpUser = (string)($config['smtp_user'] ?? '');
$smtpPass = (string)($config['smtp_pass'] ?? '');
$fromName = (string)($config['from_name'] ?? 'BuildOps Tech');
$toEmail  = (string)($config['to_email'] ?? $smtpUser);

if ($smtpUser === '' || $smtpPass === '' || $smtpPass === 'PASTE_YOUR_HOSTINGER_EMAIL_PASSWORD_HERE') {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'Server mail credentials not configured yet. Update api/mail-config.php on Hostinger.'
    ]);
    exit;
}

/**
 * Minimal RFC-compliant SMTP over TLS client (port 465) for Hostinger Mail.
 */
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
            throw new RuntimeException("SMTP error at {$step} (HTTP-mapped {$code}): {$resp}");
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

        $boundary = 'BuildOps_' . bin2hex(random_bytes(12));
        $fromDomain = str_contains($fromEmail, '@') ? explode('@', $fromEmail, 2)[1] : 'buildopstech.com';
        $messageId = sprintf('<%s.%s@%s>', gmdate('YmdHis'), bin2hex(random_bytes(8)), $fromDomain);

        $formatHeaderText = static function (string $str): string {
            if (preg_match('/[^\x20-\x7E]/', $str)) {
                return '=?UTF-8?B?' . base64_encode($str) . '?=';
            }
            return $str;
        };

        $formatAddressName = static function (string $name) use ($formatHeaderText): string {
            $clean = str_replace(['"', '\\'], '', $name);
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
            "To: \"BuildOps Founders\" <{$toEmail}>",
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
        // RFC 5321 transparency: escape any line starting with a single dot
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
$briefDisplay = $projectBrief !== '' ? $projectBrief : 'No project brief provided.';
$submittedAt = gmdate('Y-m-d H:i:s') . ' UTC';

$subject = "Project Inquiry: {$serviceInterest} - {$name}" . ($company !== '' ? " ({$company})" : '');

$textBody = implode("\n", [
    "BuildOps Tech - New Engineering Project Inquiry",
    "",
    "A prospective client submitted the engineering request form on buildopstech.com.",
    "",
    "Client Name:     {$name}",
    "Work Email:      {$email}",
    "Organization:    " . ($company !== '' ? $company : 'Not specified'),
    "Primary Need:    {$serviceInterest}",
    "Project Stage:   {$projectStage}",
    "Start Horizon:   {$timeline}",
    "Submitted At:    {$submittedAt}",
    "",
    "Project Goals & Requirements:",
    $briefDisplay,
    "",
    "Reply directly to this email to respond to {$name} ({$email}).",
]);

$briefHtml = nl2br($esc($briefDisplay));
$companyHtml = $esc($company !== '' ? $company : 'Not specified');

$htmlBody = <<<HTML
<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:24px;background-color:#F8FAFC;color:#0F172A;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background-color:#FFFFFF;border:1px solid #E2E8F0;border-top:3px solid #FF5E2B;border-radius:6px;overflow:hidden;">
    <div style="padding:20px 24px;border-bottom:1px solid #E2E8F0;">
      <div style="font-size:11px;font-weight:700;letter-spacing:0.8px;color:#FF5E2B;text-transform:uppercase;">BuildOps Tech - Project Inquiry</div>
      <h2 style="margin:6px 0 0;font-size:19px;color:#0F172A;">{$esc($serviceInterest)}</h2>
    </div>
    <div style="padding:24px;">
      <p style="margin:0 0 16px;font-size:14px;color:#334155;line-height:1.5;">
        A new engineering request was submitted via buildopstech.com. Reply directly to this email to reach the sender.
      </p>
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        <tr><td style="padding:7px 0;color:#64748B;width:140px;border-bottom:1px solid #F1F5F9;">Full Name</td><td style="padding:7px 0;color:#0F172A;font-weight:600;border-bottom:1px solid #F1F5F9;">{$esc($name)}</td></tr>
        <tr><td style="padding:7px 0;color:#64748B;border-bottom:1px solid #F1F5F9;">Work Email</td><td style="padding:7px 0;border-bottom:1px solid #F1F5F9;"><a href="mailto:{$esc($email)}" style="color:#EA4C15;text-decoration:none;font-weight:600;">{$esc($email)}</a></td></tr>
        <tr><td style="padding:7px 0;color:#64748B;border-bottom:1px solid #F1F5F9;">Organization</td><td style="padding:7px 0;color:#0F172A;border-bottom:1px solid #F1F5F9;">{$companyHtml}</td></tr>
        <tr><td style="padding:7px 0;color:#64748B;border-bottom:1px solid #F1F5F9;">Project Stage</td><td style="padding:7px 0;color:#0F172A;border-bottom:1px solid #F1F5F9;">{$esc($projectStage)}</td></tr>
        <tr><td style="padding:7px 0;color:#64748B;border-bottom:1px solid #F1F5F9;">Start Horizon</td><td style="padding:7px 0;color:#059669;font-weight:600;border-bottom:1px solid #F1F5F9;">{$esc($timeline)}</td></tr>
        <tr><td style="padding:7px 0;color:#64748B;">Submitted (UTC)</td><td style="padding:7px 0;color:#64748B;">{$submittedAt}</td></tr>
      </table>

      <div style="margin-top:20px;padding:16px;background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:5px;">
        <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#64748B;margin-bottom:8px;">Project Goals & Requirements</div>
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
    http_response_code(502);
    echo json_encode([
        'ok' => false,
        'error' => 'Failed to deliver inquiry via SMTP. Please email founders@buildopstech.com directly.'
    ]);
    exit;
}

http_response_code(200);
echo json_encode(['ok' => true, 'message' => 'Engineering inquiry delivered to founders@buildopstech.com']);
