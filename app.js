const STORAGE_KEY = 'autoservice_state_v1';
const DB_NAME = 'autoservice-db';
const DB_VERSION = 1;

const translationMap = {
  ru: {
    brand: 'AutoService',
    home: 'Главная',
    services: 'Услуги',
    clientPortal: 'Личный кабинет',
    adminPanel: 'CRM',
    bookNow: 'Онлайн-запись',
    crmAccess: 'Админ-панель',
    menuHome: 'Главная',
    menuServices: 'Услуги',
    menuContact: 'Контакты',
    heroTitle: 'Автосервис, который берёт на себя заботу о вашем автомобиле.',
    heroSubtitle:
      'Полный цикл диагностики, ремонта, обслуживания и управления заявками в одной системе для клиентов и команды сервиса.',
    advantageTitle: 'Почему выбирают нас',
    serviceCatalog: 'Каталог услуг',
    popularServices: 'Популярные услуги',
    ourMasters: 'Наши мастера',
    processTitle: 'Как проходит обслуживание',
    reviewsTitle: 'Отзывы клиентов',
    galleryTitle: 'Галерея работ',
    contactsTitle: 'Контакты',
    schedule: 'График работы',
    hotelAddress: 'ул. Ленина 28, Ташкент',
    callUs: 'Позвонить',
    emailUs: 'Написать',
    topLabel: 'Профессиональный сервис',
    allServices: 'Все услуги',
    clientDashboard: 'Dashboard',
    clientVehicles: 'Мои автомобили',
    clientAppointments: 'Мои записи',
    clientOrders: 'Мои заказы',
    clientHistory: 'История обслуживания',
    clientFinance: 'Финансы',
    clientProfile: 'Профиль',
    adminDashboard: 'Dashboard',
    adminOrders: 'Заказы',
    adminKanban: 'Kanban',
    adminClients: 'Клиенты',
    adminVehicles: 'Автомобили',
    adminServices: 'Услуги',
    quickBooking: 'Быстрая запись',
    totalOrders: 'Заказов',
    newRequests: 'Новые заявки',
    carsInRepair: 'Авто в ремонте',
    readyCars: 'Готово',
    clientsCount: 'Клиентов',
    workersCount: 'Сотрудников',
    revenueDay: 'Доход за день',
    revenueMonth: 'Доход за месяц',
    expenses: 'Расходы',
    netProfit: 'Чистая прибыль',
    target: 'Согласование',
    noData: 'Нет данных',
    dashboard: 'Главная',
    search: 'Поиск',
    status: 'Статус',
    date: 'Дата',
    master: 'Мастер',
    save: 'Сохранить',
    close: 'Закрыть',
    add: 'Добавить',
    edit: 'Редактировать',
    delete: 'Удалить',
    cancel: 'Отмена',
    monday: 'Пн-Пт',
    weekend: 'Сб-Вс',
    appointment: 'Запись',
    service: 'Услуга',
    car: 'Автомобиль',
    time: 'Время',
    phone: 'Телефон',
    comment: 'Комментарий',
    fillRequired: 'Заполните обязательные поля',
    saved: 'Сохранено',
    added: 'Добавлено',
    deleted: 'Удалено',
    slotBusy: 'Этот временной слот уже занят',
    all: 'Все',
    new: 'Новая',
    diagnosis: 'Диагностика',
    awaitingApproval: 'Ожидает согласования',
    awaitingParts: 'Ожидает запчасти',
    repair: 'В ремонте',
    qualityCheck: 'Проверка качества',
    ready: 'Готов к выдаче',
    completed: 'Завершён',
    openCard: 'Открыть карту',
    recentOrders: 'Последние заказы',
    title: 'Название',
    price: 'Стоимость',
    duration: 'Длительность',
    photo: 'Фото',
    toClientPortal: 'Личный кабинет клиента',
    profile: 'Профиль',
    language: 'Язык',
    welcome: 'Добро пожаловать',
    myVehicles: 'Мои автомобили',
    upcoming: 'Ближайшие записи',
    historyVisits: 'История обслуживания',
    financeSummary: 'Финансы',
    notifications: 'Уведомления',
    form: 'Форма',
    code: 'Код',
    details: 'Детали',
    summary: 'Сводка',
    team: 'Команда',
    yes: 'Да',
    no: 'Нет',
    loading: 'Загрузка',
    learnMore: 'Подробнее',
    contact: 'Контакты',
    calendar: 'Календарь',
    slot: 'Слот',
    assignedMaster: 'Назначенный мастер'
  },
  en: {
    brand: 'AutoService',
    home: 'Home',
    services: 'Services',
    clientPortal: 'Client portal',
    adminPanel: 'CRM',
    bookNow: 'Book now',
    crmAccess: 'Admin panel',
    menuHome: 'Home',
    menuServices: 'Services',
    menuContact: 'Contacts',
    heroTitle: 'A service center that takes care of your car from start to finish.',
    heroSubtitle:
      'Complete diagnostics, repairs, maintenance, and order management in one streamlined system for clients and staff.',
    advantageTitle: 'Why drivers choose us',
    serviceCatalog: 'Service catalog',
    popularServices: 'Popular services',
    ourMasters: 'Our specialists',
    processTitle: 'How the service works',
    reviewsTitle: 'Customer reviews',
    galleryTitle: 'Our work',
    contactsTitle: 'Contacts',
    schedule: 'Working hours',
    hotelAddress: 'Lenin st. 28, Tashkent',
    callUs: 'Call us',
    emailUs: 'Email us',
    topLabel: 'Professional workshop',
    allServices: 'All services',
    clientDashboard: 'Dashboard',
    clientVehicles: 'My vehicles',
    clientAppointments: 'My bookings',
    clientOrders: 'My orders',
    clientHistory: 'Service history',
    clientFinance: 'Finance',
    clientProfile: 'Profile',
    adminDashboard: 'Dashboard',
    adminOrders: 'Orders',
    adminKanban: 'Kanban',
    adminClients: 'Clients',
    adminVehicles: 'Vehicles',
    adminServices: 'Services',
    quickBooking: 'Quick booking',
    totalOrders: 'Orders',
    newRequests: 'New requests',
    carsInRepair: 'Cars in repair',
    readyCars: 'Ready',
    clientsCount: 'Clients',
    workersCount: 'Employees',
    revenueDay: 'Revenue today',
    revenueMonth: 'Revenue this month',
    expenses: 'Expenses',
    netProfit: 'Net profit',
    target: 'Approval',
    noData: 'No data',
    dashboard: 'Dashboard',
    search: 'Search',
    status: 'Status',
    date: 'Date',
    master: 'Master',
    save: 'Save',
    close: 'Close',
    add: 'Add',
    edit: 'Edit',
    delete: 'Delete',
    cancel: 'Cancel',
    monday: 'Mon-Fri',
    weekend: 'Sat-Sun',
    appointment: 'Booking',
    service: 'Service',
    car: 'Vehicle',
    time: 'Time',
    phone: 'Phone',
    comment: 'Comment',
    fillRequired: 'Please fill required fields',
    saved: 'Saved',
    added: 'Added',
    deleted: 'Deleted',
    slotBusy: 'This time slot is already booked',
    all: 'All',
    new: 'New',
    diagnosis: 'Diagnostics',
    awaitingApproval: 'Awaiting approval',
    awaitingParts: 'Awaiting parts',
    repair: 'In repair',
    qualityCheck: 'Quality check',
    ready: 'Ready for pickup',
    completed: 'Completed',
    openCard: 'Open card',
    recentOrders: 'Recent orders',
    title: 'Title',
    price: 'Price',
    duration: 'Duration',
    photo: 'Photo',
    toClientPortal: 'Client area',
    profile: 'Profile',
    language: 'Language',
    welcome: 'Welcome',
    myVehicles: 'My vehicles',
    upcoming: 'Upcoming visits',
    historyVisits: 'Service history',
    financeSummary: 'Finance',
    notifications: 'Notifications',
    form: 'Form',
    code: 'Code',
    details: 'Details',
    summary: 'Summary',
    team: 'Team',
    yes: 'Yes',
    no: 'No',
    loading: 'Loading',
    learnMore: 'Learn more',
    contact: 'Contacts',
    calendar: 'Calendar',
    slot: 'Slot',
    assignedMaster: 'Assigned master'
  },
  uzLat: {
    brand: 'AutoService',
    home: 'Asosiy',
    services: 'Xizmatlar',
    clientPortal: 'Mijoz kabinasi',
    adminPanel: 'CRM',
    bookNow: 'Onlayn yozilish',
    crmAccess: 'Admin panel',
    menuHome: 'Asosiy',
    menuServices: 'Xizmatlar',
    menuContact: 'Kontaktlar',
    heroTitle: 'Avtoservis, u sizning mashinangiz haqida qayg’urishga tayyor.',
    heroSubtitle:
      'Diagnostika, ta’mirlash, texnik xizmat ko’rsatish va buyurtmalarni boshqarish bir tizim ichida.',
    advantageTitle: 'Nima uchun bizni tanlashadi',
    serviceCatalog: 'Xizmatlar katalogi',
    popularServices: 'Mashhur xizmatlar',
    ourMasters: 'Bizning ustalar',
    processTitle: 'Xizmat qanday kechadi',
    reviewsTitle: 'Mijozlar fikrlari',
    galleryTitle: 'Ishlar galereyasi',
    contactsTitle: 'Kontaktlar',
    schedule: 'Ish vaqti',
    hotelAddress: 'Lenin ko’chasi 28, Toshkent',
    callUs: 'Qo’ng’iroq qiling',
    emailUs: 'Xat yozing',
    topLabel: 'Professional servis',
    allServices: 'Barcha xizmatlar',
    clientDashboard: 'Dashboard',
    clientVehicles: 'Mening mashinalarim',
    clientAppointments: 'Mening yozuvlarim',
    clientOrders: 'Mening buyurtmalarim',
    clientHistory: 'Xizmat tarixi',
    clientFinance: 'Moliya',
    clientProfile: 'Profil',
    adminDashboard: 'Dashboard',
    adminOrders: 'Buyurtmalar',
    adminKanban: 'Kanban',
    adminClients: 'Mijozlar',
    adminVehicles: 'Mashinalar',
    adminServices: 'Xizmatlar',
    quickBooking: 'Tez yozilish',
    totalOrders: 'Buyurtmalar',
    newRequests: 'Yangi arizalar',
    carsInRepair: 'Ta’mirda',
    readyCars: 'Tayyor',
    clientsCount: 'Mijozlar',
    workersCount: 'Xodimlar',
    revenueDay: 'Bugungi daromad',
    revenueMonth: 'Oylik daromad',
    expenses: 'Xarajatlar',
    netProfit: 'Sof foyda',
    target: 'Kelishuv',
    noData: 'Ma’lumot yo’q',
    dashboard: 'Asosiy',
    search: 'Qidiruv',
    status: 'Holat',
    date: 'Sana',
    master: 'Usta',
    save: 'Saqlash',
    close: 'Yopish',
    add: 'Qo’shish',
    edit: 'Tahrirlash',
    delete: 'O’chirish',
    cancel: 'Bekor qilish',
    monday: 'Du-Jum',
    weekend: 'Shan-Biz',
    appointment: 'Yozuv',
    service: 'Xizmat',
    car: 'Avtomobil',
    time: 'Vaqt',
    phone: 'Telefon',
    comment: 'Izoh',
    fillRequired: 'Majburiy maydonlarni to’ldiring',
    saved: 'Saqlandi',
    added: 'Qo’shildi',
    deleted: 'O’chirildi',
    slotBusy: 'Bu vaqt band',
    all: 'Hammasi',
    new: 'Yangi',
    diagnosis: 'Diagnostika',
    awaitingApproval: 'Tasdiq kutmoqda',
    awaitingParts: 'Ehtiyot qismlar kutmoqda',
    repair: 'Ta’mirda',
    qualityCheck: 'Sifat nazorati',
    ready: 'Topshirishga tayyor',
    completed: 'Yakunlangan',
    openCard: 'Kartani ochish',
    recentOrders: 'So’nggi buyurtmalar',
    title: 'Nomi',
    price: 'Narxi',
    duration: 'Davomiyligi',
    photo: 'Rasm',
    toClientPortal: 'Mijozlar kabineti',
    profile: 'Profil',
    language: 'Til',
    welcome: 'Xush kelibsiz',
    myVehicles: 'Mening mashinalarim',
    upcoming: 'Yaqin yozuvlar',
    historyVisits: 'Xizmat tarixi',
    financeSummary: 'Moliya',
    notifications: 'Bildirishnomalar',
    form: 'Forma',
    code: 'Kod',
    details: 'Tafsilotlar',
    summary: 'Umumiy',
    team: 'Jamoa',
    yes: 'Ha',
    no: 'Yo’q',
    loading: 'Yuklanmoqda',
    learnMore: 'Batafsil',
    contact: 'Kontaktlar',
    calendar: 'Kalendar',
    slot: 'Sotish',
    assignedMaster: 'Ustaxona',
  },
  uzCyr: {
    brand: 'AutoService',
    home: 'Асосий',
    services: 'Хизматлар',
    clientPortal: 'Мижоз кабинати',
    adminPanel: 'CRM',
    bookNow: 'Онлайн ёзиш',
    crmAccess: 'Admin panel',
    menuHome: 'Асосий',
    menuServices: 'Хизматлар',
    menuContact: 'Контактлар',
    heroTitle: 'Автосервис, у сизнинг машинагиз ҳақида диққат билан қараб чиқади.',
    heroSubtitle:
      'Диагностика, таъмирлаш, техник хизмат кўрсатиш ва буюртмаларни бошқариш бир тизим ичида.',
    advantageTitle: 'Нима учун бизларни танлайдилар',
    serviceCatalog: 'Хизматлар каталоги',
    popularServices: 'Машхур хизматлар',
    ourMasters: 'Бизнинг усталар',
    processTitle: 'Хизмат қандай ўтади',
    reviewsTitle: 'Мижозлар фикрлари',
    galleryTitle: 'Ишлар галереяси',
    contactsTitle: 'Контактлар',
    schedule: 'Иш вақтлари',
    hotelAddress: 'Ленин кўчаси 28, Тошкент',
    callUs: 'Қўнғироқ қилинг',
    emailUs: 'Хат ёзинг',
    topLabel: 'Professional servis',
    allServices: 'Барча хизматлар',
    clientDashboard: 'Dashboard',
    clientVehicles: 'Менинг машинамларим',
    clientAppointments: 'Менинг ёзувларим',
    clientOrders: 'Менинг буюртмаларим',
    clientHistory: 'Хизмат тарихи',
    clientFinance: 'Молия',
    clientProfile: 'Профил',
    adminDashboard: 'Dashboard',
    adminOrders: 'Буюртмалар',
    adminKanban: 'Kanban',
    adminClients: 'Мижозлар',
    adminVehicles: 'Машиналар',
    adminServices: 'Хизматлар',
    quickBooking: 'Тез ёзиш',
    totalOrders: 'Буюртмалар',
    newRequests: 'Янги аризалар',
    carsInRepair: 'Таъмирда',
    readyCars: 'Тайёр',
    clientsCount: 'Мижозлар',
    workersCount: 'Ходимлар',
    revenueDay: 'Бугунги даромад',
    revenueMonth: 'Ойлик даромад',
    expenses: 'Харажатлар',
    netProfit: 'Соф фойда',
    target: 'Келишув',
    noData: 'Маълумот йўқ',
    dashboard: 'Асосий',
    search: 'Қидирув',
    status: 'Ҳолат',
    date: 'Сана',
    master: 'Уста',
    save: 'Сақлаш',
    close: 'Ёпиш',
    add: 'Қўшиш',
    edit: 'Таҳрирлаш',
    delete: 'Ўчириш',
    cancel: 'Бекор қилиш',
    monday: 'Пн-Жум',
    weekend: 'Шанба-Якш',
    appointment: 'Ёзув',
    service: 'Хизмат',
    car: 'Автомобил',
    time: 'Вақт',
    phone: 'Телефон',
    comment: 'Изоҳ',
    fillRequired: 'Мажбурий майдонларни тўлдиринг',
    saved: 'Сақланди',
    added: 'Қўшилди',
    deleted: 'Ўчирилди',
    slotBusy: 'Бу вақт банд',
    all: 'Ҳаммаси',
    new: 'Янги',
    diagnosis: 'Диагностика',
    awaitingApproval: 'Тасдиқ кутиб',
    awaitingParts: 'Эҳтиёт қисмлар кутиб',
    repair: 'Таъмирда',
    qualityCheck: 'Сифат назорати',
    ready: 'Топширишга тайёр',
    completed: 'Якунланган',
    openCard: 'Картани очиш',
    recentOrders: 'Сўнгги буюртмалар',
    title: 'Номи',
    price: 'Нархи',
    duration: 'Давомийлиги',
    photo: 'Расм',
    toClientPortal: 'Мижозлар кабинети',
    profile: 'Профил',
    language: 'Тил',
    welcome: 'Хуш келибсиз',
    myVehicles: 'Менинг машинамларим',
    upcoming: 'Яқин ёзувлар',
    historyVisits: 'Хизмат тарихи',
    financeSummary: 'Молия',
    notifications: 'Билдиришномалар',
    form: 'Форма',
    code: 'Код',
    details: 'Тафсилотлар',
    summary: 'Умумий',
    team: 'Жамоа',
    yes: 'Ҳа',
    no: 'Йўқ',
    loading: 'Юкланмоқда',
    learnMore: 'Батафсил',
    contact: 'Контактлар',
    calendar: 'Календар',
    slot: 'Слот',
    assignedMaster: 'Уста'
  }
};

