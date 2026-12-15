<?php
declare(strict_types=1);

header('Content-Type: text/html; charset=UTF-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    exit('Submit the application form to see a confirmation.');
}

function field(string $key): string {
    $value = $_POST[$key] ?? '';
    return is_string($value) ? trim($value) : '';
}

function escape(string $value): string {
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

$name = field('name');
$email = field('email');
$track = field('track');
$reason = field('reason');
$valid = $name !== '' && strlen($name) <= 400
    && strlen($email) <= 254 && filter_var($email, FILTER_VALIDATE_EMAIL)
    && in_array($track, ['Web Fundamentals', 'JavaScript', 'React'], true)
    && $reason !== '' && strlen($reason) <= 2000;

if (!$valid) {
    http_response_code(422);
}
?>
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Application confirmation</title>
<link rel="stylesheet" href="/application/workshop.css">
</head>
<body>
<header><div>Web Technology Workshop</div></header>
<main><section class="confirmation">
<?php if ($valid): ?>
<h1>Application received</h1>
<p>Review the details you entered below.</p>
<dl>
<dt>Name</dt><dd><?= escape($name) ?></dd>
<dt>Email</dt><dd><?= escape($email) ?></dd>
<dt>Workshop</dt><dd><?= escape($track) ?></dd>
<dt>Reason for applying</dt><dd><?= nl2br(escape($reason)) ?></dd>
</dl>
<?php else: ?>
<h1>Check your application</h1>
<p>Enter a name, valid email address, workshop, and reason for applying.</p>
<?php endif; ?>
<p><a class="return" href="/application/">Return to application form</a></p>
</section></main>
</body>
</html>
