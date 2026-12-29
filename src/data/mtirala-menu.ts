import type { Lang } from '../lib/i18n';

export type MenuCategoryId =
  | 'khachapuri-adjarian'
  | 'mains-grill'
  | 'salads-starters'
  | 'sides-bread'
  | 'hot-drinks';

export interface MenuCategory {
  id: MenuCategoryId;
  labels: Record<Lang, string>;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  priceGel: number;
  vegetarian: boolean;
  isAddedDrink?: boolean;
  ka: string;
  en: string;
  names: Record<Lang, string>;
  descriptions: Record<Lang, string>;
}

export const MTIRALA_MENU_VAT_RATE = 0.2;
export const MTIRALA_MENU_PHONE = '+995 592 04 30 80';
export const MTIRALA_MENU_WHATSAPP = 'https://wa.me/995592043080';
export const MTIRALA_MENU_EMAIL = 'minimalismtoursgeorgia@gmail.com';
export const MTIRALA_MENU_WEBP_PATH = '/images/mtirala-original-menu.webp';
export const MTIRALA_MENU_PDF_PATH = '/docs/minimalism-tours-georgia-mtirala-original-menu.pdf';
export const MTIRALA_MENU_JPG_PATH = '/docs/minimalism-tours-georgia-mtirala-original-menu.jpg';
export const MTIRALA_MENU_PDF_FILENAME = 'Minimalism-Tours-Georgia-Mtirala-Original-Menu.pdf';
export const MTIRALA_MENU_JPG_FILENAME = 'Minimalism-Tours-Georgia-Mtirala-Original-Menu.jpg';
export const MTIRALA_MENU_CANONICAL_URL = 'https://minimalismtoursgeorgia.github.io/masterclasses/menu/';

export const MTIRALA_MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'khachapuri-adjarian',
    labels: {
      en: 'Adjarian & Khachapuri',
      ka: 'აჭარული და ხაჭაპური',
      pl: 'Adżarskie i Chaczapuri',
      uk: 'Аджарські та Хачапурі',
      he: 'אג׳רית וחצ׳פורי',
      ar: 'أجارية وخاتشابوري',
    },
  },
  {
    id: 'mains-grill',
    labels: {
      en: 'Hot Mains, Grill & Fish',
      ka: 'ცხელი კერძები, გრილი და თევზი',
      pl: 'Dania główne, grill i ryba',
      uk: 'Гарячі страви, гриль і риба',
      he: 'עיקריות, גריל ודגים',
      ar: 'أطباق رئيسية ومشاوي وسمك',
    },
  },
  {
    id: 'salads-starters',
    labels: {
      en: 'Salads & Walnut Starters',
      ka: 'სალათები და აპეტაიზერები',
      pl: 'Sałatki i przystawki',
      uk: 'Салати та закуски',
      he: 'סלטים ומנות פתיחה',
      ar: 'سلطات ومقبلات',
    },
  },
  {
    id: 'sides-bread',
    labels: {
      en: 'Warm Sides, Cheese & Bread',
      ka: 'გარნირები, ყველი და პური',
      pl: 'Dodatki, ser i chleb',
      uk: 'Гарніри, сир і хліб',
      he: 'תוספות, גבינה ולחם',
      ar: 'أطباق جانبية وجبنة وخبز',
    },
  },
  {
    id: 'hot-drinks',
    labels: {
      en: 'Tea & Coffee · 5 ₾',
      ka: 'ჩაი და ყავა · 5 ₾',
      pl: 'Herbata i Kawa · 5 ₾',
      uk: 'Чай і Кава · 5 ₾',
      he: 'תה וקפה · 5 ₾',
      ar: 'شاي وقهوة · 5 ₾',
    },
  },
];