const dynamicData = {
  features: [
    {
      title: { ru: 'Проверка и диагностика', en: 'Inspection and diagnostics', uzLat: 'Tekshirish va diagnostika', uzCyr: 'Текшириш ва диагностика' },
      description: {
        ru: 'Современная электронная диагностика и обнаружение скрытых проблем до начала ремонта.',
        en: 'Modern electronic diagnostics and hidden fault detection before the repair starts.',
        uzLat: 'Zamonaviy elektron diagnostika va ta’mirdan oldin sirli nosozliklarni aniqlash.',
        uzCyr: 'Замонавий электрон диагностика ва таъмирдан олдин сирли носозликларни аниқлаш.'
      }
    },
    {
      title: { ru: 'Прозрачные цены', en: 'Transparent pricing', uzLat: 'Shaffof narxlar', uzCyr: 'Шаффоф нархлар' },
      description: {
        ru: 'Мы согласуем стоимость и этапы работ до начала ремонта, чтобы клиент всегда был в курсе.',
        en: 'We confirm the cost and work stages before the repair, so clients stay informed.',
        uzLat: 'Ta’mir boshlanishidan oldin xarajat va ish bosqichlari kelishilib olinadi.',
        uzCyr: 'Таъмир бошланишидан олдин харажат ва иш босқичлари келишиб олинади.'
      }
    },
    {
      title: { ru: 'Гарантия качества', en: 'Quality guarantee', uzLat: 'Sifat kafolati', uzCyr: 'Сифат кафолати' },
      description: {
        ru: 'После ремонта выполняется контроль качества, настройка и финальная проверка автомобиля.',
        en: 'After service, we run a quality control check and the final vehicle inspection.',
        uzLat: 'Ta’mirdan keyin sifat nazorati va yakuniy tekshirish olib boriladi.',
        uzCyr: 'Таъмирдан кейин сифат назорати ва якуний текшириш олиб борилади.'
      }
    }
  ],
  masters: [
    {
      name: 'Андрей Карпов',
      role: { ru: 'Мастер по диагностике', en: 'Diagnostics specialist', uzLat: 'Diagnostika ustasi', uzCyr: 'Диагностика устаси' },
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Олег Салимов',
      role: { ru: 'Мастер по двигателям', en: 'Engine technician', uzLat: 'Dvigatel ustasi', uzCyr: 'Двигател устаси' },
      photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Тимур Набиев',
      role: { ru: 'Специалист по ходовой', en: 'Chassis specialist', uzLat: 'Xodoviy ustasi', uzCyr: 'Ходовий устаси' },
      photo: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Дмитрий Сорокин',
      role: { ru: 'Специалист по кузову', en: 'Bodywork specialist', uzLat: 'Kuzov ustasi', uzCyr: 'Кузов устаси' },
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80'
    }
  ],
  process: [
    {
      title: { ru: 'Приём автомобиля', en: 'Vehicle intake', uzLat: 'Mashina qabul qilish', uzCyr: 'Машина қабул қилиш' },
      description: {
        ru: 'Осмотр, фиксация повреждений и проверка состояния перед ремонтом.',
        en: 'Inspection, damage recording, and condition check before the repair.',
        uzLat: 'Tekshiruv, shikastlarni qayd etish va ta’mirdan oldin holatini tekshirish.',
        uzCyr: 'Текширув, шикастларни қайд этиш ва таъмирдан олдин ҳолатини текшириш.'
      }
    },
    {
      title: { ru: 'Диагностика', en: 'Diagnosis', uzLat: 'Diagnostika', uzCyr: 'Диагностика' },
      description: {
        ru: 'Проверка систем, электроники и узлов машины на предмет неисправностей.',
        en: 'Testing of systems, electronics, and vehicle components for faults.',
        uzLat: 'Tizim, elektronika va uzellar tekshiruvi.',
        uzCyr: 'Тизим, электроника ва узеллар текшируви.'
      }
    },
    {
      title: { ru: 'Согласование', en: 'Approval', uzLat: 'Kelishuv', uzCyr: 'Келишув' },
      description: {
        ru: 'Команда объясняет диагноз, предлагает план работы и стоимость.',
        en: 'The team explains the diagnosis and suggests the work plan and cost.',
        uzLat: 'Jamoa tashxisni tushuntiradi va ishlash rejasini tanlaydi.',
        uzCyr: 'Жамоа ташхисни тушунтиради ва ишлаш режасини танлайди.'
      }
    },
    {
      title: { ru: 'Готовность к выдаче', en: 'Ready for handover', uzLat: 'Topshirishga tayyor', uzCyr: 'Топширишга тайёр' },
      description: {
        ru: 'Финальная проверка, оплата и передача клиента с отчётом по работе.',
        en: 'Final check, payment, and handover with a repair summary.',
        uzLat: 'Yakuniy tekshiruv, to’lov va ishlash hisobotiga qo’yilgan maqola.',
        uzCyr: 'Якуний текширув, тўлов ва ишлаш ҳисоботига қўйилган мақола.'
      }
    }
  ],
  reviews: [
    {
      author: 'Игорь В.',
      text: {
        ru: 'Сервис очень удобный: быстро записался, заранее получил рекомендации и забрал машину в срок.',
        en: 'The service is very convenient: I booked quickly, got recommendations upfront, and picked up the car on time.',
        uzLat: 'Servis juda qulay: tez yozildi, oldindan tavsiyalar oldi va mashinani vaqti bilan oldi.',
        uzCyr: 'Сервис жуда қулай: тез ёзилди, олдиндан тавсиялар олди ва машинани вактли олди.'
      }
    },
    {
      author: 'Анна С.',
      text: {
        ru: 'Понравилась прозрачность стоимости, качественный ремонт и внимательное общение staff.',
        en: 'I liked the transparent pricing, repairs quality, and attentive communication with staff.',
        uzLat: 'Narxlarning shafofiga, sifatli ta’mirga va xodimlar bilan diqqatli muloqotga yoqtirganman.',
        uzCyr: 'Нархларнинг шаффофлигидан, сифатли таъмирдан ва ходимлар билан диққатли мулоқотдан манфаатландим.'
      }
    },
    {
      author: 'Фархад К.',
      text: {
        ru: 'Отремонтировали расходники и подвеску без задержек. Всё объяснили и дали рекомендации.',
        en: 'They repaired the suspension and consumables without delay. Everything was explained clearly.',
        uzLat: 'Hamda suspenziya va sarflanadigan qismlar tez ta’mirlandi. Hammasi aniq tushuntirildi.',
        uzCyr: 'Ҳамда суспензия ва сарфланадиган қисмлар тез таъмирланди. Ҳаммаси аниқ тушунтирилди.'
      }
    }
  ],
  gallery: [
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80'
  ]
};

