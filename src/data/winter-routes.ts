import type { Lang } from '../lib/i18n';

export type LocalizedText = Record<Lang, string>;

export interface MapStop {
  id: string;
  order: number;
  lat: number;
  lng: number;
  showOnMiniMap?: boolean;
  thumb?: string;
  name: LocalizedText;
  dayBadge: LocalizedText;
  detail: LocalizedText;
}

export interface RouteLegNode {
  city: LocalizedText;
  sub: LocalizedText;
}

export interface WinterMapRoute {
  slug: string;
  tabLabel: LocalizedText;
  stats: LocalizedText[];
  legs: RouteLegNode[];
  driveBadge: LocalizedText;
  driveMidpoint: [number, number];
  /** Realistic highway/mountain road polyline coordinates [lat, lng] */
  polyline: [number, number][];
  stops: MapStop[];
  googleMapsUrl: string;
  tourHref: string;
}

export const WINTER_MAP_ROUTES: WinterMapRoute[] = [
  {
    slug: 'goderdzi-green-lake-snowshoe-3-day',
    tabLabel: {
      en: 'Goderdzi & Green Lake (3d)',
      ka: 'გოდერძი და მწვანე ტბა (3 დღე)',
      pl: 'Goderdzi i Zielone Jezioro (3 dni)',
      uk: 'Годердзі та Зелене озеро (3 дн.)',
      he: 'גודרדזי והאגם הירוק (3 ימים)',
      ar: 'غوديردزي والبحيرة الخضراء (3 أيام)',
    },
    stats: [
      {
        en: '3 days / 2 nights',
        ka: '3 დღე / 2 ღამე',
        pl: '3 dni / 2 noce',
        uk: '3 дні / 2 ночі',
        he: '3 ימים / 2 לילות',
        ar: '3 أيام / ليلتان',
      },
      {
        en: 'Batumi · Khulo · Goderdzi · Green Lake',
        ka: 'ბათუმი · ხულო · გოდერძი · მწვანე ტბა',
        pl: 'Batumi · Chulo · Goderdzi · Zielone Jezioro',
        uk: 'Батумі · Хуло · Годердзі · Зелене озеро',
        he: 'בטומי · חולו · גודרדזי · האגם הירוק',
        ar: 'باتومي · خولو · غوديردزي · البحيرة الخضراء',
      },
      {
        en: 'Snowshoeing · Max 8 Guests',
        ka: 'თოვლის ფეხსაცმელები · მაქს. 8 სტუმარი',
        pl: 'Rakiety śnieżne · Maks. 8 osób',
        uk: 'Снігоступи · Макс. 8 гостей',
        he: 'סנדלי שלג · עד 8 מטיילים',
        ar: 'المشي على الثلج · حد أقصى 8 ضيوف',
      },
      {
        en: '4x4 & Gear Included',
        ka: '4x4 და აღჭურვილობა შედის',
        pl: '4x4 i sprzęt w cenie',
        uk: '4x4 та спорядження у ціні',
        he: '4x4 וציוד שלג כלולים',
        ar: 'دفع رباعي 4x4 والمعدات مشمولة',
      },
    ],
    legs: [
      {
        city: { en: 'Batumi', ka: 'ბათუმი', pl: 'Batumi', uk: 'Батумі', he: 'בטומי', ar: 'باتومي' },
        sub: { en: 'Day 1 · 4x4 Start', ka: 'დღე 1 · გასვლა 4x4', pl: 'Dzień 1 · Start 4x4', uk: 'День 1 · Виїзд 4x4', he: 'יום 1 · יציאה 4x4', ar: 'اليوم 1 · انطلاق 4x4' },
      },
      {
        city: { en: 'Goderdzi & Green Lake', ka: 'გოდერძი და მწვანე ტბა', pl: 'Goderdzi i Zielone Jezioro', uk: 'Годердзі й Зелене озеро', he: 'גודרדזי והאגם הירוק', ar: 'غوديردزي والبحيرة الخضراء' },
        sub: { en: 'Days 1–3 · 2 Nights', ka: 'დღე 1–3 · 2 ღამე', pl: 'Dni 1–3 · 2 noce', uk: 'Дні 1–3 · 2 ночі', he: 'ימים 1–3 · 2 לילות', ar: 'الأيام 1–3 · ليلتان' },
      },
      {
        city: { en: 'Batumi', ka: 'ბათუმი', pl: 'Batumi', uk: 'Батумі', he: 'בטומי', ar: 'باتومي' },
        sub: { en: 'Day 3 · Coast Return', ka: 'დღე 3 · ზღვისპირეთი', pl: 'Dzień 3 · Powrót', uk: 'День 3 · Повернення', he: 'יום 3 · חזרה לחוף', ar: 'اليوم 3 · العودة للساحل' },
      },
    ],
    driveBadge: {
      en: '~3.5h · 110 km',
      ka: '~3.5 სთ · 110 კმ',
      pl: '~3,5 godz. · 110 km',
      uk: '~3,5 год · 110 км',
      he: '~3.5 שע׳ · 110 ק״מ',
      ar: '~3.5 س · 110 كم',
    },
    driveMidpoint: [41.64, 42.15],
    polyline: [
      [41.6461, 41.6405], // Batumi
      [41.5997, 41.9389], // Keda
      [41.6227, 42.1869], // Shuakhevi
      [41.6442, 42.3046], // Khulo
      [41.6336, 42.5186], // Goderdzi Pass / Resort
      [41.6789, 42.4958], // Frozen Green Lake (Mtsvane Tba)
      [41.6242, 42.5481], // Beshumi / Zanka Ridge
    ],
    stops: [
      {
        id: 'batumi-start',
        order: 1,
        lat: 41.6461,
        lng: 41.6405,
        showOnMiniMap: true,
        thumb: '/images/batumi-walk.webp',
        name: { en: 'Batumi (Black Sea)', ka: 'ბათუმი (შავი ზღვა)', pl: 'Batumi (Morze Czarne)', uk: 'Батумі (Чорне море)', he: 'בטומי (הים השחור)', ar: 'باتومي (البحر الأسود)' },
        dayBadge: { en: 'Day 1 & Day 3', ka: 'დღე 1 და 3', pl: 'Dzień 1 i 3', uk: 'День 1 і 3', he: 'יום 1 ו-3', ar: 'اليوم 1 و3' },
        detail: {
          en: 'Mild Black Sea departure & return hub (direct pickup from Kutaisi Airport also available).',
          ka: 'გასვლა და დაბრუნება ბათუმიდან (შესაძლებელია ტრანსფერი ქუთაისის აეროპორტიდანაც).',
          pl: 'Wyjazd i powrót z nadmorskiego Batumi (możliwy również odbiór z lotniska w Kutaisi).',
          uk: 'Виїзд і повернення до Батумі (можливий також трансфер з аеропорту Кутаїсі).',
          he: 'נקודת יציאה וחזרה בבטומי (אפשרות לאיסוף ישיר גם מנמל התעופה כותאיסי).',
          ar: 'نقطة الانطلاق والعودة في باتومي المعتدلة على البحر الأسود (يتوفر أيضاً الاستقبال المباشر من مطار كوتايسي).',
        },
      },
      {
        id: 'khulo-gorge',
        order: 2,
        lat: 41.6442,
        lng: 42.3046,
        showOnMiniMap: false,
        name: { en: 'Khulo & Adjaristskali Gorge', ka: 'ხულო და აჭარისწყლის ხეობა', pl: 'Chulo i wąwóz Adżarisckali', uk: 'Хуло та ущелина Аджарісцкалі', he: 'חולו וערוץ אג׳ריסצקלי', ar: 'خولو ومضيق أجاريس تسكالي' },
        dayBadge: { en: 'Day 1 · Scenic Ascent', ka: 'დღე 1 · პანორამული გზა', pl: 'Dzień 1 · Podjazd', uk: 'День 1 · Підйом', he: 'יום 1 · עלייה נופית', ar: 'اليوم 1 · صعود بانورامي' },
        detail: {
          en: '4x4 climb through misty subtropical river gorges into snow-draped Upper Adjara.',
          ka: '4x4 ასვლა სუბტროპიკული ხეობიდან უხვთოვლიან მაღალმთიან აჭარაში.',
          pl: 'Wjazd 4x4 z zielonych dolin w głęboko zaśnieżone góry Górnej Adżarii.',
          uk: 'Підйом на 4x4 із субтропічної ущелини у засніжену високогірну Аджарію.',
          he: 'עלייה ברכב 4x4 מעמק סובטרופי אל ההרים המושלגים של אג׳רה העליונה.',
          ar: 'صعود بسيارة 4x4 عبر الوديان النهرية الضبابية إلى جبال أجاريا العليا المغطاة بالثلوج.',
        },
      },
      {
        id: 'goderdzi-pass',
        order: 2,
        lat: 41.6336,
        lng: 42.5186,
        showOnMiniMap: true,
        thumb: '/images/goderdzi-snowshoe-hero.webp',
        name: { en: 'Goderdzi Pass (2,025 m)', ka: 'გოდერძის უღელტეხილი (2,025 მ)', pl: 'Przełęcz Goderdzi (2 025 m)', uk: 'Перевал Годердзі (2 025 м)', he: 'מעבר גודרדזי (2,025 מ׳)', ar: 'ممر غوديردزي (2,025 م)' },
        dayBadge: { en: 'Days 1–3 · 2 Nights Base', ka: 'დღე 1–3 · 2 ღამე ბაზა', pl: 'Dni 1–3 · Baza 2 noce', uk: 'Дні 1–3 · База 2 ночі', he: 'ימים 1–3 · 2 לילות', ar: 'الأيام 1–3 · ليلتان' },
        detail: {
          en: 'Heated mountain guesthouse base, intro evergreen forest snowshoe walk, and Adjarian dinners.',
          ka: 'თბილი მთის საოჯახო სასტუმრო, პირველი დღის ტყის მარშრუტი და აჭარული ვახშამი.',
          pl: 'Ciepły pensjonat w górach, rozgrzewkowy marsz w lesie jodłowym i kolacje adżarskie.',
          uk: 'Теплий гірський гестхаус, вступна прогулянка смерековим лісом та аджарські вечері.',
          he: 'בית הארחה מחומם בהרים, הליכת היכרות ביער אשוחים וארוחות ערב מקומיות.',
          ar: 'قاعدة إقامة في بيت ضيافة جبلي دافئ، وجولة تمهيدية بأحذية الثلج في الغابة دائمة الخضرة مع عشاء أجاري تقليدي.',
        },
      },
      {
        id: 'frozen-green-lake',
        order: 3,
        lat: 41.6789,
        lng: 42.4958,
        showOnMiniMap: true,
        thumb: '/images/goderdzi-green-lake-sign.webp',
        name: { en: 'Frozen Green Lake (2,058 m)', ka: 'გაყინული მწვანე ტბა (2,058 მ)', pl: 'Zamarznięte Zielone Jezioro (2 058 m)', uk: 'Замерзле Зелене озеро (2 058 м)', he: 'האגם הירוק הקפוא (2,058 מ׳)', ar: 'البحيرة الخضراء المتجمدة (2,058 م)' },
        dayBadge: { en: 'Day 2 · 4–5h Snowshoe', ka: 'დღე 2 · 4–5 სთ ლაშქრობა', pl: 'Dzień 2 · 4–5 godz.', uk: 'День 2 · 4–5 год', he: 'יום 2 · 4–5 שע׳ שלג', ar: 'اليوم 2 · 4–5 س ثلج' },
        detail: {
          en: 'Signature 6.4 km winter trail past snow-buried wooden yayla huts to the frozen subalpine lake.',
          ka: 'მთავარი ზამთრის მარშრუტი (6.4 კმ ცალმხრივად) დათოვლილი იაილების გავლით გაყინულ მწვანე ტბამდე.',
          pl: 'Flagowy szlak 6,4 km przez zasypane śniegiem drewniane pasterskie wioski nad zamarznięte jezioro.',
          uk: 'Головний 6,4-км маршрут крізь засніжені деревʼяні яйли до замерзлого альпійського озера.',
          he: 'מסלול הדגל (6.4 ק״מ לכיוון) דרך בתי עץ מושלגים אל האגם האלפיני הקפוא.',
          ar: 'المسار الشتوي الرئيسي (6.4 كم) مروراً بأكواخ يايا الخشبية المكسوة بالثلوج نحو البحيرة الألبية المتجمدة.',
        },
      },
      {
        id: 'beshumi-ridge',
        order: 4,
        lat: 41.6242,
        lng: 42.5481,
        showOnMiniMap: false,
        thumb: '/images/goderdzi-ridge-panorama.webp',
        name: { en: 'Zanka Ridge & Beshumi Forest', ka: 'ზანკას ქედი და ბეშუმის ტყე', pl: 'Grzbiet Zanka i las Beszumi', uk: 'Хребет Занка та ліс Бешумі', he: 'רכס זנקה ויער בשומי', ar: 'قمة زانكا وغابة بيشومي' },
        dayBadge: { en: 'Day 3 · 3–4h Panorama', ka: 'დღე 3 · 3–4 სთ პანორამა', pl: 'Dzień 3 · 3–4 godz.', uk: 'День 3 · 3–4 год', he: 'יום 3 · 3–4 שע׳ פנורמה', ar: 'اليوم 3 · 3–4 س إطلالات' },
        detail: {
          en: 'Morning snowshoe ridge panoramas (up to ~2,360 m) or quiet Beshumi fir trails before descending to Batumi.',
          ka: 'დილის პანორამული გასვლა ზანკას ქედზე (~2,360 მ) ან ბეშუმის წიწვოვან ტყეში ბათუმში დაბრუნებამდე.',
          pl: 'Poranna panorama z grzbietu Zanka (~2 360 m) lub ciche lasy Beszumi przed zjazdem do Batumi.',
          uk: 'Ранковий панорамний маршрут на хребті Занка (~2 360 м) або ліси Бешумі перед поверненням.',
          he: 'הליכת שלג פנורמית בבוקר ברכס זנקה (~2,360 מ׳) או ביערות בשומי לפני הירידה לבטומי.',
          ar: 'جولة صباحية بأحذية الثلج على قمة زانكا (~2,360 م) أو مسارات التنوب الهادئة في بيشومي قبل النزول إلى باتومي.',
        },
      },
    ],
    googleMapsUrl:
      'https://www.google.com/maps/dir/Batumi,+Georgia/Khulo,+Georgia/Goderdzi+Ski+Resort/Green+Lake,+Adjara,+Georgia/',
    tourHref: '/tours/goderdzi-green-lake-snowshoe-3-day/',
  },
  {
    slug: 'mestia-svaneti-winter-adventure',
    tabLabel: {
      en: '8-Day Mestia & Svaneti',
      ka: 'მესტია და სვანეთი · 8 დღე',
      pl: 'Mestia i Swanetia · 8 dni',
      uk: 'Местія і Сванетія · 8 днів',
      he: 'מסטיה וסוואנתי · 8 ימים',
      ar: 'ميستيا وسفانيتي · 8 أيام',
    },
    stats: [
      {
        en: '8 days / 7 nights',
        ka: '8 დღე / 7 ღამე',
        pl: '8 dni / 7 nocy',
        uk: '8 днів / 7 ночей',
        he: '8 ימים / 7 לילות',
        ar: '8 أيام / 7 ليالٍ',
      },
      {
        en: 'Mestia · Hatsvali · Tetnuldi · Ushguli',
        ka: 'მესტია · ჰაწვალი · თეთნულდი · უშგული',
        pl: 'Mestia · Hatsvali · Tetnuldi · Uszguli',
        uk: 'Местія · Хацвалі · Тетнулді · Ушгулі',
        he: 'מסטיה · הצוואלי · תתנולדי · אושגולי',
        ar: 'ميستيا · هاتسفالي · تيتنولدي · أوشغولي',
      },
      {
        en: 'Ski, Snowshoe & Culture',
        ka: 'სრიალი, თოვლი და კულტურა',
        pl: 'Narty, rakiety i kultura',
        uk: 'Лижі, снігоступи й культура',
        he: 'סקי, שלג ותרבות',
        ar: 'تزلج ومشي على الثلج وثقافة',
      },
      {
        en: 'Winter 4x4 Transfers',
        ka: 'ზამთრის 4x4 ტრანსფერი',
        pl: 'Zimowe transfery 4x4',
        uk: 'Зимові 4x4 трансфери',
        he: 'הסעות 4x4 חורפיות',
        ar: 'تنقلات شتوية 4x4',
      },
    ],
    legs: [
      {
        city: { en: 'Tbilisi', ka: 'თბილისი', pl: 'Tbilisi', uk: 'Тбілісі', he: 'טביליסי', ar: 'تبليسي' },
        sub: { en: 'Day 1 · Start', ka: 'დღე 1 · გასვლა', pl: 'Dzień 1 · Start', uk: 'День 1 · Старт', he: 'יום 1 · יציאה', ar: 'اليوم 1 · البداية' },
      },
      {
        city: { en: 'Mestia & Svaneti', ka: 'მესტია და სვანეთი', pl: 'Mestia i Swanetia', uk: 'Местія і Сванетія', he: 'מסטיה וסוואנתי', ar: 'ميستيا وسفانيتي' },
        sub: { en: 'Days 1–8 · 7 Nights', ka: 'დღე 1–8 · 7 ღამე', pl: 'Dni 1–8 · 7 nocy', uk: 'Дні 1–8 · 7 ночей', he: 'ימים 1–8 · 7 לילות', ar: 'الأيام 1–8 · 7 ليالٍ' },
      },
      {
        city: { en: 'Tbilisi', ka: 'თბილისი', pl: 'Tbilisi', uk: 'Тбілісі', he: 'טביליסי', ar: 'تبليسي' },
        sub: { en: 'Day 8 · Return', ka: 'დღე 8 · დაბრუნება', pl: 'Dzień 8 · Powrót', uk: 'День 8 · Повернення', he: 'יום 8 · חזרה', ar: 'اليوم 8 · العودة' },
      },
    ],
    driveBadge: {
      en: '~8h · 475 km',
      ka: '~8 სთ · 475 კმ',
      pl: '~8 godz. · 475 km',
      uk: '~8 год · 475 км',
      he: '~8 שע׳ · 475 ק״מ',
      ar: '~8 س · 475 كم',
    },
    driveMidpoint: [42.22, 42.68],
    polyline: [
      [41.7151, 44.8271], // Tbilisi
      [41.9842, 44.1158], // Gori
      [42.0886, 43.3819], // Rikoti Pass
      [42.169, 42.98], // Zestaponi
      [42.2679, 42.6946], // Kutaisi
      [42.2696, 42.2089], // Senaki
      [42.5088, 41.8709], // Zugdidi
      [42.759, 42.032], // Jvari / Enguri Dam
      [42.971, 42.452], // Khaishi / Enguri Gorge
      [43.0444, 42.7266], // Mestia
      [43.0256, 42.7428], // Hatsvali
      [43.0325, 42.8886], // Tetnuldi
      [42.9175, 43.0156], // Ushguli
    ],
    stops: [
      {
        id: 'tbilisi',
        order: 1,
        lat: 41.7151,
        lng: 44.8271,
        showOnMiniMap: true,
        thumb: '/images/batumi-walk.webp',
        name: { en: 'Tbilisi', ka: 'თბილისი', pl: 'Tbilisi', uk: 'Тбілісі', he: 'טביליסי', ar: 'تبليسي' },
        dayBadge: { en: 'Day 1 & Day 8', ka: 'დღე 1 და 8', pl: 'Dzień 1 i 8', uk: 'День 1 і 8', he: 'יום 1 ו-8', ar: 'اليوم 1 و8' },
        detail: {
          en: 'Round-trip winter departure & return hub (adjustable to Kutaisi or Batumi).',
          ka: 'გასვლისა და დაბრუნების წერტილი (შესაძლებელია მორგება ქუთაისიდან ან ბათუმიდან).',
          pl: 'Punkt wyjazdu i powrotu (możliwość startu z Kutaisi lub Batumi).',
          uk: 'Точка виїзду й повернення (можливий старт із Кутаїсі чи Батумі).',
          he: 'נקודת יציאה וחזרה (ניתן להתאים יציאה מכותאיסי או מבטומי).',
          ar: 'نقطة الانطلاق والعودة الشتوية (يمكن تعديلها إلى كوتايسي أو باتومي).',
        },
      },
      {
        id: 'zugdidi-enguri',
        order: 2,
        lat: 42.5088,
        lng: 41.8709,
        showOnMiniMap: false,
        name: { en: 'Zugdidi & Enguri Gorge', ka: 'ზუგდიდი და ენგურის ხეობა', pl: 'Zugdidi i przełom Inguri', uk: 'Зугдіді та ущелина Інгурі', he: 'זוגדידי וערוץ האנגורי', ar: 'زوغديدي ومضيق إنغوري' },
        dayBadge: { en: 'Day 1 · Scenic Drive', ka: 'დღე 1 · გზა', pl: 'Dzień 1 · Trasa', uk: 'День 1 · Дорога', he: 'יום 1 · דרך נופית', ar: 'اليوم 1 · طريق جبلي خلاب' },
        detail: {
          en: 'Scenic ascent into Upper Svaneti past Enguri Reservoir and snow-draped gorges.',
          ka: 'პანორამული ასვლა ზემო სვანეთში ენგურჰესისა და დათოვლილი ხეობების გავლით.',
          pl: 'Malowniczy podjazd do Górnej Swanetii wzdłuż zapory i przełomu rzeki Inguri.',
          uk: 'Мальовничий підйом у Верхню Сванетію повз Інгурське водосховище.',
          he: 'עלייה נופית לסוואנתי העליונה לאורך סכר וערוץ האנגורי.',
          ar: 'صعود بانورامي نحو سفانيتي العليا بمحاذاة سد إنغوري والوديان المكسوة بالثلوج.',
        },
      },
      {
        id: 'mestia',
        order: 2,
        lat: 43.0444,
        lng: 42.7266,
        showOnMiniMap: true,
        thumb: '/images/mestia-svaneti.webp',
        name: { en: 'Mestia (1,500 m)', ka: 'მესტია (1,500 მ)', pl: 'Mestia (1 500 m)', uk: 'Местія (1 500 м)', he: 'מסטיה (1,500 מ׳)', ar: 'ميستيا (1,500 م)' },
        dayBadge: { en: 'Days 1–8 · 7 Nights Base', ka: 'დღე 1–8 · 7 ღამე ბაზა', pl: 'Dni 1–8 · Baza 7 nocy', uk: 'Дні 1–8 · База 7 ночей', he: 'ימים 1–8 · 7 לילות', ar: 'الأيام 1–8 · 7 ليالٍ' },
        detail: {
          en: '7-night mountain base among illuminated medieval Svan towers, museum & Svanetian dining.',
          ka: '7-ღამიანი ბაზა მესტიაში სვანური კოშკების, მუზეუმისა და ტრადიციული კულინარიის გარემოში.',
          pl: '7-noclegowa baza wśród średniowiecznych wież obronnych, muzeum i kuchni swańskiej.',
          uk: '7-нічна база серед освітлених сванських веж, музею та традиційної кухні.',
          he: 'בסיס לינה ל-7 לילות בין מגדלי האבן של מסטיה, המוזיאון והמטבח הסוואני.',
          ar: 'إقامة جبلية لـ 7 ليالٍ وسط أبراج سفانيتي المضاءة ليلاً والمتحف والمطبخ السوفاني.',
        },
      },
      {
        id: 'hatsvali-tetnuldi',
        order: 3,
        lat: 43.0325,
        lng: 42.8886,
        showOnMiniMap: false,
        name: { en: 'Hatsvali & Tetnuldi Slopes', ka: 'ჰაწვალი და თეთნულდი', pl: 'Stoki Hatsvali i Tetnuldi', uk: 'Хацвалі й Тетнулді', he: 'אתרי הצוואלי ותתנולדי', ar: 'منحدرات هاتسفالي وتيتنولدي' },
        dayBadge: { en: 'Days 2, 3 & 6 · Ski & Snow', ka: 'დღე 2, 3 და 6 · სრიალი', pl: 'Dni 2, 3 i 6 · Narty', uk: 'Дні 2, 3 і 6 · Катання', he: 'ימים 2, 3 ו-6 · סקי', ar: 'الأيام 2 و3 و6 · تزلج' },
        detail: {
          en: 'Zuruldi Ridge panoramic runs above Mestia and wide alpine powder slopes up to 3,160 m at Tetnuldi.',
          ka: 'ზურულდის ქედის ხედები ჰაწვალზე და თეთნულდის ფართო ალპური ტრასები (3,160 მ-მდე).',
          pl: 'Panoramiczne trasy z grzbietu Zuruldi oraz szerokie alpejskie stoki Tetnuldi do 3 160 m.',
          uk: 'Панорамні траси Хацвалі та широкі альпійські схили Тетнулді до 3 160 м.',
          he: 'מסלולי גלישה פנורמיים בהצוואלי ומדרונות אלפיניים רחבים בתתנולדי עד 3,160 מ׳.',
          ar: 'مسارات تزلج بانورامية من قمة زورولدي فوق ميستيا ومنحدرات الثلج الألبية الواسعة في تيتنولدي حتى ارتفاع 3,160 م.',
        },
      },
      {
        id: 'ushguli',
        order: 3,
        lat: 42.9175,
        lng: 43.0156,
        showOnMiniMap: false,
        name: { en: 'Ushguli (2,100 m)', ka: 'უშგული (2,100 მ)', pl: 'Uszguli (2 100 m)', uk: 'Ушгулі (2 100 м)', he: 'אושגולי (2,100 מ׳)', ar: 'أوشغولي (2,100 م)' },
        dayBadge: { en: 'Day 5 · 4x4 UNESCO', ka: 'დღე 5 · 4x4 უშგული', pl: 'Dzień 5 · 4x4 UNESCO', uk: 'День 5 · 4x4 UNESCO', he: 'יום 5 · 4x4 אונסק״ו', ar: 'اليوم 5 · 4x4 اليونسكو' },
        detail: {
          en: '4x4 winter adventure day to UNESCO-listed Ushguli village beneath Mt. Shkhara (5,193 m).',
          ka: '4x4 სათავგადასავლო გასვლა იუნესკოს უშგულის თემში შხარას (5,193 მ) ძირას.',
          pl: 'Zimowa wyprawa 4x4 do wioski UNESCO Uszguli u stóp góry Szchara (5 193 m).',
          uk: 'Зимова 4x4-екскурсія до високогірного села Ушгулі біля підніжжя Шхари (5 193 м).',
          he: 'יום הרפתקה ברכב 4x4 לכפר המורשת אושגולי למרגלות הר שחארה (5,193 מ׳).',
          ar: 'رحلة مغامرة شتوية بسيارة 4x4 إلى قرية أوشغولي المدرجة في اليونسكو عند سفح جبل شخارا (5,193 م).',
        },
      },
    ],
    googleMapsUrl:
      'https://www.google.com/maps/dir/Tbilisi,+Georgia/Zugdidi,+Georgia/Mestia,+Georgia/Tetnuldi+Ski+Resort/Ushguli,+Georgia/',
    tourHref: '/tours/mestia-svaneti-winter-adventure/',
  },
  {
    slug: 'snowshoe-tour-in-georgia',
    tabLabel: {
      en: 'Snowshoe Georgia (1–6d)',
      ka: 'თოვლის ფეხსაცმელები (1–6 დღე)',
      pl: 'Rakiety śnieżne (1–6 dni)',
      uk: 'Снігоступи Грузія (1–6 дн.)',
      he: 'סנדלי שלג בגאורגיה (1–6 ימים)',
      ar: 'أحذية الثلج في جورجيا (1–6 أيام)',
    },
    stats: [
      {
        en: '1–6 days flexible',
        ka: '1–6 დღე მოქნილი',
        pl: '1–6 dni elastycznie',
        uk: '1–6 днів гнучко',
        he: '1–6 ימים גמיש',
        ar: '1–6 أيام بمرونة',
      },
      {
        en: 'Goderdzi · Bakuriani · Kazbegi · Mestia',
        ka: 'გოდერძი · ბაკურიანი · ყაზბეგი · მესტია',
        pl: 'Goderdzi · Bakuriani · Kazbegi · Mestia',
        uk: 'Годердзі · Бакуріані · Казбегі · Местія',
        he: 'גודרדזי · בקוריאני · קזבגי · מסטיה',
        ar: 'غوديردزي · باكورياني · كازبيجي · ميستيا',
      },
      {
        en: 'Easy–Moderate Walking',
        ka: 'მარტივი–საშუალო სირთულე',
        pl: 'Łatwy–Umiarkowany',
        uk: 'Легкий–Помірний темп',
        he: 'הליכה קלה–בינונית',
        ar: 'مشي سهل إلى متوسط',
      },
      {
        en: 'Snowshoes + 4x4 Included',
        ka: 'აღჭურვილობა + 4x4 შედის',
        pl: 'Rakiety + 4x4 w cenie',
        uk: 'Снігоступи + 4x4 у ціні',
        he: 'סנדלי שלג + 4x4 כלול',
        ar: 'أحذية الثلج + 4x4 مشمولة',
      },
    ],
    legs: [
      {
        city: { en: 'Batumi / Goderdzi', ka: 'ბათუმი / გოდერძი', pl: 'Batumi / Goderdzi', uk: 'Батумі / Годердзі', he: 'בטומי / גודרדזי', ar: 'باتومي / غوديردزي' },
        sub: { en: 'Days 1–2 · Adjara', ka: 'დღე 1–2 · აჭარა', pl: 'Dni 1–2 · Adżaria', uk: 'Дні 1–2 · Аджарія', he: 'ימים 1–2 · אג׳רה', ar: 'الأيام 1–2 · أجاريا' },
      },
      {
        city: { en: 'Bakuriani & Kazbegi', ka: 'ბაკურიანი და ყაზბეგი', pl: 'Bakuriani i Kazbegi', uk: 'Бакуріані й Казбегі', he: 'בקוריאני וקזבגי', ar: 'باكورياني وكازبيجي' },
        sub: { en: 'Days 3–4 · Caucasus', ka: 'დღე 3–4 · კავკასიონი', pl: 'Dni 3–4 · Kaukaz', uk: 'Дні 3–4 · Кавказ', he: 'ימים 3–4 · הקווקז', ar: 'الأيام 3–4 · القوقاز' },
      },
      {
        city: { en: 'Mestia (Svaneti)', ka: 'მესტია (სვანეთი)', pl: 'Mestia (Swanetia)', uk: 'Местія (Сванетія)', he: 'מסטיה (סוואנתי)', ar: 'ميستيا (سفانيتي)' },
        sub: { en: 'Days 5–6 · Finale', ka: 'დღე 5–6 · ფინალი', pl: 'Dni 5–6 · Finał', uk: 'Дні 5–6 · Фінал', he: 'ימים 5–6 · סיום', ar: 'الأيام 5–6 · الختام' },
      },
    ],
    driveBadge: {
      en: '4 Snow Regions',
      ka: '4 ზამთრის რეგიონი',
      pl: '4 regiony zimowe',
      uk: '4 сніжні регіони',
      he: '4 אזורי שלג',
      ar: '4 مناطق ثلجية',
    },
    driveMidpoint: [42.1, 43.45],
    polyline: [
      [41.6461, 41.6405], // Batumi
      [41.6336, 42.5186], // Goderdzi Pass
      [41.7497, 43.5325], // Bakuriani
      [41.7151, 44.8271], // Tbilisi
      [42.6591, 44.643], // Stepantsminda / Kazbegi
      [42.2679, 42.6946], // Kutaisi connector
      [43.0444, 42.7266], // Mestia
    ],
    stops: [
      {
        id: 'goderdzi',
        order: 1,
        lat: 41.6336,
        lng: 42.5186,
        showOnMiniMap: true,
        name: { en: 'Goderdzi Pass', ka: 'გოდერძის უღელტეხილი', pl: 'Przełęcz Goderdzi', uk: 'Перевал Годердзі', he: 'מעבר גודרדזי', ar: 'ممر غوديردزي' },
        dayBadge: { en: 'Day 2 · 1-Day Option', ka: 'დღე 2 · 1-დღიანი ვერსიაც', pl: 'Dzień 2 · Opcja 1-dniowa', uk: 'День 2 · Доступно на 1 день', he: 'יום 2 · זמין ליום אחד', ar: 'اليوم 2 · خيار يوم واحد' },
        detail: {
          en: 'Deep snow-draped evergreen fir and beech forests in Upper Adjara (~2,000 m).',
          ka: 'უხვთოვლიანი წიწვოვანი ტყეები და ქედები მაღალმთიან აჭარაში (~2,000 მ).',
          pl: 'Głęboko ośnieżone lasy jodłowo-bukowe w Górnej Adżarii (~2 000 m).',
          uk: 'Засніжені ялицеві та букові ліси високогірної Аджарії (~2 000 м).',
          he: 'יערות אשוח מושלגים ושקטים בהרי אג׳רה (~2,000 מ׳).',
          ar: 'غابات التنوب والزان دائمة الخضرة المكسوة بالثلوج في أجاريا العليا (~2,000 م).',
        },
      },
      {
        id: 'bakuriani',
        order: 2,
        lat: 41.7497,
        lng: 43.5325,
        showOnMiniMap: true,
        name: { en: 'Bakuriani', ka: 'ბაკურიანი', pl: 'Bakuriani', uk: 'Бакуріані', he: 'בקוריאני', ar: 'باكورياني' },
        dayBadge: { en: 'Day 3 · Pine Plateau', ka: 'დღე 3 · ფიჭვნარი', pl: 'Dzień 3 · Polany', uk: 'День 3 · Смерекове плато', he: 'יום 3 · רמת אורנים', ar: 'اليوم 3 · هضبة الصنوبر' },
        detail: {
          en: 'Gentle frost-rimmed spruce meadows and snowy Lesser Caucasus loops.',
          ka: 'ბაკურიანისა და მიტარბის თოვლიანი ნაძვნარი მდელოები.',
          pl: 'Łagodne świerkowe polany wokół Bakuriani i Mitarbi.',
          uk: 'Засніжені смерекові галявини Бакуріані та Мітарбі.',
          he: 'כרי אשוח מושלגים ומסלולי שלג נוחים בבקוריאני.',
          ar: 'مروج تنوب لطيفة متجمدة وحلقات ثلجية سهلة في القوقاز الصغرى.',
        },
      },
      {
        id: 'kazbegi',
        order: 3,
        lat: 42.6591,
        lng: 44.643,
        showOnMiniMap: true,
        thumb: '/images/kazbegi-peak.webp',
        name: { en: 'Kazbegi (5,054 m)', ka: 'ყაზბეგი (5,054 მ)', pl: 'Kazbegi (5 054 m)', uk: 'Казбегі (5 054 м)', he: 'קזבגי (5,054 מ׳)', ar: 'كازبيجي (5,054 م)' },
        dayBadge: { en: 'Day 4 · Mt. Kazbek', ka: 'დღე 4 · მყინვარწვერი', pl: 'Dzień 4 · Panorama Kazbeku', uk: 'День 4 · Гора Казбек', he: 'יום 4 · הר קזבק', ar: 'اليوم 4 · جبل كازبيك' },
        detail: {
          en: 'Crisp winter ridge snowshoeing above Stepantsminda facing Mount Kazbek.',
          ka: 'ზამთრის ხედები სტეფანწმინდის თავზე მყინვარწვერის ფონზე.',
          pl: 'Zimowe grzbiety nad Stepancmindą naprzeciw szczytu Kazbek.',
          uk: 'Зимові панорами над Степанцміндою біля підніжжя Казбеку.',
          he: 'תצפיות חורף מרהיבות מעל סטפנצמינדה אל מול הר קזבק.',
          ar: 'مشي شتوي بأحذية الثلج على التلال فوق ستيبانتسميندا مقابل قمة جبل كازبيك.',
        },
      },
      {
        id: 'mestia-snowshoe',
        order: 4,
        lat: 43.0444,
        lng: 42.7266,
        showOnMiniMap: true,
        name: { en: 'Mestia', ka: 'მესტია', pl: 'Mestia', uk: 'Местія', he: 'מסטיה', ar: 'ميستيا' },
        dayBadge: { en: 'Day 5 · Upper Svaneti', ka: 'დღე 5 · ზემო სვანეთი', pl: 'Dzień 5 · Swanetia', uk: 'День 5 · Сванетія', he: 'יום 5 · סוואנתי', ar: 'اليوم 5 · سفانيتي العليا' },
        detail: {
          en: 'Koruldi foothills snowshoe traverse facing Mt. Ushba and medieval Svan watchtowers.',
          ka: 'ქორულდის მისადგომები უშბისა და სვანური კოშკების პანორამით.',
          pl: 'Przedgórze Koruldi z widokiem na Uszbę i średniowieczne wieże.',
          uk: 'Схили над Местією з краєвидами Ушби та сванських веж.',
          he: 'מסלול שלג מעל מסטיה מול הר אושבה והמגדלים העתיקים.',
          ar: 'عبور بأحذية الثلج عبر سفوح كورولدي مقابل جبل أوشبا وأبراج سفانيتي التاريخية.',
        },
      },
    ],
    googleMapsUrl:
      'https://www.google.com/maps/dir/Batumi,+Georgia/Goderdzi+Pass/Bakuriani,+Georgia/Stepantsminda,+Georgia/Mestia,+Georgia/',
    tourHref: '/tours/snowshoe-tour-in-georgia/',
  },
  {
    slug: 'svaneti-ski-touring-expedition',
    tabLabel: {
      en: 'Svaneti Ski Touring (7d)',
      ka: 'სვანეთის სკი-ტურინგი (7 დღე)',
      pl: 'Ski-Touring Swanetia (7 dni)',
      uk: 'Скі-туринг Сванетія (7 дн.)',
      he: 'סקי-טורינג סוואנתי (7 ימים)',
      ar: 'تزلج حر في سفانيتي (7 أيام)',
    },
    stats: [
      {
        en: '7 days / 6 nights',
        ka: '7 დღე / 6 ღამე',
        pl: '7 dni / 6 nocy',
        uk: '7 днів / 6 ночей',
        he: '7 ימים / 6 לילות',
        ar: '7 أيام / 6 ليالٍ',
      },
      {
        en: 'Etseri · Becho · Mestia · Tetnuldi · Ushguli',
        ka: 'ეცერი · ბეჩო · მესტია · თეთნულდი · უშგული',
        pl: 'Etseri · Becho · Mestia · Tetnuldi · Uszguli',
        uk: 'Ецері · Бечо · Местія · Тетнулді · Ушгулі',
        he: 'אצרי · בצ׳ו · מסטיה · תתנולדי · אושגולי',
        ar: 'إيتسيري · بيتشو · ميستيا · تيتنولدي · أوشغولي',
      },
      {
        en: 'Guided Backcountry',
        ka: 'გაუკვალავი თოვლი გიდით',
        pl: 'Backcountry z przewodnikiem',
        uk: 'Беккантрі з гідом',
        he: 'גלישת שטח מודרכת',
        ar: 'تزلج خارج المسارات مع مرشد',
      },
      {
        en: 'GMGA / FMGA Safety',
        ka: 'GMGA / FMGA უსაფრთხოება',
        pl: 'Bezpieczeństwo GMGA/FMGA',
        uk: 'Безпека GMGA / FMGA',
        he: 'בטיחות GMGA / FMGA',
        ar: 'معايير سلامة GMGA / FMGA',
      },
    ],
    legs: [
      {
        city: { en: 'Mestia & Hatsvali', ka: 'მესტია და ჰაწვალი', pl: 'Mestia i Hatsvali', uk: 'Местія й Хацвалі', he: 'מסטיה והצוואלי', ar: 'ميستيا وهاتسفالي' },
        sub: { en: 'Days 1–2 · Warm-Up', ka: 'დღე 1–2 · გახურება', pl: 'Dni 1–2 · Rozgrzewka', uk: 'Дні 1–2 · Старт', he: 'ימים 1–2 · חימום', ar: 'الأيام 1–2 · إحماء' },
      },
      {
        city: { en: 'Tetnuldi & Becho', ka: 'თეთნულდი და ბეჩო', pl: 'Tetnuldi i Becho', uk: 'Тетнулді й Бечо', he: 'תתנולדי ובצ׳ו', ar: 'تيتنولدي وبيتشو' },
        sub: { en: 'Days 3–4 · Powder', ka: 'დღე 3–4 · ფრირაიდი', pl: 'Dni 3–4 · Puch', uk: 'Дні 3–4 · Паудер', he: 'ימים 3–4 · פאודר', ar: 'الأيام 3–4 · ثلج باودر' },
      },
      {
        city: { en: 'Ushguli & Laila', ka: 'უშგული და ლაილა', pl: 'Uszguli i Laila', uk: 'Ушгулі й Лайла', he: 'אושגולי וליילה', ar: 'أوشغولي ولايلا' },
        sub: { en: 'Days 5–7 · Alpine', ka: 'დღე 5–7 · ალპური', pl: 'Dni 5–7 · Grań', uk: 'Дні 5–7 · Хребти', he: 'ימים 5–7 · פסגות', ar: 'الأيام 5–7 · قمم ألبية' },
      },
    ],
    driveBadge: {
      en: 'Upper Svaneti 4x4',
      ka: 'ზემო სვანეთი 4x4',
      pl: 'Górna Swanetia 4x4',
      uk: 'Верхня Сванетія 4x4',
      he: 'סוואנתי העליונה 4x4',
      ar: 'سفانيتي العليا 4x4',
    },
    driveMidpoint: [43.01, 42.83],
    polyline: [
      [43.015, 42.54], // Etseri
      [43.058, 42.635], // Becho
      [43.0444, 42.7266], // Mestia
      [43.0256, 42.7428], // Hatsvali
      [43.0325, 42.8886], // Tetnuldi
      [42.9175, 43.0156], // Ushguli / Lamaria Ridge
    ],
    stops: [
      {
        id: 'becho-etseri',
        order: 1,
        lat: 43.058,
        lng: 42.635,
        showOnMiniMap: true,
        name: { en: 'Becho & Etseri', ka: 'ბეჩო და ეცერი', pl: 'Becho i Etseri', uk: 'Бечо й Ецері', he: 'בצ׳ו ואצרי', ar: 'بيتشو وإيتسيري' },
        dayBadge: { en: 'Day 4 · Forest Lines', ka: 'დღე 4 · ტყის ფერდობები', pl: 'Dzień 4 · Leśne zjazdy', uk: 'День 4 · Лісові лінії', he: 'יום 4 · מורדות יער', ar: 'اليوم 4 · منحدرات الغابة' },
        detail: {
          en: 'Sheltered powder touring beneath the dramatic south walls of Mount Ushba.',
          ka: 'ტყის ფრირაიდ ხაზები უშბის სამხრეთ კედლების ძირას.',
          pl: 'Osłonięte trasy skiturowe pod południowymi ścianami Uszby.',
          uk: 'Захищені лісові схили біля підніжжя гори Ушба.',
          he: 'מסלולי פאודר מוגנים למרגלות מצוקי הר אושבה.',
          ar: 'جولات تزلج محمية في الثلج البكر أسفل الواجهات الجنوبية الشاهقة لجبل أوشبا.',
        },
      },
      {
        id: 'mestia-hatsvali',
        order: 2,
        lat: 43.0444,
        lng: 42.7266,
        showOnMiniMap: true,
        thumb: '/images/mestia-svaneti.webp',
        name: { en: 'Mestia & Hatsvali', ka: 'მესტია და ჰაწვალი', pl: 'Mestia i Hatsvali', uk: 'Местія й Хацвалі', he: 'מסטיה והצוואלי', ar: 'ميستيا وهاتسفالي' },
        dayBadge: { en: 'Days 1–2 · Base', ka: 'დღე 1–2 · ბაზა', pl: 'Dni 1–2 · Baza', uk: 'Дні 1–2 · База', he: 'ימים 1–2 · בסיס', ar: 'الأيام 1–2 · القاعدة' },
        detail: {
          en: 'Guesthouse base, avalanche transceiver check, and Zuruldi Ridge lift-assisted warm-up.',
          ka: 'ბაზა მესტიაში, ზვავსაწინააღმდეგო შემოწმება და ზურულდის ქედი.',
          pl: 'Baza w Mestii, kontrola lawinowa i rozgrzewka na grzbiecie Zuruldi.',
          uk: 'База в Местії, лавинний інструктаж і розминка на Зурулді.',
          he: 'בסיס במסטיה, תדריך בטיחות שלגים וגלישת חימום ברכס זורולדי.',
          ar: 'إقامة في بيت ضيافة، وفحص أجهزة الأمان من الانهيارات الثلجية، وإحماء عبر مصاعد زورولدي.',
        },
      },
      {
        id: 'tetnuldi-bowls',
        order: 3,
        lat: 43.0325,
        lng: 42.8886,
        showOnMiniMap: true,
        name: { en: 'Tetnuldi (3,160 m)', ka: 'თეთნულდი (3,160 მ)', pl: 'Tetnuldi (3 160 m)', uk: 'Тетнулді (3 160 м)', he: 'תתנולדי (3,160 מ׳)', ar: 'تيتنولدي (3,160 م)' },
        dayBadge: { en: 'Day 3 · High Bowls', ka: 'დღე 3 · ალპური ზონა', pl: 'Dzień 3 · Kotle alpejskie', uk: 'День 3 · Альпійські чаші', he: 'יום 3 · אגנים אלפיניים', ar: 'اليوم 3 · الأحواض العالية' },
        detail: {
          en: 'High alpine backcountry bowls and long untracked descents from ~3,160 m.',
          ka: 'მაღალმთიანი გაუკვალავი ფერდობები და გრძელი დაშვებები ~3,160 მ-დან.',
          pl: 'Wysokogórskie kotły puchowe i długie zjazdy z wysokości ~3 160 m.',
          uk: 'Високогірні цілинні схили та довгі спуски з ~3 160 м.',
          he: 'אגני פאודר גבוהים וירידות ארוכות מגובה 3,160 מ׳.',
          ar: 'أحواض ألبية مرتفعة ومنحدرات طويلة غير مطروقة للتزلج من ارتفاع ~3,160 م.',
        },
      },
      {
        id: 'ushguli-lamaria',
        order: 4,
        lat: 42.9175,
        lng: 43.0156,
        showOnMiniMap: true,
        name: { en: 'Ushguli & Lamaria', ka: 'უშგული და ლამარია', pl: 'Uszguli i Lamaria', uk: 'Ушгулі й Ламарія', he: 'אושגולי ולמריה', ar: 'أوشغولي ولاماريا' },
        dayBadge: { en: 'Day 5 · Shkhara View', ka: 'დღე 5 · შხარას ქედი', pl: 'Dzień 5 · Grań Lamaria', uk: 'День 5 · Хребет Ламарія', he: 'יום 5 · רכס למריה', ar: 'اليوم 5 · إطلالة شخارا' },
        detail: {
          en: 'Skin up Lamaria Ridge above medieval stone towers facing 5,193 m Mount Shkhara.',
          ka: 'ლამარიას ქედზე ასვლა სვანური კოშკების თავზე შხარას (5,193 მ) ხედით.',
          pl: 'Podejście na grań Lamaria ponad wieżami Uszguli naprzeciw Szchary (5 193 m).',
          uk: 'Підйом на хребет Ламарія над вежами Ушгулі навпроти Шхари (5 193 м).',
          he: 'טיפוס סקי לרכס למריה מעל מגדלי אושגולי מול פסגת שחארה (5,193 מ׳).',
          ar: 'صعود التزلج نحو قمة لاماريا فوق الأبراج الحجرية التاريخية في مواجهة جبل شخارا (5,193 م).',
        },
      },
    ],
    googleMapsUrl:
      'https://www.google.com/maps/dir/Becho,+Georgia/Mestia,+Georgia/Tetnuldi+Ski+Resort/Ushguli,+Georgia/',
    tourHref: '/tours/svaneti-ski-touring-expedition/',
  },
  {
    slug: 'student-beginner-ski-bakuriani',
    tabLabel: {
      en: 'Bakuriani Student Ski (8d)',
      ka: 'ბაკურიანი · სტუდენტური (8 დღე)',
      pl: 'Bakuriani Kurs Narciarski (8 dni)',
      uk: 'Бакуріані Гірськолижний (8 дн.)',
      he: 'קורס סקי בבקוריאני (8 ימים)',
      ar: 'تزلج المبتدئين والطلاب في باكورياني (8 أيام)',
    },
    stats: [
      {
        en: '8 days / 7 nights',
        ka: '8 დღე / 7 ღამე',
        pl: '8 dni / 7 nocy',
        uk: '8 днів / 7 ночей',
        he: '8 ימים / 7 לילות',
        ar: '8 أيام / 7 ليالٍ',
      },
      {
        en: 'Tbilisi · Bakuriani · Borjomi Park',
        ka: 'თბილისი · ბაკურიანი · ბორჯომის პარკი',
        pl: 'Tbilisi · Bakuriani · Park Bordżomi',
        uk: 'Тбілісі · Бакуріані · Парк Боржомі',
        he: 'טביליסי · בקוריאני · פארק בורג׳ומי',
        ar: 'تبليسي · باكورياني · منتزه بورجومي',
      },
      {
        en: 'Beginner Ski + Snow Hike',
        ka: 'სრიალის სწავლება + ლაშქრობა',
        pl: 'Nauka nart + zimowy szlak',
        uk: 'Навчання лиж + сніжний похід',
        he: 'לימוד סקי + טיול שלג',
        ar: 'تدريب تزلج للمبتدئين + مشي ثلجي',
      },
      {
        en: 'Full Board (3 Meals/Day)',
        ka: 'სრული კვება (3-ჯერადი)',
        pl: 'Pełne wyżywienie (3x)',
        uk: 'Повний пансіон (3 рази)',
        he: 'פנסיון מלא (3 ארוחות)',
        ar: 'إقامة كاملة (3 وجبات يومياً)',
      },
    ],
    legs: [
      {
        city: { en: 'Tbilisi', ka: 'თბილისი', pl: 'Tbilisi', uk: 'Тбілісі', he: 'טביליסי', ar: 'تبليسي' },
        sub: { en: 'Day 1 · Arrival', ka: 'დღე 1 · ჩამოსვლა', pl: 'Dzień 1 · Przylot', uk: 'День 1 · Прибуття', he: 'יום 1 · הגעה', ar: 'اليوم 1 · الوصول' },
      },
      {
        city: { en: 'Bakuriani & Borjomi', ka: 'ბაკურიანი და ბორჯომი', pl: 'Bakuriani i Bordżomi', uk: 'Бакуріані й Боржомі', he: 'בקוריאני ובורג׳ומי', ar: 'باكورياني وبورجومي' },
        sub: { en: 'Days 1–8 · 6 Nights', ka: 'დღე 1–8 · 6 ღამე', pl: 'Dni 1–8 · 6 nocy', uk: 'Дні 1–8 · 6 ночей', he: 'ימים 1–8 · 6 לילות', ar: 'الأيام 1–8 · 6 ليالٍ' },
      },
      {
        city: { en: 'Tbilisi', ka: 'თბილისი', pl: 'Tbilisi', uk: 'Тбілісі', he: 'טביליסי', ar: 'تبليسي' },
        sub: { en: 'Day 8 · Departure', ka: 'დღე 8 · გამგზავრება', pl: 'Dzień 8 · Powrót', uk: 'День 8 · Виліт', he: 'יום 8 · חזרה', ar: 'اليوم 8 · المغادرة' },
      },
    ],
    driveBadge: {
      en: '~3h · 185 km',
      ka: '~3 სთ · 185 კმ',
      pl: '~3 godz. · 185 km',
      uk: '~3 год · 185 км',
      he: '~3 שע׳ · 185 ק״מ',
      ar: '~3 س · 185 كم',
    },
    driveMidpoint: [41.88, 44.08],
    polyline: [
      [41.7151, 44.8271], // Tbilisi
      [41.9842, 44.1158], // Gori
      [41.992, 43.599], // Khashuri
      [41.8419, 43.3831], // Borjomi-Kharagauli
      [41.7497, 43.5325], // Bakuriani
    ],
    stops: [
      {
        id: 'tbilisi-hub',
        order: 1,
        lat: 41.7151,
        lng: 44.8271,
        showOnMiniMap: true,
        name: { en: 'Tbilisi', ka: 'თბილისი', pl: 'Tbilisi', uk: 'Тбілісі', he: 'טביליסי', ar: 'تبليسي' },
        dayBadge: { en: 'Day 1 & Day 8', ka: 'დღე 1 და 8', pl: 'Dzień 1 i 8', uk: 'День 1 і 8', he: 'יום 1 ו-8', ar: 'اليوم 1 و8' },
        detail: {
          en: 'Arrival hub, welcome dinner, farewell city walk, and ~3-hour private coach transfer.',
          ka: 'დახვედრა, მისასალმებელი ვახშამი და ~3-საათიანი ჯგუფური ტრანსფერი.',
          pl: 'Przylot, kolacja powitalna, spacer po mieście i ~3-godzinny przejazd autokarem.',
          uk: 'Зустріч, вітальна вечеря та ~3-годинний приватний трансфер.',
          he: 'נחיתה בטביליסי, ארוחת פתיחה והסעה פרטית של כ-3 שעות.',
          ar: 'الوصول إلى تبليسي، عشاء ترحيبي، جولة وداع ونقل خاص بالحافلة لمدة ~3 ساعات.',
        },
      },
      {
        id: 'borjomi-park',
        order: 2,
        lat: 41.8419,
        lng: 43.3831,
        showOnMiniMap: true,
        name: { en: 'Borjomi National Park', ka: 'ბორჯომ-ხარაგაულის პარკი', pl: 'Park Bordżomi-Charagauli', uk: 'Парк Боржомі-Харагаулі', he: 'פארק בורג׳ומי', ar: 'حديقة بورجومي الوطنية' },
        dayBadge: { en: 'Day 4/5 · Forest Snow Hike', ka: 'დღე 4/5 · ტყის ბილიკი', pl: 'Dzień 4/5 · Zimowy las', uk: 'День 4/5 · Лісовий похід', he: 'יום 4/5 · טיול יער מושלג', ar: 'اليوم 4/5 · مشي ثلجي' },
        detail: {
          en: 'Easy 5–8 km sheltered winter forest snowshoe loop with packed hot lunch.',
          ka: '5–8 კმ მარტივი და უსაფრთხო ზამთრის ტყის მარშრუტი ცხელი ლანჩით.',
          pl: 'Łatwa 5–8 km leśna pętla zimowa z ciepłym prowiantem.',
          uk: 'Легкий 5–8 км зимовий лісовий маршрут із гарячим ланчем.',
          he: 'מסלול שלג מוגן וקל (5–8 ק״מ) ביער כולל ארוחת צהריים חמה.',
          ar: 'مسار دائري سهل ومحمى في الغابة الشتوية بطول 5–8 كم مع وجبة غداء ساخنة.',
        },
      },
      {
        id: 'bakuriani-slopes',
        order: 3,
        lat: 41.7497,
        lng: 43.5325,
        showOnMiniMap: true,
        thumb: '/images/kazbegi-peak.webp',
        name: { en: 'Bakuriani', ka: 'ბაკურიანი', pl: 'Bakuriani', uk: 'Бакуріані', he: 'בקוריאני', ar: 'باكورياني' },
        dayBadge: { en: 'Days 2–7 · Ski Lessons', ka: 'დღე 2–7 · სრიალის კურსი', pl: 'Dni 2–7 · Lekcje nart', uk: 'Дні 2–7 · Уроки лиж', he: 'ימים 2–7 · שיעורי סקי', ar: 'الأيام 2–7 · دروس تزلج' },
        detail: {
          en: 'Wide gentle nursery slopes with 4–5 structured beginner ski lessons (6–8 per instructor).',
          ka: 'განიერი სასწავლო ტრასები და 4–5 სტრუქტურირებული გაკვეთილი ინსტრუქტორთან.',
          pl: 'Szerokie łagodne stoki szkoleniowe i 4–5 lekcji z instruktorem.',
          uk: 'Широкі навчальні схили та 4–5 занять із сертифікованим інструктором.',
          he: 'מדרונות לימוד רחבים ונוחים עם 4–5 שיעורי סקי בקבוצות קטנות.',
          ar: 'منحدرات تعليمية واسعة ولطيفة مع 4–5 دروس تزلج منظمة للمبتدئين (6–8 لكل مدرب).',
        },
      },
    ],
    googleMapsUrl:
      'https://www.google.com/maps/dir/Tbilisi,+Georgia/Borjomi-Kharagauli+National+Park/Bakuriani,+Georgia/',
    tourHref: '/tours/student-beginner-ski-bakuriani/',
  },
];

export function getWinterMapRoute(slug?: string): WinterMapRoute | undefined {
  if (!slug) return WINTER_MAP_ROUTES[0];
  return WINTER_MAP_ROUTES.find((r) => r.slug === slug);
}
