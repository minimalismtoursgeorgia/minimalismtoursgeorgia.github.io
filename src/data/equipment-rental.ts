import type { Lang } from '../lib/i18n';

export type EquipmentCategoryId = 'shelter-sleep' | 'packs-trail' | 'camp-bundles';

export interface EquipmentCategory {
  id: EquipmentCategoryId;
  icon: string;
  labels: Record<Lang, string>;
}

export interface EquipmentItem {
  id: string;
  category: EquipmentCategoryId;
  icon: string;
  priceGelPerDay: number;
  image?: string;
  badge?: Record<Lang, string>;
  names: Record<Lang, string>;
  specs: Record<Lang, string>;
  descriptions: Record<Lang, string>;
}

export interface EquipmentRentalUiCopy {
  eyebrow: string;
  heading: string;
  subtitle: string;
  allCategories: string;
  perDay: string;
  daysUnit: string;
  currencyLabel: string;
  rentalDaysLabel: string;
  pickupOptionLabel: string;
  pickupOptions: {
    batumi: string;
    withTour: string;
  };
  guestNameLabel: string;
  guestNamePlaceholder: string;
  startDateLabel: string;
  notesLabel: string;
  notesPlaceholder: string;
  addBtn: string;
  decreaseAria: string;
  increaseAria: string;
  summaryTitle: string;
  summaryEmpty: string;
  selectedItemsLabel: string;
  durationSummaryLabel: string;
  estimatedTotalLabel: string;
  multiDayHint: string;
  whatsappBtn: string;
  telegramBtn: string;
  emailBtn: string;
  copyBtn: string;
  copiedMsg: string;
  clearBtn: string;
  highlights: {
    title: string;
    body: string;
  }[];
}

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    id: 'shelter-sleep',
    icon: '⛺',
    labels: {
      en: 'Tents & Sleep System',
      ka: 'კარვები და საძილე სისტემა',
      pl: 'Namioty i spanie',
      uk: 'Намети та спальна система',
      he: 'אוהלים ומערכת שינה',
      ar: 'الخيام ومعدات النوم',
    },
  },
  {
    id: 'packs-trail',
    icon: '🎒',
    labels: {
      en: 'Backpacks, Poles & Rain Gear',
      ka: 'ზურგჩანთები, ჯოხები და საწვიმარი',
      pl: 'Plecaki, kijki i ochrona przed deszczem',
      uk: 'Рюкзаки, палиці та дощовики',
      he: 'תרמילים, מקלות הליכה ומעילי גשם',
      ar: 'حقائب الظهر والعصي ومعاطف المطر',
    },
  },
  {
    id: 'camp-bundles',
    icon: '🔦',
    labels: {
      en: 'Camp Kitchen, Lighting & Bundles',
      ka: 'საკემპინგე ინვენტარი და ნაკრებები',
      pl: 'Kuchnia obozowa, oświetlenie i pakiety',
      uk: 'Табірна кухня, ліхтарі та комплекти',
      he: 'מטבח שטח, תאורה וחבילות קמפינג',
      ar: 'معدات التخييم والإضاءة والباقات',
    },
  },
];

