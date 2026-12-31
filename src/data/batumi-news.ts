export type BatumiNewsCategory = 'events' | 'projects' | 'travel-rules' | 'seasonal';

export type BatumiNewsStatus =
  | 'happening-now'
  | 'happening-soon'
  | 'active-2026'
  | 'planned-2027'
  | 'annual-highlight';

export interface LocalizedText {
  en: string;
  ka: string;
  pl?: string;
  uk?: string;
  he?: string;
  ar?: string;
}

export interface BatumiNewsItem {
  slug: string;
  category: BatumiNewsCategory;
  status: BatumiNewsStatus;
  featuredOnHome: boolean;
  dateRange: LocalizedText;
  isoStartDate?: string;
  isoEndDate?: string;
  title: LocalizedText;
  summary: LocalizedText;
  keyDetails: {
    en: string[];
    ka: string[];
    pl?: string[];
    uk?: string[];
    he?: string[];
    ar?: string[];
  };
  venue: LocalizedText;
  mapsUrl?: string;
  admission: LocalizedText;
  localTip: LocalizedText;
  relatedTourSlug?: string;
  whatsappTopic: LocalizedText;
  image?: string;
  imageAlt?: LocalizedText;
}

export interface BatumiEssentialFact {
  id: string;
  kicker: LocalizedText;
  headline: LocalizedText;
  detail: LocalizedText;
  targetSlug: string;
  tone: 'coral' | 'sea' | 'forest';
}

export interface BatumiSeasonCalendarBlock {
  id: string;
  months: LocalizedText;
  title: LocalizedText;
  highlights: {
    en: string[];
    ka: string[];
    pl?: string[];
    uk?: string[];
    he?: string[];
    ar?: string[];
  };
  pairWithTourSlug: string;
  pairWithTourLabel: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
}

export interface BatumiNewsFaq {
  question: LocalizedText;
  answer: LocalizedText;
}

export type BatumiHistoryKind = 'update' | 'event-archive' | 'milestone';

export interface BatumiHistoryEntry {
  id: string;
  isoDate: string;
  dateLabel: LocalizedText;
  kind: BatumiHistoryKind;
  title: LocalizedText;
  summary: LocalizedText;
  nextEdition?: LocalizedText;
  relatedSlug?: string;
}

export const BATUMI_NEWS_META = {
  lastVerifiedIso: '2026-12-31',
  lastVerifiedEn: 'December 31, 2026',
  lastVerifiedKa: '31 დეკემბერი, 2026',
  lastVerifiedPl: '31 grudnia 2026',
  lastVerifiedUk: '31 грудня 2026',
  lastVerifiedHe: '31 בדצמבר 2026',
  lastVerifiedAr: '31 ديسمبر 2026',
} as const;

export const BATUMI_CATEGORY_LABELS: Record<
  BatumiNewsCategory,
  { en: string; ka: string; pl: string; uk: string; he: string; ar: string; badgeClass: string }
> = {
  events: {
    en: 'Events & Festivals',
    ka: 'ღონისძიებები და ფესტივალები',
    pl: 'Wydarzenia i festiwale',
    uk: 'Події та фестивалі',
    he: 'אירועים ופסטיבלים',
    ar: 'الفعاليات والمهرجانات',
    badgeClass: 'badge-coral',
  },
  projects: {
    en: 'City & Coast Projects',
    ka: 'ქალაქის და სანაპიროს პროექტები',
    pl: 'Projekty miejskie i wybrzeże',
    uk: 'Міські та прибережні проєкти',
    he: 'פרויקטים בעיר ובחוף',
    ar: 'مشاريع المدينة والساحل',
    badgeClass: 'badge-sea',
  },
  'travel-rules': {
    en: 'Travel Rules & Transport',
    ka: 'მგზავრობის წესები და ტრანსპორტი',
    pl: 'Zasady wjazdu i transport',
    uk: 'Правила в’їзду та транспорт',
    he: 'חוקי כניסה ותחבורה',
    ar: 'قواعد السفر والنقل',
    badgeClass: 'badge-forest',
  },
  seasonal: {
    en: 'Attractions & Season',
    ka: 'სეზონი და ლოკაციები',
    pl: 'Atrakcje i sezony',
    uk: 'Локації та сезони',
    he: 'אטרקציות ועונות',
    ar: 'المعالم والمواسم',
    badgeClass: 'badge-sea',
  },
};

export const BATUMI_STATUS_LABELS: Record<BatumiNewsStatus, LocalizedText> = {
  'happening-now': {
    en: 'Live Now (Dec–Jan)',
    ka: 'მიმდინარეობს (დეკ–იან)',
    pl: 'Trwa teraz (gru–sty)',
    uk: 'Триває зараз (груд–січ)',
    he: 'פעיל עכשיו (דצמ׳–ינו׳)',
    ar: 'مباشر الآن (ديسمبر–يناير)',
  },
  'happening-soon': {
    en: 'Happening Soon',
    ka: 'უახლოესი',
    pl: 'Wkrótce',
    uk: 'Незабаром',
    he: 'בקרוב',
    ar: 'قريباً',
  },
  'active-2026': {
    en: 'Active 2026–2027',
    ka: 'მოქმედი 2026–2027',
    pl: 'Aktywne 2026–2027',
    uk: 'Діє 2026–2027',
    he: 'פעיל 2026–2027',
    ar: 'سارٍ 2026–2027',
  },
  'planned-2027': {
    en: 'Planned 2027',
    ka: 'დაგეგმილი 2027',
    pl: 'Planowane 2027',
    uk: 'Заплановано 2027',
    he: 'מתוכנן ל-2027',
    ar: 'مخطط لعام 2027',
  },
  'annual-highlight': {
    en: 'Annual Highlight',
    ka: 'ყოველწლიური',
    pl: 'Coroczne',
    uk: 'Щорічна подія',
    he: 'אירוע שנתי',
    ar: 'حدث سنوي بارز',
  },
};

export const BATUMI_ESSENTIAL_FACTS: BatumiEssentialFact[] = [
  {
    id: 'fact-insurance',
    kicker: {
      en: 'Border Rule · Active Since Jan 1, 2026',
      ka: 'საზღვრის წესი · ძალაშია 1 იანვრიდან',
    },
    headline: {
      en: '30,000 GEL Travel Insurance Mandatory',
      ka: '30,000 ₾ სამოგზაურო დაზღვევა სავალდებულოა',
    },
    detail: {
      en: 'Required for all foreign visitors (including visa-free arrivals and minors) in English or Georgian.',
      ka: 'სავალდებულოა ყველა უცხოელი ვიზიტორისთვის (უვიზო რეჟიმის და ბავშვების ჩათვლით) EN ან KA ენაზე.',
    },
    targetSlug: 'mandatory-travel-insurance-2026',
    tone: 'forest',
  },
  {
    id: 'fact-dec20',
    kicker: {
      en: 'Live Now · Dec 25 – Jan 31, 2027',
      ka: 'მიმდინარეობს · 25 დეკ. – 31 იანვარი',
    },
    headline: {
      en: 'New Year’s Village, Jan Concerts & Goderdzi Open',
      ka: 'საახალწლო სოფელი, იანვრის კონცერტები და გოდერძი გახსნილია',
    },
    detail: {
      en: 'Europe Square Village runs through Jan 7, STAR Circus through Jan 17, and Goderdzi ski lifts are open daily.',
      ka: 'ევროპის მოედნის სოფელი 7 იანვრამდეა, STAR Circus — 17 იანვრამდე, გოდერძის საბაგიროები კი გახსნილია.',
    },
    targetSlug: 'new-years-village-europe-square',
    tone: 'coral',
  },
  {
    id: 'fact-airport',
    kicker: {
      en: 'Airport & Mobility · 2026–2027',
      ka: 'აეროპორტი და გზები · 2026–2027',
    },
    headline: {
      en: 'Batumi Airport Expanded to 1.7M Capacity',
      ka: 'ბათუმის აეროპორტი 1.7 მლნ მგზავრზე გაფართოვდა',
    },
    detail: {
      en: '18 check-in counters across ~41 destinations, plus active work on the 11.3 km Batumi–Sarpi bypass.',
      ka: '18 სარეგისტრაციო დახლი ~41 მიმართულებით და ბათუმი–სარფის 11.3 კმ შემოვლითი გზის მშენებლობა.',
    },
    targetSlug: 'batumi-airport-and-sarpi-bypass',
    tone: 'sea',
  },
  {
    id: 'fact-concierge',
    kicker: {
      en: 'One-Stop Local Desk · 24/7',
      ka: 'ადგილობრივი გიდების კონსულტაცია · 24/7',
    },
    headline: {
      en: 'Live Schedules, Tickets & 4x4 Transfers',
      ka: 'დღის განრიგი, ბილეთები და 4x4 ტრანსფერი',
    },
    detail: {
      en: 'Ask our Batumi guiding team to match city festivals, cable car hours, or Goderdzi snow updates to your dates.',
      ka: 'მოგვწერეთ WhatsApp-ში და ზუსტ თარიღებზე შეგირჩევთ ქალაქის ივენთებს, საბაგიროს გრაფიკს ან ტურს.',
    },
    targetSlug: 'attractions-hours-tickets-2026-2027',
    tone: 'forest',
  },
];