export const MTIRALA_MENU_ITEMS: MenuItem[] = [
  // Adjarian & Khachapuri Specialties
  {
    id: 'adjarian-khachapuri',
    category: 'khachapuri-adjarian',
    priceGel: 16,
    vegetarian: true,
    ka: 'აჭარული ხაჭაპური',
    en: 'Adjarian khachapuri',
    names: {
      en: 'Adjarian khachapuri',
      ka: 'აჭარული ხაჭაპური',
      pl: 'Chaczapuri adżarskie',
      uk: 'Хачапурі по-аджарськи',
      he: 'חצ׳פורי אג׳רי',
      ar: 'خاتشابوري أجاري',
    },
    descriptions: {
      en: 'Boat-shaped Georgian cheese bread topped with butter and egg yolk.',
      ka: 'ნავისებრი ტრადიციული აჭარული ხაჭაპური კარაქით და კვერცხით.',
      pl: 'Gruzińska łódka z serem, masłem i żółtkiem jajka.',
      uk: 'Грузинський човник із сиром, вершковим маслом і жовтком.',
      he: 'מאפה סירה גאורגי ממולא גבינה עם חמאה וחלמון ביצה.',
      ar: 'خبز جبنة جورجي على شكل قارب مع الزبدة وصفار البيض.',
    },
  },
  {
    id: 'imeretian-khachapuri',
    category: 'khachapuri-adjarian',
    priceGel: 17,
    vegetarian: true,
    ka: 'იმერული ხაჭაპური',
    en: 'Imeretian khachapuri',
    names: {
      en: 'Imeretian khachapuri',
      ka: 'იმერული ხაჭაპური',
      pl: 'Chaczapuri imeretyńskie',
      uk: 'Хачапурі по-імеретинськи',
      he: 'חצ׳פורי אימרטי',
      ar: 'خاتشابوري إميريتي',
    },
    descriptions: {
      en: 'Classic round warm flatbread filled generously with melted Imeretian cheese.',
      ka: 'კლასიკური მრგვალი ხაჭაპური ცხელი იმერული ყველით.',
      pl: 'Klasyczny okrągły placek drożdżowy z roztopionym serem imeretyńskim.',
      uk: 'Класичний круглий корж із ніжною начинкою з імеретинського сиру.',
      he: 'מאפה עגול קלאסי ממולא בנדיבות בגבינה אימרטית מותכת.',
      ar: 'فطيرة دائرية تقليدية محشوة بجبنة إميريتي السائحة.',
    },
  },
  {
    id: 'sinori',
    category: 'khachapuri-adjarian',
    priceGel: 11,
    vegetarian: true,
    ka: 'სინორი',
    en: 'Sinori',
    names: {
      en: 'Sinori',
      ka: 'სინორი',
      pl: 'Sinori',
      uk: 'Сінорі',
      he: 'סינורי',
      ar: 'سينوري',
    },
    descriptions: {
      en: 'Traditional Adjarian baked flatbread layers with nadugi curd and melted butter.',
      ka: 'ტრადიციული აჭარული კერძი ნადუღითა და გამდნარი კარაქით.',
      pl: 'Tradycyjne danie adżarskie z zapiekanego ciasta, twarogu nadugi i masła.',
      uk: 'Традиційна аджарська страва з лавашу, ніжного надугі та топленого масла.',
      he: 'שכבות מאפה אג׳רי מסורתי עם גבינת נדוגי וחמאה מותכת.',
      ar: 'طبق أجاري تقليدي من رقائق الخبز المخبوزة مع جبنة نادوغي والزبدة.',
    },
  },
  {
    id: 'borano',
    category: 'khachapuri-adjarian',
    priceGel: 12,
    vegetarian: true,
    ka: 'ბორანო',
    en: 'Borano',
    names: {
      en: 'Borano',
      ka: 'ბორანო',
      pl: 'Borano',
      uk: 'Борано',
      he: 'בוראנו',
      ar: 'بورانو',
    },
    descriptions: {
      en: 'Traditional Adjarian melted braided cheese bathed in hot clarified butter.',
      ka: 'ტრადიციული აჭარული ჩლეჩილი ყველი ცხელ გამდნარ კარაქში.',
      pl: 'Tradycyjny adżarski roztopiony ser warkoczowy w gorącym maśle.',
      uk: 'Традиційний аджарський розтоплений сир у гарячому вершковому маслі.',
      he: 'גבינה אג׳רית מסורתית מותכת בחמאה מזוקקת חמה.',
      ar: 'جبنة أجاريا المضفرة المذابة في السمن الساخن.',
    },
  },
  {
    id: 'chirbuli',
    category: 'khachapuri-adjarian',
    priceGel: 16,
    vegetarian: true,
    ka: 'ჩირბული',
    en: 'Chirbuli',
    names: {
      en: 'Chirbuli',
      ka: 'ჩირბული',
      pl: 'Czirbuli',
      uk: 'Чірбулі',
      he: 'צ׳ירבולי',
      ar: 'تشيربولي',
    },
    descriptions: {
      en: 'Eggs poached in Georgian tomato, walnut, and fresh herb sauce.',
      ka: 'კვერცხი ტომატის, ნიგვზისა და ქართული სანელებლების სოუსში.',
      pl: 'Jajka w gruzińskim sosie pomidorowym z orzechami włoskimi i ziołami.',
      uk: 'Яйця в традиційному соусі з томатів, волоських горіхів і зелені.',
      he: 'ביצים ברוטב עגבניות, אגוזי מלך ועשבי תיבול גאורגיים.',
      ar: 'بيض مطهو في صلصة الطماطم الجورجية والجوز والأعشاب الطازجة.',
    },
  },
  {
    id: 'chvishtari',
    category: 'khachapuri-adjarian',
    priceGel: 5,
    vegetarian: true,
    ka: 'ჭვიშტარი',
    en: 'Chvishtari',
    names: {
      en: 'Chvishtari',
      ka: 'ჭვიშტარი',
      pl: 'Czwisztari',
      uk: 'Чвіштарі',
      he: 'צ׳ווישטארי',
      ar: 'تشفيشتاري',
    },
    descriptions: {
      en: 'Golden pan-fried Georgian cornmeal flatbread stuffed with sulguni cheese.',
      ka: 'ხრაშუნა სიმინდის მჭადი სულგუნის ყველით.',
      pl: 'Chrupiący placek kukurydziany z nadzieniem z sera sulguni.',
      uk: 'Хрусткий кукурудзяний коржик із сиром сулугуні всередині.',
      he: 'לביבת קמח תירס גאורגית פריכה במילוי גבינת סולגוני.',
      ar: 'فطيرة ذرة جورجية مقلية محشوة بجبنة سولغوني.',
    },
  },

  // Hot Mains, Grill & Fish
  {
    id: 'fish',
    category: 'mains-grill',
    priceGel: 13,
    vegetarian: false,
    ka: 'თევზი',
    en: 'Fish',
    names: {
      en: 'Fish',
      ka: 'თევზი',
      pl: 'Ryba (pstrąg)',
      uk: 'Риба (форель)',
      he: 'דג (פורל מקומי)',
      ar: 'سمك (سلمون مرقط محلي)',
    },
    descriptions: {
      en: 'Fresh pan-fried or grilled local river trout served warm.',
      ka: 'ახალი შემწვარი მთის მდინარის კალმახი.',
      pl: 'Świeży smażony lub grillowany lokalny pstrąg rzeczny.',
      uk: 'Свіжа смажена або на грилі місцева річкова форель.',
      he: 'דג פורל נחלים מקומי טרי מטוגן או בגריל.',
      ar: 'سمك نهر محلي طازج مقلي أو مشوي.',
    },
  },
  {
    id: 'ojakhuri-chicken',
    category: 'mains-grill',
    priceGel: 17,
    vegetarian: false,
    ka: 'ოჯახური ქათმის',
    en: 'Ojakhuri with chicken',
    names: {
      en: 'Ojakhuri with chicken',
      ka: 'ოჯახური ქათმის',
      pl: 'Odżachuri z kurczakiem',
      uk: 'Оджахурі з куркою',
      he: 'אוג׳חורי עם עוף',
      ar: 'أوجاخوري بالدجاج',
    },
    descriptions: {
      en: 'Skillet-roasted chicken and golden potatoes with onions and herbs.',
      ka: 'ტაფაზე შემწვარი ქათმის ხორცი და კარტოფილი ხახვითა და მწვანილით.',
      pl: 'Smażony na patelni kurczak ze złocistymi ziemniakami, cebulą i ziołami.',
      uk: 'Смажена на сковорідці курка із золотистою картоплею, цибулею та зеленню.',
      he: 'עוף ותפוחי אדמה צלויים במחבת עם בצל ועשבי תיבול.',
      ar: 'دجاج وبطاطس مقلية في المقلاة مع البصل والأعشاب.',
    },
  },
  {
    id: 'barbecue-chicken',
    category: 'mains-grill',
    priceGel: 16,
    vegetarian: false,
    ka: 'მწვადი ქათმის',
    en: 'Barbecue chicken',
    names: {
      en: 'Barbecue chicken',
      ka: 'მწვადი ქათმის',
      pl: 'Szaszłyk z kurczaka (Mcwadi)',
      uk: 'Шашлик із курки (Мцваді)',
      he: 'שיפודי עוף על הגריל (מצוואדי)',
      ar: 'مشاوي دجاج (متسفادي)',
    },
    descriptions: {
      en: 'Charcoal-grilled Georgian chicken skewers (mtsvadi).',
      ka: 'ნაკვერჩხალზე შემწვარი ქათმის მწვადი.',
      pl: 'Gruzińskie szaszłyki z kurczaka grillowane na węglu drzewnym.',
      uk: 'Грузинські курячі шашлики, приготовані на вугіллі.',
      he: 'שיפודי עוף גאורגיים צלויים על גחלים.',
      ar: 'أسياخ دجاج جورجية مشوية على الفحم.',
    },
  },
  {
    id: 'kebab',
    category: 'mains-grill',
    priceGel: 16,
    vegetarian: false,
    ka: 'ქაბაბი',
    en: 'Kebab',
    names: {
      en: 'Kebab',
      ka: 'ქაბაბი',
      pl: 'Kebab gruziński',
      uk: 'Кебаб',
      he: 'קבב',
      ar: 'كباب',
    },
    descriptions: {
      en: 'Grilled spiced meat kebab served hot.',
      ka: 'ნაკვერჩხალზე შემწვარი სუნელებით შეზავებული ქაბაბი.',
      pl: 'Soczysty grillowany kebab z aromatycznymi przyprawami.',
      uk: 'Соковитий кебаб на грилі з ароматними спеціями.',
      he: 'קבב בשר מתובל צלוי על הגריל.',
      ar: 'كباب لحم متبل ومشوي ساخن.',
    },
  },
  {
    id: 'chicken-tabaka',
    category: 'mains-grill',
    priceGel: 30,
    vegetarian: false,
    ka: 'წიწილა ტაბაკა',
    en: 'Chicken tabaka',
    names: {
      en: 'Chicken tabaka',
      ka: 'წიწილა ტაბაკა',
      pl: 'Kurczak tabaka (cały)',
      uk: 'Курча табака (ціле)',
      he: 'עוף טבקה (שלם)',
      ar: 'دجاج تاباكا (كامل)',
    },
    descriptions: {
      en: 'Whole pressed young chicken pan-roasted until crispy and golden.',
      ka: 'ტაფაზე ხრაშუნად შემწვარი მთლიანი წიწილა ტაბაკა.',
      pl: 'Cały młody kurczak smażony pod dociskiem na chrupiąco i złocisto.',
      uk: 'Ціле молоде курча, обсмажене під пресом до хрусткої скоринки.',
      he: 'עוף צעיר שלם צלוי במחבת בלחץ עד לפריכות זהובה.',
      ar: 'دجاج صغير كامل مشوي ومضغوط في المقلاة حتى يصبح مقرمشاً وذهبياً.',
    },
  },
  {
    id: 'pizza',
    category: 'mains-grill',
    priceGel: 17,
    vegetarian: true,
    ka: 'პიცა',
    en: 'Pizza',
    names: {
      en: 'Pizza',
      ka: 'პიცა',
      pl: 'Pizza',
      uk: 'Піца',
      he: 'פיצה',
      ar: 'بيتزا',
    },
    descriptions: {
      en: 'House-baked warm cheese and tomato pizza.',
      ka: 'ახლად გამომცხვარი პიცა ყველითა და ტომატით.',
      pl: 'Domowa pieczona pizza z serem i sosem pomidorowym.',
      uk: 'Свіжоспечена домашня піца з сиром і томатами.',
      he: 'פיצה חמה אפויה במקום עם גבינה ועגבניות.',
      ar: 'بيتزا طازجة مخبوزة مع الجبنة والطماطم.',
    },
  },

  // Fresh Salads & Walnut Appetizers
  {
    id: 'eggplant',
    category: 'salads-starters',
    priceGel: 11,
    vegetarian: true,
    ka: 'ბადრიჯანი',
    en: 'Eggplant',
    names: {
      en: 'Eggplant',
      ka: 'ბადრიჯანი',
      pl: 'Bakłażan z pastą orzechową',
      uk: 'Баклажани з горіхами',
      he: 'חצילים במילוי אגוזים',
      ar: 'باذنجان محشو بالجوز',
    },
    descriptions: {
      en: 'Fried eggplant rolls stuffed with spiced Georgian walnut paste.',
      ka: 'ბადრიჯანი ნიგვზის ქართული საკმაზითა და ბროწეულით.',
      pl: 'Roladki z bakłażana nadziewane przyprawioną pastą z orzechów włoskich.',
      uk: 'Рулетики з баклажанів із пряною пастою з волоських горіхів.',
      he: 'גלילות חציל במילוי ממרח אגוזי מלך גאורגי מתובל.',
      ar: 'لفائف باذنجان مقلية محشوة بمعجون الجوز الجورجي المتبل.',
    },
  },
  {
    id: 'cucumber-tomato-walnuts',
    category: 'salads-starters',
    priceGel: 13,
    vegetarian: true,
    ka: 'კიტრი პომიდვრის სალათა ნიგვზით',
    en: 'Cucumber tomato salad with walnuts',
    names: {
      en: 'Cucumber tomato salad with walnuts',
      ka: 'კიტრი პომიდვრის სალათა ნიგვზით',
      pl: 'Sałatka z ogórków i pomidorów z orzechami',
      uk: 'Салат з огірків і помідорів з горіхами',
      he: 'סלט מלפפונים ועגבניות עם אגוזי מלך',
      ar: 'سلطة خيار وطماطم بالجوز',
    },
    descriptions: {
      en: 'Crisp local cucumber and tomato salad tossed in rich walnut dressing.',
      ka: 'ქართული კიტრი-პომიდვრის სალათა ნიგვზის საკმაზით.',
      pl: 'Świeże pomidory i ogórki w kremowym gruzińskim sosie orzechowym.',
      uk: 'Свіжі огірки та помідори під ароматним горіховим соусом.',
      he: 'סלט טרי של מלפפונים ועגבניות ברוטב אגוזי מלך עשיר.',
      ar: 'سلطة خيار وطماطم طازجة مع صلصة الجوز الجورجية.',
    },
  },
  {
    id: 'cucumber-tomato-salad',
    category: 'salads-starters',
    priceGel: 10,
    vegetarian: true,
    ka: 'კიტრი პომიდვრის სალათა',
    en: 'Cucumber tomato salad',
    names: {
      en: 'Cucumber tomato salad',
      ka: 'კიტრი პომიდვრის სალათა',
      pl: 'Sałatka z ogórków i pomidorów',
      uk: 'Салат з огірків і помідорів',
      he: 'סלט מלפפונים ועגבניות',
      ar: 'سلطة خيار وطماطم',
    },
    descriptions: {
      en: 'Fresh village cucumbers, ripe tomatoes, red onion, and garden herbs.',
      ka: 'ახალი სოფლის კიტრი, პომიდორი, ხახვი და მწვანილი.',
      pl: 'Chrupiące lokalne ogórki, dojrzałe pomidory, cebula i świeże zioła.',
      uk: 'Свіжі сільські огірки, стиглі помідори, цибуля та зелень.',
      he: 'מלפפונים ועגבניות כפריים טריים עם בצל ועשבי תיבול.',
      ar: 'خيار وطماطم طازجة مع بصل وأعشاب حديقة محلية.',
    },
  },
  {
    id: 'cabbage-salad',
    category: 'salads-starters',
    priceGel: 6,
    vegetarian: true,
    ka: 'კომბოსტოს სალათა',
    en: 'Cabbage salad',
    names: {
      en: 'Cabbage salad',
      ka: 'კომბოსტოს სალათა',
      pl: 'Sałatka z kapusty',
      uk: 'Салат із капусти',
      he: 'סלט כרוב',
      ar: 'سلطة ملفوف',
    },
    descriptions: {
      en: 'Light crisp shredded cabbage salad with fresh herbs.',
      ka: 'ახალი კომბოსტოს მსუბუქი სალათა მწვანილით.',
      pl: 'Lekka chrupiąca surówka ze świeżej kapusty i ziół.',
      uk: 'Легкий хрусткий салат зі свіжої капусти та зелені.',
      he: 'סלט כרוב קצוץ קליל ומרענן עם עשבי תיבול.',
      ar: 'سلطة ملفوف مقرمشة وخفيفة مع الأعشاب الطازجة.',
    },
  },

  // Warm Sides, Cheese & Bread
  {
    id: 'beans',
    category: 'sides-bread',
    priceGel: 10,
    vegetarian: true,
    ka: 'ლობიო',
    en: 'Beans',
    names: {
      en: 'Beans (Lobio)',
      ka: 'ლობიო',
      pl: 'Fasola po gruzińsku (Lobio)',
      uk: 'Лобіо (квасоля)',
      he: 'שעועית גאורגית (לוביו)',
      ar: 'فاصوليا جورجية (لوبيو)',
    },
    descriptions: {
      en: 'Traditional Georgian spiced red bean stew served in clay style.',
      ka: 'ტრადიციული ქართული ლობიო მწვანილით და სანელებლებით.',
      pl: 'Tradycyjne gruzińskie danie z czerwonej fasoli, kolendry i przypraw.',
      uk: 'Традиційна грузинська квасоля з кінзою, часником і спеціями.',
      he: 'תבשיל שעועית אדומה גאורגי מסורתי מתובל בעשבי תיבול.',
      ar: 'يخنة فاصوليا حمراء جورجية تقليدية متبلة بالأعشاب.',
    },
  },
  {
    id: 'potatoes-family',
    category: 'sides-bread',
    priceGel: 10,
    vegetarian: true,
    ka: 'კარტოფილი ოჯახურად',
    en: 'Potatoes for the family',
    names: {
      en: 'Potatoes for the family',
      ka: 'კარტოფილი ოჯახურად',
      pl: 'Ziemniaki po domowemu',
      uk: 'Картопля по-домашньому',
      he: 'תפוחי אדמה בסגנון ביתי',
      ar: 'بطاطس على الطريقة المنزلية',
    },
    descriptions: {
      en: 'Home-style pan-roasted potatoes with onions and Georgian herbs.',
      ka: 'ოჯახურად შემწვარი კარტოფილი ხახვითა და მწვანილით.',
      pl: 'Domowe smażone ziemniaki z cebulką i aromatycznymi ziołami.',
      uk: 'Домашня смажена картопля з цибулею та зеленню.',
      he: 'תפוחי אדמה ביתיים צלויים במחבת עם בצל ועשבי תיבול.',
      ar: 'بطاطس منزلية محمصة في المقلاة مع البصل والأعشاب.',
    },
  },
  {
    id: 'french-fries',
    category: 'sides-bread',
    priceGel: 9,
    vegetarian: true,
    ka: 'კარტოფილი ფრი',
    en: 'French fries',
    names: {
      en: 'French fries',
      ka: 'კარტოფილი ფრი',
      pl: 'Frytki',
      uk: 'Картопля фрі',
      he: 'צ׳יפס',
      ar: 'بطاطس مقلية',
    },
    descriptions: {
      en: 'Crispy golden fries, freshly cooked to order.',
      ka: 'ხრაშუნა ოქროსფერი კარტოფილი ფრი.',
      pl: 'Chrupiące złociste frytki przygotowywane na bieżąco.',
      uk: 'Хрустка золотиста картопля фрі.',
      he: 'צ׳יפס זהוב ופריך המוכן טרי להזמנה.',
      ar: 'بطاطس مقلية ذهبية ومقرمشة تُحضر طازجة.',
    },
  },
  {
    id: 'rice',
    category: 'sides-bread',
    priceGel: 8,
    vegetarian: true,
    ka: 'ბრინჯი',
    en: 'Rice',
    names: {
      en: 'Rice',
      ka: 'ბრინჯი',
      pl: 'Ryż',
      uk: 'Рис',
      he: 'אורז',
      ar: 'أرز',
    },
    descriptions: {
      en: 'Warm steamed white rice side dish.',
      ka: 'თბილი მოხარშული ბრინჯის გარნირი.',
      pl: 'Ciepły ryż gotowany jako dodatek do dań głównych.',
      uk: 'Теплий відварений рис як гарнір.',
      he: 'אורז לבן חם כתוספת לארוחה.',
      ar: 'أرز أبيض مطبوخ دافئ كطبق جانبي.',
    },
  },
  {
    id: 'cheese',
    category: 'sides-bread',
    priceGel: 10,
    vegetarian: true,
    ka: 'ყველი',
    en: 'Cheese',
    names: {
      en: 'Cheese',
      ka: 'ყველი',
      pl: 'Ser gruziński',
      uk: 'Сирна тарілка',
      he: 'גבינה גאורגית מקומית',
      ar: 'طبق جبنة محلية',
    },
    descriptions: {
      en: 'Fresh local Adjarian / Georgian village cheese plate.',
      ka: 'ადგილობრივი სოფლის ყველი.',
      pl: 'Porcja świeżego lokalnego sera z Adżarii.',
      uk: 'Свіжий місцевий сільський сир Аджарії.',
      he: 'צלחת גבינת כפר מקומית טרייה מאג׳רה.',
      ar: 'طبق جبنة ريفية محلية طازجة من أجاريا.',
    },
  },
  {
    id: 'bread',
    category: 'sides-bread',
    priceGel: 2,
    vegetarian: true,
    ka: 'პური',
    en: 'Bread',
    names: {
      en: 'Bread',
      ka: 'პური',
      pl: 'Chleb',
      uk: 'Хліб',
      he: 'לחם',
      ar: 'خبز',
    },
    descriptions: {
      en: 'Warm local Georgian bread.',
      ka: 'ახალი ქართული პური.',
      pl: 'Świeży lokalny chleb gruziński.',
      uk: 'Свіжий місцевий грузинський хліб.',
      he: 'לחם גאורגי מקומי טרי.',
      ar: 'خبز جورجي محلي طازج.',
    },
  },

  // Hot Drinks (User-Added: 5 GEL each)
  {
    id: 'tea',
    category: 'hot-drinks',
    priceGel: 5,
    vegetarian: true,
    isAddedDrink: true,
    ka: 'ჩაი',
    en: 'Tea',
    names: {
      en: 'Tea',
      ka: 'ჩაი',
      pl: 'Herbata',
      uk: 'Чай',
      he: 'תה',
      ar: 'شاي',
    },
    descriptions: {
      en: 'Hot tea available — 5 GEL per cup.',
      ka: 'ცხელი ჩაი ხელმისაწვდომია — 5 ლარი.',
      pl: 'Gorąca herbata dostępna na miejscu — 5 GEL za filiżankę.',
      uk: 'Гарячий чай доступний — 5 GEL за чашку.',
      he: 'תה חם זמין — 5 לארי לכוס.',
      ar: 'شاي ساخن متوفر — 5 لاري للكوب.',
    },
  },
  {
    id: 'coffee',
    category: 'hot-drinks',
    priceGel: 5,
    vegetarian: true,
    isAddedDrink: true,
    ka: 'ყავა',
    en: 'Coffee',
    names: {
      en: 'Coffee',
      ka: 'ყავა',
      pl: 'Kawa',
      uk: 'Кава',
      he: 'קפה',
      ar: 'قهوة',
    },
    descriptions: {
      en: 'Fresh hot coffee available — 5 GEL per cup.',
      ka: 'ცხელი ყავა ხელმისაწვდომია — 5 ლარი.',
      pl: 'Świeża gorąca kawa dostępna na miejscu — 5 GEL za filiżankę.',
      uk: 'Свіжа гаряча кава доступна — 5 GEL за чашку.',
      he: 'קפה חם וטרי זמין — 5 לארי לכוס.',
      ar: 'قهوة ساخنة طازجة متوفرة — 5 لاري للكوب.',
    },
  },
];

