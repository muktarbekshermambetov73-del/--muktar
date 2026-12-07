export type Language = 'ru' | 'ky' | 'en';

export const LANGUAGE_OPTIONS: Array<{ id: Language; label: string }> = [
  { id: 'ru', label: 'Рус' },
  { id: 'ky', label: 'Кыр' },
  { id: 'en', label: 'Eng' },
];

export interface TranslationDictionary {
  nav: {
    ariaLabel: string;
    collection: string;
    atelier: string;
    boutique: string;
    boutiqueMobile: string;
    cart: string;
    bookAppointment: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    title: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    imageAlt: string;
    imageFallback: string;
    pillars: Array<{ index: string; title: string; detail: string }>;
  };
  collection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAria: string;
    filters: {
      all: string;
      optical: string;
      sun: string;
      titanium: string;
      acetate: string;
    };
    searchPlaceholder: string;
    searchAria: string;
    clearSearch: string;
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
    weightUnit: string;
    weightPrefix: string;
    shadesLabel: (count: number) => string;
    chooseLens: string;
    addToCart: string;
  };
  atelier: {
    eyebrow: string;
    title: string;
    tabsAria: string;
    imageAlt: string;
    imageFallback: string;
    note: string;
    cta: string;
  };
  boutique: {
    eyebrow: string;
    title: string;
    description: string;
    addressTitle: string;
    addressSub: string;
    hoursTitle: string;
    hoursSub: string;
    phoneSub: string;
    bookVisit: string;
    callBoutique: string;
    mapLabel: string;
    mapModeAria: string;
    mapRoad: string;
    mapSatellite: string;
    iframeTitle: string;
    landmark: string;
    openMaps: string;
  };
  pdp: {
    closeAria: string;
    geometry: string;
    weight: string;
    fit: string;
    finishLabel: string;
    lensConfigLabel: string;
    included: string;
    addToCartPrefix: string;
    deliveryNote: string;
  };
  cart: {
    dialogAria: string;
    title: string;
    subtitle: string;
    closeAria: string;
    emptyTitle: string;
    emptySubtitle: string;
    removeAria: (name: string) => string;
    decreaseAria: string;
    increaseAria: string;
    checkoutTitle: string;
    methodBoutique: string;
    methodCourier: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    addressLabel: string;
    addressPlaceholder: string;
    errorContact: string;
    errorAddress: string;
    total: string;
    submitBoutique: string;
    submitCourier: string;
    orderConfirmed: (num: string) => string;
    thankYou: (name: string) => string;
    confirmedBoutiqueNote: string;
    confirmedCourierNote: string;
    amountDue: string;
    backToCollection: string;
  };
  appointment: {
    closeAria: string;
    eyebrow: string;
    title: string;
    serviceLabel: string;
    services: string[];
    dateLabel: string;
    timeLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    errorRequired: string;
    submit: string;
    confirmedEyebrow: string;
    confirmedTitle: (name: string) => string;
    dateTimeLabel: string;
    addressLine: string;
    done: string;
  };
  footer: {
    tagline: string;
    navAria: string;
    collection: string;
    atelier: string;
    boutique: string;
    copyright: string;
    craftNote: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  ru: {
    nav: {
      ariaLabel: 'Основная навигация',
      collection: 'Коллекция',
      atelier: 'Ателье ZEISS',
      boutique: 'Бутик',
      boutiqueMobile: 'Бутик на Айтматова, 39',
      cart: 'Корзина',
      bookAppointment: 'Запись на приём',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
    },
    hero: {
      kicker: 'Бишкек · Проспект Чынгыза Айтматова, 39',
      title: 'Искусство точного зрения и тихой роскоши',
      description:
        'Кураторская коллекция оправ из японского титана и итальянского ацетата Mazzucchelli, дополненная кабинетом цифровой оптометрии ZEISS в центре Бишкека.',
      ctaPrimary: 'Смотреть коллекцию',
      ctaSecondary: 'Записаться на диагностику',
      imageAlt: 'Авторские оправы VERRE на травертине в бутике в Бишкеке',
      imageFallback: 'Бутик оптики VERRE — Бишкек',
      pillars: [
        {
          index: '01.',
          title: 'Немецкая оптика ZEISS',
          detail: 'Высокоточные линзы по индивидуальным параметрам глаза',
        },
        {
          index: '02.',
          title: 'Японский бета-титан',
          detail: 'Лимитированные оправы ручной работы из префектуры Сабаэ',
        },
        {
          index: '03.',
          title: 'Приём 45 минут',
          detail: 'Спокойная диагностика зрения без очереди и спешки',
        },
        {
          index: '04.',
          title: 'Пожизненная юстировка',
          detail: 'Ультразвуковая чистка и выправка геометрии в бутике',
        },
      ],
    },
    collection: {
      eyebrow: 'Кураторская коллекция 2026',
      title: 'Оправы и солнцезащитная оптика',
      subtitle:
        'Каждая модель представлена в единственном или малом тираже. Возможна установка рецептурных линз ZEISS за 3–5 рабочих дней.',
      filterAria: 'Фильтр коллекции',
      filters: {
        all: 'Все модели',
        optical: 'Оптические',
        sun: 'Солнцезащитные',
        titanium: 'Титан',
        acetate: 'Ацетат',
      },
      searchPlaceholder: 'Поиск модели или материала...',
      searchAria: 'Поиск по коллекции',
      clearSearch: 'Очистить поиск',
      emptyTitle: 'Модели по вашему запросу не найдены',
      emptySubtitle:
        'Попробуйте изменить фильтр материала или очистить строку поиска.',
      resetFilters: 'Сбросить фильтры',
      weightUnit: 'г',
      weightPrefix: 'Вес',
      shadesLabel: (count: number) => `${count} оттенка`,
      chooseLens: 'Выбрать линзы',
      addToCart: 'В корзину',
    },
    atelier: {
      eyebrow: 'Ателье и оптометрия ZEISS',
      title: 'Точность, выверенная до сотой доли диоптрии',
      tabsAria: 'Технологии оптометрии',
      imageAlt: 'Кабинет оптометрии и примерки оправ VERRE в Бишкеке',
      imageFallback: 'Кабинет оптометрии VERRE',
      note: 'Приём ведёт ведущий врач-оптометрист · Ежедневно по записи',
      cta: 'Записаться в кабинет',
    },
    boutique: {
      eyebrow: 'Флагманский бутик в Бишкеке',
      title: 'Ждём вас на проспекте Чынгыза Айтматова, 39',
      description:
        'Светлый особняк в престижном районе города, приватный зал для примерки редких оправ, свежесваренный эспрессо и бережная настройка заушников мастером.',
      addressTitle: 'Проспект Чынгыза Айтматова, 39',
      addressSub: 'Удобный заезд с проспекта · Собственная парковка для гостей',
      hoursTitle: 'Ежедневно · 10:00 – 20:00',
      hoursSub: 'Индивидуальная вечерняя примерка до 21:30 по запросу',
      phoneSub: 'WhatsApp, Telegram и прямая запись к оптометристу',
      bookVisit: 'Забронировать визит',
      callBoutique: 'Позвонить в бутик',
      mapLabel: 'Google Карты · Проспект Чынгыза Айтматова, 39, Бишкек',
      mapModeAria: 'Режим карты',
      mapRoad: 'Карта',
      mapSatellite: 'Спутник',
      iframeTitle:
        'Бутик оптики VERRE на Google Картах — Бишкек, проспект Чынгыза Айтматова, 39',
      landmark: 'Ориентир: проспект Чынгыза Айтматова, 39',
      openMaps: 'Открыть маршрут в Google Картах',
    },
    pdp: {
      closeAria: 'Закрыть карточку оправы',
      geometry: 'Геометрия',
      weight: 'Вес оправы',
      fit: 'Посадка',
      finishLabel: 'Оттенок оправы:',
      lensConfigLabel: 'Конфигурация линз',
      included: 'Включено',
      addToCartPrefix: 'Добавить в корзину',
      deliveryNote:
        'Бесплатная доставка по Бишкеку или резерв на примерку на Айтматова, 39',
    },
    cart: {
      dialogAria: 'Корзина покупок',
      title: 'Корзина',
      subtitle: 'Бесплатная доставка по Бишкеку или резерв в бутике',
      closeAria: 'Закрыть корзину',
      emptyTitle: 'Ваша корзина пуста',
      emptySubtitle:
        'Выберите оправу или солнцезащитную модель из коллекции для примерки или заказа.',
      removeAria: (name) => `Удалить ${name}`,
      decreaseAria: 'Уменьшить количество',
      increaseAria: 'Увеличить количество',
      checkoutTitle: 'Оформление заказа или резерва',
      methodBoutique: 'Примерка в бутике',
      methodCourier: 'Курьер по Бишкеку',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Айгерим / Тимур',
      phoneLabel: 'Телефон (WhatsApp)',
      addressLabel: 'Адрес доставки в Бишкеке',
      addressPlaceholder: 'Улица, дом, квартира или офис',
      errorContact:
        'Пожалуйста, укажите имя и контактный телефон в Бишкеке.',
      errorAddress: 'Укажите адрес доставки по Бишкеку.',
      total: 'Итого',
      submitBoutique: 'Зарезервировать в бутике',
      submitCourier: 'Оформить доставку',
      orderConfirmed: (num) => `Заказ ${num} подтверждён`,
      thankYou: (name) => `Благодарим, ${name}`,
      confirmedBoutiqueNote:
        'Выбранные оправы зарезервированы в бутике на проспекте Чынгыза Айтматова, 39. Консультант свяжется с вами в течение 15 минут.',
      confirmedCourierNote:
        'Менеджер бутика свяжется с вами в течение 15 минут для подтверждения удобного времени курьерской доставки по Бишкеку.',
      amountDue: 'Сумма к оплате',
      backToCollection: 'Вернуться в коллекцию',
    },
    appointment: {
      closeAria: 'Закрыть окно записи',
      eyebrow: 'Бутик VERRE · Проспект Чынгыза Айтматова, 39',
      title: 'Запись на приём и примерку',
      serviceLabel: 'Формат визита',
      services: [
        'Комплексная диагностика зрения ZEISS (45 мин)',
        'Индивидуальный подбор оправы со стилистом',
        'Проверка рецепта и юстировка оправы',
      ],
      dateLabel: 'Предпочтительная дата',
      timeLabel: 'Время приёма',
      nameLabel: 'Имя',
      namePlaceholder: 'Ваше имя',
      phoneLabel: 'Телефон',
      errorRequired:
        'Укажите ваше имя и номер телефона для подтверждения записи.',
      submit: 'Подтвердить запись',
      confirmedEyebrow: 'Запись подтверждена',
      confirmedTitle: (name) => `Ждём вас, ${name}`,
      dateTimeLabel: 'Дата и время:',
      addressLine: 'Адрес: Бишкек, проспект Чынгыза Айтматова, 39',
      done: 'Готово',
    },
    footer: {
      tagline:
        'Бутик оптики и кабинет ZEISS · Бишкек, проспект Чынгыза Айтматова, 39',
      navAria: 'Навигация в подвале',
      collection: 'Коллекция оправ',
      atelier: 'Оптометрия ZEISS',
      boutique: 'Бутик в Бишкеке',
      copyright: '© 2026 Дом оптики VERRE. Бишкек, Кыргызская Республика.',
      craftNote:
        'Оригинальные оправы Японии и Италии · Лицензированная оптометрия',
    },
  },
  ky: {
    nav: {
      ariaLabel: 'Негизги багыттоо',
      collection: 'Топтом',
      atelier: 'ZEISS Ательеси',
      boutique: 'Бутик',
      boutiqueMobile: 'Айтматов 39 бутики',
      cart: 'Себет',
      bookAppointment: 'Кабыл алууга жазылуу',
      openMenu: 'Менюну ачуу',
      closeMenu: 'Менюну жабуу',
    },
    hero: {
      kicker: 'Бишкек · Чыңгыз Айтматов проспектиси, 39',
      title: 'Так көрүү өнөрү жана тынч салтанат',
      description:
        'Бишкектин чок ортосунда жапон титанынан жана италиялык Mazzucchelli ацетатынан жасалган автордук алкактар топтому, ошондой эле ZEISS санариптик оптометрия кабинети.',
      ctaPrimary: 'Топтомду көрүү',
      ctaSecondary: 'Диагностикага жазылуу',
      imageAlt: 'Бишкектеги VERRE бутигинде травертин ташындагы автордук көз айнектер',
      imageFallback: 'VERRE оптика бутиги — Бишкек',
      pillars: [
        {
          index: '01.',
          title: 'Немис ZEISS оптикасы',
          detail: 'Көздүн жеке параметрлерине ылайык жогорку тактыктагы линзалар',
        },
        {
          index: '02.',
          title: 'Жапон бета-титаны',
          detail: 'Сабаэ префектурасынан колго жасалган чектелген алкактар',
        },
        {
          index: '03.',
          title: '45 мүнөттүк кабыл алуу',
          detail: 'Кезексиз жана шашуусуз тынч көрүү диагностикасы',
        },
        {
          index: '04.',
          title: 'Өмүр бою тууралоо',
          detail: 'Бутикте ультраүндүү тазалоо жана геометрияны теңдөө',
        },
      ],
    },
    collection: {
      eyebrow: '2026-жылдын куратордук топтому',
      title: 'Алкактар жана күндөн коргоочу оптика',
      subtitle:
        'Ар бир модель чектелген нускада сунушталат. ZEISS рецепттик линзаларын 3–5 жумуш күнүндө орнотуп берүү мүмкүн.',
      filterAria: 'Топтом чыпкасы',
      filters: {
        all: 'Бардык моделдер',
        optical: 'Оптикалык',
        sun: 'Күндөн коргоочу',
        titanium: 'Титан',
        acetate: 'Ацетат',
      },
      searchPlaceholder: 'Модель же материал издөө...',
      searchAria: 'Топтом боюнча издөө',
      clearSearch: 'Издөөнү тазалоо',
      emptyTitle: 'Сурооңуз боюнча моделдер табылган жок',
      emptySubtitle:
        'Материал чыпкасын өзгөртүп же издөө сабын тазалап көрүңүз.',
      resetFilters: 'Чыпкаларды баштапкы абалга келтирүү',
      weightUnit: 'г',
      weightPrefix: 'Салмагы',
      shadesLabel: (count: number) => `${count} түс`,
      chooseLens: 'Линза тандоо',
      addToCart: 'Себетке',
    },
    atelier: {
      eyebrow: 'ZEISS Ательеси жана оптометрия',
      title: 'Диоптриянын жүздөн бир үлүшүнө чейин тактык',
      tabsAria: 'Оптометрия технологиялары',
      imageAlt: 'Бишкектеги VERRE оптометрия жана ченөө кабинети',
      imageFallback: 'VERRE оптометрия кабинети',
      note: 'Жетекчи дарыгер-оптометрист кабыл алат · Күн сайын жазылуу боюнча',
      cta: 'Кабинетке жазылуу',
    },
    boutique: {
      eyebrow: 'Бишкектеги флагмандык бутик',
      title: 'Чыңгыз Айтматов проспектиси, 39 дарегинде күтөбүз',
      description:
        'Шаардын көрктүү бөлүгүндөгү жарык имарат, сейрек кездешүүчү алкактарды ченөө залы, жаңы демделген эспрессо жана устанын кылдат тууралоосу.',
      addressTitle: 'Чыңгыз Айтматов проспектиси, 39',
      addressSub: 'Проспектиден ыңгайлуу кирүү · Коноктор үчүн унаа токтотуучу жай',
      hoursTitle: 'Күн сайын · 10:00 – 20:00',
      hoursSub: 'Суроо-талап боюнча кечки жеке ченөө 21:30га чейин',
      phoneSub: 'WhatsApp, Telegram жана оптометристке түз жазылуу',
      bookVisit: 'Сапарды брондоо',
      callBoutique: 'Бутикке чалуу',
      mapLabel: 'Google Карта · Чыңгыз Айтматов проспектиси, 39, Бишкек',
      mapModeAria: 'Карта режими',
      mapRoad: 'Карта',
      mapSatellite: 'Спутник',
      iframeTitle:
        'VERRE оптика бутиги Google Картада — Бишкек, Чыңгыз Айтматов проспектиси, 39',
      landmark: 'Багыт: Чыңгыз Айтматов проспектиси, 39',
      openMaps: 'Google Картадан багыт алуу',
    },
    pdp: {
      closeAria: 'Алкак карточкасын жабуу',
      geometry: 'Геометриясы',
      weight: 'Алкак салмагы',
      fit: 'Отурушу',
      finishLabel: 'Алкактын түсү:',
      lensConfigLabel: 'Линза конфигурациясы',
      included: 'Кошулган',
      addToCartPrefix: 'Себетке кошуу',
      deliveryNote:
        'Бишкек боюнча акысыз жеткирүү же Айтматов, 39 бутикинде ченөөгө брондоо',
    },
    cart: {
      dialogAria: 'Сатып алуу себети',
      title: 'Себет',
      subtitle: 'Бишкек боюнча акысыз жеткирүү же бутикте брондоо',
      closeAria: 'Себетти жабуу',
      emptyTitle: 'Сиздин себетиңиз бош',
      emptySubtitle:
        'Ченөө же буйрутма берүү үчүн топтомдон алкак же күндөн коргоочу модель тандаңыз.',
      removeAria: (name) => `${name} өчүрүү`,
      decreaseAria: 'Санын азайтуу',
      increaseAria: 'Санын көбөйтүү',
      checkoutTitle: 'Буйрутма же брондоону тариздөө',
      methodBoutique: 'Бутикте ченөө',
      methodCourier: 'Бишкек боюнча курьер',
      nameLabel: 'Сиздин атыңыз',
      namePlaceholder: 'Айгерим / Тимур',
      phoneLabel: 'Телефон (WhatsApp)',
      addressLabel: 'Бишкектеги жеткирүү дареги',
      addressPlaceholder: 'Көчө, үй, батир же кеңсе',
      errorContact:
        'Сураныч, атыңызды жана Бишкектеги байланыш телефонуңузду жазыңыз.',
      errorAddress: 'Бишкек боюнча жеткирүү дарегин көрсөтүңүз.',
      total: 'Жалпы',
      submitBoutique: 'Бутикте брондоо',
      submitCourier: 'Жеткирүүнү тариздөө',
      orderConfirmed: (num) => `${num} буйрутмасы тастыкталды`,
      thankYou: (name) => `Ыраазычылык билдиребиз, ${name}`,
      confirmedBoutiqueNote:
        'Тандалган алкактар Чыңгыз Айтматов проспектиси, 39 дарегиндеги бутикте брондолду. Кеңешчи сиз менен 15 мүнөттүн ичинде байланышат.',
      confirmedCourierNote:
        'Бутик менеджери Бишкек боюнча курьердик жеткирүүнүн ыңгайлуу убактысын макулдашуу үчүн 15 мүнөттө байланышат.',
      amountDue: 'Төлөнүүчү сумма',
      backToCollection: 'Топтомго кайтуу',
    },
    appointment: {
      closeAria: 'Жазылуу терезесин жабуу',
      eyebrow: 'VERRE бутики · Чыңгыз Айтматов проспектиси, 39',
      title: 'Кабыл алууга жана ченөөгө жазылуу',
      serviceLabel: 'Сапардын форматы',
      services: [
        'ZEISS көрүүнү комплекстүү диагностикалоо (45 мүн)',
        'Стилист менен жеке алкак тандоо',
        'Рецептти текшерүү жана алкакты тууралоо',
      ],
      dateLabel: 'Ыңгайлуу күн',
      timeLabel: 'Кабыл алуу убактысы',
      nameLabel: 'Атыңыз',
      namePlaceholder: 'Атыңыз',
      phoneLabel: 'Телефон',
      errorRequired:
        'Жазылууну тастыктоо үчүн атыңызды жана телефон номериңизди жазыңыз.',
      submit: 'Жазылууну тастыктоо',
      confirmedEyebrow: 'Жазылуу тастыкталды',
      confirmedTitle: (name) => `Сизди күтөбүз, ${name}`,
      dateTimeLabel: 'Күнү жана убактысы:',
      addressLine: 'Дареги: Бишкек, Чыңгыз Айтматов проспектиси, 39',
      done: 'Даяр',
    },
    footer: {
      tagline:
        'Оптика бутики жана ZEISS кабинети · Бишкек, Чыңгыз Айтматов проспектиси, 39',
      navAria: 'Төмөнкү багыттоо',
      collection: 'Алкактар топтому',
      atelier: 'ZEISS Оптометрия',
      boutique: 'Бишкектеги бутик',
      copyright: '© 2026 VERRE оптика үйү. Бишкек, Кыргыз Республикасы.',
      craftNote:
        'Жапония жана Италиянын оригиналдуу алкактары · Лицензияланган оптометрия',
    },
  },
  en: {
    nav: {
      ariaLabel: 'Primary navigation',
      collection: 'Collection',
      atelier: 'ZEISS Atelier',
      boutique: 'Boutique',
      boutiqueMobile: 'Aitmatov 39 Boutique',
      cart: 'Bag',
      bookAppointment: 'Book Visit',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      kicker: 'Bishkek · 39 Chyngyz Aitmatov Avenue',
      title: 'The art of precise vision and quiet luxury',
      description:
        'A curated collection of Japanese titanium and Italian Mazzucchelli acetate frames, paired with a digital ZEISS optometry suite in central Bishkek.',
      ctaPrimary: 'Explore Collection',
      ctaSecondary: 'Book Eye Exam',
      imageAlt: 'Handcrafted VERRE frames on travertine stone in the Bishkek boutique',
      imageFallback: 'VERRE Optical Boutique — Bishkek',
      pillars: [
        {
          index: '01.',
          title: 'German ZEISS Optics',
          detail: 'Precision lenses tailored to your exact visual profile',
        },
        {
          index: '02.',
          title: 'Japanese Beta-Titanium',
          detail: 'Limited-run frames handcrafted in Sabae prefecture',
        },
        {
          index: '03.',
          title: '45-Minute Consultation',
          detail: 'Unhurried optical diagnostics in a private suite',
        },
        {
          index: '04.',
          title: 'Lifetime Adjustment',
          detail: 'Complimentary ultrasonic cleaning and frame alignment',
        },
      ],
    },
    collection: {
      eyebrow: 'Curated 2026 Collection',
      title: 'Optical frames and sunwear',
      subtitle:
        'Each silhouette is curated in small editions. Custom prescription ZEISS lenses are fitted within 3–5 business days.',
      filterAria: 'Collection filter',
      filters: {
        all: 'All Models',
        optical: 'Optical',
        sun: 'Sunglasses',
        titanium: 'Titanium',
        acetate: 'Acetate',
      },
      searchPlaceholder: 'Search model or material...',
      searchAria: 'Search collection',
      clearSearch: 'Clear search',
      emptyTitle: 'No frames match your search',
      emptySubtitle:
        'Try adjusting the material filter or clearing your search query.',
      resetFilters: 'Reset Filters',
      weightUnit: 'g',
      weightPrefix: 'Weight',
      shadesLabel: (count: number) => `${count} finishes`,
      chooseLens: 'Select Lenses',
      addToCart: 'Add to Bag',
    },
    atelier: {
      eyebrow: 'ZEISS Optometry Atelier',
      title: 'Precision calibrated to one-hundredth of a diopter',
      tabsAria: 'Optometry technologies',
      imageAlt: 'VERRE optometry and bespoke fitting room in Bishkek',
      imageFallback: 'VERRE Optometry Suite',
      note: 'Led by our senior optometrist · Daily by appointment',
      cta: 'Book Suite Visit',
    },
    boutique: {
      eyebrow: 'Flagship Boutique in Bishkek',
      title: 'Visit us at 39 Chyngyz Aitmatov Avenue',
      description:
        'A serene townhouse in Bishkek featuring a private styling salon, freshly brewed espresso, and bespoke temple fitting by our master optician.',
      addressTitle: '39 Chyngyz Aitmatov Avenue',
      addressSub: 'Direct avenue access · Private guest parking available',
      hoursTitle: 'Daily · 10:00 – 20:00',
      hoursSub: 'Private evening fittings until 21:30 upon request',
      phoneSub: 'WhatsApp, Telegram, and direct optometry booking',
      bookVisit: 'Reserve a Visit',
      callBoutique: 'Call Boutique',
      mapLabel: 'Google Maps · 39 Chyngyz Aitmatov Avenue, Bishkek',
      mapModeAria: 'Map view mode',
      mapRoad: 'Map',
      mapSatellite: 'Satellite',
      iframeTitle:
        'VERRE Optical Boutique on Google Maps — 39 Chyngyz Aitmatov Avenue, Bishkek',
      landmark: 'Landmark: 39 Chyngyz Aitmatov Avenue',
      openMaps: 'Open directions in Google Maps',
    },
    pdp: {
      closeAria: 'Close frame details',
      geometry: 'Dimensions',
      weight: 'Frame weight',
      fit: 'Fit profile',
      finishLabel: 'Frame finish:',
      lensConfigLabel: 'Lens configuration',
      included: 'Included',
      addToCartPrefix: 'Add to Bag',
      deliveryNote:
        'Free courier delivery in Bishkek or reserve for fitting at 39 Chyngyz Aitmatov Ave',
    },
    cart: {
      dialogAria: 'Shopping Bag',
      title: 'Shopping Bag',
      subtitle: 'Complimentary Bishkek courier or in-boutique fitting reserve',
      closeAria: 'Close bag',
      emptyTitle: 'Your bag is empty',
      emptySubtitle:
        'Select an optical frame or sunwear piece from the collection to reserve or order.',
      removeAria: (name) => `Remove ${name}`,
      decreaseAria: 'Decrease quantity',
      increaseAria: 'Increase quantity',
      checkoutTitle: 'Order or Boutique Reservation',
      methodBoutique: 'Boutique Fitting',
      methodCourier: 'Bishkek Courier',
      nameLabel: 'Your name',
      namePlaceholder: 'Aigerim / Timur',
      phoneLabel: 'Phone (WhatsApp)',
      addressLabel: 'Delivery address in Bishkek',
      addressPlaceholder: 'Street, building, apartment or office',
      errorContact: 'Please enter your name and contact phone number.',
      errorAddress: 'Please provide a delivery address in Bishkek.',
      total: 'Total',
      submitBoutique: 'Reserve in Boutique',
      submitCourier: 'Confirm Delivery',
      orderConfirmed: (num) => `Order ${num} Confirmed`,
      thankYou: (name) => `Thank you, ${name}`,
      confirmedBoutiqueNote:
        'Your selected frames are reserved at 39 Chyngyz Aitmatov Avenue. A specialist will contact you within 15 minutes.',
      confirmedCourierNote:
        'Our boutique concierge will contact you within 15 minutes to confirm your courier delivery window in Bishkek.',
      amountDue: 'Total Amount',
      backToCollection: 'Return to Collection',
    },
    appointment: {
      closeAria: 'Close booking dialog',
      eyebrow: 'VERRE Boutique · 39 Chyngyz Aitmatov Avenue',
      title: 'Book an Exam or Styling Session',
      serviceLabel: 'Appointment type',
      services: [
        'Comprehensive ZEISS Eye Exam (45 min)',
        'Private Frame Styling Consultation',
        'Prescription Check & Frame Alignment',
      ],
      dateLabel: 'Preferred date',
      timeLabel: 'Time slot',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      phoneLabel: 'Phone',
      errorRequired: 'Please enter your name and phone number to confirm.',
      submit: 'Confirm Appointment',
      confirmedEyebrow: 'Appointment Confirmed',
      confirmedTitle: (name) => `We look forward to seeing you, ${name}`,
      dateTimeLabel: 'Date & time:',
      addressLine: 'Location: 39 Chyngyz Aitmatov Avenue, Bishkek',
      done: 'Done',
    },
    footer: {
      tagline:
        'Optical Boutique & ZEISS Suite · 39 Chyngyz Aitmatov Avenue, Bishkek',
      navAria: 'Footer navigation',
      collection: 'Frame Collection',
      atelier: 'ZEISS Optometry',
      boutique: 'Bishkek Boutique',
      copyright: '© 2026 VERRE Optical House. Bishkek, Kyrgyz Republic.',
      craftNote:
        'Authentic Japanese & Italian Frames · Licensed Optometry',
    },
  },
};
