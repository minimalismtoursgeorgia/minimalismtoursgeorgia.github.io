import { SITE } from './site';
import type { Lang } from '../lib/i18n';

export type LocalizedString = Record<Lang, string>;
export type LocalizedStringList = Record<Lang, string[]>;

export interface TransferRoute {
  slug: string;
  priceGel: number;
  maxPassengers: number;
  tripType: 'round-trip';
  routeTitle: LocalizedString;
  fromLabel: LocalizedString;
  toLabel: LocalizedString;
  vehicleLabel: LocalizedString;
  tripTypeLabel: LocalizedString;
  summary: LocalizedString;
  highlights: LocalizedStringList;
  whatsappLabel: LocalizedString;
}

export interface TransferFaq {
  question: LocalizedString;
  answer: LocalizedString;
}

export interface HorseRidingService {
  slug: string;
  pricePerHorseGel: number;
  maxHorses: number;
  title: LocalizedString;
  badgePrice: LocalizedString;
  badgeMax: LocalizedString;
  badgeGuide: LocalizedString;
  routeAreas: LocalizedString;
  unitLabel: LocalizedString;
  serviceLabel: LocalizedString;
  summary: LocalizedString;
  highlights: LocalizedStringList;
  whatsappPrefix: LocalizedString;
}

export interface DigitalGuidebook {
  slug: string;
  priceGel: number;
  checkoutUrl: string;
  coverImage: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  badgeFormat: LocalizedString;
  badgeDelivery: LocalizedString;
  badgeOffline: LocalizedString;
  unitLabel: LocalizedString;
  serviceLabel: LocalizedString;
  summary: LocalizedString;
  chapters: LocalizedStringList;
  whatsappMessage: LocalizedString;
}

/**
 * Fixed per-vehicle 4x4 Svaneti transfer tariffs from Mestia (up to 5 passengers,
 * round-trip with driver waiting included).
 */
