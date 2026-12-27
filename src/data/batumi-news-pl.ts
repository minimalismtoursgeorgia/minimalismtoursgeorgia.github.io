export interface BatumiFactPl {
  kicker: string;
  headline: string;
  detail: string;
}

export interface BatumiNewsItemPl {
  dateRange: string;
  title: string;
  summary: string;
  keyDetails: string[];
  venue: string;
  admission: string;
  localTip: string;
  whatsappTopic: string;
  imageAlt?: string;
}

export interface BatumiCalendarPl {
  months: string;
  title: string;
  highlights: string[];
  pairWithTourLabel: string;
}

export interface BatumiFaqPl {
  question: string;
  answer: string;
}

export interface BatumiHistoryPl {
  dateLabel: string;
  title: string;
  summary: string;
  nextEdition?: string;
}

export const PL_BATUMI_FACTS: Record<string, BatumiFactPl> = {
  'fact-insurance': {
    kicker: 'Przepis graniczny · Od 1 stycznia 2026',
    headline: 'Obowiązkowe ubezpieczenie 30 000 GEL',
    detail: 'Wymagane od wszystkich zagranicznych gości (również w ruchu bezwizowym i dzieci) w języku angielskim lub gruzińskim.',
  },
  'fact-dec20': {
    kicker: 'Trwa teraz · 25 gru – 31 sty 2027',
    headline: 'Wioska Noworoczna, koncerty w styczniu i otwarte Goderdzi',
    detail: 'Wioska na Placu Europy działa do 7 stycznia, STAR Circus do 17 stycznia, a wyciągi w Goderdzi są czynne codziennie.',
  },
  'fact-airport': {
    kicker: 'Infrastruktura · Lotnisko Batumi',
    headline: 'Lotnisko Batumi rozbudowane do 1,7 mln pasażerów',
    detail: 'Nowy terminal, ok. 41 połączeń lotniczych oraz trwające prace nad obwodnicą Batumi–Sarpi.',
  },
  'fact-concierge': {
    kicker: 'Wsparcie na miejscu · Minimalism Tours Georgia',
    headline: 'Aktualne godziny, bilety i transfery 4x4',
    detail: 'Bezpośrednia pomoc z Batumi w sprawie kursowania kolejki Argo, wydarzeń w centrum i dojazdów w góry.',
  },
};

