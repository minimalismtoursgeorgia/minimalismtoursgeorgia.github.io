import type { Lang } from '../lib/i18n';
import { SITE } from './site';

export type LocalizedString = Record<Lang, string>;
export type LocalizedStringList = Record<Lang, string[]>;

export type MasterclassRegion = 'batumi-adjara' | 'mestia-svaneti' | 'both';

export interface MasterclassExperience {
  slug: string;
  category: 'art' | 'culinary';
  region: MasterclassRegion;
  pricePerPersonGel?: number;
  minGuests?: number;
  maxGuests?: number;
  regionLabel: LocalizedString;
  badgeDuration: LocalizedString;
  badgeFormat: LocalizedString;
  badgeSeason: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  summary: LocalizedString;
  dishes: LocalizedStringList;
  included: LocalizedStringList;
  image: string;
  imageAlt: LocalizedString;
  whatsappPrefill: LocalizedString;
}

export interface MasterclassStep {
  stepNumber: string;
  title: LocalizedString;
  detail: LocalizedString;
}

export interface MasterclassFaq {
  question: LocalizedString;
  answer: LocalizedString;
}

export function formatMasterclassApproxCurrency(gel: number) {
  const eur = Math.round(gel / SITE.currencyRates.GEL.rate);
  const usd = Math.round(eur * SITE.currencyRates.USD.rate);
  return { eur, usd };
}