export const BATUMI_NEWS_ITEMS: BatumiNewsItem[] = [
  {
    slug: 'new-years-village-europe-square',
    category: 'events',
    status: 'happening-now',
    featuredOnHome: true,
    dateRange: {
      en: 'Open Now · Through Jan 7, 2027 (NYE Tonight)',
      ka: 'მიმდინარეობს · 7 იანვრის ჩათვლით (დღეს NYE გალა)',
    },
    isoStartDate: '2026-12-25',
    isoEndDate: '2027-01-07',
    title: {
      en: 'Batumi New Year’s Village at Europe Square & NYE–Jan 7 Concerts',
      ka: 'ბათუმის „საახალწლო სოფელი“ ევროპის მოედანზე და 7 იანვრამდე პროგრამა',
    },
    summary: {
      en: 'Europe Square and Memed Abashidze Ave host tonight’s free Dec 31 NYE Gala (Abkhazia State Ensemble, DJ Nugo & midnight fireworks) and stay open daily through Orthodox Christmas on Jan 7 with markets, kids’ shows, and Jan 2, 4 & 7 concerts.',
      ka: 'ევროპის მოედანსა და მ. აბაშიძის გამზირზე დღეს, 31 დეკემბერს, უფასო საახალწლო გალა-კონცერტი და შუაღამის ფოიერვერკია, ხოლო საახალწლო სოფელი 7 იანვრის ჩათვლით ყოველდღე მუშაობს (2, 4 და 7 იანვრის კონცერტები).',
    },
    keyDetails: {
      en: [
        'Dec 31 Tonight — NYE Gala & Fireworks: Official open-air New Year’s Eve Gala Concert at Europe Square featuring the Abkhazia State Ensemble, DJ Nugo, and midnight Black Sea fireworks; indoor Batumi NYE nights on TKT.ge include Restaurant Atlantis Gala Dinner, New Year at KIBE (MOLEN Batumi, Jan 1 from 01:00), Teatro Batumi (Ilkay Sencan + show-ballet), Rooms Hotel Batumi, Sheraton 360 Sky Bar, Le Méridien, and Lumi.',
        'Open daily Dec 25 – Jan 7: Local food & warm wine huts, handmade craft market, daytime children’s animators & fairy-tale characters, and evening live bands.',
        'Jan 2: Europe Square live concert featuring Niuvani.',
        'Jan 4: Europe Square live concert featuring Lazare Adamia.',
        'Jan 7 (Orthodox Christmas Finale): Grand closing concert at Europe Square with Liza Bagrationi, Nato Metonidze, and Kote Kipiani.',
      ],
      ka: [
        '31 დეკემბერი (დღეს) — გალა-კონცერტი და ფოიერვერკი: მთავარი უფასო საახალწლო გალა-კონცერტი ევროპის მოედანზე (აფხაზეთის სახელმწიფო ანსამბლი, DJ Nugo) და შუაღამის ფოიერვერკი; დახურულ სივრცეებში (TKT.ge) — Restaurant Atlantis გალა-ვახშამი, KIBE (MOLEN Batumi, 1 იან. 01:00-დან), Teatro Batumi (Ilkay Sencan + შოუ-ბალეტი), Rooms Hotel Batumi, Sheraton 360 Sky Bar, Le Méridien და Lumi.',
        'ყოველდღე 25 დეკემბრიდან 7 იანვრის ჩათვლით: გასტრონომიული და ხელნაკეთი ჯიხურები ევროპის მოედანსა და მემედ აბაშიძის გამზირზე, საბავშვო პროგრამები (ანიმატორები, ზღაპრის გმირები) და საღამოს კონცერტები.',
        '2 იანვარი: კონცერტი ევროპის მოედანზე — Niuvani.',
        '4 იანვარი: კონცერტი ევროპის მოედანზე — ლაზარე ადამია.',
        '7 იანვარი (შობის ფინალი): სეზონის დახურვის დიდი საშობაო კონცერტი ევროპის მოედანზე ლიზა ბაგრატიონის, ნატო მეტონიძის და კოტე ყიფიანის მონაწილეობით.',
      ],
    },
    venue: {
      en: 'Europe Square & Memed Abashidze Ave, Old Batumi',
      ka: 'ევროპის მოედანი და მემედ აბაშიძის გამზირი, ძველი ბათუმი',
    },
    mapsUrl: 'https://maps.google.com/?q=Europe+Square,+Batumi,+Georgia',
    admission: {
      en: 'Free open-air access (club & hotel galas ticketed separately)',
      ka: 'ღია სივრცე უფასოა (კლუბური და სასტუმრო ივენთები ბილეთით)',
    },
    localTip: {
      en: 'Europe Square is also one of our 4 official tour pickup stops—pair a morning Batumi Old Town Architecture Walk with late-afternoon hot wine and lights in the New Year’s Village.',
      ka: 'ევროპის მოედანი ჩვენი ტურების გასვლის ერთ-ერთი ოფიციალური წერტილია — დღისით ძველი ბათუმის არქიტექტურული სეირნობის შემდეგ საღამოს პირდაპირ საახალწლო სოფელში მოხვდებით.',
    },
    relatedTourSlug: 'batumi-architecture-walking-tour',
    whatsappTopic: {
      en: 'New Year in Batumi & Old Town Walk',
      ka: 'ბათუმის საახალწლო პროგრამა და ძველი ბათუმის ტური',
    },
    image: '/images/batumi-news/new-years-village.webp',
    imageAlt: {
      en: 'Illuminated Batumi central Christmas tree on Europe Square for the New Year Village and concert week',
      ka: 'ბათუმის ცენტრალური ნაძვის ხე ევროპის მოედანზე საახალწლო სოფლისა და კონცერტების დროს',
    },
  },
  {
    slug: 'batumi-winter-circus-theatre-concerts',
    category: 'events',
    status: 'happening-now',
    featuredOnHome: true,
    dateRange: {
      en: 'Dec 31, 2026 – Feb 2027 (TKT.ge & Biletebi.ge)',
      ka: '31 დეკემბერი, 2026 – თებერვალი, 2027 (TKT.ge / Biletebi.ge)',
    },
    isoStartDate: '2026-12-31',
    isoEndDate: '2027-02-25',
    title: {
      en: 'Jan–Feb 2027 Batumi Stage: TKT.ge & Biletebi.ge Lineup, Circus & Drama Theatre',
      ka: 'იანვარი–თებერვალი 2027 ბათუმში: TKT.ge და Biletebi.ge აფიშა, ცირკი და თეატრი',
    },
    summary: {
      en: 'Batumi-only listings from TKT.ge and Biletebi.ge: KIBE NYE clubbing, Mamaflex & Salio at Rooms (Jan 1–2), Vertepi Christmas play at Pushka (Jan 4–6), Tamara Gverdtsiteli (Jan 6), Zero People (Jan 10), STAR Circus (through Jan 17), and Batumi Drama Theatre winter premieres (Jan 14 – Feb 25).',
      ka: 'მხოლოდ ბათუმის აფიშა TKT.ge-დან და Biletebi.ge-დან: KIBE NYE, Mamaflex & Salio Rooms-ში (1–2 იან.), „ვერტეპი“ Pushka-ში (4–6 იან.), თამარ გვერდწითელი (6 იან.), Zero People (10 იან.), STAR Circus (17 იან.-მდე) და დრამატული თეატრის პრემიერები (14 იან. – 25 თებ.).',
    },
    keyDetails: {
      en: [
        'Through Jan 17 — STAR Circus Georgia (Batumi Circus Arena · Biletebi.ge / TKT.ge): Animal-free international New Year show with acrobats, illusionists & clowns from Brazil, Africa, Ukraine, Turkey & Hungary.',
        'Jan 1–2 (TKT.ge) — KIBE (MOLEN Batumi, starts Jan 1 at 01:00) electronic multi-stage New Year night; MAMAFLEX & SALIO with Luka Baramishvili at Rooms Hotel Batumi (21:00–22:00); Pavel Fakhrtdinov at Kultura (Jan 2).',
        'Jan 4–6 (TKT.ge) — Christmas play “Vertepi” by Theatre La Pushkin at Pushka Art Space, Batumi; Jan 6 (19:00) — Tamara Gverdtsiteli solo concert at Batumi State Music Center; Jan 10 (20:00) — Zero People (“Zerozhdestvo”) at Kultura.',
        'Jan 13–14 (Old New Year / Bedoba) & Jan 23 — Festive dinners and live acoustic/DJ nights across Batumi (Rooms, Le Méridien, Radisson Umami, Teatro hosting Linda on Jan 23).',
        'Jan 14 – Feb 25 — Batumi Drama Theatre (Biletebi.ge): Flight LP 43-20 (16+, Jan 14–Feb 6, from 10 GEL), The Spineless One (Jan 17–Feb 12, 25 GEL), House in the Clouds (Jan 22–Feb 25, 25 GEL), Diaries of “A” (16+, Jan 24–Feb 7, 25 GEL), and Premiere: Queen Margot: Tour de Nesle (18+, Jan 30–Feb 18, from 10 GEL).',
      ],
      ka: [
        '17 იანვრის ჩათვლით — STAR Circus Georgia (ბათუმის ცირკი · Biletebi.ge / TKT.ge): ცხოველების გარეშე საერთაშორისო შოუ ბრაზილიელი, აფრიკელი, უკრაინელი, თურქი და უნგრელი არტისტებით.',
        '1–2 იანვარი (TKT.ge) — KIBE (MOLEN Batumi, 1 იან. 01:00-დან) ელექტრონული მუსიკის ღამე; MAMAFLEX & SALIO და ლუკა ბარამიშვილი Rooms Hotel Batumi-ში (21:00–22:00); პაველ ფახრტდინოვი Kultura-ში (2 იან.).',
        '4–6 იანვარი (TKT.ge) — საშობაო სპექტაკლი „ვერტეპი“ (თეატრი ლა პუშკინი, სივრცე Pushka, ბათუმი); 6 იან. (19:00) — თამარ გვერდწითელი მუსიკალურ ცენტრში; 10 იან. (20:00) — Zero People Kultura-ში.',
        '13–14 იანვარი (ძველით ახალი წელი / ბედობა) და 23 იანვარი — სადღესასწაულო საღამოები ბათუმში (Rooms, Le Méridien, Radisson Umami, Teatro — Linda 23 იანვარს).',
        '14 იანვარი – 25 თებერვალი — ბათუმის დრამატული თეატრი (Biletebi.ge): „ფრენა LP 43-20“ (16+, 14 იან.–6 თებ., 10 ₾-დან), „უსულგულო“ (17 იან.–12 თებ., 25 ₾), „სახლი ღრუბლებში“ (22 იან.–25 თებ., 25 ₾), „„ა“-ს დღიურები“ (16+, 24 იან.–7 თებ., 25 ₾) და პრემიერა „დედოფალი მარგო: ნელის კოშკი“ (18+, 30 იან.–18 თებ., 10 ₾-დან).',
      ],
    },
    venue: {
      en: 'Batumi Circus, KIBE, Pushka, State Music Center, Rooms, Kultura, Teatro & Drama Theatre',
      ka: 'ბათუმის ცირკი, KIBE, Pushka, მუსიკალური ცენტრი, Rooms, Kultura, Teatro და დრამატული თეატრი',
    },
    admission: {
      en: 'From 10–25 GEL (Drama Theatre) · TKT.ge & Biletebi.ge',
      ka: '10–25 ₾-დან (დრამატული თეატრი) · TKT.ge და Biletebi.ge',
    },
    localTip: {
      en: 'Holiday circus matinees (through Jan 17) and Jan 6 / Jan 10 concerts sell out early—ask our WhatsApp desk if you want help finding official tickets or pairing a show with a morning tour.',
      ka: '17 იანვრამდე საცირკო წარმოდგენებისა და 6 / 10 იანვრის კონცერტების ბილეთები წინასწარ იყიდება — მოგვწერეთ WhatsApp-ში, თუ გსურთ შოუს დღის ტურთან შეთავსება.',
    },
    relatedTourSlug: 'batumi-architecture-walking-tour',
    whatsappTopic: {
      en: 'January 2027 Batumi Concerts, Circus & Theatre Schedule',
      ka: 'იანვარი 2027 ბათუმის კონცერტები, ცირკი და თეატრის აფიშა',
    },
    image: '/images/batumi-news/star-circus-winter.webp',
    imageAlt: {
      en: 'STAR Circus Batumi New Year program poster featuring acrobats, festive acts, and December 19 to January 17 dates',
      ka: 'ბათუმის ცირკისა და STAR Circus-ის საახალწლო პროგრამის აფიშა 19 დეკემბრიდან 17 იანვრამდე',
    },
  },
  {
    slug: 'goderdzi-winter-season-2026-2027',
    category: 'seasonal',
    status: 'happening-now',
    featuredOnHome: true,
    dateRange: {
      en: 'Open Now (Since Dec 20) · Peak Powder in Jan 2027',
      ka: 'გახსნილია (20 დეკ.-დან) · პიკის თოვლი იანვარში',
    },
    isoStartDate: '2026-12-20',
    isoEndDate: '2027-04-01',
    title: {
      en: 'Goderdzi Ski Resort Open for 2026–2027 · January Snow & Access Guide',
      ka: 'გოდერძის სათხილამურო კურორტი გახსნილია · 2026–2027 იანვრის გზამკვლევი',
    },
    summary: {
      en: 'Adjara’s alpine ski resort officially opened on Dec 20, 2026. January traditionally delivers the deepest Black Sea powder—with strict 4x4 winter access via Khulo only.',
      ka: 'აჭარის სამთო კურორტი გოდერძი 20 დეკემბერს ოფიციალურად გაიხსნა. იანვარში კურორტზე ყველაზე ღრმა თოვლი ფიქსირდება — ასვლა შესაძლებელია მხოლოდ ბათუმი–ხულოს მხრიდან 4x4-ით.',
    },
    keyDetails: {
      en: [
        'Lifts & hours: Officially open since Dec 20, operating generally 10:00–17:00 (weather-dependent). The 8-seat Zanka gondola and base magic carpet lead early-season runs while the Chanchakhi chairlift & upper terrain operate as snow depth builds.',
        'January snow & weather outlook: Daytime temps typically run -2°C to -7°C (around -9°C at night), preserving deep, reliable Black Sea powder across ~8+ km of groomed pistes and freeride zones.',
        'Ski passes & live status: Day passes, multi-day tickets, and the MultiSki pass (covering Goderdzi, Gudauri, Bakuriani & Mestia) follow 2026–27 tiered tariffs; verify live lift status every morning on mta.ski.',
        'Critical winter road rule: Goderdzi is ~110–112 km (3–4 hours) from Batumi via Khulo. In winter, the eastern pass toward Akhaltsikhe is closed by snow—approach ONLY from the Batumi/Khulo side with 4x4, winter tires, and snow chains.',
        'Travel insurance reminder: Foreign visitors must hold valid accident/health insurance (min. 30,000 GEL), and winter-sports coverage is advised for off-piste skiing.',
      ],
      ka: [
        'საბაგიროები და გრაფიკი: კურორტი ოფიციალურად გაიხსნა 20 დეკემბერს და მუშაობს ძირითადად 10:00–17:00 (ამინდის მიხედვით). ადრეულ სეზონზე წამყვანია 8-ადგილიანი ზანკას გონდოლა და საბაზისო საბავშვო ხალიჩა, ხოლო ჭანჭახის სავარძელი და ზედა ტრასები თოვლის საფარის მატებასთან ერთად მუშაობს.',
        'იანვრის თოვლი და ამინდი: დღის ტემპერატურა ძირითადად -2°C-დან -7°C-მდეა (ღამით ~-9°C), რაც ~8+ კმ მომზადებულ ტრასებსა და ფრაირაიდის ზონებში ღრმა და ხარისხიან თოვლს ინარჩუნებს.',
        'აბონემენტები და სტატუსი: მოქმედებს დღის, მრავალდღიანი და MultiSki აბონემენტები (გოდერძი, გუდაური, ბაკურიანი, მესტია) 2026–27 დიფერენცირებული ტარიფებით; საბაგიროების ყოველდღიური სტატუსი შეამოწმეთ mta.ski-ზე.',
        'გზის აუცილებელი წესი ზამთარში: გოდერძი ბათუმიდან ~110–112 კმ-შია (3–4 სთ ხულოს გავლით). ზამთარში ახალციხის მხრიდან უღელტეხილი იკეტება — მგზავრობა შესაძლებელია მხოლოდ ბათუმი–ხულოს მხრიდან 4x4 ავტომობილით, ზამთრის საბურავებით და ჯაჭვებით.',
        'უსაფრთხოება: გაითვალისწინეთ სავალდებულო დაზღვევა (მინ. 30,000 ₾); სათხილამუროდ სასურველია ზამთრის სპორტის დაფარვაც.',
      ],
    },
    venue: {
      en: 'Goderdzi Resort, Khulo Municipality (~110 km east of Batumi)',
      ka: 'კურორტი გოდერძი, ხულოს მუნიციპალიტეტი (~110 კმ ბათუმიდან)',
    },
    mapsUrl: 'https://maps.google.com/?q=Goderdzi+Ski+Resort,+Adjara,+Georgia',
    admission: {
      en: 'Day & MultiSki passes via mta.ski (2026–27 tiered tariffs)',
      ka: 'დღის და MultiSki პასები საიტზე mta.ski (2026–27 ტარიფებით)',
    },
    localTip: {
      en: 'Want deep alpine snow around Goderdzi and Frozen Green Lake without driving mountain passes yourself? Join our guided 3-Day Goderdzi & Frozen Green Lake Snowshoe Adventure or book a 4x4 transfer.',
      ka: 'თუ გსურთ გოდერძისა და გაყინული მწვანე ტბის ნახვა მთის გზებზე დამოუკიდებლად მგზავრობის რისკის გარეშე, შემოგვიერთდით 3-დღიან სათხილამურო/თოვლფეხების ტურზე ან დაჯავშნეთ 4x4 ტრანსფერი.',
    },
    relatedTourSlug: 'goderdzi-green-lake-snowshoe-3-day',
    whatsappTopic: {
      en: 'Goderdzi 4x4 Transfer / 3-Day Snowshoe Tour',
      ka: 'გოდერძის 4x4 ტრანსფერი და 3-დღიანი თოვლფეხების ტური',
    },
    image: '/images/batumi-news/goderdzi-resort.webp',
    imageAlt: {
      en: 'Goderdzi Ski Resort alpine slopes, pine forest, and winter lodge panorama in high-mountain Adjara',
      ka: 'კურორტ გოდერძის დათოვლილი ფერდობები, წიწვოვანი ტყე და სათხილამურო ზონა აჭარაში',
    },
  },
  {
    slug: 'mandatory-travel-insurance-2026',
    category: 'travel-rules',
    status: 'active-2026',
    featuredOnHome: true,
    dateRange: {
      en: 'In Effect Since Jan 1, 2026',
      ka: 'ძალაშია 2026 წლის 1 იანვრიდან',
    },
    isoStartDate: '2026-01-01',
    title: {
      en: 'Mandatory 30,000 GEL Health & Accident Insurance for All Tourists',
      ka: 'სავალდებულო 30,000 ₾ სამოგზაურო დაზღვევა საქართველოში შემომსვლელთათვის',
    },
    summary: {
      en: 'Under Georgia’s Law “On Tourism,” every foreign visitor entering Batumi Airport, Sarpi border, or any port of entry must hold valid health & accident coverage of at least 30,000 GEL.',
      ka: '„ტურიზმის შესახებ“ კანონით, 2026 წლის 1 იანვრიდან საქართველოში შემომსვლელ ყველა უცხოელ სტუმარს (მათ შორის უვიზო ქვეყნებიდან) უნდა ჰქონდეს მინიმუმ 30,000 ლარის დაზღვევა.',
    },
    keyDetails: {
      en: [
        'Minimum coverage: 30,000 GEL covering emergency health and accident care for the entire duration of stay from arrival date to departure date.',
        'Accepted format & language: Issued by a Georgian or foreign insurer, presented as a printed document or digital PDF on your phone in English or Georgian.',
        'Mandatory fields: Policy must state the parties, covered territory (Georgia), start/end dates, covered risks, coverage limit (≥30,000 GEL), and premium payment details.',
        'Who needs it: Leisure tourists, visa-free travelers (EU, US, UK, Israel, GCC, etc.), short-term business visitors, digital nomads, and children/minors.',
        'Border enforcement: Passport control officers at Batumi Airport and Sarpi land crossing may request proof on arrival—missing a compliant policy can result in refused entry.',
        'Exemptions: Georgian residence permit holders, registered locally employed foreign nationals (with contract), diplomatic/official passport holders, and international freight/passenger drivers.',
      ],
      ka: [
        'მინიმალური ლიმიტი: 30,000 ლარი, რომელიც ფარავს ჯანმრთელობისა და უბედური შემთხვევის გადაუდებელ ხარჯებს საქართველოში ყოფნის მთელ პერიოდზე (ჩამოსვლიდან გამგზავრებამდე).',
        'ფორმატი და ენა: მიიღება როგორც ქართული, ისე უცხოური სადაზღვევო კომპანიის პოლისი — ბეჭდური ან ელექტრონული PDF ვერსია ინგლისურ ან ქართულ ენაზე.',
        'პოლისში მითითებული უნდა იყოს: მხარეები, დაფარვის ტერიტორია (საქართველო), მოქმედების ზუსტი ვადები, სადაზღვევო რისკები, ლიმიტი (≥30,000 ₾) და პრემიის გადახდის ინფორმაცია.',
        'ვის ეხება: ყველა ტურისტს (უვიზო რეჟიმის მქონე ქვეყნების მოქალაქეების ჩათვლით), საქმიან ვიზიტორებს, ციფრულ ნომადებსა და არასრულწლოვნებს.',
        'კონტროლი საზღვარზე: ბათუმის აეროპორტსა და სარფის გამშვებ პუნქტზე მესაზღვრეს შეუძლია მოითხოვოს პოლისის წარდგენა; მისი არქონისას შესაძლოა ქვეყანაში შესვლაზე უარი ითქვას.',
        'გამონაკლისები: საქართველოს ბინადრობის ნებართვის მქონე პირები, საქართველოში ოფიციალურად დასაქმებული უცხოელები (კონტრაქტით), დიპლომატიური/სამსახურებრივი პასპორტების მფლობელები და საერთაშორისო გადაზიდვების მძღოლები.',
      ],
    },
    venue: {
      en: 'All Georgian Ports of Entry (Batumi Airport BUS & Sarpi Border)',
      ka: 'საქართველოს ყველა სასაზღვრო პუნქტი (ბათუმის აეროპორტი და სარფი)',
    },
    admission: {
      en: 'Check policy before flight or Sarpi border crossing',
      ka: 'აუცილებელია საზღვრის კვეთამდე მზად გქონდეთ',
    },
    localTip: {
      en: 'Download an English PDF copy of your insurance certificate onto your phone before boarding so you are never dependent on airport Wi-Fi at passport control.',
      ka: 'სასტუმროებს, გიდებს და პარტნიორ სააგენტოებს გირჩევთ, სტუმრებს ჩამოსვლამდე შეახსენოთ ინგლისურენოვანი PDF პოლისის ტელეფონში შენახვა.',
    },
    whatsappTopic: {
      en: 'Batumi Arrival & 2026 Travel Rules Question',
      ka: '2026 წლის საქართველოში შემოსვლის წესები და ტრანსფერი',
    },
    image: '/images/batumi-news/batumi-city-welcome.webp',
    imageAlt: {
      en: 'Batumi illuminated cityscape and modern coastal high-rises welcoming visitors arriving under Georgia 2026 entry rules',
      ka: 'ბათუმის განათებული სანაპირო პანორამა საქართველოში 2026 წლის შემოსვლის ახალი წესების ფონზე',
    },
  },
  {
    slug: 'batumi-coastal-mega-projects-2026-2027',
    category: 'projects',
    status: 'planned-2027',
    featuredOnHome: true,
    dateRange: {
      en: '2026–2028 Urban & Coastal Transformation',
      ka: '2026–2028 წლების ურბანული და სანაპირო პროექტები',
    },
    title: {
      en: 'Batumi Waterfront Overhaul, Ambassadori Island & Gonio Yachts',
      ka: 'ბათუმის სანაპირო ზოლის განახლება, ამბასადორის კუნძული და გონიოს მარინა',
    },
    summary: {
      en: 'Major off-season embankment reconstruction, the 84-hectare Ambassadori artificial island, Gonio’s yacht marina, Chakvi’s Petra Sea Resort, and 2027 urban parking projects are reshaping Adjara’s coast.',
      ka: 'ბათუმის ცენტრალური სანაპიროს 5–7 კმ-იანი რეკონსტრუქცია, 84 ჰექტარიანი ამბასადორის კუნძული, გონიოს იახტ-მარინა და 2027 წლის მუნიციპალური პარკინგები ქალაქის იერსახეს ცვლის.',
    },
    keyDetails: {
      en: [
        'Central Embankment Reconstruction (2026–2027 off-seasons): Multi-million-dollar upgrade along 5–7 km of Batumi’s coast adding modernized promenade lighting, beach zones, and recreation complexes.',
        'Ambassadori Island Batumi: 84-hectare artificial island project on the Black Sea coast (masterplanned with Arup & SHoP Architects) combining public parks, marinas, hotels, and residences.',
        'Luxury Coastline Expansion: Construction is underway on Cipriani Batumi, Gonio Yachts & Marina (Eagle Hills) plus Wyndham Grand Batumi Gonio to the south, and Petra Sea Resort with Accor’s Pullman residences in Chakvi to the north (deliveries spanning 2026–2028).',
        '2027 Municipal Mobility Plan: Draft Batumi 2027 budget targets congestion relief via underground parking hubs near City Hall, the University, and central squares, plus new street connections linking Heroes Alley and Tbel Abuseridze Street.',
      ],
      ka: [
        'ცენტრალური სანაპირო ზოლის რეკონსტრუქცია: 2026–2027 წლების არასეზონურ პერიოდებში დაგეგმილია ბათუმის 5–7 კმ-იანი ზღვისპირა ზოლის მასშტაბური განახლება — ახალი განათებით, სარეკრეაციო და სანაპირო კომპლექსებით.',
        'ამბასადორის კუნძული ბათუმი: 84 ჰექტარზე გაშლილი ხელოვნური კუნძულის პროექტი (Arup და SHoP Architects-ის ჩართულობით), რომელიც აერთიანებს მარინას, სასტუმროებსა და საზოგადოებრივ პარკებს.',
        'გონიო–კვარიათი და ჩაქვი: სამხრეთით მიმდინარეობს Cipriani Batumi-ს, Eagle Hills-ის Gonio Yachts & Marina-სა და Wyndham Grand Batumi Gonio-ს პროექტები; ჩრდილოეთით (ჩაქვი/პეტრა) კი ვითარდება Petra Sea Resort და Accor-ის Pullman რეზიდენციები (2026–2028 ფაზები).',
        'ბათუმის 2027 წლის საგზაო და პარკინგის გეგმა: მუნიციპალური პროექტები ფოკუსირებულია მიწისქვეშა პარკინგებზე (მერიასთან, უნივერსიტეტთან და მოედნებთან) და გმირთა ხეივანსა და ტბელ აბუსერიძეს შორის კავშირების გაუმჯობესებაზე.',
      ],
    },
    venue: {
      en: 'Batumi Boulevard, New Boulevard, Gonio & Chakvi Coastline',
      ka: 'ბათუმის ბულვარი, ახალი ბულვარი, გონიო და ჩაქვის სანაპირო',
    },
    admission: {
      en: 'Public Boulevard access free; construction zones fenced safely',
      ka: 'ბულვარის საფეხმავლო ზონა უფასოა; სამშენებლო ზონები გამიჯნულია',
    },
    localTip: {
      en: 'Want to understand how 19th-century oil-port mansions meet today’s skyscraper skyline and artificial island plans? Join our 3-hour Batumi Architecture Walk.',
      ka: 'გაინტერესებთ, როგორ ერწყმის ძველი ბათუმის პორტო-ფრანკოს ეპოქის შენობები თანამედროვე ცათამბჯენებსა და სანაპირო მეგაპროექტებს? შემოგვიერთდით 3-საათიან არქიტექტურულ ტურში.',
    },
    relatedTourSlug: 'batumi-architecture-walking-tour',
    whatsappTopic: {
      en: 'Batumi Architecture & Urban History Tour',
      ka: 'ბათუმის არქიტექტურული და თანამედროვე პროექტების ტური',
    },
    image: '/images/batumi-news/coastal-mega-projects.webp',
    imageAlt: {
      en: 'Aerial twilight panorama of Batumi coastline and expanding peninsula waterfront investment corridor',
      ka: 'ბათუმის სანაპირო ზოლისა და ნახევარკუნძულის საინვესტიციო პანორამის ხედი ზემოდან',
    },
  },
  {
    slug: 'batumi-airport-and-sarpi-bypass',
    category: 'travel-rules',
    status: 'active-2026',
    featuredOnHome: false,
    dateRange: {
      en: '2026–2029 Infrastructure & Aviation',
      ka: '2026–2029 სატრანსპორტო და საავიაციო სიახლეები',
    },
    title: {
      en: 'Batumi Airport Terminal Expansion (~41 Routes) & Batumi–Sarpi Bypass',
      ka: 'ბათუმის აეროპორტის გაფართოება (~41 მიმართულება) და ბათუმი–სარფის მაგისტრალი',
    },
    summary: {
      en: 'TAV Georgia’s ~$5M terminal upgrade boosts Batumi Airport (BUS) toward 1.7M annual passengers, while construction has started on the $311M+ Batumi–Sarpi coastal bypass highway.',
      ka: 'TAV Georgia-ს ~$5 მლნ-იანი გაფართოებით ბათუმის აეროპორტის გამტარუნარიანობა 1.7 მლნ მგზავრამდე გაიზარდა; დაიწყო ბათუმი–სარფის 11.3 კმ-იანი შემოვლითი მაგისტრალის მშენებლობაც.',
    },
    keyDetails: {
      en: [
        'Batumi International Airport (BUS) upgrade: Added ~1,000 m² of operational space, expanded check-in counters from 14 to 18, upgraded passport control & baggage speeds, lifting annual capacity from 1.3M toward 1.7M passengers (~10% projected traffic growth).',
        'Flight network: ~41 international destinations linking Batumi directly with hubs such as Istanbul, Tel Aviv, Dubai, Europe, and Central Asia, plus seasonal domestic Tbilisi–Batumi flights on Georgian Airways.',
        'Batumi–Sarpi Bypass Highway: Construction has begun on the 11.3 km section ($311M+ project, featuring a 7.6 km tunnel and bridges) over a 48-month build window to eventually bypass heavy summer traffic through Gonio and Kvariati toward the Turkish border.',
      ],
      ka: [
        'ბათუმის საერთაშორისო აეროპორტი (BUS): დაახლოებით $5 მლნ-იანი ინვესტიციით ტერმინალი ~1,000 მ²-ით გაფართოვდა, სარეგისტრაციო დახლები 14-დან 18-მდე გაიზარდა, დაჩქარდა პასპორტ-კონტროლი და ბარგის გაცემა (წლიური გამტარუნარიანობა 1.3 მლნ-დან ~1.7 მლნ მგზავრამდე).',
        'საავიაციო კავშირები: ბათუმი უკავშირდება ~41 მიმართულებას (მათ შორის სტამბოლი, თელ-ავივი, დუბაი, ევროპა და ცენტრალური აზია), ასევე მოქმედებს სეზონური შიდა ფრენები თბილისი–ბათუმის ხაზზე.',
        'ბათუმი–სარფის შემოვლითი გზა: დაიწყო 11.3 კმ-იანი მონაკვეთის მშენებლობა ($311 მლნ+, 7.6 კმ-იანი გვირაბით და ხიდებით, 48-თვიანი ვადით), რაც გონიო–კვარიათის საცობებს განტვირთავს თურქეთის საზღვართან.',
      ],
    },
    venue: {
      en: 'Batumi International Airport (BUS) & Gonio–Sarpi Corridor',
      ka: 'ბათუმის საერთაშორისო აეროპორტი (BUS) და გონიო–სარფის დერეფანი',
    },
    mapsUrl: 'https://maps.google.com/?q=Batumi+International+Airport,+Georgia',
    admission: {
      en: 'Allow extra transfer buffer near Gonio/Kvariati during peak hours',
      ka: 'პიკის საათებში გონიო–სარფის გზაზე გაითვალისწინეთ დამატებითი დრო',
    },
    localTip: {
      en: 'Landing at Batumi Airport or crossing from Sarpi? Message us your flight time—we coordinate hotel drop-offs and direct starts for Mtirala or Machakhela tours.',
      ka: 'ბათუმის აეროპორტში ჩამოფრენის ან სარფის საზღვრის გადმოკვეთის შემდეგ შეგვიძლია დაგეხმაროთ ტრანსფერისა და აჭარის ეროვნული პარკების ტურების შეუფერხებელ დაგეგმვაში.',
    },
    relatedTourSlug: 'machakhela-guided-hiking',
    whatsappTopic: {
      en: 'Batumi Airport / Sarpi Transfer & Adjara Tours',
      ka: 'ბათუმის აეროპორტის / სარფის ტრანსფერი და აჭარის ტურები',
    },
    image: '/images/batumi-news/batumi-gateway-stadium.webp',
    imageAlt: {
      en: 'Modern Adjara Stadium and Heroes Alley boulevard gateway connecting Batumi Airport corridor with the coast',
      ka: 'აჭარაბეთ არენა და გმირთა ხეივანი — ბათუმის აეროპორტისა და სარფის მიმართულების ურბანული დერეფანი',
    },
  },
  {
    slug: 'attractions-hours-tickets-2026-2027',
    category: 'seasonal',
    status: 'active-2026',
    featuredOnHome: false,
    dateRange: {
      en: 'Updated Hours & Ticket Tariffs (2026–2027)',
      ka: 'განახლებული საათები და ბილეთების ფასები (2026–2027)',
    },
    title: {
      en: 'Batumi Botanical Garden, Argo Cable Car & Mtirala Park Visitor Guide',
      ka: 'ბოტანიკური ბაღის, არგოს საბაგიროს და მტირალას პარკის ზუსტი გრაფიკი და ფასები',
    },
    summary: {
      en: 'Exact verified opening hours, 2026–2027 ticket tariffs, weather warnings, and payment rules for Batumi’s three most-visited nature & viewpoint landmarks.',
      ka: 'ბათუმისა და მისი შემოგარენის სამი მთავარი ღირსშესანიშნაობის გადამოწმებული სამუშაო საათები, 2026–2027 წლების ტარიფები და პრაქტიკული წესები ერთ სივრცეში.',
    },
    keyDetails: {
      en: [
        'Batumi Botanical Garden (Green Cape, 9 km north): Open daily 09:00–18:30 (Oct–Apr) and 09:00–20:00 (May–Sep). Entry: 25 GEL foreign visitors, 10 GEL Georgian citizens, under 6 free. Tickets sold physically at the 3 entrance cash desks (cards accepted at main gate).',
        'Argo Cable Car (1 Bako Street, 250m elevation): Open daily 10:00–21:00/22:00 (extended up to midnight in peak summer; pauses during high winds). Round-trip: 39 GEL (ages 12+), 9 GEL (ages 5–11), under 5 free; one-way tickets are generally not sold.',
        'Mtirala National Park (~25–30 km from Batumi): No general park entrance fee. Visitor center runs ~10:00–18:00 in main season; optional zipline (~15–20 GEL) and rope park (15 GEL family / 20 GEL adult) operate roughly May–October.',
      ],
      ka: [
        'ბათუმის ბოტანიკური ბაღი (მწვანე კონცხი, 9 კმ ჩრდილოეთით): ყოველდღე 09:00–18:30 (ოქტომბერი–აპრილი) და 09:00–20:00 (მაისი–სექტემბერი). ბილეთი: უცხოელი ვიზიტორი 25 ₾, საქართველოს მოქალაქე 10 ₾, 6 წლამდე უფასო. ბილეთი იყიდება ადგილზე 3 სალაროში (მთავარ შესასვლელში ბარათით გადახდაც მოქმედებს).',
        'არგოს საბაგირო (ბაქოს ქ. 1, 250 მ სიმაღლე): ყოველდღე 10:00–21:00/22:00 (ზაფხულში შუაღამემდე; ძლიერ ქარში დროებით ჩერდება). ორმხრივი ბილეთი: 12+ წელი — 39 ₾, 5–11 წელი — 9 ₾, 5 წლამდე უფასო (ცალმხრივი ბილეთი ჩვეულებრივ არ იყიდება).',
        'მტირალას ეროვნული პარკი (~25–30 კმ ბათუმიდან): პარკში შესვლა უფასოა. ვიზიტორთა ცენტრი სეზონზე მუშაობს ~10:00–18:00; ზიპლაინი (~15–20 ₾) და თოკების პარკი (15 ₾ საოჯახო / 20 ₾ უფროსების) მუშაობს მაისი–ოქტომბრის პერიოდში.',
      ],
    },
    venue: {
      en: 'Green Cape · 1 Bako St (Argo) · Chakvistavi (Mtirala)',
      ka: 'მწვანე კონცხი · ბაქოს ქ. 1 (არგო) · ჩაქვისთავი (მტირალა)',
    },
    mapsUrl: 'https://maps.google.com/?q=Batumi+Botanical+Garden,+Georgia',
    admission: {
      en: 'Mtirala Free · Botanical 25 GEL · Argo 39 GEL (round-trip)',
      ka: 'მტირალა უფასო · ბოტანიკური 25 ₾ · არგო 39 ₾',
    },
    localTip: {
      en: 'Our Mtirala + Botanical Garden Combo Tour already includes the 25 GEL Botanical Garden ticket upfront—zero surprise gate fees—and Argo Cable Car is one of our 4 official pickup hubs.',
      ka: 'ჩვენს „მტირალა + ბოტანიკური ბაღის“ კომბინირებულ ტურში ბოტანიკური ბაღის 25 ₾-იანი ბილეთი უკვე შედის, ხოლო არგოს საბაგირო ჩვენი ოფიციალური გასვლის პუნქტია.',
    },
    relatedTourSlug: 'mtirala-botanical-garden-tour',
    whatsappTopic: {
      en: 'Mtirala & Botanical Garden Combo (Ticket Included)',
      ka: 'მტირალა და ბოტანიკური ბაღი (ბილეთი შედის)',
    },
    image: '/images/batumi-news/batumi-boulevard-attractions.webp',
    imageAlt: {
      en: 'Ali and Nino kinetic sculpture on Batumi Seaside Boulevard at Miracle Park',
      ka: 'ალი და ნინოს სკულპტურა ბათუმის ზღვისპირა ბულვარსა და საოცრებათა პარკში',
    },
  },
  {
    slug: 'batumoba-and-summer-festival-2027',
    category: 'events',
    status: 'planned-2027',
    featuredOnHome: false,
    dateRange: {
      en: 'May – June 2027 (Spring / Summer Opening)',
      ka: 'მაისი – ივნისი 2027 (გაზაფხული / ზაფხულის გახსნა)',
    },
    title: {
      en: 'Batumoba City Day & Official Batumi Summer Festival 2027',
      ka: '„ბათუმობა“ და ზაფხულის ტურისტული სეზონის გახსნის ფესტივალი 2027',
    },
    summary: {
      en: 'Batumi celebrates its annual city heritage during Batumoba before kicking off the Black Sea beach season in mid-June with free open-air concerts around Miracle Park and the Alphabet Tower.',
      ka: 'ქალაქის ტრადიციული დღესასწაული „ბათუმობა“ და ივნისის შუა რიცხვებში საოცრებათა პარკში გამართული „ზაფხულის ფესტივალი“ უფასო კონცერტებითა და სანაპირო აქტივობებით.',
    },
    keyDetails: {
      en: [
        'Batumoba City Day: Open-air street theater, historical reenactments across Old Batumi & Europe Square, artisan food/craft markets, live concerts, and coastal fireworks (municipal date confirmed annually).',
        'Summer Festival (mid-June): Official opening of Batumi’s summer season by the Alphabet Tower & Miracle Park—free-entry beachfront stage with Georgian & international bands, DJs, light shows, and wine/food pop-ups.',
        'Spring nature peak: May–June also brings peak waterfall flow and blooming Pontic rhododendron across Mtirala National Park and Kolkheti Wetlands.',
      ],
      ka: [
        'ბათუმობა (ქალაქის დღე): ქუჩის თეატრი, ისტორიული ინსტალაციები ძველ ბათუმსა და ევროპის მოედანზე, კულინარიული და ხელნაკეთი გამოფენები, კონცერტები და ფეიერვერკი.',
        'ზაფხულის ფესტივალი (ივნისის შუა რიცხვები): საზაფხულო ტურისტული სეზონის ოფიციალური გახსნა საოცრებათა პარკში (ანბანის კოშკთან) — უფასო ღია ცის ქვეშ კონცერტები, ბენდები, DJ-ები, სანაპირო ზონები და ღვინის კუთხეები.',
        'ბუნების პიკი: მაისი–ივნისი საუკეთესო დროა მტირალას ჩანჩქერებისა და აყვავებული პონტოური შქერის სანახავად.',
      ],
    },
    venue: {
      en: 'Miracle Park (Alphabet Tower), Batumi Boulevard & Old Town',
      ka: 'საოცრებათა პარკი (ანბანის კოშკი), ბათუმის ბულვარი და ძველი ბათუმი',
    },
    admission: {
      en: 'Free public festival zones',
      ka: 'ღია ფესტივალები უფასოა',
    },
    localTip: {
      en: 'Spend the morning cooling off under Mtirala’s rainforest waterfall canopy at 10:00 AM, return by ~16:15, and enjoy Batumi’s free evening Summer Festival concerts on the coast.',
      ka: 'იდეალური განრიგი მაისი–ივნისში: დილის 10:00-ზე გასვლა მტირალას ჩანჩქერზე, 16:15-ზე ბათუმში დაბრუნება და საღამოს ზღვისპირა ფესტივალზე დასწრება.',
    },
    relatedTourSlug: 'mtirala-lake-waterfall-hike',
    whatsappTopic: {
      en: 'May–June 2027 Batumi Events & Mtirala Day Hike',
      ka: 'მაისი–ივნისი 2027 ბათუმის ფესტივალები და მტირალას ლაშქრობა',
    },
    image: '/images/batumi-news/batumi-summer-sea.webp',
    imageAlt: {
      en: 'Boat trip and warm summer sea horizon off the Batumi Black Sea coastline',
      ka: 'ზაფხულის საზღვაო გასეირნება ბათუმის შავი ზღვის აკვატორიაში',
    },
  },
  {
    slug: 'black-sea-jazz-and-classical-summer-2027',
    category: 'events',
    status: 'planned-2027',
    featuredOnHome: false,
    dateRange: {
      en: 'July – August 2027 (Peak Music & Highland Season)',
      ka: 'ივლისი – აგვისტო 2027 (მუსიკალური და მთის პიკის სეზონი)',
    },
    title: {
      en: 'Black Sea Jazz Festival, Night Serenades & Shuamtoba Highland Games',
      ka: 'შავი ზღვის ჯაზ-ფესტივალი, „ღამის სერენადები“ და მთის „შუამთობა“',
    },
    summary: {
      en: 'High summer combines Batumi’s flagship Black Sea Jazz Festival and international classical weeks with cool mountain escapes to Beshumi’s traditional Shuamtoba horse-racing festival.',
      ka: 'ზაფხულის პიკში ბათუმი მასპინძლობს შავი ზღვის ჯაზ-ფესტივალსა და კლასიკური მუსიკის საღამოებს, ხოლო აგვისტოში აჭარის მთიანეთში „შუამთობა“ იმართება.',
    },
    keyDetails: {
      en: [
        'Black Sea Jazz Festival (July): Batumi’s flagship music festival since 2007, bringing international jazz, R&B, soul, and pop legends to coastal stages.',
        'Classical & Chamber Weeks (August): Batumi International Classical Music Festival (“Night Serenades”) and Batumi Music Fest host international orchestras, soloists, and chamber ensembles.',
        'Shuamtoba in Beshumi (August): Traditional mountain folk festival in highlands Adjara featuring mardan horse races, traditional wrestling, polyphonic singing, and Khorumi/Adjaruli folk dances.',
        'Summer Sports & Beach Arena: Recurring European beach soccer fixtures, FIDE youth chess events, and international tournaments at Batumi Stadium and Beach Arena.',
      ],
      ka: [
        'Black Sea Jazz Festival (ივლისი): 2007 წლიდან ბათუმის მთავარი მუსიკალური მოვლენა, რომელიც მსოფლიო ჯაზის, სოულისა და R&B-ს ვარსკვლავებს მასპინძლობს.',
        'კლასიკური მუსიკის ფესტივალები (აგვისტო): „ღამის სერენადები“ და Batumi Music Fest აერთიანებს საერთაშორისო ორკესტრებსა და სოლისტებს.',
        'შუამთობა ბეშუმში (აგვისტო): აჭარის მაღალმთიანეთის ტრადიციული სახალხო დღესასწაული დოღით, ქართული ჭიდაობით, ხალხური სიმღერითა და ცეკვებით.',
        'სპორტული კალენდარი: ბათუმის სტადიონსა და ქვიშის არენაზე რეგულარულად იმართება ევროპის ქვიშის ფეხბურთის, ჭადრაკისა და საბრძოლო სპორტის საერთაშორისო ტურნირები.',
      ],
    },
    venue: {
      en: 'Batumi Tennis Club / Coastal Venues & Beshumi Highlands',
      ka: 'ბათუმის საზაფხულო სცენები, სპორტული არენა და კურორტი ბეშუმი',
    },
    admission: {
      en: 'Jazz/Music festivals ticketed; Shuamtoba open-air free',
      ka: 'ჯაზ/კლასიკურ ფესტივალებზე ბილეთებით; შუამთობაზე შესვლა თავისუფალია',
    },
    localTip: {
      en: 'July–August coastal humidity makes shaded mountain trails priceless—escape Batumi’s midday heat on our 2-Day Mtirala Shelter Trek or high-altitude Kazbek expedition.',
      ka: 'ივლის–აგვისტოს ზღვისპირა სიცხიდან თავის დასაღწევად საუკეთესოა მტირალას 2-დღიანი საფეხმავლო ტური მთის თავშესაფარში ან მაღალმთიანი ყაზბეგის ექსპედიცია.',
    },
    relatedTourSlug: 'mtirala-2-day-shelter-hike',
    whatsappTopic: {
      en: 'Summer 2027 Batumi Festivals & Mountain Escapes',
      ka: 'ზაფხული 2027 ბათუმის ფესტივალები და მთის ტურები',
    },
    image: '/images/batumi-news/batumi-drama-theatre.webp',
    imageAlt: {
      en: 'Batumi State Drama Theatre cultural stage hosting classical, jazz, and international concert seasons',
      ka: 'ბათუმის დრამატული თეატრის სცენა კლასიკური, ჯაზისა და საერთაშორისო კონცერტების სეზონზე',
    },
  },
  {
    slug: 'autumn-festivals-birdwatching-biaff-gandagana-mandarinoba',
    category: 'events',
    status: 'annual-highlight',
    featuredOnHome: false,
    dateRange: {
      en: 'September – November (Annual Autumn Calendar)',
      ka: 'სექტემბერი – ნოემბერი (შემოდგომის კალენდარი)',
    },
    title: {
      en: 'Birdwatching Festival, BIAFF Film Week, Gandagana & Mandarinoba',
      ka: 'ფრინველებზე დაკვირვება, BIAFF კინოფესტივალი, „განდაგანა“ და „მანდარინობა“',
    },
    summary: {
      en: 'Autumn is Adjara’s richest cultural and eco-tourism season: raptor migration over Sakhalvasho, international cinema (BIAFF & Tofuzi), Machakhloba, Gandagana on Europe Square, and late-November tangerine harvest.',
      ka: 'შემოდგომა აჭარაში ეკოტურიზმისა და გასტრონომიული ფესტივალების პერიოდია: მტაცებელი ფრინველების მიგრაცია სახალვაშოში, BIAFF და თოფუზი, მაჭახლობა, განდაგანა და მანდარინობა.',
    },
    keyDetails: {
      en: [
        'International Birdwatching Festival (September): Centered in nearby Sakhalvasho along the Eastern Black Sea Migration Corridor—hundreds of thousands of raptors cross the Adjara foothills each autumn.',
        'BIAFF & Tofuzi Film Festivals (September–October): Batumi International Art-House Film Festival (BIAFF) and Tofuzi Animation Festival welcome international directors and open screenings.',
        'Machakhloba & Kedeloba (September–October): Rural valley festivals celebrating Machakhela gorge heritage, historic bridges, folk polyphony, and Keda’s winemaking.',
        'Gandagana Rural Tourism Festival (October, Europe Square): Transforms downtown Batumi into a mountain village fair with Adjarian cooking masterclasses (sinor, borano, churchkhela), local wines, and folk dance.',
        'Mandarinoba Tangerine Festival (Late November, Tsikhisdziri): Celebrated at Castello Mare with Kobuleti Municipality (2026 edition held Nov 21) featuring morning citrus orchard picking, artisan jams, and coastal folk concerts.',
      ],
      ka: [
        'ფრინველებზე დაკვირვების საერთაშორისო ფესტივალი (სექტემბერი): ტარდება სახალვაშოსთან, აღმოსავლეთ შავი ზღვის მიგრაციულ დერეფანზე — შემოდგომით ასიათასობით მტაცებელი ფრინველი გადაიფრენს.',
        'BIAFF და „თოფუზი“ (სექტემბერი–ოქტომბერი): ბათუმის საავტორო კინოს საერთაშორისო ფესტივალი (BIAFF) და ანიმაციური ფილმების ფესტივალი „თოფუზი“.',
        'მაჭახლობა და ქედელობა (სექტემბერი–ოქტომბერი): ხეობების ტრადიციული სახალხო ზეიმები, მეღვინეობა, ხელნაკეთები და აჭარული სუფრა.',
        'სოფლის ტურიზმის ფესტივალი „განდაგანა“ (ოქტომბერი, ევროპის მოედანი): მთიანი აჭარის სოფლები ბათუმის ცენტრში — სინორის, ბორანოსა და ჩურჩხელის მასტერკლასები, ღვინო და ფოლკლორი.',
        'მანდარინობა (ნოემბრის ბოლო, ციხისძირი): 2026 წელს გაიმართა 21 ნოემბერს Castello Mare-ში — ციტრუსის კრეფა ბაღებში, მურაბების მასტერკლასი და ხალხური კონცერტები.',
      ],
    },
    venue: {
      en: 'Europe Square, Sakhalvasho, Machakhela Gorge & Tsikhisdziri',
      ka: 'ევროპის მოედანი, სახალვაშო, მაჭახელას ხეობა და ციხისძირი',
    },
    admission: {
      en: 'Open-air village & harvest fairs free; select film screenings ticketed',
      ka: 'სახალხო და სოფლის ფესტივალები უფასოა; კინოჩვენებების ნაწილი ბილეთით',
    },
    localTip: {
      en: 'Pair Gandagana or Machakhloba season with our guided Machakhela National Park hike or Mtirala Hike & Homemade Adjarian Lunch for authentic village hospitality.',
      ka: 'შემოდგომის ფესტივალები საუკეთესოდ ეწყობა მაჭახელას ეროვნული პარკის ლაშქრობას ან მტირალას ტურს ოჯახურ აჭარულ სადილთან ერთად.',
    },
    relatedTourSlug: 'machakhela-guided-hiking',
    whatsappTopic: {
      en: 'Autumn Festivals & Machakhela / Mtirala Culinary Hike',
      ka: 'შემოდგომის ფესტივალები და მაჭახელას / მტირალას კულინარიული ტური',
    },
    image: '/images/batumi-news/gandagana-festival.webp',
    imageAlt: {
      en: 'Gandagana Rural Tourism Festival showcases and traditional Adjarian harvest hospitality in Europe Square',
      ka: 'სოფლის ტურიზმის ფესტივალი განდაგანა და აჭარული მოსავლის გამოფენა ევროპის მოედანზე',
    },
  },
];