export const PL_BATUMI_NEWS_ITEMS: Record<string, BatumiNewsItemPl> = {
  'new-years-village-europe-square': {
    dateRange: 'Otwarte teraz · Do 7 stycznia 2027',
    title: 'Wioska Noworoczna na Placu Europy i program koncertów do 7 stycznia',
    summary:
      'Plac Europy i aleja Memeda Abaszydze działają codziennie do prawosławnego Bożego Narodzenia (7 stycznia): bezpłatny jarmark, animacje dla dzieci, Gala Sylwestrowa 31 grudnia oraz koncerty 2, 4 i 7 stycznia.',
    keyDetails: [
      'Codziennie 25 grudnia – 7 stycznia: stoiska gastronomiczne i z rękodziełem na Placu Europy oraz al. Abaszydze, dzienne animacje dla dzieci i wieczorne koncerty',
      '31 grudnia – 1 stycznia: oficjalny Koncert Sylwestrowy na Placu Europy z pokazem fajerwerków; biletowane kolacje i imprezy m.in. w Teatro Batumi (Ilkay Sencan + show-balet), Rooms Hotel, Sheraton 360 Sky Bar, Le Méridien i Lumi',
      '2 stycznia: koncert na Placu Europy — Niuvani',
      '4 stycznia: koncert na Placu Europy — Lazare Adamia',
      '7 stycznia (Boże Narodzenie): wielki finałowy koncert na Placu Europy (Liza Bagrationi, Nato Metonidze, Kote Kipiani)',
    ],
    venue: 'Plac Europy (Europe Square) i al. M. Abaszydze, Stare Batumi',
    admission: 'Wstęp wolny (imprezy klubowe i kolacje hotelowe biletowane osobno)',
    localTip: 'Przyjdź na Plac Europy ok. 19:00 przed wieczornymi koncertami lub połącz wizytę ze spacerem po Starym Batumi.',
    whatsappTopic: 'Program Wioski Noworocznej na Placu Europy',
    imageAlt: 'Świątecznie udekorowany Plac Europy w Batumi podczas Wioski Noworocznej',
  },
  'goderdzi-winter-season-2026-2027': {
    dateRange: 'Otwarte (od 20 gru) · Szczyt śniegu w styczniu 2027',
    title: 'Ośrodek Narciarski Goderdzi otwarty na sezon 2026–2027 · Przewodnik na styczeń',
    summary:
      'Najbardziej śnieżny kurort Adżarii oficjalnie działa od 20 grudnia 2026 r. Styczeń przynosi tu najgłębszy naturalny puch znad Morza Czarnego — dojazd zimą wyłącznie przez Khulo autem 4x4.',
    keyDetails: [
      'Wyciągi i godziny: otwarte od 20 grudnia, zwykle 10:00–17:00 (zależnie od pogody); 8-osobowa gondola Zanka i taśma dla początkujących działają na start, a krzesło Chanchakhi i górne trasy wraz ze wzrostem pokrywy śnieżnej',
      'Warunki w styczniu: styczeń i luty tradycyjnie gwarantują w Goderdzi najgrubszą pokrywę świeżego śniegu i najlepsze warunki freeride',
      'Karnety i status: karnety dzienne, wielodniowe i MultiSki (Goderdzi, Gudauri, Bakuriani, Mestia) w taryfach 2026–27; aktualny status wyciągów sprawdzisz codziennie na mta.ski',
      'Zimowa zasada dojazdu: wyłącznie od strony Batumi / Khulo (~110 km, 3–4 godz.) autem 4x4 z oponami zimowymi i łańcuchami (droga od strony Achalciche jest zamknięta)',
    ],
    venue: 'Ośrodek Narciarski Goderdzi, Górna Adżaria',
    admission: 'Karnety dzienne i MultiSki przez mta.ski · Transfer 4x4 z Batumi',
    localTip: 'Chcesz zobaczyć zimowe Goderdzi i zamarznięte Zielone Jezioro bez ryzyka na górskich serpentynach? Dołącz do naszej 3-dniowej wyprawy na rakietach śnieżnych lub zamów transfer 4x4.',
    whatsappTopic: 'Transfer 4x4 do Goderdzi i wyprawa na rakietach śnieżnych',
    imageAlt: 'Ośrodek narciarski Goderdzi w Górnej Adżarii zimą',
  },
  'mandatory-travel-insurance-2026': {
    dateRange: 'Obowiązuje od 1 stycznia 2026',
    title: 'Obowiązkowe ubezpieczenie zdrowotne i NNW na 30 000 GEL dla wszystkich turystów',
    summary:
      'Zgodnie z gruzińską Ustawą o Turystyce każdy zagraniczny gość (w tym turyści z Polski w ruchu bezwizowym i dzieci) musi posiadać ważną polisę przy przekraczaniu granicy.',
    keyDetails: [
      'Minimalna suma ubezpieczenia: 30 000 GEL (ok. 11 000 EUR / 12 000 USD) na leczenie i następstwa nieszczęśliwych wypadków',
      'Polisa musi być okazana w języku angielskim lub gruzińskim (wydruk lub plik PDF w telefonie)',
      'Kontrole odbywają się na lotniskach (Batumi, Kutaisi, Tbilisi) oraz na przejściu granicznym w Sarpi',
      'Wyłączenia: pobyt tranzytowy, wizy dyplomatyczne oraz posiadacze kart stałego pobytu w Gruzji',
    ],
    venue: 'Wszystkie przejścia graniczne i lotniska w Gruzji (w tym BUS i Sarpi)',
    admission: 'Wymóg prawny na granicy (koszt zależy od wybranego ubezpieczyciela)',
    localTip: 'Przed wylotem pobierz PDF z certyfikatem polisy po angielsku do pamięci telefonu — na lotnisku w Batumi nie zawsze jest szybkie Wi-Fi przed kontrolą paszportową.',
    whatsappTopic: 'Obowiązkowe ubezpieczenie 30 000 GEL w Gruzji',
  },
  'batumi-coastal-mega-projects-2026-2027': {
    dateRange: '2026 – 2027 (Prace etapowe)',
    title: 'Modernizacja nabrzeża Batumi, Wyspa Ambassadori i Marina Gonio',
    summary:
      'Największe inwestycje miejskie i nadmorskie w Batumi: przedłużenie ścieżek spacerowych Nowego Bulwaru, budowa sztucznej wyspy Ambassadori oraz strefy jachtowej w Gonio.',
    keyDetails: [
      'Przebudowa wybrzeża w kierunku Gonio i nowe ciągi pieszo-rowerowe wzdłuż morza',
      'Projekt sztucznej wyspy Ambassadori po północno-wschodniej stronie linii brzegowej Batumi',
      'Rozbudowa infrastruktury rekreacyjnej, parków nadmorskich i punktów widokowych',
      'Brak utrudnień dla wycieczek w Starym Batumi, Ogrodzie Botanicznym i górach Adżarii',
    ],
    venue: 'Nabrzeże Batumi, Nowy Bulwar i Gonio',
    admission: 'Przestrzeń publiczna otwarta (bulwar bezpłatny)',
    localTip: 'Najpiękniejsza i najbardziej spokojna część wybrzeża znajduje się między Starym Bulwarem a Zielonym Przylądkiem (Ogród Botaniczny).',
    whatsappTopic: 'Nowe projekty i spacery po nabrzeżu w Batumi',
  },
  'batumi-winter-circus-theatre-concerts': {
    dateRange: '25 grudnia 2026 – 31 stycznia 2027',
    title: 'Styczeń 2027: koncerty, STAR Circus, Stary Nowy Rok i teatr',
    summary:
      'Pełny kalendarz wydarzeń halowych w Batumi do końca stycznia: STAR Circus (do 17 sty), Tamara Gwerdciteli (6 sty), koncerty w Rooms i Kultura (1–10 sty), Stary Nowy Rok (13–14 sty) i Teatro (23 sty).',
    keyDetails: [
      'Do 17 stycznia — STAR Circus Georgia (Batumi Circus Arena): międzynarodowe show bez zwierząt z udziałem artystów z Brazylii, Afryki, Ukrainy, Turcji i Węgier (bilety: TKT.ge / Biletebi.ge)',
      '1–2 stycznia (22:00) — Mamaflex & Salio w Rooms Hotel Batumi; 2 stycznia — Paweł Fachtdinow na żywo w Kultura (ul. N. Żordanii 22)',
      '6 stycznia (19:00) — solowy koncert Tamary Gwerdciteli z zespołem w Centrum Muzycznym w Batumi; 10 stycznia (20:00) — Zero People („Zerozhdestvo”) w Kultura Batumi',
      '13–14 stycznia (Stary Nowy Rok / Bedoba): tradycyjne kolacje noworoczne, wieczory z muzyką akustyczną i folklorem w hotelach i lokalach Batumi (Rooms, Le Méridien, Radisson Umami, Teatro)',
      '23 stycznia i druga połowa miesiąca: zimowe show-balety i sety DJ w Teatro Batumi (Lizwi na początku stycznia, Linda 23 stycznia) oraz regularny repertuar Teatru Dramatycznego i Teatru Lalek (m.in. „Mary Poppins Returns”)',
    ],
    venue: 'Cyrk Batumi, Centrum Muzyczne, Rooms, Kultura, Teatro i Teatr Dramatyczny',
    admission: 'Bilety od ok. 20–120 GEL na TKT.ge / Biletebi.ge',
    localTip: 'Bilety na pokazy cyrkowe (do 17 stycznia) oraz koncerty 6 i 10 stycznia szybko znikają — napisz do nas na WhatsApp, jeśli chcesz dopasować godzinę do porannej wycieczki.',
    whatsappTopic: 'Koncerty w styczniu 2027, cyrk i teatr w Batumi',
  },
  'batumi-airport-and-sarpi-bypass': {
    dateRange: '2026 – 2027',
    title: 'Rozbudowa lotniska w Batumi (~41 tras) i obwodnica Batumi–Sarpi',
    summary:
      'Międzynarodowe lotnisko w Batumi (BUS) zwiększyło przepustowość do 1,7 mln pasażerów rocznie, a nowy układ obwodnicy stopniowo odciąża ruch tranzytowy w stronę granicy z Turcją.',
    keyDetails: [
      'Zwiększona przepustowość terminala przylotów i odlotów oraz sprawniejsza odprawa bagażowa',
      'Ponad 40 kierunków sezonowych i całorocznych łączących Batumi z Europą i Bliskim Wschodem',
      'Nowe odcinki dróg ekspresowych przyspieszające przejazd z wybrzeża w doliny Adżarii',
    ],
    venue: 'Międzynarodowe Lotnisko Batumi (BUS) i trasa Batumi–Sarpi',
    admission: 'Informacja komunikacyjna dla przylatujących',
    localTip: 'Z lotniska Batumi do centrum miasta dojedziesz w 15–20 minut; chętnie doradzimy też w kwestii dojazdu z Kutaisi (ok. 2 godz.).',
    whatsappTopic: 'Przylot do Batumi / Kutaisi i logistyka przejazdu',
  },
  'attractions-hours-tickets-2026-2027': {
    dateRange: 'Cały rok 2026–2027',
    title: 'Ogród Botaniczny w Batumi, Kolejka Argo i Park Narodowy Mtirala — godziny i ceny',
    summary:
      'Aktualny informator praktyczny o godzinach otwarcia i cenach biletów w trzech najpopularniejszych atrakcjach przyrodniczych w okolicach Batumi.',
    keyDetails: [
      'Ogród Botaniczny w Batumi: czynny codziennie (ok. 09:00–19:00 latem, krócej zimą); bilet dla gości zagranicznych: 25 GEL (na naszej wycieczce łączonej bilet jest w cenie!)',
      'Kolejka linowa Argo: kursuje codziennie z portu na wzgórze Anuria (39 GEL w dwie strony dla osób 12+, 9 GEL dzieci 5–11 lat, poniżej 5 lat bezpłatnie; przy silnym wietrze może być czasowo wstrzymana)',
      'Park Narodowy Mtirala: wstęp na główne szlaki piesze bezpłatny; płatna jedynie ręczna kolejka nad rzeką lub opcjonalne atrakcje',
    ],
    venue: 'Zielony Przylądek, Wzgórze Anuria i Park Mtirala',
    admission: 'Ogród: 25 GEL · Kolejka Argo: 39 GEL · Mtirala: wstęp wolny',
    localTip: 'Przed wyjściem na kolejkę Argo w wietrzny dzień napisz do nas na WhatsApp — sprawdzimy na bieżąco, czy gondole kursują.',
    whatsappTopic: 'Godziny otwarcia Ogrodu Botanicznego i kolejki Argo',
    imageAlt: 'Panorama Batumi i wybrzeża Morza Czarnego z Ogrodu Botanicznego',
  },
  'batumoba-and-summer-festival-2027': {
    dateRange: 'Czerwiec – Sierpień 2027 (Lato)',
    title: 'Dzień Miasta Batumoba i Letni Festiwal w Batumi 2027',
    summary:
      'Dwa największe plenerowe święta miasta na Nadmorskim Bulwarze i w Starym Batumi z muzyką na żywo, strefami gastronomicznymi Adżarii i targami rzemiosła.',
    keyDetails: [
      'Letni Festiwal w Batumi (zwykle połowa czerwca): oficjalne otwarcie sezonu letniego na bulwarze, koncerty i pokazy ognia',
      'Batumoba (Święto Miasta): barwne parady, koncerty na Placu Europy i stoiska z lokalną kulturą',
      'Dokładne daty dzienne ogłasza Urząd Miasta Batumi i GoBatumi przed rozpoczęciem lata',
    ],
    venue: 'Bulwar Nadmorski i Plac Europy, Batumi',
    admission: 'Wydarzenia plenerowe bezpłatne',
    localTip: 'W upalne letnie popołudnia połącz poranny chłód lasów Mtirali z wieczornym koncertem festiwalowym nad morzem.',
    whatsappTopic: 'Daty Letniego Festiwalu i Batumoby 2027',
  },
  'black-sea-jazz-and-classical-summer-2027': {
    dateRange: 'Lipiec – Sierpień 2027',
    title: 'Black Sea Jazz Festival, Nocne Serenady i Góralskie Igrzyska Shuamtoba',
    summary:
      'Kultowy festiwal jazzowy nad Morzem Czarnym, koncerty muzyki klasycznej „Nocne Serenady” oraz tradycyjne górskie święto pasterskie Shuamtoba na wysokich halach Adżarii.',
    keyDetails: [
      'Black Sea Jazz Festival (lipiec): międzynarodowe gwiazdy jazzu, funku i soulu na kortach tenisowych w Batumi',
      'Festiwal „Night Serenades” (sierpień): koncerty muzyki klasycznej w Batumi i Tbilisi',
      'Shuamtoba (początek sierpnia): autentyczne święto górskie w Beshumi / Górnej Adżarii z tańcami i zawodami konnymi',
    ],
    venue: 'Batumi Tennis Club / Sale koncertowe / Beshumi (Górna Adżaria)',
    admission: 'Festiwale biletowane na TKT.ge · Shuamtoba wstęp wolny',
    localTip: 'Jeśli planujesz wyjazd na Shuamtoba w sierpniu, zarezerwuj auto 4x4 z wyprzedzeniem — to jedno z najbardziej autentycznych świąt w regionie.',
    whatsappTopic: 'Black Sea Jazz Festival i święto Shuamtoba',
  },
  'autumn-festivals-birdwatching-biaff-gandagana-mandarinoba': {
    dateRange: 'Wrzesień – Listopad 2027',
    title: 'Festiwal Ptaków Drapieżnych, Kino BIAFF, Gandagana i Mandarinoba',
    summary:
      'Jesień w Adżarii to jeden z najlepszych okresów dla koneserów natury i kuchni: miliony ptaków nad Batumi, kino autorskie oraz barwne dożynki adżarskie i zbiory mandarynek.',
    keyDetails: [
      'Wrzesień: Międzynarodowy Festiwal Obserwacji Ptaków w Sakhalvasho (jeden z największych szlaków migracji ptaków drapieżnych na świecie)',
      'Wrzesień–Październik: Międzynarodowy Festiwal Filmowy BIAFF oraz festiwal animacji Tofuzi',
      'Październik: Festiwal Wsi Adżarskiej „Gandagana” na Placu Europy — degustacje serów, miodów i wina',
      'Koniec listopada: Mandarinoba w Tsikhisdziri — zbiory świeżych mandarynek prosto z sadów',
    ],
    venue: 'Sakhalvasho, Plac Europy, Tsikhisdziri i kina w Batumi',
    admission: 'Gandagana i obserwacja ptaków bezpłatne · BIAFF wybrane pokazy biletowane',
    localTip: 'W październiku podczas Gandagany możesz w jeden weekend spróbować smaków wszystkich górskich wiosek Adżarii bez wyjeżdżania z centrum.',
    whatsappTopic: 'Jesienne festiwale: Ptaki, Gandagana i Mandarinoba',
  },
};

