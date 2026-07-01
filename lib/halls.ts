import { type Lang } from "./i18n";

export type T = Record<Lang, string>;

export type Theme = {
  bg: string;
  surface: string;
  fg: string;
  muted: string;
  accent: string;
  accentText: string;
  line: string;
};

export type Stat = { num: string; label: T };
export type Svc = { name: T; desc: T; price: T };
export type Member = { name: T; role: T; tag: T; img: string };
export type Work = { label: T; img: string };

export type Hall = {
  slug: string;
  dotAccent: string;
  theme: Theme;
  navLabel: T;
  hallWord: T;
  eyebrow: T;
  title1: T;
  title2: T;
  subtitle: T;
  heroImg: string;
  stats: Stat[];
  services: Svc[];
  team: Member[];
  works: Work[];
  phone: string;
  hours: T;
  address: T;
  insta: string;
};

const im = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const HALLS: Hall[] = [
  {
    slug: "berber",
    dotAccent: "#cfa25f",
    theme: {
      bg: "#0d0d0f",
      surface: "#17171b",
      fg: "#f3eee5",
      muted: "rgba(243,238,229,.6)",
      accent: "#cfa25f",
      accentText: "#0d0d0f",
      line: "rgba(243,238,229,.13)",
    },
    navLabel: { tr: "Berber", en: "Barber", ru: "Мужской" },
    hallWord: { tr: "Berber salonu", en: "Barber hall", ru: "Мужской зал" },
    eyebrow: { tr: "Barbershop", en: "Barbershop", ru: "Барбершоп" },
    title1: { tr: "Erkek stili", en: "Men's style", ru: "Мужской стиль" },
    title2: { tr: "tavizsiz", en: "no compromise", ru: "без компромиссов" },
    subtitle: {
      tr: "Zamanına ve kusursuz sonuca değer verenler için klasik bir berber. Profesyonel berberler, premium bakım ve gerçek bir erkek kulübü atmosferi.",
      en: "A classic barbershop for those who value their time and a flawless result. Professional barbers, premium care and the atmosphere of a real men's club.",
      ru: "Классический барбершоп для тех, кто ценит своё время и безупречный результат. Профессиональные барберы, премиальный уход и атмосфера настоящего мужского клуба.",
    },
    heroImg: im("photo-1585747860715-2ba37e788b70"),
    stats: [
      { num: "8", label: { tr: "yıllık tecrübe", en: "years on the market", ru: "лет на рынке" } },
      { num: "5", label: { tr: "berber", en: "barbers", ru: "барберов" } },
      { num: "12k", label: { tr: "müşteri", en: "clients", ru: "клиентов" } },
    ],
    services: [
      { name: { tr: "Erkek Saç Kesimi", en: "Men's Haircut", ru: "Мужская стрижка" }, desc: { tr: "Yıkama, kesim, şekillendirme", en: "Wash, cut, styling", ru: "Мытьё, стрижка, укладка" }, price: { tr: "1 500 ₺", en: "1 500 ₺", ru: "1 500 ₽" } },
      { name: { tr: "Makine Kesimi", en: "Clipper Cut", ru: "Стрижка машинкой" }, desc: { tr: "Tek boy, geçişsiz", en: "No guards or fades", ru: "Без насадок и переходов" }, price: { tr: "1 000 ₺", en: "1 000 ₺", ru: "1 000 ₽" } },
      { name: { tr: "Sakal Tasarımı", en: "Beard Styling", ru: "Оформление бороды" }, desc: { tr: "Modelleme ve bakım", en: "Shaping and care", ru: "Моделирование и уход" }, price: { tr: "1 000 ₺", en: "1 000 ₺", ru: "1 000 ₽" } },
      { name: { tr: "Kral Tıraşı", en: "Royal Shave", ru: "Королевское бритьё" }, desc: { tr: "Ustura ve sıcak havlu", en: "Straight razor, hot towel", ru: "Опасной бритвой, горячее полотенце" }, price: { tr: "1 200 ₺", en: "1 200 ₺", ru: "1 200 ₽" } },
      { name: { tr: "Saç + Sakal", en: "Hair + Beard", ru: "Стрижка + борода" }, desc: { tr: "Komple bakım paketi", en: "The full package", ru: "Комплекс «под ключ»" }, price: { tr: "2 200 ₺", en: "2 200 ₺", ru: "2 200 ₽" } },
      { name: { tr: "Beyaz Kapatma", en: "Grey Camouflage", ru: "Камуфляж седины" }, desc: { tr: "Saç ve sakal tonlama", en: "Hair and beard toning", ru: "Тонирование волос и бороды" }, price: { tr: "1 300 ₺", en: "1 300 ₺", ru: "1 300 ₽" } },
    ],
    team: [
      { name: { tr: "Emir", en: "Emir", ru: "Эмир" }, role: { tr: "Baş Berber", en: "Top Barber", ru: "Топ-барбер" }, tag: { tr: "Fade · Klasik", en: "Fade · Classic", ru: "Фейд · Классика" }, img: im("photo-1500648767791-00dcc994a43e") },
      { name: { tr: "Deniz", en: "Deniz", ru: "Дениз" }, role: { tr: "Berber", en: "Barber", ru: "Барбер" }, tag: { tr: "Sakal · Tıraş", en: "Beard · Shave", ru: "Борода · Бритьё" }, img: im("photo-1507003211169-0a1dd7228f2d") },
      { name: { tr: "Kerem", en: "Kerem", ru: "Керем" }, role: { tr: "Berber-Stilist", en: "Barber-Stylist", ru: "Барбер-стилист" }, tag: { tr: "Modern trendler", en: "Modern trends", ru: "Современные тренды" }, img: im("photo-1506794778202-cad84cf45f1d") },
    ],
    works: [
      { label: { tr: "Klasik fade", en: "Classic fade", ru: "Классический фейд" }, img: im("photo-1521590832167-7bcbfaa6381f") },
      { label: { tr: "Sakal tasarımı", en: "Beard styling", ru: "Оформление бороды" }, img: im("photo-1599351431202-1e0f0137899a") },
      { label: { tr: "Makasla kesim", en: "Scissor cut", ru: "Стрижка ножницами" }, img: im("photo-1622286342621-4bd786c2447c") },
      { label: { tr: "Beyaz kapatma", en: "Grey camouflage", ru: "Камуфляж седины" }, img: im("photo-1503443207922-dff7d543fd0e") },
    ],
    phone: "+90 216 555 20 30",
    hours: { tr: "Pzt–Paz · 10:00 – 21:00", en: "Mon–Sun · 10:00 – 21:00", ru: "Пн–Вс · 10:00 – 21:00" },
    address: { tr: "Bağdat Cad. 24 · 1. kat", en: "Bagdat Ave. 24 · Floor 1", ru: "ул. Приморская, 24 · 1 этаж" },
    insta: "@beautyhouse.berber",
  },
  {
    slug: "kuafor",
    dotAccent: "#c0857f",
    theme: {
      bg: "#f7f5f2",
      surface: "#ffffff",
      fg: "#211d1d",
      muted: "rgba(33,29,29,.56)",
      accent: "#c0857f",
      accentText: "#ffffff",
      line: "rgba(33,29,29,.1)",
    },
    navLabel: { tr: "Kadın Kuaförü", en: "Women", ru: "Женский" },
    hallWord: { tr: "Kadın kuaförü", en: "Women's hall", ru: "Женский зал" },
    eyebrow: { tr: "Kadın Kuaförü", en: "Women's Salon", ru: "Женская парикмахерская" },
    title1: { tr: "Güzellik", en: "Beauty", ru: "Красота" },
    title2: { tr: "her detayda", en: "in every detail", ru: "в каждой детали" },
    subtitle: {
      tr: "Görünümünüzün doğduğu kadın salonu. Öncü stilist-koloristlerden, premium kozmetiklerle kesim, renklendirme ve bakım.",
      en: "The women's hall where your look is born. Cuts, coloring and care from leading stylist-colorists on premium products.",
      ru: "Женский зал, где рождается ваш образ. Стрижки, окрашивание и уход от ведущих стилистов-колористов на премиальной косметике.",
    },
    heroImg: im("photo-1560066984-138dadb4c035"),
    stats: [
      { num: "6", label: { tr: "yıl deneyim", en: "years of experience", ru: "лет опыта" } },
      { num: "4", label: { tr: "stilist", en: "stylists", ru: "стилиста" } },
      { num: "9k", label: { tr: "müşteri", en: "clients", ru: "клиентов" } },
    ],
    services: [
      { name: { tr: "Kadın Saç Kesimi", en: "Women's Haircut", ru: "Женская стрижка" }, desc: { tr: "Yıkama, kesim, fön", en: "Wash, cut, blow-dry", ru: "Мытьё, стрижка, укладка" }, price: { tr: "2 500 ₺", en: "2 500 ₺", ru: "2 500 ₽" } },
      { name: { tr: "Tek Ton Boya", en: "Single-tone Color", ru: "Окрашивание в один тон" }, desc: { tr: "Kalıcı renk ve bakım", en: "Lasting color and care", ru: "Стойкий цвет и уход" }, price: { tr: "4 500 ₺", en: "4 500 ₺", ru: "4 500 ₽" } },
      { name: { tr: "Zorlu Renklendirme", en: "Complex Color", ru: "Сложное окрашивание" }, desc: { tr: "Balyaj, şatuş, airtouch", en: "Balayage, shatush, airtouch", ru: "Балаяж, шатуш, airtouch" }, price: { tr: "8 000 ₺'den", en: "from 8 000 ₺", ru: "от 8 000 ₽" } },
      { name: { tr: "Fön & Şekillendirme", en: "Blow-dry & Styling", ru: "Укладка" }, desc: { tr: "Bukle ya da düz", en: "Curls or sleek", ru: "Локоны или гладкость" }, price: { tr: "2 000 ₺", en: "2 000 ₺", ru: "2 000 ₽" } },
      { name: { tr: "Saç Bakımı", en: "Hair Treatment", ru: "Уход за волосами" }, desc: { tr: "Botoks, keratin, nanoplasti", en: "Botox, keratin, nanoplasty", ru: "Ботокс, кератин, нанопластика" }, price: { tr: "3 000 ₺", en: "3 000 ₺", ru: "3 000 ₽" } },
      { name: { tr: "Gelin Paketi", en: "Bridal Look", ru: "Свадебный образ" }, desc: { tr: "Saç ve prova", en: "Hairstyle and trial", ru: "Причёска и репетиция" }, price: { tr: "5 000 ₺", en: "5 000 ₺", ru: "5 000 ₽" } },
    ],
    team: [
      { name: { tr: "Elif", en: "Elif", ru: "Элиф" }, role: { tr: "Stilist-Kolorist", en: "Stylist-Colorist", ru: "Стилист-колорист" }, tag: { tr: "Zorlu renklendirme", en: "Complex coloring", ru: "Сложное окрашивание" }, img: im("photo-1494790108377-be9c29b29330") },
      { name: { tr: "Aylin", en: "Aylin", ru: "Айлын" }, role: { tr: "Kuaför", en: "Hairdresser", ru: "Парикмахер" }, tag: { tr: "Kesim · Fön", en: "Cuts · Styling", ru: "Стрижки · Укладки" }, img: im("photo-1438761681033-6461ffad8d80") },
      { name: { tr: "Selin", en: "Selin", ru: "Селин" }, role: { tr: "Baş Stilist", en: "Top Stylist", ru: "Топ-стилист" }, tag: { tr: "Gelin saçı", en: "Bridal looks", ru: "Свадебные образы" }, img: im("photo-1544005313-94ddf0286df2") },
    ],
    works: [
      { label: { tr: "Balyaj", en: "Balayage", ru: "Балаяж" }, img: im("photo-1522337660859-02fbefca4702") },
      { label: { tr: "Bob kesim", en: "Bob", ru: "Каре" }, img: im("photo-1562322140-8baeececf3df") },
      { label: { tr: "Gece fönü", en: "Evening styling", ru: "Вечерняя укладка" }, img: im("photo-1580618672591-eb180b1a973f") },
      { label: { tr: "Sarışın", en: "Blonde", ru: "Блонд" }, img: im("photo-1633681926035-ec1ac984418a") },
    ],
    phone: "+90 216 555 20 31",
    hours: { tr: "Pzt–Paz · 09:00 – 21:00", en: "Mon–Sun · 09:00 – 21:00", ru: "Пн–Вс · 09:00 – 21:00" },
    address: { tr: "Bağdat Cad. 24 · 2. kat", en: "Bagdat Ave. 24 · Floor 2", ru: "ул. Приморская, 24 · 2 этаж" },
    insta: "@beautyhouse.kuafor",
  },
  {
    slug: "guzellik",
    dotAccent: "#b56f4a",
    theme: {
      bg: "#f2ead9",
      surface: "#fbf5ea",
      fg: "#2c2119",
      muted: "rgba(44,33,25,.58)",
      accent: "#b56f4a",
      accentText: "#fbf5ea",
      line: "rgba(44,33,25,.13)",
    },
    navLabel: { tr: "Güzellik Salonu", en: "Cosmetology", ru: "Косметология" },
    hallWord: { tr: "Güzellik salonu", en: "Beauty hall", ru: "Салон красоты" },
    eyebrow: { tr: "Güzellik Salonu", en: "Beauty Salon", ru: "Салон красоты" },
    title1: { tr: "Hak ettiğiniz", en: "The care you", ru: "Уход, который" },
    title2: { tr: "bakım", en: "deserve", ru: "вы заслужили" },
    subtitle: {
      tr: "Güzellik ve kozmetoloji salonu. Cildinize, tırnaklarınıza ve iç huzurunuza özen; sıcak bir atmosferde, sertifikalı ustaların elinde.",
      en: "A beauty and cosmetology salon. Care for your skin, nails and inner calm, in a warm atmosphere and the hands of certified specialists.",
      ru: "Салон красоты и косметологии. Забота о вашей коже, ногтях и внутреннем спокойствии — в тёплой атмосфере и руках сертифицированных мастеров.",
    },
    heroImg: im("photo-1570172619644-dfd03ed5d881"),
    stats: [
      { num: "5", label: { tr: "yıllık özen", en: "years of care", ru: "лет заботы" } },
      { num: "6", label: { tr: "uzman", en: "specialists", ru: "мастеров" } },
      { num: "8k", label: { tr: "müşteri", en: "clients", ru: "клиентов" } },
    ],
    services: [
      { name: { tr: "Cilt Temizliği", en: "Facial Cleansing", ru: "Чистка лица" }, desc: { tr: "Kombine, ultrason", en: "Combined, ultrasonic", ru: "Комбинированная, УЗ" }, price: { tr: "4 000 ₺", en: "4 000 ₺", ru: "4 000 ₽" } },
      { name: { tr: "Kalıcı Manikür", en: "Gel Manicure", ru: "Маникюр с покрытием" }, desc: { tr: "Kalıcı oje, tasarım", en: "Gel polish, design", ru: "Гель-лак, дизайн" }, price: { tr: "2 500 ₺", en: "2 500 ₺", ru: "2 500 ₽" } },
      { name: { tr: "Pedikür", en: "Pedicure", ru: "Педикюр" }, desc: { tr: "Aletli bakım", en: "Machine care", ru: "Аппаратный уход" }, price: { tr: "3 000 ₺", en: "3 000 ₺", ru: "3 000 ₽" } },
      { name: { tr: "Yüz Masajı", en: "Face Massage", ru: "Массаж лица" }, desc: { tr: "Şekillendirici, lenf drenajı", en: "Sculpting, lymphatic", ru: "Скульптурный, лимфодренаж" }, price: { tr: "3 500 ₺", en: "3 500 ₺", ru: "3 500 ₽" } },
      { name: { tr: "Kirpik Lifting", en: "Lash Lamination", ru: "Ламинирование ресниц" }, desc: { tr: "Kıvrım, hacim ve bakım", en: "Curl, volume and care", ru: "Изгиб, объём и уход" }, price: { tr: "3 000 ₺", en: "3 000 ₺", ru: "3 000 ₽" } },
      { name: { tr: "Ağda", en: "Depilation", ru: "Депиляция" }, desc: { tr: "Ağda, sugaring", en: "Wax, sugaring", ru: "Воск, шугаринг" }, price: { tr: "1 500 ₺'den", en: "from 1 500 ₺", ru: "от 1 500 ₽" } },
    ],
    team: [
      { name: { tr: "Zeynep", en: "Zeynep", ru: "Зейнеп" }, role: { tr: "Kozmetolog", en: "Cosmetologist", ru: "Косметолог" }, tag: { tr: "Yüz bakımı", en: "Facial care", ru: "Уход за лицом" }, img: im("photo-1573496359142-b8d87734a5a2") },
      { name: { tr: "Derya", en: "Derya", ru: "Дерья" }, role: { tr: "Manikür Ustası", en: "Nail Artist", ru: "Мастер маникюра" }, tag: { tr: "Tasarım · Nail-art", en: "Design · Nail-art", ru: "Дизайн · Nail-art" }, img: im("photo-1580489944761-15a19d654956") },
      { name: { tr: "Ece", en: "Ece", ru: "Эдже" }, role: { tr: "Masöz", en: "Massage Therapist", ru: "Массажист" }, tag: { tr: "Yüz · Vücut", en: "Face · Body", ru: "Лицо · Тело" }, img: im("photo-1487412720507-e7ab37603c6f") },
    ],
    works: [
      { label: { tr: "Cilt temizliği", en: "Facial", ru: "Чистка лица" }, img: im("photo-1596462502278-27bfdc403348") },
      { label: { tr: "Manikür", en: "Manicure", ru: "Маникюр" }, img: im("photo-1512290923902-8a9f81dc236c") },
      { label: { tr: "Lifting", en: "Lamination", ru: "Ламинирование" }, img: im("photo-1519014816548-bf5fe059798b") },
      { label: { tr: "Bakım", en: "Care", ru: "Уход" }, img: im("photo-1616394584738-fc6e612e71b9") },
    ],
    phone: "+90 216 555 20 32",
    hours: { tr: "Pzt–Paz · 09:00 – 20:00", en: "Mon–Sun · 09:00 – 20:00", ru: "Пн–Вс · 09:00 – 20:00" },
    address: { tr: "Bağdat Cad. 24 · 3. kat", en: "Bagdat Ave. 24 · Floor 3", ru: "ул. Приморская, 24 · 3 этаж" },
    insta: "@beautyhouse.guzellik",
  },
];

