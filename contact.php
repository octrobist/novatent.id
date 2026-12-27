<?php
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Metode permintaan tidak diizinkan.']);
    exit;
}

// Honeypot anti-spam field (must stay empty)
if (!empty($_POST['website'] ?? '')) {
    http_response_code(200);
    echo json_encode(['ok' => true, 'message' => 'Terima kasih, pesan Anda telah diterima.']);
    exit;
}

function clean_header_value(string $value): string {
    return trim(str_replace(["\r", "\n", "\0"], '', $value));
}

$name    = clean_header_value((string)($_POST['complete_name'] ?? ''));
$email   = filter_var(trim((string)($_POST['email_address'] ?? '')), FILTER_VALIDATE_EMAIL);
$phone   = clean_header_value((string)($_POST['phone_no'] ?? ''));
$message = trim(str_replace("\0", '', (string)($_POST['message'] ?? '')));

if ($name === '' || !$email || $phone === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => 'Mohon lengkapi nama, email valid, dan nomor WhatsApp/telepon Anda.']);
    exit;
}

if (mb_strlen($name) > 120 || mb_strlen($phone) > 40 || mb_strlen($message) > 3000) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => 'Panjang input melebihi batas yang diizinkan.']);
    exit;
}

$to      = 'info@novatent.id';
$subject = 'Permintaan Penawaran Tenda Membrane - ' . $name;
$encoded_subject = '=?UTF-8?B?' . base64_encode($subject) . '?=';

$safe_from_domain = 'novatent.id';
$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "From: Website NOVATENT <noreply@{$safe_from_domain}>\r\n";
$headers .= "Reply-To: {$name} <{$email}>\r\n";

$body  = "Permintaan Konsultasi / Penawaran dari Website NOVATENT\n";
$body .= "=====================================================\n";
$body .= "Nama    : {$name}\n";
$body .= "Email   : {$email}\n";
$body .= "Telepon : {$phone}\n";
$body .= "Pesan   :\n" . ($message !== '' ? $message : '(Tidak ada pesan tambahan)') . "\n";

$sent = @mail($to, $encoded_subject, $body, $headers);

if ($sent) {
    echo json_encode(['ok' => true, 'message' => 'Terima kasih! Pesan Anda telah terkirim. Tim NOVATENT akan segera menghubungi Anda.']);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Pengiriman email server sedang tidak tersedia. Silakan hubungi kami langsung melalui WhatsApp 0822 2926 5454.']);
}