export const SVANETI_TRANSFERS: TransferRoute[] = [
  {
    slug: 'mestia-koruldi',
    priceGel: 150,
    maxPassengers: 5,
    tripType: 'round-trip',
    routeTitle: {
      en: 'Mestia → Koruldi Lakes',
      ka: 'მესტია → ქორულდის ტბები',
      pl: 'Mestia → Jeziora Koruldi',
      uk: 'Местія → Озера Корулді',
      he: 'ממסטיה לאגמי קורולדי',
      ar: 'ميستيا ← بحيرات كورولدي',
    },
    fromLabel: {
      en: 'Mestia',
      ka: 'მესტია',
      pl: 'Mestia',
      uk: 'Местія',
      he: 'מסטיה',
      ar: 'ميستيا',
    },
    toLabel: {
      en: 'Koruldi Lakes (2,740 m)',
      ka: 'ქორულდის ტბები (2 740 მ)',
      pl: 'Jeziora Koruldi (2 740 m)',
      uk: 'Озера Корулді (2 740 м)',
      he: 'אגמי קורולדי (2,740 מ׳)',
      ar: 'بحيرات كورولدي (2,740 م)',
    },
    vehicleLabel: {
      en: '4x4 SUV / Mitsubishi Delica (max 5 guests)',
      ka: '4x4 ჯიპი / Mitsubishi Delica (მაქს. 5 მგზავრი)',
      pl: 'Auto 4x4 / Mitsubishi Delica (maks. 5 os.)',
      uk: 'Позашляховик 4x4 / Mitsubishi Delica (до 5 осіб)',
      he: 'רכב 4x4 / מיצובישי דליקה (עד 5 נוסעים)',
      ar: 'سيارة دفع رباعي 4x4 / ميتسوبيشي ديليكا (حتى 5 ركاب)',
    },
    tripTypeLabel: {
      en: 'Round-trip + driver waiting',
      ka: 'ორივე გზა + მძღოლის დალოდება',
      pl: 'W obie strony + postój kierowcy',
      uk: 'В обидві сторони + очікування водія',
      he: 'הלוך ושוב + המתנת נהג',
      ar: 'ذهاب وعودة + انتظار السائق',
    },
    summary: {
      en: 'Steep alpine 4x4 climb above Mestia to the panoramic Koruldi Cross viewpoint and mountain lakes facing Mount Ushba.',
      ka: 'მაღალმთიანი 4x4 ასვლა მესტიიდან ქორულდის ჯვრის გადასახედთან და ტბებთან — უშბისა და მყინვარების პანორამული ხედებით.',
      pl: 'Stroma górska droga 4x4 z Mestii na punkt widokowy przy Krzyżu i wysokogórskie jeziora Koruldi z panoramą na Uszbę.',
      uk: 'Крутий високогірний підйом 4x4 з Местії до оглядового хреста та озер Корулді з панорамою на Ушбу.',
      he: 'עלייה תלולה ברכב 4x4 ממסטיה אל תצפית הצלב ואגמי קורולדי מול פסגות אושבה והקווקז.',
      ar: 'صعود جبلي حاد بسيارة دفع رباعي 4x4 من ميستيا إلى نقطة صليب كورولدي البانورامية والبحيرات الجبلية أمام قمة أوشبا.',
    },
    highlights: {
      en: [
        'Skips the steep +1,300 m uphill walk from Mestia town',
        'Round-trip pickup from your guesthouse and flexible photo/walk waiting time',
        'High-clearance 4x4 traction required for rough stony switchbacks',
      ],
      ka: [
        'ზოგავს მესტიიდან +1 300 მ-მდე ციცაბო ფეხით ასვლას',
        'სასტუმროდან წაყვანა, ადგილზე დალოდება და მესტიაში დაბრუნება',
        'სპეციალიზებული 4x4 გამავლობა ქვიანი სერპანტინებისთვის',
      ],
      pl: [
        'Oszczędza strome podejście ponad +1 300 m bezpośrednio z centrum Mestii',
        'Odbiór spod pensjonatu, czas na spacer i zdjęcia nad jeziorami oraz powrót',
        'Napęd 4x4 przystosowany do kamienistych górskich serpentyn',
      ],
      uk: [
        'Економить крутий піший підйом +1 300 м із центра Местії',
        'Трансфер від готелю, час на прогулянку біля озер та повернення в Местію',
        'Надійний позашляховик 4x4 для складного кам’янистого серпантину',
      ],
      he: [
        'חוסך עלייה רגלית תלולה של כ-1,300 מ׳ מתוך העיירה מסטיה',
        'איסוף מבית ההארחה, המתנה לצילומים ולהליכה קלה באגמים וחזרה למסטיה',
        'רכב 4x4 גבוה המותאם לדרכי העפר והסרפנטינות ההרריות',
      ],
      ar: [
        'يوفر عليك مشقة صعود +1,300 متر سيراً على الأقدام من بلدة ميستيا',
        'توصيل ذهاباً وإياباً من مكان إقامتك مع وقت انتظار مرن للتصوير والمشي',
        'دفع رباعي مرتفع مناسب للطرق الصخرية والمنعطفات الجبلية الوعرة',
      ],
    },
    whatsappLabel: {
      en: 'Mestia - Koruldi Lakes 4x4 transfer (150 GEL, max 5 pax, round-trip)',
      ka: 'მესტია - ქორულდის ტბები 4x4 ტრანსფერი (150 ლარი, მაქს. 5 მგზავრი, ორივე გზა)',
      pl: 'Transfer 4x4 Mestia - Jeziora Koruldi (150 GEL, maks. 5 os., w obie strony)',
      uk: 'Трансфер 4x4 Местія - Озера Корулді (150 GEL, до 5 осіб, в обидві сторони)',
      he: 'הסעת 4x4 ממסטיה לאגמי קורולדי (150 לארי, עד 5 נוסעים, הלוך ושוב)',
      ar: 'نقل 4x4 من ميستيا إلى بحيرات كورولدي (150 لاري، حتى 5 ركاب، ذهاب وعودة)',
    },
  },
  {
    slug: 'mestia-chalaadi',
    priceGel: 320,
    maxPassengers: 5,
    tripType: 'round-trip',
    routeTitle: {
      en: 'Mestia → Chalaadi Glacier',
      ka: 'მესტია → ჭალაადის მყინვარი',
      pl: 'Mestia → Lodowiec Chalaadi',
      uk: 'Местія → Льодовик Чалааді',
      he: 'ממסטיה לקרחון צ׳לאדי',
      ar: 'ميستيا ← نهر تشالادي الجليدي',
    },
    fromLabel: {
      en: 'Mestia',
      ka: 'მესტია',
      pl: 'Mestia',
      uk: 'Местія',
      he: 'מסטיה',
      ar: 'ميستيا',
    },
    toLabel: {
      en: 'Chalaadi Glacier Trailhead',
      ka: 'ჭალაადის მყინვარის ბილიკის საწყისი',
      pl: 'Początek szlaku na Lodowiec Chalaadi',
      uk: 'Початок стежки на льодовик Чалааді',
      he: 'תחילת המסלול לקרחון צ׳לאדי',
      ar: 'نقطة بداية مسار نهر تشالادي الجليدي',
    },
    vehicleLabel: {
      en: '4x4 SUV / Mitsubishi Delica (max 5 guests)',
      ka: '4x4 ჯიპი / Mitsubishi Delica (მაქს. 5 მგზავრი)',
      pl: 'Auto 4x4 / Mitsubishi Delica (maks. 5 os.)',
      uk: 'Позашляховик 4x4 / Mitsubishi Delica (до 5 осіб)',
      he: 'רכב 4x4 / מיצובישי דליקה (עד 5 נוסעים)',
      ar: 'سيارة دفع رباعي 4x4 / ميتسوبيشي ديليكا (حتى 5 ركاب)',
    },
    tripTypeLabel: {
      en: 'Round-trip + driver waiting',
      ka: 'ორივე გზა + მძღოლის დალოდება',
      pl: 'W obie strony + postój kierowcy',
      uk: 'В обидві сторони + очікування водія',
      he: 'הלוך ושוב + המתנת נהג',
      ar: 'ذهاب وعودة + انتظار السائق',
    },
    summary: {
      en: 'Private 4x4 valley transfer along the Mestiachala River to the suspension bridge trailhead for the hike to Chalaadi Glacier tongue.',
      ka: 'კერძო 4x4 ტრანსფერი მესტიაჭალის ხეობაში დაკიდულ ხიდამდე, საიდანაც ჭალაადის მყინვარის ენისკენ საფეხმავლო ბილიკი იწყება.',
      pl: 'Prywatny transfer 4x4 doliną rzeki Mestiachala pod most wiszący — punkt startowy krótkiego trekkingu pod jęzor lodowca Chalaadi.',
      uk: 'Приватний трансфер 4x4 долиною річки Местіачала до підвісного мосту — старту пішої стежки до язика льодовика Чалааді.',
      he: 'הסעת 4x4 פרטית לאורך עמק נהר מסטיאצ׳לה עד הגשר התלוי, נקודת היציאה למסלול הרגלי אל קרחון צ׳לאדי.',
      ar: 'نقل خاص بسيارة 4x4 عبر وادي نهر ميستياتشالا وصولاً إلى الجسر المعلق، نقطة انطلاق مسار المشي نحو لسان نهر تشالادي الجليدي.',
    },
    highlights: {
      en: [
        'Drop-off right at the suspension bridge trailhead past Mestia airport & river valley',
        'Driver waits comfortably at the bridge while your group hikes to the glacier and back',
        'Fixed 320 GEL price covers the entire 4x4 vehicle up to 5 passengers',
      ],
      ka: [
        'მიყვანა უშუალოდ მესტიაჭალის დაკიდული ხიდის საწყის წერტილამდე',
        'მძღოლი გელოდებათ ხიდთან, სანამ ჯგუფი მყინვარზე ავა და დაბრუნდება',
        '320 ₾ ფიქსირებული ტარიფი მთელ მანქანაზე (მაქსიმუმ 5 მგზავრი)',
      ],
      pl: [
        'Dojazd pod sam most wiszący nad rzeką — bez długiego marszu doliną',
        'Kierowca czeka przy wejściu na szlak na czas Waszego wyjścia pod lodowiec',
        'Stała cena 320 GEL za cały samochód 4x4 (do 5 pasażerów)',
      ],
      uk: [
        'Підвіз прямо до підвісного мосту через річку без довгої ходьби по дорозі',
        'Водій чекає біля старту маршруту, поки ви гуляєте до льодовика й назад',
        'Фіксована ціна 320 GEL за весь автомобіль (до 5 пасажирів)',
      ],
      he: [
        'הורדה ישירה בגשר התלוי ובתחילת השביל החוסכת הליכה ארוכה לאורך העמק',
        'הנהג ממתין בתחילת השביל בזמן ההליכה לקרחון ובחזרה',
        'מחיר קבוע של 320 GEL לכל הרכב (עד 5 נוסעים)',
      ],
      ar: [
        'توصيل مباشر إلى نقطة الجسر المعلق متجاوزاً المسير الطويل بمحاذاة الوادي',
        'انتظار السائق عند بداية المسار طوال فترة جولتك نحو النهر الجليدي والعودة',
        'السعر الثابت 320 لاري يغطي السيارة بالكامل حتى 5 ركاب',
      ],
    },
    whatsappLabel: {
      en: 'Mestia - Chalaadi Glacier 4x4 transfer (320 GEL, max 5 pax, round-trip)',
      ka: 'მესტია - ჭალაადის მყინვარი 4x4 ტრანსფერი (320 ლარი, მაქს. 5 მგზავრი, ორივე გზა)',
      pl: 'Transfer 4x4 Mestia - Lodowiec Chalaadi (320 GEL, maks. 5 os., w obie strony)',
      uk: 'Трансфер 4x4 Местія - Льодовик Чалааді (320 GEL, до 5 осіб, в обидві сторони)',
      he: 'הסעת 4x4 ממסטיה לקרחון צ׳לאדי (320 לארי, עד 5 נוסעים, הלוך ושוב)',
      ar: 'نقل 4x4 من ميستيا إلى نهر تشالادي الجليدي (320 لاري، حتى 5 ركاب، ذهاب وعودة)',
    },
  },
  {
    slug: 'mestia-ushguli',
    priceGel: 350,
    maxPassengers: 5,
    tripType: 'round-trip',
    routeTitle: {
      en: 'Mestia → Ushguli (UNESCO)',
      ka: 'მესტია → უშგული (UNESCO)',
      pl: 'Mestia → Uszguli (UNESCO)',
      uk: 'Местія → Ушгулі (UNESCO)',
      he: 'ממסטיה לאושגולי (UNESCO)',
      ar: 'ميستيا ← أوشغولي (اليونسكو)',
    },
    fromLabel: {
      en: 'Mestia',
      ka: 'მესტია',
      pl: 'Mestia',
      uk: 'Местія',
      he: 'מסטיה',
      ar: 'ميستيا',
    },
    toLabel: {
      en: 'Ushguli Highland Village (2,100 m)',
      ka: 'უშგული — იუნესკოს მაღალმთიანი თემი (2 100 მ)',
      pl: 'Uszguli — wioska UNESCO (2 100 m)',
      uk: 'Ушгулі — високогірне село UNESCO (2 100 м)',
      he: 'אושגולי — כפר אונסק״ו (2,100 מ׳)',
      ar: 'قرية أوشغولي الجبلية — اليونسكو (2,100 م)',
    },
    vehicleLabel: {
      en: '4x4 SUV / Mitsubishi Delica (max 5 guests)',
      ka: '4x4 ჯიპი / Mitsubishi Delica (მაქს. 5 მგზავრი)',
      pl: 'Auto 4x4 / Mitsubishi Delica (maks. 5 os.)',
      uk: 'Позашляховик 4x4 / Mitsubishi Delica (до 5 осіб)',
      he: 'רכב 4x4 / מיצובישי דליקה (עד 5 נוסעים)',
      ar: 'سيارة دفع رباعي 4x4 / ميتسوبيشي ديليكا (حتى 5 ركاب)',
    },
    tripTypeLabel: {
      en: 'Round-trip + driver waiting',
      ka: 'ორივე გზა + მძღოლის დალოდება',
      pl: 'W obie strony + postój kierowcy',
      uk: 'В обидві сторони + очікування водія',
      he: 'הלוך ושוב + המתנת נהג',
      ar: 'ذهاب وعودة + انتظار السائق',
    },
    summary: {
      en: 'Full highland 4x4 transfer from Mestia to Europe’s highest permanently inhabited UNESCO tower settlement at the foot of Mount Shkhara.',
      ka: '4x4 ტრანსფერი მესტიიდან იუნესკოს მსოფლიო მემკვიდრეობის უშგულის თემში — შხარას ძირში და სვანური კოშკების გარემოში.',
      pl: 'Górski przejazd 4x4 z Mestii do Uszguli (UNESCO) — najwyżej położonej stale zamieszkanej osady z wieżami obronnymi u stóp Szchary.',
      uk: 'Гірський трансфер 4x4 з Местії до Ушгулі (UNESCO) — найвищого постійно заселеного села зі сванськими вежами біля підніжжя Шхари.',
      he: 'הסעת 4x4 ממסטיה אל אושגולי — כפר המגדלים הגבוה באירופה (אתר מורשת עולמית של אונסק״ו) למרגלות פסגת שחארה.',
      ar: 'نقل جبلي متكامل بسيارة 4x4 من ميستيا إلى قرية أوشغولي المدرجة في اليونسكو — أعلى قرية مأهولة بأبراج دفاعية في أوروبا عند سفح قمة شخارا.',
    },
    highlights: {
      en: [
        'Scenic stops on request (Love Tower / Ipari-Kala road) along the Enguri gorge',
        'Ample waiting time in Ushguli to visit Lamaria Church & Shkhara viewpoint',
        'Safe 4x4 driving through mountain sections, snow, or gravel stretches',
      ],
      ka: [
        'გზად მოთხოვნით გაჩერებები ხედებზე (სიყვარულის კოშკი და ენგურის ხეობა)',
        'საკმარისი თავისუფალი დრო უშგულში ლამარიას ეკლესიისა და შხარას სანახავად',
        'გამოცდილი მძღოლი 4x4 მანქანით რთული სამთო მონაკვეთებისთვის',
      ],
      pl: [
        'Krótkie postoje widokowe na trasie (m.in. Wieża Miłości i przełom Inguri)',
        'Czas wolny w Uszguli na spacer między wieżami, cerkiew Lamaria i widok na Szcharę',
        'Pewna jazda autem 4x4 po górskich odcinkach o każdej porze sezonu',
      ],
      uk: [
        'Короткі фотозупинки по дорозі (Вежа Кохання та ущелина Інгурі)',
        'Достатньо часу в Ушгулі для прогулянки до церкви Ламарія та огляду Шхари',
        'Надійне 4x4 авто для гірських ділянок у будь-яку пору року',
      ],
      he: [
        'עצירות צילום בדרך בערוץ האנגורי ומגדל האהבה לפי בקשה',
        'זמן המתנה נדיב באושגולי לביקור בכנסיית למריה ותצפית אל הר שחארה',
        'נהיגה בטוחה ברכב 4x4 המתאים למעברי ההרים ולדרכי העפר',
      ],
      ar: [
        'وقفات تصوير على طول مضيق إنغوري وبرج الحب حسب الطلب',
        'وقت انتظار كافٍ في أوشغولي لزيارة كنيسة لاماريا ومطل قمة شخارا',
        'قيادة آمنة بسيارة 4x4 مجهزة للطرق الجبلية والثلوج والمسارات الحصوية',
      ],
    },
    whatsappLabel: {
      en: 'Mestia - Ushguli 4x4 transfer (350 GEL, max 5 pax, round-trip)',
      ka: 'მესტია - უშგული 4x4 ტრანსფერი (350 ლარი, მაქს. 5 მგზავრი, ორივე გზა)',
      pl: 'Transfer 4x4 Mestia - Uszguli (350 GEL, maks. 5 os., w obie strony)',
      uk: 'Трансфер 4x4 Местія - Ушгулі (350 GEL, до 5 осіб, в обидві сторони)',
      he: 'הסעת 4x4 ממסטיה לאושגולי (350 לארי, עד 5 נוסעים, הלוך ושוב)',
      ar: 'نقل 4x4 من ميستيا إلى أوشغولي (350 لاري، حتى 5 ركاب، ذهاب وعودة)',
    },
  },
  {
    slug: 'mestia-becho-ushba-waterfall',
    priceGel: 450,
    maxPassengers: 5,
    tripType: 'round-trip',
    routeTitle: {
      en: 'Mestia → Becho & Ushba Waterfall',
      ka: 'მესტია → ბეჩო და უშბის ჩანჩქერი',
      pl: 'Mestia → Becho i Wodospad Uszby',
      uk: 'Местія → Бечо та Водоспад Ушби',
      he: 'ממסטיה לבצ׳ו ומפל אושבה',
      ar: 'ميستيا ← بيتشو وشلال أوشبا',
    },
    fromLabel: {
      en: 'Mestia',
      ka: 'მესტია',
      pl: 'Mestia',
      uk: 'Местія',
      he: 'מסטיה',
      ar: 'ميستيا',
    },
    toLabel: {
      en: 'Becho Valley & Shdugra (Ushba) Waterfall',
      ka: 'ბეჩოს ხეობა და შდუგრას (უშბის) ჩანჩქერი',
      pl: 'Dolina Becho i Wodospad Szdugra (Uszba)',
      uk: 'Долина Бечо та водоспад Шдугра (Ушба)',
      he: 'עמק בצ׳ו ומפל שדוגרה (אושבה)',
      ar: 'وادي بيتشو وشلال شدوغرا (أوشبا)',
    },
    vehicleLabel: {
      en: '4x4 SUV / Mitsubishi Delica (max 5 guests)',
      ka: '4x4 ჯიპი / Mitsubishi Delica (მაქს. 5 მგზავრი)',
      pl: 'Auto 4x4 / Mitsubishi Delica (maks. 5 os.)',
      uk: 'Позашляховик 4x4 / Mitsubishi Delica (до 5 осіб)',
      he: 'רכב 4x4 / מיצובישי דליקה (עד 5 נוסעים)',
      ar: 'سيارة دفع رباعي 4x4 / ميتسوبيشي ديليكا (حتى 5 ركاب)',
    },
    tripTypeLabel: {
      en: 'Round-trip + driver waiting',
      ka: 'ორივე გზა + მძღოლის დალოდება',
      pl: 'W obie strony + postój kierowcy',
      uk: 'В обидві сторони + очікування водія',
      he: 'הלוך ושוב + המתנת נהג',
      ar: 'ذهاب وعودة + انتظار السائق',
    },
    summary: {
      en: 'Deep valley 4x4 transfer from Mestia into Mazeri / Becho to reach the Shdugra (Ushba) Waterfall trailhead beneath the twin peaks of Ushba.',
      ka: '4x4 ტრანსფერი მესტიიდან ბეჩოსა და მაზერის ხეობაში, უშბის ორთავა მწვერვალის ძირში მდებარე შდუგრას (უშბის) ჩანჩქერის ბილიკამდე.',
      pl: 'Przejazd 4x4 z Mestii do doliny Becho i wioski Mazeri pod początek szlaku do potężnego wodospadu Szdugra (Uszba).',
      uk: 'Поїздка 4x4 з Местії в долину Бечо і село Мазері до початку маршруту на водоспад Шдугра біля підніжжя Ушби.',
      he: 'הסעת 4x4 ממסטיה לעמק בצ׳ו והכפר מזרי — אל נקודת היציאה למסלול מפלי שדוגרה (אושבה) למרגלות פסגות אושבה התאומות.',
      ar: 'نقل بسيارة 4x4 من ميستيا إلى وادي بيتشو وقرية مازيري وصولاً إلى بداية مسار شلال شدوغرا (أوشبا) أسفل القمتين التوأم لجبل أوشبا.',
    },
    highlights: {
      en: [
        'Reaches the upper Mazeri / river trailhead so you save road mileage before hiking',
        'Driver waits in Becho / Mazeri during your Shdugra Waterfall hike and brings you back',
        'Iconic close-up views of Mount Ushba’s dramatic 4,710 m twin granite spires',
      ],
      ka: [
        'მიყვანა მაზერის/ხეობის ზედა საწყის წერტილამდე ჩანჩქერის ბილიკის დაზოგვით',
        'მძღოლი გელოდებათ ხეობაში ჩანჩქერზე ასვლისა და უკან დაბრუნების განმავლობაში',
        'უშბის 4 710 მ ორთავა კლდოვანი მასივის უახლოესი ხედები',
      ],
      pl: [
        'Podwóz w głąb doliny Mazeri bezpośrednio pod wejście na szlak do wodospadu',
        'Kierowca czeka w Becho/Mazeri podczas całego wyjścia pod wodospad Szdugra',
        'Jedne z najlepszych widoków na bliźniacze granitowe ściany góry Uszba (4 710 m)',
      ],
      uk: [
        'Підвіз углиб долини Мазері прямо до входу на стежку до водоспаду',
        'Водій чекає в Бечо/Мазері під час вашого походу до водоспаду Шдугра',
        'Найближчі панорамні види на двовершинний масив Ушби (4 710 м)',
      ],
      he: [
        'הגעה עמוק לתוך עמק מזרי עד תחילת שביל המפל, ללא הליכה מיותרת על דרך העפר',
        'הנהג ממתין בעמק בזמן המסלול למפלי שדוגרה ומחזיר אתכם בנוחות למסטיה',
        'תצפיות דרמטיות קרובות אל שני צריחי הגרניט של הר אושבה (4,710 מ׳)',
      ],
      ar: [
        'الوصول إلى عمق وادي مازيري عند بداية مسار الشلال لتوفير المسير على الطريق الترابي',
        'انتظار السائق في بيتشو/مازيري طوال رحلتك إلى شلال شدوغرا وإعادتك إلى ميستيا',
        'إطلالات قريبة مذهلة على القمتين الجرانيتيتين لجبل أوشبا (4,710 م)',
      ],
    },
    whatsappLabel: {
      en: 'Mestia - Becho & Ushba Waterfall 4x4 transfer (450 GEL, max 5 pax, round-trip)',
      ka: 'მესტია - ბეჩო და უშბის ჩანჩქერი 4x4 ტრანსფერი (450 ლარი, მაქს. 5 მგზავრი, ორივე გზა)',
      pl: 'Transfer 4x4 Mestia - Becho i Wodospad Uszby (450 GEL, maks. 5 os., w obie strony)',
      uk: 'Трансфер 4x4 Местія - Бечо і Водоспад Ушби (450 GEL, до 5 осіб, в обидві сторони)',
      he: 'הסעת 4x4 ממסטיה לבצ׳ו ומפל אושבה (450 לארי, עד 5 נוסעים, הלוך ושוב)',
      ar: 'نقل 4x4 من ميستيا إلى بيتشو وشلال أوشبا (450 لاري، حتى 5 ركاب، ذهاب وعودة)',
    },
  },
];