export function hallBySlug(slug: string): Hall | undefined {
  return HALLS.find((h) => h.slug === slug);
}

/** Page chrome labels, trilingual. */
export const CHROME = {
  allHalls: { tr: "Tüm salonlar", en: "All halls", ru: "Все залы" } as T,
  nServices: { tr: "Hizmetler", en: "Services", ru: "Услуги" } as T,
  nTeam: { tr: "Ekip", en: "Team", ru: "Мастера" } as T,
  nGallery: { tr: "Galeri", en: "Gallery", ru: "Галерея" } as T,
  nContact: { tr: "İletişim", en: "Contacts", ru: "Контакты" } as T,
  book: { tr: "Randevu Al", en: "Book Now", ru: "Записаться" } as T,
  hall: { tr: "Salon", en: "Hall", ru: "Зал" } as T,
  bookOnline: { tr: "Online Randevu", en: "Book Online", ru: "Записаться онлайн" } as T,
  priceList: { tr: "Fiyat listesi", en: "Price list", ru: "Прайс-лист" } as T,
  priceKicker: { tr: "Fiyat Listesi", en: "Price List", ru: "Прайс-лист" } as T,
  priceTitle: { tr: "Hizmetler ve fiyatlar", en: "Services and prices", ru: "Услуги и цены" } as T,
  priceNote: {
    tr: "Baz fiyatlar gösterilmiştir. Kesin ücret saç uzunluğuna ve işin karmaşıklığına göre değişir.",
    en: "Base prices shown. The final cost depends on hair length and complexity.",
    ru: "Указаны базовые цены. Финальная стоимость зависит от длины волос и сложности работы.",
  } as T,
  teamKicker: { tr: "Ekip", en: "Team", ru: "Команда" } as T,
  teamTitle: { tr: "Ustalarımız", en: "Our masters", ru: "Наши мастера" } as T,
  portrait: { tr: "portre", en: "portrait", ru: "портрет" } as T,
  worksKicker: { tr: "Çalışmalarımız", en: "Our work", ru: "Наши работы" } as T,
  worksTitle: { tr: "Öncesi / Sonrası", en: "Before / After", ru: "До / После" } as T,
  before: { tr: "ÖNCE", en: "BEFORE", ru: "ДО" } as T,
  after: { tr: "SONRA", en: "AFTER", ru: "ПОСЛЕ" } as T,
  beforeLc: { tr: "önce", en: "before", ru: "до" } as T,
  afterLc: { tr: "sonra", en: "after", ru: "после" } as T,
  sliderHint: {
    tr: "Ustalarımızın çalışmasını görmek için kaydırıcıyı çekin.",
    en: "Drag the slider to see the result of our masters' work.",
    ru: "Потяните ползунок, чтобы увидеть результат работы наших мастеров.",
  } as T,
  bookKicker: { tr: "Online Randevu", en: "Online Booking", ru: "Онлайн-запись" } as T,
  bookTitle1: { tr: "Randevu", en: "Book an", ru: "Записаться" } as T,
  bookTitle2: { tr: "oluşturun", en: "appointment", ru: "на приём" } as T,
  bookLead: {
    tr: "Talebinizi bırakın, yönetici 15 dakika içinde arayıp uygun saati onaylasın.",
    en: "Leave a request and an administrator will call within 15 minutes to confirm a time.",
    ru: "Оставьте заявку — администратор перезвонит в течение 15 минут и подтвердит удобное время.",
  } as T,
  fName: { tr: "İSİM", en: "NAME", ru: "ИМЯ" } as T,
  fNamePh: { tr: "Adınız", en: "Your name", ru: "Ваше имя" } as T,
  fPhone: { tr: "TELEFON", en: "PHONE", ru: "ТЕЛЕФОН" } as T,
  fPhonePh: { tr: "+90 5xx xxx xx xx", en: "+90 5xx xxx xx xx", ru: "+7 900 000-00-00" } as T,
  fService: { tr: "HİZMET", en: "SERVICE", ru: "УСЛУГА" } as T,
  fServicePh: { tr: "Hizmet seçin", en: "Choose a service", ru: "Выберите услугу" } as T,
  fWhen: { tr: "TARİH VE SAAT", en: "DATE & TIME", ru: "ДАТА И ВРЕМЯ" } as T,
  fWhenPh: { tr: "Örn. 5 Temmuz, 14:00", en: "e.g. July 5, 2:00 PM", ru: "Напр. 5 июля, 14:00" } as T,
  fSubmit: { tr: "Talebi gönder", en: "Send request", ru: "Отправить заявку" } as T,
  sentTitle: { tr: "Talebiniz alındı", en: "Request received", ru: "Заявка принята" } as T,
  sentBody: {
    tr: "Yönetici en kısa sürede arayıp randevunuzu onaylayacak.",
    en: "An administrator will call shortly to confirm your appointment.",
    ru: "Администратор скоро позвонит и подтвердит вашу запись.",
  } as T,
  sentAgain: { tr: "Yeni talep", en: "New request", ru: "Новая заявка" } as T,
  contactKicker: { tr: "İletişim", en: "Contacts", ru: "Контакты" } as T,
  contactTitle: { tr: "Bizi nasıl bulursunuz", en: "How to find us", ru: "Как нас найти" } as T,
  cAddress: { tr: "Adres", en: "Address", ru: "Адрес" } as T,
  cPhone: { tr: "Telefon", en: "Phone", ru: "Телефон" } as T,
  cHours: { tr: "Çalışma saatleri", en: "Hours", ru: "Часы работы" } as T,
  cInsta: { tr: "Instagram", en: "Instagram", ru: "Instagram" } as T,
  map: { tr: "harita · google maps", en: "map · google maps", ru: "карта · google maps" } as T,
  fAllHalls: { tr: "Tüm salonlar", en: "All halls", ru: "Все залы" } as T,
  fBooking: { tr: "Randevu", en: "Booking", ru: "Запись" } as T,
  interior: { tr: "fotoğraf · salon içi", en: "photo · interior", ru: "фото · интерьер зала" } as T,
} satisfies Record<string, T>;