export const BATUMI_ANNUAL_CALENDAR: BatumiSeasonCalendarBlock[] = [
  {
    id: 'cal-winter',
    months: {
      en: 'Dec – Feb · Winter',
      ka: 'დეკემბერი – თებერვალი · ზამთარი',
    },
    title: {
      en: 'New Year’s Village, Jan Concerts & Goderdzi Peak Snow',
      ka: 'საახალწლო ქალაქი, იანვრის კონცერტები და გოდერძის ზამთარი',
    },
    highlights: {
      en: [
        'Europe Square New Year’s Village (through Jan 7: Niuvani Jan 2, Lazare Adamia Jan 4, Christmas Finale Jan 7)',
        'January headliners: Tamara Gverdtsiteli (Jan 6), Zero People (Jan 10), Old New Year (Jan 13–14), STAR Circus (through Jan 17), Linda at Teatro (Jan 23)',
        'Goderdzi Ski Resort open since Dec 20 with peak January powder — 4x4 + chains via Khulo only',
        'Mild coastal walks in Old Batumi & Botanical Garden winter evergreens (09:00–18:30)',
      ],
      ka: [
        'ევროპის მოედნის „საახალწლო სოფელი“ (7 იანვრამდე: 2 იან. Niuvani, 4 იან. ლაზარე ადამია, 7 იან. შობის ფინალი)',
        'იანვრის აფიშა: თამარ გვერდწითელი (6 იან.), Zero People (10 იან.), ძველით ახალი წელი (13–14 იან.), STAR Circus (17 იან.-მდე), Linda Teatro-ში (23 იან.)',
        'გოდერძის სათხილამურო კურორტი გახსნილია 20 დეკ.-დან, პიკის თოვლი იანვარში — ასვლა მხოლოდ ხულოს მხრიდან 4x4-ით',
        'თბილი სანაპირო სეირნობები ძველ ბათუმსა და ბოტანიკურ ბაღში (09:00–18:30)',
      ],
    },
    pairWithTourSlug: 'goderdzi-green-lake-snowshoe-3-day',
    pairWithTourLabel: {
      en: 'Goderdzi & Frozen Green Lake (3 Days)',
      ka: 'გოდერძი და გაყინული მწვანე ტბა (3 დღე)',
    },
    image: '/images/batumi-news/season-winter.webp',
    imageAlt: {
      en: 'Winter alpine view in Adjara around Batumi and the snowy highlands',
      ka: 'ზამთრის აჭარა — ბათუმი და დათოვლილი მაღალმთიანეთი',
    },
  },
  {
    id: 'cal-spring',
    months: {
      en: 'Mar – May · Spring',
      ka: 'მარტი – მაისი · გაზაფხული',
    },
    title: {
      en: 'Batumoba, Waterfalls & Botanical Blooms',
      ka: 'ბათუმობა, წყალუხვი ჩანჩქერები და ბაღის ყვავილობა',
    },
    highlights: {
      en: [
        'Batumoba City Day street fairs, heritage walks & waterfront fireworks (spring/autumn municipal schedule)',
        'Botanical Garden extended hours start May 1 (09:00–20:00) + Mtirala zipline & rope park reopen',
        'Peak waterfall flow & Pontic rhododendron blooms in Mtirala & Kolkheti Wetlands',
        'Off-season embankment upgrades wrapping ahead of summer',
      ],
      ka: [
        'ბათუმობა — ქალაქის დღესასწაული ქუჩის ბაზრობებითა და კონცერტებით',
        'ბოტანიკური ბაღის საზაფხულო გრაფიკი 1 მაისიდან (09:00–20:00) და მტირალას ზიპლაინი',
        'მტირალასა და კოლხეთის ეროვნული პარკების წყალუხვი ჩანჩქერები და აყვავებული შქერი',
        'ზღვისპირა ბულვარის განახლებული სარეკრეაციო სივრცეები სეზონის წინ',
      ],
    },
    pairWithTourSlug: 'mtirala-botanical-garden-tour',
    pairWithTourLabel: {
      en: 'Mtirala & Botanical Garden',
      ka: 'მტირალა და ბოტანიკური ბაღი',
    },
    image: '/images/batumi-news/season-spring.webp',
    imageAlt: {
      en: 'Spring greenery and blooming coastal nature across Batumi and Adjara foothills',
      ka: 'გაზაფხულის სიმწვანე და აყვავებული ბუნება ბათუმსა და აჭარის მთისწინეთში',
    },
  },
  {
    id: 'cal-summer',
    months: {
      en: 'Jun – Aug · Summer',
      ka: 'ივნისი – აგვისტო · ზაფხული',
    },
    title: {
      en: 'Summer Festival, Jazz & Highland Escapes',
      ka: 'ზაფხულის ფესტივალი, ჯაზი და მაღალმთიანი მარშრუტები',
    },
    highlights: {
      en: [
        'Mid-June Official Summer Festival at Miracle Park & Alphabet Tower (free concerts)',
        'Black Sea Jazz Festival (July) & Night Serenades / Batumi Music Fest (August)',
        'Traditional Shuamtoba horse-racing & folk games in Beshumi highlands (August)',
        'Argo Cable Car summer late-night hours (until midnight in peak season)',
      ],
      ka: [
        'ზაფხულის სეზონის გახსნის ფესტივალი ივნისის შუა რიცხვებში ანბანის კოშკთან',
        'Black Sea Jazz Festival (ივლისი) და „ღამის სერენადები“ / Batumi Music Fest (აგვისტო)',
        'ტრადიციული შუამთობა ბეშუმში (აგვისტო) — დოღი, ჭიდაობა და ფოლკლორი',
        'არგოს საბაგიროს გახანგრძლივებული საზაფხულო საათები (პიკზე შუაღამემდე)',
      ],
    },
    pairWithTourSlug: 'mtirala-lake-waterfall-hike',
    pairWithTourLabel: {
      en: 'Mtirala Lake & Waterfall Hike',
      ka: 'მტირალას ტბა და ჩანჩქერი',
    },
    image: '/images/batumi-news/season-summer.webp',
    imageAlt: {
      en: 'Golden summer sea and sunny beach horizon in Batumi, Georgia',
      ka: 'მზიანი ზაფხული და შავი ზღვის სანაპირო ბათუმში',
    },
  },
  {
    id: 'cal-autumn',
    months: {
      en: 'Sep – Nov · Autumn',
      ka: 'სექტემბერი – ნოემბერი · შემოდგომა',
    },
    title: {
      en: 'Birdwatching, Cinema, Gandagana & Harvest',
      ka: 'ფრინველების მიგრაცია, კინო, განდაგანა და მანდარინობა',
    },
    highlights: {
      en: [
        'International Birdwatching Festival at Sakhalvasho (September)',
        'BIAFF Art-House Film Festival & Tofuzi Animation Festival (September–October)',
        'Machakhloba (Sep) & Gandagana Rural Tourism Festival on Europe Square (Oct)',
        'Mandarinoba Tangerine Harvest in Tsikhisdziri (late November)',
      ],
      ka: [
        'ფრინველებზე დაკვირვების საერთაშორისო ფესტივალი სახალვაშოში (სექტემბერი)',
        'BIAFF საავტორო კინოს ფესტივალი და „თოფუზი“ (სექტემბერი–ოქტომბერი)',
        'მაჭახლობა (სექტემბერი) და „განდაგანა“ ევროპის მოედანზე (ოქტომბერი)',
        'მანდარინობა ციხისძირში — ციტრუსის კრეფა და ბაზრობა (ნოემბრის ბოლო)',
      ],
    },
    pairWithTourSlug: 'machakhela-guided-hiking',
    pairWithTourLabel: {
      en: 'Machakhela Guided Hiking',
      ka: 'მაჭახელას საფეხმავლო ტური',
    },
    image: '/images/batumi-news/season-autumn.webp',
    imageAlt: {
      en: 'Warm autumn foliage, vineyards, and misty mountains in rural Adjara near Batumi',
      ka: 'შემოდგომის ფერები და მთიანი აჭარის ხედები ბათუმთან ახლოს',
    },
  },
];

