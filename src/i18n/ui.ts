export const langs = ['fr', 'en', 'ar'] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = 'fr';

export const langMeta: Record<Lang, { label: string; short: string; dir: 'ltr' | 'rtl'; locale: string }> = {
  fr: { label: 'Français', short: 'FR', dir: 'ltr', locale: 'fr-FR' },
  en: { label: 'English', short: 'EN', dir: 'ltr', locale: 'en-GB' },
  ar: { label: 'العربية', short: 'ع', dir: 'rtl', locale: 'ar' },
};

export const pages = ['', 'menu', 'evenements', 'click-collect', 'contact', 'mentions-legales'] as const;
export type PageSlug = (typeof pages)[number];

export function localePath(lang: Lang, slug: PageSlug | string = ''): string {
  const prefix = lang === defaultLang ? '' : `/${lang}`;
  const path = slug ? `/${slug}` : '/';
  return (prefix + path).replace(/\/+$/, '') || '/';
}

/** Build getStaticPaths entries for a page available in every language. */
export function langPaths() {
  return langs.map((lang) => ({ params: { lang: lang === defaultLang ? undefined : lang }, props: { lang } }));
}

export function formatPrice(lang: Lang, value: number) {
  return new Intl.NumberFormat(lang === 'ar' ? 'fr-FR' : langMeta[lang].locale, {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: value % 1 ? 2 : 0,
  }).format(value);
}

export function dayName(lang: Lang, day: number) {
  // 2024-01-01 was a Monday
  const d = new Date(Date.UTC(2024, 0, 1 + day));
  return new Intl.DateTimeFormat(langMeta[lang].locale, { weekday: 'long', timeZone: 'UTC' }).format(d);
}

