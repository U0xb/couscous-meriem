<?php
// Shared helpers for the form endpoints on PHP hosting (cPanel). PHP 7.4+.
// Same behaviour as the Node version in src/lib/mailer.ts.
declare(strict_types=1);

mb_internal_encoding('UTF-8');

/** Settings from api/config.php (created once on the server, never in git). */
function config(): array
{
    static $config = null;
    if ($config === null) {
        $file = __DIR__ . '/config.php';
        $config = is_file($file) ? (array) require $file : [];
        if (getenv('MERIEM_DRY_RUN') === '1') {
            $config['dry_run'] = true; // automated tests: never send
        }
    }
    return $config;
}

/** Menu prices and opening hours, generated from the site's data at build time. */
function site_data(): array
{
    static $data = null;
    if ($data === null) {
        $json = @file_get_contents(__DIR__ . '/../site-data.json');
        $data = $json ? (json_decode($json, true) ?: []) : [];
    }
    return $data;
}

function wants_html(): bool
{
    return strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') === false;
}

/** Send the answer (JSON for the site's script, a small page without JavaScript) and stop. */
function respond(bool $ok, int $status, string $message, array $extra = []): void
{
    http_response_code($status);
    if (wants_html()) {
        header('Content-Type: text/html; charset=utf-8');
        $back = htmlspecialchars($_SERVER['HTTP_REFERER'] ?? '/', ENT_QUOTES);
        $text = htmlspecialchars($message, ENT_QUOTES);
        echo '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            . '<title>Chez Meriem</title><body style="font-family:system-ui,sans-serif;background:#f3efe3;color:#23281d;display:grid;place-items:center;min-height:100vh;margin:0;padding:1rem">'
            . '<main style="max-width:32rem;text-align:center"><p style="font-size:1.25rem">' . $text . '</p>'
            . '<p><a href="' . $back . '" style="color:#436039">← Retour au site</a></p></main></body></html>';
    } else {
        header('Content-Type: application/json');
        echo json_encode(['ok' => $ok] + $extra);
    }
    exit;
}

function require_post(): void
{
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        header('Allow: POST');
        respond(false, 405, 'Méthode non autorisée.', ['error' => 'method']);
    }
}

function field(string $key, int $max = 2000): string
{
    $value = $_POST[$key] ?? '';
    return is_string($value) ? mb_substr(trim($value), 0, $max) : '';
}

/** A field sent several times (checkboxes named "products[]"). */
function field_list(string $key): array
{
    $value = $_POST[$key] ?? [];
    $list = is_array($value) ? $value : [$value];
    $out = [];
    foreach ($list as $item) {
        if (is_string($item) && trim($item) !== '') {
            $out[] = mb_substr(trim($item), 0, 200);
        }
    }
    return $out;
}

function is_phone(string $s): bool
{
    return strlen(preg_replace('/\D/', '', $s)) >= 9;
}

function is_email(string $s): bool
{
    return filter_var($s, FILTER_VALIDATE_EMAIL) !== false;
}

function is_date(string $s): bool
{
    return (bool) preg_match('/^\d{4}-\d{2}-\d{2}$/', $s) && strtotime($s) !== false;
}

/** At most $limit submissions per visitor IP per $window seconds. */
function rate_limited(int $limit = 5, int $window = 600): bool
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $file = sys_get_temp_dir() . '/meriem-rate-' . md5($ip) . '.json';
    $now = time();
    $handle = @fopen($file, 'c+');
    if (!$handle) {
        return false; // cannot count: let the request through rather than block real customers
    }
    flock($handle, LOCK_EX);
    $hits = json_decode((string) stream_get_contents($handle), true) ?: [];
    $hits = array_values(array_filter($hits, function ($t) use ($now, $window) {
        return $now - (int) $t < $window;
    }));
    $hits[] = $now;
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, json_encode($hits));
    flock($handle, LOCK_UN);
    fclose($handle);
    return count($hits) > $limit;
}

/** "samedi 12 juin 2027" from "2027-06-12". */
function date_fr(string $ymd, bool $withYear = true): string
{
    $days = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
    $months = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    $time = strtotime($ymd . ' 12:00:00');
    $text = $days[(int) date('N', $time) - 1] . ' ' . (int) date('j', $time) . ' ' . $months[(int) date('n', $time) - 1];
    return $withYear ? $text . ' ' . date('Y', $time) : $text;
}

function euros(float $amount): string
{
    return number_format($amount, 2, ',', ' ') . ' €';
}