export const BATUMI_NEWS_FAQS: BatumiNewsFaq[] = [
  {
    question: {
      en: 'Do I need to buy tickets for the Europe Square New Year’s Village?',
      ka: 'საჭიროა თუ არა ბილეთი ევროპის მოედნის საახალწლო სოფელში შესასვლელად?',
    },
    answer: {
      en: 'No. Europe Square’s New Year’s Village is open daily through Jan 7, 2027—including kids’ programs, markets, the Dec 31 NYE Gala, Jan 2 (Niuvani) & Jan 4 (Lazare Adamia) concerts, and the Jan 7 Orthodox Christmas Finale—all completely free. Only indoor club/hotel parties (Teatro, Rooms, Sheraton, Le Méridien), Music Center concerts (Tamara Gverdtsiteli Jan 6), Kultura shows, theatre, and STAR Circus (through Jan 17) require tickets.',
      ka: 'არა. ევროპის მოედნის საახალწლო სოფელი ღიაა 7 იანვრის ჩათვლით — საბავშვო პროგრამები, ბაზრობა, 31 დეკემბრის გალა, 2 იანვრის (Niuvani), 4 იანვრის (ლაზარე ადამია) და 7 იანვრის საშობაო კონცერტი სრულიად უფასოა. ბილეთი საჭიროა მხოლოდ დახურულ კლუბურ/სასტუმრო ივენთებზე (Teatro, Rooms, Sheraton, Le Méridien), თამარ გვერდწითელის კონცერტზე (6 იან.), Kultura-ში, თეატრსა და STAR Circus-ში (17 იანვრამდე).',
    },
  },
  {
    question: {
      en: 'Where do visitors buy official tickets for January 2027 concerts, circus, and ski passes?',
      ka: 'სად შევიძინო 2027 წლის იანვრის კონცერტების, ცირკისა და სკი-პასების ბილეთები?',
    },
    answer: {
      en: 'Tickets for January concerts (Tamara Gverdtsiteli on Jan 6, Zero People on Jan 10, Rooms & Teatro sets), STAR Circus Georgia (through Jan 17), and Batumi Drama/Puppet Theatre sell online via TKT.ge and Biletebi.ge. Batumi Botanical Garden tickets (25 GEL foreign / 10 GEL local) are sold at the garden gates, and Goderdzi day or MultiSki passes plus live lift status are on mta.ski.',
      ka: 'იანვრის კონცერტების (თამარ გვერდწითელი 6 იან., Zero People 10 იან., Rooms და Teatro ივენთები), STAR Circus-ის (17 იან.-მდე) და თეატრების ბილეთები იყიდება TKT.ge-სა და Biletebi.ge-ზე. ბოტანიკური ბაღის ბილეთი (25 ₾ უცხოელი / 10 ₾ მოქალაქე) იყიდება ადგილზე სალაროში, გოდერძის დღის და MultiSki პასები და საბაგიროების სტატუსი კი — mta.ski-ზე.',
    },
  },
  {
    question: {
      en: 'Is travel health insurance really checked at Batumi Airport and Sarpi border in 2026?',
      ka: 'ნამდვილად მოწმდება თუ არა სავალდებულო სამოგზაურო დაზღვევა 2026 წელს საზღვარზე?',
    },
    answer: {
      en: 'Yes. Since January 1, 2026, Georgia’s Law “On Tourism” requires all foreign visitors (including visa-free tourists and children) to carry health & accident insurance with at least 30,000 GEL coverage in English or Georgian (printed or PDF). Border officers can refuse entry if you cannot present a valid policy on arrival.',
      ka: 'დიახ. 2026 წლის 1 იანვრიდან მოქმედი კანონით, ყველა უცხოელ ტურისტს (მათ შორის უვიზო რეჟიმით შემომსვლელებსა და ბავშვებს) უნდა ჰქონდეს მინიმუმ 30,000 ლარის დაზღვევა ინგლისურ ან ქართულ ენაზე (ბეჭდური ან PDF). მესაზღვრეს უფლება აქვს პოლისის არქონის შემთხვევაში უარი თქვას ქვეყანაში შეშვებაზე.',
    },
  },
  {
    question: {
      en: 'Can I reach Goderdzi Ski Resort from Akhaltsikhe in winter?',
      ka: 'შესაძლებელია თუ არა ზამთარში გოდერძიზე ახალციხის მხრიდან გადასვლა?',
    },
    answer: {
      en: 'No. In winter, the eastern mountain road over Goderdzi Pass from Akhaltsikhe is closed due to heavy snow. You must drive from the Batumi / Khulo side only, using winter tires, snow chains, and ideally a 4x4 vehicle (~3–4 hours from Batumi).',
      ka: 'არა. ზამთრის პერიოდში ახალციხის მხრიდან გოდერძის უღელტეხილი დიდთოვლობის გამო იკეტება. კურორტზე ასვლა შესაძლებელია მხოლოდ ბათუმი–ხულოს მხრიდან 4x4 ავტომობილით, ზამთრის საბურავებითა და თოვლის ჯაჭვებით (~3–4 სთ გზა ბათუმიდან).',
    },
  },
  {
    question: {
      en: 'Are exact 2027 dates already fixed for Batumoba, Summer Festival, and Black Sea Jazz?',
      ka: 'უკვე ცნობილია თუ არა 2027 წლის ბათუმობის, ზაფხულის ფესტივალისა და ჯაზ-ფესტივალის ზუსტი რიცხვები?',
    },
    answer: {
      en: 'Annual festival windows are established—mid-June for Summer Festival, July for Black Sea Jazz, August for Night Serenades & Shuamtoba, September for Birdwatching & BIAFF, October for Gandagana, and late November for Mandarinoba—while exact daily dates and headliners are published by Batumi City Hall and GoBatumi closer to each season. We update this page as soon as official dates drop, or you can message us on WhatsApp before booking flights.',
      ka: 'ყოველწლიური ფესტივალების სეზონური ფანჯრები სტაბილურია (ივნისი — ზაფხულის ფესტივალი, ივლისი — ჯაზ-ფესტივალი, აგვისტო — ღამის სერენადები და შუამთობა, სექტემბერი — ფრინველებზე დაკვირვება და BIAFF, ოქტომბერი — განდაგანა, ნოემბრის ბოლო — მანდარინობა), ხოლო კონკრეტულ დღეებსა და ლაინ-აპს მერია და GoBatumi სეზონის წინ აქვეყნებენ. გამოქვეყნებისთანავე ვაახლებთ ამ გვერდს.',
    },
  },
  {
    question: {
      en: 'How can Minimalism Tours Georgia help combine Batumi events with nature tours?',
      ka: 'როგორ დამეხმარება Minimalism Tours Georgia ბათუმის ღონისძიებებისა და ტურების შეთავსებაში?',
    },
    answer: {
      en: 'Our tours depart from 4 central Batumi hubs (including Europe Square and Argo Cable Car) at 10:00 AM and return by late afternoon, leaving your evenings free for festivals, theatre, and coastal dining. We also provide custom 4x4 transfers, private B2B handling, and live WhatsApp advice for your exact travel week.',
      ka: 'ჩვენი ერთდღიანი ტურები 10:00-ზე გადის ბათუმის 4 ცენტრალური წერტილიდან (მათ შორის ევროპის მოედნიდან და არგოს საბაგიროდან) და დღის ბოლომდე ბრუნდება ქალაქში, ასე რომ საღამოს თავისუფლად დაესწრებით ფესტივალებსა და კონცერტებს. ასევე გთავაზობთ ინდივიდუალურ 4x4 ტრანსფერებსა და B2B მომსახურებას.',
    },
  },
];