export const TRANSFERS_FAQS: TransferFaq[] = [
  {
    question: {
      en: 'Is the price per person or for the entire 4x4 vehicle?',
      ka: 'ფასი ერთ ადამიანზეა თუ მთლიან მანქანაზე?',
      pl: 'Czy cena dotyczy jednej osoby czy całego samochodu 4x4?',
      uk: 'Ціна вказана за одну людину чи за весь автомобіль 4x4?',
      he: 'האם המחיר הוא לאדם או לכל רכב ה-4x4?',
      ar: 'هل السعر للشخص الواحد أم لسيارة الدفع الرباعي بالكامل؟',
    },
    answer: {
      en: 'All listed tariffs (150, 320, 350, and 450 GEL) are for the entire private 4x4 vehicle carrying up to 5 passengers. Whether you travel with 2, 4, or 5 guests, the total car rate stays the same.',
      ka: 'მითითებული ტარიფები (150, 320, 350 და 450 ლარი) არის მთლიანი კერძო 4x4 მანქანის ფასი მაქსიმუმ 5 მგზავრამდე. მანქანის ღირებულება უცვლელია 1-დან 5 ადამიანამდე ჯგუფისთვის.',
      pl: 'Wszystkie podane stawki (150, 320, 350 i 450 GEL) dotyczą całego prywatnego samochodu 4x4 dla maksymalnie 5 pasażerów. Niezależnie od tego, czy jedzie 2, 4 czy 5 osób, cena za auto pozostaje taka sama.',
      uk: 'Усі вказані тарифи (150, 320, 350 та 450 GEL) діють за весь приватний автомобіль 4x4 місткістю до 5 пасажирів. Загальна ціна не змінюється незалежно від кількості гостей (від 1 до 5 осіб).',
      he: 'כל התעריפים המוצגים (150, 320, 350 ו-450 GEL) הם עבור רכב 4x4 פרטי שלם עד 5 נוסעים. בין אם אתם זוג או קבוצה של 5 מטיילים — המחיר הכולל לרכב נשאר זהה.',
      ar: 'جميع الأسعار المذكورة (150 و320 و350 و450 لاري) تشمل سيارة الدفع الرباعي 4x4 الخاصة بالكامل لما يصل إلى 5 ركاب. سواء كنتم شخصين أم 5 أشخاص، يبقى سعر السيارة الإجمالي ثابتاً.',
    },
  },
  {
    question: {
      en: 'Does the transfer include both directions and driver waiting time?',
      ka: 'შედის თუ არა ფასში ორივე გზა და მძღოლის ადგილზე დალოდება?',
      pl: 'Czy transfer obejmuje przejazd w obie strony i oczekiwanie kierowcy?',
      uk: 'Чи входить у вартість дорога туди й назад та очікування водія?',
      he: 'האם המחיר כולל נסיעה הלוך ושוב והמתנה של הנהג?',
      ar: 'هل يشمل النقل رحلة الذهاب والعودة ووقت انتظار السائق؟',
    },
    answer: {
      en: 'Yes. Every Mestia transfer includes pickup from your Mestia accommodation, transport to the viewpoint or trailhead, driver waiting time while you explore or hike, and return drop-off in Mestia.',
      ka: 'დიახ. ოთხივე მარშრუტი მოიცავს მესტიაში სასტუმროდან წაყვანას, მძღოლის ადგილზე დალოდებას ლაშქრობის ან დათვალიერების დროს და უკან მესტიაში დაბრუნებას.',
      pl: 'Tak. Każdy transfer obejmuje odbiór z noclegu w Mestii, dojazd na miejsce lub początek szlaku, postój kierowcy w trakcie zwiedzania lub trekkingu oraz powrót do Mestii.',
      uk: 'Так. Кожен трансфер включає посадку біля вашого житла в Местії, доїзд до оглядової точки чи старту маршруту, очікування водія під час прогулянки та повернення в Местію.',
      he: 'כן. כל הסעה כוללת איסוף ממקום הלינה במסטיה, נסיעה ליעד או לתחילת השביל, המתנת הנהג בזמן הטיול או ההליכה, ונסיעה חזרה למסטיה.',
      ar: 'نعم. يشمل كل نقل الاستلام من مكان إقامتك في ميستيا، والتوصيل إلى الوجهة أو بداية المسار، ووقت انتظار السائق أثناء جولتك، والعودة إلى ميستيا.',
    },
  },
  {
    question: {
      en: 'How do we confirm a pickup and pay in Mestia?',
      ka: 'როგორ ხდება ტრანსფერის დაჯავშნა და გადახდა?',
      pl: 'Jak zarezerwować termin odbioru i jak rozliczamy przejazd?',
      uk: 'Як підтвердити час виїзду та здійснити оплату?',
      he: 'איך מזמינים ומתאמים תשלום להסעה ממסטיה?',
      ar: 'كيف يتم تأكيد الحجز والدفع في ميستيا؟',
    },
    answer: {
      en: 'Click Book via WhatsApp or Telegram to confirm your date, Mestia pickup address, and departure time with zero upfront platform fee. For mountain routes in Svaneti, cash payment in Georgian Lari (GEL) is recommended.',
      ka: 'დააჭირეთ WhatsApp ან Telegram ღილაკს და მოგვწერეთ სასურველი თარიღი, მესტიის მისამართი და გასვლის დრო — შუამავალი პლატფორმის საკომისიოს გარეშე. მთის მარშრუტებზე რეკომენდებულია ლარით (GEL) ნაღდი ანგარიშსწორება.',
      pl: 'Kliknij przycisk WhatsApp lub Telegram, aby potwierdzić datę, adres w Mestii oraz godzinę wyjazdu bez żadnych opłat pośredników. W górach Swanetii najwygodniejsza jest płatność gotówką w gruzińskich lari (GEL).',
      uk: 'Натисніть кнопку WhatsApp або Telegram і вкажіть дату, адресу в Местії та бажаний час виїзду — без комісій посередників. Для гірських поїздок у Сванетії рекомендуємо готівку в ларі (GEL).',
      he: 'לחצו על כפתור WhatsApp או Telegram כדי לתאם תאריך, כתובת איסוף במסטיה ושעת יציאה ללא עמלות תיווך. באזורי ההרים של סוואנתי מומלץ לשלם במזומן בלארי גאורגי (GEL).',
      ar: 'انقر على زر الحجز عبر واتساب أو تيليغرام لتأكيد التاريخ وعنوان الاستلام في ميستيا ووقت المغادرة دون أي رسوم منصات إضافية. في الطرق الجبلية بسفانيتي يُفضل الدفع نقداً باللاري الجورجي (GEL).',
    },
  },
  {
    question: {
      en: 'Can you arrange 6+ passengers or transfers from Batumi, Kutaisi, or Tbilisi to Mestia?',
      ka: 'შესაძლებელია თუ არა 6+ კაციანი ჯგუფის ან ბათუმი/ქუთაისი/თბილისი–მესტიის ტრანსფერი?',
      pl: 'Czy organizujecie przejazdy dla 6+ osób lub z Batumi, Kutaisi i Tbilisi do Mestii?',
      uk: 'Чи можна замовити авто для 6+ гостей або трансфер з Батумі, Кутаїсі чи Тбілісі до Местії?',
      he: 'האם ניתן לתאם הסעה ל-6+ נוסעים או מבטומי, כותאיסי וטביליסי למסטיה?',
      ar: 'هل يمكن ترتيب نقل لـ +6 ركاب أو من باتومي وكوتايسي وتبليسي إلى ميستيا؟',
    },
    answer: {
      en: 'Yes. For groups of 6 or more guests we dispatch two 4x4 vehicles or a mountain minibus, and we also operate private transfers connecting Batumi, Kutaisi Airport, and Tbilisi with Upper Svaneti.',
      ka: 'დიახ. 6 ან მეტი მგზავრისთვის ვუზრუნველყოფთ ორ 4x4 მანქანას ან სამთო მიკროავტობუსს, ასევე ვასრულებთ კერძო ტრანსფერებს ბათუმიდან, ქუთაისიდან და თბილისიდან მესტიის მიმართულებით.',
      pl: 'Tak. Dla grup 6+ podstawiamy dwa auta 4x4 lub górskiego busa, a także realizujemy prywatne transfery z Batumi, lotniska w Kutaisi i Tbilisi do Górnej Swanetii.',
      uk: 'Так. Для груп від 6 гостей ми подаємо два позашляховики 4x4 або гірський мікроавтобус, а також організовуємо трансфери з Батумі, Кутаїсі та Тбілісі до Местії.',
      he: 'כן. לקבוצות של 6 נוסעים ומעלה אנו מתאמים שני רכבי 4x4 או מיניבוס הרים, וכן הסעות פרטיות מבטומי, מנמל התעופה כותאיסי ומטביליסי למסטיה.',
      ar: 'نعم. للمجموعات المكونة من 6 ضيوف أو أكثر نوفر سيارتي 4x4 أو حافلة جبلية صغيرة، كما نوفر تنقلات خاصة تربط باتومي ومطار كوتايسي وتبليسي بسفانيتي العليا.',
    },
  },
  {
    question: {
      en: 'How does Svaneti Horse Riding work and what does 200 GEL include?',
      ka: 'როგორ მუშაობს სვანეთში საცხენოსნო ტური და რა შედის 200 ლარში?',
      pl: 'Jak wygląda jazda konna w Swanetii i co zawiera cena 200 GEL za konia?',
      uk: 'Як проходить кінна прогулянка у Сванетії та що входить у 200 GEL за коня?',
      he: 'איך מתבצע טיול הסוסים בסוואנתי ומה כוללים 200 GEL לסוס?',
      ar: 'كيف يتم تنظيم ركوب الخيل في سفانيتي وماذا يشمل مبلغ 200 لاري؟',
    },
    answer: {
      en: 'Horse riding costs 200 GEL per horse for up to 10 horses. Each booking includes a local Svanetian mountain horse and an experienced local trail handler along scenic mountain trails near Mestia, Koruldi, Ushguli, or Becho. You can book it alone or pair it with any 4x4 transfer.',
      ka: 'ცხენით გასეირნება ღირს 200 ლარი თითო ცხენზე (მაქსიმუმ 10 ცხენამდე). ფასში შედის ადგილობრივი მთის ცხენი და სვანი გამყოლი მესტიის, ქორულდის, უშგულის ან ბეჩოს საცხენოსნო ბილიკებზე. შეგიძლიათ შეუთავსოთ 4x4 ტრანსფერსაც.',
      pl: 'Jazda konna kosztuje 200 GEL za konia (maksymalnie do 10 koni). W cenie jest lokalny koń górski oraz doświadczony swański przewodnik na trasach w rejonie Mestii, Koruldi, Uszguli lub Becho. Usługę można łączyć z transferem 4x4.',
      uk: 'Кінна прогулянка коштує 200 GEL за одного коня (до 10 коней). У вартість входить місцевий гірський кінь і супровід сванського провідника маршрутами біля Местії, Корулді, Ушгулі або Бечо. Можна поєднати з 4x4 трансфером.',
      he: 'רכיבה על סוסים עולה 200 GEL לכל סוס, לעד 10 סוסים. המחיר כולל סוס הרים מקומי ומלווה סוואני מנוסה בשבילי הנוף באזור מסטיה, קורולדי, אושגולי או בצ׳ו, וניתן לשלב אותו עם כל הסעת 4x4.',
      ar: 'تبلغ تكلفة ركوب الخيل 200 لاري لكل حصان (حتى 10 خيول كحد أقصى). يشمل الحجز حصاناً جبلياً محلياً ومرافقاً خبيراً على المسارات الجبلية قرب ميستيا أو كورولدي أو أوشغولي أو بيتشو، ويمكن دمجه مع أي نقل 4x4.',
    },
  },
  {
    question: {
      en: 'How do I buy and receive the Mestia PDF Travel Guidebook?',
      ka: 'როგორ ვიყიდო და მივიღო მესტიის PDF გზამკვლევი?',
      pl: 'Jak kupić i otrzymać przewodnik PDF po Mestii i Swanetii?',
      uk: 'Як придбати й отримати PDF-путівник по Местії?',
      he: 'איך קונים ומקבלים את מדריך ה-PDF למסטיה?',
      ar: 'كيف أشتري وأستلم كتاب دليل ميستيا الرقمي PDF؟',
    },
    answer: {
      en: 'The Mestia Digital PDF Guidebook is 25 GEL. Tap Order PDF via WhatsApp or Telegram with zero platform fee—once payment is confirmed, we send the downloadable, offline-ready PDF file directly to your chat.',
      ka: 'მესტიის ციფრული PDF გზამკვლევი ღირს 25 ლარი. დააჭირეთ WhatsApp ან Telegram შეკვეთის ღილაკს საკომისიოს გარეშე — გადახდის დადასტურებისთანავე მიიღებთ ოფლაინ PDF წიგნს პირდაპირ ჩატში.',
      pl: 'Cyfrowy przewodnik PDF o Mestii kosztuje 25 GEL. Kliknij zamówienie przez WhatsApp lub Telegram bez prowizji platformowych — po potwierdzeniu płatności od razu wysyłamy plik PDF gotowy do użycia offline.',
      uk: 'Цифровий PDF-путівник по Местії коштує 25 GEL. Натисніть замовлення через WhatsApp або Telegram без комісій — одразу після оплати ми надішлемо вам готовий офлайн-файл PDF прямо в чат.',
      he: 'מדריך ה-PDF הדיגיטלי למסטיה עולה 25 GEL. לחצו על הזמנה ב-WhatsApp או ב-Telegram ללא עמלות תיווך — מיד לאחר אישור התשלום נשלח אליכם ישירות לצ׳אט את קובץ ה-PDF המוכן לשימוש אופליין.',
      ar: 'يبلغ سعر كتاب دليل ميستيا الرقمي PDF 25 لاري. اضغط على طلب الكتاب عبر واتساب أو تيليغرام بدون عمولات وسيطة — وفور تأكيد الدفع نرسل لك ملف PDF الجاهز للعمل دون إنترنت مباشرة في المحادثة.',
    },
  },
];