function createDefaultData() {
  const now = new Date();
  const dateOffset = (days) => {
    const d = new Date(now);
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  };

  const oneWeekLater = dateOffset(7);
  const twoDaysLater = dateOffset(2);

  const services = [
    {
      id: 'svc-1',
      name: { ru: 'Компьютерная диагностика', en: 'Computer diagnostics', uzLat: 'Kompyuter diagnostikasi', uzCyr: 'Компьютер диагностикаси' },
      description: {
        ru: 'Проверка всех систем автомобиля и поиск неисправностей по кодам и параметрам.',
        en: 'Checking all vehicle systems and searching for faults using codes and parameters.',
        uzLat: 'Avtomobilning barcha tizimlarini tekshirish va kodlar orqali nosozliklarni aniqlash.',
        uzCyr: 'Автомобилнинг барча тизимларини текшириш ва кодлар орқали носозликларни аниқлаш.'
      },
      price: 2700,
      duration: '40-60 min',
      image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'svc-2',
      name: { ru: 'Замена масла', en: 'Oil change', uzLat: 'Yog’ almashtirish', uzCyr: 'Йоғ алмаштириш' },
      description: {
        ru: 'Сервисное обслуживание двигателя с заменой масла и фильтра по стандарту производителя.',
        en: 'Engine maintenance with oil and filter replacement according to manufacturer standards.',
        uzLat: 'Motorni texnik xizmat ko’rsatish, yog’ va filtrni almashtirish.',
        uzCyr: 'Моторни техник хизмат кўрсатиш, ёғ ва фильтрни алмаштириш.'
      },
      price: 3200,
      duration: '1-2 h',
      image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'svc-3',
      name: { ru: 'Ремонт двигателя', en: 'Engine repair', uzLat: 'Dvigatel ta’miri', uzCyr: 'Двигател таъмири' },
      description: {
        ru: 'Диагностика и восстановление работы двигателя, включая устранение шумов и утечек.',
        en: 'Diagnosis and restoration of engine operation, including noise and leak corrections.',
        uzLat: 'Dvigatel ishlashini tiklash, shovqin va oqishlarni bartaraf etish.',
        uzCyr: 'Двигател ишлашини тиклаш, шовқин ва оқишларни бартараф этиш.'
      },
      price: 15000,
      duration: '6-12 h',
      image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'svc-4',
      name: { ru: 'Ремонт коробки передач', en: 'Transmission repair', uzLat: 'Uzatish qutisi ta’miri', uzCyr: 'Уттиш қутиси таъмири' },
      description: {
        ru: 'Проверка, ремонт и настройка механической, автоматической и роботизированной коробки.',
        en: 'Inspection, repair, and tuning of manual, automatic, and robotic transmissions.',
        uzLat: 'Mexanik, avtomat va robot uzatish qutisining tekshiruvi va ta’miri.',
        uzCyr: 'Механик, автомат ва робот ўтказиш қутисининг текшируви ва таъмири.'
      },
      price: 18000,
      duration: '4-8 h',
      image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'svc-5',
      name: { ru: 'Ремонт ходовой части', en: 'Suspension repair', uzLat: 'Xodoviy ta’miri', uzCyr: 'Ходовий таъмири' },
      description: {
        ru: 'Ремонт подвески, стоек, амортизаторов, рулевых механизмов и рычагов.',
        en: 'Repair of the suspension, struts, dampers, steering mechanisms, and arms.',
        uzLat: 'Suspenziya, amortizatorlar va rul ustunlarining ta’miri.',
        uzCyr: 'Суспензия, амортизаторлар ва рул устунларининг таъмири.'
      },
      price: 9000,
      duration: '3-6 h',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'svc-6',
      name: { ru: 'Ремонт тормозной системы', en: 'Brake system repair', uzLat: 'Tormoz tizimi ta’miri', uzCyr: 'Тормоз тизими таъмири' },
      description: {
        ru: 'Замена тормозных колодок, дисков, шлангов, жидкости и диагностика ABS.',
        en: 'Replacement of brake pads, discs, hoses, fluids, and ABS diagnostics.',
        uzLat: 'Tormoz poyabzal, disklar, shlanglar va ABS diagnostikasi.',
        uzCyr: 'Тормоз пойабзал, дисклар, шланглар ва ABS диагностикаси.'
      },
      price: 7000,
      duration: '2-4 h',
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'svc-7',
      name: { ru: 'Шиномонтаж', en: 'Tire fitting', uzLat: 'Shina montaji', uzCyr: 'Шина монтажи' },
      description: {
        ru: 'Шиномонтаж, балансировка колес, ремонт проколов и сезонная замена шин.',
        en: 'Tire fitting, wheel balancing, puncture repair, and seasonal tire changes.',
        uzLat: 'Shina o’rnatish, g’ildirak balansirovka, teshiklarni ta’mirlash.',
        uzCyr: 'Шина ўрнатиш, ғилдирак балансировка, тешикларни таъмирлаш.'
      },
      price: 2600,
      duration: '1-2 h',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'svc-8',
      name: { ru: 'Развал-схождение', en: 'Wheel alignment', uzLat: 'Rulon tekislanishi', uzCyr: 'Рулон текисланиши' },
      description: {
        ru: 'Точная настройка углов установки колес для безопасности и равномерного износа.',
        en: 'Precise wheel alignment for safety and even tire wear.',
        uzLat: 'G’ildirak burchaklarini aniq sozlash, xavfsizlik va bir xil eskirish uchun.',
        uzCyr: 'Ғилдирак бурчакларини аниқ созлаш, хавфсизлик ва бир хил эскириш учун.'
      },
      price: 3500,
      duration: '1-2 h',
      image: 'https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'svc-9',
      name: { ru: 'Автоэлектрика', en: 'Auto electrics', uzLat: 'Avtoelektrika', uzCyr: 'Автоэлектрика' },
      description: {
        ru: 'Поиск и устранение неисправностей в проводке, бортовой сети и электроприводах.',
        en: 'Finding and fixing electrical issues in wiring, onboard systems, and drives.',
        uzLat: 'Elektr simlari, elektr tarmog’i va mexanizmlardagi nosozliklar.',
        uzCyr: 'Электр симлари, электр тармоғи ва механизмлардоги носозликлар.'
      },
      price: 4200,
      duration: '2-4 h',
      image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'svc-10',
      name: { ru: 'Кондиционер', en: 'Air conditioning', uzLat: 'Konditsioner', uzCyr: 'Кондиционер' },
      description: {
        ru: 'Диагностика, заправка, ремонт климатической системы и контроля влажности.',
        en: 'Diagnosis, refill, repair, and climate control maintenance for the AC system.',
        uzLat: 'Konditsioner diagnostikasi, zaryadlash va ta’miri.',
        uzCyr: 'Кондиционер диагностикаси, зарядлаш ва таъмири.'
      },
      price: 6500,
      duration: '2-3 h',
      image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'svc-11',
      name: { ru: 'Кузовной ремонт', en: 'Bodywork', uzLat: 'Kuzov ta’miri', uzCyr: 'Кузов таъмири' },
      description: {
        ru: 'Восстановление геометрии, устранение вмятин и восстановление кузовных элементов.',
        en: 'Restoring body geometry, removing dents, and repairing body panels.',
        uzLat: 'Kuzov geometriyasini tiklash, chuqurchalarni yo’q qilish.',
        uzCyr: 'Кузов геометриясини тиклаш, чуқурчаларни йўқ қилиш.'
      },
      price: 12000,
      duration: '5-10 h',
      image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'svc-12',
      name: { ru: 'Покраска', en: 'Painting', uzLat: 'Bo’yash', uzCyr: 'Бўяштириш' },
      description: {
        ru: 'Подбор цвета, подготовка поверхности и нанесение качественного лакокрасочного покрытия.',
        en: 'Colour matching, surface preparation, and high-quality paint application.',
        uzLat: 'Rang tanlash, sirtni tayyorlash va sifatli bo’yash.',
        uzCyr: 'Ранг танлаш, сиртни тайёрлаш ва сифатли бўяштириш.'
      },
      price: 16000,
      duration: '4-8 h',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'svc-13',
      name: { ru: 'Замена фильтров', en: 'Filter replacement', uzLat: 'Filtr almashtirish', uzCyr: 'Филтр алмаштириш' },
      description: {
        ru: 'Замена воздушных, масляных и салонных фильтров в соответствии с регламентом.',
        en: 'Replacement of air, oil, and cabin filters according to service intervals.',
        uzLat: 'Havo, yog’ va salon filtrlari almashtirish.',
        uzCyr: 'Ҳаво, ёғ ва салон фильтрларини алмаштириш.'
      },
      price: 1800,
      duration: '30-60 min',
      image: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=800&q=80'
    }
  ];

  const clients = [
    {
      id: 'cl-1',
      name: 'Алексей Петров',
      phone: '+7 (900) 123-45-67',
      email: 'alex@example.com',
      lang: 'ru',
      notes: 'Постоянный клиент'
    },
    {
      id: 'cl-2',
      name: 'Мирзабек Ибрагимов',
      phone: '+998 90 123 45 67',
      email: 'mirza@example.com',
      lang: 'uzLat',
      notes: 'Вторая машина на сервис'
    }
  ];

  const vehicles = [
    {
      id: 'veh-1',
      clientId: 'cl-1',
      brand: 'Toyota',
      model: 'Camry',
      year: 2019,
      plate: 'A123BC77',
      vin: 'JT2BG22K5W0XXXXXX',
      mileage: 78120,
      photo: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'veh-2',
      clientId: 'cl-2',
      brand: 'Hyundai',
      model: 'Elantra',
      year: 2021,
      plate: 'U456DF99',
      vin: 'KMHDU4AE8MUXXXXXX',
      mileage: 48210,
      photo: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80'
    }
  ];

  const appointments = [
    {
      id: 'ap-1',
      clientId: 'cl-1',
      serviceId: 'svc-1',
      vehicleId: 'veh-1',
      date: twoDaysLater,
      time: '10:00',
      status: 'new',
      comment: 'Проверить ошибки двигателя',
      assignMaster: 'Андрей Карпов'
    },
    {
      id: 'ap-2',
      clientId: 'cl-2',
      serviceId: 'svc-7',
      vehicleId: 'veh-2',
      date: oneWeekLater,
      time: '12:30',
      status: 'scheduled',
      comment: 'Обновить летнюю резину',
      assignMaster: 'Тимур Набиев'
    }
  ];

  const orders = [
    {
      id: 'ord-1',
      clientId: 'cl-1',
      vehicleId: 'veh-1',
      number: 'AS-2048',
      serviceIds: ['svc-1'],
      parts: ['Свечи', 'Комплект ремней'],
      total: 12800,
      status: 'repair',
      paymentStatus: 'paid',
      createdAt: dateOffset(-2),
      expectedDate: dateOffset(1),
      owner: 'Алексей Петров',
      assignedMaster: 'Андрей Карпов',
      notes: 'Проверка двигателя и замена ремня'
    },
    {
      id: 'ord-2',
      clientId: 'cl-2',
      vehicleId: 'veh-2',
      number: 'AS-2049',
      serviceIds: ['svc-6', 'svc-8'],
      parts: ['Тормозной комплект'],
      total: 15000,
      status: 'awaitingParts',
      paymentStatus: 'pending',
      createdAt: dateOffset(-5),
      expectedDate: dateOffset(4),
      owner: 'Мирзабек Ибрагимов',
      assignedMaster: 'Дмитрий Сорокин',
      notes: 'Заменить тормозные колодки и провести проверку подвески'
    },
    {
      id: 'ord-3',
      clientId: 'cl-1',
      vehicleId: 'veh-1',
      number: 'AS-2050',
      serviceIds: ['svc-2'],
      parts: ['Масляный фильтр'],
      total: 4300,
      status: 'ready',
      paymentStatus: 'paid',
      createdAt: dateOffset(-10),
      expectedDate: dateOffset(-1),
      owner: 'Алексей Петров',
      assignedMaster: 'Олег Салимов',
      notes: 'Плановое ТО и замена масла'
    }
  ];

  const invoices = [
    {
      id: 'inv-1',
      orderId: 'ord-1',
      clientId: 'cl-1',
      amount: 12800,
      partsCost: 4200,
      serviceCost: 8600,
      status: 'paid',
      issuedAt: dateOffset(-2)
    },
    {
      id: 'inv-2',
      orderId: 'ord-2',
      clientId: 'cl-2',
      amount: 15000,
      partsCost: 6000,
      serviceCost: 9000,
      status: 'pending',
      issuedAt: dateOffset(-5)
    },
    {
      id: 'inv-3',
      orderId: 'ord-3',
      clientId: 'cl-1',
      amount: 4300,
      partsCost: 900,
      serviceCost: 3400,
      status: 'paid',
      issuedAt: dateOffset(-10)
    }
  ];

  const users = [
    {
      id: 'user-admin',
      login: 'admin',
      password: 'admin123',
      role: 'admin',
      name: 'Администратор'
    },
    {
      id: 'user-client',
      login: 'client',
      password: 'client123',
      role: 'client',
      clientId: 'cl-1',
      name: 'Алексей Петров'
    }
  ];

  return { services, clients, vehicles, appointments, orders, invoices, users };
}

function getStateFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const initial = createDefaultData();
    return {
      lang: 'ru',
      view: 'home',
      clientTab: 'dashboard',
      adminTab: 'dashboard',
      pendingServiceId: '',
      authRole: 'guest',
      currentUserId: null,
      authScreen: null,
      data: initial
    };
  }

  try {
    const parsed = JSON.parse(raw);
    return {
      lang: parsed.lang || 'ru',
      view: parsed.view || 'home',
      clientTab: parsed.clientTab || 'dashboard',
      adminTab: parsed.adminTab || 'dashboard',
      pendingServiceId: parsed.pendingServiceId || '',
      authRole: parsed.authRole || 'guest',
      currentUserId: parsed.currentUserId || null,
      authScreen: parsed.authScreen || null,
      data: parsed.data || createDefaultData()
    };
  } catch (error) {
    return {
      lang: 'ru',
      view: 'home',
      clientTab: 'dashboard',
      adminTab: 'dashboard',
      pendingServiceId: '',
      authRole: 'guest',
      currentUserId: null,
      authScreen: null,
      data: createDefaultData()
    };
  }
}

const state = getStateFromStorage();

function saveState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      lang: state.lang,
      view: state.view,
      clientTab: state.clientTab,
      adminTab: state.adminTab,
      pendingServiceId: state.pendingServiceId,
      authRole: state.authRole,
      currentUserId: state.currentUserId,
      authScreen: state.authScreen,
      data: state.data
    })
  );
  persistToIndexedDB();
}

