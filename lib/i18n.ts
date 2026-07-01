export const LANGS = ["tr", "en", "ru"] as const;
export type Lang = (typeof LANGS)[number];

export const LANG_LABEL: Record<Lang, string> = {
  tr: "TR",
  en: "EN",
  ru: "RU",
};

type L = Record<Lang, string>;

export type Temp = "barber" | "salon" | "beauty";

export type World = {
  slug: string;
  temp: Temp;
  index: string;
  /** Unsplash id, verified to resolve */
  image: string;
  name: L;
  service: L;
  tagline: L;
  alt: L;
};

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;

export const WORLDS: World[] = [
  {
    slug: "berber",
    temp: "barber",
    index: "01",
    image: img("photo-1503951914875-452162b0f3f1"),
    name: { tr: "Berber", en: "Barbershop", ru: "Барбершоп" },
    service: { tr: "Erkek bakımı", en: "Men's grooming", ru: "Мужской уход" },
    tagline: {
      tr: "Tıraş, sakal ve klasik kesim, usta elinden.",
      en: "Cuts, shaves and beard work, by hand.",
      ru: "Стрижка, борода и классическое бритьё.",
    },
    alt: {
      tr: "Berber koltuğunda saç kesimi",
      en: "A haircut in the barber's chair",
      ru: "Стрижка в кресле барбера",
    },
  },
  {
    slug: "kuafor",
    temp: "salon",
    index: "02",
    image: img("photo-1560066984-138dadb4c035"),
    name: { tr: "Kadın Kuaförü", en: "Hair Salon", ru: "Парикмахерская" },
    service: { tr: "Saç tasarımı", en: "Hair styling", ru: "Стиль волос" },
    tagline: {
      tr: "Kesim, renk ve bakım, ışıklı bir salonda.",
      en: "Cut, color and care, in a bright room.",
      ru: "Стрижка, цвет и уход в светлом зале.",
    },
    alt: {
      tr: "Aydınlık bir kuaför salonu",
      en: "A bright hair salon interior",
      ru: "Интерьер светлой парикмахерской",
    },
  },
  {
    slug: "guzellik",
    temp: "beauty",
    index: "03",
    image: img("photo-1570172619644-dfd03ed5d881"),
    name: { tr: "Güzellik Salonu", en: "Beauty Center", ru: "Салон красоты" },
    service: { tr: "Cilt ve bakım", en: "Skin & care", ru: "Кожа и уход" },
    tagline: {
      tr: "Cilt, tırnak ve dinlendirici bakım ritüelleri.",
      en: "Skin, nails and restorative rituals.",
      ru: "Кожа, ногти и восстанавливающий уход.",
    },
    alt: {
      tr: "Güzellik bakımı ve dinlenme alanı",
      en: "A calm beauty treatment space",
      ru: "Спокойная зона косметических процедур",
    },
  },
];

export function worldBySlug(slug: string): World | undefined {
  return WORLDS.find((w) => w.slug === slug);
}

export type Service = {
  id: string;
  name: L;
  desc: L;
  price: number;
  dur: L;
};