export const SVANETI_HORSE_RIDING: HorseRidingService = {
  slug: 'svaneti-horse-riding',
  pricePerHorseGel: 200,
  maxHorses: 10,
  title: {
    en: 'Svaneti Guided Horse Riding',
    ka: 'საცხენოსნო ტური სვანეთში',
    pl: 'Jazda konna w Swanetii',
    uk: 'Кінні прогулянки у Сванетії',
    he: 'טיולי סוסים מודרכים בסוואנתי',
    ar: 'جولات ركوب الخيل مع مرشد في سفانيتي',
  },
  badgePrice: {
    en: '200 GEL / horse',
    ka: '200 ₾ / ცხენი',
    pl: '200 GEL / koń',
    uk: '200 GEL / кінь',
    he: '200 GEL / סוס',
    ar: '200 لاري / حصان',
  },
  badgeMax: {
    en: 'Up to 10 horses',
    ka: 'მაქს. 10 ცხენი',
    pl: 'Do 10 koni',
    uk: 'До 10 коней',
    he: 'עד 10 סוסים',
    ar: 'حتى 10 خيول',
  },
  badgeGuide: {
    en: 'Local trail handler included',
    ka: 'ადგილობრივი გამყოლით',
    pl: 'Z lokalnym opiekunem',
    uk: 'Із місцевим провідником',
    he: 'כולל מלווה מקומי',
    ar: 'يشمل مرافقاً محلياً للمسار',
  },
  routeAreas: {
    en: 'Mestia · Koruldi · Ushguli · Becho',
    ka: 'მესტია · ქორულდი · უშგული · ბეჩო',
    pl: 'Mestia · Koruldi · Uszguli · Becho',
    uk: 'Местія · Корулді · Ушгулі · Бечо',
    he: 'מסטיה · קורולדי · אושגולי · בצ׳ו',
    ar: 'ميستيا · كورولدي · أوشغولي · بيتشو',
  },
  unitLabel: {
    en: 'Up to 10 horses · 200 ₾ / horse',
    ka: 'მაქს. 10 ცხენი · 200 ₾ / ცხენი',
    pl: 'Do 10 koni · 200 ₾ / koń',
    uk: 'До 10 коней · 200 ₾ / кінь',
    he: 'עד 10 סוסים · 200 ₾ / סוס',
    ar: 'حتى 10 خيول · 200 ₾ / حصان',
  },
  serviceLabel: {
    en: 'Guided mountain trail ride + local handler',
    ka: 'სამთო საცხენოსნო მარშრუტი + ადგილობრივი გამყოლი',
    pl: 'Górska jazda konna szlakiem + opiekun',
    uk: 'Гірська кінна прогулянка + провідник',
    he: 'רכיבת שטח מודרכת בהרים + מלווה מקומי',
    ar: 'جولة ركوب خيل جبلية + مرافق محلي',
  },
  summary: {
    en: 'Ride sure-footed Svanetian mountain horses across alpine meadows, pine forests, and glacial valleys with an experienced local trail handler.',
    ka: 'გაიარეთ სვანეთის ალპური მდელოები, ფიჭვნარი ბილიკები და მყინვარის ხეობები სვანური მთის ცხენებითა და გამოცდილი ადგილობრივი გამყოლით.',
    pl: 'Przejedź alpejskie łąki i doliny Górnej Swanetii na pewnych górskich koniach pod opieką doświadczonego swańskiego przewodnika.',
    uk: 'Вирушайте верхи альпійськими луками й долинами Сванетії на витривалих гірських конях у супроводі досвідченого місцевого провідника.',
    he: 'רכיבה על סוסי הרים סוואניים יציבים בין כרי דשא אלפיניים ועמקים קרחוניים בליווי מדריך רכיבה מקומי מנוסה.',
    ar: 'استمتع بركوب الخيول الجبلية السوفانية المتمرسة عبر المروج الألبية وغابات الصنوبر والوديان الجليدية برفقة مرافق محلي خبير.',
  },
  highlights: {
    en: [
      'Guided mountain trail rides arranged from Mestia, Koruldi ridges, Ushguli, or Becho valley',
      'Includes local mountain horse and Svanetian trail handler suited for beginners and confident riders',
      'Flexible group sizing from 1 up to 10 horses — ideal for solo guests, couples, families, and groups',
    ],
    ka: [
      'საცხენოსნო მარშრუტები იგეგმება მესტიიდან, ქორულდის, უშგულის ან ბეჩოს ხეობიდან',
      'შედის მთის ცხენი და სვანი გამყოლი — შესაფერისია როგორც დამწყებთათვის, ისე გამოცდილი მხედრებისთვის',
      'მოქნილი ჯავშანი 1-დან მაქსიმუმ 10 ცხენამდე ინდივიდუალური სტუმრებისთვის, ოჯახებისა და ჯგუფებისთვის',
    ],
    pl: [
      'Trasy dobierane w okolicach Mestii, grzbietu Koruldi, Uszguli lub doliny Becho',
      'W cenie koń górski oraz lokalny opiekun — bezpiecznie także dla osób początkujących',
      'Elastyczna liczba od 1 do 10 koni dla par, rodzin oraz grup przyjaciół',
    ],
    uk: [
      'Маршрути організовуються в районах Местії, Корулді, Ушгулі або долини Бечо',
      'У вартості гірський кінь та місцевий сванський провідник — підходить і для початківців',
      'Можна забронювати від 1 до 10 коней для пар, сімей і компаній друзів',
    ],
    he: [
      'מסלולי רכיבה מאורגנים מאזור מסטיה, רכס קורולדי, אושגולי או עמק בצ׳ו',
      'כולל סוס הרים מקומי ומלווה סוואני מנוסה — מתאים גם לרוכבים מתחילים',
      'גמישות מלאה להזמנת 1 עד 10 סוסים לזוגות, למשפחות ולקבוצות',
    ],
    ar: [
      'تُنظَّم جولات الخيل في مناطق ميستيا ومرتفعات كورولدي وأوشغولي ووادي بيتشو',
      'تشمل حصاناً جبلياً محلياً ومرافقاً خبيراً مناسباً للمبتدئين والفرسان المتمرسين',
      'عدد مرن من حصان واحد حتى 10 خيول — مثالي للأفراد والأزواج والعائلات والمجموعات',
    ],
  },
  whatsappPrefix: {
    en: 'Svaneti Guided Horse Riding (200 GEL / horse)',
    ka: 'სვანეთის საცხენოსნო ტური (200 ლარი / ცხენი)',
    pl: 'Jazda konna w Swanetii (200 GEL / koń)',
    uk: 'Кінна прогулянка у Сванетії (200 GEL / кінь)',
    he: 'טיול סוסים בסוואנתי (200 לארי / סוס)',
    ar: 'جولة ركوب الخيل في سفانيتي (200 لاري / حصان)',
  },
};

