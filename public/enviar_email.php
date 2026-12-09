<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, private');

// Read the ignored project-root .env for local development; real server variables win.
$envFile = dirname(__DIR__) . DIRECTORY_SEPARATOR . '.env';
if (is_file($envFile) && is_readable($envFile)) {
    foreach (file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [] as $line) {
        $line = trim($line);
        if ($line === '' || $line[0] === '#' || strpos($line, '=') === false) {
            continue;
        }
        [$key, $value] = explode('=', $line, 2);
        $key = trim($key);
        $value = trim(trim($value), "\"'");
        if ($key !== '' && getenv($key) === false) {
            putenv($key . '=' . $value);
        }
    }
}

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function smtpReply($socket): string
{
    $reply = '';
    do {
        $line = fgets($socket, 515);
        if ($line === false) {
            throw new RuntimeException('SMTP server closed the connection.');
        }
        $reply .= $line;
    } while (isset($line[3]) && $line[3] === '-');
    return $reply;
}

function smtpCommand($socket, string $command, array $expected): string
{
    if (fwrite($socket, $command . "\r\n") === false) {
        throw new RuntimeException('Could not write to SMTP server.');
    }
    $reply = smtpReply($socket);
    $code = (int) substr($reply, 0, 3);
    if (!in_array($code, $expected, true)) {
        throw new RuntimeException('Unexpected SMTP response: ' . trim($reply));
    }
    return $reply;
}

function sendWithSmtp(string $host, int $port, string $encryption, string $username, string $password,
    string $from, string $to, string $replyTo, string $subject, string $body): bool
{
    $scheme = $encryption === 'ssl' ? 'ssl://' : 'tcp://';
    $socket = @stream_socket_client($scheme . $host . ':' . $port, $errno, $error, 15, STREAM_CLIENT_CONNECT);
    if (!$socket) {
        throw new RuntimeException('Could not connect to SMTP server: ' . $error);
    }

    stream_set_timeout($socket, 15);
    try {
        smtpReply($socket); // 220 greeting
        smtpCommand($socket, 'EHLO hotel-aventura-suite.local', [250]);
        if ($encryption === 'tls') {
            smtpCommand($socket, 'STARTTLS', [220]);
            if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                throw new RuntimeException('Could not establish SMTP TLS encryption.');
            }
            smtpCommand($socket, 'EHLO hotel-aventura-suite.local', [250]);
        } elseif ($encryption !== 'ssl' && $encryption !== 'none') {
            throw new RuntimeException('SMTP encryption must be tls, ssl, or none.');
        }

        if ($username !== '') {
            smtpCommand($socket, 'AUTH LOGIN', [334]);
            smtpCommand($socket, base64_encode($username), [334]);
            smtpCommand($socket, base64_encode($password), [235]);
        }

        smtpCommand($socket, 'MAIL FROM:<' . $from . '>', [250]);
        smtpCommand($socket, 'RCPT TO:<' . $to . '>', [250, 251]);
        smtpCommand($socket, 'DATA', [354]);

        $headers = [
            'Date: ' . date(DATE_RFC2822),
            'From: Hotel Aventura Suite <' . $from . '>',
            'To: <' . $to . '>',
            'Reply-To: ' . $replyTo,
            'Subject: =?UTF-8?B?' . base64_encode($subject) . '?=',
            'MIME-Version: 1.0',
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: 8bit',
        ];
        $data = implode("\r\n", $headers) . "\r\n\r\n" . $body;
        $data = preg_replace('/(?m)^\./', '..', str_replace("\n", "\r\n", $data));
        if (fwrite($socket, $data . "\r\n.\r\n") === false) {
            throw new RuntimeException('Could not send SMTP message data.');
        }
        $accepted = smtpReply($socket);
        if ((int) substr($accepted, 0, 3) !== 250) {
            throw new RuntimeException('SMTP server did not accept the message.');
        }
        smtpCommand($socket, 'QUIT', [221]);
        return true;
    } finally {
        fclose($socket);
    }
}

