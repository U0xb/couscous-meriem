# Chez Meriem — site web

Site vitrine de **Couscous Meriem, pâtisserie orientale** (Rouen), en français, anglais et arabe.
Construit avec [Astro](https://astro.build). Les pages sont statiques. Seuls les deux formulaires (devis et click & collect) passent par un petit serveur Node qui envoie les e-mails.

## Démarrer en local

```bash
npm install
npm run dev        # http://localhost:4321
```

En local, tant que le SMTP n'est pas configuré, les e-mails ne partent pas : ils s'affichent dans le terminal.

## Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| Adresse, téléphone, horaires, réseaux | `src/data/site.ts` |
| Plats, prix, descriptions (FR / EN / AR) | `src/data/menu.ts` |
| Tous les textes du site | `src/i18n/ui.ts` |
| Couleurs, polices | `src/styles/global.css` (variables en haut du fichier) |
| Photos | mettre le fichier dans `public/images/`, puis `image: '/images/xxx.jpg'` dans `menu.ts`, ou `image="..."` sur un `<ArchPanel>` |

## Pages

| URL | Contenu |
|---|---|
| `/` | Accueil |
| `/menu` | La carte |
| `/evenements` | Mariages & événements, avec le formulaire de devis |
| `/click-collect` | Commande à emporter (paiement sur place) |
| `/contact` | Adresse, horaires, carte |

Les mêmes pages existent en anglais sous `/en/…` et en arabe (mise en page de droite à gauche) sous `/ar/…`.

## E-mails

Le formulaire de devis envoie les demandes à `POST /api/devis`, le click & collect envoie les commandes à `POST /api/commande`. Les deux envoient un e-mail en français à `MAIL_TO`. Pour un devis, l'adresse de réponse est celle du client : il suffit de répondre au mail pour lui écrire.

Les variables d'environnement sont listées dans `.env.example` (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `MAIL_TO`).
Avec `MAIL_DRY_RUN=true`, les e-mails sont écrits dans les logs au lieu d'être envoyés, ce qui est utile pour une démo.

Protections anti-spam : un champ piège invisible (honeypot) et une limite de 5 envois par IP toutes les 10 minutes.
Côté click & collect, les prix sont recalculés par le serveur à partir de `menu.ts`.

## Déploiement

### cPanel (hébergement actuel, sans Node)

Le site en ligne est la version « statique + PHP » : mêmes pages, mais les formulaires sont traités par les scripts de `php/api` au lieu des routes Node.

1. `git push` sur `main` : GitHub Actions compile, teste et publie le résultat sur la branche `deploy`.
2. Sur le serveur, en SSH : `bash ~/repositories/couscous-meriem/update.sh`.

Les adresses mail se règlent sur le serveur dans `~/couscous/api/config.php` (modèle : `php/api/config.sample.php`). Ce fichier n'est jamais écrasé par une mise à jour.

Si tu modifies la logique d'un formulaire, pense à la reporter des deux côtés : `src/pages/api/*.ts` (Node) et `php/api/*.php`.

### Docker (version Node)

```bash
docker build -t chez-meriem .
docker run -p 4321:4321 --env-file .env chez-meriem
```

Le conteneur écoute sur le port `4321`. Sans Docker : `npm run build`, puis `npm start`.

## À compléter avant la mise en ligne

- [ ] Téléphone, horaires réels et adresse exacte : `src/data/site.ts`
- [ ] Vraie carte et vrais prix : `src/data/menu.ts`
- [ ] Photos (plats, boutique, réalisations de mariages)
- [ ] Boîte mail d'envoi et variables SMTP
- [ ] Mentions légales et politique de confidentialité (obligatoires en France, puisque le site collecte des données)
