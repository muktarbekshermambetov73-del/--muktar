import { Language } from '../i18n/translations';

export type FrameCategory = 'optical' | 'sun';
export type FrameMaterial = 'titanium' | 'acetate';

export type LocalizedText = Record<Language, string>;

export interface FrameFinish {
  id: string;
  name: LocalizedText;
  swatchHex: string;
}

export interface LensOption {
  id: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  priceDelta: number;
}

export interface EyewearProduct {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: FrameCategory;
  material: FrameMaterial;
  materialLabel: LocalizedText;
  origin: LocalizedText;
  price: number;
  weightGrams: number;
  dimensions: {
    lensWidth: number;
    bridge: number;
    temple: number;
  };
  faceFit: LocalizedText;
  description: LocalizedText;
  image: string;
  availability: LocalizedText;
  finishes: FrameFinish[];
}

export const HERO_IMAGE = '/src/assets/images/hero_optical_boutique_1796225884664.jpg';
export const ATELIER_IMAGE = '/src/assets/images/atelier_optometry_salon_1796225888051.jpg';

export const LENS_OPTIONS: LensOption[] = [
  {
    id: 'demo',
    name: {
      ru: 'Базовая комплектация (демо-линзы)',
      ky: 'Базалык топтом (демо-линзалар)',
      en: 'Frame Only (Demo Lenses)',
    },
    subtitle: {
      ru: 'Оправа подготовлена под установку индивидуальных диоптрий',
      ky: 'Алкак жеке диоптрияларды орнотууга даярдалган',
      en: 'Frame prepared for custom prescription lens fitting',
    },
    priceDelta: 0,
  },
  {
    id: 'zeiss-clearview',
    name: {
      ru: 'ZEISS ClearView 1.60 DuraVision',
      ky: 'ZEISS ClearView 1.60 DuraVision',
      en: 'ZEISS ClearView 1.60 DuraVision',
    },
    subtitle: {
      ru: 'Сверхчёткие асферические линзы с просветляющим покрытием Platinum',
      ky: 'Platinum чагылдырууга каршы катмарлуу жогорку тактыктагы линзалар',
      en: 'Ultra-crisp freeform lenses with Platinum anti-reflective coating',
    },
    priceDelta: 14500,
  },
  {
    id: 'zeiss-photofusion',
    name: {
      ru: 'ZEISS PhotoFusion X 1.67',
      ky: 'ZEISS PhotoFusion X 1.67',
      en: 'ZEISS PhotoFusion X 1.67',
    },
    subtitle: {
      ru: 'Интеллектуальный фотохром для яркого горного солнца Бишкека',
      ky: 'Бишкектин ачык тоо күнүнө ылайык акылдуу фотохром линзалар',
      en: 'Rapid adaptive photochromic lenses ideal for Bishkek sunlight',
    },
    priceDelta: 26000,
  },
];

export const SUN_LENS_OPTIONS: LensOption[] = [
  {
    id: 'mineral-plano',
    name: {
      ru: 'Минеральные линзы Barberini (без диоптрий)',
      ky: 'Barberini минералдык линзалары (диоптриясыз)',
      en: 'Barberini Mineral Glass Lenses (Non-Rx)',
    },
    subtitle: {
      ru: 'Поляризация и защита UV 400 нм с внутренним антибликом',
      ky: 'Поляризация жана UV 400 нм коргоосу, ички антиблик катмары менен',
      en: 'Polarized UV 400 nm protection with backside anti-reflective coat',
    },
    priceDelta: 0,
  },
  {
    id: 'zeiss-sun-rx',
    name: {
      ru: 'ZEISS AdaptiveSun 1.60 с диоптриями',
      ky: 'Диоптриялуу ZEISS AdaptiveSun 1.60',
      en: 'ZEISS AdaptiveSun 1.60 Prescription',
    },
    subtitle: {
      ru: 'Оптические солнцезащитные линзы по вашему рецепту',
      ky: 'Сиздин рецептиңиз боюнча оптикалык күндөн коргоочу линзалар',
      en: 'Custom-tinted prescription sun lenses tailored to your Rx',
    },
    priceDelta: 19500,
  },
];

