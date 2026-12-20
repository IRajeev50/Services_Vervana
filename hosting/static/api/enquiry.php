<?php
/**
 * Enquiry form handler for the static build (Hostinger shared hosting).
 * Same rules as src/app/api/enquiry/route.ts: honeypot, rate limit, validation,
 * then one email to the team and a short auto-reply to the sender.
 * Edit the two addresses below if they change.
 */

// Inbox that receives enquiries.
const TO_EMAIL = 'vervanaservices@gmail.com';
// Sender. Use an address on your own domain (create it in hPanel > Emails if needed),
// otherwise mail providers may mark the message as spam.
const FROM_EMAIL = 'no-reply@vervana.in';
const FROM_NAME = 'Vervana website';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function reply(int $status, array $body): void {
    http_response_code($status);
    echo json_encode($body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    reply(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

$raw = file_get_contents('php://input', false, null, 0, 20000);
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    reply(400, ['ok' => false, 'error' => 'Invalid request.']);
}

// 1. Honeypot: bots fill the hidden "website" field. Pretend success, send nothing.
if (isset($data['website']) && is_string($data['website']) && trim($data['website']) !== '') {
    reply(200, ['ok' => true]);
}

// 2. Rate limit: 5 per IP per minute (stored in the server's temp folder).
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$file = sys_get_temp_dir() . '/vv_enq_' . md5($ip);
$now = time();
$hits = [];
if (is_file($file)) {
    $hits = array_filter(array_map('intval', explode(',', (string) @file_get_contents($file))), fn($t) => $now - $t < 60);
}
$hits[] = $now;
@file_put_contents($file, implode(',', $hits));
if (count($hits) > 5) {
    reply(429, ['ok' => false, 'error' => 'Too many enquiries in a short time. Please wait a minute and try again.']);
}

// 3. Validate.
function field(array $d, string $k, int $max): string {
    $v = isset($d[$k]) && is_string($d[$k]) ? trim($d[$k]) : '';
    $v = preg_replace('/[\r\n]+/', $k === 'need' ? "\n" : ' ', $v);
    return mb_substr($v, 0, $max);
}
$lead = [
    'Name' => field($data, 'name', 100),
    'Company' => field($data, 'company', 120),
    'Role' => field($data, 'role', 100),
    'Email' => field($data, 'email', 160),
    'Phone (WhatsApp)' => field($data, 'phone', 30),
    'I am a' => field($data, 'buyerType', 60),
    'Cities you buy for' => field($data, 'cities', 200),
    'Monthly volume' => field($data, 'volume', 40),
    'What do you need?' => field($data, 'need', 600),
];
$buyerTypes = ['Quick-commerce platform', 'HoReCa / institutional kitchen', 'FPO / FPC / aggregator', 'Other'];
$volumes = ['', 'Under 5 tonnes', '5–20 tonnes', '20–50 tonnes', '50+ tonnes', 'Not sure yet'];
$phone = preg_replace('/[\s\-().]/', '', $lead['Phone (WhatsApp)']);
if (preg_match('/^(?:\+?91|0)?([6-9]\d{9})$/', $phone, $m)) {
    $lead['Phone (WhatsApp)'] = '+91' . $m[1];
}
$valid = mb_strlen($lead['Name']) >= 2
    && mb_strlen($lead['Company']) >= 2
    && mb_strlen($lead['Role']) >= 2
    && filter_var($lead['Email'], FILTER_VALIDATE_EMAIL)
    && preg_match('/^\+91[6-9]\d{9}$/', $lead['Phone (WhatsApp)'])
    && in_array($lead['I am a'], $buyerTypes, true)
    && in_array($lead['Monthly volume'], $volumes, true)
    && mb_strlen($lead['What do you need?']) >= 10
    && ($data['consent'] ?? false) === true;
if (!$valid) {
    reply(400, ['ok' => false, 'error' => 'Some fields need attention. Please check the form and try again.']);
}

// 4. Email the team, then a short auto-reply.
$enc = fn(string $s) => '=?UTF-8?B?' . base64_encode($s) . '?=';
$lines = [];
foreach ($lead as $k => $v) {
    $lines[] = $k . ': ' . ($v === '' ? '—' : $v);
}
$headers = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: ' . $enc(FROM_NAME) . ' <' . FROM_EMAIL . '>',
    'Reply-To: ' . $lead['Email'],
]);
$sent = mail(TO_EMAIL, $enc('New supply enquiry — ' . $lead['Company']), implode("\n", $lines), $headers, '-f' . FROM_EMAIL);
if (!$sent) {
    error_log('[enquiry] mail() failed');
    reply(502, ['ok' => false, 'error' => "We couldn't send your enquiry just now. Please try again, or email us at " . TO_EMAIL . '.']);
}

$autoHeaders = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: ' . $enc(FROM_NAME) . ' <' . FROM_EMAIL . '>',
    'Reply-To: ' . TO_EMAIL,
]);
@mail($lead['Email'], $enc('We have your enquiry — Vervana'),
    "Thanks for writing to Vervana. We have your enquiry and will reply within one working day.\n\n— Vervana Services Private Limited",
    $autoHeaders, '-f' . FROM_EMAIL);

reply(200, ['ok' => true]);