export const PL_BATUMI_CALENDAR: Record<string, BatumiCalendarPl> = {
  'cal-winter': {
    months: 'Gru – Lut · Zima',
    title: 'Wioska Noworoczna, koncerty w styczniu i śnieg w Goderdzi',
    highlights: [
      'Wioska Noworoczna na Placu Europy do 7 stycznia (Niuvani 2 sty, Lazare Adamia 4 sty, Finał Świąteczny 7 sty)',
      'Styczeń na scenach: Tamara Gwerdciteli (6 sty), Zero People (10 sty), Stary Nowy Rok (13–14 sty), STAR Circus (do 17 sty), Linda w Teatro (23 sty)',
      'Ośrodek Narciarski Goderdzi otwarty od 20 grudnia — szczyt puchu w styczniu (dojazd 4x4 przez Khulo)',
      'Spokojne spacery po Starym Batumi i zielonym Ogrodzie Botanicznym (09:00–18:30)',
    ],
    pairWithTourLabel: 'Goderdzi i Zamarznięte Zielone Jezioro (3 dni)',
  },
  'cal-spring': {
    months: 'Mar – Maj · Wiosna',
    title: 'Budząca się przyroda, wodospady i kwitnące ogrody',
    highlights: [
      'Największe wiosenne przepływy wodospadu Tsablnari w Parku Mtirala',
      'Kwitnące magnolie, kamelie i azalie w Ogrodzie Botanicznym w Batumi',
      'Wiosenne przeloty ptaków nad Mokradłami Kolchidy',
      'Idealne temperatury 16–23°C na całodniowe trekkingi bez letnich upałów',
    ],
    pairWithTourLabel: 'Mtirala + Ogród Botaniczny (Bilet w cenie)',
  },
  'cal-summer': {
    months: 'Cze – Sie · Lato',
    title: 'Festiwale muzyczne, chłodne lasy i wysokie góry',
    highlights: [
      'Letni Festiwal w Batumi (czerwiec), Black Sea Jazz (lipiec) i Nocne Serenady (sierpień)',
      'Góralskie święto Shuamtoba na alpejskich łąkach w Beshumi (sierpień)',
      'Orzeźwiająca ucieczka nad wodospady Mtirali i 2-dniowe noclegi w schronisku',
      'Okno pogodowe na wyprawy wysokogórskie na Kazbek (5 054 m) i do Swanetii',
    ],
    pairWithTourLabel: 'Mtirala: Jezioro i Wodospad (9 km)',
  },
  'cal-autumn': {
    months: 'Wrz – Lis · Jesień',
    title: 'Migracje ptaków, dożynki Gandagana i złote lasy',
    highlights: [
      'Międzynarodowy Festiwal Obserwacji Ptaków Drapieżnych w Sakhalvasho (wrzesień)',
      'Festiwal Filmowy BIAFF i Tofuzi (wrzesień–październik)',
      'Festiwal Wsi Adżarskiej „Gandagana” na Placu Europy (październik)',
      'Mandarinoba w Tsikhisdziri — zbiory cytrusów i złote buki w górach (listopad)',
    ],
    pairWithTourLabel: 'Trekking w Wąwozie Machakhela',
  },
};

