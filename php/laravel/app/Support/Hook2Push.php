<?php

namespace App\Support;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Throwable;

/** Sends a push through hook2push. Never throws: a failed notification must not fail the caller. */
final class Hook2Push
{
    public static function notify(string $title, ?string $body = null, ?string $url = null, bool $timeSensitive = false): void
    {
        $endpoint = config('services.hook2push.url');
        if (! $endpoint) {
            return;
        }
        $secret = config('services.hook2push.secret');

        try {
            $response = Http::timeout(3)
                ->when($secret, fn ($request) => $request->withToken($secret))
                ->post($endpoint, array_filter([
                    'title' => $title,
                    'body' => $body,
                    'url' => $url,
                    'time_sensitive' => $timeSensitive ?: null,
                ]));
            if ($response->failed()) {
                Log::warning('hook2push: '.$response->status().' '.$response->body());
            }
        } catch (Throwable $e) {
            Log::warning('hook2push: notification not sent', ['error' => $e->getMessage()]);
        }
    }
}