export const EQUIPMENT_ITEMS: EquipmentItem[] = [
  {
    id: 'tent-2-3p',
    category: 'shelter-sleep',
    icon: '⛺',
    priceGelPerDay: 25,
    badge: {
      en: 'Most Popular',
      ka: 'პოპულარული',
      pl: 'Najpopularniejszy',
      uk: 'Популярне',
      he: 'הכי פופולרי',
      ar: 'الأكثر طلباً',
    },
    names: {
      en: '2–3 Person Waterproof Mountain Tent',
      ka: '2–3 კაციანი წყალგაუმტარი სამთო კარავი',
      pl: 'Wodoodporny namiot górski 2–3-osobowy',
      uk: 'Водонепроникний гірський намет (2–3 особи)',
      he: 'אוהל הרים עמיד למים ל-2–3 אנשים',
      ar: 'خيمة جبلية مقاومة للماء (2–3 أشخاص)',
    },
    specs: {
      en: 'Double-layer · 3000mm+ rainfly · Aluminum poles',
      ka: 'ორფენიანი · 3000მმ+ წყალმედეგობა · ალუმინის ჯოხები',
      pl: 'Dwuwarstwowy · Tropik 3000mm+ · Stelaż aluminiowy',
      uk: 'Двошаровий · Тент 3000мм+ · Алюмінієві дуги',
      he: 'דו-שכבתי · עמידות גשם 3000 מ״מ+ · מוטות אלומיניום',
      ar: 'طبقتان · مقاومة مطر +3000 مم · أعمدة ألومنيوم',
    },
    descriptions: {
      en: '3-season trekking tent tested for Colchic rainforest humidity and Adjara alpine ridges, complete with stakes, guylines, and vestibule.',
      ka: '3-სეზონიანი სალაშქრო კარავი ტამბურით და სრული კომპლექტაციით — გამოცდილია კოლხური ტყის ნესტსა და აჭარის ალპურ მდელოებზე.',
      pl: '3-sezonowy namiot trekkingowy z przedsionkiem, sprawdzony w wilgotnym klimacie Mtirali oraz na alpejskich grzbietach Adżarii.',
      uk: '3-сезонний трекінговий намет із тамбуром, перевірений у вологому кліматі Мтірали та на альпійських хребтах Аджарії.',
      he: 'אוהל טרקים ל-3 עונות עם מבואה לציוד, מותאם ללחות יערות הגשם של מטירלה ולרכסים האלפיניים של אג׳רה.',
      ar: 'خيمة رحلات لثلاثة فصول مع مظلة أمامية، مجربة في أجواء غابات متيرالا المطيرة ومرتفعات أجاريا.',
    },
  },
  {
    id: 'tent-4p',
    category: 'shelter-sleep',
    icon: '🏕️',
    priceGelPerDay: 35,
    names: {
      en: '4-Person Group & Family Camping Tent',
      ka: '4-კაციანი სალაშქრო-საკემპინგე კარავი',
      pl: 'Namiot kempingowy 4-osobowy dla grup i rodzin',
      uk: '4-місний кемпінговий намет для групи або сім’ї',
      he: 'אוהל קמפינג מרווח ל-4 אנשים',
      ar: 'خيمة تخييم عائلية أو جماعية (4 أشخاص)',
    },
    specs: {
      en: '4 sleepers · Dual ventilation · Gear vestibule',
      ka: '4 პერსონა · ორმაგი ვენტილაცია · დიდი ტამბური',
      pl: '4 miejsca · Podwójna wentylacja · Przedsionek na bagaż',
      uk: '4 місця · Подвійна вентиляція · Великий тамбур',
      he: '4 מקומות שינה · אוורור כפול · מבואה רחבה לתרמילים',
      ar: '4 أشخاص · تهوية مزدوجة · مساحة أمامية للأمتعة',
    },
    descriptions: {
      en: 'Spacious weatherproof shelter ideal for Green Lake, Black Sea coast, or multi-friend basecamp nights with plenty of pack storage.',
      ka: 'ტევადი და საიმედო კარავი მწვანე ტბაზე, ზღვისპირა კემპინგზე ან მეგობრების ჯგუფური გასვლებისთვის.',
      pl: 'Przestronny namiot idealny nad Zielone Jezioro, wybrzeże Morza Czarnego lub grupowe biwaki w górach.',
      uk: 'Просторий намет, ідеальний для ночівлі біля Зеленого озера, на узбережжі або під час групових виїздів.',
      he: 'אוהל מרווח ועמיד למזג אוויר, אידיאלי לקמפינג באגם הירוק, בחוף הים השחור או לטיולי קבוצות.',
      ar: 'خيمة واسعة ومحمية من المطر والرياح، مثالية للتخييم عند البحيرة الخضراء أو ساحل البحر الأسود.',
    },
  },
  {
    id: 'sleeping-bag-3s',
    category: 'shelter-sleep',
    icon: '🛌',
    priceGelPerDay: 15,
    names: {
      en: '3-Season Mummy Sleeping Bag (+2°C / -3°C)',
      ka: '3-სეზონიანი საძილე ტომარა (+2°C / -3°C)',
      pl: 'Śpiwór trekkingowy 3-sezonowy (+2°C / -3°C)',
      uk: '3-сезонний спальний мішок-кокон (+2°C / -3°C)',
      he: 'שק שינה מומיה 3 עונות (+2°C / -3°C)',
      ar: 'كيس نوم جبلي لثلاثة فصول (+2°C / -3°C)',
    },
    specs: {
      en: 'Sanitized after every trip · Compression sack included',
      ka: 'სუფთავდება ყოველი გაქირავების შემდეგ · კომპრესიული ჩანთით',
      pl: 'Dezynfekowany po każdym wypożyczeniu · Worek kompresyjny',
      uk: 'Чиститься після кожної оренди · Компресійний мішок',
      he: 'עובר חיטוי וכביסה אחרי כל השכרה · כולל שק כיווץ',
      ar: 'معقم ونظيف بعد كل رحلة · مع كيس ضغط مدمج',
    },
    descriptions: {
      en: 'Warm synthetic-fill sleeping bag that retains insulation even in damp mountain air, packed in a compact water-resistant compression sack.',
      ka: 'თბილი სინთეტიკური შემავსებლით, რომელიც ნესტიან მთის ჰაერშიც ინარჩუნებს სითბოს და კომპაქტურად იკეცება.',
      pl: 'Ciepły śpiwór z wypełnieniem syntetycznym odpornym na górską wilgoć, pakowany w kompaktowy worek kompresyjny.',
      uk: 'Теплий спальник із синтетичним утеплювачем, що зберігає тепло навіть у вологому гірському повітрі.',
      he: 'שק שינה מבודד השומר על חום הגוף גם באוויר הרים לח, ארוז בשק כיווץ קומפקטי לנשיאה קלה בתרמיל.',
      ar: 'كيس نوم دافئ بحشوة تحافظ على العزل الحراري حتى في الأجواء الجبلية الرطبة، سهل الحمل والضغط.',
    },
  },
  {
    id: 'sleeping-pad',
    category: 'shelter-sleep',
    icon: '🧘',
    priceGelPerDay: 8,
    names: {
      en: 'Insulated Trekking Sleeping Pad (Paralon)',
      ka: 'სალაშქრო პარალონი / თერმო-ქვეშაგი',
      pl: 'Karimata trekkingowa / mata izolacyjna',
      uk: 'Трекінговий каремат / термокилимок',
      he: 'מזרן שטח מבודד (קרימט / פרלון)',
      ar: 'فرشة تخييم عازلة للرطوبة والبرودة',
    },
    specs: {
      en: 'Closed-cell thermal foam · Ultralight & puncture-proof',
      ka: 'თბოიზოლაციური ქაფი · მსუბუქი და ნესტგამძლე',
      pl: 'Pianka termoizolacyjna · Lekka i odporna na przebicia',
      uk: 'Термоізоляційна піна · Легкий і вологостійкий',
      he: 'ספוג תרמי בתאים סגורים · קל משקל ועמיד בפני לחות',
      ar: 'عزل حراري ضد رطوبة الأرض · خفيفة ومتينة',
    },
    descriptions: {
      en: 'Essential ground insulation barrier protecting against cold soil and morning dew in mountain camps and forest shelters.',
      ka: 'აუცილებელი თერმული ფენა ცივი მიწისა და დილის ნამისგან დასაცავად კარავსა თუ ტყის თავშესაფარში.',
      pl: 'Niezawodna izolacja od chłodnego podłoża i porannej rosy w namiocie oraz górskich schronach.',
      uk: 'Надійна теплоізоляція від холодного ґрунту та ранкової роси в наметі чи гірському притулку.',
      he: 'שכבת בידוד חיונית מפני קרקע קרה וטל בוקר בלינת שטח ובקתות יער.',
      ar: 'طبقة عزل أساسية تحمي من برودة الأرض والندى الصباحي داخل الخيمة أو الملاجئ الجبلية.',
    },
  },
  {
    id: 'backpack-60l',
    category: 'packs-trail',
    icon: '🎒',
    priceGelPerDay: 18,
    badge: {
      en: 'Includes Rain Cover',
      ka: 'მოყვება საწვიმარი',
      pl: 'Z pokrowcem przeciwdeszczowym',
      uk: 'З дощовим чохлом',
      he: 'כולל כיסוי גשם',
      ar: 'مع غطاء مطر',
    },
    names: {
      en: 'Trekking Backpack 55–65L (with Rain Cover)',
      ka: 'სალაშქრო ზურგჩანთა 55–65 ლ (საწვიმარით)',
      pl: 'Plecak trekkingowy 55–65 L (z pokrowcem)',
      uk: 'Трекінговий рюкзак 55–65 л (з рейнкавером)',
      he: 'תרמיל טרקים 55–65 ליטר (כולל כיסוי גשם)',
      ar: 'حقيبة ظهر للرحلات الجبلية 55–65 لتر (مع غطاء مطر)',
    },
    specs: {
      en: 'Adjustable torso frame · Padded hip belt · External straps',
      ka: 'რეგულირებადი ზურგი · წელის ქამარი · პარალონის სამაგრები',
      pl: 'Regulowany system nośny · Pas biodrowy · Troki na matę',
      uk: 'Регульована спинка · Поясний ремінь · Кріплення для каремата',
      he: 'מערכת גב מתכווננת · רצועת מותניים מרופדת · רצועות ציוד',
      ar: 'ظهر قابل للتعديل · حزام خصر مبطن · أحزمة تثبيت خارجية',
    },
    descriptions: {
      en: 'Multi-day expedition pack sized for 2–5 day treks in Mtirala, Svaneti, Green Lake, or Kazbegi with lower sleeping-bag compartment.',
      ka: 'მრავალდღიანი ლაშქრობებისთვის განკუთვნილი ანატომიური ზურგჩანთა მტირალას, სვანეთის, მწვანე ტბისა და ყაზბეგის მარშრუტებისთვის.',
      pl: 'Wygodny plecak wyprawowy na 2–5-dniowe trekkingi w Mtirali, Swanetii, nad Zielonym Jeziorem i w Kazbegi.',
      uk: 'Анатомічний рюкзак для 2–5-денних походів у Мтіралі, Сванетії, біля Зеленого озера та в Казбегі.',
      he: 'תרמיל ארגונומי לטרקים של 2–5 ימים במטירלה, סוואנתי, האגם הירוק וקזבגי עם תא תחתון לשק שינה.',
      ar: 'حقيبة ظهر مريحة للمسارات متعددة الأيام في متيرالا وسفانيتي والبحيرة الخضراء وكازبيجي.',
    },
  },
  {
    id: 'backpack-columbia-titan-pass-48l',
    category: 'packs-trail',
    icon: '🎒',
    priceGelPerDay: 40,
    image: '/images/columbia-titan-pass-48l.webp',
    badge: {
      en: '4 Available',
      ka: '4 ცალი ხელმისაწვდომია',
      pl: 'Dostępne 4 szt.',
      uk: 'Доступно 4 шт.',
      he: '4 יחידות זמינות',
      ar: '4 قطع متاحة',
    },
    names: {
      en: 'Columbia Titan Pass 48L Backpack (with Rain Cover)',
      ka: 'Columbia Titan Pass 48 ლ ზურგჩანთა (საწვიმარით)',
      pl: 'Plecak Columbia Titan Pass 48 L (z pokrowcem)',
      uk: 'Рюкзак Columbia Titan Pass 48 л (з рейнкавером)',
      he: 'תרמיל Columbia Titan Pass 48 ליטר (כולל כיסוי גשם)',
      ar: 'حقيبة ظهر Columbia Titan Pass سعة 48 لتر (مع غطاء مطر)',
    },
    specs: {
      en: 'Techlite™ straps · Backdraft™ mesh back panel · Padded hip belt with pockets',
      ka: 'Techlite™ ლენტები · Backdraft™ ბადისებრი ზურგი · წელის ქამარი ჯიბეებით',
      pl: 'Szelki Techlite™ · Siatkowe plecy Backdraft™ · Pas biodrowy z kieszeniami',
      uk: 'Лямки Techlite™ · Сітчаста спинка Backdraft™ · Поясний ремінь із кишенями',
      he: 'רצועות Techlite™ · גב רשת Backdraft™ · חגורת מותניים עם כיסים',
      ar: 'أحزمة Techlite™ · ظهر شبكي Backdraft™ · حزام خصر مبطن بجيوب',
    },
    descriptions: {
      en: 'Lightweight 48L Columbia pack for 2–3 day treks, with a stowable rain cover, hydration compatibility and trekking pole attachments.',
      ka: 'მსუბუქი 48 ლიტრიანი Columbia-ს ზურგჩანთა 2–3-დღიანი ლაშქრობებისთვის — საწვიმარით, ჰიდრატაციის სისტემის მხარდაჭერითა და ჯოხების სამაგრებით.',
      pl: 'Lekki plecak Columbia 48 L na 2–3-dniowe trekkingi, z chowanym pokrowcem przeciwdeszczowym, obsługą bukłaka i uchwytami na kijki.',
      uk: 'Легкий рюкзак Columbia 48 л для 2–3-денних походів зі знімним дощовим чохлом, підтримкою гідросистеми та кріпленням для палиць.',
      he: 'תרמיל Columbia קל במיוחד בנפח 48 ליטר לטרקים של 2–3 ימים, עם כיסוי גשם נסתר, תאימות למים ונקודות חיבור למקלות הליכה.',
      ar: 'حقيبة Columbia خفيفة بسعة 48 لتراً لرحلات 2–3 أيام، مع غطاء مطر قابل للطي ودعم لأنظمة الترطيب ونقاط تثبيت لعصي المشي.',
    },
  },
  {
    id: 'daypack-30l',
    category: 'packs-trail',
    icon: '🎒',
    priceGelPerDay: 12,
    names: {
      en: 'Hiking Daypack 25–35L',
      ka: 'დღიური სალაშქრო ზურგჩანთა 25–35 ლ',
      pl: 'Plecak jednodniowy 25–35 L',
      uk: 'Денний хайкінговий рюкзак 25–35 л',
      he: 'תרמיל יום לטיולים 25–35 ליטר',
      ar: 'حقيبة ظهر يومية للمشي الجبلي 25–35 لتر',
    },
    specs: {
      en: 'Ventilated mesh back · Side bottle pockets · Chest strap',
      ka: 'ვენტილირებადი ზურგი · წყლის ჯიბეები · მკერდის სამაგრი',
      pl: 'Wentylowane plecy · Kieszenie na wodę · Pas piersiowy',
      uk: 'Вентильована спинка · Кишені для води · Нагрудна стяжка',
      he: 'גב רשת מאוורר · כיסי צד לבקבוקים · רצועת חזה',
      ar: 'ظهر شبكي مهوّى · جيوب جانبية للماء · حزام صدر',
    },
    descriptions: {
      en: 'Lightweight day hike pack for Mtirala waterfalls, Machakhela suspension bridges, and Botanical Garden coastal walks.',
      ka: 'მსუბუქი და კომფორტული ზურგჩანთა 1-დღიანი გასვლებისთვის მტირალას ჩანჩქერებზე, მაჭახელასა და ბოტანიკურ ბაღში.',
      pl: 'Lekki plecak idealny na jednodniowe wycieczki do wodospadów Mtirali, wąwozu Machakhela i Ogrodu Botanicznego.',
      uk: 'Легкий рюкзак для одноденних маршрутів до водоспадів Мтірали, Мачахели та Ботанічного саду.',
      he: 'תרמיל קל ונוח לטיולי יום למפלי מטירלה, ערוץ מצ׳אחלה והגן הבוטני של בטומי.',
      ar: 'حقيبة خفيفة ومثالية لرحلات اليوم الواحد إلى شلالات متيرالا ووادي ماتشاخيلا والحديقة النباتية.',
    },
  },
  {
    id: 'trekking-poles',
    category: 'packs-trail',
    icon: '🥾',
    priceGelPerDay: 10,
    names: {
      en: 'Telescopic Trekking Poles (Pair)',
      ka: 'ტელესკოპური სალაშქრო ჯოხები (წყვილი)',
      pl: 'Teleskopowe kijki trekkingowe (para)',
      uk: 'Телескопічні трекінгові палиці (пара)',
      he: 'מקלות הליכה טלסקופיים (זוג)',
      ar: 'عصي مشي جبلية تلسكوبية (زوج)',
    },
    specs: {
      en: 'Quick-lock aluminum · Cork/EVA grip · Mud & trail baskets',
      ka: 'ალუმინის ფიქსატორით · კომფორტული სახელური · ტალახის რგოლებით',
      pl: 'Szybka blokada · Wygodne uchwyty · Talerzyki błotne',
      uk: 'Надійні замки · Ергономічні ручки · Кільця для ґрунту',
      he: 'נעילה מהירה מאלומיניום · ידית אחיזה נוחה · דיסקיות לשביל',
      ar: 'قفل ألومنيوم سريع · مقبض مريح · حلقات للمسارات الرطبة',
    },
    descriptions: {
      en: 'Reduces knee strain on steep rainforest roots, wet stone steps, and river-valley descents.',
      ka: 'ამცირებს დატვირთვას მუხლებზე სველ ფესვებიან ბილიკებზე, აღმართებსა და დაღმართებზე სიარულისას.',
      pl: 'Odciążają kolana na stromych zejściach, mokrych korzeniach i kamiennych stopniach w lesie deszczowym.',
      uk: 'Зменшують навантаження на коліна на крутих спусках, вологому корінні та кам’яних стежках.',
      he: 'מפחיתים עומס מהברכיים בירידות תלולות, שורשים רטובים ומדרגות אבן ביער הגשם.',
      ar: 'تخفف الضغط عن الركبتين في المنحدرات الجبلية والمسارات الرطبة في الغابات.',
    },
  },
  {
    id: 'rain-poncho',
    category: 'packs-trail',
    icon: '🌧️',
    priceGelPerDay: 8,
    names: {
      en: 'Heavy-Duty Trail Raincoat / Poncho',
      ka: 'წყალგაუმტარი სალაშქრო საწვიმარი / პონჩო',
      pl: 'Wytrzymała peleryna przeciwdeszczowa / ponczo',
      uk: 'Міцний туристичний дощовик / пончо',
      he: 'שכמיית גשם / מעיל גשם עמיד לשטח',
      ar: 'معطف مطر جبلي متين (بونشو)',
    },
    specs: {
      en: 'Taped seams · Hooded · Fits over daypack/backpack',
      ka: 'დალუქული ნაკერები · კაპიუშონით · ფარავს ზურგჩანთასაც',
      pl: 'Podklejane szwy · Kaptur · Mieści plecak pod spodem',
      uk: 'Проклеєні шви · Капюшон · Накриває разом із рюкзаком',
      he: 'תפרים מולחמים · כובע מתכוונן · מכסה גם את התרמיל',
      ar: 'درزات معزولة · مع غطاء رأس · يغطي المتنزه وحقيبة الظهر',
    },
    descriptions: {
      en: 'Reusable ripstop rain poncho engineered for Mtirala (“The Crying Mountain”) mist and sudden subtropical showers.',
      ka: 'მრავალჯერადი, მტკიცე ქსოვილის საწვიმარი — იდეალურია მტირალას („მტირალა მთის“) ნისლისა და სუბტროპიკული წვიმისთვის.',
      pl: 'Wielorazowe ponczo ripstop stworzone na mgły i nagłe opady w subtropikalnym lesie Mtirali.',
      uk: 'Багаторазове міцне пончо з тканини ripstop для туманів і субтропічних злив у парку Мтірала.',
      he: 'שכמיית ריפסטופ רב-פעמית המותאמת במיוחד לערפל ולממטרים הטרופיים של הר מטירלה.',
      ar: 'معطف مطر متين متعدد الاستخدامات مصمم خصيصاً لأجواء الضباب والأمطار في جبل متيرالا.',
    },
  },
  {
    id: 'camp-stove-kit',
    category: 'camp-bundles',
    icon: '🔥',
    priceGelPerDay: 15,
    names: {
      en: 'Camping Gas Stove & Cookware Set',
      ka: 'საკემპინგე გაზქურა და ჭურჭლის ნაკრები',
      pl: 'Palnik turystyczny i zestaw naczyń kempingowych',
      uk: 'Туристичний пальник і набір казанів',
      he: 'גזייה לשטח וסט סירים לקמפינג',
      ar: 'موقد تخييم وأدوات طهي خفيفة',
    },
    specs: {
      en: 'Compact burner + anodized pot & mugs (gas cartridge optional)',
      ka: 'კომპაქტური ქურა + ქვაბი/ჩაიდანი (გაზის ბალონი სურვილისამებრ)',
      pl: 'Palnik + lekki garnek i kubki (kartusz gazowy opcjonalnie)',
      uk: 'Компактний пальник + казанок і горнятка (газ за запитом)',
      he: 'ראש גזייה קומפקטי + סיר וכוסות (בלון גז בתוספת מקומית)',
      ar: 'موقد مدمج + قدر وأكواب خفيفة (عبوة الغاز متوفرة محلياً)',
    },
    descriptions: {
      en: 'Boil mountain spring water for coffee, tea, and hot trail meals at camp; screw-valve gas canisters can be added at pickup in Batumi.',
      ka: 'ცხელი ჩაის, ყავისა და საკემპინგე საკვების მოსამზადებლად ბუნებაში; გაზის ბალონის დამატება შესაძლებელია ბათუმში აღებისას.',
      pl: 'Zestaw do gotowania kawy, herbaty i ciepłych posiłków na biwaku; kartusz gazowy można dobrać przy odbiorze w Batumi.',
      uk: 'Набір для приготування чаю, кави та гарячої їжі в таборі; газовий балон можна додати під час видачі в Батумі.',
      he: 'ערכת בישול קלה להכנת קפה, תה וארוחות חמות בשטח; ניתן להוסיף מיכל גז בעת האיסוף בבטומי.',
      ar: 'مجموعة مثالية لتحضير القهوة والشاي والوجبات الساخنة في المخيم؛ يمكن توفير عبوة الغاز عند الاستلام في باتومي.',
    },
  },
  {
    id: 'led-headlamp',
    category: 'camp-bundles',
    icon: '🔦',
    priceGelPerDay: 7,
    names: {
      en: 'Rechargeable Waterproof LED Headlamp',
      ka: 'დატენვადი სალაშქრო ფანარი (შუბლის სანათი)',
      pl: 'Ładowalna wodoodporna czołówka LED',
      uk: 'Акумуляторний водозахищений налобний ліхтар',
      he: 'פנס ראש LED נטען ועמיד למים',
      ar: 'مصباح رأس LED قابل للشحن ومقاوم للماء',
    },
    specs: {
      en: 'Pre-charged USB-C · White & red night modes · IPX4+',
      ka: 'სრულად დამუხტული USB-C · თეთრი და წითელი განათება · IPX4+',
      pl: 'Naładowana USB-C · Światło białe i czerwone · IPX4+',
      uk: 'Повністю заряджений USB-C · Біле та червоне світло · IPX4+',
      he: 'טעון מראש USB-C · תאורה לבנה ואדומה · עמידות IPX4+',
      ar: 'مشحون بالكامل USB-C · إضاءة بيضاء وحمراء · مقاوم لرذاذ الماء',
    },
    descriptions: {
      en: 'Hands-free lighting for sunrise summit starts, evening camp cooking, and shelter stays.',
      ka: 'კომფორტული განათება საღამოს ბანაკში, კარავში და განთიადისას მარშრუტზე გასასვლელად.',
      pl: 'Wygodne oświetlenie do wieczornego biwakowania, noclegów w schronach i porannych wyjść na szlak.',
      uk: 'Зручне освітлення для вечірнього табору, ночівлі в притулках та ранкових виходів на маршрут.',
      he: 'תאורה נוחה ללא ידיים לבישול ערב במחנה, לינה בבקתות ויציאה מוקדמת לזריחה.',
      ar: 'إضاءة عملية بدون استخدام اليدين للتخييم المسائي والانطلاق المبكر على المسارات.',
    },
  },
  {
    id: 'full-camper-bundle',
    category: 'camp-bundles',
    icon: '⛰️',
    priceGelPerDay: 55,
    badge: {
      en: 'Save ~17%',
      ka: 'დაზოგეთ ~17%',
      pl: 'Taniej o ~17%',
      uk: 'Економія ~17%',
      he: 'חיסכון של ~17%',
      ar: 'وفّر ~17%',
    },
    names: {
      en: 'Complete Solo Camper Kit (Tent + Bag + Pad + 60L Pack)',
      ka: 'სრული საკემპინგე ნაკრები (კარავი + საძილე + პარალონი + ზურგჩანთა 60ლ)',
      pl: 'Pełny pakiet biwakowy (Namiot + Śpiwór + Mata + Plecak 60L)',
      uk: 'Повний кемпінг-комплект (Намет + Спальник + Каремат + Рюкзак 60л)',
      he: 'ערכת קמפינג מלאה ליחיד (אוהל + שק שינה + מזרן + תרמיל 60 ל׳)',
      ar: 'باقة التخييم الكاملة (خيمة + كيس نوم + فرشة + حقيبة 60 لتر)',
    },
    specs: {
      en: '4 core items bundled · Ready to hike out of Batumi',
      ka: '4 ძირითადი აღჭურვილობა ერთად · მზადაა ლაშქრობისთვის',
      pl: '4 kluczowe elementy w pakiecie · Gotowy zestaw z Batumi',
      uk: '4 основні позиції разом · Готовий набір із Батумі',
      he: '4 פריטי ליבה בחבילה אחת · מוכן ליציאה מבטומי',
      ar: '4 معدات أساسية في باقة واحدة · جاهزة للانطلاق من باتومي',
    },
    descriptions: {
      en: 'All-in-one hiking & camping bundle at a discounted daily rate compared to renting each item separately (66 GEL value for 55 GEL/day).',
      ka: 'ყველაფერი ერთ ნაკრებში შეღავათიან დღიურ ფასად — ცალ-ცალკე ქირაობის (66 ₾) ნაცვლად 55 ₾ დღეში.',
      pl: 'Kompletny zestaw trekkingowo-biwakowy w obniżonej cenie dziennej (55 GEL zamiast 66 GEL osobno).',
      uk: 'Усе необхідне для походу з ночівлею за вигідним денним тарифом (55 GEL замість 66 GEL окремо).',
      he: 'כל הציוד המרכזי לטרק ולינת שטח במחיר יומי מוזל (55 לארי ליום במקום 66 לארי בנפרד).',
      ar: 'جميع معدات المشي والتخييم الأساسية بسعر يومي مخفض (55 لاري بدلاً من 66 لاري عند الاستئجار المنفصل).',
    },
  },
];

