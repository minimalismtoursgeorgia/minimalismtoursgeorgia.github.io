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
    },
    fromLabel: {
      en: 'Mestia',
      ka: 'მესტია',
      pl: 'Mestia',
      uk: 'Местія',
      he: 'מסטיה',
    },
    toLabel: {
      en: 'Koruldi Lakes (2,740 m)',
      ka: 'ქორულდის ტბები (2 740 მ)',
      pl: 'Jeziora Koruldi (2 740 m)',
      uk: 'Озера Корулді (2 740 м)',
      he: 'אגמי קורולדי (2,740 מ׳)',
    },
    vehicleLabel: {
      en: '4x4 SUV / Mitsubishi Delica (max 5 guests)',
      ka: '4x4 ჯიპი / Mitsubishi Delica (მაქს. 5 მგზავრი)',
      pl: 'Auto 4x4 / Mitsubishi Delica (maks. 5 os.)',
      uk: 'Позашляховик 4x4 / Mitsubishi Delica (до 5 осіб)',
      he: 'רכב 4x4 / מיצובישי דליקה (עד 5 נוסעים)',
    },
    tripTypeLabel: {
      en: 'Round-trip + driver waiting',
      ka: 'ორივე გზა + მძღოლის დალოდება',
      pl: 'W obie strony + postój kierowcy',
      uk: 'В обидві сторони + очікування водія',
      he: 'הלוך ושוב + המתנת נהג',
    },
    summary: {
      en: 'Steep alpine 4x4 climb above Mestia to the panoramic Koruldi Cross viewpoint and mountain lakes facing Mount Ushba.',
      ka: 'მაღალმთიანი 4x4 ასვლა მესტიიდან ქორულდის ჯვრის გადასახედთან და ტბებთან — უშბისა და მყინვარების პანორამული ხედებით.',
      pl: 'Stroma górska droga 4x4 z Mestii na punkt widokowy przy Krzyżu i wysokogórskie jeziora Koruldi z panoramą na Uszbę.',
      uk: 'Крутий високогірний підйом 4x4 з Местії до оглядового хреста та озер Корулді з панорамою на Ушбу.',
      he: 'עלייה תלולה ברכב 4x4 ממסטיה אל תצפית הצלב ואגמי קורולדי מול פסגות אושבה והקווקז.',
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
    },
    whatsappLabel: {
      en: 'Mestia - Koruldi Lakes 4x4 transfer (150 GEL, max 5 pax, round-trip)',
      ka: 'მესტია - ქორულდის ტბები 4x4 ტრანსფერი (150 ლარი, მაქს. 5 მგზავრი, ორივე გზა)',
      pl: 'Transfer 4x4 Mestia - Jeziora Koruldi (150 GEL, maks. 5 os., w obie strony)',
      uk: 'Трансфер 4x4 Местія - Озера Корулді (150 GEL, до 5 осіб, в обидві сторони)',
      he: 'הסעת 4x4 ממסטיה לאגמי קורולדי (150 לארי, עד 5 נוסעים, הלוך ושוב)',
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
    },
    fromLabel: {
      en: 'Mestia',
      ka: 'მესტია',
      pl: 'Mestia',
      uk: 'Местія',
      he: 'מסטיה',
    },
    toLabel: {
      en: 'Chalaadi Glacier Trailhead',
      ka: 'ჭალაადის მყინვარის ბილიკის საწყისი',
      pl: 'Początek szlaku na Lodowiec Chalaadi',
      uk: 'Початок стежки на льодовик Чалааді',
      he: 'תחילת המסלול לקרחון צ׳לאדי',
    },
    vehicleLabel: {
      en: '4x4 SUV / Mitsubishi Delica (max 5 guests)',
      ka: '4x4 ჯიპი / Mitsubishi Delica (მაქს. 5 მგზავრი)',
      pl: 'Auto 4x4 / Mitsubishi Delica (maks. 5 os.)',
      uk: 'Позашляховик 4x4 / Mitsubishi Delica (до 5 осіб)',
      he: 'רכב 4x4 / מיצובישי דליקה (עד 5 נוסעים)',
    },
    tripTypeLabel: {
      en: 'Round-trip + driver waiting',
      ka: 'ორივე გზა + მძღოლის დალოდება',
      pl: 'W obie strony + postój kierowcy',
      uk: 'В обидві сторони + очікування водія',
      he: 'הלוך ושוב + המתנת נהג',
    },
    summary: {
      en: 'Private 4x4 valley transfer along the Mestiachala River to the suspension bridge trailhead for the hike to Chalaadi Glacier tongue.',
      ka: 'კერძო 4x4 ტრანსფერი მესტიაჭალის ხეობაში დაკიდულ ხიდამდე, საიდანაც ჭალაადის მყინვარის ენისკენ საფეხმავლო ბილიკი იწყება.',
      pl: 'Prywatny transfer 4x4 doliną rzeki Mestiachala pod most wiszący — punkt startowy krótkiego trekkingu pod jęzor lodowca Chalaadi.',
      uk: 'Приватний трансфер 4x4 долиною річки Местіачала до підвісного мосту — старту пішої стежки до язика льодовика Чалааді.',
      he: 'הסעת 4x4 פרטית לאורך עמק נהר מסטיאצ׳לה עד הגשר התלוי, נקודת היציאה למסלול הרגלי אל קרחון צ׳לאדי.',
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
    },
    whatsappLabel: {
      en: 'Mestia - Chalaadi Glacier 4x4 transfer (320 GEL, max 5 pax, round-trip)',
      ka: 'მესტია - ჭალაადის მყინვარი 4x4 ტრანსფერი (320 ლარი, მაქს. 5 მგზავრი, ორივე გზა)',
      pl: 'Transfer 4x4 Mestia - Lodowiec Chalaadi (320 GEL, maks. 5 os., w obie strony)',
      uk: 'Трансфер 4x4 Местія - Льодовик Чалааді (320 GEL, до 5 осіб, в обидві сторони)',
      he: 'הסעת 4x4 ממסטיה לקרחון צ׳לאדי (320 לארי, עד 5 נוסעים, הלוך ושוב)',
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
    },
    fromLabel: {
      en: 'Mestia',
      ka: 'მესტია',
      pl: 'Mestia',
      uk: 'Местія',
      he: 'מסטיה',
    },
    toLabel: {
      en: 'Ushguli Highland Village (2,100 m)',
      ka: 'უშგული — იუნესკოს მაღალმთიანი თემი (2 100 მ)',
      pl: 'Uszguli — wioska UNESCO (2 100 m)',
      uk: 'Ушгулі — високогірне село UNESCO (2 100 м)',
      he: 'אושגולי — כפר אונסק״ו (2,100 מ׳)',
    },
    vehicleLabel: {
      en: '4x4 SUV / Mitsubishi Delica (max 5 guests)',
      ka: '4x4 ჯიპი / Mitsubishi Delica (მაქს. 5 მგზავრი)',
      pl: 'Auto 4x4 / Mitsubishi Delica (maks. 5 os.)',
      uk: 'Позашляховик 4x4 / Mitsubishi Delica (до 5 осіб)',
      he: 'רכב 4x4 / מיצובישי דליקה (עד 5 נוסעים)',
    },
    tripTypeLabel: {
      en: 'Round-trip + driver waiting',
      ka: 'ორივე გზა + მძღოლის დალოდება',
      pl: 'W obie strony + postój kierowcy',
      uk: 'В обидві сторони + очікування водія',
      he: 'הלוך ושוב + המתנת נהג',
    },
    summary: {
      en: 'Full highland 4x4 transfer from Mestia to Europe’s highest permanently inhabited UNESCO tower settlement at the foot of Mount Shkhara.',
      ka: '4x4 ტრანსფერი მესტიიდან იუნესკოს მსოფლიო მემკვიდრეობის უშგულის თემში — შხარას ძირში და სვანური კოშკების გარემოში.',
      pl: 'Górski przejazd 4x4 z Mestii do Uszguli (UNESCO) — najwyżej położonej stale zamieszkanej osady z wieżami obronnymi u stóp Szchary.',
      uk: 'Гірський трансфер 4x4 з Местії до Ушгулі (UNESCO) — найвищого постійно заселеного села зі сванськими вежами біля підніжжя Шхари.',
      he: 'הסעת 4x4 ממסטיה אל אושגולי — כפר המגדלים הגבוה באירופה (אתר מורשת עולמית של אונסק״ו) למרגלות פסגת שחארה.',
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
    },
    whatsappLabel: {
      en: 'Mestia - Ushguli 4x4 transfer (350 GEL, max 5 pax, round-trip)',
      ka: 'მესტია - უშგული 4x4 ტრანსფერი (350 ლარი, მაქს. 5 მგზავრი, ორივე გზა)',
      pl: 'Transfer 4x4 Mestia - Uszguli (350 GEL, maks. 5 os., w obie strony)',
      uk: 'Трансфер 4x4 Местія - Ушгулі (350 GEL, до 5 осіб, в обидві сторони)',
      he: 'הסעת 4x4 ממסטיה לאושגולי (350 לארי, עד 5 נוסעים, הלוך ושוב)',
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
    },
    fromLabel: {
      en: 'Mestia',
      ka: 'მესტია',
      pl: 'Mestia',
      uk: 'Местія',
      he: 'מסטיה',
    },
    toLabel: {
      en: 'Becho Valley & Shdugra (Ushba) Waterfall',
      ka: 'ბეჩოს ხეობა და შდუგრას (უშბის) ჩანჩქერი',
      pl: 'Dolina Becho i Wodospad Szdugra (Uszba)',
      uk: 'Долина Бечо та водоспад Шдугра (Ушба)',
      he: 'עמק בצ׳ו ומפל שדוגרה (אושבה)',
    },
    vehicleLabel: {
      en: '4x4 SUV / Mitsubishi Delica (max 5 guests)',
      ka: '4x4 ჯიპი / Mitsubishi Delica (მაქს. 5 მგზავრი)',
      pl: 'Auto 4x4 / Mitsubishi Delica (maks. 5 os.)',
      uk: 'Позашляховик 4x4 / Mitsubishi Delica (до 5 осіб)',
      he: 'רכב 4x4 / מיצובישי דליקה (עד 5 נוסעים)',
    },
    tripTypeLabel: {
      en: 'Round-trip + driver waiting',
      ka: 'ორივე გზა + მძღოლის დალოდება',
      pl: 'W obie strony + postój kierowcy',
      uk: 'В обидві сторони + очікування водія',
      he: 'הלוך ושוב + המתנת נהג',
    },
    summary: {
      en: 'Deep valley 4x4 transfer from Mestia into Mazeri / Becho to reach the Shdugra (Ushba) Waterfall trailhead beneath the twin peaks of Ushba.',
      ka: '4x4 ტრანსფერი მესტიიდან ბეჩოსა და მაზერის ხეობაში, უშბის ორთავა მწვერვალის ძირში მდებარე შდუგრას (უშბის) ჩანჩქერის ბილიკამდე.',
      pl: 'Przejazd 4x4 z Mestii do doliny Becho i wioski Mazeri pod początek szlaku do potężnego wodospadu Szdugra (Uszba).',
      uk: 'Поїздка 4x4 з Местії в долину Бечо і село Мазері до початку маршруту на водоспад Шдугра біля підніжжя Ушби.',
      he: 'הסעת 4x4 ממסטיה לעמק בצ׳ו והכפר מזרי — אל נקודת היציאה למסלול מפלי שדוגרה (אושבה) למרגלות פסגות אושבה התאומות.',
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
    },
    whatsappLabel: {
      en: 'Mestia - Becho & Ushba Waterfall 4x4 transfer (450 GEL, max 5 pax, round-trip)',
      ka: 'მესტია - ბეჩო და უშბის ჩანჩქერი 4x4 ტრანსფერი (450 ლარი, მაქს. 5 მგზავრი, ორივე გზა)',
      pl: 'Transfer 4x4 Mestia - Becho i Wodospad Uszby (450 GEL, maks. 5 os., w obie strony)',
      uk: 'Трансфер 4x4 Местія - Бечо і Водоспад Ушби (450 GEL, до 5 осіб, в обидві сторони)',
      he: 'הסעת 4x4 ממסטיה לבצ׳ו ומפל אושבה (450 לארי, עד 5 נוסעים, הלוך ושוב)',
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
    },
    answer: {
      en: 'All listed tariffs (150, 320, 350, and 450 GEL) are for the entire private 4x4 vehicle carrying up to 5 passengers. Whether you travel with 2, 4, or 5 guests, the total car rate stays the same.',
      ka: 'მითითებული ტარიფები (150, 320, 350 და 450 ლარი) არის მთლიანი კერძო 4x4 მანქანის ფასი მაქსიმუმ 5 მგზავრამდე. მანქანის ღირებულება უცვლელია 1-დან 5 ადამიანამდე ჯგუფისთვის.',
      pl: 'Wszystkie podane stawki (150, 320, 350 i 450 GEL) dotyczą całego prywatnego samochodu 4x4 dla maksymalnie 5 pasażerów. Niezależnie od tego, czy jedzie 2, 4 czy 5 osób, cena za auto pozostaje taka sama.',
      uk: 'Усі вказані тарифи (150, 320, 350 та 450 GEL) діють за весь приватний автомобіль 4x4 місткістю до 5 пасажирів. Загальна ціна не змінюється незалежно від кількості гостей (від 1 до 5 осіб).',
      he: 'כל התעריפים המוצגים (150, 320, 350 ו-450 GEL) הם עבור רכב 4x4 פרטי שלם עד 5 נוסעים. בין אם אתם זוג או קבוצה של 5 מטיילים — המחיר הכולל לרכב נשאר זהה.',
    },
  },
  {
    question: {
      en: 'Does the transfer include both directions and driver waiting time?',
      ka: 'შედის თუ არა ფასში ორივე გზა და მძღოლის ადგილზე დალოდება?',
      pl: 'Czy transfer obejmuje przejazd w obie strony i oczekiwanie kierowcy?',
      uk: 'Чи входить у вартість дорога туди й назад та очікування водія?',
      he: 'האם המחיר כולל נסיעה הלוך ושוב והמתנה של הנהג?',
    },
    answer: {
      en: 'Yes. Every Mestia transfer includes pickup from your Mestia accommodation, transport to the viewpoint or trailhead, driver waiting time while you explore or hike, and return drop-off in Mestia.',
      ka: 'დიახ. ოთხივე მარშრუტი მოიცავს მესტიაში სასტუმროდან წაყვანას, მძღოლის ადგილზე დალოდებას ლაშქრობის ან დათვალიერების დროს და უკან მესტიაში დაბრუნებას.',
      pl: 'Tak. Każdy transfer obejmuje odbiór z noclegu w Mestii, dojazd na miejsce lub początek szlaku, postój kierowcy w trakcie zwiedzania lub trekkingu oraz powrót do Mestii.',
      uk: 'Так. Кожен трансфер включає посадку біля вашого житла в Местії, доїзд до оглядової точки чи старту маршруту, очікування водія під час прогулянки та повернення в Местію.',
      he: 'כן. כל הסעה כוללת איסוף ממקום הלינה במסטיה, נסיעה ליעד או לתחילת השביל, המתנת הנהג בזמן הטיול או ההליכה, ונסיעה חזרה למסטיה.',
    },
  },
  {
    question: {
      en: 'How do we confirm a pickup and pay in Mestia?',
      ka: 'როგორ ხდება ტრანსფერის დაჯავშნა და გადახდა?',
      pl: 'Jak zarezerwować termin odbioru i jak rozliczamy przejazd?',
      uk: 'Як підтвердити час виїзду та здійснити оплату?',
      he: 'איך מזמינים ומתאמים תשלום להסעה ממסטיה?',
    },
    answer: {
      en: 'Click Book via WhatsApp or Telegram to confirm your date, Mestia pickup address, and departure time with zero upfront platform fee. For mountain routes in Svaneti, cash payment in Georgian Lari (GEL) is recommended.',
      ka: 'დააჭირეთ WhatsApp ან Telegram ღილაკს და მოგვწერეთ სასურველი თარიღი, მესტიის მისამართი და გასვლის დრო — შუამავალი პლატფორმის საკომისიოს გარეშე. მთის მარშრუტებზე რეკომენდებულია ლარით (GEL) ნაღდი ანგარიშსწორება.',
      pl: 'Kliknij przycisk WhatsApp lub Telegram, aby potwierdzić datę, adres w Mestii oraz godzinę wyjazdu bez żadnych opłat pośredników. W górach Swanetii najwygodniejsza jest płatność gotówką w gruzińskich lari (GEL).',
      uk: 'Натисніть кнопку WhatsApp або Telegram і вкажіть дату, адресу в Местії та бажаний час виїзду — без комісій посередників. Для гірських поїздок у Сванетії рекомендуємо готівку в ларі (GEL).',
      he: 'לחצו על כפתור WhatsApp או Telegram כדי לתאם תאריך, כתובת איסוף במסטיה ושעת יציאה ללא עמלות תיווך. באזורי ההרים של סוואנתי מומלץ לשלם במזומן בלארי גאורגי (GEL).',
    },
  },
  {
    question: {
      en: 'Can you arrange 6+ passengers or transfers from Batumi, Kutaisi, or Tbilisi to Mestia?',
      ka: 'შესაძლებელია თუ არა 6+ კაციანი ჯგუფის ან ბათუმი/ქუთაისი/თბილისი–მესტიის ტრანსფერი?',
      pl: 'Czy organizujecie przejazdy dla 6+ osób lub z Batumi, Kutaisi i Tbilisi do Mestii?',
      uk: 'Чи можна замовити авто для 6+ гостей або трансфер з Батумі, Кутаїсі чи Тбілісі до Местії?',
      he: 'האם ניתן לתאם הסעה ל-6+ נוסעים או מבטומי, כותאיסי וטביליסי למסטיה?',
    },
    answer: {
      en: 'Yes. For groups of 6 or more guests we dispatch two 4x4 vehicles or a mountain minibus, and we also operate private transfers connecting Batumi, Kutaisi Airport, and Tbilisi with Upper Svaneti.',
      ka: 'დიახ. 6 ან მეტი მგზავრისთვის ვუზრუნველყოფთ ორ 4x4 მანქანას ან სამთო მიკროავტობუსს, ასევე ვასრულებთ კერძო ტრანსფერებს ბათუმიდან, ქუთაისიდან და თბილისიდან მესტიის მიმართულებით.',
      pl: 'Tak. Dla grup 6+ podstawiamy dwa auta 4x4 lub górskiego busa, a także realizujemy prywatne transfery z Batumi, lotniska w Kutaisi i Tbilisi do Górnej Swanetii.',
      uk: 'Так. Для груп від 6 гостей ми подаємо два позашляховики 4x4 або гірський мікроавтобус, а також організовуємо трансфери з Батумі, Кутаїсі та Тбілісі до Местії.',
      he: 'כן. לקבוצות של 6 נוסעים ומעלה אנו מתאמים שני רכבי 4x4 או מיניבוס הרים, וכן הסעות פרטיות מבטומי, מנמל התעופה כותאיסי ומטביליסי למסטיה.',
    },
  },
];

export function formatApproxCurrency(priceGel: number) {
  const eur = Math.round(priceGel / SITE.currencyRates.GEL.rate);
  const usd = Math.round(eur * SITE.currencyRates.USD.rate);
  const perPaxGel = Math.round(priceGel / 5);
  return { eur, usd, perPaxGel };
}
