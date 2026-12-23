<?php
// Sends a push through hook2push. Reads HOOK2PUSH_URL and, for a secured endpoint, HOOK2PUSH_SECRET.
//
// Usage: php notify.php "Deploy finished" "api v2.4.1 is live"

/** Never throws: a failed notification must not fail the caller. */
function hook2push_notify(string $title, ?string $body = null, ?string $url = null, bool $timeSensitive = false): void
{
    $endpoint = getenv('HOOK2PUSH_URL');
    if (!$endpoint) {
        return;
    }
    $headers = ['Content-Type: application/json'];
    if ($secret = getenv('HOOK2PUSH_SECRET')) {
        $headers[] = "Authorization: Bearer $secret";
    }
    $payload = array_filter(['title' => $title, 'body' => $body, 'url' => $url, 'time_sensitive' => $timeSensitive ?: null]);

    $ch = curl_init($endpoint);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_POSTFIELDS => json_encode($payload),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 3,
    ]);
    $response = curl_exec($ch);
    $status = curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    if ($response === false || $status >= 300) {
        error_log('hook2push: notification not sent: ' . ($response === false ? curl_error($ch) : "$status $response"));
    }
}

if (PHP_SAPI === 'cli' && realpath($argv[0]) === __FILE__) {
    hook2push_notify($argv[1] ?? 'Hello from PHP', $argv[2] ?? null);
}