export const BARBER_SERVICES: Service[] = [
  {
    id: "sac-kesimi",
    name: { tr: "Saç Kesimi", en: "Haircut", ru: "Стрижка" },
    desc: {
      tr: "Makas ve makine ile klasik ya da modern kesim.",
      en: "Classic or modern, scissor and clipper work.",
      ru: "Классическая или современная стрижка.",
    },
    price: 350,
    dur: { tr: "40 dk", en: "40 min", ru: "40 мин" },
  },
  {
    id: "sakal",
    name: { tr: "Sakal Tıraşı", en: "Beard Trim", ru: "Оформление бороды" },
    desc: {
      tr: "Şekillendirme, kontör ve sıcak havlu.",
      en: "Shaping, contour and a hot towel.",
      ru: "Форма, контур и горячее полотенце.",
    },
    price: 200,
    dur: { tr: "25 dk", en: "25 min", ru: "25 мин" },
  },
  {
    id: "jilet",
    name: { tr: "Klasik Jilet Tıraşı", en: "Classic Shave", ru: "Классическое бритьё" },
    desc: {
      tr: "Sıcak havlu, köpük ve jilet ile tam tıraş.",
      en: "Hot towel, lather and a straight razor.",
      ru: "Горячее полотенце, пена и опасная бритва.",
    },
    price: 250,
    dur: { tr: "30 dk", en: "30 min", ru: "30 мин" },
  },
  {
    id: "sac-sakal",
    name: { tr: "Saç + Sakal", en: "Hair + Beard", ru: "Стрижка + борода" },
    desc: {
      tr: "Tam bakım paketi, kesim ve tıraş bir arada.",
      en: "The full package, cut and shave together.",
      ru: "Полный уход: стрижка и бритьё.",
    },
    price: 500,
    dur: { tr: "60 dk", en: "60 min", ru: "60 мин" },
  },
  {
    id: "cocuk",
    name: { tr: "Çocuk Kesimi", en: "Kids' Cut", ru: "Детская стрижка" },
    desc: {
      tr: "12 yaş altı için sabırlı bir kesim.",
      en: "A patient cut, ages 12 and under.",
      ru: "Аккуратная стрижка до 12 лет.",
    },
    price: 250,
    dur: { tr: "30 dk", en: "30 min", ru: "30 мин" },
  },
  {
    id: "vip",
    name: { tr: "VIP Ritüel", en: "VIP Ritual", ru: "VIP-ритуал" },
    desc: {
      tr: "Kesim, jilet tıraşı, cilt bakımı ve masaj.",
      en: "Cut, shave, skin care and a massage.",
      ru: "Стрижка, бритьё, уход и массаж.",
    },
    price: 850,
    dur: { tr: "90 dk", en: "90 min", ru: "90 мин" },
  },
];

/** Half-hour slots, 09:00 to 19:30. */
export const TIME_SLOTS: string[] = Array.from({ length: 22 }, (_, i) => {
  const h = 9 + Math.floor(i / 2);
  const m = i % 2 === 0 ? "00" : "30";
  return `${String(h).padStart(2, "0")}:${m}`;
});

export const BARBER = {
  servicesKicker: { tr: "Hizmetler", en: "Services", ru: "Услуги" } as L,
  servicesTitle: {
    tr: "Ustanın masasında.",
    en: "At the master's chair.",
    ru: "В кресле мастера.",
  } as L,
  servicesLead: {
    tr: "Sabit fiyat, net süre. Ne alacağınızı önceden bilirsiniz.",
    en: "Fixed prices, clear timing. You know what you're getting.",
    ru: "Фиксированные цены и время. Всё понятно заранее.",
  } as L,
  priceNote: {
    tr: "Fiyatlara KDV dahildir.",
    en: "Prices include VAT.",
    ru: "Цены с НДС.",
  } as L,
  quote: {
    tr: "Sıcak havlu, keskin jilet, sabırlı bir el.",
    en: "A hot towel, a sharp razor, a patient hand.",
    ru: "Горячее полотенце, острая бритва, терпеливая рука.",
  } as L,
  bookKicker: { tr: "Randevu", en: "Booking", ru: "Запись" } as L,
  bookTitle: {
    tr: "Yerinizi ayırtın.",
    en: "Reserve your seat.",
    ru: "Забронируйте место.",
  } as L,
  bookLead: {
    tr: "Birkaç bilgi yeter, onay için sizi arayalım.",
    en: "A few details and we'll call to confirm.",
    ru: "Немного данных, и мы перезвоним для подтверждения.",
  } as L,
} satisfies Record<string, L>;