if (session_status() !== PHP_SESSION_ACTIVE) {
    session_start([
        'cookie_httponly' => true,
        'cookie_samesite' => 'Lax',
        'use_strict_mode' => true,
    ]);
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (!isset($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    respond(200, ['status' => 'success', 'csrf_token' => $_SESSION['csrf_token']]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: GET, POST');
    respond(405, ['status' => 'error', 'message' => 'Método no permitido.']);
}

$token = $_POST['csrf_token'] ?? '';
if (!is_string($token) || empty($_SESSION['csrf_token']) || !hash_equals($_SESSION['csrf_token'], $token)) {
    respond(403, ['status' => 'error', 'message' => 'La sesión expiró. Recarga la página e inténtalo de nuevo.']);
}

$name = trim((string) ($_POST['author'] ?? ''));
$email = trim((string) ($_POST['email'] ?? ''));
$subject = trim((string) ($_POST['subject'] ?? ''));
$message = trim((string) ($_POST['message'] ?? ''));

if ($name === '' || $email === '' || $subject === '' || $message === '') {
    respond(400, ['status' => 'error', 'message' => 'Completa todos los campos del formulario.']);
}
if (preg_match('/[\r\n]/', $name . $email . $subject) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(400, ['status' => 'error', 'message' => 'Revisa el nombre, correo y asunto.']);
}
$to = getenv('CONTACT_EMAIL') ?: 'sionchezcarlos@gmail.com';
$smtpHost = getenv('SMTP_HOST') ?: '';
$smtpUsername = getenv('SMTP_USERNAME') ?: '';
$smtpPassword = getenv('SMTP_PASSWORD') ?: '';
$from = getenv('CONTACT_FROM_EMAIL') ?: ($smtpUsername !== '' ? $smtpUsername : $to);
if (!filter_var($to, FILTER_VALIDATE_EMAIL) || !filter_var($from, FILTER_VALIDATE_EMAIL)) {
    respond(500, ['status' => 'error', 'message' => 'La dirección de correo del servidor no está configurada correctamente.']);
}

$safeName = strip_tags($name);
$safeSubject = strip_tags($subject);
$safeMessage = strip_tags($message);
$mailSubject = 'Hotel Aventura Suite: ' . $safeSubject;
$mailBody = "Nuevo mensaje del formulario de Hotel Aventura Suite\n\n"
    . "Nombre: {$safeName}\nCorreo: {$email}\nAsunto: {$safeSubject}\n\nMensaje:\n{$safeMessage}\n";

if (!function_exists('mb_strlen')) {
    // Keep the length guard usable on PHP installations without mbstring.
    $nameLength = strlen($name);
    $subjectLength = strlen($subject);
    $messageLength = strlen($message);
} else {
    $nameLength = mb_strlen($name);
    $subjectLength = mb_strlen($subject);
    $messageLength = mb_strlen($message);
}

if ($nameLength > 100 || $subjectLength > 200 || $messageLength > 5000) {
    respond(400, ['status' => 'error', 'message' => 'Uno de los campos supera la longitud permitida.']);
}

$sent = false;
try {
    if ($smtpHost !== '') {
        $smtpPort = (int) (getenv('SMTP_PORT') ?: '587');
        $smtpEncryption = strtolower(getenv('SMTP_ENCRYPTION') ?: 'tls');
        if ($smtpPort < 1 || $smtpPort > 65535) {
            throw new RuntimeException('SMTP port is invalid.');
        }
        $sent = sendWithSmtp($smtpHost, $smtpPort, $smtpEncryption, $smtpUsername, $smtpPassword,
            $from, $to, $email, $mailSubject, $mailBody);
    } else {
        $headers = [
            'Reply-To: ' . $email,
            'Content-Type: text/plain; charset=UTF-8',
            'X-Mailer: PHP/' . PHP_VERSION,
        ];
        if (getenv('CONTACT_FROM_EMAIL')) {
            $headers[] = 'From: Hotel Aventura Suite <' . $from . '>';
        }
        $sent = @mail($to, '=?UTF-8?B?' . base64_encode($mailSubject) . '?=', $mailBody, implode("\r\n", $headers));
    }
} catch (Throwable $exception) {
    error_log('Hotel Aventura Suite contact form SMTP error: ' . $exception->getMessage());
}

if (!$sent) {
    error_log('Hotel Aventura Suite contact form: configure SMTP_HOST or the PHP mail transport.');
    respond(503, ['status' => 'error', 'message' => 'El servidor no pudo enviar el correo. Configura su servicio de correo e inténtalo de nuevo.']);
}

// Rotate the token after a successful submission.
$_SESSION['csrf_token'] = bin2hex(random_bytes(32));
respond(200, ['status' => 'success', 'message' => 'Gracias. Tu mensaje fue enviado correctamente.']);