function persistToIndexedDB() {
  if (!window.indexedDB) {
    return;
  }

  const request = indexedDB.open(DB_NAME, DB_VERSION);
  request.onupgradeneeded = () => {
    const db = request.result;
    if (!db.objectStoreNames.contains('autoservice')) {
      db.createObjectStore('autoservice', { keyPath: 'id' });
    }
  };

  request.onsuccess = () => {
    const db = request.result;
    const tx = db.transaction('autoservice', 'readwrite');
    const store = tx.objectStore('autoservice');
    const payload = [
      { id: 'services', value: state.data.services },
      { id: 'clients', value: state.data.clients },
      { id: 'vehicles', value: state.data.vehicles },
      { id: 'appointments', value: state.data.appointments },
      { id: 'orders', value: state.data.orders },
      { id: 'invoices', value: state.data.invoices }
    ];

    payload.forEach((row) => store.put(row));
  };
}

function t(key) {
  const language = translationMap[state.lang] || translationMap.ru;
  return language[key] || translationMap.ru[key] || key;
}

function getLocalized(value) {
  if (!value || typeof value !== 'object') {
    return value || '';
  }
  return value[state.lang] || value.ru || '';
}

function formatCurrency(value) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(value);
}

function readService(serviceId) {
  return state.data.services.find((item) => item.id === serviceId) || null;
}

function readVehicle(vehicleId) {
  return state.data.vehicles.find((item) => item.id === vehicleId) || null;
}

function readClient(clientId) {
  return state.data.clients.find((item) => item.id === clientId) || null;
}

function getCurrentUser() {
  if (!state.currentUserId) return null;
  return state.data.users.find((user) => user.id === state.currentUserId) || null;
}

function getCurrentClient() {
  const currentUser = getCurrentUser();
  if (state.authRole === 'client' && currentUser?.clientId) {
    return readClient(currentUser.clientId) || state.data.clients[0] || null;
  }
  return state.data.clients[0] || null;
}

function getVehicleByClient(clientId) {
  return state.data.vehicles.filter((item) => item.clientId === clientId);
}

function getOrderStages() {
  return [
    'new',
    'diagnosis',
    'awaitingApproval',
    'awaitingParts',
    'repair',
    'qualityCheck',
    'ready',
    'completed'
  ];
}

function getStatusLabel(status) {
  const labels = {
    new: t('new'),
    diagnosis: t('diagnosis'),
    awaitingApproval: t('awaitingApproval'),
    awaitingParts: t('awaitingParts'),
    repair: t('repair'),
    qualityCheck: t('qualityCheck'),
    ready: t('ready'),
    completed: t('completed')
  };
  return labels[status] || status;
}

function getOrderStageIndex(status) {
  return getOrderStages().indexOf(status);
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(() => toast.classList.remove('show'), 2200);
}

function renderAuthScreen(role) {
  return `
    <div class="container auth-shell">
      <div class="auth-card">
        <div class="auth-header">
          <span class="eyebrow">${role === 'admin' ? 'Admin CRM' : 'Client portal'}</span>
          <h2>${role === 'admin' ? 'Вход в админ-панель' : 'Вход в личный кабинет'}</h2>
        </div>
        <form class="auth-form" data-form="auth-form" data-role="${role}">
          <div class="field">
            <label>Login</label>
            <input name="login" placeholder="${role === 'admin' ? 'admin' : 'client'}" required />
          </div>
          <div class="field">
            <label>Password</label>
            <input name="password" type="password" placeholder="••••••••" required />
          </div>
          <div class="auth-actions">
            <button type="button" class="outline-btn" data-action="close-auth">Назад</button>
            <button type="submit" class="action-btn">Войти</button>
          </div>
        </form>
        <div class="auth-credentials">
          <strong>Demo accounts</strong>
          <div>Client: client / client123</div>
          <div>Admin: admin / admin123</div>
        </div>
      </div>
    </div>
  `;
}

function renderApp() {
  const app = document.getElementById('app');
  const activeView = state.authScreen ? 'auth' : state.view;
  document.body.className = activeView === 'admin' ? 'theme-admin' : 'theme-client';
  app.innerHTML = `
    <header class="topbar">
      <div class="container topbar-inner">
        <div class="brand">
          <div class="brand-mark">A</div>
          <span>${t('brand')}</span>
        </div>
        <nav class="main-menu" aria-label="Main menu">
          <button data-action="set-view" data-view="home">${t('menuHome')}</button>
          <button data-action="scroll-services">${t('menuServices')}</button>
          <button data-action="open-client">${t('clientPortal')}</button>
          <button data-action="set-view" data-view="admin">${t('adminPanel')}</button>
        </nav>
        <div class="header-actions">
          <div class="lang-picker" aria-label="Language switcher">
            <button class="${state.lang === 'ru' ? 'active' : ''}" data-action="switch-lang" data-lang="ru">RU</button>
            <button class="${state.lang === 'en' ? 'active' : ''}" data-action="switch-lang" data-lang="en">EN</button>
            <button class="${state.lang === 'uzLat' ? 'active' : ''}" data-action="switch-lang" data-lang="uzLat">UZ</button>
            <button class="${state.lang === 'uzCyr' ? 'active' : ''}" data-action="switch-lang" data-lang="uzCyr">ЎЗ</button>
          </div>
          ${state.authRole === 'guest'
            ? `<button class="outline-btn" data-action="open-login-client">Войти</button>`
            : `<button class="small-btn" data-action="logout">Выйти</button>`}
          <button class="action-btn" data-action="open-booking">${t('bookNow')}</button>
        </div>
      </div>
    </header>

    <main class="page-shell">
      ${state.authScreen ? renderAuthScreen(state.authScreen) : activeView === 'home' ? renderHomePage() : activeView === 'client' ? renderClientPage() : renderAdminPage()}
    </main>

    <div id="toast" class="toast"></div>
  `;
}