export const FORM = {
  name: { tr: "Ad Soyad", en: "Full name", ru: "Имя" } as L,
  namePh: {
    tr: "Adınız ve soyadınız",
    en: "Your name",
    ru: "Ваше имя",
  } as L,
  phone: { tr: "Telefon", en: "Phone", ru: "Телефон" } as L,
  phonePh: { tr: "05xx xxx xx xx", en: "05xx xxx xx xx", ru: "05xx xxx xx xx" } as L,
  service: { tr: "Hizmet", en: "Service", ru: "Услуга" } as L,
  servicePh: {
    tr: "Hizmet seçin",
    en: "Choose a service",
    ru: "Выберите услугу",
  } as L,
  date: { tr: "Tarih", en: "Date", ru: "Дата" } as L,
  time: { tr: "Saat", en: "Time", ru: "Время" } as L,
  timePh: { tr: "Saat seçin", en: "Choose a time", ru: "Выберите время" } as L,
  notes: {
    tr: "Not (isteğe bağlı)",
    en: "Notes (optional)",
    ru: "Заметки (необязательно)",
  } as L,
  notesPh: {
    tr: "Eklemek istediğiniz bir şey?",
    en: "Anything we should know?",
    ru: "Что-нибудь добавить?",
  } as L,
  submit: { tr: "Randevu Al", en: "Book Now", ru: "Записаться" } as L,
  errRequired: {
    tr: "Bu alan gerekli.",
    en: "This field is required.",
    ru: "Обязательное поле.",
  } as L,
  errPhone: {
    tr: "Geçerli bir telefon numarası girin.",
    en: "Enter a valid phone number.",
    ru: "Введите корректный номер.",
  } as L,
  errDatePast: {
    tr: "Geçmiş bir tarih seçilemez.",
    en: "Please pick a future date.",
    ru: "Выберите будущую дату.",
  } as L,
  successTitle: {
    tr: "Randevunuz alındı.",
    en: "You're booked.",
    ru: "Вы записаны.",
  } as L,
  successBody: {
    tr: "Onaylamak için kısa süre içinde sizi arayacağız. Beauty House'ta görüşmek üzere.",
    en: "We'll call you shortly to confirm. See you at Beauty House.",
    ru: "Мы скоро позвоним для подтверждения. До встречи в Beauty House.",
  } as L,
  again: {
    tr: "Yeni randevu",
    en: "New booking",
    ru: "Новая запись",
  } as L,
} satisfies Record<string, L>;

export const UI = {
  house: { tr: "Luminelle Beauty House", en: "Luminelle Beauty House", ru: "Luminelle Beauty House" } as L,
  welcome: {
    tr: "Hoş geldiniz",
    en: "Welcome",
    ru: "Добро пожаловать",
  } as L,
  headline: {
    tr: "Tek çatı, üç dünya.",
    en: "One house, three worlds.",
    ru: "Один дом, три мира.",
  } as L,
  sub: {
    tr: "Size uygun kapıyı seçin, gerisini biz hazırlarız.",
    en: "Choose the door that's yours, we'll take it from there.",
    ru: "Выберите свою дверь, остальное за нами.",
  } as L,
  enter: { tr: "Gir", en: "Enter", ru: "Войти" } as L,
  book: { tr: "Randevu Al", en: "Book Now", ru: "Записаться" } as L,
  back: {
    tr: "Foyer'e dön",
    en: "Back to foyer",
    ru: "Назад в фойе",
  } as L,
  langAria: {
    tr: "Dil seçin",
    en: "Choose language",
    ru: "Выбрать язык",
  } as L,
  hours: {
    tr: "Her gün 09.00 – 20.00",
    en: "Open daily 9am – 8pm",
    ru: "Ежедневно 9:00 – 20:00",
  } as L,
  soon: {
    tr: "Bu dünyanın tüm hizmetleri ve online randevu çok yakında.",
    en: "Full services and online booking for this world are coming soon.",
    ru: "Все услуги и онлайн-запись этого мира скоро появятся.",
  } as L,
} satisfies Record<string, L>;

/* ============================================================
   Rich world-page content (services / team / gallery / contacts)
   ============================================================ */

const gimg = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

