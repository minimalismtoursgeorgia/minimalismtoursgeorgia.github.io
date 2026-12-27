import type { Lang } from '../lib/i18n';
import { SITE } from './site';

export type LocalizedString = Record<Lang, string>;
export type LocalizedStringList = Record<Lang, string[]>;

export interface MasterclassExperience {
  slug: string;
  category: 'art';
  regionLabel: LocalizedString;
  pricePerPersonGel: number;
  minGuests: number;
  maxGuests: number;
  badgeDuration: LocalizedString;
  badgeFormat: LocalizedString;
  badgeTakeHome: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  summary: LocalizedString;
  highlights: LocalizedStringList;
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

export const BATUMI_MOSAIC_MASTERCLASS: MasterclassExperience = {
  slug: 'batumi-mosaic-masterclass',
  category: 'art',
  regionLabel: {
    en: 'Batumi Only',
    ka: 'მხოლოდ ბათუმში',
    pl: 'Tylko w Batumi',
    uk: 'Лише в Батумі',
    he: 'בבטומי בלבד',
    ar: 'في باتومي فقط',
  },
  pricePerPersonGel: 80,
  minGuests: 4,
  maxGuests: 10,
  badgeDuration: {
    en: '2–3 hours',
    ka: '2–3 საათი',
    pl: '2–3 godz.',
    uk: '2–3 год',
    he: '2–3 שעות',
    ar: '2–3 ساعات',
  },
  badgeFormat: {
    en: 'Min 4 · Max 10 guests',
    ka: 'მინ. 4 · მაქს. 10 ადამიანი',
    pl: 'Min. 4 · Maks. 10 osób',
    uk: 'Мін. 4 · Макс. 10 осіб',
    he: 'מינ׳ 4 · מקס׳ 10 אורחים',
    ar: 'الحد الأدنى 4 · الحد الأقصى 10 ضيوف',
  },
  badgeTakeHome: {
    en: 'Take artwork home',
    ka: 'ნამუშევარი მიგაქვთ თან',
    pl: 'Praca na własność',
    uk: 'Виріб забираєте з собою',
    he: 'לוקחים את היצירה הביתה',
    ar: 'تأخذ عملك الفني معك',
  },
  title: {
    en: 'Batumi-Themed Mosaic Masterclass',
    ka: 'ბათუმის თემატიკის მოზაიკის მასტერკლასი',
    pl: 'Warsztaty Mozaiki z Motywem Batumi',
    uk: 'Майстер-клас із мозаїки на тематику Батумі',
    he: 'סדנת פסיפס בנושא בטומי',
    ar: 'ورشة عمل الفسيفساء المستوحاة من باتومي',
  },
  subtitle: {
    en: '80 ₾ GEL / person · Batumi only · Min 4 – Max 10 guests · 2–3 hours · You take your mosaic home',
    ka: '80 ₾ კაცზე · მხოლოდ ბათუმში · მინ. 4 – მაქს. 10 ადამიანი · 2–3 საათი · ნამუშევარი მიგაქვთ თან',
    pl: '80 ₾ GEL / os. · Tylko Batumi · Min. 4 – Maks. 10 osób · 2–3 godz. · Zabierasz mozaikę ze sobą',
    uk: '80 ₾ GEL / особа · Лише в Батумі · Мін. 4 – Макс. 10 осіб · 2–3 год · Мозаїку забираєте з собою',
    he: '80 ₾ GEL למשתתף · בבטומי בלבד · מינ׳ 4 – מקס׳ 10 אורחים · 2–3 שעות · לוקחים את היצירה הביתה',
    ar: '80 ₾ لاري للفرد · في باتومي فقط · 4–10 ضيوف · 2–3 ساعات · تأخذ لوحتك معك إلى المنزل',
  },
  summary: {
    en: 'Create your own Batumi-inspired mosaic artwork in a cozy 2–3 hour studio session right in Batumi. Learn tesserae composition, colorful glass and ceramic tile placement, and grouting—then take your finished handmade Batumi souvenir home.',
    ka: 'შექმენით ბათუმის თემატიკის საკუთარი მოზაიკის ნამუშევარი 2–3 საათიან მყუდრო მასტერკლასზე მხოლოდ ბათუმში. ისწავლეთ კომპოზიციის აწყობა, ფერადი მინისა და კერამიკის ფილების დამუშავება და წაიღეთ დასრულებული ნამუშევარი თან.',
    pl: 'Stwórz własną mozaikę inspirowaną Batumi podczas kameralnych 2–3-godzinnych warsztatów w samym Batumi. Poznasz zasady kompozycji, układania kolorowego szkła i ceramiki oraz fugowania, a gotową pracę zabierzesz ze sobą do domu.',
    uk: 'Створіть власну мозаїку в стилі Батумі під час затишного 2–3-годинного майстер-класу безпосередньо в Батумі. Ви навчитеся підбирати кольори, викладати візерунок зі скла й кераміки та забираєте готову роботу з собою.',
    he: 'צרו יצירת פסיפס ייחודית בהשראת בטומי בסדנה חמימה של 2–3 שעות בבטומי עצמה. למדו קומפוזיציה, שיבוץ אבני זכוכית וקרמיקה צבעוניות ומילוי רובה — וקחו את המזכרת בעבודת יד הביתה.',
    ar: 'اصنع لوحتك الفنية من الفسيفساء المستوحاة من مدينة باتومي خلال جلسة دافئة لمدة 2–3 ساعات داخل الاستوديو في باتومي. تعلّم فنون التكوين وتنسيق قطع الزجاج والسيراميك الملونة والحشو، ثم احتفظ بتذكاراتك اليدوية معك.',
  },
  highlights: {
    en: [
      'Batumi motifs: Black Sea waves, Batumi Lighthouse, palm silhouettes & Old Batumi patterns',
      'Colorful glass & ceramic tesserae placement with safe, beginner-friendly tools',
      'Adhesive setting, grouting & clean finishing techniques',
      'Your completed handmade Batumi mosaic artwork to take home',
    ],
    ka: [
      'ბათუმის მოტივები: შავი ზღვის ტალღები, ბათუმის შუქურა, პალმები და ძველი ბათუმის ორნამენტები',
      'ფერადი მინისა და კერამიკული ფილების (ტესერების) აწყობა და უსაფრთხო იარაღები',
      'დაწებების, ფუგირებისა და საბოლოო დამუშავების ტექნიკა',
      'დასრულებული ხელნაკეთი მოზაიკა, რომელიც სრულად მიგაქვთ თან',
    ],
    pl: [
      'Motywy Batumi: fale Morza Czarnego, latarnia morska, palmy i wzory Starego Batumi',
      'Układanie kolorowych płytek szklanych i ceramicznych bezpiecznymi narzędziami',
      'Klejenie, fugowanie i estetyczne wykończenie pracy',
      'Gotowa, własnoręczna mozaika z Batumi do zabrania do domu',
    ],
    uk: [
      'Мотиви Батумі: хвилі Чорного моря, маяк Батумі, пальми та візерунки Старого Батумі',
      'Викладання кольорового скла та кераміки безпечними інструментами',
      'Техніка наклеювання, затирки швів і фінального оформлення',
      'Готова авторська мозаїка на згадку про Батумі, яку забираєте з собою',
    ],
    he: [
      'מוטיבים של בטומי: גלי הים השחור, המגדלור של בטומי, דקלים ודפוסי בטומי העתיקה',
      'שיבוץ אבני זכוכית וקרמיקה צבעוניות בכלים בטוחים וידידותיים למתחילים',
      'טכניקות הדבקה, רובה וגימור נקי של היצירה',
      'יצירת פסיפס מוגמרת בעבודת יד — שלכם לקחת הביתה',
    ],
    ar: [
      'زخارف باتومي: أمواج البحر الأسود، منارة باتومي، أشجار النخيل ونقوش باتومي القديمة',
      'ترصيع قطع الزجاج والسيراميك الملونة بأدوات آمنة ومناسبة للمبتدئين',
      'تقنيات التثبيت واللصق والحشو والتشطيب الدقيق للوحة',
      'لوحة فسيفساء يدوية مكتملة تأخذها معك كتذكار من باتومي',
    ],
  },
  included: {
    en: [
      'All mosaic tiles, base board, adhesive, grout & safety tools',
      '2–3 hours of step-by-step artist guidance (no experience needed)',
      'Your finished Batumi-themed mosaic artwork to take home',
      'Hosted exclusively in Batumi · Min 4 – max 10 guests · Tea & water included',
    ],
    ka: [
      'ყველა მასალა: მოზაიკის ფილები, ბაზა, წებო, ფუგა და სამუშაო იარაღები',
      '2–3 საათიანი პრაქტიკული ხელმძღვანელობა (გამოცდილება არ არის საჭირო)',
      'თქვენს მიერ შექმნილი ბათუმის თემატიკის მოზაიკა მიგაქვთ თან',
      'ტარდება მხოლოდ ბათუმში · მინ. 4 – მაქს. 10 ადამიანი · ჩაი და წყალი შედის',
    ],
    pl: [
      'Wszystkie materiały: kafelki, podkład, klej, fuga i narzędzia',
      '2–3 godziny opieki instruktora krok po kroku (dla początkujących)',
      'Ukończona mozaika o tematyce Batumi do zabrania do domu',
      'Tylko w Batumi · Grupa min. 4 – maks. 10 osób · Herbata i woda w cenie',
    ],
    uk: [
      'Усі матеріали: плитка, основа, клей, затирка та інструменти',
      '2–3 години супроводу майстра крок за кроком (досвід не потрібен)',
      'Готова мозаїка на тематику Батумі, яку забираєте з собою',
      'Проводиться лише в Батумі · Від 4 до 10 осіб · Чай і вода включено',
    ],
    he: [
      'כל החומרים: אריחי פסיפס, בסיס, דבק, רובה וכלי עבודה',
      '2–3 שעות הדרכה צמודה שלב-אחר-שלב (אין צורך בניסיון קודם)',
      'יצירת הפסיפס המוגמרת בנושא בטומי נשארת אצלכם',
      'מתקיים בבטומי בלבד · מינימום 4 – מקסימום 10 אורחים · תה ומים כלולים',
    ],
    ar: [
      'جميع المواد: قطع الفسيفساء، القاعدة الخشبية، الغراء، الجص وأدوات السلامة',
      'إرشاد فني خطوة بخطوة لمدة 2–3 ساعات (لا يلزم أي خبرة مسبقة)',
      'عملك الفني المكتمل بطابع باتومي لتحتفظ به وتأخذه معك',
      'يُعقد في باتومي فقط · 4–10 ضيوف · الشاي والمياه مشمولة',
    ],
  },
  image: '/images/batumi-walk.webp',
  imageAlt: {
    en: 'Batumi Boulevard lighthouse, palm trees, and illuminated Ferris wheel inspiring the Batumi Mosaic Masterclass',
    ka: 'ბათუმის ბულვარის შუქურა, პალმები და ეშმაკის ბორბალი — ბათუმის მოზაიკის მასტერკლასის შთაგონება',
    pl: 'Latarnia morska, palmy i diabelski młyn na bulwarze w Batumi — inspiracja warsztatów mozaiki',
    uk: 'Маяк, пальми та колесо огляду на бульварі Батумі — натхнення для майстер-класу з мозаїки',
    he: 'המגדלור, עצי הדקל והגלגל הענק בטיילת בטומי — השראה לסדנת הפסיפס',
    ar: 'منارة بوليفارد باتومي وأشجار النخيل وعجلة فيريس المضيئة — مصدر إلهام ورشة الفسيفساء',
  },
  whatsappPrefill: {
    en: 'Hello Minimalism Tours Georgia! I would like to book the Batumi-Themed Mosaic Masterclass in Batumi (80 GEL/person, 4–10 guests, 2–3h).',
    ka: 'გამარჯობა Minimalism Tours Georgia! მინდა დავჯავშნო ბათუმის თემატიკის მოზაიკის მასტერკლასი ბათუმში (კაცზე 80 ₾, 4–10 ადამიანი, 2–3 საათი).',
    pl: 'Dzień dobry Minimalism Tours Georgia! Chcę zarezerwować warsztaty mozaiki w Batumi (80 GEL/os., 4–10 osób, 2–3 godz.).',
    uk: 'Вітаю, Minimalism Tours Georgia! Хочу забронювати майстер-клас із мозаїки в Батумі (80 GEL/особа, 4–10 гостей, 2–3 год).',
    he: 'שלום Minimalism Tours Georgia! אשמח להזמין את סדנת הפסיפס בנושא בטומי (80 ₾ למשתתף, 4–10 אורחים, 2–3 שעות).',
    ar: 'مرحباً Minimalism Tours Georgia! أود حجز ورشة عمل الفسيفساء في باتومي (80 لاري للفرد، 4–10 ضيوف، 2–3 ساعات).',
  },
};

export const MASTERCLASSES: MasterclassExperience[] = [BATUMI_MOSAIC_MASTERCLASS];

export const MASTERCLASS_STEPS: MasterclassStep[] = [
  {
    stepNumber: '01',
    title: {
      en: 'Choose Date & Group Size',
      ka: 'აირჩიეთ თარიღი და ჯგუფის ზომა',
      pl: 'Wybierz termin i liczbę osób',
      uk: 'Оберіть дату та кількість гостей',
      he: 'בחירת תאריך ומספר משתתפים',
      ar: 'اختر التاريخ وعدد الضيوف',
    },
    detail: {
      en: 'Select 4 to 10 guests (80 ₾ GEL per person) and send your preferred day and time in Batumi directly via WhatsApp, Telegram, or our quick booking form.',
      ka: 'აირჩიეთ 4-დან 10 ადამიანამდე (კაცზე 80 ₾) და მოგვწერეთ სასურველი დღე და დრო ბათუმში WhatsApp-ით, Telegram-ით ან ფორმით.',
      pl: 'Wybierz od 4 do 10 uczestników (80 ₾ GEL za osobę) i wyślij preferowany termin w Batumi przez WhatsApp, Telegram lub formularz.',
      uk: 'Оберіть від 4 до 10 гостей (80 ₾ GEL з особи) і надішліть зручний день та час у Батумі через WhatsApp, Telegram або форму.',
      he: 'בחרו בין 4 ל-10 משתתפים (80 ₾ למשתתף) ושלחו את המועד המועדף עליכם בבטומי ב-WhatsApp, ב-Telegram או דרך הטופס.',
      ar: 'حدد من 4 إلى 10 ضيوف (80 لاري للفرد) وأرسل اليوم والوقت المفضلين لك في باتومي مباشرة عبر واتساب أو تيليغرام أو نموذج الحجز السريع.',
    },
  },
  {
    stepNumber: '02',
    title: {
      en: 'Meet in Batumi & Pick Your Motif',
      ka: 'შეხვედრა ბათუმში და ესკიზის შერჩევა',
      pl: 'Spotkanie w Batumi i wybór motywu',
      uk: 'Зустріч у Батумі та вибір мотиву',
      he: 'מפגש בבטומי ובחירת דוגמה',
      ar: 'الالتقاء في باتومي واختيار التصميم',
    },
    detail: {
      en: 'Arrive at the Batumi studio where all colorful glass, ceramic tesserae, and templates are ready—pick Black Sea waves, the Batumi Lighthouse, palms, or your own motif.',
      ka: 'გვესტუმრეთ ბათუმის სტუდიაში, სადაც ფერადი მინისა და კერამიკის მასალა გელოდებათ — აირჩიეთ ზღვის ტალღები, ბათუმის შუქურა, პალმები ან საკუთარი დიზაინი.',
      pl: 'Przyjdź do pracowni w Batumi, gdzie czekają kolorowe szkiełka, ceramika i szablony — wybierz fale Morza Czarnego, latarnię morską, palmy lub własny wzór.',
      uk: 'Завітайте до студії в Батумі, де вже підготовлено скло, кераміку та шаблони — оберіть хвилі Чорного моря, маяк Батумі, пальми або власний візерунок.',
      he: 'הגיעו לסטודיו בבטומי שבו ממתינים לכם אבני זכוכית, קרמיקה ושבלונות — בחרו בגלי הים השחור, המגדלור של בטומי, דקלים או עיצוב אישי.',
      ar: 'احضر إلى الاستوديو في باتومي حيث تتوفر كافة قطع الزجاج الملون والسيراميك والقوالب — اختر أمواج البحر الأسود أو منارة باتومي أو النخيل أو تصميماً خاصاً بك.',
    },
  },
  {
    stepNumber: '03',
    title: {
      en: 'Create Your Mosaic Hands-On',
      ka: 'მოზაიკის აწყობა 2–3 საათში',
      pl: 'Tworzenie mozaiki (2–3 godziny)',
      uk: 'Створення мозаїки за 2–3 години',
      he: 'יצירת הפסיפס שלב אחר שלב',
      ar: 'اصنع لوحة الفسيفساء بنفسك',
    },
    detail: {
      en: 'Spend 2–3 unhurried hours placing tesserae, shaping accents with safe tools, gluing, and grouting with friendly step-by-step artist guidance.',
      ka: '2–3 მშვიდი საათის განმავლობაში ოსტატის დახმარებით დაალაგებთ ფილებს, დაამუშავებთ დეტალებს და დააფუგავთ ნამუშევარს.',
      pl: 'Spędź 2–3 spokojne godziny na układaniu mozaiki, docinaniu detali bezpiecznymi narzędziami, klejeniu i fugowaniu pod okiem instruktora.',
      uk: 'Проведіть 2–3 затишні години, викладаючи візерунок, припасовуючи деталі, наклеюючи та затираючи шви під супроводом майстра.',
      he: 'בלו 2–3 שעות רגועות בשיבוץ האבנים, עיצוב פרטים בכלים בטוחים, הדבקה ומילוי רובה בליווי צמוד של מדריכת הסטודיו.',
      ar: 'اقضِ 2–3 ساعات مريحة في ترتيب قطع الفسيفساء وتشكيل التفاصيل بأدوات آمنة ثم اللصق والحشو بإشراف فنان مختص خطوة بخطوة.',
    },
  },
  {
    stepNumber: '04',
    title: {
      en: 'Take Your Finished Artwork Home',
      ka: 'წაიღეთ დასრულებული ნამუშევარი თან',
      pl: 'Zabierz gotową mozaikę do domu',
      uk: 'Заберіть готову роботу з собою',
      he: 'קחו את היצירה המוגמרת הביתה',
      ar: 'اصطحب عملك الفني المكتمل معك',
    },
    detail: {
      en: 'Polish your completed Batumi mosaic and pack it safely to take straight back to your hotel and home in your luggage.',
      ka: 'გააპრიალეთ დასრულებული ბათუმური მოზაიკა და წაიღეთ თან საჩუქრად ან მოგზაურობის საუკეთესო სამახსოვრო სუვენირად.',
      pl: 'Oczyść gotową mozaikę i zapakuj ją bezpiecznie, aby zabrać ją ze sobą do hotelu oraz w bagażu do domu.',
      uk: 'Відполіруйте готову батумську мозаїку та надійно запакуйте її, щоб забрати з собою до готелю і додому в багажі.',
      he: 'נגבו והבריקו את יצירת הפסיפס המוגמרת וקחו אותה ארוזה בצורה בטוחה ישירות למלון ובחזרה הביתה.',
      ar: 'قم بتلميع لوحتك الفسيفسائية المكتملة وتغليفها بأمان لأخذها معك إلى الفندق وفي حقيبتك عند العودة.',
    },
  },
];

export const MASTERCLASS_FAQS: MasterclassFaq[] = [
  {
    question: {
      en: 'What are the exact price, duration, location, and group size?',
      ka: 'რა არის ზუსტი ფასი, ხანგრძლივობა, ადგილი და ჯგუფის რაოდენობა?',
      pl: 'Jaka jest dokładna cena, czas trwania, lokalizacja i wielkość grupy?',
      uk: 'Яка точна ціна, тривалість, локація та розмір групи?',
      he: 'מהם המחיר המדויק, משך הסדנה, המיקום וגודל הקבוצה?',
      ar: 'ما هو السعر الدقيق والمدة والموقع وحجم المجموعة؟',
    },
    answer: {
      en: 'The Batumi-Themed Mosaic Masterclass takes place exclusively in Batumi, costs 80 GEL per person, lasts 2–3 hours, and runs for groups of minimum 4 and maximum 10 guests. All tools and materials are included.',
      ka: 'ბათუმის თემატიკის მოზაიკის მასტერკლასი ტარდება მხოლოდ ბათუმში, ღირს 80 ლარი კაცზე, გრძელდება 2–3 საათი და გათვლილია მინიმუმ 4 და მაქსიმუმ 10 ადამიანზე. ყველა მასალა შედის ფასში.',
      pl: 'Warsztaty mozaiki z motywem Batumi odbywają się wyłącznie w Batumi, kosztują 80 GEL za osobę, trwają 2–3 godziny i są przeznaczone dla grup od minimum 4 do maksimum 10 osób. Wszystkie materiały są wliczone.',
      uk: 'Майстер-клас із мозаїки на тему Батумі проходить лише в Батумі, коштує 80 GEL з особи, триває 2–3 години й проводиться для груп від 4 до 10 гостей. Усі матеріали включено у вартість.',
      he: 'סדנת הפסיפס בנושא בטומי מתקיימת בבטומי בלבד, עולה 80 GEL למשתתף, נמשכת 2–3 שעות ומיועדת לקבוצות של מינימום 4 ומקסימום 10 אורחים. כל החומרים והכלים כלולים.',
      ar: 'تُقام ورشة الفسيفساء في باتومي فقط، وتبلغ تكلفتها 80 لاري للفرد، ومدتها 2–3 ساعات، ومخصصة لمجموعات تتراوح بين 4 كحد أدنى و10 ضيوف كحد أقصى، شاملة جميع المواد والأدوات.',
    },
  },
  {
    question: {
      en: 'Do guests take their finished mosaic artwork home?',
      ka: 'ნამუშევარი მიაქვთ თუ არა სტუმრებს თან?',
      pl: 'Czy uczestnicy zabierają wykonaną mozaikę do domu?',
      uk: 'Чи забирають гості готову мозаїку з собою?',
      he: 'האם המשתתפים לוקחים את יצירת הפסיפס הביתה?',
      ar: 'هل يأخذ المشاركون لوحاتهم الفسيفسائية المكتملة معهم؟',
    },
    answer: {
      en: 'Yes! Every participant takes their own finished Batumi mosaic artwork home right at the end of the 2–3 hour session, securely wrapped for carrying or packing in a suitcase.',
      ka: 'დიახ! მასტერკლასის დასრულებისთანავე თითოეულ სტუმარს საკუთარი ხელით შექმნილი ბათუმის მოზაიკა მიაქვს თან, მოხერხებულად შეფუთული ტრანსპორტირებისთვის.',
      pl: 'Tak! Każdy uczestnik zabiera swoją ukończoną mozaikę od razu po zakończeniu 2–3-godzinnych warsztatów, bezpiecznie zapakowaną do walizki lub bagażu podręcznego.',
      uk: 'Так! Одразу після завершення 2–3-годинного заняття кожен учасник забирає свою готову мозаїку з собою у зручному пакуванні для валізи.',
      he: 'כן! כל משתתף לוקח את יצירת הפסיפס המוגמרת שלו הביתה מיד בסיום הסדנה, ארוזה בצורה נוחה ובטוחה לנסיעה.',
      ar: 'نعم! يأخذ كل مشارك لوحته الفسيفسائية المكتملة معه فور انتهاء الجلسة (2–3 ساعات)، مغلفة بأمان لسهولة حملها أو وضعها في الحقيبة.',
    },
  },
  {
    question: {
      en: 'Do we need prior art or mosaic experience? Can children join?',
      ka: 'საჭიროა თუ არა გამოცდილება? შეუძლიათ ბავშვებს მონაწილეობა?',
      pl: 'Czy potrzebne jest doświadczenie plastyczne? Czy mogą przyjść dzieci?',
      uk: 'Чи потрібен попередній досвід? Чи можуть брати участь діти?',
      he: 'האם צריך ניסיון קודם באמנות? האם ילדים יכולים להשתתף?',
      ar: 'هل نحتاج إلى خبرة فنية مسبقة؟ وهل يمكن للأطفال المشاركة؟',
    },
    answer: {
      en: 'No experience is needed at all. Our instructor guides every step from sketch selection to grouting. Families and accompanied children enjoy the workshop—just let us know your group ages when booking.',
      ka: 'არანაირი გამოცდილება არ არის საჭირო — ინსტრუქტორი ნაბიჯ-ნაბიჯ გასწავლით ყველა ეტაპს. ოჯახები და ბავშვები (უფროსების თანხლებით) სიამოვნებით მონაწილეობენ.',
      pl: 'Nie trzeba żadnego doświadczenia — instruktor pomaga na każdym etapie, od wyboru wzoru po fugowanie. Rodziny z dziećmi (pod opieką dorosłych) są mile widziane.',
      uk: 'Жодного досвіду не потрібно — майстер супроводжує на кожному кроці від ескізу до фінішу. Родини з дітьми (у супроводі дорослих) також із радістю долучаються.',
      he: 'אין צורך בניסיון קודם כלל — המדריכה מלווה אתכם צעד-אחר-צעד מבחירת הדוגמה ועד הגימור. משפחות וילדים בליווי מבוגר מוזמנים בשמחה.',
      ar: 'لا يلزم أي خبرة مسبقة على الإطلاق، حيث يرافقك المدرب خطوة بخطوة من اختيار التصميم حتى التشطيب. العائلات والأطفال برفقة البالغين مرحب بهم دائماً.',
    },
  },
  {
    question: {
      en: 'What if we have fewer than 4 or more than 10 guests?',
      ka: 'რა ხდება, თუ 4-ზე ნაკლები ან 10-ზე მეტი ადამიანი ვართ?',
      pl: 'Co jeśli jest nas mniej niż 4 lub więcej niż 10 osób?',
      uk: 'Що робити, якщо нас менше 4 або більше 10 осіб?',
      he: 'מה עושים אם אנחנו פחות מ-4 או יותר מ-10 משתתפים?',
      ar: 'ماذا لو كان عددنا أقل من 4 أو أكثر من 10 ضيوف؟',
    },
    answer: {
      en: 'Each session requires a minimum of 4 guests and caps at 10 guests so everyone gets hands-on attention and space. Smaller pairs can ask about joining another group or booking the 4-guest minimum, and larger groups of 11+ can split into two back-to-back sessions.',
      ka: 'თითოეულ სესიაზე მინიმალური რაოდენობაა 4 და მაქსიმალური — 10 ადამიანი, რათა ყველას კომფორტული სამუშაო სივრცე ჰქონდეს. 1–3 სტუმარს შეუძლია შეუერთდეს არსებულ ჯგუფს ან დაჯავშნოს 4-კაციანი მინიმუმით, ხოლო 11+ სტუმარს ვყოფთ ორ თანმიმდევრულ სესიად.',
      pl: 'Jedna sesja wymaga minimum 4 osób i mieści maksymalnie 10 osób, aby zapewnić komfort pracy. Mniejsze grupy mogą zapytać o dołączenie do innej grupy lub opłatę za minimum 4 osoby, a grupy 11+ dzielimy na dwie tury.',
      uk: 'Кожна сесія розрахована мінімум на 4 і максимум на 10 учасників для комфортної роботи з майстром. Менші компанії можуть запитати про підключення до групи чи бронювання за мінімумом 4 осіб, а групи 11+ ділимо на дві сесії.',
      he: 'כל סדנה מיועדת למינימום 4 ומקסימום 10 משתתפים כדי שכל אורח יקבל יחס אישי ומקום נוח. זוגות או שלישיות יכולים לשאול על הצטרפות לקבוצה או תשלום מינימום של 4 מקומות, וקבוצות של 11+ ניתן לפצל לשני סבבים.',
      ar: 'تتطلب كل جلسة 4 ضيوف كحد أدنى وبحد أقصى 10 ضيوف لضمان جودة الإشراف والمساحة. يمكن للأزواج أو المجموعات الأصغر طلب الانضمام إلى مجموعة قائمة أو حجز الحد الأدنى (4 مقاعد)، بينما يمكن تقسيم المجموعات الكبيرة (+11) إلى جلستين متتاليتين.',
    },
  },
  {
    question: {
      en: 'Where in Batumi does the masterclass take place and in what languages?',
      ka: 'ბათუმის რა ნაწილში ტარდება და რა ენებზე მიმდინარეობს მასტერკლასი?',
      pl: 'Gdzie dokładnie w Batumi odbywają się warsztaty i w jakich językach?',
      uk: 'Де саме в Батумі проходить майстер-клас і якими мовами?',
      he: 'היכן בבטומי מתקיימת הסדנה ובאילו שפות?',
      ar: 'أين تُعقد ورشة العمل في باتومي وبأي لغات؟',
    },
    answer: {
      en: 'The workshop takes place exclusively in Batumi. You can meet us at any of our 4 official Batumi pickup points (Europe Square, Argo Cable Car, Batumi Central Park, or Euphoria Hotel Batumi) or head straight to the studio—exact Google Maps pin and directions are sent upon confirmation. Sessions are guided in English and Georgian.',
      ka: 'მასტერკლასი ტარდება მხოლოდ ბათუმში. შეგიძლიათ შეგვხვდეთ ბათუმის 4 ოფიციალურ წერტილში (ევროპის მოედანი, საბაგირო „არგო“, ბათუმის ცენტრალური პარკი ან სასტუმრო Euphoria) ან პირდაპირ სტუდიაში — ზუსტ ლოკაციას (Google Maps) გიგზავნით დადასტურებისთანავე. ტარდება ქართულ და ინგლისურ ენებზე.',
      pl: 'Warsztaty odbywają się wyłącznie w Batumi. Możesz spotkać się z nami w jednym z 4 oficjalnych punktów zbiórki (Plac Europy, Kolejka linowa Argo, Park Centralny Batumi lub Hotel Euphoria Batumi) albo przyjść bezpośrednio do pracowni — dokładną pinezkę Google Maps wysyłamy po potwierdzeniu. Prowadzenie po angielsku i gruzińsku.',
      uk: 'Майстер-клас проходить виключно в Батумі. Ви можете зустрітися з нами на будь-якій із 4 офіційних точок збору (Площа Європи, Канатна дорога Арго, Центральний парк Батумі або готель Euphoria Batumi) чи прийти напряму до студії — точну мітку Google Maps надсилаємо після підтвердження. Проводиться англійською та грузинською мовами.',
      he: 'הסדנה מתקיימת בבטומי בלבד. ניתן לפגוש אותנו בכל אחת מ-4 נקודות האיסוף הרשמיות בבטומי (כיכר אירופה, רכבל ארגו, הפארק המרכזי של בטומי או מלון Euphoria Batumi) או להגיע ישירות לסטודיו — המיקום המדויק נשלח עם האישור. ההדרכה באנגלית ובגאורגית.',
      ar: 'تُقام الورشة في باتومي حصرياً. يمكنك الالتقاء بنا في أي من نقاط التجمع الأربع الرسمية في باتومي (ساحة أوروبا، تلفريك أرغو، حديقة باتومي المركزية، أو فندق يوفوريا باتومي) أو التوجه مباشرة إلى الاستوديو — نرسل لك موقع خرائط جوجل الدقيق عند التأكيد. تُقدم الورشة باللغتين الإنجليزية والجورجية.',
    },
  },
];
