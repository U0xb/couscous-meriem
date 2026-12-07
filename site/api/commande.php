<?php
// Click & collect order → e-mail to the shop. PHP twin of src/pages/api/commande.ts.
declare(strict_types=1);
require __DIR__ . '/_lib.php';

require_post();

if (field('website') !== '') {
    respond(true, 200, 'Merci !');
}
if (rate_limited()) {
    respond(false, 429, 'Trop de commandes. Réessayez dans quelques minutes.', ['error' => 'rate']);
}

// The cart arrives as {"item-id": quantity}. Prices always come from the site's own menu.
$cart = json_decode(field('cart', 5000), true);
$menu = [];
foreach (site_data()['menu'] ?? [] as $item) {
    $menu[$item['id']] = $item;
}
$lines = [];
$total = 0.0;
foreach (is_array($cart) ? $cart : [] as $id => $quantity) {
    $quantity = (int) $quantity;
    if (!isset($menu[$id]) || $quantity <= 0 || $quantity > 500) {
        continue;
    }
    $amount = $quantity * (float) $menu[$id]['price'];
    $total += $amount;
    $lines[] = [$quantity . ' × ' . $menu[$id]['name'], euros($amount)];
}

$d = [
    'name' => field('name', 120),
    'phone' => field('phone', 40),
    'date' => field('date', 20),
    'time' => field('time', 10),
    'note' => field('note', 1000),
];

$errors = [];
if (!$lines) $errors['cart'] = true;
if (mb_strlen($d['name']) < 2) $errors['name'] = true;
if (!is_phone($d['phone'])) $errors['phone'] = true;
if (!is_date($d['date'])) $errors['date'] = true;
if (!preg_match('/^\d{2}:\d{2}$/', $d['time'])) $errors['time'] = true;
if (!isset($errors['date']) && !isset($errors['time']) && !is_open_at($d['date'], $d['time'])) {
    $errors['time'] = true;
    $errors['closed'] = true;
}
if ($errors) {
    respond(false, 400, 'Commande incomplète.', ['errors' => $errors]);
}

$dateFr = date_fr($d['date'], false);
$rows = array_merge(
    [
        ['Client', $d['name']],
        ['Téléphone', $d['phone']],
        ['Retrait', $dateFr . ' à ' . $d['time']],
    ],
    $lines,
    [
        ['TOTAL', euros($total)],
        ['Note', $d['note']],
    ]
);
[$html, $text] = render_rows(
    'Click & collect — ' . $d['name'],
    $rows,
    'Paiement sur place. Pensez à confirmer la commande au client par téléphone ou SMS.'
);

$subject = 'Commande ' . $d['name'] . ' — ' . $dateFr . ' ' . $d['time'] . ' — ' . euros($total);
if (!send_mail($subject, $html, $text)) {
    respond(false, 502, 'L’envoi a échoué. Merci de nous appeler.', ['error' => 'send']);
}
respond(true, 200, 'Commande envoyée. Nous vous confirmons par téléphone ou SMS.');