const SALON_SERVICES: Service[] = [
  {
    id: "kesim",
    name: { tr: "Saç Kesimi", en: "Haircut", ru: "Стрижка" },
    desc: {
      tr: "Uzman stilistle kişiye özel kesim ve şekillendirme.",
      en: "A personal cut and finish with an expert stylist.",
      ru: "Персональная стрижка и укладка у стилиста.",
    },
    price: 450,
    dur: { tr: "50 dk", en: "50 min", ru: "50 мин" },
  },
  {
    id: "boya",
    name: { tr: "Saç Boyası", en: "Color", ru: "Окрашивание" },
    desc: {
      tr: "Tek renk, dip boya ya da komple renklendirme.",
      en: "Single tone, roots or a full color.",
      ru: "Один тон, корни или полное окрашивание.",
    },
    price: 900,
    dur: { tr: "120 dk", en: "120 min", ru: "120 мин" },
  },
  {
    id: "balyaj",
    name: { tr: "Balyaj & Ombre", en: "Balayage & Ombré", ru: "Балаяж и омбре" },
    desc: {
      tr: "Balyaj, ombre ve ışıltı veren highlight.",
      en: "Balayage, ombré and luminous highlights.",
      ru: "Балаяж, омбре и сияющее мелирование.",
    },
    price: 1500,
    dur: { tr: "180 dk", en: "180 min", ru: "180 мин" },
  },
  {
    id: "fon",
    name: { tr: "Fön & Şekillendirme", en: "Blow-dry & Styling", ru: "Укладка" },
    desc: {
      tr: "Yıkama, fön ve günlük ya da özel şekillendirme.",
      en: "Wash, blow-dry and everyday or occasion styling.",
      ru: "Мытьё, укладка на каждый день или для события.",
    },
    price: 300,
    dur: { tr: "40 dk", en: "40 min", ru: "40 мин" },
  },
  {
    id: "keratin",
    name: { tr: "Keratin Bakımı", en: "Keratin Treatment", ru: "Кератин" },
    desc: {
      tr: "Onarıcı keratin ve yoğun bakım ritüeli.",
      en: "Restorative keratin and deep-care ritual.",
      ru: "Восстанавливающий кератин и глубокий уход.",
    },
    price: 1200,
    dur: { tr: "90 dk", en: "90 min", ru: "90 мин" },
  },
  {
    id: "gelin",
    name: { tr: "Gelin Saçı", en: "Bridal Hair", ru: "Свадебная причёска" },
    desc: {
      tr: "Deneme dahil, güne özel gelin paketi.",
      en: "A bridal package with a trial run included.",
      ru: "Свадебный пакет с пробной репетицией.",
    },
    price: 2500,
    dur: { tr: "150 dk", en: "150 min", ru: "150 мин" },
  },
];

const BEAUTY_SERVICES: Service[] = [
  {
    id: "cilt",
    name: { tr: "Cilt Bakımı", en: "Facial", ru: "Уход за лицом" },
    desc: {
      tr: "Derin temizlik, peeling ve nemlendirme.",
      en: "Deep cleanse, peel and hydration.",
      ru: "Глубокое очищение, пилинг и увлажнение.",
    },
    price: 700,
    dur: { tr: "60 dk", en: "60 min", ru: "60 мин" },
  },
  {
    id: "manikur",
    name: { tr: "Manikür", en: "Manicure", ru: "Маникюр" },
    desc: {
      tr: "Klasik bakım veya kalıcı oje.",
      en: "Classic care or gel polish.",
      ru: "Классический уход или гель-лак.",
    },
    price: 350,
    dur: { tr: "45 dk", en: "45 min", ru: "45 мин" },
  },
  {
    id: "pedikur",
    name: { tr: "Pedikür", en: "Pedicure", ru: "Педикюр" },
    desc: {
      tr: "Bakım, peeling ve kalıcı oje.",
      en: "Care, exfoliation and gel polish.",
      ru: "Уход, пилинг и гель-лак.",
    },
    price: 450,
    dur: { tr: "60 dk", en: "60 min", ru: "60 мин" },
  },
  {
    id: "agda",
    name: { tr: "Ağda", en: "Waxing", ru: "Депиляция" },
    desc: {
      tr: "Yüz ve vücut için yumuşak ağda.",
      en: "Gentle waxing for face and body.",
      ru: "Бережная депиляция лица и тела.",
    },
    price: 400,
    dur: { tr: "40 dk", en: "40 min", ru: "40 мин" },
  },
  {
    id: "kirpik",
    name: { tr: "Kirpik & Kaş", en: "Lash & Brow", ru: "Ресницы и брови" },
    desc: {
      tr: "Lifting, laminasyon ve kaş tasarımı.",
      en: "Lifting, lamination and brow shaping.",
      ru: "Ламинирование и оформление бровей.",
    },
    price: 600,
    dur: { tr: "60 dk", en: "60 min", ru: "60 мин" },
  },
  {
    id: "masaj",
    name: { tr: "Masaj", en: "Massage", ru: "Массаж" },
    desc: {
      tr: "Aroma terapi ve rahatlatıcı İsveç masajı.",
      en: "Aromatherapy and a relaxing Swedish massage.",
      ru: "Ароматерапия и расслабляющий массаж.",
    },
    price: 800,
    dur: { tr: "60 dk", en: "60 min", ru: "60 мин" },
  },
];

export const SERVICES: Record<string, Service[]> = {
  berber: BARBER_SERVICES,
  kuafor: SALON_SERVICES,
  guzellik: BEAUTY_SERVICES,
};

export type Master = { name: string; initials: string; role: L };