export const MESTIA_PDF_GUIDE: DigitalGuidebook = {
  slug: 'mestia-pdf-guide',
  priceGel: 25,
  checkoutUrl: '',
  coverImage: '/images/mestia-svaneti.webp',
  title: {
    en: 'Mestia & Upper Svaneti Digital PDF Guidebook',
    ka: 'მესტიის და ზემო სვანეთის PDF გზამკვლევი',
    pl: 'Przewodnik PDF po Mestii i Górnej Swanetii',
    uk: 'Цифровий PDF-путівник: Местія та Верхня Сванетія',
    he: 'מדריך טיולים דיגיטלי ב-PDF למסטיה וסוואנתי העליונה',
    ar: 'كتاب الدليل الرقمي PDF لميستيا وسفانيتي العليا',
  },
  subtitle: {
    en: '2026–2027 Insider Mountain Handbook by Local Certified Guides',
    ka: 'ადგილობრივი სერტიფიცირებული გიდების 2026–2027 პრაქტიკული წიგნი',
    pl: 'Praktyczny e-book górski 2026–2027 od lokalnych przewodników',
    uk: 'Практичний гірський довідник 2026–2027 від сертифікованих гідів',
    he: 'ספר הדרכה מעשי 2026–2027 מאת מדריכים מקומיים מוסמכים',
    ar: 'دليل الجبال العملي 2026–2027 من إعداد مرشدين محليين معتمدين',
  },
  badgeFormat: {
    en: 'Digital PDF Book',
    ka: 'PDF წიგნი',
    pl: 'E-book PDF',
    uk: 'PDF-книга',
    he: 'ספר PDF דיגיטלי',
    ar: 'كتاب PDF رقمي',
  },
  badgeDelivery: {
    en: 'Instant chat delivery',
    ka: 'მყისიერი მიწოდება',
    pl: 'Natychmiastowa dostawa',
    uk: 'Миттєва доставка в чат',
    he: 'משלוח מיידי לצ׳אט',
    ar: 'تسليم فوري عبر المحادثة',
  },
  badgeOffline: {
    en: 'Offline-ready on trails',
    ka: 'მუშაობს ინტერნეტის გარეშე',
    pl: 'Działa offline w górach',
    uk: 'Працює офлайн у горах',
    he: 'זמין אופליין בשטח',
    ar: 'يعمل دون إنترنت على المسارات',
  },
  unitLabel: {
    en: 'Digital PDF · Mobile & printable',
    ka: 'ციფრული PDF · ტელეფონისა და ბეჭდვისთვის',
    pl: 'Cyfrowy PDF · Telefon i druk',
    uk: 'Цифровий PDF · Для смартфона й друку',
    he: 'קובץ PDF דיגיטלי · לנייד ולהדפסה',
    ar: 'ملف PDF رقمي · للهاتف والطباعة',
  },
  serviceLabel: {
    en: 'Instant delivery via WhatsApp / Telegram',
    ka: 'მყისიერი გაგზავნა WhatsApp / Telegram-ში',
    pl: 'Natychmiastowa wysyłka WhatsApp / Telegram',
    uk: 'Миттєве надсилання у WhatsApp / Telegram',
    he: 'שליחה מיידית דרך WhatsApp / Telegram',
    ar: 'إرسال فوري عبر واتساب / تيليغرام',
  },
  summary: {
    en: 'Plan Mestia independently with verified trail notes, 4x4 road timing, honest pricing benchmarks, local Kubdari & guesthouse picks, and offline safety checklists compiled from 10+ years of Caucasus guiding.',
    ka: 'დაგეგმეთ მესტიაში მოგზაურობა დამოუკიდებლად: ბილიკების ზუსტი აღწერა, 4x4 გზების გრაფიკი, რეალური ფასები, ადგილობრივი კუბდარისა და სასტუმროების რჩევები და უსაფრთხოების სია 10+ წლიანი გამოცდილებით.',
    pl: 'Zaplanuj pobyt w Mestii bez zgadywania: sprawdzone opisy szlaków, logistyka dróg 4x4, realne ceny, rekomendacje noclegów i kubdari oraz checklista bezpieczeństwa w górach offline.',
    uk: 'Плануйте Местію впевнено: перевірені описи стежок, розклад і поради щодо доріг 4x4, реальні ціни, перевірені гестхауси з кубдарі та офлайн-чекліст безпеки в горах.',
    he: 'תכננו את השהות במסטיה בביטחון עם פירוט מסלולים מאומת, זמני נסיעה בדרכי 4x4, טווחי מחירים אמיתיים, המלצות לאירוח וקובדארי מקומי ורשימת ציוד ובטיחות אופליין.',
    ar: 'خطط لرحلتك في ميستيا باستقلالية مع ملاحظات المسارات الموثقة ومواعيد طرق 4x4 ومعايير الأسعار الحقيقية وأفضل بيوت الضيافة وخبز الكوبداري وقوائم السلامة دون إنترنت بخبرة تزيد عن 10 سنوات في القوقاز.',
  },
  chapters: {
    en: [
      'Day hikes & viewpoints: Koruldi Lakes, Chalaadi Glacier, Ushguli & Shdugra (Becho) Waterfall',
      'Svaneti transport playbook: marshrutkas, Kutaisi/Batumi connections, 4x4 rates & road seasons',
      'Eat & stay local: trusted Mestia/Ushguli guesthouses, Kubdari spots & cash/ATM tips',
      'Offline trail safety checklist: packing layers, weather shifts, altitude pacing & emergency numbers',
    ],
    ka: [
      'დღის ლაშქრობები და ხედები: ქორულდის ტბები, ჭალაადი, უშგული და შდუგრას (ბეჩო) ჩანჩქერი',
      'სვანეთის ტრანსპორტის გზამკვლევი: ბათუმი/ქუთაისი–მესტია, სეზონური გზები და 4x4 ტარიფები',
      'ადგილობრივი რჩევები: სანდო საოჯახო სასტუმროები, ნამდვილი კუბდარი და ნაღდი ფულის/ბანკომატის წესები',
      'ოფლაინ უსაფრთხოების სია: ეკიპირება, ამინდის ცვლილებები და გადაუდებელი კონტაქტები',
    ],
    pl: [
      'Szlaki jednodniowe: Jeziora Koruldi, Lodowiec Chalaadi, Uszguli oraz Wodospad Szdugra (Becho)',
      'Logistyka i dojazd: połączenia z Kutaisi/Batumi/Tbilisi, przejezdność dróg i cennik 4x4',
      'Gdzie spać i zjeść: sprawdzone pensjonaty, autentyczne kubdari oraz porady o gotówce w górach',
      'Checklista offline: pakowanie warstwowe, pogoda w Kaukazie i numery alarmowe',
    ],
    uk: [
      'Одноденні маршрути: Озера Корулді, Льодовик Чалааді, Ушгулі та водоспад Шдугра (Бечо)',
      'Логістика та транспорт: доїзд із Батумі/Кутаїсі/Тбілісі, стан доріг і тарифи 4x4',
      'Де зупинитись і поїсти: перевірені гостьові будинки, справжній кубдарі та поради щодо готівки',
      'Офлайн-безпека в горах: спорядження, погодні вікна та екстрені контакти',
    ],
    he: [
      'מסלולי יום ותצפיות: אגמי קורולדי, קרחון צ׳לאדי, אושגולי ומפלי שדוגרה (בצ׳ו)',
      'מדריך תחבורה לסוואנתי: הגעה מכותאיסי, בטומי וטביליסי, עונות פתיחת כבישים ותעריפי 4x4',
      'אוכל ולינה מקומיים: בתי הארחה מומלצים, קובדארי אותנטי וטיפים לכספומטים ומזומן',
      'רשימת בטיחות אופליין: ציוד מומלץ, שינויי מזג אוויר בגובה ומספרי חירום',
    ],
    ar: [
      'مسارات اليوم والإطلالات: بحيرات كورولدي ونهر تشالادي الجليدي وأوشغولي وشلال شدوغرا (بيتشو)',
      'دليل التنقل في سفانيتي: المواصلات من كوتايسي وباتومي وتبليسي وأسعار 4x4 ومواسم الطرق',
      'الإقامة والطعام المحلي: بيوت ضيافة موثوقة في ميستيا وأوشغولي وأفضل أماكن الكوبداري ونصائح النقد',
      'قائمة السلامة دون إنترنت: تجهيز الطبقات، تقلبات الطقس، وتنظيم الارتفاع وأرقام الطوارئ',
    ],
  },
  whatsappMessage: {
    en: 'Hello Minimalism Tours Georgia! I would like to buy the Mestia Digital PDF Guidebook (25 GEL). Please share payment details and send the PDF.',
    ka: 'გამარჯობა Minimalism Tours Georgia! მსურს შევიძინო მესტიის ციფრული PDF გზამკვლევი (25 ლარი). გთხოვთ გამომიგზავნოთ გადახდის დეტალები და PDF წიგნი.',
    pl: 'Dzień dobry Minimalism Tours Georgia! Chcę kupić przewodnik PDF po Mestii (25 GEL). Proszę o dane do płatności i wysyłkę pliku PDF.',
    uk: 'Вітаю, Minimalism Tours Georgia! Хочу придбати цифровий PDF-путівник по Местії (25 GEL). Надішліть, будь ласка, реквізити для оплати та файл PDF.',
    he: 'שלום Minimalism Tours Georgia! אשמח לרכוש את מדריך ה-PDF למסטיה (25 GEL). אנא שלחו לי פרטי תשלום ואת קובץ ה-PDF.',
    ar: 'مرحباً Minimalism Tours Georgia! أود شراء كتاب دليل ميستيا الرقمي PDF (25 لاري). يرجى مشاركة تفاصيل الدفع وإرسال ملف PDF.',
  },
};

export function formatApproxCurrency(priceGel: number) {
  const eur = Math.round(priceGel / SITE.currencyRates.GEL.rate);
  const usd = Math.round(eur * SITE.currencyRates.USD.rate);
  const perPaxGel = Math.round(priceGel / 5);
  return { eur, usd, perPaxGel };
}
