<?php

namespace App\Listeners;

use App\Support\Hook2Push;
use Illuminate\Auth\Events\Registered;

/** Pushes on every registration. Laravel discovers this listener from the type hint. */
class NotifyNewSignup
{
    public function handle(Registered $event): void
    {
        // Runs after the response is sent, so the push never slows down the signup.
        dispatch(fn () => Hook2Push::notify(
            'New signup',
            "{$event->user->email} just registered",
            url('/admin/users'),
        ))->afterResponse();
    }
}
