<?php
// Copy this file to mail-config.php and set your Hostinger mailbox password.
if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === 'mail-config.example.php') {
    http_response_code(403);
    exit('Forbidden');
}

return [
    'smtp_host'  => 'smtp.hostinger.com',
    'smtp_port'  => 465,
    'smtp_user'  => 'founders@buildopstech.com',
    'smtp_pass'  => 'PASTE_YOUR_HOSTINGER_EMAIL_PASSWORD_HERE',
    'from_name'  => 'BuildOps Tech Contact Form',
    'to_email'   => 'founders@buildopstech.com',
];