export interface MenuUiCopy {
  eyebrow: string;
  heading: string;
  subtitle: string;
  standaloneLink: string;
  expandSummary: string;
  drinksBannerTitle: string;
  drinksBannerBody: string;
  vatBannerTitle: string;
  vatBannerBody: string;
  filterAll: string;
  filterVeg: string;
  vegBadge: string;
  addedBadge: string;
  addBtn: string;
  removeBtn: string;
  orderTitle: string;
  orderHint: string;
  orderEmpty: string;
  clearBtn: string;
  subtotalLabel: string;
  vatLabel: string;
  totalLabel: string;
  nameLabel: string;
  namePlaceholder: string;
  dateLabel: string;
  guestsLabel: string;
  notesLabel: string;
  notesPlaceholder: string;
  waBtn: string;
  emailBtn: string;
  copyBtn: string;
  copiedMsg: string;
  autoNote: string;
  downloadEyebrow: string;
  downloadHeading: string;
  downloadLead: string;
  downloadPdfBtn: string;
  downloadJpgBtn: string;
  previewBtn: string;
  dialogTitle: string;
  dialogClose: string;
  dialogAlt: string;
  cashTip: string;
  menuCardLink: string;
}

export const MTIRALA_MENU_UI: Record<Lang, MenuUiCopy> = {
  en: {
    eyebrow: 'Mtirala National Park · Riverside & Village Dining',
    heading: 'Guest Food Menu & Pre-Order',
    subtitle:
      'Browse all 22 dishes from the original printed Mtirala menu plus hot tea and coffee (5 GEL). Pick dishes below to send an instant, automation-ready pre-order via WhatsApp or Email.',
    standaloneLink: 'Open Shareable Menu Page ↗',
    expandSummary: 'View All 24 Dishes & Interactive Pre-Order',
    drinksBannerTitle: 'Tea & Coffee Available — 5 GEL (5 ₾)',
    drinksBannerBody: 'Hot tea (ჩაი) and coffee (ყავა) are available at 5 GEL each.',
    vatBannerTitle: '+20% VAT Notice (Printed Menu Sticker)',
    vatBannerBody:
      'Prices shown match the original printed menu in GEL (₾). Note that +20% VAT applies per the sticker on the menu corner.',
    filterAll: 'All (24)',
    filterVeg: 'Vegetarian Only',
    vegBadge: 'Veg',
    addedBadge: 'Hot Drink · 5 ₾',
    addBtn: 'Add',
    removeBtn: 'Remove',
    orderTitle: 'Your Food Selection (Auto-Formatted Order)',
    orderHint:
      'Every order uses the [MTIRALA-MENU-ORDER] format for instant automated WhatsApp & Email replies.',
    orderEmpty: 'Tap + on any dish or drink to calculate totals (+20% VAT) and prepare your order.',
    clearBtn: 'Clear',
    subtotalLabel: 'Menu Subtotal',
    vatLabel: '+20% VAT (per menu)',
    totalLabel: 'Estimated Total (incl. VAT)',
    nameLabel: 'Guest Name (optional)',
    namePlaceholder: 'e.g. Anna K.',
    dateLabel: 'Tour Date',
    guestsLabel: 'Guests',
    notesLabel: 'Dietary / Timing Notes',
    notesPlaceholder: 'e.g. Serve right after waterfall hike, vegetarian table…',
    waBtn: 'Send via WhatsApp',
    emailBtn: 'Send via Email',
    copyBtn: 'Copy Order Text',
    copiedMsg: 'Order copied to clipboard!',
    autoNote:
      'Sends directly to WhatsApp +995 592 04 30 80 and Email minimalismtoursgeorgia@gmail.com with tag [MTIRALA-MENU-ORDER].',
    downloadEyebrow: 'Minimalism Tours Georgia · Curated Brand Edition',
    downloadHeading: 'Original Menu Download',
    downloadLead:
      'Save the upright, brand-colored copy of the original printed Mtirala menu (includes Tea & Coffee 5 GEL and the +20% VAT note) in one click for offline use on the trail.',
    downloadPdfBtn: 'Original Menu Download (PDF)',
    downloadJpgBtn: 'Original Menu Download (JPG)',
    previewBtn: 'View Full Size',
    dialogTitle: 'Original Printed Mtirala Menu',
    dialogClose: 'Close',
    dialogAlt: 'Upright original printed Mtirala National Park restaurant menu showing 22 dishes in Georgian and English with GEL prices and +20% VAT sticker',
    cashTip: 'Tip: Cash in GEL (₾) is easiest in Mtirala valley; dining is always optional.',
    menuCardLink: 'View Menu & Pre-Order →',
  },
  ka: {
    eyebrow: 'მტირალას ეროვნული პარკი · სოფლისა და მდინარის კაფე',
    heading: 'სტუმრის მენიუ და წინასწარი შეკვეთა',
    subtitle:
      'ნახეთ მტირალას ორიგინალი მენიუს 22-ვე კერძი, ასევე ცხელი ჩაი და ყავა (5 ლარი). აირჩიეთ კერძები და გაგზავნეთ სტრუქტურირებული შეკვეთა WhatsApp-ზე ან ელფოსტაზე.',
    standaloneLink: 'გახსენით მენიუს ცალკე გვერდი ↗',
    expandSummary: 'იხილეთ 24-ვე კერძი და წინასწარი შეკვეთა',
    drinksBannerTitle: 'ჩაი და ყავა ხელმისაწვდომია — 5 ლარი (5 ₾)',
    drinksBannerBody: 'ცხელი ჩაი და ყავა თითოეული 5 ლარი ღირს.',
    vatBannerTitle: '+20% დღგ-ს შენიშვნა (მენიუს სტიკერი)',
    vatBannerBody:
      'ფასები ზუსტად ემთხვევა ბეჭდურ მენიუს (₾). გაითვალისწინეთ, რომ მენიუზე მითითებულია +20% დღგ.',
    filterAll: 'ყველა (24)',
    filterVeg: 'მხოლოდ ვეგეტარიანული',
    vegBadge: 'ვეგ.',
    addedBadge: 'სასმელი · 5 ₾',
    addBtn: 'დამატება',
    removeBtn: 'მოცილება',
    orderTitle: 'თქვენი შეკვეთა (ავტომატიზაციისთვის მზა)',
    orderHint: 'იყენებს [MTIRALA-MENU-ORDER] ტეგს WhatsApp-ისა და ელფოსტის ავტომატური პასუხისთვის.',
    orderEmpty: 'დააჭირეთ +-ს ნებისმიერ კერძთან ფასისა და +20% დღგ-ს დასათვლელად.',
    clearBtn: 'გასუფთავება',
    subtotalLabel: 'მენიუს ჯამი',
    vatLabel: '+20% დღგ (მენიუს მიხედვით)',
    totalLabel: 'სავარაუდო სრული ჯამი',
    nameLabel: 'სტუმრის სახელი',
    namePlaceholder: 'მაგ. ნინო გ.',
    dateLabel: 'ტურის თარიღი',
    guestsLabel: 'სტუმრები',
    notesLabel: 'შენიშვნები / ალერგია',
    notesPlaceholder: 'მაგ. ჩანჩქერიდან დაბრუნების შემდეგ…',
    waBtn: 'გაგზავნა WhatsApp-ზე',
    emailBtn: 'გაგზავნა ელფოსტაზე',
    copyBtn: 'შეკვეთის კოპირება',
    copiedMsg: 'შეკვეთა დაკოპირებულია!',
    autoNote:
      'იგზავნება პირდაპირ WhatsApp +995 592 04 30 80-სა და minimalismtoursgeorgia@gmail.com-ზე ტეგით [MTIRALA-MENU-ORDER].',
    downloadEyebrow: 'Minimalism Tours Georgia · ბრენდირებული ასლი',
    downloadHeading: 'ორიგინალი მენიუს ჩამოტვირთვა (Original Menu Download)',
    downloadLead:
      'ჩამოტვირთეთ ორიგინალი ბეჭდური მენიუს გასწორებული და ბრენდის ფერებში გაფორმებული ვერსია ერთი დაწკაპუნებით (ჩაი/ყავა 5 ₾ და +20% დღგ შენიშვნით).',
    downloadPdfBtn: 'ორიგინალი მენიუს ჩამოტვირთვა (PDF)',
    downloadJpgBtn: 'ორიგინალი მენიუს ჩამოტვირთვა (JPG)',
    previewBtn: 'სრული ზომით ნახვა',
    dialogTitle: 'მტირალას ორიგინალი ბეჭდური მენიუ',
    dialogClose: 'დახურვა',
    dialogAlt: 'მტირალას ეროვნული პარკის ორიგინალი ბეჭდური მენიუ ქართულ და ინგლისურ ენებზე',
    cashTip: 'რჩევა: მტირალაში უმჯობესია ნაღდი ლარი (₾); კვება ყოველთვის ნებაყოფლობითია.',
    menuCardLink: 'მენიუს ნახვა და შეკვეთა →',
  },
  pl: {
    eyebrow: 'Park Narodowy Mtirala · Restauracja i kuchnia wioski',
    heading: 'Menu dla gości i wcześniejsze zamówienie',
    subtitle:
      'Zobacz wszystkie 22 dania z oryginalnego menu Mtirala oraz gorącą herbatę i kawę (5 GEL). Wybierz pozycje poniżej, aby wysłać automatyczne zamówienie przez WhatsApp lub e-mail.',
    standaloneLink: 'Otwórz osobną stronę menu ↗',
    expandSummary: 'Zobacz wszystkie 24 pozycje i zamów jedzenie',
    drinksBannerTitle: 'Herbata i kawa dostępne — 5 GEL (5 ₾)',
    drinksBannerBody: 'Gorąca herbata (ჩაი) i kawa (ყავა) kosztują po 5 GEL.',
    vatBannerTitle: 'Informacja o +20% VAT (naklejka na menu)',
    vatBannerBody:
      'Podane ceny pochodzą z oryginalnego menu w GEL (₾). Na rogu drukowanego menu widnieje dopisek +20% VAT.',
    filterAll: 'Wszystkie (24)',
    filterVeg: 'Tylko wegetariańskie',
    vegBadge: 'Wege',
    addedBadge: 'Napój · 5 ₾',
    addBtn: 'Dodaj',
    removeBtn: 'Usuń',
    orderTitle: 'Twój wybór (gotowy format zamówienia)',
    orderHint: 'Używa tagu [MTIRALA-MENU-ORDER] do automatycznej obsługi przez WhatsApp i e-mail.',
    orderEmpty: 'Kliknij + przy daniach lub napojach, aby obliczyć sumę z +20% VAT.',
    clearBtn: 'Wyczyść',
    subtotalLabel: 'Suma z menu',
    vatLabel: '+20% VAT (wg menu)',
    totalLabel: 'Szacowana suma (z VAT)',
    nameLabel: 'Imię gościa (opcjonalnie)',
    namePlaceholder: 'np. Anna K.',
    dateLabel: 'Data wycieczki',
    guestsLabel: 'Osoby',
    notesLabel: 'Uwagi dietetyczne / pora',
    notesPlaceholder: 'np. Podanie po trekkingu do wodospadu…',
    waBtn: 'Wyślij przez WhatsApp',
    emailBtn: 'Wyślij przez e-mail',
    copyBtn: 'Kopiuj zamówienie',
    copiedMsg: 'Zamówienie skopiowane!',
    autoNote:
      'Wysyła bezpośrednio na WhatsApp +995 592 04 30 80 oraz e-mail minimalismtoursgeorgia@gmail.com z tagiem [MTIRALA-MENU-ORDER].',
    downloadEyebrow: 'Minimalism Tours Georgia · Wersja w barwach marki',
    downloadHeading: 'Original Menu Download — Pobierz oryginalne menu',
    downloadLead:
      'Pobierz wyprostowaną kopię oryginalnego drukowanego menu Mtirala (z informacją o herbacie i kawie 5 GEL oraz +20% VAT) jednym kliknięciem.',
    downloadPdfBtn: 'Original Menu Download (PDF)',
    downloadJpgBtn: 'Original Menu Download (JPG)',
    previewBtn: 'Zobacz pełny rozmiar',
    dialogTitle: 'Oryginalne drukowane menu Mtirala',
    dialogClose: 'Zamknij',
    dialogAlt: 'Oryginalne menu restauracji w Parku Narodowym Mtirala po gruzińsku i angielsku z cenami GEL i naklejką +20% VAT',
    cashTip: 'Wskazówka: W dolinie Mtirala najwygodniej płacić gotówką w GEL (₾). Posiłek jest opcjonalny.',
    menuCardLink: 'Zobacz menu i zamów →',
  },
  uk: {
    eyebrow: 'Національний парк Мтірала · Кафе біля річки та в селі',
    heading: 'Меню для гостей і попереднє замовлення',
    subtitle:
      'Перегляньте всі 22 страви з оригінального меню Мтірали, а також гарячий чай і каву (5 GEL). Оберіть страви нижче, щоб надіслати структуроване замовлення у WhatsApp або на e-mail.',
    standaloneLink: 'Відкрити окрему сторінку меню ↗',
    expandSummary: 'Переглянути всі 24 позиції та замовити їжу',
    drinksBannerTitle: 'Чай і кава в наявності — 5 GEL (5 ₾)',
    drinksBannerBody: 'Гарячий чай (ჩაი) і кава (ყავა) коштують по 5 GEL.',
    vatBannerTitle: 'Примітка +20% ПДВ (наліпка на меню)',
    vatBannerBody:
      'Ціни відповідають оригінальному друкованому меню в GEL (₾). На кутку меню вказано +20% ПДВ (VAT).',
    filterAll: 'Усі (24)',
    filterVeg: 'Лише вегетаріанські',
    vegBadge: 'Вег',
    addedBadge: 'Напій · 5 ₾',
    addBtn: 'Додати',
    removeBtn: 'Видалити',
    orderTitle: 'Ваш вибір (готовий формат замовлення)',
    orderHint: 'Використовує тег [MTIRALA-MENU-ORDER] для автоматичної відповіді у WhatsApp і e-mail.',
    orderEmpty: 'Натисніть + біля страв чи напоїв, щоб порахувати суму з +20% ПДВ.',
    clearBtn: 'Очистити',
    subtotalLabel: 'Сума за меню',
    vatLabel: '+20% ПДВ (за меню)',
    totalLabel: 'Орієнтовно разом (з ПДВ)',
    nameLabel: 'Імʼя гостя (необовʼязково)',
    namePlaceholder: 'напр. Олена К.',
    dateLabel: 'Дата туру',
    guestsLabel: 'Гостей',
    notesLabel: 'Побажання / дієта',
    notesPlaceholder: 'напр. Подача після походу до водоспаду…',
    waBtn: 'Надіслати у WhatsApp',
    emailBtn: 'Надіслати на e-mail',
    copyBtn: 'Копіювати текст',
    copiedMsg: 'Замовлення скопійовано!',
    autoNote:
      'Надсилає напряму на WhatsApp +995 592 04 30 80 та e-mail minimalismtoursgeorgia@gmail.com із тегом [MTIRALA-MENU-ORDER].',
    downloadEyebrow: 'Minimalism Tours Georgia · Брендована версія',
    downloadHeading: 'Original Menu Download — Завантажити оригінал меню',
    downloadLead:
      'Збережіть рівну брендовану копію оригінального друкованого меню Мтірали (із чаєм і кавою по 5 GEL та приміткою +20% ПДВ) в один клік.',
    downloadPdfBtn: 'Original Menu Download (PDF)',
    downloadJpgBtn: 'Original Menu Download (JPG)',
    previewBtn: 'Відкрити повний розмір',
    dialogTitle: 'Оригінальне друковане меню Мтірали',
    dialogClose: 'Закрити',
    dialogAlt: 'Оригінальне друковане меню ресторану в Національному парку Мтірала з цінами у GEL та наліпкою +20% VAT',
    cashTip: 'Порада: У горах найзручніше мати готівку в GEL (₾). Обід завжди добровільний.',
    menuCardLink: 'Меню та замовлення →',
  },
  he: {
    eyebrow: 'הפארק הלאומי מטירלה · מסעדה כפרית ועל גדת הנהר',
    heading: 'תפריט אוכל לאורחים והזמנה מראש',
    subtitle:
      'צפו בכל 22 המנות מהתפריט המודפס המקורי של מטירלה, בנוסף לתה וקפה חם (5 לארי). בחרו מנות ושלחו הזמנה מסודרת ישירות ב-WhatsApp או במייל.',
    standaloneLink: 'פתיחת עמוד תפריט לשיתוף ↗',
    expandSummary: 'לצפייה בכל 24 הפריטים והזמנה מראש',
    drinksBannerTitle: 'תה וקפה זמינים — 5 לארי (5 ₾)',
    drinksBannerBody: 'תה חם (ჩაი) וקפה (ყავა) זמינים במחיר 5 לארי לכוס.',
    vatBannerTitle: 'הערת מע״מ +20% (מדבקה על התפריט)',
    vatBannerBody:
      'המחירים תואמים לתפריט המודפס המקורי בלארי (₾). שימו לב למדבקת +20% VAT המופיעה בפינת התפריט.',
    filterAll: 'הכול (24)',
    filterVeg: 'צמחוני בלבד',
    vegBadge: 'צמחוני',
    addedBadge: 'משקה חם · 5 ₾',
    addBtn: 'הוספה',
    removeBtn: 'הסרה',
    orderTitle: 'הבחירה שלכם (פורמט מוכן לאוטומציה)',
    orderHint: 'כולל תגית [MTIRALA-MENU-ORDER] למענה אוטומטי מהיר ב-WhatsApp ובמייל.',
    orderEmpty: 'לחצו על + ליד מנות או שתייה כדי לחשב סכום כולל מע״מ (+20%).',
    clearBtn: 'ניקוי',
    subtotalLabel: 'סכום ביניים מהתפריט',
    vatLabel: 'מע״מ +20% (לפי התפריט)',
    totalLabel: 'סה״כ משוער (כולל מע״מ)',
    nameLabel: 'שם האורח (לא חובה)',
    namePlaceholder: 'לדוגמה: דני כ.',
    dateLabel: 'תאריך הטיול',
    guestsLabel: 'משתתפים',
    notesLabel: 'הערות תזונה / תזמון',
    notesPlaceholder: 'לדוגמה: הגשה אחרי המסלול למפל…',
    waBtn: 'שליחה ב-WhatsApp',
    emailBtn: 'שליחה במייל',
    copyBtn: 'העתקת ההזמנה',
    copiedMsg: 'ההזמנה הועתקה!',
    autoNote:
      'נשלח ישירות אל WhatsApp +995 592 04 30 80 ואל minimalismtoursgeorgia@gmail.com עם התגית [MTIRALA-MENU-ORDER].',
    downloadEyebrow: 'Minimalism Tours Georgia · מהדורת המותג',
    downloadHeading: 'Original Menu Download — הורדת התפריט המקורי',
    downloadLead:
      'הורידו עותק מיושר וממותג של התפריט המקורי המודפס ממטירלה (כולל תה וקפה ב-5 לארי והערת +20% מע״מ) בלחיצה אחת.',
    downloadPdfBtn: 'Original Menu Download (PDF)',
    downloadJpgBtn: 'Original Menu Download (JPG)',
    previewBtn: 'צפייה בגודל מלא',
    dialogTitle: 'התפריט המודפס המקורי במטירלה',
    dialogClose: 'סגירה',
    dialogAlt: 'תפריט מסעדה מקורי מודפס מפארק מטירלה בגאורגית ואנגלית עם מחירים בלארי ומדבקת +20% VAT',
    cashTip: 'טיפ: עדיף להצטייד במזומן בלארי (₾) בהרים; הארוחה תמיד אופציונלית.',
    menuCardLink: 'לצפייה בתפריט והזמנה →',
  },
  ar: {
    eyebrow: 'منتزه متيرالا الوطني · مطعم القرية وضفة النهر',
    heading: 'قائمة الطعام للضيوف والطلب المسبق',
    subtitle:
      'تصفح جميع الأطباق الـ 22 من قائمة متيرالا المطبوعة الأصلية بالإضافة إلى الشاي والقهوة الساخنة (5 لاري). اختر الأطباق أدناه لإرسال طلب منظم مباشرة عبر واتساب أو البريد الإلكتروني.',
    standaloneLink: 'فتح صفحة القائمة المستقلة ↗',
    expandSummary: 'عرض جميع الأصناف الـ 24 والطلب المسبق',
    drinksBannerTitle: 'الشاي والقهوة متوفران — 5 لاري (5 ₾)',
    drinksBannerBody: 'الشاي الساخن (ჩაი) والقهوة (ყავა) متوفران بسعر 5 لاري لكل كوب.',
    vatBannerTitle: 'ملاحظة ضريبة القيمة المضافة +20% (ملصق القائمة)',
    vatBannerBody:
      'الأسعار المعروضة مطابقة للقائمة المطبوعة الأصلية باللاري (₾). يُرجى ملاحظة ملصق +20% VAT الظاهر على القائمة.',
    filterAll: 'الكل (24)',
    filterVeg: 'نباتي فقط',
    vegBadge: 'نباتي',
    addedBadge: 'مشروب ساخن · 5 ₾',
    addBtn: 'إضافة',
    removeBtn: 'إزالة',
    orderTitle: 'اختيارك (صيغة جاهزة للأتمتة)',
    orderHint: 'يستخدم الوسم [MTIRALA-MENU-ORDER] للرد الآلي السريع عبر واتساب والبريد الإلكتروني.',
    orderEmpty: 'اضغط على + بجانب أي طبق أو مشروب لحساب الإجمالي مع ضريبة +20%.',
    clearBtn: 'مسح',
    subtotalLabel: 'المجموع الفرعي للقائمة',
    vatLabel: 'ضريبة +20% (حسب القائمة)',
    totalLabel: 'الإجمالي التقديري (شامل الضريبة)',
    nameLabel: 'اسم الضيف (اختياري)',
    namePlaceholder: 'مثال: أحمد م.',
    dateLabel: 'تاريخ الرحلة',
    guestsLabel: 'عدد الضيوف',
    notesLabel: 'ملاحظات غذائية / التوقيت',
    notesPlaceholder: 'مثال: التقديم بعد المشي إلى الشلال…',
    waBtn: 'إرسال عبر واتساب',
    emailBtn: 'إرسال عبر البريد الإلكتروني',
    copyBtn: 'نسخ نص الطلب',
    copiedMsg: 'تم نسخ الطلب!',
    autoNote:
      'يُرسل مباشرة إلى واتساب +995 592 04 30 80 والبريد minimalismtoursgeorgia@gmail.com مع الوسم [MTIRALA-MENU-ORDER].',
    downloadEyebrow: 'Minimalism Tours Georgia · نسخة بهوية العلامة التجارية',
    downloadHeading: 'Original Menu Download — تحميل القائمة الأصلية',
    downloadLead:
      'احفظ النسخة المعدلة والمزينة بألوان العلامة التجارية من قائمة متيرالا المطبوعة الأصلية (تشمل الشاي والقهوة 5 لاري وملاحظة +20% ضريبة) بنقرة واحدة.',
    downloadPdfBtn: 'Original Menu Download (PDF)',
    downloadJpgBtn: 'Original Menu Download (JPG)',
    previewBtn: 'عرض بالحجم الكامل',
    dialogTitle: 'قائمة متيرالا المطبوعة الأصلية',
    dialogClose: 'إغلاق',
    dialogAlt: 'قائمة طعام مطبوعة أصلية من منتزه متيرالا الوطني باللغتين الجورجية والإنجليزية مع الأسعار باللاري وملصق +20% VAT',
    cashTip: 'نصيحة: الدفع نقداً باللاري (₾) هو الأسهل في وادي متيرالا؛ الغداء اختياري دائماً.',
    menuCardLink: 'عرض القائمة والطلب →',
  },
};