export const MASTERCLASSES: MasterclassExperience[] = [
  {
    slug: 'batumi-mosaic-masterclass',
    category: 'art',
    region: 'batumi-adjara',
    pricePerPersonGel: 60,
    minGuests: 4,
    maxGuests: 10,
    regionLabel: {
      en: 'Batumi · Featured',
      ka: 'ბათუმი · პოპულარული',
      pl: 'Batumi · Polecane',
      uk: 'Батумі · Хіт',
      he: 'בטומי · מומלץ',
    },
    badgeDuration: {
      en: '2–3 hours',
      ka: '2–3 საათი',
      pl: '2–3 godz.',
      uk: '2–3 год',
      he: '2–3 שעות',
    },
    badgeFormat: {
      en: 'Min 4 · Max 10 guests',
      ka: 'მინ. 4 · მაქს. 10 სტუმარი',
      pl: 'Min. 4 · Maks. 10 osób',
      uk: 'Мін. 4 · Макс. 10 гостей',
      he: 'מינ׳ 4 · מקס׳ 10 אורחים',
    },
    badgeSeason: {
      en: 'Take artwork home',
      ka: 'ნამუშევარი მიგაქვთ თან',
      pl: 'Praca na własność',
      uk: 'Виріб забираєте з собою',
      he: 'לוקחים את היצירה הביתה',
    },
    title: {
      en: 'Batumi-Themed Mosaic Masterclass',
      ka: 'ბათუმის თემატიკის მოზაიკის მასტერკლასი',
      pl: 'Warsztaty Mozaiki z Motywem Batumi',
      uk: 'Майстер-клас із мозаїки на тематику Батумі',
      he: 'סדנת פסיפס בנושא בטומי',
    },
    subtitle: {
      en: '60 ₾ GEL / person · Min 4 – Max 10 guests · 2–3 hours · You take your mosaic home',
      ka: '60 ₾ კაცზე · მინ. 4 – მაქს. 10 ადამიანი · 2–3 საათი · ნამუშევარი მიგაქვთ თან',
      pl: '60 ₾ GEL / os. · Min. 4 – Maks. 10 osób · 2–3 godz. · Zabierasz mozaikę ze sobą',
      uk: '60 ₾ GEL / особа · Мін. 4 – Макс. 10 осіб · 2–3 год · Мозаїку забираєте з собою',
      he: '60 ₾ GEL למשתתף · מינ׳ 4 – מקס׳ 10 אורחים · 2–3 שעות · לוקחים את היצירה הביתה',
    },
    summary: {
      en: 'Create your own Batumi-inspired mosaic artwork in a relaxed 2–3 hour studio session. Learn classic tesserae composition, glass and ceramic cutting, and grouting—then take your finished handmade Batumi souvenir home.',
      ka: 'შექმენით ბათუმის თემატიკის საკუთარი მოზაიკის ნამუშევარი 2–3 საათიან მყუდრო მასტერკლასზე. ისწავლეთ კომპოზიციის აწყობა, ფერადი მინისა და კერამიკის ფილების დამუშავება და წაიღეთ დასრულებული ნამუშევარი თან.',
      pl: 'Stwórz własną mozaikę inspirowaną Batumi podczas kameralnych 2–3-godzinnych warsztatów. Poznasz tajniki kompozycji, cięcia kolorowych szkiełek i ceramiki oraz fugowania, a gotową pracę zabierzesz ze sobą do domu.',
      uk: 'Створіть власну мозаїку в стилі Батумі під час затишного 2–3-годинного майстер-класу. Ви навчитеся підбирати кольори, складати візерунок із кераміки й скла та забираєте готову роботу з собою як унікальний сувенір.',
      he: 'צרו יצירת פסיפס ייחודית בהשראת בטומי בסדנה יצירתית של 2–3 שעות. למדו עיצוב קומפוזיציה, חיתוך ושיבוץ אבני זכוכית וקרמיקה ורובה — וקחו את היצירה המוגמרת הביתה.',
    },
    dishes: {
      en: [
        'Batumi motifs: Black Sea waves, Lighthouse, palm silhouettes & Old Batumi patterns',
        'Colorful glass & ceramic tesserae placement and safe tool handling',
        'Adhesive setting, grouting & clean finishing techniques',
        'Your completed handmade Batumi mosaic artwork to take home',
      ],
      ka: [
        'ბათუმის მოტივები: შავი ზღვის ტალღები, შუქურა, პალმები და ძველი ბათუმის ორნამენტები',
        'ფერადი მინისა და კერამიკული ნატეხების (ტესერების) აწყობა და უსაფრთხო მუშაობა',
        'დაწებების, ფუგირებისა და საბოლოო დამუშავების ტექნიკა',
        'დასრულებული ხელნაკეთი მოზაიკა, რომელიც სრულად მიგაქვთ თან',
      ],
      pl: [
        'Motywy Batumi: fale Morza Czarnego, latarnia morska, palmy i wzory Starego Batumi',
        'Układanie kolorowych płytek szklanych i ceramicznych oraz bezpieczna praca narzędziami',
        'Klejenie, fugowanie i estetyczne wykończenie pracy',
        'Gotowa, własnoręczna mozaika z Batumi na własność do zabrania do domu',
      ],
      uk: [
        'Мотиви Батумі: хвилі Чорного моря, маяк, силуети пальм і візерунки Старого Батумі',
        'Робота з кольоровим склом і керамікою та безпечне користування інструментами',
        'Техніка наклеювання, затирки швів і фінального оформлення',
        'Готова авторська мозаїка на згадку про Батумі, яку ви забираєте з собою',
      ],
      he: [
        'מוטיבים של בטומי: גלי הים השחור, המגדלור, דקלים ודפוסי בטומי העתיקה',
        'שיבוץ אבני זכוכית וקרמיקה צבעוניות ועבודה בטוחה בכלים',
        'הדבקה, מילוי רובה וגימור נקי של היצירה',
        'עבודת הפסיפס המוגמרת בעבודת יד — שלכם לקחת הביתה',
      ],
    },
    included: {
      en: [
        'All mosaic tiles, wooden base, adhesive, grout & safety tools',
        '2–3 hours of step-by-step artist instruction (no prior experience needed)',
        'Your finished Batumi-themed mosaic artwork to take with you',
        'Min 4 – max 10 guests per session · Tea & water included',
      ],
      ka: [
        'ყველა მასალა: მოზაიკის ფილები, ხის ბაზა, წებო, ფუგა და სამუშაო იარაღები',
        '2–3 საათიანი პრაქტიკული ხელმძღვანელობა (გამოცდილება არ არის საჭირო)',
        'თქვენს მიერ შექმნილი ბათუმის თემატიკის მოზაიკა მიგაქვთ თან',
        'ჯგუფში მინიმუმ 4 და მაქსიმუმ 10 ადამიანი · ჩაი და წყალი შედის',
      ],
      pl: [
        'Wszystkie materiały: kafelki, podkład, klej, fuga i narzędzia',
        '2–3 godziny opieki instruktora krok po kroku (dla początkujących)',
        'Ukończona mozaika o tematyce Batumi do zabrania ze sobą',
        'Grupa min. 4 – maks. 10 osób · Herbata i woda w cenie',
      ],
      uk: [
        'Усі матеріали: смальта/плитка, основа, клей, затирка та інструменти',
        '2–3 години супроводу майстра крок за кроком (досвід не потрібен)',
        'Готова мозаїка на тему Батумі, яку забираєте з собою',
        'Група від 4 до 10 осіб · Чай та вода включені',
      ],
      he: [
        'כל החומרים: אריחי פסיפס, בסיס עץ, דבק, רובה וכלי עבודה',
        '2–3 שעות הדרכה צמודה שלב-אחר-שלב (מתאים למתחילים)',
        'יצירת הפסיפס המוגמרת בנושא בטומי נשארת אצלכם',
        'קבוצה של 4 עד 10 משתתפים · תה ומים כלולים',
      ],
    },
    image: '/images/batumi-walk.webp',
    imageAlt: {
      en: 'Batumi Boulevard lighthouse, palm trees, and illuminated Ferris wheel inspiring the Batumi Mosaic Masterclass',
      ka: 'ბათუმის ბულვარის შუქურა, პალმები და ეშმაკის ბორბალი — ბათუმის მოზაიკის მასტერკლასის შთაგონება',
      pl: 'Latarnia morska, palmy i diabelski młyn na bulwarze w Batumi — inspiracja warsztatów mozaiki',
      uk: 'Маяк, пальми та колесо огляду на бульварі Батумі — натхнення для майстер-класу з мозаїки',
      he: 'המגדלור, עצי הדקל והגלגל הענק בטיילת בטומי — השראה לסדנת הפסיפס',
    },
    whatsappPrefill: {
      en: 'Hello Minimalism Tours Georgia! I would like to book the Batumi-Themed Mosaic Masterclass (60 GEL/person, 4–10 guests, 2–3h).',
      ka: 'გამარჯობა Minimalism Tours Georgia! მინდა დავჯავშნო ბათუმის თემატიკის მოზაიკის მასტერკლასი (კაცზე 60 ₾, 4–10 ადამიანი, 2–3 საათი).',
      pl: 'Dzień dobry Minimalism Tours Georgia! Chcę zarezerwować warsztaty mozaiki Batumi (60 GEL/os., 4–10 osób, 2–3 godz.).',
      uk: 'Вітаю, Minimalism Tours Georgia! Хочу забронювати майстер-клас із мозаїки в Батумі (60 GEL/особа, 4–10 гостей, 2–3 год).',
      he: 'שלום Minimalism Tours Georgia! אשמח להזמין את סדנת הפסיפס בנושא בטומי (60 ₾ למשתתף, 4–10 אורחים, 2–3 שעות).',
    },
  },
  {
    slug: 'adjarian-khachapuri-village-kitchen',
    category: 'culinary',
    region: 'batumi-adjara',
    regionLabel: {
      en: 'Batumi & Adjara',
      ka: 'ბათუმი და აჭარა',
      pl: 'Batumi i Adżaria',
      uk: 'Батумі та Аджарія',
      he: 'בטומי ואג׳רה',
    },
    badgeDuration: {
      en: '~2.5–3 hours',
      ka: '~2.5–3 საათი',
      pl: '~2,5–3 godz.',
      uk: '~2,5–3 год',
      he: '~2.5–3 שעות',
    },
    badgeFormat: {
      en: '2–16 guests · Hands-on',
      ka: '2–16 სტუმარი · პრაქტიკული',
      pl: '2–16 osób · Warsztaty',
      uk: '2–16 гостей · Практика',
      he: '2–16 אורחים · סדנה מעשית',
    },
    badgeSeason: {
      en: 'Year-round',
      ka: 'მთელი წელი',
      pl: 'Cały rok',
      uk: 'Цілорічно',
      he: 'כל השנה',
    },
    title: {
      en: 'Adjarian Khachapuri & Village Kitchen Masterclass',
      ka: 'აჭარული ხაჭაპურისა და სოფლის სამზარეულოს მასტერკლასი',
      pl: 'Warsztaty Chaczapuri po adżarsku i kuchni wiejskiej',
      uk: 'Майстер-клас з аджарського хачапурі та сільської кухні',
      he: 'סדנת חצ׳פורי אג׳רי ומטבח כפרי',
    },
    subtitle: {
      en: 'Batumi & Adjara mountain village kitchen · Easy Mtirala or city add-on',
      ka: 'ბათუმი და აჭარის სოფლის სამზარეულო · მარტივად ემატება მტირალას ტურს',
      pl: 'Batumi i górska kuchnia adżarska · Łatwy dodatek do wycieczki w Mtirala',
      uk: 'Батумі та аджарська сільська кухня · Зручне доповнення до туру в Мтіралу',
      he: 'מטבח כפרי בבטומי ובהרי אג׳רה · שילוב מושלם עם סיור במטירלה',
    },
    summary: {
      en: 'Shape and bake boat-style Adjarian Khachapuri from scratch alongside a local family host, pair it with crisp corn Mchadi, walnut-herb Pkhali, and sit down to a homemade Adjarian table.',
      ka: 'მოამზადეთ და გამოაცხვეთ ნამდვილი ნავისებური აჭარული ხაჭაპური ადგილობრივ მასპინძელთან ერთად, შეუხამეთ ხრაშუნა მჭადი, ნიგვზიანი ფხალი და ისადილეთ სოფლის თბილ გარემოში.',
      pl: 'Uformuj i upiecz od podstaw adżarskie chaczapuri w kształcie łódki pod okiem lokalnej gospodyni, przygotuj kukurydziane mchadi oraz ziołowe pkhali z orzechami włoskimi i zasiądź do domowej uczty.',
      uk: 'Сформуйте й спечіть із нуля справжнє аджарське хачапурі у формі човника разом із місцевою господинею, приготуйте кукурудзяне мчаді та пхалі з волоським горіхом за затишним домашнім столом.',
      he: 'למדו ללוש, לעצב ולאפות חצ׳פורי אג׳רי בצורת סירה מאפס לצד מארחת מקומית, הכינו לחם תירס מ׳צאדי ופחאלי אגוזים ועשבי תיבול, ושבו לארוחה ביתית חמה.',
    },
    dishes: {
      en: [
        'Boat-shaped Adjarian Khachapuri (Acharuli)',
        'Crisp Cornmeal Mchadi & Local Sulguni',
        'Seasonal Walnut-Herb Pkhali & Adjarian Salad',
        'Mountain Honey & Herbal Tea Tasting',
      ],
      ka: [
        'ნავისებური აჭარული ხაჭაპური',
        'ხრაშუნა მჭადი და ადგილობრივი სულგუნი',
        'სეზონური ნიგვზიანი ფხალი და აჭარული სალათი',
        'მთის თაფლისა და მცენარეული ჩაის დეგუსტაცია',
      ],
      pl: [
        'Adżarskie chaczapuri w kształcie łódki (Aczaruli)',
        'Chrupiące kukurydziane mchadi i ser sulguni',
        'Sezonowe pkhali z orzechami i sałatka adżarska',
        'Degustacja górskiego miodu i herbaty ziołowej',
      ],
      uk: [
        'Аджарське хачапурі у формі човника (Ачарулі)',
        'Хрустке кукурудзяне мчаді та місцевий сулугуні',
        'Сезонне пхалі з волоським горіхом і аджарський салат',
        'Дегустація гірського меду та трав’яного чаю',
      ],
      he: [
        'חצ׳פורי אג׳רי בצורת סירה (אצ׳רולי)',
        'מ׳צאדי תירס פריך וגבינת סולוגוני מקומית',
        'פחאלי עונתי עם אגוזי מלך וסלט אג׳רי',
        'טעימות דבש הרים ותה צמחים מקומי',
      ],
    },
    included: {
      en: [
        'All fresh farm ingredients, cheese, dough & aprons',
        'Step-by-step guidance in English / Georgian',
        'Full homemade meal & non-alcoholic drinks',
        'Optional Batumi pickup or Mtirala tour pairing',
      ],
      ka: [
        'ყველა ახალი ფერმერული ინგრედიენტი, ყველი, ცომი და წინსაფრები',
        'ნაბიჯ-ნაბიჯ პრაქტიკა ქართულ / ინგლისურ ენაზე',
        'სრული სოფლის სადილი და უალკოჰოლო სასმელები',
        'სურვილისამებრ ტრანსფერი ბათუმიდან ან შეთავსება მტირალას ტურთან',
      ],
      pl: [
        'Wszystkie świeże składniki z gospodarstwa, ser, ciasto i fartuchy',
        'Praktyczne prowadzenie po angielsku / gruzińsku',
        'Pełny domowy posiłek oraz napoje bezalkoholowe',
        'Opcjonalny odbiór z Batumi lub połączenie z wycieczką do Mtirala',
      ],
      uk: [
        'Усі свіжі фермерські продукти, сир, тісто та фартухи',
        'Покрокова практика англійською / грузинською мовами',
        'Повноцінний домашній обід і безалкогольні напої',
        'Опційний трансфер із Батумі або поєднання з туром у Мтіралу',
      ],
      he: [
        'כל המצרכים הטריים מהמשק, גבינות, בצק וסינרים',
        'הדרכה שלב-אחר-שלב באנגלית / גאורגית',
        'ארוחה ביתית מלאה ושתייה קלה',
        'אפשרות לאיסוף מבטומי או שילוב עם טיול במטירלה',
      ],
    },
    image: '/images/mtirala-food.webp',
    imageAlt: {
      en: 'Traditional Adjarian village courtyard with clay qvevri vessels, firewood, and lush garden near Batumi',
      ka: 'ტრადიციული აჭარული სოფლის ეზო თიხის ქვევრებით, შეშითა და მწვანე ბაღით ბათუმთან ახლოს',
      pl: 'Tradycyjne adżarskie podwórko z glinianymi amforami qvevri, drewnem opałowym i ogrodem niedaleko Batumi',
      uk: 'Традиційне аджарське подвір’я з глиняними квеврі, дровами та зеленим садом неподалік Батумі',
      he: 'חצר כפרית מסורתית באג׳רה עם כדי קווברי מחימר, עצי הסקה וגינה ירוקה ליד בטומי',
    },
    whatsappPrefill: {
      en: 'Hello Minimalism Tours Georgia! I would like a custom quote for the Adjarian Khachapuri & Village Kitchen Masterclass.',
      ka: 'გამარჯობა Minimalism Tours Georgia! მაინტერესებს აჭარული ხაჭაპურისა და სოფლის სამზარეულოს მასტერკლასი.',
      pl: 'Dzień dobry Minimalism Tours Georgia! Poproszę o wycenę warsztatów Chaczapuri po adżarsku i kuchni wiejskiej.',
      uk: 'Вітаю, Minimalism Tours Georgia! Цікавить майстер-клас з аджарського хачапурі та сільської кухні.',
      he: 'שלום Minimalism Tours Georgia! אשמח להצעת מחיר לסדנת חצ׳פורי אג׳רי ומטבח כפרי.',
    },
  },
  {
    slug: 'georgian-khinkali-folding-workshop',
    category: 'culinary',
    region: 'both',
    regionLabel: {
      en: 'Batumi & Svaneti',
      ka: 'ბათუმი და სვანეთი',
      pl: 'Batumi i Swanetia',
      uk: 'Батумі та Сванетія',
      he: 'בטומי וסוואנתי',
    },
    badgeDuration: {
      en: '~2.5–3 hours',
      ka: '~2.5–3 საათი',
      pl: '~2,5–3 godz.',
      uk: '~2,5–3 год',
      he: '~2.5–3 שעות',
    },
    badgeFormat: {
      en: '2–16 guests · Hands-on',
      ka: '2–16 სტუმარი · პრაქტიკული',
      pl: '2–16 osób · Warsztaty',
      uk: '2–16 гостей · Практика',
      he: '2–16 אורחים · סדנה מעשית',
    },
    badgeSeason: {
      en: 'Year-round',
      ka: 'მთელი წელი',
      pl: 'Cały rok',
      uk: 'Цілорічно',
      he: 'כל השנה',
    },
    title: {
      en: 'Authentic Khinkali Folding & Georgian Classics Workshop',
      ka: 'ხინკლის მოხვევისა და ქართული კლასიკური კერძების მასტერკლასი',
      pl: 'Warsztaty lepienia chinkali i klasyków kuchni gruzińskiej',
      uk: 'Майстер-клас із ліплення хінкалі та грузинської класики',
      he: 'סדנת קיפול חינקאלי ומנות קלאסיות מהמטבח הגאורגי',
    },
    subtitle: {
      en: 'Available in Batumi / Adjara or Mestia / Svaneti · Meat & vegetarian fillings',
      ka: 'ტარდება ბათუმში (აჭარა) ან მესტიაში (სვანეთი) · ხორციანი და ვეგეტარიანული შიგთავსით',
      pl: 'Dostępne w Batumi / Adżarii oraz Mestii / Swanetii · Farsz mięsny i wegetariański',
      uk: 'Доступно в Батумі / Аджарії та Местії / Сванетії · М’ясна й вегетаріанська начинки',
      he: 'זמין בבטומי / אג׳רה ובמסטיה / סוואנתי · מילויים בשריים וצמחוניים',
    },
    summary: {
      en: 'Master the kneaded dough elasticity, juicy spiced filling, and classic multi-pleat twist of Georgian Khinkali. Includes vegetarian potato, mushroom, or Sulguni cheese fillings alongside homemade Tkemali and Adjika.',
      ka: 'ისწავლეთ ხინკლის ცომის მოზელა, არომატული შიგთავსის მომზადება და ტრადიციული ნაოჭების მოხვევა. სურვილისამებრ მზადდება ხორცის, სოკოს, კარტოფილის ან ყველის ხინკალი ტყემალსა და აჯიკასთან ერთად.',
      pl: 'Opanuj elastyczność ciasta, soczyste przyprawione nadzienie i klasyczne zawijanie plis gruzińskiego chinkali. Przygotowujemy także wersje wegetariańskie z ziemniakami, grzybami lub serem oraz domowe sosy tkemali i adżykę.',
      uk: 'Опануйте еластичність тіста, соковиту пряну начинку та класичне складання складок грузинського хінкалі. Також готуємо вегетаріанські варіанти з картоплею, грибами чи сиром разом із домашніми ткемалі й аджикою.',
      he: 'תרגלו את גמישות הבצק, המילוי המתובל והעסיסי וטכניקת הקיפולים הקלאסית של החינקאלי הגאורגי. כולל אפשרויות צמחוניות עם תפוחי אדמה, פטריות או גבינת סולוגוני לצד רטבי טקמלי ואג׳יקה ביתיים.',
    },
    dishes: {
      en: [
        'Hand-pleated Khinkali (Mountain Beef/Pork or Veg)',
        'Cheese, Mushroom or Potato Khinkali Options',
        'Homemade Tkemali Plum Sauce & Red Adjika',
        'Shared Georgian Supra Tasting Table',
      ],
      ka: [
        'ხელით მოხვეული ხინკალი (ხორცის ან ვეგეტარიანული)',
        'ყველის, სოკოს ან კარტოფილის ხინკლის ვარიანტები',
        'შინაური ტყემალი და წითელი აჯიკა',
        'საერთო ქართული სუფრის დეგუსტაცია',
      ],
      pl: [
        'Ręcznie lepione chinkali (mięsne lub wegetariańskie)',
        'Warianty z serem, grzybami lub ziemniakami',
        'Domowy sos śliwkowy tkemali i czerwona adżyka',
        'Wspólna degustacja przy gruzińskim stole supra',
      ],
      uk: [
        'Хінкалі ручного ліплення (м’ясні або вегетаріанські)',
        'Варіанти з сиром, грибами чи картоплею',
        'Домашній сливовий соус ткемалі та червона аджика',
        'Спільна дегустація за грузинським столом супра',
      ],
      he: [
        'חינקאלי בקיפול ידני (בשרי או צמחוני)',
        'גרסאות במילוי גבינה, פטריות או תפוחי אדמה',
        'רוטב שזיפים טקמלי ביתי ואג׳יקה אדומה',
        'ארוחת טעימות משותפת בסגנון סופרה גאורגית',
      ],
    },
    included: {
      en: [
        'Hands-on dough rolling, pleating & boiling practice',
        'Dietary customization (veg, vegan, no pork, halal)',
        'Hosted in Batumi / Adjara or Mestia / Svaneti',
        'Take-home spice & pleating guide notes',
      ],
      ka: [
        'ცომის გაბრტყელების, მოხვევისა და მოხარშვის პრაქტიკა',
        'კვებითი შეზღუდვების გათვალისწინება (ვეგეტარიანული, ჰალალი, ღორის ხორცის გარეშე)',
        'ტარდება ბათუმში (აჭარა) ან მესტიაში (სვანეთი)',
        'რეცეპტისა და სანელებლების სამახსოვრო რჩევები',
      ],
      pl: [
        'Praktyka wałkowania ciasta, zawijania fałdek i gotowania',
        'Dostosowanie diety (wege, wegan, bez wieprzowiny, halal)',
        'Realizacja w Batumi / Adżarii lub Mestii / Swanetii',
        'Wskazówki dotyczące przypraw i przepisów do zabrania',
      ],
      uk: [
        'Практика розкатування тіста, ліплення складок і варіння',
        'Адаптація дієти (вегетаріанська, веган, без свинини, халяль)',
        'Проводиться в Батумі / Аджарії або Местії / Сванетії',
        'Пам’ятні поради щодо спецій і рецептури',
      ],
      he: [
        'תרגול מעשי של רידוד, קיפול קפלים ובישול',
        'התאמות תזונתיות (צמחוני, טבעוני, ללא חזיר, חלאל)',
        'מתקיים בבטומי / אג׳רה או במסטיה / סוואנתי',
        'טיפים והנחיות תיבול וקיפול לקחת הביתה',
      ],
    },
    image: '/images/machakhela-museum.webp',
    imageAlt: {
      en: 'Traditional Georgian wooden kitchen and heritage interior in Machakhela valley, Adjara',
      ka: 'ტრადიციული ქართული ხის სახლი და ეთნოგრაფიული ინტერიერი მაჭახელას ხეობაში',
      pl: 'Tradycyjne gruzińskie drewniane wnętrze i kuchnia dziedzictwa w dolinie Machakhela w Adżarii',
      uk: 'Традиційний грузинський дерев’яний інтер’єр і кухня в ущелині Мачахела, Аджарія',
      he: 'פנים עץ מסורתי ומטבח מורשת גאורגי בעמק מצ׳אחלה, אג׳רה',
    },
    whatsappPrefill: {
      en: 'Hello Minimalism Tours Georgia! I would like a custom quote for the Authentic Khinkali Folding & Georgian Classics Workshop.',
      ka: 'გამარჯობა Minimalism Tours Georgia! მაინტერესებს ხინკლის მოხვევისა და ქართული კლასიკური კერძების მასტერკლასი.',
      pl: 'Dzień dobry Minimalism Tours Georgia! Poproszę o wycenę warsztatów lepienia chinkali i kuchni gruzińskiej.',
      uk: 'Вітаю, Minimalism Tours Georgia! Цікавить майстер-клас із ліплення хінкалі та грузинської класики.',
      he: 'שלום Minimalism Tours Georgia! אשמח להצעת מחיר לסדנת קיפול חינקאלי ומנות קלאסיות.',
    },
  },
  {
    slug: 'adjarian-heritage-dishes-sinor-borano',
    category: 'culinary',
    region: 'batumi-adjara',
    regionLabel: {
      en: 'Batumi & Adjara',
      ka: 'ბათუმი და აჭარა',
      pl: 'Batumi i Adżaria',
      uk: 'Батумі та Аджарія',
      he: 'בטומי ואג׳רה',
    },
    badgeDuration: {
      en: '~3–3.5 hours',
      ka: '~3–3.5 საათი',
      pl: '~3–3,5 godz.',
      uk: '~3–3,5 год',
      he: '~3–3.5 שעות',
    },
    badgeFormat: {
      en: '2–20 guests · Rural table',
      ka: '2–20 სტუმარი · სოფლის სუფრა',
      pl: '2–20 osób · Stół górski',
      uk: '2–20 гостей · Гірський стіл',
      he: '2–20 אורחים · שולחן הררי',
    },
    badgeSeason: {
      en: 'Year-round',
      ka: 'მთელი წელი',
      pl: 'Cały rok',
      uk: 'Цілорічно',
      he: 'כל השנה',
    },
    title: {
      en: 'Adjarian Highland Table: Sinor, Borano & Hearth Bread',
      ka: 'მთიანი აჭარის გემოები: სინორი, ბორანო და კეცის მჭადი',
      pl: 'Kuchnia górskiej Adżarii: Sinor, Borano i chleb z glinianej patelni',
      uk: 'Смаки гірської Аджарії: Сінорі, Борано та мчаді на кеці',
      he: 'המטבח ההררי של אג׳רה: סינור, בוראנו ולחם מהאח',
    },
    subtitle: {
      en: 'Upper Adjara & Machakhela / Mtirala valley · Authentic mountain dairy recipes',
      ka: 'ზემო აჭარა, მაჭახელა და მტირალა · ნამდვილი მთის რეცეპტები',
      pl: 'Górna Adżaria, doliny Machakhela i Mtirala · Autentyczne górskie receptury',
      uk: 'Верхня Аджарія, Мачахела та Мтірала · Автентичні гірські рецепти',
      he: 'אג׳רה העילית, עמק מצ׳אחלה ומטירלה · מתכוני הרים אותנטיים',
    },
    summary: {
      en: 'Go beyond tourist menus and cook true Adjarian highland comfort food: baked Sinor dough rolls bathed in garlic-nadughi cream, melted mountain-butter Borano with braided cheese, and clay-ketsi hearth bread.',
      ka: 'აღმოაჩინეთ ტურისტული მენიუების მიღმა დარჩენილი მთიანი აჭარის სამზარეულო: კეცზე გამომცხვარი სინორი ნადუღითა და კარაქით, ბორანო წნული ყველით და სოფლის ტრადიციული ნუგბარი.',
      pl: 'Wyjdź poza turystyczne karty dań i przygotuj górskie specjały Adżarii: zapiekane rulony sinor w kremowym sosie nadughi, borano z palonym masłem i warkoczowym serem oraz placki wypiekane w glinianym naczyniu ketsi.',
      uk: 'Вийдіть за межі туристичних меню та приготуйте справжні гірські страви Аджарії: запечені рулетики сінорі з надугі, борано з топленим маслом і сиром-косичкою та випічку в глиняному кеці.',
      he: 'צאו מעבר לתפריטי התיירים ובשלו אוכל מסורתי של הרי אג׳רה: גלילי סינור אפויים בקרם נדוגי, בוראנו בחמאת הרים וגבינה קלועה, ולחם תירס אפוי בכלי חרס קצי.',
    },
    dishes: {
      en: [
        'Baked Adjarian Sinor with Nadughi & Garlic Butter',
        'Mountain Borano with Braided Chechili Cheese',
        'Clay-Ketsi Cornbread & Village Preserves',
        'Seasonal Garden Herbs & Pickled Delicacies',
      ],
      ka: [
        'ღუმელში გამომცხვარი აჭარული სინორი ნადუღით',
        'მთის ბორანო წნული ჩეჩილი ყველით',
        'კეცის მჭადი და სოფლის მურაბები',
        'ბაღის მწვანილი და ტრადიციული მწნილები',
      ],
      pl: [
        'Zapiekany adżarski sinor z nadughi i masłem czosnkowym',
        'Górskie borano z wędzonym serem warkoczowym czeczili',
        'Chlebek kukurydziany z ketsi i domowe konfitury',
        'Świeże zioła ogrodowe i tradycyjne kiszonki',
      ],
      uk: [
        'Запечений аджарський сінорі з надугі та часниковим маслом',
        'Гірське борано з плетеним сиром чечілі',
        'Кукурудзяний хліб на кеці та сільські варення',
        'Свіжа садова зелень і традиційні соління',
      ],
      he: [
        'סינור אג׳רי אפוי ברוטב נדוגי וחמאת שום',
        'בוראנו הרים עם גבינת צ׳צ׳ילי קלועה',
        'לחם תירס בכלי קצי וריבות כפר',
        'עשבי גינה עונתיים וחמוצים מסורתיים',
      ],
    },
    included: {
      en: [
        'Village family kitchen access & recipe walkthrough',
        'Naturally vegetarian-friendly mountain dishes',
        'Full lunch/dinner feast with local tea & soft drinks',
        'Ideal pairing after Mtirala or Machakhela hikes',
      ],
      ka: [
        'სტუმრობა ადგილობრივი ოჯახის სამზარეულოში',
        'ბუნებრივად ვეგეტარიანული აჭარული მთის კერძები',
        'სრული სადილი/ვახშამი ჩაითა და უალკოჰოლო სასმელებით',
        'იდეალური გაგრძელება მტირალას ან მაჭახელას ლაშქრობის შემდეგ',
      ],
      pl: [
        'Wizyta w rodzinnej kuchni wiejskiej i nauka receptur',
        'Dania naturalnie przyjazne wegetarianom',
        'Pełna uczta obiadowa z herbatą i napojami',
        'Świetne zwieńczenie trekkingu w Mtirala lub Machakhela',
      ],
      uk: [
        'Відвідування сімейної сільської кухні та розбір рецептів',
        'Страви, що природно підходять вегетаріанцям',
        'Повноцінне застілля з чаєм і безалкогольними напоями',
        'Ідеальне продовження після походу в Мтіралі чи Мачахелі',
      ],
      he: [
        'אירוח במטבח כפרי משפחתי והדרכת מתכונים',
        'מנות הרים המתאימות מטבען גם לצמחונים',
        'ארוחה מלאה עם תה מקומי ושתייה קלה',
        'שילוב נהדר לאחר טיול רגלי במטירלה או מצ׳אחלה',
      ],
    },
    image: '/images/machakhela-tour.webp',
    imageAlt: {
      en: 'Lush green mountains and traditional rural landscape of Machakhela valley in Adjara, Georgia',
      ka: 'მაჭახელას ხეობის მწვანე მთები და სოფლის ლანდშაფტი აჭარაში',
      pl: 'Zielone góry i tradycyjny krajobraz doliny Machakhela w Adżarii w Gruzji',
      uk: 'Зелені гори та традиційний сільський пейзаж ущелини Мачахела в Аджарії',
      he: 'הרים ירוקים ונוף כפרי מסורתי בעמק מצ׳אחלה באג׳רה, גאורגיה',
    },
    whatsappPrefill: {
      en: 'Hello Minimalism Tours Georgia! I would like a custom quote for the Adjarian Highland Table (Sinor & Borano) Masterclass.',
      ka: 'გამარჯობა Minimalism Tours Georgia! მაინტერესებს მთიანი აჭარის მასტერკლასი (სინორი და ბორანო).',
      pl: 'Dzień dobry Minimalism Tours Georgia! Poproszę o wycenę warsztatów kuchni górskiej Adżarii (Sinor i Borano).',
      uk: 'Вітаю, Minimalism Tours Georgia! Цікавить майстер-клас зі страв гірської Аджарії (Сінорі та Борано).',
      he: 'שלום Minimalism Tours Georgia! אשמח להצעת מחיר לסדנת המטבח ההררי של אג׳רה (סינור ובוראנו).',
    },
  },
  {
    slug: 'svaneti-kubdari-culinary-workshop',
    category: 'culinary',
    region: 'mestia-svaneti',
    regionLabel: {
      en: 'Mestia & Svaneti',
      ka: 'მესტია და სვანეთი',
      pl: 'Mestia i Swanetia',
      uk: 'Местія та Сванетія',
      he: 'מסטיה וסוואנתי',
    },
    badgeDuration: {
      en: '~2.5–3 hours',
      ka: '~2.5–3 საათი',
      pl: '~2,5–3 godz.',
      uk: '~2,5–3 год',
      he: '~2.5–3 שעות',
    },
    badgeFormat: {
      en: '2–14 guests · Mountain hearth',
      ka: '2–14 სტუმარი · მთის კერა',
      pl: '2–14 osób · Chata w Mestii',
      uk: '2–14 гостей · Гірська садиба',
      he: '2–14 אורחים · אירוח במסטיה',
    },
    badgeSeason: {
      en: 'Summer & Winter',
      ka: 'ზაფხული და ზამთარი',
      pl: 'Lato i Zima',
      uk: 'Літо та Зима',
      he: 'קיץ וחורף',
    },
    title: {
      en: 'Svaneti Alpine Cooking: Kubdari, Chvishtari & Svanetian Salt',
      ka: 'სვანური კულინარიული მასტერკლასი: კუბდარი, ჭვიშტარი და სვანური მარილი',
      pl: 'Kuchnia alpejska Swanetii: Kubdari, Czwisztari i sól swanecka',
      uk: 'Сванська кухня в Местії: Кубдарі, Чвіштарі та сванська сіль',
      he: 'סדנת בישול בסוואנתי: קובדארי, צ׳ווישטארי ומלח סוואני',
    },
    subtitle: {
      en: 'Mestia, Upper Svaneti · Cozy post-hike or après-ski culinary evening',
      ka: 'მესტია, ზემო სვანეთი · მყუდრო საღამო ლაშქრობის ან სრიალის შემდეგ',
      pl: 'Mestia, Górna Swanetia · Przytulny wieczór po trekkingu lub nartach',
      uk: 'Местія, Верхня Сванетія · Теплий вечір після трекінгу або катання на лижах',
      he: 'מסטיה, סוואנתי העליונה · ערב חמים אחרי טרק או סקי',
    },
    summary: {
      en: 'Warm up inside a Mestia family guesthouse kitchen learning Upper Svaneti’s highland icons: hand-chopped Kubdari seasoned with aromatic Svanetian salt (Svanuri Marili), golden cheese-stuffed Chvishtari, and velvety Tashmijabi.',
      ka: 'გათბით მესტიის საოჯახო სასტუმროს სამზარეულოში და მოამზადეთ ზემო სვანეთის მთავარი კერძები: ხელით დაკეპილი კუბდარი სვანური მარილით, ყველიანი ჭვიშტარი და თბილი თაშმიჯაბი.',
      pl: 'Rozgrzej się w rodzinnej kuchni w Mestii, przygotowując górskie klasyki Górnej Swanetii: ręcznie siekane kubdari z aromatyczną solą swanecką (Svanuri Marili), złociste placuszki czwisztari z serem oraz kremowe taszmijabi.',
      uk: 'Зігрійтеся в затишній сімейній кухні в Местії, готуючи головні страви Верхньої Сванетії: кубдарі з рубленим м’ясом і сванською сіллю (Сванурі Марілі), золотистий чвіштарі з сиром та ніжний ташміджабі.',
      he: 'התחממו במטבח אירוח משפחתי במסטיה ולמדו להכין את מנות הדגל של סוואנתי העליונה: פאי קובדארי בתיבול מלח סוואני ארומטי, לביבות תירס במילוי גבינה צ׳ווישטארי ופירה תפוחי אדמה וגבינה טשמיג׳אבי.',
    },
    dishes: {
      en: [
        'Traditional Svanetian Kubdari (or Veg Mushroom/Bean Pie)',
        'Golden Cornmeal Chvishtari Stuffed with Sulguni',
        'Creamy Tashmijabi (Svan Potato & Cheese Mash)',
        'Aromatic Svanuri Marili Spice Blending',
      ],
      ka: [
        'ტრადიციული სვანური კუბდარი (ან სოკოს/ლობიოს ვეგ. ვარიანტი)',
        'სულგუნით სავსე ოქროსფერი ჭვიშტარი',
        'ცხელი სვანური თაშმიჯაბი',
        'არომატული სვანური მარილის შეზავება',
      ],
      pl: [
        'Tradycyjne swaneckie kubdari (lub wersja wege z grzybami/fasolą)',
        'Złociste kukurydziane czwisztari z serem sulguni',
        'Kremowe taszmijabi (ziemniaki z ciągnącym serem)',
        'Mieszanie aromatycznej soli swaneckiej (Svanuri Marili)',
      ],
      uk: [
        'Традиційне сванське кубдарі (або вегетаріанський пиріг із грибами/квасолею)',
        'Золотистий кукурудзяний чвіштарі з сиром сулугуні',
        'Вершковий ташміджабі (картопляне пюре з сиром)',
        'Приготування ароматної сванської солі (Сванурі Марілі)',
      ],
      he: [
        'קובדארי סוואני מסורתי (או פאי צמחוני עם פטריות/שעועית)',
        'צ׳ווישטארי תירס זהוב במילוי גבינת סולוגוני',
        'טשמיג׳אבי קרמי (פירה תפוחי אדמה עם גבינה נמסה)',
        'הכנת תערובת מלח סוואני ארומטית (סוואנורי מארילי)',
      ],
    },
    included: {
      en: [
        'Mestia host kitchen, ingredients & oven baking',
        'Vegetarian-friendly Tashmijabi, Chvishtari & veg pie swaps',
        'Great evening activity with our Mestia winter or 4x4 tours',
        'Small sample jar or recipe tips for Svanetian spice salt',
      ],
      ka: [
        'მესტიის მასპინძელი ოჯახის სამზარეულო და ყველა ინგრედიენტი',
        'ვეგეტარიანული ალტერნატივები (თაშმიჯაბი, ჭვიშტარი, სოკოს/ლობიოს კუბდარი)',
        'იდეალური საღამოს აქტივობა მესტიის ზამთრის ან 4x4 ტურებთან ერთად',
        'სვანური მარილის დამზადების რეცეპტი და რჩევები',
      ],
      pl: [
        'Rodzinna kuchnia w Mestii, wszystkie składniki i wypiek',
        'Opcje wegetariańskie (taszmijabi, czwisztari, placek z grzybami/fasolą)',
        'Idealna aktywność wieczorna po trasach 4x4 lub nartach w Mestii',
        'Receptura oraz wskazówki przygotowania soli swaneckiej',
      ],
      uk: [
        'Домашня кухня в Местії, усі інгредієнти та випікання',
        'Вегетаріанські варіанти (ташміджабі, чвіштарі, пиріг із грибами/квасолею)',
        'Чудовий вечірній формат після наших 4x4 або зимових турів у Местії',
        'Поради та рецептура приготування сванської солі',
      ],
      he: [
        'מטבח משפחתי חם במסטיה, כל המצרכים והאפייה',
        'חלופות צמחוניות מלאות (טשמיג׳אבי, צ׳ווישטארי ופאי צמחוני)',
        'פעילות ערב מושלמת לצד טיולי החורף או הסעות ה-4x4 במסטיה',
        'מתכון וטיפים להכנת מלח סוואני ארומטי',
      ],
    },
    image: '/images/mestia-svaneti.webp',
    imageAlt: {
      en: 'Upper Svaneti mountains and Mestia alpine ridge where Svaneti culinary workshops are hosted',
      ka: 'ზემო სვანეთის მთები და მესტიის ხეობა, სადაც სვანური კულინარიული მასტერკლასები ტარდება',
      pl: 'Góry Górnej Swanetii i okolice Mestii, gdzie odbywają się swaneckie warsztaty kulinarne',
      uk: 'Гори Верхньої Сванетії та хребти біля Местії, де проходять сванські кулінарні майстер-класи',
      he: 'הרי סוואנתי העליונה ורכס מסטיה שבהם מתקיימות סדנאות הבישול הסוואניות',
    },
    whatsappPrefill: {
      en: 'Hello Minimalism Tours Georgia! I would like a custom quote for the Svaneti Alpine Cooking Workshop (Kubdari & Chvishtari) in Mestia.',
      ka: 'გამარჯობა Minimalism Tours Georgia! მაინტერესებს სვანური კულინარიული მასტერკლასი მესტიაში (კუბდარი და ჭვიშტარი).',
      pl: 'Dzień dobry Minimalism Tours Georgia! Poproszę o wycenę swaneckich warsztatów kulinarnych w Mestii (Kubdari i Czwisztari).',
      uk: 'Вітаю, Minimalism Tours Georgia! Цікавить сванський кулінарний майстер-клас у Местії (Кубдарі та Чвіштарі).',
      he: 'שלום Minimalism Tours Georgia! אשמח להצעת מחיר לסדנת הבישול הסוואנית במסטיה (קובדארי וצ׳ווישטארי).',
    },
  },
];