const fr = {
  'meta.description':
    'Chez Meriem, couscous et pâtisserie orientale faits maison à Rouen. Menu, click & collect et devis pour mariages et événements.',
  'skip': 'Aller au contenu',
  'nav.home': 'Accueil',
  'nav.menu': 'La carte',
  'nav.events': 'Mariages & événements',
  'nav.cc': 'Click & collect',
  'nav.contact': 'Nous trouver',
  'nav.open': 'Ouvrir le menu',
  'nav.close': 'Fermer le menu',
  'nav.lang': 'Langue',
  'cta.quote': 'Demander un devis',
  'cta.menu': 'Voir la carte',
  'cta.order': 'Commander à emporter',
  'cta.directions': 'Itinéraire',

  'hero.eyebrow': 'Rouen · rive gauche',
  'hero.title': 'Le couscous de la maison, les douceurs du soir.',
  'hero.lead':
    'Couscous d’une à quatre viandes, sandwichs et frites maison, pâtisseries orientales au miel. Tout est fait maison, à emporter ou sur place, et on prépare aussi vos fêtes.',
  'hero.arabic': 'بالصحة والهناء',
  'hero.arabicCaption': '« Bon appétit », comme on le dit chez nous',

  'home.trio.eyebrow': 'Au comptoir',
  'home.trio.title': 'Trois envies, une seule adresse',
  'cat.couscous': 'Couscous',
  'cat.patisseries': 'Pâtisseries',
  'cat.sandwichs': 'Sandwichs',
  'cat.couscous.desc': 'Poulet, jarret de bœuf, merguez, boulettes ou végétarien, et jusqu’à quatre viandes. Légumes au choix.',
  'cat.patisseries.desc': 'Baklawa, makrout, cornes de gazelle… à la pièce ou en plateau.',
  'cat.sandwichs.desc': 'Merguez, bœuf effiloché ou kefta, toujours avec des frites maison.',
  'home.trio.link': 'Voir les prix',

  'home.events.eyebrow': 'Sur devis',
  'home.events.title': 'Votre mariage mérite une table qui se souvient',
  'home.events.lead':
    'Plateaux de pâtisseries par centaines, couscous pour 50 ou 300 invités, pièces montées orientales. Dites-nous la date, on s’occupe du reste.',
  'home.events.list': 'Mariages|Fiançailles|Henné|Naissances & baptêmes|Aïd & Ramadan|Repas d’entreprise',

  'home.cc.title': 'Commandez, passez, c’est prêt',
  'home.cc.lead': 'Choisissez vos plats et votre créneau en ligne. Vous payez sur place, au moment du retrait.',

  'home.visit.eyebrow': 'Venir nous voir',
  'home.visit.title': 'La boutique',

  'info.address': 'Adresse',
  'info.hours': 'Horaires',
  'info.phone': 'Téléphone',
  'info.phoneSoon': 'Bientôt disponible',
  'info.follow': 'Suivez-nous',
  'info.closed': 'Fermé',
  'info.today': 'Aujourd’hui',

  'unit.portion': 'la part',
  'unit.piece': 'la pièce',
  'unit.tray': 'le plateau',
  'unit.item': '',
  'tag.house': 'Spécialité',
  'tag.lunch': 'Le midi',
  'tag.veggie': 'Végétarien',
  'tag.order': 'Sur commande',
  'menu.priceInShop': 'Prix en boutique',
  'menu.vegetables': 'Légumes au choix',
  'menu.extras': 'Extras',
  'info.insideOf': 'Dans les locaux de',
  'cc.closedSlot': 'La boutique est fermée à cette heure-là. Choisissez un créneau dans les horaires d’ouverture.',
  'cc.pastriesNote': 'Les pâtisseries se commandent par téléphone ou en boutique.',
  'nav.legal': 'Mentions légales',
  'info.showMap': 'Afficher la carte',
  'info.mapNotice': 'La carte est fournie par Google Maps, qui peut déposer des cookies.',
  'legal.lead': 'Informations sur l’éditeur du site et sur l’utilisation de vos données.',

  'menu.eyebrow': 'La carte',
  'menu.title': 'Ce qu’on prépare chaque jour',
  'menu.lead': 'Tout est fait sur place. La carte peut changer selon les arrivages et les jours de fête.',
  'menu.note': 'Prix TTC, à emporter. Pour plus de 10 parts ou 50 pièces, demandez un devis.',
  'menu.photoSoon': 'Photo à venir',

  'events.eyebrow': 'Mariages & événements',
  'events.title': 'Pour les grands jours',
  'events.lead':
    'Depuis nos débuts, on prépare les tables des familles de Rouen et d’ailleurs. Chaque devis est fait sur mesure, selon le nombre d’invités, vos goûts et votre budget.',
  'events.offer1.title': 'Plateaux de pâtisseries',
  'events.offer1.desc': 'Assortiments traditionnels ou modernes, présentés sur plateaux ou en boîtes cadeaux pour vos invités.',
  'events.offer2.title': 'Couscous pour vos invités',
  'events.offer2.desc': 'Couscous royal ou au choix, livré en marmites prêtes à servir, de 20 à plusieurs centaines de parts.',
  'events.offer3.title': 'Pièces montées & tables sucrées',
  'events.offer3.desc': 'Pièces montées orientales, tables de henné, corbeilles de dragées et gâteaux décorés.',
  'events.steps.title': 'Comment ça se passe',
  'events.step1.title': 'Vous décrivez votre événement',
  'events.step1.desc': 'Avec le formulaire ci-dessous : date, nombre d’invités, envies.',
  'events.step2.title': 'On vous rappelle sous 48 h',
  'events.step2.desc': 'Pour préciser les quantités et vous envoyer un devis détaillé.',
  'events.step3.title': 'Vous validez',
  'events.step3.desc': 'Un acompte confirme la date. On peut organiser une dégustation.',
  'events.step4.title': 'Le jour J',
  'events.step4.desc': 'Retrait à la boutique ou livraison sur le lieu de la fête.',
  'events.form.title': 'Votre demande de devis',
  'events.form.lead': 'Réponse sous 48 h. Plus vous êtes précis, plus le devis sera juste.',

  'form.name': 'Nom et prénom',
  'form.phone': 'Téléphone',
  'form.email': 'E-mail',
  'form.eventType': 'Type d’événement',
  'form.eventTypes': 'Mariage|Fiançailles|Henné|Naissance / baptême|Aïd / Ramadan|Anniversaire|Entreprise|Autre',
  'form.date': 'Date de l’événement',
  'form.guests': 'Nombre d’invités',
  'form.products': 'Ce qui vous intéresse',
  'form.productList': 'Plateaux de pâtisseries|Couscous|Pièce montée|Buffet salé / sandwichs|Boîtes cadeaux invités',
  'form.delivery': 'Retrait ou livraison',
  'form.pickup': 'Retrait à la boutique',
  'form.deliver': 'Livraison',
  'form.place': 'Lieu de livraison (ville)',
  'form.budget': 'Budget indicatif',
  'form.budgetOptions': 'Je ne sais pas encore|Moins de 300 €|300 à 800 €|800 à 1 500 €|1 500 à 3 000 €|Plus de 3 000 €',
  'form.message': 'Votre message',
  'form.messageHint': 'Quantités, saveurs préférées, allergies, thème de la fête…',
  'form.optional': 'facultatif',
  'form.consent': 'J’accepte que mes informations soient utilisées pour me recontacter au sujet de cette demande.',
  'form.submitQuote': 'Envoyer ma demande de devis',
  'form.sending': 'Envoi en cours…',
  'form.successQuote': 'Demande envoyée. Nous vous recontactons sous 48 h.',
  'form.error': 'L’envoi n’a pas abouti. Vérifiez votre connexion et réessayez, ou appelez-nous.',
  'form.invalid': 'Certains champs sont à compléter. Ils sont signalés en rouge.',

  'cc.eyebrow': 'Click & collect',
  'cc.title': 'Commandez à emporter',
  'cc.lead': 'Composez votre commande, choisissez l’heure de retrait. Vous payez à la boutique.',
  'cc.add': 'Ajouter',
  'cc.remove': 'Retirer',
  'cc.cart': 'Votre commande',
  'cc.empty': 'Votre commande est vide. Ajoutez un plat depuis la carte.',
  'cc.total': 'Total',
  'cc.pickupDate': 'Jour de retrait',
  'cc.pickupTime': 'Heure de retrait',
  'cc.note': 'Précision pour la cuisine',
  'cc.payInfo': 'Paiement sur place, en espèces ou par carte.',
  'cc.submit': 'Envoyer ma commande',
  'cc.success': 'Commande envoyée. Nous vous confirmons par téléphone ou SMS.',
  'cc.minDelay': 'Prévoir au moins 2 h. Pour le jour même, appelez-nous.',
  'cc.viewCart': 'Voir ma commande',

  'contact.eyebrow': 'Nous trouver',
  'contact.title': 'Passez nous voir',
  'contact.lead': 'Une question, une commande spéciale ? Passez à la boutique ou écrivez-nous.',
  'contact.write': 'Nous écrire',

  'footer.tagline': 'Couscous et pâtisserie orientale, faits maison à Rouen.',
  'footer.rights': 'Tous droits réservés.',
};

