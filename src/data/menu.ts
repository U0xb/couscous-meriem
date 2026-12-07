// Menu, taken from the boards in the shop.
// To add a photo, put the file in /public/images/ and set `image: '/images/my-photo.jpg'`.
// Items without `price` are shown with "price in store" and cannot be ordered online.
import type { Lang } from '../i18n/ui';

type T = Record<Lang, string>;
export type Category = 'couscous' | 'patisseries' | 'sandwichs';
export type Unit = 'portion' | 'piece' | 'tray' | 'item';

export interface MenuItem {
  id: string;
  category: Category;
  name: T;
  desc: T;
  price?: number; // euros
  unit: Unit;
  image?: string;
  tags?: ('house' | 'veggie' | 'order' | 'lunch')[];
}

export const categories: Category[] = ['couscous', 'patisseries', 'sandwichs'];

export const menu: MenuItem[] = [
  // ——— Couscous ———
  {
    id: 'couscous-poulet', category: 'couscous', price: 8, unit: 'portion',
    name: { fr: 'Couscous poulet', en: 'Chicken couscous', ar: 'كسكس بالدجاج' },
    desc: { fr: 'Poulet, légumes au choix et bouillon.', en: 'Chicken, vegetables of your choice and broth.', ar: 'دجاج مع خضر حسب الاختيار ومرق.' },
  },
  {
    id: 'couscous-jarret', category: 'couscous', price: 9.5, unit: 'portion',
    name: { fr: 'Couscous jarret de bœuf', en: 'Beef shank couscous', ar: 'كسكس بموزة البقر' },
    desc: { fr: 'Jarret de bœuf mijoté, légumes au choix.', en: 'Slow-cooked beef shank, vegetables of your choice.', ar: 'موزة بقر مطهوة على نار هادئة مع خضر حسب الاختيار.' },
  },
  {
    id: 'couscous-merguez', category: 'couscous', price: 9.5, unit: 'portion',
    name: { fr: 'Couscous merguez', en: 'Merguez couscous', ar: 'كسكس بالمرقاز' },
    desc: { fr: 'Merguez grillées, légumes au choix.', en: 'Grilled merguez, vegetables of your choice.', ar: 'مرقاز مشوي مع خضر حسب الاختيار.' },
  },
  {
    id: 'couscous-boulettes', category: 'couscous', price: 9.5, unit: 'portion',
    name: { fr: 'Couscous boulettes', en: 'Meatball couscous', ar: 'كسكس بالكفتة' },
    desc: { fr: 'Boulettes de viande, légumes au choix.', en: 'Meatballs, vegetables of your choice.', ar: 'كرات اللحم مع خضر حسب الاختيار.' },
  },
  {
    id: 'couscous-vegetarien', category: 'couscous', price: 6.5, unit: 'portion', tags: ['veggie'],
    name: { fr: 'Couscous végétarien', en: 'Vegetarian couscous', ar: 'كسكس نباتي' },
    desc: { fr: 'Semoule, légumes au choix et bouillon.', en: 'Semolina, vegetables of your choice and broth.', ar: 'سميد مع خضر حسب الاختيار ومرق.' },
  },
  {
    id: 'couscous-2-viandes', category: 'couscous', price: 12.9, unit: 'portion',
    name: { fr: 'Couscous deux viandes', en: 'Two-meat couscous', ar: 'كسكس بنوعين من اللحم' },
    desc: { fr: 'Deux viandes au choix parmi poulet, jarret, merguez, boulettes.', en: 'Two meats of your choice: chicken, beef shank, merguez, meatballs.', ar: 'نوعان حسب الاختيار: دجاج، موزة، مرقاز، كفتة.' },
  },
  {
    id: 'couscous-3-viandes', category: 'couscous', price: 14.9, unit: 'portion', tags: ['house'],
    name: { fr: 'Couscous trois viandes', en: 'Three-meat couscous', ar: 'كسكس بثلاثة أنواع من اللحم' },
    desc: { fr: 'Trois viandes au choix, le préféré des habitués.', en: 'Three meats of your choice, the regulars’ favourite.', ar: 'ثلاثة أنواع حسب الاختيار، المفضل لدى زبائننا.' },
  },
  {
    id: 'couscous-4-viandes', category: 'couscous', price: 16.9, unit: 'portion',
    name: { fr: 'Couscous quatre viandes', en: 'Four-meat couscous', ar: 'كسكس بأربعة أنواع من اللحم' },
    desc: { fr: 'Poulet, jarret de bœuf, merguez et boulettes.', en: 'Chicken, beef shank, merguez and meatballs.', ar: 'دجاج، موزة بقر، مرقاز وكفتة.' },
  },
  {
    id: 'formule-midi', category: 'couscous', price: 11.9, unit: 'item', tags: ['lunch'],
    name: { fr: 'Formule du midi', en: 'Lunch deal', ar: 'وجبة الغداء' },
    desc: { fr: 'Un couscous une viande, un gâteau oriental et une boisson.', en: 'A one-meat couscous, an oriental pastry and a drink.', ar: 'كسكس بنوع لحم واحد، حلوى شرقية ومشروب.' },
  },

  // ——— Sandwichs ———
  {
    id: 'sandwich-merguez', category: 'sandwichs', price: 8, unit: 'item',
    name: { fr: 'Sandwich merguez', en: 'Merguez sandwich', ar: 'ساندويتش مرقاز' },
    desc: { fr: 'Merguez et frites maison.', en: 'Merguez with homemade fries.', ar: 'مرقاز مع بطاطا مقلية منزلية.' },
  },
  {
    id: 'sandwich-boeuf', category: 'sandwichs', price: 8, unit: 'item',
    name: { fr: 'Sandwich effiloché de bœuf', en: 'Pulled beef sandwich', ar: 'ساندويتش لحم بقر مفتت' },
    desc: { fr: 'Bœuf sauté effiloché et frites maison.', en: 'Sautéed pulled beef with homemade fries.', ar: 'لحم بقر مقلي مفتت مع بطاطا مقلية منزلية.' },
  },
  {
    id: 'sandwich-kefta', category: 'sandwichs', price: 8, unit: 'item',
    name: { fr: 'Sandwich kefta', en: 'Kefta sandwich', ar: 'ساندويتش كفتة' },
    desc: { fr: 'Kefta et frites maison.', en: 'Kefta with homemade fries.', ar: 'كفتة مع بطاطا مقلية منزلية.' },
  },
  {
    id: 'crousty-riz-poulet', category: 'sandwichs', price: 8, unit: 'item',
    name: { fr: 'Crousty riz poulet', en: 'Crispy chicken rice bowl', ar: 'كرسطي أرز بالدجاج' },
    desc: { fr: 'Riz et poulet croustillant.', en: 'Rice with crispy chicken.', ar: 'أرز مع دجاج مقرمش.' },
  },

  // ——— Pâtisseries (prices to confirm with the shop) ———
  {
    id: 'baklawa', category: 'patisseries', unit: 'piece', tags: ['house'],
    name: { fr: 'Baklawa', en: 'Baklava', ar: 'بقلاوة' },
    desc: { fr: 'Feuilles fines, fruits secs, sirop au miel.', en: 'Thin pastry, nuts, honey syrup.', ar: 'رقائق رفيعة، مكسرات وشراب العسل.' },
  },
  {
    id: 'makrout', category: 'patisseries', unit: 'piece',
    name: { fr: 'Makrout', en: 'Makrout', ar: 'مقروط' },
    desc: { fr: 'Semoule et pâte de dattes, trempé dans le miel.', en: 'Semolina and date paste, dipped in honey.', ar: 'سميد وعجينة التمر مغموس في العسل.' },
  },
  {
    id: 'cornes-gazelle', category: 'patisseries', unit: 'piece',
    name: { fr: 'Cornes de gazelle', en: 'Gazelle horns', ar: 'كعب الغزال' },
    desc: { fr: 'Pâte d’amande à la fleur d’oranger.', en: 'Almond paste with orange blossom.', ar: 'عجينة اللوز بماء الزهر.' },
  },
  {
    id: 'plateau-assorti', category: 'patisseries', unit: 'tray', tags: ['order'],
    name: { fr: 'Plateaux assortis', en: 'Assorted trays', ar: 'صواني مشكلة' },
    desc: { fr: 'Pour recevoir ou offrir, sur commande.', en: 'For guests or as a gift, made to order.', ar: 'للضيوف أو كهدية، حسب الطلب.' },
  },
];

/** Couscous options printed on the shop's board. */
export const couscousOptions: { key: 'vegetables' | 'extras'; items: T[] }[] = [
  {
    key: 'vegetables',
    items: [
      { fr: 'Carottes', en: 'Carrots', ar: 'جزر' },
      { fr: 'Navets', en: 'Turnips', ar: 'لفت' },
      { fr: 'Courgettes', en: 'Courgettes', ar: 'كوسة' },
      { fr: 'Pommes de terre', en: 'Potatoes', ar: 'بطاطا' },
      { fr: 'Haricots verts', en: 'Green beans', ar: 'فاصولياء خضراء' },
    ],
  },
  {
    key: 'extras',
    items: [
      { fr: 'Olives', en: 'Olives', ar: 'زيتون' },
      { fr: 'Raisins secs', en: 'Raisins', ar: 'زبيب' },
      { fr: 'Amandes hachées', en: 'Chopped almonds', ar: 'لوز مفروم' },
      { fr: 'Pois chiches', en: 'Chickpeas', ar: 'حمص' },
    ],
  },
];