export const MASTERCLASS_STEPS: MasterclassStep[] = [
  {
    stepNumber: '01',
    title: {
      en: 'Choose Location & Menu',
      ka: 'აირჩიეთ ადგილი და მენიუ',
      pl: 'Wybierz lokalizację i menu',
      uk: 'Оберіть локацію та меню',
      he: 'בחירת מיקום ותפריט',
    },
    detail: {
      en: 'Pick Batumi / Adjara or Mestia / Svaneti, tell us your preferred dishes, guest count, and any vegetarian, halal, or allergy needs.',
      ka: 'აირჩიეთ ბათუმი/აჭარა ან მესტია/სვანეთი, მოგვწერეთ სასურველი კერძები, სტუმრების რაოდენობა და კვებითი მოთხოვნები.',
      pl: 'Wybierz Batumi / Adżarię lub Mestię / Swanetię, podaj liczbę osób, ulubione dania oraz wymagania dietetyczne (wege, halal, alergie).',
      uk: 'Оберіть Батумі / Аджарію або Местію / Сванетію, вкажіть кількість гостей, бажані страви та дієтичні побажання.',
      he: 'בחרו בין בטומי / אג׳רה למסטיה / סוואנתי, ספרו לנו על המנות המועדפות, מספר האורחים והעדפות תזונה או אלרגיות.',
    },
  },
  {
    stepNumber: '02',
    title: {
      en: 'Receive a Custom Quote',
      ka: 'მიიღეთ ინდივიდუალური შეთავაზება',
      pl: 'Otrzymaj indywidualną wycenę',
      uk: 'Отримайте персональний розрахунок',
      he: 'קבלת הצעת מחיר מותאמת',
    },
    detail: {
      en: 'We confirm host availability, transport if needed, and send one clear direct price for your group via WhatsApp or Telegram — 0% middleman fees.',
      ka: 'ვაზუსტებთ მასპინძლისა და ტრანსპორტის დეტალებს და გიგზავნით გამჭვირვალე ფასს პირდაპირ WhatsApp-ში ან Telegram-ში — 0% საკომისიო.',
      pl: 'Potwierdzamy dostępność gospodyni oraz ewentualny transfer i wysyłamy przejrzystą wycenę dla Twojej grupy bez prowizji pośredników.',
      uk: 'Підтверджуємо доступність господарів, за потреби трансфер, і надсилаємо прозору ціну напряму в WhatsApp або Telegram — 0% комісій.',
      he: 'אנו מאשרים זמינות מארחים והסעה במידת הצורך, ושולחים הצעת מחיר ישירה וברורה לקבוצה שלכם ללא עמלות תיווך.',
    },
  },
  {
    stepNumber: '03',
    title: {
      en: 'Cook Together Hands-On',
      ka: 'მოამზადეთ კერძები საკუთარი ხელით',
      pl: 'Gotujcie wspólnie krok po kroku',
      uk: 'Готуйте разом власними руками',
      he: 'בישול מעשי משותף',
    },
    detail: {
      en: 'Knead dough, grate local Sulguni, fold Khinkali pleats, and bake in a real village oven or mountain hearth with warm English/Georgian guidance.',
      ka: 'მოზილეთ ცომი, მოახვიეთ ხინკალი, გამოაცხვეთ აჭარული ხაჭაპური ან კუბდარი ნამდვილ სოფლისა თუ მთის სამზარეულოში.',
      pl: 'Wyrabiaj ciasto, trzyj lokalny ser sulguni, zawijaj fałdki chinkali i piecz w prawdziwej wiejskiej kuchni z opieką po angielsku/gruzińsku.',
      uk: 'Замішуйте тісто, ліпіть складки хінкалі та випікайте в справжній сільській чи гірській печі з супроводом англійською/грузинською.',
      he: 'לשו בצק, קפלו כיסוני חינקאלי ואפו בתנור כפרי או באח הרים עם ליווי חם באנגלית ובגאורגית.',
    },
  },
  {
    stepNumber: '04',
    title: {
      en: 'Sit Down & Feast',
      ka: 'დააგემოვნეთ თქვენი მომზადებული სუფრა',
      pl: 'Zasiądźcie do wspólnej uczty',
      uk: 'Скуштуйте власноруч приготоване застілля',
      he: 'יושבים לסעודה משותפת',
    },
    detail: {
      en: 'Enjoy everything you cooked around a generous Georgian table with fresh salads, homemade sauces, herbal tea, and unhurried local hospitality.',
      ka: 'დააგემოვნეთ საკუთარი ხელით მომზადებული კერძები ახალ სალათებთან, საწებლებთან და სტუმართმოყვარე მასპინძლებთან ერთად.',
      pl: 'Delektuj się własnoręcznie przygotowanymi daniami przy wspólnym stole ze świeżymi sałatkami, sosami i gruzińską gościnnością.',
      uk: 'Насолоджуйтеся стравами, приготованими власноруч, за щедрим столом зі свіжими салатами, соусами та грузинською гостинністю.',
      he: 'תיהנו מכל מה שהכנתם סביב שולחן גאורגי נדיב עם סלטים טריים, רטבים ביתיים, תה צמחים ואירוח מקומי חם.',
    },
  },
];

