<?php
// Quote request form → e-mail to the shop. PHP twin of src/pages/api/devis.ts.
declare(strict_types=1);
require __DIR__ . '/_lib.php';

require_post();

// Honeypot: bots fill every field. Pretend it worked.
if (field('website') !== '') {
    respond(true, 200, 'Merci !');
}
if (rate_limited()) {
    respond(false, 429, 'Trop de demandes. Réessayez dans quelques minutes.', ['error' => 'rate']);
}

$d = [
    'name' => field('name', 120),
    'phone' => field('phone', 40),
    'email' => field('email', 200),
    'eventType' => field('eventType', 80),
    'date' => field('date', 20),
    'guests' => field('guests', 10),
    'products' => field_list('products'),
    'delivery' => field('delivery', 40),
    'place' => field('place', 200),
    'budget' => field('budget', 60),
    'message' => field('message', 4000),
    'lang' => field('lang', 4),
];

$errors = [];
if (mb_strlen($d['name']) < 2) $errors['name'] = true;
if (!is_phone($d['phone'])) $errors['phone'] = true;
if (!is_email($d['email'])) $errors['email'] = true;
if ($d['eventType'] === '') $errors['eventType'] = true;
if (!is_date($d['date'])) $errors['date'] = true;
if ((int) $d['guests'] <= 0) $errors['guests'] = true;
if (field('consent') === '') $errors['consent'] = true;
if ($errors) {
    respond(false, 400, 'Certains champs obligatoires sont manquants.', ['errors' => $errors]);
}

$langLabels = ['fr' => 'Français', 'en' => 'Anglais', 'ar' => 'Arabe'];
$dateFr = date_fr($d['date']);

[$html, $text] = render_rows('Demande de devis — ' . $d['eventType'], [
    ['Nom', $d['name']],
    ['Téléphone', $d['phone']],
    ['E-mail', $d['email']],
    ['Événement', $d['eventType']],
    ['Date', $dateFr],
    ['Invités', $d['guests']],
    ['Produits', implode(', ', $d['products'])],
    ['Retrait / livraison', $d['delivery']],
    ['Lieu de livraison', $d['place']],
    ['Budget', $d['budget']],
    ['Message', $d['message']],
    ['Langue du site', $langLabels[$d['lang']] ?? $d['lang']],
], 'Répondez directement à cet e-mail pour écrire au client.');

$subject = 'Devis ' . $d['eventType'] . ' — ' . $d['name'] . ' — ' . $dateFr . ' (' . $d['guests'] . ' invités)';
if (!send_mail($subject, $html, $text, ['name' => $d['name'], 'email' => $d['email']])) {
    respond(false, 502, 'L’envoi a échoué. Merci de nous appeler.', ['error' => 'send']);
}
respond(true, 200, 'Demande envoyée. Nous vous recontactons sous 48 h.');