function renderHomePage() {
  const services = state.data.services.slice(0, 6);
  const features = dynamicData.features;
  const masters = dynamicData.masters;
  const process = dynamicData.process;
  const reviews = dynamicData.reviews;
  const gallery = dynamicData.gallery;

  return `
    <div class="container">
      <section class="hero">
        <div class="hero-copy">
          <span class="eyebrow">${t('topLabel')}</span>
          <h1>${t('heroTitle')}</h1>
          <p>${t('heroSubtitle')}</p>
          <div class="hero-actions">
            <button class="action-btn" data-action="open-booking">${t('bookNow')}</button>
            <button class="outline-btn" data-action="set-view" data-view="admin">${t('crmAccess')}</button>
          </div>
          <div class="hero-stats">
            <div class="stat-card">
              <strong>12+</strong>
              <span>${t('serviceCatalog')}</span>
            </div>
            <div class="stat-card">
              <strong>4.9</strong>
              <span>Google rating</span>
            </div>
            <div class="stat-card">
              <strong>24/7</strong>
              <span>${t('schedule')}</span>
            </div>
          </div>
        </div>
        <div class="hero-visual">
          <div class="hero-image" style="background-image: url('https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1200&q=80');"></div>
          <div class="hero-badge">
            <strong>4.9/5</strong>
            <span>${t('reviewsTitle')}</span>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2>${t('advantageTitle')}</h2>
        </div>
        <div class="card-grid three">
          ${features
            .map(
              (feature) => `
                <article class="feature-card">
                  <h3>${getLocalized(feature.title)}</h3>
                  <p>${getLocalized(feature.description)}</p>
                </article>
              `
            )
            .join('')}
        </div>
      </section>

      <section class="section" id="services-section">
        <div class="section-head">
          <div>
            <h2>${t('popularServices')}</h2>
          </div>
          <button class="small-btn" data-action="open-client">${t('allServices')}</button>
        </div>
        <div class="card-grid three">
          ${services
            .map(
              (service) => `
                <article class="service-card">
                  <div class="service-image" style="background-image: url('${service.image}')"></div>
                  <div class="service-meta">
                    <h3>${getLocalized(service.name)}</h3>
                    <p>${getLocalized(service.description)}</p>
                    <div class="price-row">
                      <span class="tag">${service.duration}</span>
                      <span class="inline-price">${formatCurrency(service.price)}</span>
                    </div>
                    <div class="service-actions">
                      <button class="action-btn" data-action="open-booking" data-service-id="${service.id}">${t('bookNow')}</button>
                    </div>
                  </div>
                </article>
              `
            )
            .join('')}
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2>${t('ourMasters')}</h2>
        </div>
        <div class="card-grid four">
          ${masters
            .map(
              (master) => `
                <article class="master-card">
                  <div class="master-photo" style="background-image: url('${master.photo}')"></div>
                  <div class="master-body">
                    <h3>${master.name}</h3>
                    <div class="master-meta">
                      <span>${getLocalized(master.role)}</span>
                    </div>
                  </div>
                </article>
              `
            )
            .join('')}
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2>${t('processTitle')}</h2>
        </div>
        <div class="card-grid four">
          ${process
            .map(
              (item, index) => `
                <article class="process-item">
                  <strong>${index + 1}</strong>
                  <h3>${getLocalized(item.title)}</h3>
                  <p>${getLocalized(item.description)}</p>
                </article>
              `
            )
            .join('')}
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2>${t('reviewsTitle')}</h2>
        </div>
        <div class="card-grid three">
          ${reviews
            .map(
              (review) => `
                <article class="review-card">
                  <div class="stars">★★★★★</div>
                  <p>“${getLocalized(review.text)}”</p>
                  <h3>${review.author}</h3>
                </article>
              `
            )
            .join('')}
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2>${t('galleryTitle')}</h2>
        </div>
        <div class="gallery-grid">
          ${gallery
            .map(
              (image) => `
                <div class="gallery-card" style="background-image: url('${image}')"></div>
              `
            )
            .join('')}
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2>${t('contactsTitle')}</h2>
        </div>
        <div class="contact-wrap">
          <div class="map-card" style="background-image: url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80');"></div>
          <div class="contact-card">
            <h3>${t('contactsTitle')}</h3>
            <div class="info-list"> 
              <div>
                <strong>${t('schedule')}</strong>
                <p>${t('monday')}: 08:00–19:00<br>${t('weekend')}: 09:00–17:00</p>
              </div>
              <div>
                <strong>${t('hotelAddress')}</strong>
              </div>
              <div>
                <strong>+998 71 200 88 80</strong>
              </div>
              <div>
                <strong>service@autoservice.uz</strong>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderClientPage() {
  const client = getCurrentClient();
  const tabs = [
    { key: 'dashboard', label: t('clientDashboard') },
    { key: 'vehicles', label: t('clientVehicles') },
    { key: 'appointments', label: t('clientAppointments') },
    { key: 'orders', label: t('clientOrders') },
    { key: 'history', label: t('clientHistory') },
    { key: 'finance', label: t('clientFinance') },
    { key: 'profile', label: t('clientProfile') }
  ];

  return `
    <div class="container">
      <div class="workspace-shell">
        <aside class="sidebar">
          <div class="profile-box">
            <strong>${client?.name || 'Client'}</strong>
            <div style="color: var(--muted); margin-top: 6px;">${client?.phone || ''}</div>
          </div>
          <div class="sidebar-section">
            <h4 class="sidebar-title">${t('dashboard')}</h4>
            <nav>
              ${tabs
                .map(
                  (tab) => `
                    <button class="tab-btn ${state.clientTab === tab.key ? 'active' : ''}" data-action="switch-client-tab" data-tab="${tab.key}">
                      ${tab.label}
                    </button>
                  `
                )
                .join('')}
            </nav>
          </div>
        </aside>
        <div class="main-panel">
          ${renderClientTabContent()}
        </div>
      </div>
    </div>
  `;
}

function renderClientTabContent() {
  switch (state.clientTab) {
    case 'vehicles':
      return renderClientVehicles();
    case 'appointments':
      return renderClientAppointments();
    case 'orders':
      return renderClientOrders();
    case 'history':
      return renderClientHistory();
    case 'finance':
      return renderClientFinance();
    case 'profile':
      return renderClientProfile();
    default:
      return renderClientDashboard();
  }
}

function renderClientDashboard() {
  const client = getCurrentClient();
  const vehicles = getVehicleByClient(client.id);
  const recentAppointments = state.data.appointments.filter((item) => item.clientId === client.id).slice(0, 3);
  const orders = state.data.orders.filter((item) => item.clientId === client.id);
  const totalSpent = orders.reduce((sum, order) => sum + Number(order.total || 0), 0);

  return `
    <div class="panel-card">
      <h3>${t('welcome')}, ${client.name}</h3>
      <div class="stat-grid">
        <div class="metric-card">
          <div class="metric-head"><span>${t('myVehicles')}</span></div>
          <strong>${vehicles.length}</strong>
        </div>
        <div class="metric-card">
          <div class="metric-head"><span>${t('clientOrders')}</span></div>
          <strong>${orders.length}</strong>
        </div>
        <div class="metric-card">
          <div class="metric-head"><span>${t('upcoming')}</span></div>
          <strong>${recentAppointments.length}</strong>
        </div>
        <div class="metric-card">
          <div class="metric-head"><span>${t('financeSummary')}</span></div>
          <strong>${formatCurrency(totalSpent)}</strong>
        </div>
      </div>
    </div>

    <div class="card-grid two">
      <div class="panel-card">
        <h3>${t('myVehicles')}</h3>
        ${vehicles.length
          ? vehicles
              .map(
                (vehicle) => `
                  <div class="list-card" style="padding: 14px; margin-top: 12px;">
                    <strong>${vehicle.brand} ${vehicle.model}</strong>
                    <p>${vehicle.year} • ${vehicle.plate} • ${vehicle.mileage} km</p>
                  </div>
                `
              )
              .join('')
          : `<div class="empty-box">${t('noData')}</div>`}
      </div>
      <div class="panel-card">
        <h3>${t('upcoming')}</h3>
        ${recentAppointments.length
          ? recentAppointments
              .map((appointment) => {
                const service = readService(appointment.serviceId);
                return `
                  <div class="list-card" style="padding: 14px; margin-top: 12px;">
                    <strong>${getLocalized(service?.name || {})}</strong>
                    <p>${appointment.date} • ${appointment.time}<br>${appointment.assignMaster}</p>
                  </div>
                `;
              })
              .join('')
          : `<div class="empty-box">${t('noData')}</div>`}
      </div>
    </div>
  `;
}

function renderClientVehicles() {
  const client = getCurrentClient();
  const vehicles = getVehicleByClient(client.id);

  return `
    <div class="panel-card">
      <h3>${t('clientVehicles')}</h3>
      <form id="vehicle-form" data-form="vehicle-form">
        <div class="form-grid">
          <div class="field"><label>${t('title')}</label><input name="brand" placeholder="Toyota" required /></div>
          <div class="field"><label>Model</label><input name="model" placeholder="Camry" required /></div>
          <div class="field"><label>Year</label><input name="year" type="number" min="1990" max="2035" required /></div>
          <div class="field"><label>${t('car')}</label><input name="plate" placeholder="A123BC77" required /></div>
          <div class="field"><label>VIN</label><input name="vin" placeholder="JT2..." required /></div>
          <div class="field"><label>${t('duration')}</label><input name="mileage" type="number" min="0" required /></div>
          <div class="field full"><label>${t('photo')}</label><input name="photo" placeholder="https://..." /></div>
        </div>
        <div class="form-actions"><button type="submit" class="action-btn">${t('add')}</button></div>
      </form>
    </div>

    <div class="panel-card">
      <h3>${t('myVehicles')}</h3>
      ${vehicles.length
        ? vehicles
            .map(
              (vehicle) => `
                <div class="list-card" style="padding: 14px; margin-top: 12px;">
                  <strong>${vehicle.brand} ${vehicle.model}</strong>
                  <p>${vehicle.year} • ${vehicle.plate} • ${vehicle.vin}<br>${vehicle.mileage} km</p>
                  <div class="inline-actions">
                    <button class="small-btn" data-action="delete-vehicle" data-id="${vehicle.id}">${t('delete')}</button>
                  </div>
                </div>
              `
            )
            .join('')
        : `<div class="empty-box">${t('noData')}</div>`}
    </div>
  `;
}

function renderClientAppointments() {
  const client = getCurrentClient();
  const vehicles = getVehicleByClient(client.id);
  const appointments = state.data.appointments.filter((item) => item.clientId === client.id);
  const selectedServiceId = state.pendingServiceId || state.data.services[0]?.id || '';

  return `
    <div class="panel-card">
      <h3>${t('clientAppointments')}</h3>
      <form id="booking-form" data-form="booking-form">
        <div class="form-grid">
          <div class="field"><label>${t('service')}</label>
            <select name="serviceId" required>
              ${state.data.services
                .map((service) => `<option value="${service.id}" ${service.id === selectedServiceId ? 'selected' : ''}>${getLocalized(service.name)}</option>`)
                .join('')}
            </select>
          </div>
          <div class="field"><label>${t('car')}</label>
            <select name="vehicleId" required>
              ${vehicles
                .map((vehicle) => `<option value="${vehicle.id}">${vehicle.brand} ${vehicle.model}</option>`)
                .join('')}
            </select>
          </div>
          <div class="field"><label>${t('date')}</label><input name="date" type="date" required /></div>
          <div class="field"><label>${t('time')}</label><input name="time" type="time" min="08:00" max="19:00" required /></div>
          <div class="field"><label>${t('phone')}</label><input name="phone" value="${client.phone}" required /></div>
          <div class="field"><label>${t('assignedMaster')}</label><select name="assignMaster">
              <option>Андрей Карпов</option>
              <option>Олег Салимов</option>
              <option>Тимур Набиев</option>
              <option>Дмитрий Сорокин</option>
          </select></div>
          <div class="field full"><label>${t('comment')}</label><textarea name="comment" placeholder=""></textarea></div>
        </div>
        <div class="form-actions"><button type="submit" class="action-btn">${t('save')}</button></div>
      </form>
    </div>

    <div class="panel-card">
      <h3>${t('upcoming')}</h3>
      ${appointments.length
        ? appointments
            .map((appointment) => {
              const service = readService(appointment.serviceId);
              return `
                <div class="list-card" style="padding: 14px; margin-top: 12px;">
                  <strong>${getLocalized(service?.name || {})}</strong>
                  <p>${appointment.date} • ${appointment.time}<br>${appointment.status}</p>
                </div>
              `;
            })
            .join('')
        : `<div class="empty-box">${t('noData')}</div>`}
    </div>
  `;
}

function renderClientOrders() {
  const client = getCurrentClient();
  const orders = state.data.orders.filter((item) => item.clientId === client.id);

  return `
    <div class="panel-card">
      <h3>${t('clientOrders')}</h3>
      ${orders.length
        ? orders
            .map((order) => {
              const stageIndex = getOrderStageIndex(order.status);
              return `
                <div class="order-card" style="padding: 16px; margin-top: 12px;">
                  <h3>${order.number}</h3>
                  <p>${getStatusLabel(order.status)} • ${formatCurrency(order.total)}</p>
                  <div class="order-progress">
                    ${getOrderStages().map((stage, index) => `<span class="progress-step ${index <= stageIndex ? 'active' : ''}">${getStatusLabel(stage)}</span>`).join('')}
                  </div>
                </div>
              `;
            })
            .join('')
        : `<div class="empty-box">${t('noData')}</div>`}
    </div>
  `;
}

function renderClientHistory() {
  const client = getCurrentClient();
  const orders = state.data.orders.filter((item) => item.clientId === client.id);

  return `
    <div class="panel-card">
      <h3>${t('clientHistory')}</h3>
      ${orders.length
        ? `
          <table class="data-table">
            <thead>
              <tr>
                <th>${t('date')}</th>
                <th>${t('car')}</th>
                <th>${t('service')}</th>
                <th>${t('price')}</th>
              </tr>
            </thead>
            <tbody>
              ${orders
                .map((order) => {
                  const vehicle = readVehicle(order.vehicleId);
                  const serviceNames = order.serviceIds
                    .map((serviceId) => readService(serviceId))
                    .filter(Boolean)
                    .map((service) => getLocalized(service.name))
                    .join(', ');

                  return `
                    <tr>
                      <td>${order.createdAt}</td>
                      <td>${vehicle ? `${vehicle.brand} ${vehicle.model}` : '-'}</td>
                      <td>${serviceNames || '-'}</td>
                      <td>${formatCurrency(order.total)}</td>
                    </tr>
                  `;
                })
                .join('')}
            </tbody>
          </table>
        `
        : `<div class="empty-box">${t('noData')}</div>`}
    </div>
  `;
}

function renderClientFinance() {
  const client = getCurrentClient();
  const invoices = state.data.invoices.filter((item) => item.clientId === client.id);

  return `
    <div class="panel-card">
      <h3>${t('financeSummary')}</h3>
      ${invoices.length
        ? invoices
            .map(
              (invoice) => `
                <div class="invoice-card" style="padding: 16px; margin-top: 12px;">
                  <strong>${invoice.id}</strong>
                  <p>${invoice.issuedAt} • ${invoice.status}</p>
                  <p>${t('service')}: ${formatCurrency(invoice.serviceCost)}<br>${t('price')}: ${formatCurrency(invoice.partsCost)}</p>
                  <p><strong>${formatCurrency(invoice.amount)}</strong></p>
                </div>
              `
            )
            .join('')
        : `<div class="empty-box">${t('noData')}</div>`}
    </div>
  `;
}

function renderClientProfile() {
  const client = getCurrentClient();

  return `
    <div class="panel-card">
      <h3>${t('profile')}</h3>
      <form id="profile-form" data-form="profile-form">
        <div class="form-grid">
          <div class="field"><label>${t('title')}</label><input name="name" value="${client.name}" required /></div>
          <div class="field"><label>${t('phone')}</label><input name="phone" value="${client.phone}" required /></div>
          <div class="field"><label>Email</label><input name="email" value="${client.email}" required /></div>
          <div class="field"><label>${t('language')}</label>
            <select name="lang">
              <option value="ru" ${client.lang === 'ru' ? 'selected' : ''}>Русский</option>
              <option value="en" ${client.lang === 'en' ? 'selected' : ''}>English</option>
              <option value="uzLat" ${client.lang === 'uzLat' ? 'selected' : ''}>O‘zbekcha</option>
              <option value="uzCyr" ${client.lang === 'uzCyr' ? 'selected' : ''}>Ўзбекча</option>
            </select>
          </div>
        </div>
        <div class="form-actions"><button type="submit" class="action-btn">${t('save')}</button></div>
      </form>
    </div>
  `;
}

function renderAdminPage() {
  const tabs = [
    { key: 'dashboard', label: t('adminDashboard') },
    { key: 'orders', label: t('adminOrders') },
    { key: 'kanban', label: t('adminKanban') },
    { key: 'clients', label: t('adminClients') },
    { key: 'vehicles', label: t('adminVehicles') },
    { key: 'services', label: t('adminServices') }
  ];

  return `
    <div class="container">
      <div class="workspace-shell">
        <aside class="sidebar">
          <div class="sidebar-section">
            <h4 class="sidebar-title">CRM</h4>
            <nav>
              ${tabs
                .map(
                  (tab) => `
                    <button class="tab-btn ${state.adminTab === tab.key ? 'active' : ''}" data-action="switch-admin-tab" data-tab="${tab.key}">
                      ${tab.label}
                    </button>
                  `
                )
                .join('')}
            </nav>
          </div>
        </aside>
        <div class="main-panel">
          ${renderAdminTabContent()}
        </div>
      </div>
    </div>
  `;
}

function renderAdminTabContent() {
  switch (state.adminTab) {
    case 'orders':
      return renderAdminOrders();
    case 'kanban':
      return renderAdminKanban();
    case 'clients':
      return renderAdminClients();
    case 'vehicles':
      return renderAdminVehicles();
    case 'services':
      return renderAdminServices();
    default:
      return renderAdminDashboard();
  }
}

function renderAdminDashboard() {
  const totalOrders = state.data.orders.length;
  const newRequests = state.data.appointments.filter((item) => item.status === 'new').length;
  const repairCars = state.data.orders.filter((order) => ['repair', 'qualityCheck'].includes(order.status)).length;
  const readyCars = state.data.orders.filter((order) => order.status === 'ready').length;
  const clientsCount = state.data.clients.length;
  const workers = 12;
  const revenueMonth = state.data.orders.reduce((sum, order) => sum + Number(order.total || 0), 0);
  const expenses = Math.round(revenueMonth * 0.48);
  const netProfit = revenueMonth - expenses;

  return `
    <div class="stat-grid">
      <div class="metric-card"><div class="metric-head"><span>${t('totalOrders')}</span></div><strong>${totalOrders}</strong></div>
      <div class="metric-card"><div class="metric-head"><span>${t('newRequests')}</span></div><strong>${newRequests}</strong></div>
      <div class="metric-card"><div class="metric-head"><span>${t('carsInRepair')}</span></div><strong>${repairCars}</strong></div>
      <div class="metric-card"><div class="metric-head"><span>${t('readyCars')}</span></div><strong>${readyCars}</strong></div>
      <div class="metric-card"><div class="metric-head"><span>${t('clientsCount')}</span></div><strong>${clientsCount}</strong></div>
      <div class="metric-card"><div class="metric-head"><span>${t('workersCount')}</span></div><strong>${workers}</strong></div>
      <div class="metric-card"><div class="metric-head"><span>${t('revenueDay')}</span></div><strong>${formatCurrency(18000)}</strong></div>
      <div class="metric-card"><div class="metric-head"><span>${t('revenueMonth')}</span></div><strong>${formatCurrency(revenueMonth)}</strong></div>
      <div class="metric-card"><div class="metric-head"><span>${t('expenses')}</span></div><strong>${formatCurrency(expenses)}</strong></div>
      <div class="metric-card"><div class="metric-head"><span>${t('netProfit')}</span></div><strong>${formatCurrency(netProfit)}</strong></div>
    </div>

    <div class="card-grid two">
      <div class="panel-card">
        <h3>${t('serviceCatalog')}</h3>
        <div class="chart-bars">
          ${state.data.services.slice(0, 8).map((service, index) => `<div class="chart-bar" style="height:${30 + index * 18}px"></div>`).join('')}
        </div>
      </div>
      <div class="panel-card">
        <h3>${t('recentOrders')}</h3>
        ${state.data.orders.slice(0, 4).map((order) => `<div class="list-card" style="padding: 14px; margin-top: 12px;"><strong>${order.number}</strong><p>${order.owner} • ${formatCurrency(order.total)}</p></div>`).join('')}
      </div>
    </div>
  `;
}

function renderAdminOrders() {
  const orders = state.data.orders;

  return `
    <div class="panel-card">
      <h3>${t('adminOrders')}</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>#</th>
            <th>${t('clientPortal')}</th>
            <th>${t('car')}</th>
            <th>${t('status')}</th>
            <th>${t('date')}</th>
            <th>${t('price')}</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          ${orders
            .map((order) => {
              const vehicle = readVehicle(order.vehicleId);
              const customer = readClient(order.clientId);
              return `
                <tr>
                  <td>${order.number}</td>
                  <td>${customer ? customer.name : '-'}</td>
                  <td>${vehicle ? `${vehicle.brand} ${vehicle.model}` : '-'}</td>
                  <td><span class="status-pill ${order.status === 'ready' ? 'primary' : order.status === 'awaitingParts' ? 'warning' : ''}">${getStatusLabel(order.status)}</span></td>
                  <td>${order.createdAt}</td>
                  <td>${formatCurrency(order.total)}</td>
                  <td><button class="small-btn" data-action="delete-order" data-id="${order.id}">${t('delete')}</button></td>
                </tr>
              `;
            })
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderAdminKanban() {
  const columns = [
    { key: 'new', title: t('new') },
    { key: 'diagnosis', title: t('diagnosis') },
    { key: 'awaitingApproval', title: t('awaitingApproval') },
    { key: 'awaitingParts', title: t('awaitingParts') },
    { key: 'repair', title: t('repair') },
    { key: 'qualityCheck', title: t('qualityCheck') },
    { key: 'ready', title: t('ready') },
    { key: 'completed', title: t('completed') }
  ];

  return `
    <div class="kanban-grid">
      ${columns
        .map(
          (column) => `
            <div class="kanban-column">
              <h3>${column.title}</h3>
              <div class="kanban-list">
                ${state.data.orders
                  .filter((order) => order.status === column.key)
                  .map(
                    (order) => `
                      <div class="kanban-card">
                        <strong>${order.number}</strong>
                        <div>${order.owner}</div>
                        <div class="inline-actions">
                          <button class="small-btn" data-action="move-order-status" data-id="${order.id}" data-direction="prev">←</button>
                          <button class="small-btn" data-action="move-order-status" data-id="${order.id}" data-direction="next">→</button>
                        </div>
                      </div>
                    `
                  )
                  .join('') || '<div class="empty-box">None</div>'}
              </div>
            </div>
          `
        )
        .join('')}
    </div>
  `;
}

function renderAdminClients() {
  const clients = state.data.clients;

  return `
    <div class="panel-card">
      <h3>${t('adminClients')}</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>${t('title')}</th>
            <th>${t('phone')}</th>
            <th>Email</th>
            <th>${t('clientOrders')}</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          ${clients
            .map(
              (client) => `
                <tr>
                  <td>${client.name}</td>
                  <td>${client.phone}</td>
                  <td>${client.email}</td>
                  <td>${state.data.orders.filter((order) => order.clientId === client.id).length}</td>
                  <td><button class="small-btn" data-action="delete-client" data-id="${client.id}">${t('delete')}</button></td>
                </tr>
              `
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderAdminVehicles() {
  const vehicles = state.data.vehicles;

  return `
    <div class="panel-card">
      <h3>${t('adminVehicles')}</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>${t('car')}</th>
            <th>VIN</th>
            <th>${t('date')}</th>
            <th>Owner</th>
          </tr>
        </thead>
        <tbody>
          ${vehicles
            .map((vehicle) => {
              const owner = readClient(vehicle.clientId);
              return `
                <tr>
                  <td>${vehicle.brand} ${vehicle.model}</td>
                  <td>${vehicle.vin}</td>
                  <td>${vehicle.year}</td>
                  <td>${owner ? owner.name : '-'}</td>
                </tr>
              `;
            })
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderAdminServices() {
  const services = state.data.services;

  return `
    <div class="panel-card">
      <h3>${t('adminServices')}</h3>
      <form id="service-form" data-form="service-form">
        <div class="form-grid">
          <div class="field"><label>${t('title')}</label><input name="title_ru" placeholder="Название" required /></div>
          <div class="field"><label>English</label><input name="title_en" placeholder="Service name" required /></div>
          <div class="field"><label>${t('price')}</label><input name="price" type="number" min="0" required /></div>
          <div class="field"><label>${t('duration')}</label><input name="duration" placeholder="1-2 h" required /></div>
          <div class="field full"><label>${t('photo')}</label><input name="image" placeholder="https://..." required /></div>
        </div>
        <div class="form-actions"><button type="submit" class="action-btn">${t('add')}</button></div>
      </form>
    </div>

    <div class="panel-card">
      <h3>${t('serviceCatalog')}</h3>
      ${services
        .map(
          (service) => `
            <div class="list-card" style="padding: 14px; margin-top: 12px;">
              <strong>${getLocalized(service.name)}</strong>
              <p>${formatCurrency(service.price)} • ${service.duration}</p>
              <div class="inline-actions">
                <button class="small-btn" data-action="delete-service" data-id="${service.id}">${t('delete')}</button>
              </div>
            </div>
          `
        )
        .join('')}
    </div>
  `;
}

function addVehicleFromForm(formData) {
  const vehicle = {
    id: `veh-${Date.now()}`,
    clientId: getCurrentClient().id,
    brand: formData.get('brand'),
    model: formData.get('model'),
    year: Number(formData.get('year')),
    plate: formData.get('plate'),
    vin: formData.get('vin'),
    mileage: Number(formData.get('mileage')),
    photo: formData.get('photo') || 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80'
  };

  state.data.vehicles.push(vehicle);
  saveState();
  renderApp();
}

function addServiceFromForm(formData) {
  const titleRu = formData.get('title_ru');
  const titleEn = formData.get('title_en');
  const titleUzLat = titleEn;
  const titleUzCyr = titleRu;

  const newService = {
    id: `svc-${Date.now()}`,
    name: {
      ru: titleRu,
      en: titleEn,
      uzLat: titleUzLat,
      uzCyr: titleUzCyr
    },
    description: {
      ru: 'Услуга, добавленная через CRM.',
      en: 'Service added from CRM.',
      uzLat: 'CRM orqali qo’shilgan xizmat.',
      uzCyr: 'CRM орқали қўшилган хизмат.'
    },
    price: Number(formData.get('price')),
    duration: formData.get('duration'),
    image: formData.get('image')
  };

  state.data.services.push(newService);
  saveState();
  renderApp();
}

function addBookingFromForm(formData) {
  const serviceId = formData.get('serviceId');
  const vehicleId = formData.get('vehicleId');
  const date = formData.get('date');
  const time = formData.get('time');
  const phone = formData.get('phone');
  const comment = formData.get('comment');
  const assignMaster = formData.get('assignMaster');

  if (!serviceId || !date || !time || !vehicleId) {
    showToast(t('fillRequired'));
    return;
  }

  const slotTaken = state.data.appointments.some(
    (appointment) => appointment.date === date && appointment.time === time && appointment.status !== 'completed'
  );

  if (slotTaken) {
    showToast(t('slotBusy'));
    return;
  }

  const appointment = {
    id: `ap-${Date.now()}`,
    clientId: getCurrentClient().id,
    serviceId,
    vehicleId,
    date,
    time,
    status: 'new',
    comment: comment || '',
    assignMaster: assignMaster || 'Андрей Карпов',
    phone
  };

  const orderNumber = `AS-${Math.floor(Math.random() * 9000 + 1000)}`;
  state.data.appointments.push(appointment);
  state.data.orders.push({
    id: `ord-${Date.now()}`,
    clientId: getCurrentClient().id,
    vehicleId,
    number: orderNumber,
    serviceIds: [serviceId],
    parts: [],
    total: readService(serviceId)?.price || 0,
    status: 'new',
    paymentStatus: 'pending',
    createdAt: date,
    expectedDate: date,
    owner: getCurrentClient().name,
    assignedMaster: assignMaster || 'Андрей Карпов',
    notes: comment || ''
  });

  saveState();
  renderApp();
  showToast(t('saved'));
}

function handleSubmit(event) {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;

  const formType = form.dataset.form;
  const formData = new FormData(form);

  if (formType === 'auth-form') {
    event.preventDefault();
    const login = String(formData.get('login') || '').trim();
    const password = String(formData.get('password') || '').trim();
    const role = form.dataset.role;
    const account = state.data.users.find(
      (user) => user.role === role && user.login === login && user.password === password
    );

    if (!account) {
      showToast('Неверный логин или пароль');
      return;
    }

    state.authRole = account.role;
    state.currentUserId = account.id;
    state.authScreen = null;
    state.view = account.role === 'admin' ? 'admin' : 'client';
    state.clientTab = 'dashboard';
    state.adminTab = 'dashboard';
    saveState();
    renderApp();
    showToast('Добро пожаловать');
    return;
  }

  if (formType === 'vehicle-form') {
    event.preventDefault();
    addVehicleFromForm(formData);
  }

  if (formType === 'booking-form') {
    event.preventDefault();
    addBookingFromForm(formData);
  }

  if (formType === 'profile-form') {
    event.preventDefault();
    const client = getCurrentClient();
    client.name = formData.get('name');
    client.phone = formData.get('phone');
    client.email = formData.get('email');
    client.lang = formData.get('lang');
    state.lang = client.lang;
    saveState();
    renderApp();
    showToast(t('saved'));
  }

  if (formType === 'service-form') {
    event.preventDefault();
    addServiceFromForm(formData);
  }
}

function handleClick(event) {
  const btn = event.target.closest('[data-action]');
  if (!btn) return;

  const { action, view, tab, lang, id, direction, serviceId } = btn.dataset;

  if (action === 'set-view') {
    if (view === 'admin' && state.authRole !== 'admin') {
      state.authScreen = 'admin';
      state.view = 'home';
      saveState();
      renderApp();
      return;
    }

    if (view === 'client' && state.authRole !== 'client') {
      state.authScreen = 'client';
      state.view = 'home';
      saveState();
      renderApp();
      return;
    }

    state.view = view || 'home';
    state.authScreen = null;
    saveState();
    renderApp();
    return;
  }

  if (action === 'switch-lang') {
    state.lang = lang;
    const client = getCurrentClient();
    if (client) client.lang = lang;
    saveState();
    renderApp();
    return;
  }

  if (action === 'scroll-services') {
    document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' });
    return;
  }

  if (action === 'close-auth') {
    state.authScreen = null;
    state.view = 'home';
    saveState();
    renderApp();
    return;
  }

  if (action === 'open-login-client') {
    state.authScreen = 'client';
    state.view = 'home';
    saveState();
    renderApp();
    return;
  }

  if (action === 'logout') {
    state.authRole = 'guest';
    state.currentUserId = null;
    state.authScreen = null;
    state.view = 'home';
    saveState();
    renderApp();
    return;
  }

  if (action === 'open-booking') {
    if (state.authRole !== 'client') {
      state.authScreen = 'client';
      state.view = 'home';
      saveState();
      renderApp();
      return;
    }

    state.view = 'client';
    state.clientTab = 'appointments';
    state.pendingServiceId = serviceId || '';
    saveState();
    renderApp();
    state.pendingServiceId = '';
    saveState();
    return;
  }

  if (action === 'open-client') {
    if (state.authRole !== 'client') {
      state.authScreen = 'client';
      state.view = 'home';
      saveState();
      renderApp();
      return;
    }

    state.view = 'client';
    state.clientTab = 'dashboard';
    state.authScreen = null;
    saveState();
    renderApp();
    return;
  }

  if (action === 'switch-client-tab') {
    state.clientTab = tab;
    saveState();
    renderApp();
    return;
  }

  if (action === 'switch-admin-tab') {
    state.adminTab = tab;
    saveState();
    renderApp();
    return;
  }

  if (action === 'delete-vehicle') {
    state.data.vehicles = state.data.vehicles.filter((vehicle) => vehicle.id !== id);
    saveState();
    renderApp();
    return;
  }

  if (action === 'delete-order') {
    state.data.orders = state.data.orders.filter((order) => order.id !== id);
    saveState();
    renderApp();
    return;
  }

  if (action === 'delete-client') {
    state.data.clients = state.data.clients.filter((client) => client.id !== id);
    saveState();
    renderApp();
    return;
  }

  if (action === 'delete-service') {
    state.data.services = state.data.services.filter((service) => service.id !== id);
    saveState();
    renderApp();
    return;
  }

  if (action === 'move-order-status') {
    const order = state.data.orders.find((item) => item.id === id);
    if (!order) return;

    const stages = getOrderStages();
    const currentIndex = stages.indexOf(order.status);
    const targetIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;
    if (targetIndex >= 0 && targetIndex < stages.length) order.status = stages[targetIndex];
    saveState();
    renderApp();
    return;
  }
}

document.addEventListener('click', handleClick);
document.addEventListener('submit', handleSubmit);

renderApp();