export const PRODUCTS: EyewearProduct[] = [
  {
    id: 'sabae-01',
    sku: 'VR-SB-01',
    name: 'Kurogane Round 01',
    brand: 'Takumi Sabae',
    category: 'optical',
    material: 'titanium',
    materialLabel: {
      ru: 'Бета-титан',
      ky: 'Бета-титан',
      en: 'Beta-Titanium',
    },
    origin: {
      ru: 'Сабаэ, Япония',
      ky: 'Сабаэ, Жапония',
      en: 'Sabae, Japan',
    },
    price: 42500,
    weightGrams: 11,
    dimensions: {
      lensWidth: 47,
      bridge: 21,
      temple: 145,
    },
    faceFit: {
      ru: 'Узкое и среднее лицо',
      ky: 'Ичке жана орточо бет түзүлүшү',
      en: 'Narrow to medium fit',
    },
    description: {
      ru: 'Ультралёгкая оправа из японского бета-титана с матовой шампань-позолотой и титановыми носоупорами. Сбалансированная посадка не оставляет следов на переносице в течение всего дня.',
      ky: 'Жапон бета-титанынан жасалган, күңүрт шампан-алтын түстөгү өтө жеңил алкак. Тең салмактуу отурушу күн бою мурун үстүндө из калтырбайт.',
      en: 'Featherweight Japanese beta-titanium silhouette finished in brushed champagne gold with integrated titanium nose pads for effortless all-day balance.',
    },
    image: '/src/assets/images/frame_titanium_gold_1796225886056.jpg',
    availability: {
      ru: 'В наличии в бутике',
      ky: 'Бутикте бар',
      en: 'In Boutique',
    },
    finishes: [
      {
        id: 'champagne-gold',
        name: {
          ru: 'Матовое золото',
          ky: 'Күңүрт алтын',
          en: 'Brushed Champagne Gold',
        },
        swatchHex: '#C5AD82',
      },
      {
        id: 'brushed-pewter',
        name: {
          ru: 'Холодный титан',
          ky: 'Муздак титан',
          en: 'Brushed Pewter',
        },
        swatchHex: '#8E8E8A',
      },
    ],
  },
  {
    id: 'milano-04',
    sku: 'VR-ML-04',
    name: 'Brera Architectural 04',
    brand: 'Atelier Varese',
    category: 'optical',
    material: 'acetate',
    materialLabel: {
      ru: 'Ацетат Mazzucchelli',
      ky: 'Mazzucchelli ацетаты',
      en: 'Mazzucchelli Acetate',
    },
    origin: {
      ru: 'Варезе, Италия',
      ky: 'Варезе, Италия',
      en: 'Varese, Italy',
    },
    price: 38900,
    weightGrams: 26,
    dimensions: {
      lensWidth: 49,
      bridge: 22,
      temple: 148,
    },
    faceFit: {
      ru: 'Среднее и широкое лицо',
      ky: 'Орточо жана кенен бет түзүлүшү',
      en: 'Medium to wide fit',
    },
    description: {
      ru: 'Выточенная вручную оправа из выдержанного итальянского ацетата целлюлозы толщиной 8 мм. Пятишарнирные крепления из серебра и ручная полировка воском карнауба.',
      ky: 'Калыңдыгы 8 мм италиялык целлюлоза ацетатынан колго жонулуп жасалган алкак. Беш шарнирлүү күмүш бекиткичтер жана карнауба мому менен жылмаланган.',
      en: 'Hand-carved from cured 8mm Italian cellulose acetate with five-barrel sterling rivets and a deep carnauba-wax hand polish.',
    },
    image: '/src/assets/images/frame_acetate_havana_1796225886300.jpg',
    availability: {
      ru: 'В наличии в бутике',
      ky: 'Бутикте бар',
      en: 'In Boutique',
    },
    finishes: [
      {
        id: 'dark-havana',
        name: {
          ru: 'Тёмная гавана',
          ky: 'Кочкул гавана',
          en: 'Dark Havana',
        },
        swatchHex: '#422B1D',
      },
      {
        id: 'smoked-amber',
        name: {
          ru: 'Дымчатый янтарь',
          ky: 'Түтүндүү янтарь',
          en: 'Smoked Amber',
        },
        swatchHex: '#7A5438',
      },
    ],
  },
  {
    id: 'obsidian-07',
    sku: 'VR-OB-07',
    name: 'Ala-Too Geometric Sun',
    brand: 'Maison Verre',
    category: 'sun',
    material: 'acetate',
    materialLabel: {
      ru: 'Ацетат · Минеральное стекло',
      ky: 'Ацетат · Минералдык айнек',
      en: 'Acetate · Mineral Glass',
    },
    origin: {
      ru: 'Беллуно, Италия',
      ky: 'Беллуно, Италия',
      en: 'Belluno, Italy',
    },
    price: 46000,
    weightGrams: 32,
    dimensions: {
      lensWidth: 51,
      bridge: 21,
      temple: 145,
    },
    faceFit: {
      ru: 'Универсальная посадка',
      ky: 'Универсалдуу отурушу',
      en: 'Universal fit',
    },
    description: {
      ru: 'Скульптурная солнцезащитная модель из плотного чёрного ацетата с открытым золотым сердечником дужки. Оснащена зелёными минеральными линзами Barberini с защитой от высокогорного ультрафиолета.',
      ky: 'Тыгыз кара ацетаттан жасалган, ички алтын өзөктүү скульптуралык күндөн коргоочу модель. Бийик тоолуу ультрафиолеттен коргогон жашыл Barberini минералдык линзалары орнотулган.',
      en: 'Sculptural obsidian acetate sunwear with engraved gold wire-core temples and bottle-green Barberini mineral glass lenses.',
    },
    image: '/src/assets/images/frame_sun_obsidian_1796225886919.jpg',
    availability: {
      ru: 'Лимитированная серия',
      ky: 'Чектелген нуска',
      en: 'Limited Edition',
    },
    finishes: [
      {
        id: 'obsidian-emerald',
        name: {
          ru: 'Обсидиан / Изумруд',
          ky: 'Обсидиан / Зумурут',
          en: 'Obsidian / Emerald',
        },
        swatchHex: '#1C2E26',
      },
      {
        id: 'obsidian-smoke',
        name: {
          ru: 'Обсидиан / Графит',
          ky: 'Обсидиан / Графит',
          en: 'Obsidian / Smoke',
        },
        swatchHex: '#2A2A29',
      },
    ],
  },
  {
    id: 'erkin-09',
    sku: 'VR-EK-09',
    name: 'Tien-Shan Navigator',
    brand: 'Takumi Sabae',
    category: 'sun',
    material: 'titanium',
    materialLabel: {
      ru: 'Титан · Поляризация',
      ky: 'Титан · Поляризация',
      en: 'Titanium · Polarized',
    },
    origin: {
      ru: 'Сабаэ, Япония',
      ky: 'Сабаэ, Жапония',
      en: 'Sabae, Japan',
    },
    price: 49500,
    weightGrams: 16,
    dimensions: {
      lensWidth: 53,
      bridge: 19,
      temple: 146,
    },
    faceFit: {
      ru: 'Среднее и широкое лицо',
      ky: 'Орточо жана кенен бет түзүлүшү',
      en: 'Medium to wide fit',
    },
    description: {
      ru: 'Современная интерпретация авиатора с двойной переносицей из цельного матового титана. Янтарные поляризационные линзы повышают контрастность при ярком солнце за рулём и в горах.',
      ky: 'Бүтүн күңүрт титандан кош көпүрөлүү заманбап авиатор үлгүсү. Янтарь түстүү поляризациялык линзалар унаа айдаганда жана тоодо даана көрүүнү жогорулатат.',
      en: 'Architectural double-bridge navigator forged from matte Japanese titanium with high-contrast amber polarized lenses.',
    },
    image: '/src/assets/images/frame_sun_titanium_slate_1796225887290.jpg',
    availability: {
      ru: 'В наличии в бутике',
      ky: 'Бутикте бар',
      en: 'In Boutique',
    },
    finishes: [
      {
        id: 'slate-amber',
        name: {
          ru: 'Графит / Янтарь',
          ky: 'Графит / Янтарь',
          en: 'Slate / Amber',
        },
        swatchHex: '#6E7175',
      },
      {
        id: 'bronze-olive',
        name: {
          ru: 'Бронза / Олива',
          ky: 'Коло / Зайтун',
          en: 'Bronze / Olive',
        },
        swatchHex: '#7A6855',
      },
    ],
  },
];