type Dict = Record<keyof typeof fr, string>;

const en: Dict = {
  'meta.description':
    'Chez Meriem: homemade couscous and North African pastries in Rouen. Menu, click & collect and quotes for weddings and events.',
  'skip': 'Skip to content',
  'nav.home': 'Home',
  'nav.menu': 'Menu',
  'nav.events': 'Weddings & events',
  'nav.cc': 'Click & collect',
  'nav.contact': 'Find us',
  'nav.open': 'Open menu',
  'nav.close': 'Close menu',
  'nav.lang': 'Language',
  'cta.quote': 'Request a quote',
  'cta.menu': 'See the menu',
  'cta.order': 'Order for pickup',
  'cta.directions': 'Directions',

  'hero.eyebrow': 'Rouen · left bank',
  'hero.title': 'Homemade couscous, honey-sweet evenings.',
  'hero.lead':
    'Couscous with one to four meats, sandwiches with homemade fries, honey-soaked oriental pastries. Everything is homemade, to take away or eat in, and we cater your celebrations too.',
  'hero.arabic': 'بالصحة والهناء',
  'hero.arabicCaption': '“Enjoy your meal”, as we say at home',

  'home.trio.eyebrow': 'At the counter',
  'home.trio.title': 'Three cravings, one address',
  'cat.couscous': 'Couscous',
  'cat.patisseries': 'Pastries',
  'cat.sandwichs': 'Sandwiches',
  'cat.couscous.desc': 'Chicken, beef shank, merguez, meatballs or vegetarian, and up to four meats. Vegetables of your choice.',
  'cat.patisseries.desc': 'Baklava, makrout, gazelle horns… by the piece or by the tray.',
  'cat.sandwichs.desc': 'Merguez, pulled beef or kefta, always with homemade fries.',
  'home.trio.link': 'See prices',

  'home.events.eyebrow': 'On quote',
  'home.events.title': 'A wedding table your guests will remember',
  'home.events.lead':
    'Hundreds of pastries, couscous for 50 or 300 guests, oriental tiered cakes. Tell us the date, we take care of the rest.',
  'home.events.list': 'Weddings|Engagements|Henna nights|Births & christenings|Eid & Ramadan|Corporate events',

  'home.cc.title': 'Order, stop by, it’s ready',
  'home.cc.lead': 'Choose your dishes and a pickup time online. You pay in the shop when you collect.',

  'home.visit.eyebrow': 'Visit us',
  'home.visit.title': 'The shop',

  'info.address': 'Address',
  'info.hours': 'Opening hours',
  'info.phone': 'Phone',
  'info.phoneSoon': 'Coming soon',
  'info.follow': 'Follow us',
  'info.closed': 'Closed',
  'info.today': 'Today',

  'unit.portion': 'per portion',
  'unit.piece': 'per piece',
  'unit.tray': 'per tray',
  'unit.item': '',
  'tag.house': 'House special',
  'tag.lunch': 'Lunchtime',
  'tag.veggie': 'Vegetarian',
  'tag.order': 'Pre-order',
  'menu.priceInShop': 'Price in store',
  'menu.vegetables': 'Vegetables of your choice',
  'menu.extras': 'Extras',
  'info.insideOf': 'Inside',
  'cc.closedSlot': 'The shop is closed at that time. Please pick a time within opening hours.',
  'cc.pastriesNote': 'Pastries can be ordered by phone or in the shop.',
  'nav.legal': 'Legal notice',
  'info.showMap': 'Show the map',
  'info.mapNotice': 'The map is provided by Google Maps, which may set cookies.',
  'legal.lead': 'About the site publisher and how your data is used. The legal text below is in French.',

  'menu.eyebrow': 'Menu',
  'menu.title': 'What we make every day',
  'menu.lead': 'Everything is made in the shop. The menu changes with the seasons and the holidays.',
  'menu.note': 'Prices include VAT, takeaway. For more than 10 portions or 50 pieces, request a quote.',
  'menu.photoSoon': 'Photo coming soon',

  'events.eyebrow': 'Weddings & events',
  'events.title': 'For the big days',
  'events.lead':
    'We prepare tables for families from Rouen and beyond. Every quote is tailored to your guest count, your tastes and your budget.',
  'events.offer1.title': 'Pastry trays',
  'events.offer1.desc': 'Traditional or modern assortments, on trays or in gift boxes for your guests.',
  'events.offer2.title': 'Couscous for your guests',
  'events.offer2.desc': 'Royal couscous or your choice, delivered in ready-to-serve pots, from 20 to several hundred portions.',
  'events.offer3.title': 'Tiered cakes & sweet tables',
  'events.offer3.desc': 'Oriental tiered cakes, henna tables, sugared almond baskets and decorated cakes.',
  'events.steps.title': 'How it works',
  'events.step1.title': 'Describe your event',
  'events.step1.desc': 'Use the form below: date, guest count, what you’d like.',
  'events.step2.title': 'We call you back within 48 h',
  'events.step2.desc': 'To confirm quantities and send you a detailed quote.',
  'events.step3.title': 'You confirm',
  'events.step3.desc': 'A deposit secures the date. We can arrange a tasting.',
  'events.step4.title': 'On the day',
  'events.step4.desc': 'Pickup at the shop or delivery to your venue.',
  'events.form.title': 'Your quote request',
  'events.form.lead': 'We reply within 48 h. The more detail you give, the more accurate the quote.',

  'form.name': 'Full name',
  'form.phone': 'Phone',
  'form.email': 'Email',
  'form.eventType': 'Type of event',
  'form.eventTypes': 'Wedding|Engagement|Henna night|Birth / christening|Eid / Ramadan|Birthday|Corporate|Other',
  'form.date': 'Event date',
  'form.guests': 'Number of guests',
  'form.products': 'What you’re interested in',
  'form.productList': 'Pastry trays|Couscous|Tiered cake|Savoury buffet / sandwiches|Guest gift boxes',
  'form.delivery': 'Pickup or delivery',
  'form.pickup': 'Pickup at the shop',
  'form.deliver': 'Delivery',
  'form.place': 'Delivery location (town)',
  'form.budget': 'Approximate budget',
  'form.budgetOptions': 'Not sure yet|Under €300|€300 to €800|€800 to €1,500|€1,500 to €3,000|Over €3,000',
  'form.message': 'Your message',
  'form.messageHint': 'Quantities, favourite flavours, allergies, party theme…',
  'form.optional': 'optional',
  'form.consent': 'I agree that my details may be used to contact me about this request.',
  'form.submitQuote': 'Send my quote request',
  'form.sending': 'Sending…',
  'form.successQuote': 'Request sent. We’ll get back to you within 48 h.',
  'form.error': 'Sending failed. Check your connection and try again, or give us a call.',
  'form.invalid': 'Some fields need completing. They are marked in red.',

  'cc.eyebrow': 'Click & collect',
  'cc.title': 'Order for pickup',
  'cc.lead': 'Build your order and choose a pickup time. You pay in the shop.',
  'cc.add': 'Add',
  'cc.remove': 'Remove',
  'cc.cart': 'Your order',
  'cc.empty': 'Your order is empty. Add a dish from the menu.',
  'cc.total': 'Total',
  'cc.pickupDate': 'Pickup day',
  'cc.pickupTime': 'Pickup time',
  'cc.note': 'Note for the kitchen',
  'cc.payInfo': 'Pay in the shop, cash or card.',
  'cc.submit': 'Send my order',
  'cc.success': 'Order sent. We’ll confirm by phone or text.',
  'cc.minDelay': 'Allow at least 2 hours. For same-day orders, please call us.',
  'cc.viewCart': 'View my order',

  'contact.eyebrow': 'Find us',
  'contact.title': 'Come and see us',
  'contact.lead': 'A question or a special order? Drop by the shop or write to us.',
  'contact.write': 'Write to us',

  'footer.tagline': 'Homemade couscous and North African pastries in Rouen.',
  'footer.rights': 'All rights reserved.',
};

