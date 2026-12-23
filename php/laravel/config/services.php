<?php

// Add the hook2push entry to the array in your existing config/services.php.

return [

    'hook2push' => [
        'url' => env('HOOK2PUSH_URL'),
        'secret' => env('HOOK2PUSH_SECRET'),
    ],

];