export interface AtelierTabSpec {
  id: string;
  label: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  metrics: Array<{ label: LocalizedText; value: LocalizedText }>;
}

export const ATELIER_TABS: AtelierTabSpec[] = [
  {
    id: 'visufit',
    label: {
      ru: 'Диагностика Visufit',
      ky: 'Visufit Диагностикасы',
      en: 'Visufit Diagnostics',
    },
    title: {
      ru: 'Цифровая оптометрия высокой точности',
      ky: 'Жогорку тактыктагы санариптик оптометрия',
      en: 'High-precision digital optometry',
    },
    description: {
      ru: 'Каждому клиенту в нашем салоне на проспекте Чынгыза Айтматова, 39 мы уделяем 45 минут. Бесконтактная система ZEISS Visufit строит 3D-модель посадки оправы с учётом вертексного расстояния и межзрачковой асимметрии.',
      ky: 'Чыңгыз Айтматов проспектиси, 39 дарегиндеги салонубузда ар бир кардарга 45 мүнөт бөлүнөт. Контактсыз ZEISS Visufit системасы вертекс аралыгын жана карек асимметриясын эске алуу менен алкактын 3D-моделин түзөт.',
      en: 'Every guest at our 39 Chyngyz Aitmatov Avenue salon receives an unhurried 45-minute examination. Contactless ZEISS Visufit imaging maps frame fit and pupillary geometry in 3D.',
    },
    metrics: [
      {
        label: {
          ru: 'Длительность приёма',
          ky: 'Кабыл алуу убактысы',
          en: 'Consultation length',
        },
        value: {
          ru: '45 минут',
          ky: '45 мүнөт',
          en: '45 min',
        },
      },
      {
        label: {
          ru: 'Точность шага рефракции',
          ky: 'Рефракция кадамынын тактыгы',
          en: 'Refraction step precision',
        },
        value: {
          ru: '0.01 D',
          ky: '0.01 D',
          en: '0.01 D',
        },
      },
      {
        label: {
          ru: 'Точек измерения посадки',
          ky: 'Отурууну өлчөө чекиттери',
          en: '3D fit measurement points',
        },
        value: {
          ru: '180 точек',
          ky: '180 чекит',
          en: '180 pts',
        },
      },
    ],
  },
  {
    id: 'duravision',
    label: {
      ru: 'Покрытие DuraVision',
      ky: 'DuraVision Катмары',
      en: 'DuraVision Coating',
    },
    title: {
      ru: 'Немецкая прозрачность без бликов',
      ky: 'Жарык чагылдырбаган немис тунуктугу',
      en: 'German clarity without reflections',
    },
    description: {
      ru: 'Многослойное вакуумное напыление ZEISS DuraVision Platinum снижает остаточное отражение до минимального порога и защищает поверхность линзы от микроцарапин и пыли.',
      ky: 'Көп катмарлуу вакуумдук ZEISS DuraVision Platinum каптоосу калдык чагылууну минималдуу деңгээлге түшүрүп, линзаны майда чийилүүдөн жана чаңдан коргойт.',
      en: 'Multi-layer vacuum-deposited ZEISS DuraVision Platinum reduces residual glare to an imperceptible threshold while resisting micro-scratches and dust.',
    },
    metrics: [
      {
        label: {
          ru: 'Светопропускание',
          ky: 'Жарык өткөрүмдүүлүгү',
          en: 'Light transmission',
        },
        value: {
          ru: '99.2%',
          ky: '99.2%',
          en: '99.2%',
        },
      },
      {
        label: {
          ru: 'Индексы утончения',
          ky: 'Жукартуу индекстери',
          en: 'Thinning indices',
        },
        value: {
          ru: '1.60 / 1.74',
          ky: '1.60 / 1.74',
          en: '1.60 / 1.74',
        },
      },
      {
        label: {
          ru: 'Гарантия на покрытие',
          ky: 'Катмарга кепилдик',
          en: 'Coating warranty',
        },
        value: {
          ru: '24 месяца',
          ky: '24 ай',
          en: '24 months',
        },
      },
    ],
  },
  {
    id: 'photofusion',
    label: {
      ru: 'Фотохром PhotoFusion X',
      ky: 'PhotoFusion X Фотохрому',
      en: 'PhotoFusion X Lenses',
    },
    title: {
      ru: 'Адаптация к солнцу Кыргызстана',
      ky: 'Кыргызстандын күнүнө ыңгайлашуу',
      en: 'Engineered for bright alpine sun',
    },
    description: {
      ru: 'Высокогорное солнце Бишкека требует мгновенной защиты. Новое поколение фотохромных линз затемняется до 88% за 15 секунд на улице и возвращается к идеальной прозрачности в помещении.',
      ky: 'Бишкектин бийик тоолуу күнү заматта коргоону талап кылат. Жаңы муундагы фотохром линзалар көчөдө 15 секунданын ичинде 88% чейин карарып, бөлмөдө кайра тунук болот.',
      en: 'High-altitude Bishkek daylight demands instant adaptation. PhotoFusion X darkens up to 88% in 15 seconds outdoors and clears seamlessly indoors.',
    },
    metrics: [
      {
        label: {
          ru: 'Скорость затемнения',
          ky: 'Караруу ылдамдыгы',
          en: 'Activation speed',
        },
        value: {
          ru: '15 сек',
          ky: '15 сек',
          en: '15 sec',
        },
      },
      {
        label: {
          ru: 'Фильтрация ультрафиолета',
          ky: 'Ультрафиолеттен коргоо',
          en: 'UV filtration',
        },
        value: {
          ru: 'UV 400 нм',
          ky: 'UV 400 нм',
          en: 'UV 400 nm',
        },
      },
      {
        label: {
          ru: 'Защита от синего спектра',
          ky: 'Көк спектрден коргоо',
          en: 'Blue-light filtering',
        },
        value: {
          ru: 'до 50%',
          ky: '50% чейин',
          en: 'Up to 50%',
        },
      },
    ],
  },
];

export function formatKGS(amount: number, lang: Language = 'ru'): string {
  const formatted = amount
    .toLocaleString(lang === 'en' ? 'en-US' : 'ru-RU')
    .replace(/\u00a0/g, ' ');
  return lang === 'en' ? `${formatted} KGS` : `${formatted} сом`;
}