export const PL_BATUMI_FAQS: BatumiFaqPl[] = [
  {
    question: 'Czy na Wioskę Noworoczną na Placu Europy w Batumi potrzebne są bilety?',
    answer:
      'Nie. Wioska Noworoczna na Placu Europy działa codziennie do 7 stycznia 2027 r. — animacje dla dzieci, jarmark, Gala Sylwestrowa 31 grudnia, koncerty 2 stycznia (Niuvani) i 4 stycznia (Lazare Adamia) oraz finał 7 stycznia są całkowicie bezpłatne. Bilety obowiązują jedynie na wydarzenia w klubach i hotelach (Teatro, Rooms, Sheraton, Le Méridien), koncert Tamary Gwerdciteli (6 sty), Kultura, teatr i STAR Circus (do 17 sty).',
  },
  {
    question: 'Gdzie kupić oficjalne bilety na koncerty w styczniu 2027, cyrk i karnety narciarskie?',
    answer:
      'Bilety na styczniowe koncerty (Tamara Gwerdciteli 6 sty, Zero People 10 sty, Rooms i Teatro), STAR Circus Georgia (do 17 sty) oraz spektakle teatralne w Batumi kupisz online na TKT.ge i Biletebi.ge. Bilety do Ogrodu Botanicznego (25 GEL dla gości zagranicznych / 10 GEL dla mieszkańców) sprzedawane są w kasach przy wejściu, a karnety dzienne i MultiSki do Goderdzi oraz status wyciągów dostępne są na mta.ski.',
  },
  {
    question: 'Czy obowiązkowe ubezpieczenie turystyczne jest naprawdę sprawdzane na granicy w 2026 roku?',
    answer:
      'Tak. Od 1 stycznia 2026 r. gruzińska Ustawa o Turystyce nakłada na wszystkich zagranicznych turystów (także w ruchu bezwizowym i dzieci) obowiązek posiadania polisy zdrowotnej i NNW na minimum 30 000 GEL w języku angielskim lub gruzińskim (wydruk lub PDF). Straż graniczna ma prawo odmówić wjazdu w przypadku braku ważnego dokumentu.',
  },
  {
    question: 'Czy zimą można dojechać do ośrodka narciarskiego Goderdzi od strony Achalciche?',
    answer:
      'Nie. Zimą wschodnia droga górska przez Przełęcz Goderdzi od strony Achalciche jest całkowicie zamknięta z powodu głębokiego śniegu. Dojazd do ośrodka możliwy jest wyłącznie od strony Batumi i Khulo (ok. 3–4 godz.), autem z oponami zimowymi, łańcuchami i najlepiej napędem 4x4.',
  },
  {
    question: 'Czy dokładne daty festiwali na 2027 rok (Batumoba, Letni Festiwal, Black Sea Jazz) są już znane?',
    answer:
      'Stałe są coroczne ramy czasowe: połowa czerwca na Letni Festiwal, lipiec na Black Sea Jazz, sierpień na Nocne Serenady i Shuamtoba, wrzesień na Festiwal Ptaków i BIAFF, październik na Gandaganę oraz koniec listopada na Mandarinobę. Dokładne daty dzienne i program publikują Urząd Miasta Batumi i GoBatumi przed każdym sezonem — na bieżąco aktualizujemy tę stronę.',
  },
  {
    question: 'Jak najszybciej sprawdzić pogodę na szlaku lub rozkład atrakcji na konkretny dzień?',
    answer:
      'Napisz bezpośrednio do naszego zespołu w Batumi na WhatsApp (+995 592 04 30 80) lub Telegram (@MinimalismToursGeorgia). Sprawdzimy dla Ciebie pogodę w Mtirali, pracę kolejki Argo oraz aktualne wydarzenia w mieście.',
  },
];