export const MASTERCLASS_FAQS: MasterclassFaq[] = [
  {
    question: {
      en: 'What are the exact terms for the Batumi Mosaic Masterclass?',
      ka: 'რა პირობებით ტარდება ბათუმის მოზაიკის მასტერკლასი?',
      pl: 'Jakie są dokładne zasady warsztatów mozaiki w Batumi?',
      uk: 'Які точні умови майстер-класу з мозаїки в Батумі?',
      he: 'מהם התנאים המדויקים של סדנת הפסיפס בבטומי?',
    },
    answer: {
      en: 'The Batumi-themed mosaic workshop costs 60 GEL per person, runs for 2–3 hours, and requires a minimum of 4 and a maximum of 10 guests per session. All glass/ceramic tiles, base, grout, and tools are provided, no art experience is required, and every guest takes their finished mosaic artwork home.',
      ka: 'ბათუმის თემატიკის მოზაიკის მასტერკლასის ღირებულებაა 60 ლარი კაცზე, ხანგრძლივობა 2–3 საათია, ხოლო ჯგუფში დაიშვება მინიმუმ 4 და მაქსიმუმ 10 ადამიანი. ყველა მასალა შედის ფასში, გამოცდილება არ არის საჭირო და თითოეულ სტუმარს საკუთარი ნამუშევარი მიაქვს თან.',
      pl: 'Warsztaty mozaiki z motywem Batumi kosztują 60 GEL za osobę, trwają 2–3 godziny i odbywają się w grupie od minimum 4 do maksimum 10 osób. Wszystkie materiały są wliczone w cenę, nie trzeba mieć doświadczenia, a gotową pracę każdy uczestnik zabiera ze sobą.',
      uk: 'Майстер-клас із мозаїки на тему Батумі коштує 60 GEL з особи, триває 2–3 години та проводиться для групи від 4 до 10 учасників. Усі матеріали включено, досвід не потрібен, а готову авторську роботу кожен гість забирає з собою.',
      he: 'סדנת הפסיפס בנושא בטומי עולה 60 GEL למשתתף, נמשכת 2–3 שעות, ומיועדת לקבוצות של מינימום 4 ומקסימום 10 אורחים. כל החומרים כלולים, אין צורך בניסיון קודם, וכל משתתף לוקח את יצירת הפסיפס המוגמרת שלו הביתה.',
    },
  },
  {
    question: {
      en: 'How does pricing work for Georgian cooking masterclasses?',
      ka: 'როგორ ითვლება კულინარიული მასტერკლასების ფასი?',
      pl: 'Jak ustalana jest cena warsztatów kulinarnych?',
      uk: 'Як формується вартість кулінарних майстер-класів?',
      he: 'איך נקבע המחיר לסדנאות הבישול?',
    },
    answer: {
      en: 'While the Batumi Mosaic Masterclass has a fixed rate of 60 GEL per person (4–10 guests), Georgian cooking masterclasses are quoted individually based on your group size, chosen dishes, location (Batumi/Adjara or Mestia/Svaneti), and optional hotel pickup. Send an inquiry below or on WhatsApp for a direct quote with zero platform fees.',
      ka: 'ბათუმის მოზაიკის მასტერკლასს აქვს ფიქსირებული ფასი — 60 ₾ კაცზე (4–10 სტუმარი), ხოლო კულინარიული მასტერკლასების ფასი ითვლება ინდივიდუალურად ჯგუფის რაოდენობის, არჩეული კერძების, ლოკაციისა და ტრანსფერის მიხედვით.',
      pl: 'Warsztaty mozaiki mają stałą stawkę 60 GEL/os. (4–10 osób), natomiast warsztaty kulinarne wyceniamy indywidualnie w zależności od wielkości grupy, wybranych dań, lokalizacji (Batumi/Adżaria lub Mestia/Swanetia) i ewentualnego transportu.',
      uk: 'Майстер-клас із мозаїки має фіксовану ціну 60 GEL/особа (4–10 осіб), а кулінарні майстер-класи розраховуються індивідуально залежно від кількості гостей, меню, локації та трансферу.',
      he: 'לסדנת הפסיפס בבטומי יש מחיר קבוע של 60 GEL למשתתף (4–10 אורחים), ואילו סדנאות הבישול מתומחרות בהתאמה אישית לפי גודל הקבוצה, המנות, המיקום (בטומי/אג׳רה או מסטיה/סוואנתי) וצורך באיסוף.',
    },
  },
  {
    question: {
      en: 'Can vegetarian, vegan, halal, or pork-free guests join?',
      ka: 'შესაძლებელია თუ არა ვეგეტარიანული, ვეგანური ან ჰალალ მენიუ?',
      pl: 'Czy mogą uczestniczyć goście na diecie wegetariańskiej, wegańskiej lub halal?',
      uk: 'Чи підходять майстер-класи для вегетаріанців, веганів або гостей із вимогами халяль?',
      he: 'האם הסדנאות מתאימות לצמחונים, טבעונים, או שומרי כשרות / חלאל?',
    },
    answer: {
      en: 'Yes! Adjarian Khachapuri, Sinor, Borano, Mchadi, Pkhali, and Chvishtari are naturally vegetarian. For Khinkali and Kubdari, we happily prepare mushroom, potato, bean, or cheese fillings—and keep separate cooking pots and prep boards whenever requested.',
      ka: 'დიახ! აჭარული ხაჭაპური, სინორი, ბორანო, მჭადი, ფხალი და ჭვიშტარი ბუნებრივად ვეგეტარიანულია. ხინკალსა და კუბდარს ვამზადებთ სოკოს, კარტოფილის, ლობიოს ან ყველის შიგთავსით, სურვილისამებრ ცალკე ქვაბებითა და დაფებით.',
      pl: 'Tak! Chaczapuri po adżarsku, sinor, borano, mchadi, pkhali i czwisztari są naturalnie wegetariańskie. Chinkali oraz kubdari chętnie przygotowujemy z farszem grzybowym, ziemniaczanym, fasolowym lub serowym — na życzenie w osobnych naczyniach.',
      uk: 'Так! Аджарське хачапурі, сінорі, борано, мчаді, пхалі та чвіштарі природно вегетаріанські. Для хінкалі та кубдарі ми залюбки готуємо грибну, картопляну, квасолеву або сирну начинку — за запитом в окремому посуді.',
      he: 'כן! חצ׳פורי אג׳רי, סינור, בוראנו, מ׳צאדי, פחאלי וצ׳ווישטארי הם צמחוניים מטבעם. לחינקאלי ולקובדארי נוכל להכין מילויי פטריות, תפוחי אדמה, שעועית או גבינה — כולל סירי בישול וקרשי חיתוך נפרדים לפי בקשה.',
    },
  },
  {
    question: {
      en: 'Can we combine a cooking masterclass with a tour in Mtirala, Machakhela, or Svaneti?',
      ka: 'შეიძლება მასტერკლასის შეთავსება მტირალას, მაჭახელას ან სვანეთის ტურთან?',
      pl: 'Czy można połączyć warsztaty kulinarne z wycieczką do Mtirala, Machakhela lub Swanetii?',
      uk: 'Чи можна поєднати майстер-клас із туром до Мтірали, Мачахели або Сванетії?',
      he: 'אפשר לשלב את סדנת הבישול עם סיור במטירלה, מצ׳אחלה או סוואנתי?',
    },
    answer: {
      en: 'Yes—that is one of our guests’ favorite formats. In Adjara you can finish a morning hike in Mtirala National Park or Machakhela with a village Khachapuri & Sinor workshop. In Mestia, you can add an evening Kubdari & Chvishtari session after your 4x4 trip or ski day.',
      ka: 'დიახ, ეს სტუმრების ერთ-ერთი ყველაზე საყვარელი ფორმატია. აჭარაში შეგიძლიათ მტირალას ან მაჭახელას დილის ლაშქრობა სოფლის სამზარეულოს მასტერკლასით დაასრულოთ, ხოლო მესტიაში — 4x4 გასვლის ან სრიალის შემდეგ საღამოს სვანური კერძები მოამზადოთ.',
      pl: 'Tak — to jeden z ulubionych formatów naszych gości. W Adżarii poranny trekking w Mtirala lub Machakhela można zakończyć warsztatami chaczapuri i sinor na wsi, a w Mestii dodać wieczorne gotowanie kubdari po wycieczce 4x4 lub dniu na nartach.',
      uk: 'Так — це один з улюблених форматів наших гостей. В Аджарії ранковий трекінг у Мтіралі чи Мачахелі можна завершити майстер-класом із хачапурі та сінорі, а в Местії додати вечірнє приготування кубдарі після 4x4 маршруту чи катання.',
      he: 'כן — זהו אחד השילובים האהובים ביותר על האורחים שלנו. באג׳רה אפשר לסיים טיול בוקר במטירלה או מצ׳אחלה בסדנת חצ׳פורי וסינור כפרית, ובמסטיה להוסיף סדנת קובדארי בערב אחרי טיול 4x4 או יום סקי.',
    },
  },
  {
    question: {
      en: 'Are children and families welcome?',
      ka: 'შესაძლებელია ბავშვებთან და ოჯახთან ერთად მონაწილეობა?',
      pl: 'Czy warsztaty są odpowiednie dla rodzin z dziećmi?',
      uk: 'Чи можна приходити з дітьми та всією родиною?',
      he: 'האם הסדנאות מתאימות למשפחות עם ילדים?',
    },
    answer: {
      en: 'Absolutely. Shaping Khachapuri boats, pressing corn Mchadi patties, and rolling dough are huge hits with kids of all ages. Let us know children’s ages when requesting your quote so we adapt the table height and pacing.',
      ka: 'რა თქმა უნდა! ბავშვებს განსაკუთრებით მოსწონთ ცომით თამაში, ხაჭაპურის ნავის გამოძერწვა და მჭადის გამოცხობა. წინასწარ მოგვწერეთ ბავშვების ასაკი, რომ გარემო კომფორტულად მოვარგოთ.',
      pl: 'Jak najbardziej. Formowanie łódek chaczapuri i ugniatanie ciasta to świetna zabawa dla dzieci w każdym wieku. Podaj wiek dzieci w zapytaniu, a dopasujemy tempo i stanowiska pracy.',
      uk: 'Звісно! Ліплення човників хачапурі та робота з тістом дуже подобаються дітям різного віку. Вкажіть вік дітей у запиті, щоб ми підготували зручний темп і робочі місця.',
      he: 'בהחלט! עיצוב סירות חצ׳פורי ולישת בצק הם חוויה נהדרת לילדים בכל גיל. ציינו את גילי הילדים בפנייה כדי שנתאים את הקצב ופינות העבודה.',
    },
  },
  {
    question: {
      en: 'Is hotel pickup included or can we meet directly at the venue?',
      ka: 'შედის თუ არა სასტუმროდან წაყვანა თუ ადგილზე უნდა მოვიდეთ?',
      pl: 'Czy odbiór z hotelu jest wliczony, czy spotykamy się na miejscu?',
      uk: 'Чи входить трансфер із готелю, чи можна приїхати на локацію самостійно?',
      he: 'האם איסוף מהמלון כלול או שנפגשים ישירות במקום הסדנה?',
    },
    answer: {
      en: 'Both options are available. For village kitchens near Batumi (Mtirala/Machakhela foothills), we usually arrange private door-to-door pickup from your hotel or Europe Square. In Mestia town, central guesthouse kitchens are either walkable or a short 4x4 transfer away.',
      ka: 'ორივე ვარიანტი შესაძლებელია. ბათუმიდან სოფლის სამზარეულოებში შეგვიძლია კერძო ტრანსფერით წაგიყვანოთ სასტუმროდან ან ევროპის მოედნიდან. მესტიაში ლოკაცია ხშირად ფეხით სავალ მანძილზეა ან მოკლე 4x4 ტრანსფერით.',
      pl: 'Obie opcje są możliwe. Do wiejskich kuchni w okolicach Batumi zapewniamy zazwyczaj prywatny transport spod hotelu lub z Placu Europy. W Mestii miejsce warsztatów znajduje się w zasięgu spaceru lub krótkiego przejazdu.',
      uk: 'Доступні обидва варіанти. До сільських кухонь поблизу Батумі зазвичай організовуємо приватний трансфер від готелю чи Площі Європи. У Местії садиба розташована в пішій доступності або за кілька хвилин їзди.',
      he: 'שתי האפשרויות זמינות. למטבחים הכפריים ליד בטומי אנו מסדרים לרוב איסוף פרטי מהמלון או מכיכר אירופה. במסטיה המטבח נמצא במרחק הליכה ממרכז העיירה או נסיעה קצרה.',
    },
  },
  {
    question: {
      en: 'Which languages are the cooking masterclasses guided in?',
      ka: 'რა ენებზე ტარდება მასტერკლასები?',
      pl: 'W jakich językach prowadzone są warsztaty?',
      uk: 'Якими мовами проводяться майстер-класи?',
      he: 'באילו שפות מתקיימות סדנאות הבישול?',
    },
    answer: {
      en: 'Our licensed Minimalism Tours Georgia guide translates and co-hosts every workshop live in English and Georgian, ensuring clear kitchen explanations, cultural stories, and smooth communication with local village families.',
      ka: 'Minimalism Tours Georgia-ს გიდი თანამასპინძლობს და თარგმნის მასტერკლასს ინგლისურ და ქართულ ენებზე, რათა სტუმრებმა მარტივად ისწავლონ ტექნიკა და უშუალოდ ისაუბრონ ადგილობრივ ოჯახებთან.',
      pl: 'Nasz licencjonowany przewodnik Minimalism Tours Georgia prowadzi i tłumaczy warsztaty na żywo po angielsku i gruzińsku, dbając o jasne instrukcje oraz bezpośredni kontakt z lokalnymi gospodarzami.',
      uk: 'Наш ліцензований гід Minimalism Tours Georgia супроводжує та перекладає майстер-клас наживо англійською та грузинською мовами, допомагаючи спілкуватися з місцевими родинами.',
      he: 'המדריך המוסמך שלנו מ-Minimalism Tours Georgia מלווה ומתרגם כל סדנה בזמן אמת באנגלית ובגאורגית, ומחבר בין האורחים למשפחות המארחות.',
    },
  },
];