/** True if the shop is open on that date ("YYYY-MM-DD") at that time ("HH:MM"). */
function is_open_at(string $date, string $time): bool
{
    $weekday = (int) date('N', strtotime($date)) - 1; // 0 = Monday
    foreach (site_data()['hours'] ?? [] as $day) {
        if ((int) $day['day'] !== $weekday) {
            continue;
        }
        foreach ($day['slots'] as $slot) {
            if ($time >= $slot[0] && $time <= $slot[1]) {
                return true;
            }
        }
    }
    return false;
}

/** Label/value rows as an HTML e-mail and its plain-text twin. Empty values are skipped. */
function render_rows(string $title, array $rows, string $footer = ''): array
{
    $e = function (string $s): string {
        return htmlspecialchars($s, ENT_QUOTES);
    };
    $htmlRows = '';
    $textRows = [];
    foreach ($rows as $row) {
        [$label, $value] = $row;
        if (trim((string) $value) === '') {
            continue;
        }
        $htmlRows .= '<tr><td style="padding:10px 12px 10px 0;border-bottom:1px solid #e5dfcf;color:#545b48;font-size:13px;vertical-align:top;width:38%">' . $e($label) . '</td>'
            . '<td style="padding:10px 0;border-bottom:1px solid #e5dfcf;font-size:15px;white-space:pre-wrap">' . $e($value) . '</td></tr>';
        $textRows[] = $label . ' : ' . $value;
    }
    $html = '<!doctype html><html><body style="margin:0;background:#f3efe3;font-family:Arial,sans-serif;color:#23281d">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3efe3;padding:24px 0"><tr><td align="center">'
        . '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fbf9f3;border-radius:12px;overflow:hidden">'
        . '<tr><td style="background:#436039;color:#f3efe3;padding:20px 24px;font-size:20px;font-weight:bold">' . $e($title) . '</td></tr>'
        . '<tr><td style="padding:8px 24px 24px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">' . $htmlRows . '</table>'
        . ($footer !== '' ? '<p style="margin-top:20px;font-size:13px;color:#545b48">' . $e($footer) . '</p>' : '')
        . '</td></tr></table></td></tr></table></body></html>';
    $text = $title . "\n" . str_repeat('=', mb_strlen($title)) . "\n\n" . implode("\n", $textRows) . ($footer !== '' ? "\n\n" . $footer : '');
    return [$html, $text];
}

/** Remove anything that could inject extra e-mail headers. */
function header_safe(string $s): string
{
    return trim(preg_replace('/[\r\n<>"]+/', ' ', $s));
}

/**
 * Send through the hosting's own mail system (no password needed).
 * $replyTo is ['name' => ..., 'email' => ...] or null.
 */
function send_mail(string $subject, string $html, string $text, ?array $replyTo = null): bool
{
    $config = config();
    if (!empty($config['dry_run'])) {
        error_log("[mail:dry-run] $subject\n$text");
        return true;
    }
    $to = $config['mail_to'] ?? '';
    $from = $config['mail_from'] ?? '';
    if (!is_email($to) || !is_email($from)) {
        error_log('[mail] api/config.php is missing or has no valid mail_to / mail_from');
        return false;
    }

    $boundary = 'meriem-' . bin2hex(random_bytes(12));
    $fromName = mb_encode_mimeheader(header_safe($config['from_name'] ?? 'Chez Meriem'), 'UTF-8', 'B');
    $headers = [
        'From: ' . $fromName . ' <' . $from . '>',
        'MIME-Version: 1.0',
        'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
    ];
    if ($replyTo && is_email($replyTo['email'])) {
        $name = mb_encode_mimeheader(header_safe($replyTo['name']), 'UTF-8', 'B');
        $headers[] = 'Reply-To: ' . $name . ' <' . $replyTo['email'] . '>';
    }
    $part = function (string $type, string $content) use ($boundary): string {
        return '--' . $boundary . "\r\n"
            . 'Content-Type: ' . $type . "; charset=UTF-8\r\n"
            . "Content-Transfer-Encoding: base64\r\n\r\n"
            . chunk_split(base64_encode($content)) . "\r\n";
    };
    $body = $part('text/plain', $text) . $part('text/html', $html) . '--' . $boundary . "--\r\n";
    $encodedSubject = mb_encode_mimeheader(header_safe($subject), 'UTF-8', 'B');
    $allHeaders = implode("\r\n", $headers);

    // "-f" sets the bounce address; some hostings forbid it, so retry without.
    return @mail($to, $encodedSubject, $body, $allHeaders, '-f' . $from)
        || @mail($to, $encodedSubject, $body, $allHeaders);
}