export const MASTERS: Record<string, Master[]> = {
  berber: [
    { name: "Emre Kaya", initials: "EK", role: { tr: "Kıdemli Berber", en: "Senior Barber", ru: "Старший барбер" } },
    { name: "Deniz Arslan", initials: "DA", role: { tr: "Sakal Uzmanı", en: "Beard Specialist", ru: "Барбер-стилист" } },
    { name: "Kerem Şahin", initials: "KŞ", role: { tr: "Berber", en: "Barber", ru: "Барбер" } },
  ],
  kuafor: [
    { name: "Selin Demir", initials: "SD", role: { tr: "Renk Uzmanı", en: "Color Specialist", ru: "Колорист" } },
    { name: "Aylin Yıldız", initials: "AY", role: { tr: "Stilist", en: "Stylist", ru: "Стилист" } },
    { name: "Ceyda Öztürk", initials: "CÖ", role: { tr: "Kuaför", en: "Hair Stylist", ru: "Парикмахер" } },
  ],
  guzellik: [
    { name: "Ece Korkmaz", initials: "EK", role: { tr: "Cilt Uzmanı", en: "Skin Therapist", ru: "Косметолог" } },
    { name: "Melis Aydın", initials: "MA", role: { tr: "Estetisyen", en: "Esthetician", ru: "Эстетист" } },
    { name: "Nazlı Çelik", initials: "NÇ", role: { tr: "Tırnak Sanatçısı", en: "Nail Artist", ru: "Мастер маникюра" } },
  ],
};

export const GALLERY: Record<string, string[]> = {
  berber: [
    gimg("photo-1585747860715-2ba37e788b70"),
    gimg("photo-1521590832167-7bcbfaa6381f"),
    gimg("photo-1599351431202-1e0f0137899a"),
    gimg("photo-1622286342621-4bd786c2447c"),
  ],
  kuafor: [
    gimg("photo-1522337660859-02fbefca4702"),
    gimg("photo-1562322140-8baeececf3df"),
    gimg("photo-1580618672591-eb180b1a973f"),
    gimg("photo-1633681926035-ec1ac984418a"),
  ],
  guzellik: [
    gimg("photo-1596462502278-27bfdc403348"),
    gimg("photo-1512290923902-8a9f81dc236c"),
    gimg("photo-1519014816548-bf5fe059798b"),
    gimg("photo-1616394584738-fc6e612e71b9"),
  ],
};

export type Hero = { pill: L; lead: L; accent: L; body: L };

export const HERO: Record<string, Hero> = {
  berber: {
    pill: { tr: "Barbershop", en: "Barbershop", ru: "Барбершоп" },
    lead: { tr: "Erkek stili,", en: "Men's style,", ru: "Мужской стиль" },
    accent: { tr: "tavizsiz.", en: "no compromise.", ru: "без компромиссов." },
    body: {
      tr: "Zamanına ve kusursuz sonuca değer verenler için klasik bir berber. Usta eller, premium bakım ve gerçek bir kulüp atmosferi.",
      en: "A classic barbershop for those who value their time and a flawless result. Master hands, premium care and a real club atmosphere.",
      ru: "Классический барбершоп для тех, кто ценит своё время и безупречный результат. Мастера, премиальный уход и атмосфера клуба.",
    },
  },
  kuafor: {
    pill: { tr: "Kuaför", en: "Hair Salon", ru: "Салон" },
    lead: { tr: "Saçınız,", en: "Your hair,", ru: "Ваши волосы" },
    accent: { tr: "en iyi hâliyle.", en: "at its best.", ru: "в лучшем виде." },
    body: {
      tr: "Kesim, renk ve bakımda uzman eller. Aydınlık, ferah bir salonda size özel, sakin bir deneyim.",
      en: "Expert hands for cut, color and care. A calm, personal experience in a bright, airy salon.",
      ru: "Опытные руки в стрижке, цвете и уходе. Спокойный, личный опыт в светлом салоне.",
    },
  },
  guzellik: {
    pill: { tr: "Güzellik", en: "Beauty", ru: "Красота" },
    lead: { tr: "Işıltınız,", en: "Your glow,", ru: "Ваше сияние" },
    accent: { tr: "geri gelsin.", en: "restored.", ru: "возвращается." },
    body: {
      tr: "Cilt, tırnak ve dinlendirici bakım ritüelleri. Kendinizi bırakabileceğiniz sıcak, sakin bir alan.",
      en: "Skin, nails and restorative rituals. A warm, quiet space where you can let go.",
      ru: "Кожа, ногти и восстанавливающие ритуалы. Тёплое, тихое пространство, где можно расслабиться.",
    },
  },
};