export const BATUMI_HISTORY_KIND_LABELS: Record<BatumiHistoryKind, LocalizedText> = {
  update: {
    en: 'Guide Update',
    ka: 'განახლება',
    pl: 'Aktualizacja',
    uk: 'Оновлення',
    he: 'עדכון מדריך',
    ar: 'تحديث الدليل',
  },
  'event-archive': {
    en: 'Past Event',
    ka: 'ჩატარებული ღონისძიება',
    pl: 'Minione wydarzenie',
    uk: 'Минула подія',
    he: 'אירוע שהתקיים',
    ar: 'فعالية سابقة',
  },
  milestone: {
    en: 'City Milestone',
    ka: 'მნიშვნელოვანი ეტაპი',
    pl: 'Kamień milowy',
    uk: 'Важлива подія',
    he: 'אבן דרך',
    ar: 'محطة بارزة في المدينة',
  },
};

export const BATUMI_EVENT_HISTORY: BatumiHistoryEntry[] = [
  {
    id: 'hist-2026-12-31-nye-update',
    isoDate: '2026-12-31',
    dateLabel: {
      en: 'December 31, 2026',
      ka: '31 დეკემბერი, 2026',
    },
    kind: 'update',
    title: {
      en: 'New Year’s Eve Refresh, Full Visible History & Guest Field Guide',
      ka: '31 დეკემბრის განახლება, სრული ხილული ისტორია და სტუმრის გზამკვლევი',
    },
    summary: {
      en: 'Updated tonight’s Europe Square NYE Gala (Abkhazia State Ensemble, DJ Nugo & midnight fireworks), added verified Batumi-only TKT.ge & Biletebi.ge listings (KIBE, Restaurant Atlantis, Vertepi at Pushka, and Batumi Drama Theatre Jan–Feb 2027 repertory with GEL prices), refreshed Goderdzi winter weather (-2°C to -9°C), made the full 2026 history always visible, and added a practical Guest Field Guide.',
      ka: 'განახლდა 31 დეკემბრის ევროპის მოედნის გალა-კონცერტი, დაემატა მხოლოდ ბათუმის TKT.ge და Biletebi.ge აფიშა (KIBE, Atlantis, „ვერტეპი“ Pushka-ში და დრამატული თეატრის იან–თებ 2027 რეპერტუარი ფასებით), გოდერძის იანვრის ამინდი (-2°C-დან -9°C-მდე), სრული ხილული ისტორია და სტუმრის გზამკვლევი.',
    },
    relatedSlug: 'new-years-village-europe-square',
  },
  {
    id: 'hist-2026-12-25-jan-update',
    isoDate: '2026-12-25',
    dateLabel: {
      en: 'December 25, 2026',
      ka: '25 დეკემბერი, 2026',
    },
    kind: 'update',
    title: {
      en: 'December 25 – January 2027 Schedule Update',
      ka: '25 დეკემბერი – 2027 წლის იანვრის აფიშის განახლება',
    },
    summary: {
      en: 'Added live Europe Square concert lineup (Jan 2 Niuvani, Jan 4 Lazare Adamia, Jan 7 Orthodox Christmas Finale), January indoor concerts (Tamara Gverdtsiteli Jan 6, Zero People Jan 10, Old New Year Jan 13–14, Linda at Teatro Jan 23), and live Goderdzi ski & snowshoe status.',
      ka: 'დაემატა ევროპის მოედნის კონცერტები (2 იან. Niuvani, 4 იან. ლაზარე ადამია, 7 იან. შობის ფინალი), იანვრის დარბაზის შოუები (თამარ გვერდწითელი 6 იან., Zero People 10 იან., ძველით ახალი წელი 13–14 იან., Linda Teatro-ში 23 იან.) და გოდერძის ზამთრის სტატუსი.',
    },
    relatedSlug: 'batumi-winter-circus-theatre-concerts',
  },
  {
    id: 'hist-2026-12-20-openings',
    isoDate: '2026-12-20',
    dateLabel: {
      en: 'December 20, 2026',
      ka: '20 დეკემბერი, 2026',
    },
    kind: 'milestone',
    title: {
      en: 'Batumi Tree Lighting, New Year’s Village & Goderdzi 2026–2027 Ski Season Opened',
      ka: 'ბათუმის ნაძვის ხის ანთება, საახალწლო სოფელი და გოდერძის 2026–2027 სეზონის გახსნა',
    },
    summary: {
      en: 'Europe Square illuminated Batumi’s main Christmas tree for the festive village season while Goderdzi Ski Resort officially launched its 2026–2027 alpine season with the Zanka gondola.',
      ka: 'ევროპის მოედანზე ბათუმის მთავარი ნაძვის ხე აინთო და საახალწლო სოფელი გაიხსნა, ხოლო კურორტ გოდერძიზე ზანკას გონდოლით 2026–2027 სათხილამურო სეზონი ოფიციალურად დაიწყო.',
    },
    relatedSlug: 'goderdzi-winter-season-2026-2027',
  },
  {
    id: 'hist-2026-12-19-circus-launch',
    isoDate: '2026-12-19',
    dateLabel: {
      en: 'December 19, 2026',
      ka: '19 დეკემბერი, 2026',
    },
    kind: 'event-archive',
    title: {
      en: 'STAR Circus Georgia Winter Premiere Opened',
      ka: 'STAR Circus Georgia-ს ზამთრის საპრემიერო სეზონის გახსნა',
    },
    summary: {
      en: 'International animal-free circus season premiered at Batumi Circus Arena (running daily through Jan 17, 2027).',
      ka: 'ბათუმის ცირკის არენაზე ცხოველების გარეშე საერთაშორისო საახალწლო პროგრამის პრემიერა გაიმართა (გრძელდება 2027 წლის 17 იანვრამდე).',
    },
    relatedSlug: 'batumi-winter-circus-theatre-concerts',
  },
  {
    id: 'hist-2026-11-24-hub-launch',
    isoDate: '2026-11-24',
    dateLabel: {
      en: 'November 24, 2026',
      ka: '24 ნოემბერი, 2026',
    },
    kind: 'update',
    title: {
      en: 'Initial 2026–2027 Batumi News & Visitor Briefing Published',
      ka: '2026–2027 წლების ბათუმის სიახლეებისა და წესების პირველი გზამკვლევი გამოქვეყნდა',
    },
    summary: {
      en: 'Verified 2026–2027 attraction tariffs (Botanical Garden 25 GEL, Argo Cable Car 39 GEL, Mtirala free entry), airport 1.7M expansion, coastal mega-projects, and Batumi–Sarpi bypass progress.',
      ka: 'გადამოწმდა 2026–2027 წლების ტარიფები (ბოტანიკური ბაღი 25 ₾, არგოს საბაგირო 39 ₾, მტირალა უფასო), აეროპორტის 1.7 მლნ-მდე გაფართოება, სანაპირო პროექტები და ბათუმი–სარფის მაგისტრალი.',
    },
    relatedSlug: 'attractions-hours-tickets-2026-2027',
  },
  {
    id: 'hist-2026-11-21-mandarinoba',
    isoDate: '2026-11-21',
    dateLabel: {
      en: 'November 21, 2026',
      ka: '21 ნოემბერი, 2026',
    },
    kind: 'event-archive',
    title: {
      en: 'Mandarinoba 2026 Tangerine Harvest Festival (Tsikhisdziri)',
      ka: 'მანდარინობა 2026 — ციტრუსის რთველის ფესტივალი (ციხისძირი)',
    },
    summary: {
      en: 'Annual citrus harvest celebration at Castello Mare & Kobuleti Municipality featuring morning orchard picking, tangerine jam workshops, and Adjarian folk music.',
      ka: 'ქობულეთის მუნიციპალიტეტისა და Castello Mare-ს ორგანიზებით ჩატარდა ციტრუსის კრეფა ბაღებში, მანდარინის მურაბისა და ჩურჩხელის მასტერკლასები და აჭარული ფოლკლორული კონცერტები.',
    },
    nextEdition: {
      en: 'Next edition: Late November 2027',
      ka: 'შემდეგი გამოშვება: 2027 წლის ნოემბრის ბოლო',
    },
    relatedSlug: 'autumn-festivals-birdwatching-biaff-gandagana-mandarinoba',
  },
  {
    id: 'hist-2026-10-gandagana-tofuzi',
    isoDate: '2026-10',
    dateLabel: {
      en: 'October 2026',
      ka: 'ოქტომბერი, 2026',
    },
    kind: 'event-archive',
    title: {
      en: 'Gandagana Rural Tourism Festival & Tofuzi Animation Festival',
      ka: 'სოფლის ტურიზმის ფესტივალი „განდაგანა“ და ანიმაციის ფესტივალი „თოფუზი“',
    },
    summary: {
      en: 'Mountainous Adjara villages gathered on Europe Square with sinor, borano, churchkhela, local wines, and folk dances alongside Batumi’s Tofuzi animation screenings.',
      ka: 'ევროპის მოედანზე მთიანი აჭარის სოფლების გასტრონომია (სინორი, ბორანო, ჩურჩხელა), ადგილობრივი ღვინო და ფოლკლორი გაერთიანდა ბათუმის ანიმაციური კინოფესტივალ „თოფუზთან“ ერთად.',
    },
    nextEdition: {
      en: 'Next edition: October 2027',
      ka: 'შემდეგი გამოშვება: 2027 წლის ოქტომბერი',
    },
    relatedSlug: 'autumn-festivals-birdwatching-biaff-gandagana-mandarinoba',
  },
  {
    id: 'hist-2026-09-birdwatching-biaff',
    isoDate: '2026-09',
    dateLabel: {
      en: 'September 2026',
      ka: 'სექტემბერი, 2026',
    },
    kind: 'event-archive',
    title: {
      en: 'International Birdwatching Festival, BIAFF Cinema & Machakhloba',
      ka: 'ფრინველებზე დაკვირვების ფესტივალი, BIAFF კინოფესტივალი და მაჭახლობა',
    },
    summary: {
      en: 'Autumn raptor migration over Sakhalvasho, Batumi International Art-House Film Festival (BIAFF), and the valley folk celebration in Machakhela Gorge.',
      ka: 'მტაცებელი ფრინველების შემოდგომის მიგრაცია სახალვაშოში, ბათუმის საავტორო კინოს საერთაშორისო ფესტივალი BIAFF და მაჭახელას ხეობის სახალხო დღესასწაული „მაჭახლობა“.',
    },
    nextEdition: {
      en: 'Next edition: September 2027',
      ka: 'შემდეგი გამოშვება: 2027 წლის სექტემბერი',
    },
    relatedSlug: 'autumn-festivals-birdwatching-biaff-gandagana-mandarinoba',
  },
  {
    id: 'hist-2026-07-jazz-shuamtoba',
    isoDate: '2026-07',
    dateLabel: {
      en: 'July – August 2026',
      ka: 'ივლისი – აგვისტო, 2026',
    },
    kind: 'event-archive',
    title: {
      en: 'Summer 2026 Season: Black Sea Jazz Festival, Night Serenades & Shuamtoba',
      ka: '2026 წლის ზაფხული: შავი ზღვის ჯაზ-ფესტივალი, „ღამის სერენადები“ და შუამთობა',
    },
    summary: {
      en: 'Flagship Black Sea Jazz concerts, August classical evenings, and traditional mardan horse races in Beshumi highlands.',
      ka: 'ზღვისპირა ჯაზ-კონცერტები, აგვისტოს კლასიკური მუსიკის საღამოები და აჭარის მაღალმთიანეთის ტრადიციული დოღი და ფოლკლორი ბეშუმის „შუამთობაზე“.',
    },
    nextEdition: {
      en: 'Next edition: July – August 2027',
      ka: 'შემდეგი გამოშვება: 2027 წლის ივლისი–აგვისტო',
    },
    relatedSlug: 'black-sea-jazz-and-classical-summer-2027',
  },
  {
    id: 'hist-2026-01-insurance-airport',
    isoDate: '2026-01-01',
    dateLabel: {
      en: 'January 1, 2026',
      ka: '1 იანვარი, 2026',
    },
    kind: 'milestone',
    title: {
      en: 'Mandatory 30,000 GEL Tourist Insurance Law Took Effect',
      ka: 'ძალაში შევიდა სავალდებულო 30,000 ₾ სამოგზაურო დაზღვევის კანონი',
    },
    summary: {
      en: 'Georgia’s Law “On Tourism” entered into force nationwide for foreign visitors, coinciding with Batumi International Airport’s ~$5M expansion toward 1.7M annual passenger capacity.',
      ka: 'საქართველოს „ტურიზმის შესახებ“ კანონით უცხოელი ტურისტებისთვის სავალდებულო დაზღვევა ამოქმედდა, ბათუმის აეროპორტის ~$5 მლნ-იანი გაფართოებით კი გამტარუნარიანობა 1.7 მლნ მგზავრამდე გაიზარდა.',
    },
    relatedSlug: 'mandatory-travel-insurance-2026',
  },
];
