<?php
// Receives the quote form on plain PHP hosting. Copied into out/ by the static build.
// Settings live ABOVE the public folder, in lead-config.php:
//   <?php return ['to' => 'owner@example.com', 'from' => 'website@yourdomain.com'];
// Every request is also saved to ../leads/leads.csv, which visitors cannot reach.
header('Content-Type: text/plain; charset=utf-8');
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store');

function stop($code, $text) { http_response_code($code); echo $text; exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') stop(405, 'Not allowed.');
$host = preg_replace('/[^a-z0-9.\-:]/i', '', $_SERVER['HTTP_HOST'] ?? '');
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && preg_replace('#^https?://#', '', $origin) !== $host) stop(403, 'Not allowed.');

function field($name, $max) {
    $v = $_POST[$name] ?? '';
    if (!is_string($v)) return '';
    return trim(substr(str_replace("\0", '', $v), 0, $max));
}
// A single line: nothing that could add a mail header.
function line($name, $max) { return preg_replace('/[\r\n]+/', ' ', field($name, $max)); }

if (field('website', 10) !== '') stop(200, 'ok'); // hidden field only bots fill
$name = line('name', 120);
$phone = line('phone', 40);
$email = line('email', 160);
$town = line('town', 80);
$service = line('service', 120);
$message = field('message', 3000);
if ($name === '' || $phone === '' || $message === '') stop(400, 'Please fill in your name, phone and what you need.');
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) stop(400, 'Please check the email address.');

$above = dirname(__DIR__);
$config = @is_file("$above/lead-config.php") ? include "$above/lead-config.php" : [];

$saved = false;
$dir = "$above/leads";
if (@is_dir($dir) || @mkdir($dir, 0700)) {
    $file = "$dir/leads.csv";
    // A ceiling for the whole site, so a script cannot fill the disk or the inbox.
    $count = "$dir/hour-" . gmdate('YmdH');
    $n = (int) @file_get_contents($count);
    if ($n >= 30) stop(429, 'We are receiving many requests.');
    @file_put_contents($count, $n + 1, LOCK_EX);
    foreach (glob("$dir/hour-*") ?: [] as $old) if ($old !== $count) @unlink($old);
    // A leading = + - @ would be run as a formula by a spreadsheet.
    $cell = fn($v) => preg_match('/^[=+\-@\t\r]/', $v) ? "'$v" : $v;
    if ($handle = @fopen($file, 'a')) {
        flock($handle, LOCK_EX);
        $saved = fputcsv($handle, array_map($cell, [gmdate('c'), $name, $phone, $email, $town, $service, $message]), ',', '"', '') !== false;
        fclose($handle);
    }
}

$sent = false;
$to = $config['to'] ?? '';
if ($to !== '') {
    $from = $config['from'] ?? 'website@' . preg_replace('/^www\.|:\d+$/', '', $host);
    $headers = ["From: Website <$from>", 'Content-Type: text/plain; charset=utf-8'];
    if ($email !== '') $headers[] = "Reply-To: $email";
    $body = "Name: $name\nPhone: $phone\nEmail: $email\nTown: $town\nService: $service\n\n$message\n";
    $sent = @mail($to, 'Website quote request', $body, implode("\r\n", $headers));
}

if (!$saved && !$sent) stop(503, 'That did not send.');
echo 'ok';