export const NAV = {
  services: { tr: "Hizmetler", en: "Services", ru: "Услуги" } as L,
  masters: { tr: "Ekip", en: "Team", ru: "Мастера" } as L,
  gallery: { tr: "Galeri", en: "Gallery", ru: "Галерея" } as L,
  contacts: { tr: "İletişim", en: "Contacts", ru: "Контакты" } as L,
  allWorlds: { tr: "Tüm bölümler", en: "All sections", ru: "Все залы" } as L,
  hall: { tr: "Bölüm", en: "Hall", ru: "Зал" } as L,
  price: { tr: "Fiyat listesi", en: "Price list", ru: "Прайс-лист" } as L,
} satisfies Record<string, L>;

export const SECTION = {
  servicesKicker: { tr: "Hizmetler", en: "Services", ru: "Услуги" } as L,
  servicesTitle: {
    tr: "Ne alacağınızı önceden bilin.",
    en: "Know what you're getting.",
    ru: "Знайте, что получите.",
  } as L,
  servicesLead: {
    tr: "Sabit fiyat, net süre. Sürpriz yok.",
    en: "Fixed prices, clear timing. No surprises.",
    ru: "Фиксированные цены и время. Без сюрпризов.",
  } as L,
  priceNote: {
    tr: "Fiyatlara KDV dahildir.",
    en: "Prices include VAT.",
    ru: "Цены с НДС.",
  } as L,
  mastersKicker: { tr: "Ekip", en: "Team", ru: "Мастера" } as L,
  mastersTitle: {
    tr: "Sizi ustalar ağırlar.",
    en: "Masters at your service.",
    ru: "Вас встречают мастера.",
  } as L,
  mastersLead: {
    tr: "Alanında deneyimli, işini seven bir ekip.",
    en: "An experienced team that loves the craft.",
    ru: "Опытная команда, влюблённая в своё дело.",
  } as L,
  galleryKicker: { tr: "Galeri", en: "Gallery", ru: "Галерея" } as L,
  galleryTitle: {
    tr: "Mekandan kareler.",
    en: "Inside the house.",
    ru: "Атмосфера места.",
  } as L,
  contactsKicker: { tr: "İletişim", en: "Contacts", ru: "Контакты" } as L,
  contactsTitle: {
    tr: "Bizi ziyaret edin.",
    en: "Come and visit.",
    ru: "Приходите в гости.",
  } as L,
  bookKicker: { tr: "Randevu", en: "Booking", ru: "Запись" } as L,
  bookTitle: {
    tr: "Yerinizi ayırtın.",
    en: "Reserve your seat.",
    ru: "Забронируйте место.",
  } as L,
  bookLead: {
    tr: "Birkaç bilgi yeter, onay için sizi arayalım.",
    en: "A few details and we'll call to confirm.",
    ru: "Немного данных, и мы перезвоним для подтверждения.",
  } as L,
} satisfies Record<string, L>;

export const CONTACT = {
  addressLabel: { tr: "Adres", en: "Address", ru: "Адрес" } as L,
  address: {
    tr: "Bağdat Caddesi No 123, Kadıköy, İstanbul",
    en: "Bagdat Avenue 123, Kadıköy, İstanbul",
    ru: "Проспект Багдат 123, Кадыкёй, Стамбул",
  } as L,
  phoneLabel: { tr: "Telefon", en: "Phone", ru: "Телефон" } as L,
  phone: "+90 216 555 01 00",
  emailLabel: { tr: "E-posta", en: "Email", ru: "Почта" } as L,
  email: "merhaba@beautyhouse.com",
  hoursLabel: { tr: "Çalışma saatleri", en: "Hours", ru: "Часы работы" } as L,
  hoursDetail: {
    tr: "Pazartesi – Cumartesi 09.00 – 20.00 · Pazar 10.00 – 18.00",
    en: "Mon – Sat 9am – 8pm · Sun 10am – 6pm",
    ru: "Пн – Сб 9:00 – 20:00 · Вс 10:00 – 18:00",
  } as L,
} as const;