export const EQUIPMENT_RENTAL_UI: Record<Lang, EquipmentRentalUiCopy> = {
  en: {
    eyebrow: 'Batumi Outdoor Gear Desk · Direct Rental',
    heading: 'Hiking & Camping Equipment Rental Catalog',
    subtitle:
      'Select the gear and number of rental days below to calculate your transparent estimate in GEL, EUR, or USD and send your reservation directly via WhatsApp, Telegram, or Email.',
    allCategories: 'All Gear',
    perDay: '/ day',
    daysUnit: 'days',
    currencyLabel: 'Currency',
    rentalDaysLabel: 'Rental Duration (Days)',
    pickupOptionLabel: 'Pickup & Handover',
    pickupOptions: {
      batumi: 'Pickup in Central Batumi (Selim Khimshiashvili St / Europe Square)',
      withTour: 'Deliver directly with my booked Minimalism Tours hike',
    },
    guestNameLabel: 'Your Name',
    guestNamePlaceholder: 'e.g. Alex Morgan',
    startDateLabel: 'Pickup Date',
    notesLabel: 'Sizes, Extra Questions, or Route Notes',
    notesPlaceholder: 'e.g. 2 hikers heading to Mtirala / Green Lake, need gas canister too...',
    addBtn: 'Add',
    decreaseAria: 'Decrease quantity',
    increaseAria: 'Increase quantity',
    summaryTitle: 'Your Gear Reservation Summary',
    summaryEmpty: 'Select "+" on any tent, sleeping bag, backpack, or trail item to build your rental list.',
    selectedItemsLabel: 'Selected Items',
    durationSummaryLabel: 'Duration',
    estimatedTotalLabel: 'Estimated Total',
    multiDayHint: '3+ day rentals qualify for 10% multi-day discount (automatically applied above).',
    whatsappBtn: 'Reserve via WhatsApp',
    telegramBtn: 'Reserve via Telegram',
    emailBtn: 'Send via Email',
    copyBtn: 'Copy Gear Quote',
    copiedMsg: 'Copied!',
    clearBtn: 'Clear Selection',
    highlights: [
      {
        title: 'Inspected & Sanitized After Every Hike',
        body: 'Sleeping bags are freshly laundered, tent seams and poles checked, and headlamps charged before handover.',
      },
      {
        title: 'Batumi Pickup or Free Tour Delivery',
        body: 'Collect gear in central Batumi or have our guide bring it straight to your pickup point when joining a Minimalism Tour.',
      },
      {
        title: 'No Upfront Website Fees · 10% Off 3+ Days',
        body: 'Reserve directly on WhatsApp or Telegram with transparent GEL rates, ID/refundable deposit confirmation, and 24h flexibility.',
      },
    ],
  },
  ka: {
    eyebrow: 'ბათუმის სალაშქრო აღჭურვილობის ცენტრი · პირდაპირი გაქირავება',
    heading: 'სალაშქრო და საკემპინგე აღჭურვილობის კატალოგი',
    subtitle:
      'აირჩიეთ სასურველი აღჭურვილობა და დღეების რაოდენობა — კალკულატორი მყისიერად დაითვლის ღირებულებას (₾ / € / $) და გაგზავნით ჯავშანს პირდაპირ WhatsApp-ზე, Telegram-ზე ან ელფოსტაზე.',
    allCategories: 'ყველა აღჭურვილობა',
    perDay: '/ დღე',
    daysUnit: 'დღე',
    currencyLabel: 'ვალუტა',
    rentalDaysLabel: 'ქირაობის ხანგრძლივობა (დღეები)',
    pickupOptionLabel: 'აღების / მიწოდების მეთოდი',
    pickupOptions: {
      batumi: 'აღება ბათუმის ცენტრში (სელიმ ხიმშიაშვილის ქ. / ევროპის მოედანი)',
      withTour: 'მოტანა პირდაპირ ჩემს დაჯავშნილ Minimalism Tours-ის ტურზე',
    },
    guestNameLabel: 'თქვენი სახელი',
    guestNamePlaceholder: 'მაგ. გიორგი ბერიძე',
    startDateLabel: 'აღების თარიღი',
    notesLabel: 'დამატებითი კომენტარი ან მარშრუტი',
    notesPlaceholder: 'მაგ. მივდივართ მტირალაზე / მწვანე ტბაზე, გვჭირდება გაზის ბალონიც...',
    addBtn: 'დამატება',
    decreaseAria: 'რაოდენობის შემცირება',
    increaseAria: 'რაოდენობის გაზრდა',
    summaryTitle: 'არჩეული აღჭურვილობის შეჯამება',
    summaryEmpty: 'დააჭირეთ „+“ ღილაკს კარავზე, საძილე ტომარაზე, პარალონზე ან ზურგჩანთაზე სიის შესადგენად.',
    selectedItemsLabel: 'არჩეული ერთეულები',
    durationSummaryLabel: 'ხანგრძლივობა',
    estimatedTotalLabel: 'სავარაუდო ჯამი',
    multiDayHint: '3 ან მეტი დღით ქირაობისას მოქმედებს 10%-იანი ფასდაკლება (ავტომატურად დათვლილია ჯამში).',
    whatsappBtn: 'დაჯავშნა WhatsApp-ით',
    telegramBtn: 'დაჯავშნა Telegram-ით',
    emailBtn: 'გაგზავნა ელფოსტით',
    copyBtn: 'სიის კოპირება',
    copiedMsg: 'დაკოპირდა!',
    clearBtn: 'გასუფთავება',
    highlights: [
      {
        title: 'სუფთა და შემოწმებული ყოველი გასვლის წინ',
        body: 'საძილე ტომრები ირეცხება და სუფთავდება, კარვების წყალმედეგობა და ჯოხები მოწმდება, ფანრები კი სრულად იმუხტება.',
      },
      {
        title: 'აღება ბათუმში ან ტურზე უფასოდ მოტანა',
        body: 'აიღეთ აღჭურვილობა ბათუმის ცენტრში ან ჩვენი გიდი პირდაპირ შეხვედრის ადგილზე მოგიტანთ ჩვენს ტურში მონაწილეობისას.',
      },
      {
        title: 'საკომისიოს გარეშე · -10% ფასდაკლება 3+ დღეზე',
        body: 'დაჯავშნეთ წინასწარი ონლაინ გადასახადის გარეშე WhatsApp/Telegram-ით, გამჭვირვალე პირობებითა და 24-საათიანი მოქნილობით.',
      },
    ],
  },
  pl: {
    eyebrow: 'Wypożyczalnia sprzętu w Batumi · Bezpośrednia rezerwacja',
    heading: 'Katalog sprzętu trekkingowego i kempingowego',
    subtitle:
      'Wybierz sprzęt oraz liczbę dni wypożyczenia, sprawdź przejrzystą wycenę w GEL, EUR lub USD i wyślij rezerwację bezpośrednio przez WhatsApp, Telegram lub e-mail.',
    allCategories: 'Cały sprzęt',
    perDay: '/ dzień',
    daysUnit: 'dni',
    currencyLabel: 'Waluta',
    rentalDaysLabel: 'Czas wypożyczenia (dni)',
    pickupOptionLabel: 'Odbiór sprzętu',
    pickupOptions: {
      batumi: 'Odbiór w centrum Batumi (ul. Selim Khimshiashvili / Plac Europy)',
      withTour: 'Dostawa bezpośrednio na zarezerwowaną wycieczkę Minimalism Tours',
    },
    guestNameLabel: 'Imię i nazwisko',
    guestNamePlaceholder: 'np. Jan Kowalski',
    startDateLabel: 'Data odbioru',
    notesLabel: 'Uwagi, trasa lub dodatkowe pytania',
    notesPlaceholder: 'np. Wybieramy się do Mtirali / nad Zielone Jezioro, prosimy też o kartusz gazowy...',
    addBtn: 'Dodaj',
    decreaseAria: 'Zmniejsz ilość',
    increaseAria: 'Zwiększ ilość',
    summaryTitle: 'Podsumowanie rezerwacji sprzętu',
    summaryEmpty: 'Kliknij „+” przy namiocie, śpiworze, plecaku lub kijkach, aby utworzyć listę wypożyczenia.',
    selectedItemsLabel: 'Wybrane pozycje',
    durationSummaryLabel: 'Czas trwania',
    estimatedTotalLabel: 'Szacunkowa suma',
    multiDayHint: 'Przy wypożyczeniu na 3+ dni naliczany jest automatycznie rabat 10%.',
    whatsappBtn: 'Zarezerwuj przez WhatsApp',
    telegramBtn: 'Zarezerwuj przez Telegram',
    emailBtn: 'Wyślij e-mailem',
    copyBtn: 'Kopiuj wycenę',
    copiedMsg: 'Skopiowano!',
    clearBtn: 'Wyczyść',
    highlights: [
      {
        title: 'Czyszczony i sprawdzany po każdej wyprawie',
        body: 'Śpiwory są prane, szwy i stelaże namiotów kontrolowane, a czołówki w pełni naładowane przed wydaniem.',
      },
      {
        title: 'Odbiór w Batumi lub dostawa na wycieczkę',
        body: 'Odbierz sprzęt w centrum Batumi lub zamów bezpłatne dostarczenie przez przewodnika na miejsce zbiórki wycieczki.',
      },
      {
        title: 'Zero prowizji online · -10% od 3 dni',
        body: 'Rezerwuj bezpośrednio przez WhatsApp lub Telegram z przejrzystymi stawkami w GEL i elastycznością 24h.',
      },
    ],
  },
  uk: {
    eyebrow: 'Прокат спорядження в Батумі · Пряме бронювання',
    heading: 'Каталог туристичного та кемпінгового спорядження',
    subtitle:
      'Оберіть потрібне спорядження та кількість днів оренди, щоб миттєво розрахувати вартість у GEL, EUR або USD і надіслати замовлення у WhatsApp, Telegram чи на e-mail.',
    allCategories: 'Усе спорядження',
    perDay: '/ день',
    daysUnit: 'дн.',
    currencyLabel: 'Валюта',
    rentalDaysLabel: 'Термін оренди (дні)',
    pickupOptionLabel: 'Спосіб отримання',
    pickupOptions: {
      batumi: 'Самовивіз у центрі Батумі (вул. Селіма Хімшіашвілі / площа Європи)',
      withTour: 'Доставка гідом безпосередньо на заброньований тур Minimalism Tours',
    },
    guestNameLabel: 'Ваше ім’я',
    guestNamePlaceholder: 'напр. Олена Коваленко',
    startDateLabel: 'Дата отримання',
    notesLabel: 'Побажання, маршрут або додаткові запитання',
    notesPlaceholder: 'напр. Йдемо в Мтіралу / на Зелене озеро, потрібен також газовий балон...',
    addBtn: 'Додати',
    decreaseAria: 'Зменшити кількість',
    increaseAria: 'Збільшити кількість',
    summaryTitle: 'Підсумок бронювання спорядження',
    summaryEmpty: 'Натисніть «+» біля намету, спальника, каремата чи рюкзака, щоб зібрати список оренди.',
    selectedItemsLabel: 'Обрані позиції',
    durationSummaryLabel: 'Тривалість',
    estimatedTotalLabel: 'Орієнтовна сума',
    multiDayHint: 'При оренді на 3+ дні автоматично діє знижка 10%.',
    whatsappBtn: 'Забронювати у WhatsApp',
    telegramBtn: 'Забронювати у Telegram',
    emailBtn: 'Надіслати на Email',
    copyBtn: 'Скопіювати список',
    copiedMsg: 'Скопійовано!',
    clearBtn: 'Очистити',
    highlights: [
      {
        title: 'Чисте та перевірене після кожного походу',
        body: 'Спальники перуться й дезінфікуються, намети перевіряються на герметичність, а ліхтарі повністю заряджаються.',
      },
      {
        title: 'Видача в Батумі або доставка на ваш тур',
        body: 'Заберіть спорядження в центрі Батумі або отримайте його безкоштовно від гіда на старті вашого туру.',
      },
      {
        title: 'Без комісій сайту · -10% від 3 днів',
        body: 'Пряме бронювання через WhatsApp або Telegram із прозорими цінами в ларі та гнучкими умовами 24 год.',
      },
    ],
  },
  he: {
    eyebrow: 'השכרת ציוד שטח בבטומי · הזמנה ישירה',
    heading: 'קטלוג השכרת ציוד טיולים וקמפינג',
    subtitle:
      'בחרו את הציוד ומספר ימי ההשכרה כדי לחשב עלות שקופה ב-GEL, EUR או USD ושלחו הזמנה ישירה בוואטסאפ, בטלגרם או באימייל.',
    allCategories: 'כל הציוד',
    perDay: '/ ליום',
    daysUnit: 'ימים',
    currencyLabel: 'מטבע',
    rentalDaysLabel: 'משך ההשכרה (ימים)',
    pickupOptionLabel: 'אופן איסוף הציוד',
    pickupOptions: {
      batumi: 'איסוף במרכז בטומי (רח׳ סלים חימשיאשווילי / כיכר אירופה)',
      withTour: 'אספקה ישירה על ידי המדריך לסיור שהזמנתי ב-Minimalism Tours',
    },
    guestNameLabel: 'השם שלך',
    guestNamePlaceholder: 'לדוגמה: דניאל כהן',
    startDateLabel: 'תאריך איסוף',
    notesLabel: 'הערות, מסלול מתוכנן או בקשות נוספות',
    notesPlaceholder: 'לדוגמה: יוצאים למטירלה / האגם הירוק, נשמח גם למיכל גז לגזייה...',
    addBtn: 'הוספה',
    decreaseAria: 'הפחת כמות',
    increaseAria: 'הוסף כמות',
    summaryTitle: 'סיכום הזמנת ציוד',
    summaryEmpty: 'לחצו על "+" ליד אוהל, שק שינה, מזרן או תרמיל כדי להרכיב את רשימת הציוד שלכם.',
    selectedItemsLabel: 'פריטים שנבחרו',
    durationSummaryLabel: 'משך השכרה',
    estimatedTotalLabel: 'סה״כ משוער',
    multiDayHint: 'בהשכרה ל-3 ימים ומעלה ניתנת הנחה אוטומטית של 10%.',
    whatsappBtn: 'הזמנה ב-WhatsApp',
    telegramBtn: 'הזמנה ב-Telegram',
    emailBtn: 'שליחה באימייל',
    copyBtn: 'העתקת רשימה',
    copiedMsg: 'הועתק!',
    clearBtn: 'ניקוי בחירה',
    highlights: [
      {
        title: 'עובר ניקוי ובדיקה אחרי כל טיול',
        body: 'שקי השינה עוברים כביסה וחיטוי, האוהלים נבדקים לאטימות מלאה ופנסי הראש נטענים מראש.',
      },
      {
        title: 'איסוף בבטומי או מסירה חינם בסיור',
        body: 'אספו את הציוד במרכז בטומי או קבלו אותו ישירות מהמדריך בנקודת האיסוף של סיור Minimalism Tours.',
      },
      {
        title: 'ללא עמלות תיווך · 10% הנחה ל-3+ ימים',
        body: 'הזמנה ישירה בוואטסאפ או בטלגרם עם מחירים שקופים בלארי וגמישות שינויים עד 24 שעות מראש.',
      },
    ],
  },
  ar: {
    eyebrow: 'تأجير معدات التخييم في باتومي · حجز مباشر',
    heading: 'كتالوج تأجير معدات المشي الجبلي والتخييم',
    subtitle:
      'اختر المعدات وعدد أيام الإيجار لحساب التكلفة بشفافية باللاري أو اليورو أو الدولار، وأرسل طلب الحجز مباشرة عبر واتساب أو تيليغرام أو البريد الإلكتروني.',
    allCategories: 'جميع المعدات',
    perDay: '/ يوم',
    daysUnit: 'أيام',
    currencyLabel: 'العملة',
    rentalDaysLabel: 'مدة الإيجار (بالأيام)',
    pickupOptionLabel: 'طريقة الاستلام',
    pickupOptions: {
      batumi: 'استلام في وسط باتومي (شارع سليم خيمشياشفيلي / ساحة أوروبا)',
      withTour: 'توصيل مجاني مباشرة مع رحلتي المحجوزة لدى Minimalism Tours',
    },
    guestNameLabel: 'الاسم الكامل',
    guestNamePlaceholder: 'مثال: أحمد العلي',
    startDateLabel: 'تاريخ الاستلام',
    notesLabel: 'ملاحظات إضافية أو المسار المخطط',
    notesPlaceholder: 'مثال: متجهون إلى متيرالا / البحيرة الخضراء، نرغب أيضاً بعبوة غاز للموقد...',
    addBtn: 'إضافة',
    decreaseAria: 'إنقاص الكمية',
    increaseAria: 'زيادة الكمية',
    summaryTitle: 'ملخص حجز المعدات',
    summaryEmpty: 'اضغط على "+" بجانب الخيمة أو كيس النوم أو حقيبة الظهر لتكوين قائمة الإيجار الخاصة بك.',
    selectedItemsLabel: 'المعدات المختارة',
    durationSummaryLabel: 'المدة',
    estimatedTotalLabel: 'الإجمالي التقديري',
    multiDayHint: 'خصم تلقائي 10% عند الاستئجار لمدة 3 أيام أو أكثر.',
    whatsappBtn: 'احجز عبر واتساب',
    telegramBtn: 'احجز عبر تيليغرام',
    emailBtn: 'إرسال عبر البريد',
    copyBtn: 'نسخ القائمة',
    copiedMsg: 'تم النسخ!',
    clearBtn: 'مسح الاختيار',
    highlights: [
      {
        title: 'معدات معقمة ومفحوصة بعد كل رحلة',
        body: 'يتم غسل وتعقيم أكياس النوم وفحص الخيام والأعمدة وشحن مصابيح الرأس بالكامل قبل التسليم.',
      },
      {
        title: 'استلام في باتومي أو توصيل مجاني لرحلتك',
        body: 'استلم المعدات من وسط باتومي أو اطلب إحضارها مجاناً مع المرشد عند انضمامك إلى إحدى رحلاتنا.',
      },
      {
        title: 'بدون رسوم وسطاء · خصم 10% لـ 3 أيام فأكثر',
        body: 'حجز مباشر عبر واتساب أو تيليغرام بأسعار شفافة باللاري الجورجي ومرونة تعديل حتى 24 ساعة.',
      },
    ],
  },
};