const ar: Dict = {
  'meta.description':
    'عند مريم: كسكس وحلويات شرقية من صنع البيت في روان. القائمة، الطلب المسبق، وعروض الأسعار للأعراس والمناسبات.',
  'skip': 'انتقل إلى المحتوى',
  'nav.home': 'الرئيسية',
  'nav.menu': 'القائمة',
  'nav.events': 'الأعراس والمناسبات',
  'nav.cc': 'اطلب واستلم',
  'nav.contact': 'موقعنا',
  'nav.open': 'فتح القائمة',
  'nav.close': 'إغلاق القائمة',
  'nav.lang': 'اللغة',
  'cta.quote': 'اطلب عرض سعر',
  'cta.menu': 'تصفح القائمة',
  'cta.order': 'اطلب للاستلام',
  'cta.directions': 'الاتجاهات',

  'hero.eyebrow': 'روان · الضفة اليسرى',
  'hero.title': 'كسكس البيت وحلاوة السهرات.',
  'hero.lead':
    'كسكس بنوع إلى أربعة أنواع من اللحم، ساندويتشات مع بطاطا مقلية منزلية، وحلويات شرقية بالعسل. كل شيء من صنع البيت، للأخذ أو في المحل، ونحضّر أيضاً لأفراحكم.',
  'hero.arabic': 'بالصحة والهناء',
  'hero.arabicCaption': 'كما نقولها في بيوتنا',

  'home.trio.eyebrow': 'في المحل',
  'home.trio.title': 'ثلاث شهوات وعنوان واحد',
  'cat.couscous': 'كسكس',
  'cat.patisseries': 'حلويات',
  'cat.sandwichs': 'ساندويتشات',
  'cat.couscous.desc': 'دجاج، موزة بقر، مرقاز، كفتة أو نباتي، وحتى أربعة أنواع من اللحم. الخضر حسب الاختيار.',
  'cat.patisseries.desc': 'بقلاوة، مقروط، كعب الغزال… بالقطعة أو بالصينية.',
  'cat.sandwichs.desc': 'مرقاز، لحم بقر مفتت أو كفتة، دائماً مع بطاطا مقلية منزلية.',
  'home.trio.link': 'شاهد الأسعار',

  'home.events.eyebrow': 'حسب الطلب',
  'home.events.title': 'مائدة عرس تبقى في الذاكرة',
  'home.events.lead':
    'مئات الحلويات، كسكس لخمسين أو لثلاثمئة ضيف، وكعكات أعراس شرقية. أخبرونا بالتاريخ ونتكفل بالباقي.',
  'home.events.list': 'الأعراس|الخطوبة|ليلة الحناء|الولادة والعقيقة|العيد ورمضان|مناسبات الشركات',

  'home.cc.title': 'اطلب، مرّ، وطلبك جاهز',
  'home.cc.lead': 'اختر أطباقك وموعد الاستلام عبر الموقع، وادفع في المحل عند الاستلام.',

  'home.visit.eyebrow': 'زورونا',
  'home.visit.title': 'المحل',

  'info.address': 'العنوان',
  'info.hours': 'أوقات العمل',
  'info.phone': 'الهاتف',
  'info.phoneSoon': 'قريباً',
  'info.follow': 'تابعونا',
  'info.closed': 'مغلق',
  'info.today': 'اليوم',

  'unit.portion': 'للحصة',
  'unit.piece': 'للقطعة',
  'unit.tray': 'للصينية',
  'unit.item': '',
  'tag.house': 'تخصص البيت',
  'tag.lunch': 'وقت الغداء',
  'tag.veggie': 'نباتي',
  'tag.order': 'حسب الطلب',
  'menu.priceInShop': 'السعر في المحل',
  'menu.vegetables': 'الخضر حسب الاختيار',
  'menu.extras': 'إضافات',
  'info.insideOf': 'داخل محل',
  'cc.closedSlot': 'المحل مغلق في هذا الوقت. اختاروا موعداً ضمن أوقات العمل.',
  'cc.pastriesNote': 'تُطلب الحلويات عبر الهاتف أو في المحل.',
  'nav.legal': 'الإشعارات القانونية',
  'info.showMap': 'عرض الخريطة',
  'info.mapNotice': 'الخريطة مقدمة من خرائط Google التي قد تضع ملفات تعريف الارتباط.',
  'legal.lead': 'معلومات عن ناشر الموقع وعن استخدام بياناتكم. النص القانوني أدناه باللغة الفرنسية.',

  'menu.eyebrow': 'القائمة',
  'menu.title': 'ما نحضّره كل يوم',
  'menu.lead': 'كل شيء يُصنع في المحل. قد تتغير القائمة حسب المواسم والأعياد.',
  'menu.note': 'الأسعار شاملة للضريبة، للأخذ. لأكثر من 10 حصص أو 50 قطعة، اطلب عرض سعر.',
  'menu.photoSoon': 'الصورة قريباً',

  'events.eyebrow': 'الأعراس والمناسبات',
  'events.title': 'للأيام الكبيرة',
  'events.lead':
    'نحضّر موائد العائلات في روان وخارجها. كل عرض سعر مصمم حسب عدد الضيوف وأذواقكم وميزانيتكم.',
  'events.offer1.title': 'صواني الحلويات',
  'events.offer1.desc': 'تشكيلات تقليدية أو عصرية، على صوانٍ أو في علب هدايا لضيوفكم.',
  'events.offer2.title': 'كسكس لضيوفكم',
  'events.offer2.desc': 'كسكس ملكي أو حسب اختياركم، في قدور جاهزة للتقديم، من 20 إلى مئات الحصص.',
  'events.offer3.title': 'كعكات الأعراس وموائد الحلويات',
  'events.offer3.desc': 'كعكات شرقية بطوابق، موائد الحناء، سلال الملبس وكعكات مزينة.',
  'events.steps.title': 'كيف نعمل',
  'events.step1.title': 'صفوا لنا مناسبتكم',
  'events.step1.desc': 'عبر الاستمارة أدناه: التاريخ، عدد الضيوف، ورغباتكم.',
  'events.step2.title': 'نتصل بكم خلال 48 ساعة',
  'events.step2.desc': 'لتحديد الكميات وإرسال عرض سعر مفصل.',
  'events.step3.title': 'تؤكدون الطلب',
  'events.step3.desc': 'عربون يثبت التاريخ، ويمكننا تنظيم جلسة تذوق.',
  'events.step4.title': 'يوم المناسبة',
  'events.step4.desc': 'استلام من المحل أو توصيل إلى مكان الحفل.',
  'events.form.title': 'طلب عرض السعر',
  'events.form.lead': 'نرد خلال 48 ساعة. كلما كانت التفاصيل أدق كان العرض أدق.',

  'form.name': 'الاسم الكامل',
  'form.phone': 'الهاتف',
  'form.email': 'البريد الإلكتروني',
  'form.eventType': 'نوع المناسبة',
  'form.eventTypes': 'عرس|خطوبة|ليلة الحناء|ولادة / عقيقة|عيد / رمضان|عيد ميلاد|شركة|أخرى',
  'form.date': 'تاريخ المناسبة',
  'form.guests': 'عدد الضيوف',
  'form.products': 'ما الذي يهمكم',
  'form.productList': 'صواني الحلويات|كسكس|كعكة بطوابق|بوفيه مالح / ساندويتشات|علب هدايا للضيوف',
  'form.delivery': 'استلام أو توصيل',
  'form.pickup': 'استلام من المحل',
  'form.deliver': 'توصيل',
  'form.place': 'مكان التوصيل (المدينة)',
  'form.budget': 'الميزانية التقريبية',
  'form.budgetOptions': 'لا أعرف بعد|أقل من 300 €|من 300 إلى 800 €|من 800 إلى 1500 €|من 1500 إلى 3000 €|أكثر من 3000 €',
  'form.message': 'رسالتكم',
  'form.messageHint': 'الكميات، النكهات المفضلة، الحساسية، طابع الحفل…',
  'form.optional': 'اختياري',
  'form.consent': 'أوافق على استخدام معلوماتي للتواصل معي بخصوص هذا الطلب.',
  'form.submitQuote': 'أرسل طلب عرض السعر',
  'form.sending': 'جارٍ الإرسال…',
  'form.successQuote': 'تم إرسال الطلب. سنتواصل معكم خلال 48 ساعة.',
  'form.error': 'لم يتم الإرسال. تحققوا من الاتصال وأعيدوا المحاولة، أو اتصلوا بنا.',
  'form.invalid': 'بعض الحقول غير مكتملة، وهي مميزة باللون الأحمر.',

  'cc.eyebrow': 'اطلب واستلم',
  'cc.title': 'اطلب للاستلام',
  'cc.lead': 'كوّن طلبك واختر موعد الاستلام. الدفع في المحل.',
  'cc.add': 'أضف',
  'cc.remove': 'احذف',
  'cc.cart': 'طلبك',
  'cc.empty': 'طلبك فارغ. أضف طبقاً من القائمة.',
  'cc.total': 'المجموع',
  'cc.pickupDate': 'يوم الاستلام',
  'cc.pickupTime': 'ساعة الاستلام',
  'cc.note': 'ملاحظة للمطبخ',
  'cc.payInfo': 'الدفع في المحل نقداً أو بالبطاقة.',
  'cc.submit': 'أرسل طلبي',
  'cc.success': 'تم إرسال الطلب. سنؤكده عبر الهاتف أو رسالة قصيرة.',
  'cc.minDelay': 'يُرجى ترك ساعتين على الأقل. للطلبات في نفس اليوم اتصلوا بنا.',
  'cc.viewCart': 'عرض طلبي',

  'contact.eyebrow': 'موقعنا',
  'contact.title': 'مرحباً بكم عندنا',
  'contact.lead': 'سؤال أو طلب خاص؟ زورونا في المحل أو راسلونا.',
  'contact.write': 'راسلونا',

  'footer.tagline': 'كسكس وحلويات شرقية من صنع البيت في روان.',
  'footer.rights': 'جميع الحقوق محفوظة.',
};

export const ui: Record<Lang, Dict> = { fr, en, ar };
export type UIKey = keyof typeof fr;

export function useT(lang: Lang) {
  return (key: UIKey) => ui[lang][key] ?? ui[defaultLang][key];
}
export function useList(lang: Lang) {
  return (key: UIKey) => (ui[lang][key] ?? ui[defaultLang][key]).split('|');
}