export const PL_BATUMI_HISTORY: Record<string, BatumiHistoryPl> = {
  'hist-2026-12-25-jan-update': {
    dateLabel: '25 grudnia 2026',
    title: 'Aktualizacja programu na 25 grudnia – styczeń 2027',
    summary:
      'Dodano harmonogram koncertów na Placu Europy (2 sty Niuvani, 4 sty Lazare Adamia, 7 sty Finał Bożonarodzeniowy), koncerty styczniowe (Tamara Gwerdciteli 6 sty, Zero People 10 sty, Stary Nowy Rok 13–14 sty, Linda w Teatro 23 sty) oraz status wyciągów w Goderdzi.',
  },
  'hist-2026-12-20-openings': {
    dateLabel: '20 grudnia 2026',
    title: 'Rozświetlenie choinki w Batumi, Wioska Noworoczna i start sezonu w Goderdzi',
    summary:
      'Na Placu Europy rozbłysła główna choinka miasta rozpoczynając jarmark noworoczny, a ośrodek narciarski Goderdzi oficjalnie otworzył sezon 2026–2027 gondolą Zanka.',
  },
  'hist-2026-12-19-circus-launch': {
    dateLabel: '19 grudnia 2026',
    title: 'Premiera zimowa STAR Circus Georgia w Batumi',
    summary:
      'Międzynarodowe show cyrkowe bez zwierząt zadebiutowało na arenie Cyrku w Batumi (pokazy codziennie do 17 stycznia 2027).',
  },
  'hist-2026-11-24-hub-launch': {
    dateLabel: '24 listopada 2026',
    title: 'Pierwsze wydanie przewodnika Batumi News 2026–2027',
    summary:
      'Zweryfikowano taryfy atrakcji na lata 2026–2027 (Ogród Botaniczny 25 GEL, kolejka Argo 39 GEL, Park Mtirala bezpłatny), rozbudowę lotniska do 1,7 mln pasażerów i postępy obwodnicy Batumi–Sarpi.',
  },
  'hist-2026-11-21-mandarinoba': {
    dateLabel: '21 listopada 2026',
    title: 'Mandarinoba 2026 — Święto Zbiorów Mandarynek (Tsikhisdziri)',
    summary:
      'Coroczne święto cytrusów w Castello Mare i gminie Kobuleti z porannymi zbiorami w sadach, warsztatami konfitury mandarynkowej oraz muzyką ludową Adżarii.',
    nextEdition: 'Kolejna edycja: koniec listopada 2027',
  },
  'hist-2026-10-gandagana-tofuzi': {
    dateLabel: 'Październik 2026',
    title: 'Festiwal Wsi Adżarskiej Gandagana i Festiwal Animacji Tofuzi',
    summary:
      'Górskie wioski Adżarii zaprezentowały na Placu Europy tradycyjną kuchnię (sinori, borano, czurczchela), wina i tańce ludowe, a w kinach odbyły się pokazy animacji Tofuzi.',
    nextEdition: 'Kolejna edycja: październik 2027',
  },
  'hist-2026-09-birdwatching-biaff': {
    dateLabel: 'Wrzesień 2026',
    title: 'Festiwal Obserwacji Ptaków, Kino BIAFF i Święto Machakhloba',
    summary:
      'Jesienne przeloty ptaków drapieżnych nad Sakhalvasho, Międzynarodowy Festiwal Kina Autorskiego BIAFF oraz ludowe święto doliny w wąwozie Machakhela.',
    nextEdition: 'Kolejna edycja: wrzesień 2027',
  },
  'hist-2026-07-jazz-shuamtoba': {
    dateLabel: 'Lipiec – Sierpień 2026',
    title: 'Lato 2026: Black Sea Jazz Festival, Nocne Serenady i Shuamtoba',
    summary:
      'Letnie koncerty Black Sea Jazz, sierpniowe wieczory muzyki klasycznej oraz tradycyjne górskie wyścigi konne mardan podczas święta Shuamtoba w Beshumi.',
    nextEdition: 'Kolejna edycja: lipiec – sierpień 2027',
  },
  'hist-2026-01-insurance-airport': {
    dateLabel: '1 stycznia 2026',
    title: 'Wejście w życie obowiązkowego ubezpieczenia 30 000 GEL',
    summary:
      'Gruzińska Ustawa o Turystyce wprowadziła obowiązkową polisę dla zagranicznych gości na wszystkich przejściach granicznych równolegle z rozbudową lotniska Batumi do 1,7 mln pasażerów.',
  },
};
