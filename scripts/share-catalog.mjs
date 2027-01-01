/**
 * Wasla Multilingual Share Catalog (26 themes × 8 languages = 208 assets & OG routes)
 * Maps every graphic's exact section, region scope, visual layout variant, and localized UI copy.
 */

export const SUPPORTED_SHARE_LANGS = ['ar', 'en', 'zh', 'de', 'ru', 'fr', 'tr', 'es'];

export const OG_LOCALES = {
  ar: 'ar_EG',
  en: 'en_US',
  zh: 'zh_CN',
  de: 'de_DE',
  ru: 'ru_RU',
  fr: 'fr_FR',
  tr: 'tr_TR',
  es: 'es_ES'
};

export const DIR_BY_LANG = {
  ar: 'rtl',
  en: 'ltr',
  zh: 'ltr',
  de: 'ltr',
  ru: 'ltr',
  fr: 'ltr',
  tr: 'ltr',
  es: 'ltr'
};

export const REGION_LABEL_BY_LANG = {
  ar: 'مصر · جميع المحافظات',
  en: 'Local Cities & Nearby Areas',
  zh: '同城及周边地区',
  de: 'Städte & Regionen vor Ort',
  ru: 'Ваш город и ближайшие районы',
  fr: 'Votre ville et proximité',
  tr: 'Şehriniz ve Yakın Çevre',
  es: 'Tu ciudad y zonas cercanas'
};

export const UI_CHROME_BY_LANG = {
  ar: {
    brand: 'وصلة',
    openCta: 'افتح الآن في وصلة',
    menuTitle: 'القائمة',
    tabs: ['نظرة عامة', 'القريبين', 'التواصل'],
    searchDef: 'ابحث عن خدمة...',
    toggles: ['متاح الآن', 'تنبيه فقط', 'موثّق'],
    badgeNew: '★ قريب منك',
    successTxt: 'تم التوثيق!',
    footerCta: 'تواصل مباشر • بدون عمولة • قريب من موقعك'
  },
  en: {
    brand: 'Wasla',
    openCta: 'Open Now on Wasla',
    menuTitle: 'Menu',
    tabs: ['Overview', 'Nearby', 'Direct'],
    searchDef: 'Search service...',
    toggles: ['Available', 'Alerts off', 'Verified'],
    badgeNew: '★ Active',
    successTxt: 'Verified!',
    footerCta: 'Direct contact • Zero fees • Trusted local pros'
  },
  zh: {
    brand: 'Wasla',
    openCta: '在 Wasla 中立即打开',
    menuTitle: '功能菜单',
    tabs: ['精选概览', '附近服务', '直连沟通'],
    searchDef: '搜索服务或技师...',
    toggles: ['实时在线', '仅接预约', '已实名'],
    badgeNew: '★ 附近',
    successTxt: '已认证!',
    footerCta: '本地直聊 • 零中间佣金 • 真实成交评价'
  },
  de: {
    brand: 'Wasla',
    openCta: 'Jetzt in Wasla öffnen',
    menuTitle: 'Menü',
    tabs: ['Übersicht', 'In Nähe', 'Direkt'],
    searchDef: 'Dienst suchen...',
    toggles: ['Verfügbar', 'Pause', 'Geprüft'],
    badgeNew: '★ Aktiv',
    successTxt: 'Geprüft!',
    footerCta: 'Direktkontakt • Keine Gebühr • Profis vor Ort'
  },
  ru: {
    brand: 'Wasla',
    openCta: 'Открыть в Wasla',
    menuTitle: 'Меню',
    tabs: ['Обзор', 'Рядом', 'Чат'],
    searchDef: 'Поиск услуги...',
    toggles: ['Свободен', 'Пауза', 'Проверен'],
    badgeNew: '★ Рядом',
    successTxt: 'Готово!',
    footerCta: 'Прямая связь • Без комиссии • Мастера рядом'
  },
  fr: {
    brand: 'Wasla',
    openCta: 'Ouvrir dans Wasla',
    menuTitle: 'Menu',
    tabs: ['Aperçu', 'À proximité', 'Direct'],
    searchDef: 'Rechercher...',
    toggles: ['Disponible', 'Pause', 'Vérifié'],
    badgeNew: '★ Actif',
    successTxt: 'Vérifié !',
    footerCta: 'Contact direct • Sans frais • Artisans locaux'
  },
  tr: {
    brand: 'Wasla',
    openCta: 'Wasla’da Hemen Aç',
    menuTitle: 'Menü',
    tabs: ['Genel', 'Yakında', 'Sohbet'],
    searchDef: 'Hizmet ara...',
    toggles: ['Müsait', 'Beklemede', 'Onaylı'],
    badgeNew: '★ Yakın',
    successTxt: 'Onaylı!',
    footerCta: 'Doğrudan iletişim • Komisyonsuz • Yakın ustalar'
  },
  es: {
    brand: 'Wasla',
    openCta: 'Abrir en Wasla',
    menuTitle: 'Menú',
    tabs: ['Resumen', 'Cerca', 'Directo'],
    searchDef: 'Buscar servicio...',
    toggles: ['Disponible', 'En pausa', 'Verificado'],
    badgeNew: '★ Activo',
    successTxt: '¡Listo!',
    footerCta: 'Trato directo • Cero comisión • Pros locales'
  }
};

/*
 * Palettes anchored directly to the reference Neo-Brutalism design:
 * sunny yellow, blush pink, mint teal, soft lavender, peach, sky cyan on warm cream #FFFBF2 + #141414 ink.
 */
const THEMES = {
  studio:     { topBg: '#FFE169', botBg: '#FAC2C2', iconBg: '#FF6B6B', menuHdBg: '#FFE169' },
  mintSun:    { topBg: '#B8F2E6', botBg: '#FFE169', iconBg: '#48D1BD', menuHdBg: '#FFE169' },
  sunLav:     { topBg: '#FFE169', botBg: '#DDD6FE', iconBg: '#A78BFA', menuHdBg: '#A78BFA' },
  peachMint:  { topBg: '#FED7AA', botBg: '#B8F2E6', iconBg: '#F7A072', menuHdBg: '#FFE169' },
  lavBlush:   { topBg: '#DDD6FE', botBg: '#FAC2C2', iconBg: '#FF6B6B', menuHdBg: '#48D1BD' },
  skySun:     { topBg: '#BAE6FD', botBg: '#FFE169', iconBg: '#38A3C7', menuHdBg: '#FFE169' }
};

export const SHARE_ITEMS = [
  {
    id: 'home-hero',
    slug: 'home',
    file: 'home-hero.png',
    group: 'hero',
    section: 'Home & Discovery Feed',
    palette: THEMES.studio,
    diag: 'A',
    icon: 'wasla',
    widget: 'hero',
    copy: {
      ar: {
        tag: 'المنصة الرئيسية',
        title: 'وصلة · خدمات ومنفّذين حولك',
        sub: 'اطلب أي خدمة أو صنايعي قريب منك بدون وسطاء',
        stacked: ['طلبات حية', 'عروض أسعار', 'فنيون موثقون'],
        pills: ['27 محافظة', 'دردشة فورية', '6 أقسام كبرى', 'رادار حي'],
        miniTitle: 'طلب قريب منك',
        menu: ['الملف الشخصي', 'الرسائل', 'الإعدادات'],
        ogTitle: 'وصلة | اطلب أو قدّم أي خدمة قريبة منك بدون عمولة',
        ogDesc: 'تواصل مباشر مع أمهر الصنايعية ومقدمي الخدمات حولك، قارن العروض الحية واختر الأنسب.'
      },
      en: {
        tag: 'Home Platform',
        title: 'Wasla · Local Services & Pros',
        sub: 'Request any service or trusted technician near you fee-free',
        stacked: ['Live Requests', 'Instant Quotes', 'Verified Pros'],
        pills: ['Zero Commission', 'Direct Chat', '6 Core Hubs', 'Live Radar'],
        miniTitle: 'Nearby Service Card',
        menu: ['Pro Profile', 'Messages', 'Settings'],
        ogTitle: 'Wasla | Local Services & Trusted Craftspeople Near You',
        ogDesc: 'Post any service request in seconds, compare live quotes, and chat directly with nearby verified pros.'
      },
      zh: {
        tag: '平台首页',
        title: 'Wasla · 身边本地服务与技师',
        sub: '直连附近认证工匠与服务团队，全程零佣金',
        stacked: ['实时需求', '报价对比', '认证技师'],
        pills: ['零中介费', '即时对话', '六大分类', '距离雷达'],
        miniTitle: '附近服务卡片',
        menu: ['个人主页', '即时消息', '偏好设置'],
        ogTitle: 'Wasla | 预约身边的本地维修、搬家与生活服务',
        ogDesc: '一键发布需求，快速接收附近靠谱技师实时报价，直连沟通无中间商。'
      },
      de: {
        tag: 'Startseite',
        title: 'Wasla · Profis in deiner Nähe',
        sub: 'Finde Handwerker & Services vor Ort direkt ohne Provision',
        stacked: ['Live-Anfragen', 'Preisangebote', 'Geprüfte Profis'],
        pills: ['Ohne Gebühr', 'Direkt-Chat', '6 Bereiche', 'Live-Radar'],
        miniTitle: 'Auftrag vor Ort',
        menu: ['Profil', 'Nachrichten', 'Einstellungen'],
        ogTitle: 'Wasla | Lokale Handwerker & Services direkt vor Ort',
        ogDesc: 'Anfrage veröffentlichen, Angebote vergleichen und direkt ohne Vermittlungsgebühr chatten.'
      },
      ru: {
        tag: 'Главная',
        title: 'Wasla · Мастера и услуги рядом',
        sub: 'Находите проверенных специалистов поблизости без комиссий',
        stacked: ['Живые заказы', 'Свои цены', 'Топ мастера'],
        pills: ['Без комиссии', 'Быстрый чат', '6 разделов', 'Радар'],
        miniTitle: 'Заказ рядом',
        menu: ['Профиль', 'Сообщения', 'Настройки'],
        ogTitle: 'Wasla | Мастера и бытовые услуги рядом без посредников',
        ogDesc: 'Разместите заказ за минуту, сравните цены специалистов и договоритесь напрямую в чате.'
      },
      fr: {
        tag: 'Accueil',
        title: 'Wasla · Services & Pros locaux',
        sub: 'Trouvez un artisan ou service fiable près de chez vous sans frais',
        stacked: ['Demandes live', 'Devis rapides', 'Pros vérifiés'],
        pills: ['Zéro frais', 'Chat direct', '6 pôles clés', 'Radar km'],
        miniTitle: 'Demande locale',
        menu: ['Profil', 'Messages', 'Réglages'],
        ogTitle: 'Wasla | Artisans et services de proximité sans commission',
        ogDesc: 'Publiez votre besoin, comparez les devis autour de vous et échangez directement par chat.'
      },
      tr: {
        tag: 'Ana Sayfa',
        title: 'Wasla · Yakınındaki Ustalar',
        sub: 'Bölgenizdeki güvenilir hizmet ve ustalarla komisyonsuz buluşun',
        stacked: ['Canlı Talepler', 'Teklif Kıyasla', 'Onaylı Usta'],
        pills: ['Komisyonsuz', 'Anlık Sohbet', '6 Ana Bölüm', 'Yakın Radar'],
        miniTitle: 'Yakın İş Kartı',
        menu: ['Profil', 'Mesajlar', 'Ayarlar'],
        ogTitle: 'Wasla | Yakınındaki Güvenilir Ustalar ve Yerel Hizmetler',
        ogDesc: 'İhtiyacını paylaş, yakındaki ustalardan teklif al ve aracısız doğrudan anlaş.'
      },
      es: {
        tag: 'Inicio',
        title: 'Wasla · Servicios y Pros locales',
        sub: 'Conecta con técnicos y servicios confiables cerca sin comisiones',
        stacked: ['Pedidos vivos', 'Cotizaciones', 'Pros verificados'],
        pills: ['Sin comisión', 'Chat directo', '6 categorías', 'Radar km'],
        miniTitle: 'Solicitud local',
        menu: ['Perfil', 'Mensajes', 'Ajustes'],
        ogTitle: 'Wasla | Servicios locales y técnicos confiables cerca de ti',
        ogDesc: 'Publica tu necesidad, compara ofertas reales en tu zona y chatea directamente.'
      }
    }
  },
  {
    id: 'feat-pro-profile',
    slug: 'pro',
    file: 'feat-pro-profile.png',
    group: 'feature',
    section: 'Provider Profile Card',
    palette: THEMES.sunLav,
    diag: 'B',
    icon: 'user',
    widget: 'deal',
    copy: {
      ar: {
        tag: 'بطاقة مقدم خدمة',
        title: 'ملف مقدم خدمة موثّق',
        sub: 'تصفح التخصص، سابقة الأعمال، والتقييمات الحقيقية',
        stacked: ['تقييمات موثقة', 'معرض أعمال', 'رد سريع'],
        pills: ['هوية موثقة', 'حاسبة ثقة', 'أعمال حقيقية', 'تواصل مباشر'],
        miniTitle: 'ملف فني محترف',
        menu: ['الأعمال', 'التقييمات', 'راسل الآن'],
        ogTitle: 'بطاقة مقدم خدمة موثق على وصلة',
        ogDesc: 'استعرض التخصص، التقييمات الحقيقية الموثقة، معرض الأعمال وتواصل مباشرة بدون وسطاء.'
      },
      en: {
        tag: 'Pro Profile',
        title: 'Verified Provider Profile',
        sub: 'Inspect specialty, real completed reviews & work portfolio',
        stacked: ['Verified Stars', 'Work Gallery', 'Fast Reply'],
        pills: ['Trust Meter', 'Work Photos', 'Direct Chat', 'Local Radar'],
        miniTitle: 'Certified Craft Pro',
        menu: ['Portfolio', 'Reviews', 'Message Pro'],
        ogTitle: 'Verified Service Provider Profile on Wasla',
        ogDesc: 'Inspect specialty, completed job portfolio, verified ratings and message directly.'
      },
      zh: {
        tag: '认证主页',
        title: '实名认证技师主页',
        sub: '查看专业领域、历史完工案例与真实客户评价',
        stacked: ['真实好评', '作品相册', '极速响应'],
        pills: ['信用仪表盘', '完工实拍', '直聊预约', '同城定位'],
        miniTitle: '专业服务档案',
        menu: ['案例作品', '历史评价', '立即沟通'],
        ogTitle: 'Wasla 认证服务商专属主页',
        ogDesc: '查看擅长手艺、真实订单评分与施工案例照片，直接沟通零中介费。'
      },
      de: {
        tag: 'Profi-Profil',
        title: 'Geprüftes Anbieter-Profil',
        sub: 'Fachgebiet, echte Kundenbewertungen & Arbeitsproben ansehen',
        stacked: ['Echte Sterne', 'Galerie', 'Schnelle Antwort'],
        pills: ['Vertrauen', 'Referenzen', 'Direkt-Chat', 'Vor Ort'],
        miniTitle: 'Meister-Karte',
        menu: ['Galerie', 'Bewertungen', 'Nachricht'],
        ogTitle: 'Geprüftes Dienstleister-Profil auf Wasla',
        ogDesc: 'Sieh dir Fachbereich, echte Referenzen und verifizierte Bewertungen direkt an.'
      },
      ru: {
        tag: 'Профиль',
        title: 'Профиль мастера на Wasla',
        sub: 'Специализация, честные отзывы после сделок и фото работ',
        stacked: ['Отзывы 5★', 'Портфолио', 'Быстрый ответ'],
        pills: ['Рейтинг', 'Фото работ', 'Личный чат', 'Рядом'],
        miniTitle: 'Карточка мастера',
        menu: ['Работы', 'Отзывы', 'Написать'],
        ogTitle: 'Проверенный профиль специалиста на Wasla',
        ogDesc: 'Посмотрите специализацию, примеры работ и реальные отзывы клиентов.'
      },
      fr: {
        tag: 'Profil Pro',
        title: 'Profil prestataire vérifié',
        sub: 'Consultez spécialité, réalisations et avis vérifiés en direct',
        stacked: ['Avis réels', 'Réalisations', 'Réactif'],
        pills: ['Indice fiable', 'Photos pros', 'Chat direct', 'À proximité'],
        miniTitle: 'Fiche artisan pro',
        menu: ['Portfolio', 'Avis clients', 'Contacter'],
        ogTitle: 'Profil prestataire vérifié sur Wasla',
        ogDesc: 'Découvrez la spécialité, le portfolio photo et les avis certifiés avant de discuter.'
      },
      tr: {
        tag: 'Usta Profili',
        title: 'Onaylı Hizmet Uzmanı',
        sub: 'Uzmanlık alanı, tamamlanan iş fotoğrafları ve gerçek yorumlar',
        stacked: ['Doğrulanmış Oy', 'İş Galerisi', 'Hızlı Yanıt'],
        pills: ['Güven Puanı', 'Örnek İşler', 'Anlık Mesaj', 'Yakın Konum'],
        miniTitle: 'Uzman Kartı',
        menu: ['Çalışmalar', 'Yorumlar', 'Mesaj At'],
        ogTitle: 'Wasla Onaylı Usta ve Hizmet Profili',
        ogDesc: 'Uzmanlık detaylarını, çalışma galerisini ve gerçek müşteri puanlarını inceleyin.'
      },
      es: {
        tag: 'Perfil Pro',
        title: 'Perfil profesional verificado',
        sub: 'Explora especialidad, galería real de trabajos y reseñas',
        stacked: ['Reseñas 5★', 'Galería real', 'Respuesta ágil'],
        pills: ['Confianza', 'Evidencia', 'Chat directo', 'En tu zona'],
        miniTitle: 'Ficha técnica Pro',
        menu: ['Trabajos', 'Reseñas', 'Escribir'],
        ogTitle: 'Perfil verificado de profesional en Wasla',
        ogDesc: 'Consulta experiencia, fotos de trabajos realizados y opiniones verificadas.'
      }
    }
  },
  {
    id: 'feat-requests',
    slug: 'request',
    file: 'feat-requests.png',
    group: 'feature',
    section: 'Service Requests Board',
    palette: THEMES.studio,
    diag: 'A',
    icon: 'list',
    widget: 'category',
    copy: {
      ar: {
        tag: 'الطلبات المفتوحة',
        title: 'طلب خدمة قريب منك',
        sub: 'شاهد تفاصيل الطلب والموقع والميزانية وقدّم عرضك فوراً',
        stacked: ['ميزانية واضحة', 'موقع دقيق', 'تقديم فوري'],
        pills: ['عروض مفتوحة', 'تفاصيل كاملة', 'تنبيه صوتي', 'اتفاق سريع'],
        miniTitle: 'تفاصيل الطلب الآن',
        menu: ['الميزانية', 'الموقع', 'قدّم عرضك'],
        ogTitle: 'طلب خدمة قريب منك على وصلة',
        ogDesc: 'شاهد تفاصيل الطلب والموقع والميزانية وقدّم عرضك الآن مباشرة لصاحب الطلب.'
      },
      en: {
        tag: 'Open Request',
        title: 'Live Service Request Nearby',
        sub: 'Review job details, neighborhood & budget to send your quote',
        stacked: ['Clear Budget', 'Exact Area', 'Fast Pitch'],
        pills: ['Live Status', 'Full Scope', 'Voice Brief', 'Quick Deal'],
        miniTitle: 'Request Ticket #1',
        menu: ['Budget Range', 'Pin Location', 'Send Offer'],
        ogTitle: 'Live Service Request Nearby on Wasla',
        ogDesc: 'Inspect scope, location and budget range, then submit your offer directly to the client.'
      },
      zh: {
        tag: '需求大厅',
        title: '附近实时服务需求单',
        sub: '查看详细任务、精确位置与预算区间，立即发送报价',
        stacked: ['预算明确', '精准定位', '即时抢单'],
        pills: ['状态实时', '图文说明', '语音描述', '快速成单'],
        miniTitle: '待报价需求单',
        menu: ['预算金额', '服务位置', '立即报价'],
        ogTitle: 'Wasla 附近实时服务需求单',
        ogDesc: '查看需求详情、地点与预算范围，立刻向雇主提交您的专业报价。'
      },
      de: {
        tag: 'Anfrage',
        title: 'Aktuelle Anfrage in Nähe',
        sub: 'Details, Standort & Budget prüfen und direkt Angebot senden',
        stacked: ['Klares Budget', 'Genauer Ort', 'Direktangebot'],
        pills: ['Live-Status', 'Beschreibung', 'Sprachnotiz', 'Schnell-Deal'],
        miniTitle: 'Offener Auftrag',
        menu: ['Budgetrahmen', 'Standort', 'Angebot senden'],
        ogTitle: 'Aktuelle Service-Anfrage vor Ort auf Wasla',
        ogDesc: 'Sieh dir Umfang, Ort und Budget an und sende direkt dein Angebot.'
      },
      ru: {
        tag: 'Заказы рядом',
        title: 'Открытый заказ поблизости',
        sub: 'Смотрите описание, адрес и бюджет и сразу отправьте цену',
        stacked: ['Ясный бюджет', 'Точный адрес', 'Быстрый отклик'],
        pills: ['Живой статус', 'Все детали', 'Голос-бриф', 'Сделка'],
        miniTitle: 'Детали заказа',
        menu: ['Бюджет', 'Локация', 'Предложить'],
        ogTitle: 'Открытый заказ рядом с вами на Wasla',
        ogDesc: 'Изучите задачу, район и бюджет и предложите свою цену напрямую заказчику.'
      },
      fr: {
        tag: 'Demande active',
        title: 'Demande de service proche',
        sub: 'Consultez détails, quartier et budget pour envoyer un devis',
        stacked: ['Budget clair', 'Zone exacte', 'Devis rapide'],
        pills: ['En cours', 'Détails complets', 'Note vocale', 'Accord rapide'],
        miniTitle: 'Ticket de demande',
        menu: ['Budget prévu', 'Localisation', 'Proposer devis'],
        ogTitle: 'Demande de service à proximité sur Wasla',
        ogDesc: 'Consultez la description, le secteur et le budget, puis envoyez votre offre.'
      },
      tr: {
        tag: 'Açık Talep',
        title: 'Yakındaki Hizmet Talebi',
        sub: 'İş detaylarını, konumu ve bütçeyi inceleyip hemen teklif ver',
        stacked: ['Net Bütçe', 'Yakın Konum', 'Hızlı Teklif'],
        pills: ['Açık Durum', 'Detaylı İlan', 'Sesli Not', 'Hızlı Anlaşma'],
        miniTitle: 'Yeni İş Talebi',
        menu: ['Bütçe', 'Konum', 'Teklif Gönder'],
        ogTitle: 'Wasla Üzerinde Yakındaki Hizmet Talebi',
        ogDesc: 'Talep detaylarını ve konumu inceleyin, doğrudan teklifinizi iletin.'
      },
      es: {
        tag: 'Pedido vivo',
        title: 'Solicitud cercana en vivo',
        sub: 'Revisa detalles, ubicación y presupuesto para enviar tu oferta',
        stacked: ['Presupuesto', 'Zona exacta', 'Oferta ágil'],
        pills: ['Estado vivo', 'Alcance claro', 'Audio breve', 'Trato rápido'],
        miniTitle: 'Detalle del pedido',
        menu: ['Presupuesto', 'Ubicación', 'Enviar oferta'],
        ogTitle: 'Solicitud de servicio cercana en Wasla',
        ogDesc: 'Consulta detalles, zona y presupuesto, y envía tu propuesta sin intermediarios.'
      }
    }
  },
  {
    id: 'craft-plumbing',
    slug: 'plumbing',
    file: 'craft-plumbing.png',
    group: 'craft',
    section: 'Craft · Plumbing & Sanitary',
    palette: THEMES.mintSun,
    diag: 'B',
    icon: 'wrench',
    widget: 'craft',
    copy: {
      ar: {
        tag: 'صيانة السباكة والصحي',
        title: 'فني سباكة وتأسيس صحي',
        sub: 'كشف تسربات، تركيب خلاطات وسخانات وتأسيس حمامات ومطابخ',
        stacked: ['كشف تسربات', 'تأسيس حديث', 'سخانات وفلاتر'],
        pills: ['استجابة فورية', 'ضغط مواسير', 'ضمان الصيانة', 'أقرب سباك'],
        miniTitle: 'تذكرة فحص سباكة',
        menu: ['إصلاح تسريب', 'سخان وفلاتر', 'تأسيس كامل'],
        ogTitle: 'فني سباكة وتأسيس صحي قريب منك · وصلة',
        ogDesc: 'كشف تسربات، تركيب خلاطات وسخانات وتأسيس المطابخ والحمامات بضمان الصيانة.'
      },
      en: {
        tag: 'Craft · Plumbing',
        title: 'Plumbing & Sanitary Pros',
        sub: 'Leak detection, water heaters, fixtures & full pipe fitting',
        stacked: ['Leak Detection', 'Heaters & Filters', 'Pipe Fitting'],
        pills: ['Pressure Test', 'Fast Dispatch', 'Fair Quotes', 'Work Guarantee'],
        miniTitle: 'Plumber Dispatch',
        menu: ['Pipe Leak', 'Water Heater', 'Bath Fit-Out'],
        ogTitle: 'Trusted Plumbing & Sanitary Pros Near You · Wasla',
        ogDesc: 'Leak detection, water heaters, faucet installation & kitchen-bath piping by verified plumbers.'
      },
      zh: {
        tag: '水暖管道手艺',
        title: '专业水电暖管道技师',
        sub: '漏水精准排查、热水器净水器安装与厨卫给排水改造',
        stacked: ['漏水检测', '卫浴安装', '管路改造'],
        pills: ['打压测试', '极速上门', '透明报价', '质保维保'],
        miniTitle: '水暖维修工单',
        menu: ['管道测漏', '热水器安装', '全屋水路'],
        ogTitle: '附近专业水暖与洁具安装技师 · Wasla',
        ogDesc: '提供暗管查漏、花洒热水器安装及厨房卫浴管路维修服务。'
      },
      de: {
        tag: 'Sanitär-Handwerk',
        title: 'Sanitär & Klempner vor Ort',
        sub: 'Leckortung, Warmwasser, Armaturen & Badinstallationen',
        stacked: ['Leckortung', 'Durchlauferhitzer', 'Rohrleitungsbau'],
        pills: ['Druckprüfung', 'Schnelle Hilfe', 'Klare Preise', 'Gewährleistung'],
        miniTitle: 'Sanitär-Auftrag',
        menu: ['Rohrbruch', 'Boiler & Filter', 'Bad-Montage'],
        ogTitle: 'Sanitär & Klempner in deiner Nähe · Wasla',
        ogDesc: 'Lecksuche, Armaturen, Boiler und komplette Badinstallation vom Fachmann.'
      },
      ru: {
        tag: 'Сантехника',
        title: 'Мастер-сантехник рядом',
        sub: 'Поиск протечек, установка бойлеров, смесителей и разводка труб',
        stacked: ['Поиск протечек', 'Бойлеры', 'Разводка труб'],
        pills: ['Опрессовка', 'Быстрый выезд', 'Честная смета', 'Гарантия'],
        miniTitle: 'Заявка сантехнику',
        menu: ['Протечка', 'Нагреватель', 'Ванна под ключ'],
        ogTitle: 'Сантехник и монтаж труб поблизости · Wasla',
        ogDesc: 'Устранение протечек, установка сантехники и бойлеров с проверкой отзывов.'
      },
      fr: {
        tag: 'Plomberie',
        title: 'Plombier & Sanitaire pro',
        sub: 'Détection de fuites, chauffe-eau, robinetterie et raccordement',
        stacked: ['Fuite d’eau', 'Chauffe-eau', 'Tuyauterie'],
        pills: ['Test pression', 'Intervention vite', 'Devis clairs', 'Travail garanti'],
        miniTitle: 'Bon plomberie',
        menu: ['Fuite urgente', 'Ballon eau', 'Pose complète'],
        ogTitle: 'Plombier qualifié près de chez vous · Wasla',
        ogDesc: 'Recherche de fuites, pose de sanitaires, chauffe-eau et plomberie complète.'
      },
      tr: {
        tag: 'Sıhhi Tesisat',
        title: 'Sıhhi Tesisat & Su Ustası',
        sub: 'Kaçak tespiti, şofben ve musluk montajı, banyo-mutfak tesisatı',
        stacked: ['Kaçak Tespiti', 'Şofben & Arıtma', 'Komple Tesisat'],
        pills: ['Basınç Testi', 'Acil Müdahale', 'Net Fiyat', 'İşçilik Güvencesi'],
        miniTitle: 'Tesisat Kaydı',
        menu: ['Su Kaçağı', 'Kombi & Arıtma', 'Banyo Kurulumu'],
        ogTitle: 'Yakınındaki Sıhhi Tesisat Ustası · Wasla',
        ogDesc: 'Cihazlı su kaçağı tespiti, batarya ve şofben montajında güvenilir ustalar.'
      },
      es: {
        tag: 'Plomería',
        title: 'Plomero y Gasfitería Pro',
        sub: 'Detección de fugas, calentadores, llaves y tubería residencial',
        stacked: ['Cero fugas', 'Calentadores', 'Tubería nueva'],
        pills: ['Prueba presión', 'Visita rápida', 'Precio claro', 'Garantía real'],
        miniTitle: 'Orden plomería',
        menu: ['Reparar fuga', 'Calentador', 'Baño completo'],
        ogTitle: 'Plomeros y gasfitería confiable cerca · Wasla',
        ogDesc: 'Detección de fugas, grifería, calentadores e instalaciones garantizadas.'
      }
    }
  },
  {
    id: 'craft-electrical',
    slug: 'electrical',
    file: 'craft-electrical.png',
    group: 'craft',
    section: 'Craft · Electrical & Smart Wiring',
    palette: THEMES.sunLav,
    diag: 'A',
    icon: 'zap',
    widget: 'craft',
    copy: {
      ar: {
        tag: 'الكهرباء والإنارة',
        title: 'كهربائي منازل وتأسيس كامل',
        sub: 'فحص أعطال، لوحات توزيع، إنارة حديثة وتأسيس آمن بالمواصفات',
        stacked: ['كشف أعطال', 'لوحات توزيع', 'إنارة ذكية'],
        pills: ['فحص أمان', 'تأسيس شقق', 'حماية أحمال', 'صيانة فورية'],
        miniTitle: 'معاينة لوحة كهرباء',
        menu: ['فحص أمان', 'تركيب نجف', 'تأسيس كامل'],
        ogTitle: 'كهربائي منازل وتأسيس متكامل قريب منك · وصلة',
        ogDesc: 'فحص أمان، لوحات تحكم، إضاءة حديثة وحل فوري لأعطال الكهرباء في منطقتك.'
      },
      en: {
        tag: 'Craft · Electrical',
        title: 'Licensed Home Electricians',
        sub: 'Circuit diagnostics, breaker panels, smart lighting & safe wiring',
        stacked: ['Fault Testing', 'Breaker Panels', 'Smart Lighting'],
        pills: ['Safety Audit', 'Surge Guard', 'Rapid Fix', 'Code Ready'],
        miniTitle: 'Load Panel Check',
        menu: ['Outage Fix', 'Panel Upgrade', 'Lighting'],
        ogTitle: 'Licensed Home Electricians Near You · Wasla',
        ogDesc: 'Breaker panels, safety audits, lighting setup and rapid fault repair by local pros.'
      },
      zh: {
        tag: '电路电工',
        title: '专业家居电工与弱电改造',
        sub: '电路故障排查、配电箱升级、全屋布线与智能灯具安装',
        stacked: ['跳闸检修', '配电箱升级', '智能照明'],
        pills: ['安全检测', '过载保护', '极速到场', '规范走线'],
        miniTitle: '配电安全巡检',
        menu: ['线路排查', '灯具安装', '新房改电'],
        ogTitle: '附近认证家庭电工与电路维保 · Wasla',
        ogDesc: '提供跳闸修复、空开配电箱、灯饰安装与标准安全布线。'
      },
      de: {
        tag: 'Elektro-Handwerk',
        title: 'Elektriker & Hausinstallation',
        sub: 'Störungssuche, Sicherungskästen, Beleuchtung & sichere Leitungen',
        stacked: ['Störungsdienst', 'Sicherungskasten', 'Beleuchtung'],
        pills: ['Sicherheitscheck', 'Überspannung', 'Soforthilfe', 'Fachgerecht'],
        miniTitle: 'Elektro-Check',
        menu: ['Fehlersuche', 'Verteiler', 'Lichtsystem'],
        ogTitle: 'Elektriker & Elektroinstallation vor Ort · Wasla',
        ogDesc: 'Fehlersuche, Verteilertafeln, Beleuchtung und sichere Hausverkabelung.'
      },
      ru: {
        tag: 'Электрика',
        title: 'Электрик и электромонтаж',
        sub: 'Поиск замыканий, сборка щитков, розетки, люстры и проводка',
        stacked: ['Поиск обрыва', 'Сборка щита', 'Освещение'],
        pills: ['Тест защиты', 'Розетки и УЗО', 'Срочный выезд', 'Безопасно'],
        miniTitle: 'Проверка электрощита',
        menu: ['Замыкание', 'Электрощит', 'Разводка'],
        ogTitle: 'Опытный электрик на дом рядом с вами · Wasla',
        ogDesc: 'Диагностика сети, монтаж щитков, освещения и безопасная проводка.'
      },
      fr: {
        tag: 'Électricité',
        title: 'Électricien bâtiment pro',
        sub: 'Dépannage panne, tableau électrique, éclairage et mise aux normes',
        stacked: ['Panne rapide', 'Tableau', 'Éclairage'],
        pills: ['Contrôle sûreté', 'Disjoncteur', 'Sans coupure', 'Norme habitat'],
        miniTitle: 'Diagnostic tableau',
        menu: ['Dépannage', 'Tableau', 'Installation'],
        ogTitle: 'Électricien qualifié à proximité · Wasla',
        ogDesc: 'Pannes électriques, tableaux, éclairage moderne et câblage sécurisé.'
      },
      tr: {
        tag: 'Elektrik',
        title: 'Elektrik & Tesisat Ustası',
        sub: 'Arıza tespit, sigorta panosu, aydınlatma ve güvenli ev tesisatı',
        stacked: ['Arıza Çözüm', 'Sigorta Pano', 'Akıllı Aydınlatma'],
        pills: ['Kaçak Akım', 'Tam Güvenlik', 'Acil Destek', 'Temiz İşçilik'],
        miniTitle: 'Elektrik Kontrol',
        menu: ['Kısa Devre', 'Avize Montaj', 'Hat Çekimi'],
        ogTitle: 'Yakınındaki Elektrik Ustası · Wasla',
        ogDesc: 'Elektrik arızası, sigorta panosu ve aydınlatma kurulumunda hızlı ustalar.'
      },
      es: {
        tag: 'Electricidad',
        title: 'Electricista residencial Pro',
        sub: 'Detección de cortos, tableros de carga, iluminación y cableado',
        stacked: ['Cero cortos', 'Tableros', 'Iluminación LED'],
        pills: ['Test seguro', 'Tierra física', 'Visita ágil', 'Norma técnica'],
        miniTitle: 'Revisión panel',
        menu: ['Reparar falla', 'Tablero', 'Luminarias'],
        ogTitle: 'Electricistas certificados cerca de ti · Wasla',
        ogDesc: 'Tableros, iluminación moderna, fallas eléctricas y cableado residencial seguro.'
      }
    }
  },
  {
    id: 'craft-ac',
    slug: 'ac',
    file: 'craft-ac.png',
    group: 'craft',
    section: 'Craft · HVAC & Appliances',
    palette: THEMES.mintSun,
    diag: 'A',
    icon: 'snowflake',
    widget: 'craft',
    copy: {
      ar: {
        tag: 'التكييف والأجهزة',
        title: 'صيانة وشحن تكييفات وأجهزة',
        sub: 'غسيل كيميائي، شحن فريون أصلي، وتصليح ثلاجات وغسالات',
        stacked: ['شحن فريون', 'غسيل وتنظيف', 'أجهزة منزلية'],
        pills: ['تبريد فائق', 'كشف كمبروسر', 'قطع أصلية', 'صيانة بالمنزل'],
        miniTitle: 'تقرير تبريد التكييف',
        menu: ['شحن فريون', 'تنظيف كيميائي', 'ثلاجة/غسالة'],
        ogTitle: 'فني صيانة وشحن تكييفات وأجهزة منزلية · وصلة',
        ogDesc: 'تنظيف كيميائي، شحن فريون، تركيب وفحص تكييفات وثلاجات وغسالات.'
      },
      en: {
        tag: 'HVAC & Appliances',
        title: 'AC Service & Appliance Repair',
        sub: 'Deep coil clean, refrigerant refill, fridges & washers fixed at home',
        stacked: ['Gas Refill', 'Deep Coil Wash', 'Appliances'],
        pills: ['Zero Leak Check', 'Same-Day Fix', 'Quiet Run', 'Home Service'],
        miniTitle: 'Cooling Checkup',
        menu: ['Freon Refill', 'AC Deep Wash', 'Fridge/Washer'],
        ogTitle: 'AC Maintenance & Home Appliance Repair · Wasla',
        ogDesc: 'Chemical coil wash, refrigerant refill, AC install & appliance repair at home.'
      },
      zh: {
        tag: '空调家电维保',
        title: '空调加氟清洗与家电维修',
        sub: '深度拆洗高温杀菌、原厂冷媒补充、冰箱洗衣机上门检修',
        stacked: ['环保加氟', '拆机深洗', '冰洗维修'],
        pills: ['快速制冷', '压缩机检测', '透明价目', '上门免搬运'],
        miniTitle: '空调检测单',
        menu: ['补充冷媒', '深度清洗', '冰箱洗衣机'],
        ogTitle: '空调清洗加氟与家电上门维修 · Wasla',
        ogDesc: '专业技师上门提供空调移机拆洗、补冷媒及冰箱洗衣机故障修复。'
      },
      de: {
        tag: 'Klima & Geräte',
        title: 'Klima-Service & Haushaltsgeräte',
        sub: 'Klimawartung, Kältemittel, Kühlschrank- & Waschmaschinen-Reparatur',
        stacked: ['Kältemittel', 'Innenreinigung', 'Großgeräte'],
        pills: ['Effizienz-Test', 'Vor-Ort-Dienst', 'Ersatzteile', 'Klarer Preis'],
        miniTitle: 'Klima-Wartung',
        menu: ['Kältemittel', 'Filter-Check', 'Waschmaschine'],
        ogTitle: 'Klima-Service & Hausgeräte-Reparatur · Wasla',
        ogDesc: 'Wartung, Kältemittel, Reinigung und Reparatur von Kühl- und Waschgeräten.'
      },
      ru: {
        tag: 'Климат и техника',
        title: 'Кондиционеры и ремонт техники',
        sub: 'Чистка, заправка фреоном, ремонт холодильников и стиральных машин',
        stacked: ['Заправка фреон', 'Мойка блоков', 'Быт. техника'],
        pills: ['Тест холода', 'На дому', 'Запчасти', 'Точно в срок'],
        miniTitle: 'Диагностика сплита',
        menu: ['Фреон', 'Антибактерия', 'Холодильник'],
        ogTitle: 'Обслуживание кондиционеров и ремонт техники · Wasla',
        ogDesc: 'Чистка, дозаправка фреоном, монтаж кондиционеров и ремонт бытовой техники.'
      },
      fr: {
        tag: 'Clim & Électro',
        title: 'Climatisation & Électroménager',
        sub: 'Nettoyage complet, recharge gaz, frigos et lave-linge à domicile',
        stacked: ['Recharge gaz', 'Nettoyage clim', 'Électroménager'],
        pills: ['Froid optimal', 'Sur place', 'Pièces fiables', 'Devis net'],
        miniTitle: 'Bilan climatisation',
        menu: ['Gaz frigo', 'Désinfection', 'Lave-linge'],
        ogTitle: 'Entretien climatisation et électroménager · Wasla',
        ogDesc: 'Recharge gaz, nettoyage profond, pose clim et dépannage gros électroménager.'
      },
      tr: {
        tag: 'Klima & Beyaz Eşya',
        title: 'Klima Bakım & Beyaz Eşya Tamiri',
        sub: 'İlaçlı klima temizliği, gaz dolumu, buzdolabı ve çamaşır makinesi',
        stacked: ['Gaz Dolumu', 'Detaylı Bakım', 'Beyaz Eşya'],
        pills: ['Yüksek Soğutma', 'Yerinde Servis', 'Garantili Parça', 'Hızlı Randevu'],
        miniTitle: 'Klima Servis Fişi',
        menu: ['Gaz Şarjı', 'Petek Yıkama', 'Buzdolabı'],
        ogTitle: 'Klima Bakımı ve Beyaz Eşya Tamiri · Wasla',
        ogDesc: 'Klima gaz dolumu, detaylı temizlik ve yerinde beyaz eşya onarım servisi.'
      },
      es: {
        tag: 'Clima y Hogar',
        title: 'Aire Acondicionado y Línea Blanca',
        sub: 'Mantenimiento químico, carga de gas, refri y lavadoras a domicilio',
        stacked: ['Carga de gas', 'Lavado profundo', 'Línea blanca'],
        pills: ['Frío óptimo', 'Sin fugas', 'Cita en casa', 'Precio justo'],
        miniTitle: 'Chequeo de clima',
        menu: ['Recarga gas', 'Limpieza', 'Lavadora'],
        ogTitle: 'Servicio de aire acondicionado y línea blanca · Wasla',
        ogDesc: 'Lavado técnico, carga de gas, instalación y reparación de electrodomésticos.'
      }
    }
  },
  {
    id: 'craft-carpentry',
    slug: 'carpentry',
    file: 'craft-carpentry.png',
    group: 'craft',
    section: 'Craft · Carpentry & Woodwork',
    palette: THEMES.peachMint,
    diag: 'B',
    icon: 'hammer',
    widget: 'craft',
    copy: {
      ar: {
        tag: 'النجارة والأثاث',
        title: 'نجار أثاث ومطابخ وتفصيل',
        sub: 'تفصيل غرف ومطابخ، تصليح أبواب وكوالين بأعلى دقة',
        stacked: ['تفصيل مطابخ', 'غرف ودواليب', 'أبواب وكوالين'],
        pills: ['مقاسات دقيقة', 'خشب متين', 'تركيب سريع', 'تشطيب نظيف'],
        miniTitle: 'مقايسة خشب ومطبخ',
        menu: ['تفصيل مطبخ', 'تعديل باب', 'فك وتركيب'],
        ogTitle: 'نجار أثاث ومطابخ وتفصيل قريب منك · وصلة',
        ogDesc: 'تصنيع وإصلاح غرف النوم والأبواب والمطابخ بأعلى دقة في منطقتك.'
      },
      en: {
        tag: 'Craft · Carpentry',
        title: 'Custom Carpentry & Cabinetry',
        sub: 'Kitchens, wardrobes, doors, hinges & precision wood furniture',
        stacked: ['Kitchen Units', 'Custom Closets', 'Doors & Locks'],
        pills: ['Exact Measure', 'Solid Timber', 'Clean Finish', 'Fast Assembly'],
        miniTitle: 'Cabinet Measurement',
        menu: ['Kitchens', 'Wardrobes', 'Door Repair'],
        ogTitle: 'Custom Carpentry, Cabinets & Furniture Repair · Wasla',
        ogDesc: 'Precision kitchens, custom closets, door fitting and wood furniture repair nearby.'
      },
      zh: {
        tag: '木工定制',
        title: '木工家具定制与橱柜安装',
        sub: '全屋衣柜橱柜量尺定制、实木修补及门锁五金安装调整',
        stacked: ['橱柜定制', '衣柜收纳', '门窗合页'],
        pills: ['精准测量', '环保板材', '严谨收口', '拆装快修'],
        miniTitle: '木作尺寸清单',
        menu: ['定制橱柜', '家具修补', '门锁调整'],
        ogTitle: '本地专业木工定制与家具修补 · Wasla',
        ogDesc: '定制衣柜橱柜、门窗铰链维修及全屋家具拆装服务。'
      },
      de: {
        tag: 'Tischlerei',
        title: 'Tischler & Möbelbau vor Ort',
        sub: 'Küchenmontage, Einbauschränke, Türen & präzise Holzarbeiten',
        stacked: ['Küchenbau', 'Einbauschrank', 'Türen & Schloss'],
        pills: ['Maßarbeit', 'Massivholz', 'Sauberer Schnitt', 'Montage'],
        miniTitle: 'Aufmaß Tischlerei',
        menu: ['Küche', 'Kleiderschrank', 'Tür-Justage'],
        ogTitle: 'Tischler, Küchen- & Möbelbau in der Nähe · Wasla',
        ogDesc: 'Maßgefertigte Schränke, Küchenmontage, Türen und feine Holzreparaturen.'
      },
      ru: {
        tag: 'Столярное дело',
        title: 'Плотник, мебель и кухни',
        sub: 'Сборка и ремонт кухонь, шкафов, дверей и столярка на заказ',
        stacked: ['Сборка кухонь', 'Шкафы-купе', 'Двери и замки'],
        pills: ['Точный замер', 'Крепкое дерево', 'Аккуратно', 'Быстрый выезд'],
        miniTitle: 'Замер и проект',
        menu: ['Кухня', 'Шкаф на заказ', 'Ремонт дверей'],
        ogTitle: 'Плотник, сборка мебели и ремонт дверей · Wasla',
        ogDesc: 'Сборка и изготовление шкафов, кухонь, врезка замков и реставрация дерева.'
      },
      fr: {
        tag: 'Menuiserie',
        title: 'Menuisier & Agencement bois',
        sub: 'Cuisines sur mesure, placards, portes, serrures et pose précise',
        stacked: ['Cuisines', 'Dressings', 'Portes & bois'],
        pills: ['Sur mesure', 'Bois robuste', 'Finition nette', 'Pose rapide'],
        miniTitle: 'Devis menuiserie',
        menu: ['Cuisine', 'Placards', 'Réglage porte'],
        ogTitle: 'Menuisier & pose de meubles sur mesure · Wasla',
        ogDesc: 'Fabrication et pose de cuisines, placards, portes et meubles bois.'
      },
      tr: {
        tag: 'Marangozluk',
        title: 'Marangoz, Mutfak & Dolap',
        sub: 'Özel ölçü mutfak, gardırop, kapı ayarı ve mobilya tamiri',
        stacked: ['Mutfak Dolabı', 'Özel Gardırop', 'Kapı & Kilit'],
        pills: ['Milimetrik Ölçü', 'Sağlam Ahşap', 'Temiz Montaj', 'Söküm Kurulum'],
        miniTitle: 'Marangoz Ölçüsü',
        menu: ['Mutfak', 'Dolap Tasarımı', 'Kapı Tamiri'],
        ogTitle: 'Marangozluk ve Özel Mobilya Ustası · Wasla',
        ogDesc: 'Mutfak dolabı, gardırop imalatı, kapı tamiri ve mobilya montajı.'
      },
      es: {
        tag: 'Carpintería',
        title: 'Carpintero, Cocinas y Clósets',
        sub: 'Cocinas integrales, clósets a medida, puertas y ajuste fino',
        stacked: ['Cocinas', 'Clósets', 'Puertas y chapa'],
        pills: ['Medida exacta', 'Madera firme', 'Acabado limpio', 'Armado ágil'],
        miniTitle: 'Diseño carpintería',
        menu: ['Cocina nueva', 'Clóset', 'Ajuste puerta'],
        ogTitle: 'Carpintería a medida y muebles cerca de ti · Wasla',
        ogDesc: 'Cocinas, armarios a medida, puertas y reparación de muebles con acabado profesional.'
      }
    }
  },
  {
    id: 'craft-painting',
    slug: 'painting',
    file: 'craft-painting.png',
    group: 'craft',
    section: 'Craft · Painting & Finishing',
    palette: THEMES.lavBlush,
    diag: 'A',
    icon: 'palette',
    widget: 'craft',
    copy: {
      ar: {
        tag: 'النقاشة والدهانات',
        title: 'نقاشة ودهانات وديكورات جبس',
        sub: 'تجهيز شقق بأحدث الدهانات، معجون ناعم وجبس بورد في الميعاد',
        stacked: ['دهان حديث', 'معجون تأسيس', 'جبس بورد'],
        pills: ['تغطية شاملة', 'خامات عالية', 'تسليم بالميعاد', 'نظافة تامة'],
        miniTitle: 'لوحة ألوان الشقة',
        menu: ['دهان كامل', 'جبس بورد', 'معالجة رطوبة'],
        ogTitle: 'نقاشة ودهانات وديكورات جبس قريبة منك · وصلة',
        ogDesc: 'تجهيز الشقق بأحدث خامات الدهان والجبس بورد والتسليم في الميعاد.'
      },
      en: {
        tag: 'Craft · Painting',
        title: 'Home Painting & Gypsum Decor',
        sub: 'Wall prep, smooth putty, modern finishes & drywall on schedule',
        stacked: ['Interior Coat', 'Wall Smoothing', 'Gypsum Ceiling'],
        pills: ['Drop Cloth Care', 'Pro Primer', 'Crisp Edges', 'On-Time Finish'],
        miniTitle: 'Color Swatch Spec',
        menu: ['Room Repaint', 'Gypsum Trim', 'Damp Primer'],
        ogTitle: 'Interior Painting & Gypsum Wall Finishing · Wasla',
        ogDesc: 'Clean residential painting, wall prep, modern textures and ceiling decor on time.'
      },
      zh: {
        tag: '墙面涂装',
        title: '墙面粉刷与吊顶造型装修',
        sub: '基层腻子找平、环保乳胶漆滚涂、防潮修补与石膏线造型',
        stacked: ['环保乳胶漆', '腻子找平', '吊顶石膏线'],
        pills: ['遮蔽防护', '抗裂打底', '均匀显色', '按期交付'],
        miniTitle: '家居配色方案',
        menu: ['全屋刷新', '石膏造型', '防潮修补'],
        ogTitle: '专业墙面粉刷、腻子修补与吊顶师傅 · Wasla',
        ogDesc: '提供家具遮蔽防护、细腻批灰及高品质乳胶漆涂刷施工。'
      },
      de: {
        tag: 'Malerarbeit',
        title: 'Maler, Lack & Trockenbau',
        sub: 'Saubere Wandanstriche, Spachteln, Tapezieren & Gipskarton fristgerecht',
        stacked: ['Innenanstrich', 'Glattspachtel', 'Trockenbau'],
        pills: ['Abdeckservice', 'Markenfarbe', 'Saubere Kanten', 'Termintreu'],
        miniTitle: 'Farbplan Raum',
        menu: ['Wohnung streichen', 'Gipskarton', 'Feuchteschutz'],
        ogTitle: 'Malerarbeiten & Innenausbau vor Ort · Wasla',
        ogDesc: 'Wände streichen, spachteln und moderne Trockenbaulösungen pünktlich fertig.'
      },
      ru: {
        tag: 'Малярка',
        title: 'Малярные работы и декор',
        sub: 'Шпаклёвка, покраска стен, обои и монтаж гипсокартона под ключ',
        stacked: ['Покраска стен', 'Шпаклёвка', 'Гипсокартон'],
        pills: ['Защита мебели', 'Ровный слой', 'Чёткие углы', 'Точно в срок'],
        miniTitle: 'Подбор палитры',
        menu: ['Покраска', 'Потолок ГКЛ', 'Откосы'],
        ogTitle: 'Малярные работы, покраска и декор стен · Wasla',
        ogDesc: 'Выравнивание и покраска стен, декоративная отделка и потолки из гипсокартона.'
      },
      fr: {
        tag: 'Peinture & Déco',
        title: 'Peinture intérieure & Plâtre',
        sub: 'Enduit lisse, peinture moderne, faux plafonds et finitions nettes',
        stacked: ['Peinture mur', 'Enduit lisse', 'Placo & staff'],
        pills: ['Protection sol', 'Sous-couche', 'Bords nets', 'Délai tenu'],
        miniTitle: 'Nuancier pièce',
        menu: ['Rénovation', 'Faux plafond', 'Traitement mur'],
        ogTitle: 'Peintre en bâtiment & décoration · Wasla',
        ogDesc: 'Enduits, peinture de qualité, faux plafonds et finitions impeccables chez vous.'
      },
      tr: {
        tag: 'Boya & Alçıpan',
        title: 'Boya Badana & Alçıpan Ustası',
        sub: 'Saten alçı, modern iç cephe boyası, asma tavan ve zamanında teslim',
        stacked: ['İç Cephe Boya', 'Saten Alçı', 'Asma Tavan'],
        pills: ['Eşya Koruma', 'Kaliteli Astar', 'Pürüzsüz Duvar', 'Gününden Teslim'],
        miniTitle: 'Renk Kartelası',
        menu: ['Daire Boyama', 'Alçıpan Dekor', 'Rutubet Önlem'],
        ogTitle: 'Boya Badana ve Alçıpan Dekorasyon · Wasla',
        ogDesc: 'Temiz daire boyama, saten alçı ve modern alçıpan uygulamalarında uzmanlar.'
      },
      es: {
        tag: 'Pintura y Yeso',
        title: 'Pintura residencial y Tablaroca',
        sub: 'Resane fino, pintura moderna, acabados y plafones a tiempo',
        stacked: ['Pintura muro', 'Resane liso', 'Plafón yeso'],
        pills: ['Cuidado total', 'Sellador pro', 'Bordes finos', 'Entrega puntual'],
        miniTitle: 'Paleta de color',
        menu: ['Pintar casa', 'Muro falso', 'Humedad'],
        ogTitle: 'Pintores y tablaroca residencial cerca · Wasla',
        ogDesc: 'Resane, pintura de interiores y plafones decorativos con limpieza garantizada.'
      }
    }
  },
  {
    id: 'craft-auto',
    slug: 'auto',
    file: 'craft-auto.png',
    group: 'craft',
    section: 'Craft · Auto Rescue & Mechanic',
    palette: THEMES.skySun,
    diag: 'B',
    icon: 'car',
    widget: 'radar',
    copy: {
      ar: {
        tag: 'إنقاذ وميكانيكا سيارات',
        title: 'ونش إنقاذ وميكانيكا سيارات',
        sub: 'سحب فوري على الطريق، فحص كمبيوتر وكهرباء سيارات متنقلة',
        stacked: ['ونش إنقاذ 24/7', 'فحص كمبيوتر', 'بطارية وكهرباء'],
        pills: ['تحديد GPS', 'وصول سريع', 'ميكانيكا متنقلة', 'أمان بالطريق'],
        miniTitle: 'إنقاذ طريق قريب',
        menu: ['طلب ونش', 'شحن بطارية', 'فحص كمبيوتر'],
        ogTitle: 'ونش إنقاذ وميكانيكا وكهرباء سيارات · وصلة',
        ogDesc: 'إنقاذ فوري على الطريق وفحص كمبيوتر وصيانة متنقلة طوال الأسبوع.'
      },
      en: {
        tag: 'Roadside & Auto',
        title: 'Tow Rescue & Mobile Mechanic',
        sub: '24/7 roadside towing, OBD scan, battery boost & auto electrics',
        stacked: ['24/7 Towing', 'OBD Diagnostics', 'Battery Boost'],
        pills: ['Live GPS Pin', 'Fast ETA', 'Mobile Repair', 'Safe Haul'],
        miniTitle: 'Roadside ETA Pin',
        menu: ['Flatbed Tow', 'Jump Start', 'Engine Scan'],
        ogTitle: '24/7 Roadside Tow Rescue & Auto Mechanics · Wasla',
        ogDesc: 'Immediate towing dispatch, mobile battery jump-starts and engine diagnostics near you.'
      },
      zh: {
        tag: '道路救援汽修',
        title: '24小时道路救援与流动汽修',
        sub: '故障拖车救援、电瓶搭电更换、车载电脑检测与电路快修',
        stacked: ['极速拖车', '电脑检测', '电瓶搭电'],
        pills: ['GPS 精准救援', '全天候响应', '上门维保', '透明收费'],
        miniTitle: '定位救援调度',
        menu: ['呼叫拖车', '搭电启动', '故障解码'],
        ogTitle: '附近 24 小时拖车救援与汽车上门维修 · Wasla',
        ogDesc: '实时定位呼叫附近救援拖车、车载故障码诊断与快速电瓶服务。'
      },
      de: {
        tag: 'Pannenhilfe & KFZ',
        title: 'Abschleppdienst & KFZ-Service',
        sub: 'Schnelle Pannenhilfe, Fehlerauslese, Batterie & mobiler Mechaniker',
        stacked: ['Abschlepper', 'OBD-Diagnose', 'Batteriehilfe'],
        pills: ['GPS-Ortung', 'Schnelle Anfahrt', 'Vor-Ort-Check', 'Rund um Uhr'],
        miniTitle: 'Pannen-Einsatz',
        menu: ['Abschleppen', 'Starthilfe', 'Steuergerät'],
        ogTitle: 'Abschleppdienst & mobiler KFZ-Service · Wasla',
        ogDesc: 'Schnelle Pannenhilfe, Batterie-Service und Fahrzeugdiagnose in deiner Umgebung.'
      },
      ru: {
        tag: 'Авто и эвакуатор',
        title: 'Эвакуатор и автосервис рядом',
        sub: 'Круглосуточный выезд, диагностика авто, запуск АКБ и автоэлектрик',
        stacked: ['Эвакуатор 24/7', 'Комп. тест', 'Запуск АКБ'],
        pills: ['Точный GPS', 'Быстрая подача', 'Выезд к авто', 'Надёжно'],
        miniTitle: 'Вызов на точку GPS',
        menu: ['Эвакуатор', 'Прикурить АКБ', 'Автоэлектрик'],
        ogTitle: 'Эвакуатор, автоэлектрик и выездной ремонт · Wasla',
        ogDesc: 'Срочный эвакуатор по геолокации, компьютерная диагностика и помощь на дороге.'
      },
      fr: {
        tag: 'Dépannage Auto',
        title: 'Remorquage & Mécanique mobile',
        sub: 'Dépannage route 24/7, diagnostic valise, batterie et électricité auto',
        stacked: ['Dépanneuse', 'Valise auto', 'Batterie'],
        pills: ['Position GPS', 'Arrivée rapide', 'Sur place', 'Sécurisé'],
        miniTitle: 'Alerte dépannage',
        menu: ['Remorquage', 'Câbles batterie', 'Diagnostic'],
        ogTitle: 'Dépannage auto & remorquage à proximité · Wasla',
        ogDesc: 'Assistance routière, remorquage, batterie et mécanique auto mobile près de vous.'
      },
      tr: {
        tag: 'Oto Kurtarma',
        title: 'Oto Çekici & Mobil Mekanik',
        sub: '7/24 yol yardımı, bilgisayarlı arıza tespiti, akü ve oto elektrik',
        stacked: ['7/24 Çekici', 'Arıza Cihazı', 'Akü Takviye'],
        pills: ['Canlı Konum', 'Hızlı Varış', 'Yerinde Tamir', 'Güvenli Taşıma'],
        miniTitle: 'Yol Yardım Çağrısı',
        menu: ['Çekici Çağır', 'Akü Desteği', 'Motor Testi'],
        ogTitle: '7/24 Oto Çekici ve Mobil Tamir · Wasla',
        ogDesc: 'Konumuna en yakın kurtarıcı, akü takviyesi ve yerinde oto tamir ustaları.'
      },
      es: {
        tag: 'Grúa y Mecánica',
        title: 'Grúa 24/7 y Mecánico móvil',
        sub: 'Rescate vial inmediato, escáner automotriz, batería y eléctrico',
        stacked: ['Grúa 24/7', 'Escáner OBD', 'Paso corriente'],
        pills: ['Pin GPS vivo', 'Llegada rápida', 'En tu punto', 'Traslado seguro'],
        miniTitle: 'Auxilio en ruta',
        menu: ['Pedir grúa', 'Batería', 'Diagnóstico'],
        ogTitle: 'Grúa de rescate y mecánica automotriz cerca · Wasla',
        ogDesc: 'Auxilio vial con ubicación exacta, escáner y asistencia mecánica a domicilio.'
      }
    }
  },
  {
    id: 'craft-cleaning',
    slug: 'cleaning',
    file: 'craft-cleaning.png',
    group: 'craft',
    section: 'Craft · Home & Office Cleaning',
    palette: THEMES.mintSun,
    diag: 'A',
    icon: 'sparkles',
    widget: 'craft',
    copy: {
      ar: {
        tag: 'النظافة والتعقيم',
        title: 'نظافة شاملة وتعقيم شقق ومكاتب',
        sub: 'تنظيف بعد التشطيب، غسيل بالبخار بفرق مجهزة في منطقتك',
        stacked: ['بعد التشطيب', 'غسيل بالبخار', 'تعقيم شامل'],
        pills: ['معدات حديثة', 'منظفات آمنة', 'فرق مدربة', 'نفس اليوم'],
        miniTitle: 'باقة نظافة متكاملة',
        menu: ['نظافة شقة', 'انتريه بالبخار', 'تعقيم مكاتب'],
        ogTitle: 'فرق نظافة شاملة وتعقيم شقق ومكاتب · وصلة',
        ogDesc: 'تنظيف ما بعد التشطيب وغسيل بالبخار بفرق مجهزة في منطقتك.'
      },
      en: {
        tag: 'Craft · Cleaning',
        title: 'Deep Home & Office Cleaning',
        sub: 'Post-renovation cleanup, steam upholstery care & trained crews',
        stacked: ['Post-Build Wash', 'Steam Care', 'Deep Sanitize'],
        pills: ['Eco Safe Soap', 'Equipped Crew', 'Spotless Glass', 'Same-Day Slot'],
        miniTitle: 'Steam Crew Sheet',
        menu: ['Full Home', 'Sofa Steam', 'Office Care'],
        ogTitle: 'Deep Home, Sofa Steam & Office Cleaning · Wasla',
        ogDesc: 'Post-renovation cleanup, steam sanitization and equipped teams ready nearby.'
      },
      zh: {
        tag: '深度保洁清洗',
        title: '家庭深层保洁与高温消杀',
        sub: '装修开荒保洁、布艺沙发高温蒸汽洗及办公室日常养护团队',
        stacked: ['开荒保洁', '高温蒸汽洗', '母婴级消杀'],
        pills: ['环保药剂', '专业器具', '分区擦拭', '当日可约'],
        miniTitle: '深度保洁清单',
        menu: ['全屋开荒', '沙发地毯洗', '企业保洁'],
        ogTitle: '附近开荒保洁与高温蒸汽消杀团队 · Wasla',
        ogDesc: '全套设备上门，提供退租保洁、新居开荒及家居布艺除螨洗护。'
      },
      de: {
        tag: 'Reinigung',
        title: 'Grundreinigung & Dampfpflege',
        sub: 'Bauendreinigung, Polster-Dampfpflege & geschulte Teams vor Ort',
        stacked: ['Endreinigung', 'Dampfwäsche', 'Desinfektion'],
        pills: ['Schutz-Mittel', 'Profi-Gerät', 'Streifenfrei', 'Soforttermin'],
        miniTitle: 'Reinigungsplan',
        menu: ['Wohnung', 'Sofa & Teppich', 'Büro-Service'],
        ogTitle: 'Gebäude- & Wohnungsreinigung vor Ort · Wasla',
        ogDesc: 'Bauendreinigung, Polsterpflege und gründliche Teams in deiner Nähe.'
      },
      ru: {
        tag: 'Клининг',
        title: 'Уборка квартир и химчистка',
        sub: 'Уборка после ремонта, паровая чистка мебели и выездные бригады',
        stacked: ['После ремонта', 'Парочистка', 'Дезинфекция'],
        pills: ['Эко-средства', 'Свой инвентарь', 'Стекло до блеска', 'День в день'],
        miniTitle: 'Чек-лист уборки',
        menu: ['Генеральная', 'Диван и ковры', 'Офисы'],
        ogTitle: 'Генеральная уборка и химчистка на дому · Wasla',
        ogDesc: 'Клининг после ремонта, паровая мойка мягкой мебели и проверенные бригады.'
      },
      fr: {
        tag: 'Nettoyage pro',
        title: 'Ménage profond & Vapeur',
        sub: 'Nettoyage fin de chantier, lavage vapeur canapés et équipes équipées',
        stacked: ['Fin chantier', 'Vapeur tissus', 'Désinfection'],
        pills: ['Produits sûrs', 'Matériel pro', 'Vitres nettes', 'Sous 24h'],
        miniTitle: 'Fiche nettoyage',
        menu: ['Grand ménage', 'Canapé vapeur', 'Bureaux'],
        ogTitle: 'Nettoyage complet & vapeur à proximité · Wasla',
        ogDesc: 'Remise en état après travaux, nettoyage vapeur et équipes équipées près de vous.'
      },
      tr: {
        tag: 'Temizlik',
        title: 'Ev & Ofis Detaylı Temizlik',
        sub: 'İnşaat sonrası temizlik, buharlı koltuk yıkama ve donanımlı ekip',
        stacked: ['İnşaat Sonrası', 'Buharlı Yıkama', 'Hijyen Bakım'],
        pills: ['Güvenli Ürün', 'Tam Ekipman', 'Cam Silme', 'Aynı Gün Ekip'],
        miniTitle: 'Temizlik Listesi',
        menu: ['Detaylı Ev', 'Koltuk Yıkama', 'Ofis Temizliği'],
        ogTitle: 'Detaylı Ev ve Ofis Temizlik Ekipleri · Wasla',
        ogDesc: 'İnşaat sonrası temizlik, buharlı yıkama ve güvenilir temizlik ekipleri.'
      },
      es: {
        tag: 'Limpieza Pro',
        title: 'Limpieza profunda y Vapor',
        sub: 'Limpieza fin de obra, lavado a vapor de salas y brigadas equipadas',
        stacked: ['Post-obra', 'Lavado vapor', 'Sanitización'],
        pills: ['Insumos eco', 'Equipo propio', 'Vidrios limpios', 'Cita hoy'],
        miniTitle: 'Plan de limpieza',
        menu: ['Casa completa', 'Salas y tapiz', 'Oficinas'],
        ogTitle: 'Equipos de limpieza profunda y vapor cerca · Wasla',
        ogDesc: 'Limpieza residencial, post-obra y desinfección a vapor en tu zona.'
      }
    }
  },
  {
    id: 'cat-moving',
    slug: 'moving',
    file: 'cat-moving.png',
    group: 'category',
    section: 'Category · Moving & Cargo',
    palette: THEMES.peachMint,
    diag: 'B',
    icon: 'truck',
    widget: 'category',
    copy: {
      ar: {
        tag: 'قسم النقل والشحن',
        title: 'نقل عفش وشحن بضائع بأمان',
        sub: 'ونش رفع عفش، تغليف احترافي، ونقل وشحن بين جميع المحافظات',
        stacked: ['ونش رفع عفش', 'سيارات مغلقة', 'تغليف فوم'],
        pills: ['فك وتركيب', 'تتبع لحظي', '27 محافظة', 'سعر مسبق'],
        miniTitle: 'خدمات النقل المتاحة',
        menu: ['نقل شقة', 'ربع نقل', 'ونش رفع'],
        ogTitle: 'نقل عفش وشحن بضائع بأمان · وصلة',
        ogDesc: 'ونش رفع عفش، تغليف احترافي، ونقل وشحن بين جميع المحافظات بأقرب مقدمي الخدمة.'
      },
      en: {
        tag: 'Hub · Moving',
        title: 'Home Moving & Safe Freight',
        sub: 'Furniture hoist cranes, pro wrapping, pickups & intercity cargo',
        stacked: ['Hoist Cranes', 'Padded Vans', 'Pickup Loads'],
        pills: ['Pack & Wrap', 'Zero Scratch', 'Intercity', 'Upfront Quote'],
        miniTitle: 'Active Cargo Lanes',
        menu: ['Home Move', 'Pickup Van', 'Hoist Crane'],
        ogTitle: 'Safe Home Moving, Hoists & Intercity Cargo · Wasla',
        ogDesc: 'Professional packing crews, furniture hoists and reliable local or intercity cargo trucks.'
      },
      zh: {
        tag: '分类 · 搬家货运',
        title: '安心搬家与同城跨区货运',
        sub: '整屋防震打包、高空吊装搬运及面包货车同城跨省直达物流',
        stacked: ['高空吊装', '厢式货车', '气泡打包'],
        pills: ['拆装同步', '护角防磕', '全城直达', '一口价单'],
        miniTitle: '搬运物流车辆',
        menu: ['整屋搬家', '小货拉货', '大型吊装'],
        ogTitle: '安心搬家、高空吊装与货物运输 · Wasla',
        ogDesc: '专业防震包装搬运团队与厢式货车，安全直达各地点。'
      },
      de: {
        tag: 'Umzug & Fracht',
        title: 'Umzug, Transport & Möbellift',
        sub: 'Möbelaufzug, sichere Verpackung, Transporter & Fernfahrten',
        stacked: ['Möbellift', 'Kastenwagen', 'Schutzfolie'],
        pills: ['Auf- & Abbau', 'Kratzfrei', 'Fernverkehr', 'Festpreis'],
        miniTitle: 'Transport-Optionen',
        menu: ['Wohnungsumzug', 'Transporter', 'Möbellift'],
        ogTitle: 'Sicherer Umzug, Möbellift & Transport · Wasla',
        ogDesc: 'Umzugsteams mit Verpackung, Außenaufzug und zuverlässigen Transportern.'
      },
      ru: {
        tag: 'Перевозки',
        title: 'Переезд и доставка грузов',
        sub: 'Грузовые лифты, бережная упаковка, газели и межгород',
        stacked: ['Подъёмник', 'Фургон чистый', 'Упаковка'],
        pills: ['Разборка мебели', 'Без царапин', 'Межгород', 'Точная цена'],
        miniTitle: 'Виды транспорта',
        menu: ['Переезд дома', 'Газель', 'Грузовой лифт'],
        ogTitle: 'Квартирный переезд и грузоперевозки · Wasla',
        ogDesc: 'Грузчики с упаковкой, мебельные подъёмники и машины по городу и регионам.'
      },
      fr: {
        tag: 'Déménagement',
        title: 'Déménagement & Fret sécurisé',
        sub: 'Monte-meubles, emballage pro, utilitaires et trajets inter-villes',
        stacked: ['Monte-meubles', 'Camion capiton', 'Protection'],
        pills: ['Démontage pro', 'Zéro rayure', 'Toutes zones', 'Devis fixe'],
        miniTitle: 'Options transport',
        menu: ['Déménagement', 'Utilitaire', 'Monte-meubles'],
        ogTitle: 'Déménagement sécurisé & utilitaires · Wasla',
        ogDesc: 'Monte-meubles, cartons, utilitaires et transporteurs fiables près de chez vous.'
      },
      tr: {
        tag: 'Nakliye & Kargo',
        title: 'Güvenli Evden Eve Nakliyat',
        sub: 'Asansörlü taşıma, özel paketleme ve şehir içi/dışı yük araçları',
        stacked: ['Asansörlü', 'Kapalı Kasa', 'Patpat Sarım'],
        pills: ['Mobilya Söküm', 'Çiziksiz Taşıma', 'Şehirlerarası', 'Net Fiyat'],
        miniTitle: 'Nakliye Araçları',
        menu: ['Ev Taşıma', 'Kamyonet', 'Dış Asansör'],
        ogTitle: 'Asansörlü Evden Eve Nakliyat & Yük Taşıma · Wasla',
        ogDesc: 'Özenli paketleme, dış cephe asansörü ve güvenilir nakliye araçları bir arada.'
      },
      es: {
        tag: 'Mudanzas',
        title: 'Mudanzas y Fletes seguros',
        sub: 'Grúa elevadora, empaque profesional y fletes locales o nacionales',
        stacked: ['Grúa mueble', 'Camión cerrado', 'Empaque pro'],
        pills: ['Desarmado', 'Sin golpes', 'Rutas largas', 'Costo claro'],
        miniTitle: 'Unidades activas',
        menu: ['Mudanza hogar', 'Camioneta', 'Elevador'],
        ogTitle: 'Mudanzas seguras, grúas y fletes · Wasla',
        ogDesc: 'Equipos cuidadosos, embalaje reforzado y camiones confiables cerca de ti.'
      }
    }
  },
  {
    id: 'cat-maintenance',
    slug: 'maintenance',
    file: 'cat-maintenance.png',
    group: 'category',
    section: 'Category · Maintenance & Trades',
    palette: THEMES.studio,
    diag: 'A',
    icon: 'wrench',
    widget: 'category',
    copy: {
      ar: {
        tag: 'الصيانة والصنايعية',
        title: 'كل صنايعية الصيانة قريبين منك',
        sub: 'سباكة، كهرباء، نجارة، تكييف، نقاشة وألوميتال بتقييمات حقيقية',
        stacked: ['سباكة وكهرباء', 'تكييف وأجهزة', 'نجارة ونقاشة'],
        pills: ['11 حرفة متخصصة', 'أقرب فني', 'تقييم حقيقي', 'بدون سمسار'],
        miniTitle: 'أقسام الصيانة الحية',
        menu: ['سباكة', 'كهرباء', 'تكييف وتبريد'],
        ogTitle: 'صيانة منزلية وأمهر الصنايعية قريبين منك · وصلة',
        ogDesc: 'سباكة، كهرباء، نجارة، تكييف، نقاشة وألوميتال مع تقييمات صفقات حقيقية.'
      },
      en: {
        tag: 'Hub · Home Repair',
        title: 'All Skilled Home Trades Nearby',
        sub: 'Plumbing, electrical, carpentry, HVAC, painting & aluminum pros',
        stacked: ['Plumbing & Wire', 'HVAC & Fridge', 'Wood & Paint'],
        pills: ['11 Core Crafts', 'Verified Skills', 'Direct Rate', 'Fast Match'],
        miniTitle: 'Popular Home Trades',
        menu: ['Plumbing', 'Electrical', 'AC Repair'],
        ogTitle: 'Home Repair & Skilled Craftspeople Nearby · Wasla',
        ogDesc: '11 core home repair crafts with verified real-job reviews and direct booking.'
      },
      zh: {
        tag: '分类 · 维修工匠',
        title: '全品类居家维修师傅直连',
        sub: '水电暖、木工油漆、空调家电与门窗铝艺一应俱全',
        stacked: ['水暖电路', '空调家电', '木作涂装'],
        pills: ['11 大工种', '就近派遣', '完工互评', '直接商议'],
        miniTitle: '热门维修工种',
        menu: ['水暖疏通', '电路排查', '空调拆洗'],
        ogTitle: '居家维修与全品类专业工匠 · Wasla',
        ogDesc: '汇聚水工、电工、木工、涂刷与空调维修技师，真实口碑透明直约。'
      },
      de: {
        tag: 'Handwerk & Bau',
        title: 'Alle Handwerker direkt vor Ort',
        sub: 'Sanitär, Elektrik, Tischler, Klima, Maler & Metallbau mit echten Noten',
        stacked: ['Sanitär & Strom', 'Klima & Gerät', 'Holz & Farbe'],
        pills: ['11 Gewerke', 'Geprüft', 'Direktpreis', 'Schnell vor Ort'],
        miniTitle: 'Beliebte Gewerke',
        menu: ['Sanitär', 'Elektrik', 'Klimatechnik'],
        ogTitle: 'Handwerker & Hausreparatur in deiner Nähe · Wasla',
        ogDesc: '11 Handwerksbereiche mit echten Kundenbewertungen und direktem Kontakt.'
      },
      ru: {
        tag: 'Ремонт и мастера',
        title: 'Все домашние мастера рядом',
        sub: 'Сантехника, электрика, плотники, климат, малярка и сварка',
        stacked: ['Вода и свет', 'Климат и БТ', 'Дерево и ремонт'],
        pills: ['11 профессий', 'Ближний поиск', 'Честные отзывы', 'Напрямую'],
        miniTitle: 'Частые услуги',
        menu: ['Сантехника', 'Электрика', 'Кондиционеры'],
        ogTitle: 'Домашние мастера и ремонтные услуги · Wasla',
        ogDesc: '11 ремонтных направлений с реальными отзывами и быстрой связью.'
      },
      fr: {
        tag: 'Dépannage & Pro',
        title: 'Tous les corps de métier près',
        sub: 'Plomberie, électricité, menuiserie, clim, peinture avec vrais avis',
        stacked: ['Eau & Élec', 'Clim & Électro', 'Bois & Peinture'],
        pills: ['11 métiers', 'Artisans locaux', 'Avis certifiés', 'Zéro courtier'],
        miniTitle: 'Métiers demandés',
        menu: ['Plomberie', 'Électricité', 'Climatisation'],
        ogTitle: 'Artisans & dépannage habitat près de vous · Wasla',
        ogDesc: '11 métiers du bâtiment et dépannage avec avis vérifiés et contact direct.'
      },
      tr: {
        tag: 'Tamir & Usta',
        title: 'Tüm Tamir Ustaları Yakınında',
        sub: 'Tesisat, elektrik, marangoz, klima, boya ve alüminyum uzmanları',
        stacked: ['Tesisat & Akım', 'Klima & Cihaz', 'Ahşap & Boya'],
        pills: ['11 Uzman Dal', 'En Yakın Usta', 'Gerçek Puan', 'Aracısız'],
        miniTitle: 'Popüler Ustalar',
        menu: ['Sıhhi Tesisat', 'Elektrik', 'Klima Servis'],
        ogTitle: 'Ev Tamiratı ve Güvenilir Usta Ağı · Wasla',
        ogDesc: 'Tesisattan boyaya 11 uzmanlık dalında gerçek müşteri değerlendirmeleri.'
      },
      es: {
        tag: 'Oficios y Hogar',
        title: 'Todos los oficios cerca de ti',
        sub: 'Plomería, electricidad, carpintería, clima y pintura verificada',
        stacked: ['Agua y luz', 'Clima y hogar', 'Madera y muro'],
        pills: ['11 oficios', 'Técnico cercano', 'Reseña real', 'Trato directo'],
        miniTitle: 'Oficios top',
        menu: ['Plomería', 'Electricidad', 'Aire clima'],
        ogTitle: 'Reparaciones del hogar y oficios cerca · Wasla',
        ogDesc: '11 oficios especializados con reseñas reales de clientes y trato directo.'
      }
    }
  },
  {
    id: 'cat-digital',
    slug: 'digital',
    file: 'cat-services.png',
    group: 'category',
    section: 'Category · Digital Projects',
    palette: THEMES.sunLav,
    diag: 'B',
    icon: 'sparkle',
    widget: 'category',
    copy: {
      ar: {
        tag: 'قسم المشروعات الرقمية',
        title: 'تصميم وبرمجة وصناعة محتوى',
        sub: 'مصممين ومبرمجين وصناع محتوى جاهزين يحولوا فكرتك إلى مشروع حقيقي',
        stacked: ['هوية وتصميم', 'مواقع وتطبيقات', 'محتوى وسوشيال'],
        pills: ['عرض سعر واضح', 'ملف أعمال', 'تواصل مباشر', 'تقييمات حقيقية'],
        miniTitle: 'مجالات المشروعات',
        menu: ['تصميم جرافيك', 'برمجة ومواقع', 'محتوى وسوشيال'],
        ogTitle: 'مشروعات رقمية وتصميم وبرمجة · وصلة',
        ogDesc: 'اختار الشخص المناسب لمشروعك وقارن حتى 5 عروض سعر واضحة.'
      },
      en: {
        tag: 'Hub · Learning',
        title: 'Private Tutors & Skill Courses',
        sub: 'Top educators for K-12, languages, coding, math & career skills',
        stacked: ['School & Math', '8+ Languages', 'Coding & IT'],
        pills: ['1-on-1 Focus', 'Home / Online', 'Trial Lesson', 'Verified Edu'],
        miniTitle: 'Learning Tracks',
        menu: ['K-12 Tutoring', 'Languages', 'Programming'],
        ogTitle: 'Private Tutoring, Languages & Coding Mentors · Wasla',
        ogDesc: 'Connect with local tutors and practical instructors for school subjects, languages and coding.'
      },
      zh: {
        tag: '分类 · 教育培训',
        title: '本地私教辅导与语言编程课',
        sub: '中小学全科辅导、外语口语训练、编程入门与实用技能培训',
        stacked: ['全科家教', '外语陪练', '编程实战'],
        pills: ['上门或线上', '试听沟通', '按时计费', '名师直聊'],
        miniTitle: '热门学习课程',
        menu: ['学科一对一', '实用外语课', '编程与电脑'],
        ogTitle: '一对一家教、外语口语与编程培训 · Wasla',
        ogDesc: '严选身边优秀教师与技能教练，支持线下上门或线上高效辅导。'
      },
      de: {
        tag: 'Nachhilfe & Kurse',
        title: 'Privatlehrer & Praxis-Kurse',
        sub: 'Erfahrene Tutoren für Schule, Fremdsprachen, IT & Programmieren',
        stacked: ['Schul-Nachhilfe', 'Sprachkurse', 'Code & IT'],
        pills: ['Einzelunterricht', 'Vor Ort/Online', 'Probestunde', 'Geprüft'],
        miniTitle: 'Lernbereiche',
        menu: ['Nachhilfe', 'Sprachen', 'Programmierung'],
        ogTitle: 'Nachhilfe, Sprachkurse & IT-Training vor Ort · Wasla',
        ogDesc: 'Qualifizierte Lehrer für Schulstoff, Sprachen und Programmier-Coaches in deiner Nähe.'
      },
      ru: {
        tag: 'Обучение',
        title: 'Репетиторы, языки и IT-курсы',
        sub: 'Частные преподаватели для школы, иностранных языков и кода',
        stacked: ['Школа и ВУЗ', 'Языки мира', 'Код и IT'],
        pills: ['1-на-1 уроки', 'Дома / Онлайн', 'Пробный урок', 'Отзывы'],
        miniTitle: 'Направления уроков',
        menu: ['Репетиторы', 'Языки', 'Программирование'],
        ogTitle: 'Частные репетиторы, языки и программирование · Wasla',
        ogDesc: 'Проверенные преподаватели для школьников, языков и IT-специальностей.'
      },
      fr: {
        tag: 'Cours & Soutien',
        title: 'Professeurs & Cours sur mesure',
        sub: 'Soutien scolaire, langues vivantes, code informatique et remise à niveau',
        stacked: ['Soutien école', 'Langues', 'Code & Tech'],
        pills: ['Cours 1-à-1', 'Domicile/Visio', 'Cours essai', 'Profs fiables'],
        miniTitle: 'Parcours cours',
        menu: ['Soutien', 'Langues', 'Informatique'],
        ogTitle: 'Soutien scolaire, langues et cours d’informatique · Wasla',
        ogDesc: 'Trouvez des professeurs particuliers et formateurs près de chez vous sans frais.'
      },
      tr: {
        tag: 'Eğitim & Kurs',
        title: 'Özel Ders & Beceri Kursları',
        sub: 'Okul takviye, yabancı dil, yazılım ve pratik mesleki eğitimler',
        stacked: ['Okul Takviye', 'Yabancı Dil', 'Kodlama & IT'],
        pills: ['Birebir İlgi', 'Ev / Online', 'Deneme Dersi', 'Onaylı Eğitmen'],
        miniTitle: 'Eğitim Dalları',
        menu: ['Özel Ders', 'Dil Eğitimi', 'Yazılım Kursu'],
        ogTitle: 'Özel Ders, Yabancı Dil ve Yazılım Eğitmenleri · Wasla',
        ogDesc: 'Bölgenizdeki deneyimli öğretmenlerle doğrudan ders planlayın.'
      },
      es: {
        tag: 'Clases y Cursos',
        title: 'Tutorías y Cursos prácticos',
        sub: 'Profesores particulares de escuela, idiomas, programación y más',
        stacked: ['Apoyo escolar', 'Idiomas', 'Código e IT'],
        pills: ['1 a 1 real', 'Presencial/Zoom', 'Clase prueba', 'Reseñas'],
        miniTitle: 'Áreas de clase',
        menu: ['Tutorías', 'Idiomas', 'Programación'],
        ogTitle: 'Clases particulares, idiomas y programación · Wasla',
        ogDesc: 'Conecta con tutores locales e instructores prácticos sin comisiones.'
      }
    }
  },
  {
    id: 'cat-market',
    slug: 'market',
    file: 'cat-market.png',
    group: 'category',
    section: 'Category · Local Market & Used',
    palette: THEMES.lavBlush,
    diag: 'A',
    icon: 'tag',
    widget: 'category',
    copy: {
      ar: {
        tag: 'بيع وشرا ومستعمل',
        title: 'بيع وشرا ومستعمل موثوق حولك',
        sub: 'موبايلات، أجهزة كهربائية، عفش وموتوسيكلات بمعاينة مباشرة في مدينتك',
        stacked: ['موبايلات وتقنية', 'أجهزة كهربائية', 'عفش وسيارات'],
        pills: ['معاينة حية', 'بائع موثق', 'سوق مدينتك', 'بدون عمولة'],
        miniTitle: 'عروض المستعمل الآن',
        menu: ['موبايلات', 'أجهزة منزل', 'عفش ومعدات'],
        ogTitle: 'بيع وشرا ومستعمل موثوق في منطقتك · وصلة',
        ogDesc: 'موبايلات، أجهزة، عفش وسيارات بين أيدٍ موثوقة وتفاوض مباشر في مدينتك.'
      },
      en: {
        tag: 'Hub · Local Market',
        title: 'Trusted Local Buy, Sell & Used',
        sub: 'Phones, appliances, clean furniture & gear verified in your neighborhood',
        stacked: ['Electronics', 'Appliances', 'Home & Auto'],
        pills: ['Inspect First', 'Local Pickup', 'Direct Deal', 'Zero Fees'],
        miniTitle: 'Verified Listings',
        menu: ['Smartphones', 'Appliances', 'Furniture'],
        ogTitle: 'Trusted Local Buy, Sell & Pre-Owned Goods · Wasla',
        ogDesc: 'Trade electronics, appliances, furniture and gear directly with verified neighbors.'
      },
      zh: {
        tag: '分类 · 二手集市',
        title: '同城靠谱二手交易与闲置好物',
        sub: '数码手机、家用电器、精品家具与代步工具同城面交安心检验',
        stacked: ['手机数码', '二手家电', '家居车品'],
        pills: ['当面验货', '实名卖家', '附近自提', '零交易费'],
        miniTitle: '热门同城闲置',
        menu: ['数码电子', '大家电', '实木家具'],
        ogTitle: '同城安全二手闲置、数码与家居交易 · Wasla',
        ogDesc: '邻居间直接沟通议价、同城实地验货交接，杜绝中介套路。'
      },
      de: {
        tag: 'Marktplatz',
        title: 'Gebraucht & Lokal Kaufen/Verkaufen',
        sub: 'Smartphones, Elektrogeräte, Möbel & Technik sicher direkt vor Ort prüfen',
        stacked: ['Elektronik', 'Hausgeräte', 'Möbel & KFZ'],
        pills: ['Vor-Ort-Check', 'Geprüfte Nutzer', 'Ohne Provision', 'Direktkauf'],
        miniTitle: 'Aktive Angebote',
        menu: ['Smartphones', 'Elektro', 'Möbel'],
        ogTitle: 'Sicherer Lokal-Marktplatz & Gebrauchtwaren · Wasla',
        ogDesc: 'Technik, Geräte, Möbel und Fahrzeuge direkt in deiner Nachbarschaft handeln.'
      },
      ru: {
        tag: 'Б/У и покупки',
        title: 'Проверенная барахолка рядом',
        sub: 'Смартфоны, техника, мебель и вещи с личным осмотром в вашем районе',
        stacked: ['Электроника', 'Быт. техника', 'Мебель и авто'],
        pills: ['Осмотр лично', 'Рядом с домом', 'Прямой торг', '0% комиссии'],
        miniTitle: 'Свежие лоты рядом',
        menu: ['Смартфоны', 'Техника', 'Мебель Б/У'],
        ogTitle: 'Локальные покупки и проверенные Б/У товары · Wasla',
        ogDesc: 'Покупайте и продавайте электронику, технику и мебель напрямую без комиссий.'
      },
      fr: {
        tag: 'Marché local',
        title: 'Achat, Vente & Occasion fiable',
        sub: 'Mobiles, électroménager, meubles et équipement vérifiés en direct',
        stacked: ['Électronique', 'Électroménager', 'Meubles'],
        pills: ['Visite directe', 'Vendeurs sûrs', 'Sans frais', 'Remise locale'],
        miniTitle: 'Annonces proches',
        menu: ['Téléphones', 'Électro', 'Mobilier'],
        ogTitle: 'Achat & vente d’occasion de proximité · Wasla',
        ogDesc: 'Échangez mobiles, appareils et meubles en toute confiance près de chez vous.'
      },
      tr: {
        tag: 'Yerel Pazar',
        title: 'Yakında Güvenli Alım Satım',
        sub: 'Telefon, beyaz eşya, temiz mobilya ve araçlarda görerek elden ticaret',
        stacked: ['Elektronik', 'Beyaz Eşya', 'Mobilya & Araç'],
        pills: ['Yerinde Gör', 'Onaylı Satıcı', 'Sıfır Komisyon', 'Yakın Teslim'],
        miniTitle: 'Güvenli İlanlar',
        menu: ['Telefonlar', 'Ev Aletleri', 'Mobilya'],
        ogTitle: 'Güvenli Yerel İkinci El ve İlanlar · Wasla',
        ogDesc: 'Mahallenizde cihaz, mobilya ve eşyaları aracısız görerek alıp satın.'
      },
      es: {
        tag: 'Mercado local',
        title: 'Compra y Venta segura cerca',
        sub: 'Celulares, electrodomésticos y muebles revisados mano a mano',
        stacked: ['Electrónica', 'Línea blanca', 'Muebles y más'],
        pills: ['Revisión en mano', 'Vecinos reales', 'Sin comisión', 'Trato directo'],
        miniTitle: 'Artículos locales',
        menu: ['Celulares', 'Aparatos', 'Muebles'],
        ogTitle: 'Compra, venta y seminuevos locales · Wasla',
        ogDesc: 'Negocia celulares, muebles y artículos verificados directamente en tu ciudad.'
      }
    }
  },
  {
    id: 'cat-services',
    slug: 'services',
    file: 'cat-services.png',
    group: 'category',
    section: 'Category · Teams & Pro Services',
    palette: THEMES.skySun,
    diag: 'B',
    icon: 'briefcase',
    widget: 'category',
    copy: {
      ar: {
        tag: 'الشركات والخدمات',
        title: 'شركات وفرق خدمات متكاملة',
        sub: 'تشطيب وديكور، تمريض منزلي، تصوير ومونتاج وتخليص أوراق باحترافية',
        stacked: ['تشطيب وديكور', 'تمريض منزلي', 'تصوير وتصميم'],
        pills: ['فرق متخصصة', 'تنسيق كامل', 'جدول منظم', 'تقييمات موثقة'],
        miniTitle: 'حجز فرق متخصصة',
        menu: ['تشطيب', 'رعاية منزلية', 'تصوير ومونتاج'],
        ogTitle: 'شركات وفرق خدمات متكاملة قريبة منك · وصلة',
        ogDesc: 'تشطيب وديكور، تمريض منزلي، تصوير وتخليص أوراق بأعلى احترافية.'
      },
      en: {
        tag: 'Hub · Pro Teams',
        title: 'Full-Service Teams & Studios',
        sub: 'Interior finishing, home nursing care, media shoots & paperwork pros',
        stacked: ['Interior Design', 'Home Nursing', 'Photo & Video'],
        pills: ['Equipped Teams', 'End-to-End', 'Clear Timeline', 'Rated Pros'],
        miniTitle: 'Managed Service Teams',
        menu: ['Remodeling', 'Home Care', 'Creative Studio'],
        ogTitle: 'Interior Finishing, Care & Creative Service Teams · Wasla',
        ogDesc: 'Turnkey renovation teams, certified home care nurses, photography and admin support.'
      },
      zh: {
        tag: '分类 · 专业团队',
        title: '综合生活服务与整包团队',
        sub: '室内装修设计、居家护理陪护、摄影剪辑制作及事务代办服务',
        stacked: ['家装设计', '居家陪护', '摄影设计'],
        pills: ['整包省心', '分工明确', '排期透明', '好评团队'],
        miniTitle: '专业服务项目',
        menu: ['室内装潢', '健康陪护', '影像设计'],
        ogTitle: '室内设计装修、护理与影像创意服务团队 · Wasla',
        ogDesc: '聚合正规装修队、居家护理人员及商业视觉创作团队。'
      },
      de: {
        tag: 'Teams & Firmen',
        title: 'Komplett-Teams & Fachdienste',
        sub: 'Innenausbau, häusliche Pflege, Foto-Produktion & Buchhaltungs-Hilfe',
        stacked: ['Innenausbau', 'Pflegedienst', 'Foto & Design'],
        pills: ['Feste Teams', 'Rundum-Service', 'Fester Zeitplan', 'Bewertet'],
        miniTitle: 'Service-Pakete',
        menu: ['Renovierung', 'Häusliche Pflege', 'Kreativ-Studio'],
        ogTitle: 'Fachteams für Innenausbau, Pflege & Kreativ · Wasla',
        ogDesc: 'Zuverlässige Teams für Komplettausbau, Pflege, Fotografie und Bürodienste.'
      },
      ru: {
        tag: 'Компании и бригады',
        title: 'Команды и сервисы под ключ',
        sub: 'Отделка и дизайн, домашний уход, фото-видеосъемка и документы',
        stacked: ['Дизайн и ремонт', 'Домашний уход', 'Фото и видео'],
        pills: ['Свои бригады', 'Полный цикл', 'Точный график', 'Отзывы'],
        miniTitle: 'Готовые решения',
        menu: ['Отделка', 'Мед. уход', 'Медиастудия'],
        ogTitle: 'Комплексные сервисы, бригады и дизайн · Wasla',
        ogDesc: 'Дизайнеры, бригады отделки, сиделки, фотографы и деловая помощь.'
      },
      fr: {
        tag: 'Équipes & Services',
        title: 'Équipes complètes & Studios pros',
        sub: 'Décoration intérieure, soins à domicile, photo-vidéo et gestion',
        stacked: ['Déco & travaux', 'Soins domicile', 'Photo & design'],
        pills: ['Équipes clés', 'Clé en main', 'Planning clair', 'Certifiés'],
        miniTitle: 'Prestations pros',
        menu: ['Aménagement', 'Aide à domicile', 'Studio média'],
        ogTitle: 'Équipes travaux, soins et création près de vous · Wasla',
        ogDesc: 'Équipes de rénovation, soins infirmiers, studios photo et services dédiés.'
      },
      tr: {
        tag: 'Ekipler & Şirket',
        title: 'Profesyonel Hizmet Ekipleri',
        sub: 'İç mimari tadilat, evde bakım, fotoğraf çekimi ve danışmanlık',
        stacked: ['Tadilat Ekibi', 'Evde Bakım', 'Çekim & Tasarım'],
        pills: ['Anahtar Teslim', 'Uzman Kadro', 'Planlı Süreç', 'Doğrulanmış'],
        miniTitle: 'Kurumsal Hizmet',
        menu: ['İç Dekorasyon', 'Sağlık Destek', 'Medya Stüdyo'],
        ogTitle: 'Tadilat, Evde Bakım ve Stüdyo Ekipleri · Wasla',
        ogDesc: 'Anahtar teslim tadilat ekipleri, evde hemşirelik ve yaratıcı medya çözümleri.'
      },
      es: {
        tag: 'Equipos Pro',
        title: 'Equipos y Servicios integrales',
        sub: 'Remodelación y diseño, cuidado en casa, fotografía y trámites',
        stacked: ['Acabados pro', 'Cuidado hogar', 'Foto y diseño'],
        pills: ['Llave en mano', 'Equipo completo', 'Fechas claras', 'Evaluados'],
        miniTitle: 'Servicios clave',
        menu: ['Diseño interior', 'Enfermería', 'Estudio visual'],
        ogTitle: 'Equipos de acabados, cuidados y diseño · Wasla',
        ogDesc: 'Briga­das integrales de remodelación, cuidados en casa y producción creativa.'
      }
    }
  },
  {
    id: 'cat-wholesale',
    slug: 'wholesale',
    file: 'cat-wholesale.png',
    group: 'category',
    section: 'Category · Wholesale & B2B Supply',
    palette: THEMES.peachMint,
    diag: 'A',
    icon: 'package',
    widget: 'category',
    copy: {
      ar: {
        tag: 'التجارة وتوريد الجملة',
        title: 'تجارة وتوريد جملة مباشر',
        sub: 'مواد بناء ومستلزمات محلات وتوريد تجاري بأسعار المصنع للموقع',
        stacked: ['مواد بناء', 'مستلزمات محلات', 'توريد مصانع'],
        pills: ['أسعار جملة', 'شحن للموقع', 'فواتير رسمية', 'تواصل مباشر'],
        miniTitle: 'طلبية توريد مباشر',
        menu: ['مواد تشطيب', 'تجهيز محلات', 'تعاقد جملة'],
        ogTitle: 'تجارة وتوريد جملة مباشرة بسعر المصنع · وصلة',
        ogDesc: 'مواد بناء ومستلزمات محلات وتوريد تجاري بأسعار المصنع وتوصيل للموقع.'
      },
      en: {
        tag: 'Hub · Wholesale B2B',
        title: 'Direct Wholesale & Trade Supply',
        sub: 'Building materials, retail stock & bulk goods straight to site',
        stacked: ['Site Materials', 'Retail Stock', 'Factory Lots'],
        pills: ['Factory Rate', 'Site Delivery', 'Bulk Ready', 'Direct Trade'],
        miniTitle: 'Bulk Supply Order',
        menu: ['Construction', 'Shop Stock', 'B2B Quotes'],
        ogTitle: 'Direct Wholesale Supplies & Trade Delivery · Wasla',
        ogDesc: 'Source building supplies, retail inventory and bulk orders directly from suppliers.'
      },
      zh: {
        tag: '分类 · 批发直采',
        title: '源头工厂直供与商铺批发',
        sub: '建材主材、门店耗材百货与工地批量采买一站直发配送',
        stacked: ['建材主材', '门店进货', '工厂直发'],
        pills: ['出厂报价', '直达工地', '大宗集采', '源头对接'],
        miniTitle: '大宗供货询盘',
        menu: ['装修建材', '百货耗材', '长期供应'],
        ogTitle: '源头批发采购与工地物料直发 · Wasla',
        ogDesc: '建材装潢主材、门店物料与企采大宗供货厂家直接报价配送。'
      },
      de: {
        tag: 'Großhandel B2B',
        title: 'Direkter Großhandel & Baustoffe',
        sub: 'Baustoffe, Ladenbedarf & Großmengen zu Werkspreisen bis vor Ort',
        stacked: ['Baustoffe', 'Ladenbedarf', 'Werkslieferung'],
        pills: ['Ab-Werk-Preis', 'Anlieferung', 'Großmengen', 'Direkthandel'],
        miniTitle: 'B2B-Bestellung',
        menu: ['Baumaterial', 'Handelsware', 'Großabnahme'],
        ogTitle: 'Direkter Großhandel & Baustofflieferung · Wasla',
        ogDesc: 'Baustoffe, Ladenausstattung und Mengenlieferungen direkt vom Großhändler.'
      },
      ru: {
        tag: 'Опт и поставки',
        title: 'Прямой опт и поставки на объект',
        sub: 'Стройматериалы, товары для магазинов и партии с доставкой со склада',
        stacked: ['Стройматериалы', 'Для магазинов', 'Со склада'],
        pills: ['Оптовые цены', 'До объекта', 'Крупные партии', 'Без наценок'],
        miniTitle: 'Оптовый заказ',
        menu: ['Стройбаза', 'Торговый опт', 'Контракт'],
        ogTitle: 'Прямые оптовые поставки и стройматериалы · Wasla',
        ogDesc: 'Закупайте стройматериалы, инвентарь и товарные партии напрямую от поставщиков.'
      },
      fr: {
        tag: 'Commerce & Gros',
        title: 'Vente en gros & Pro B2B',
        sub: 'Matériaux de chantier, stock boutiques et gros volumes livrés',
        stacked: ['Matériaux BTP', 'Stock boutique', 'Prix usine'],
        pills: ['Tarifs gros', 'Livré sur site', 'Volumes pros', 'Direct négoce'],
        miniTitle: 'Commande gros B2B',
        menu: ['Chantier BTP', 'Rayons pro', 'Devis palette'],
        ogTitle: 'Grossiste direct, matériaux & fournitures pros · Wasla',
        ogDesc: 'Approvisionnement matériaux, équipement magasin et gros volumes en direct.'
      },
      tr: {
        tag: 'Toptan Tedarik',
        title: 'Fabrikadan Doğrudan Toptan',
        sub: 'İnşaat malzemesi, mağaza ürünleri ve şantiyeye doğrudan teslimat',
        stacked: ['Yapı Malzemesi', 'Esnaf Stoğu', 'Fabrika Çıkışı'],
        pills: ['Toptan Fiyat', 'Adrese Teslim', 'Palet Sipariş', 'Doğrudan Alım'],
        miniTitle: 'Toptan Talep Fişi',
        menu: ['Yapı & Boya', 'Mağaza Sarf', 'Toplu Alım'],
        ogTitle: 'Fabrikadan Toptan Malzeme ve Ticari Tedarik · Wasla',
        ogDesc: 'Yapı malzemeleri ve ticari stok alımlarında doğrudan üretici ve toptancılarla buluşun.'
      },
      es: {
        tag: 'Mayoreo B2B',
        title: 'Comercio y Abasto al Mayoreo',
        sub: 'Material de obra, surtido de tienda y lotes directo a tu punto',
        stacked: ['Obra y material', 'Surtido local', 'Precio planta'],
        pills: ['Tarifa mayor', 'Envío en sitio', 'Cargas pro', 'Trato directo'],
        miniTitle: 'Pedido mayorista',
        menu: ['Material obra', 'Inventario', 'Lotes B2B'],
        ogTitle: 'Proveedores al mayoreo y materiales de obra · Wasla',
        ogDesc: 'Cotiza materiales, surtido comercial y pedidos por volumen directo con distribuidores.'
      }
    }
  },
  {
    id: 'feat-radar',
    slug: 'radar',
    file: 'feat-radar.png',
    group: 'feature',
    section: 'Feature · Live Distance Radar',
    palette: THEMES.mintSun,
    diag: 'B',
    icon: 'radar',
    widget: 'radar',
    copy: {
      ar: {
        tag: 'رادار الأقرب بالكيلومتر',
        title: 'رادار الأقرب إليك بالكيلومتر',
        sub: 'شاهد أقرب الطلبات والفنيين المتاحين حول موقعك لحظة بلحظة',
        stacked: ['تغطية 1–10 كم', 'فرز الأقرب', 'متاح الآن'],
        pills: ['تحديد اختياري', 'عرض المسافة', 'خريطة ذكية', 'وصول أسرع'],
        miniTitle: 'نطاق الرادار القريب',
        menu: ['ضمن 2 كم', 'ضمن 5 كم', 'كل المدينة'],
        ogTitle: 'رادار الأقرب إليك بالكيلومتر على وصلة',
        ogDesc: 'شاهد أقرب الطلبات والفنيين المتاحين حول موقعك لحظة بلحظة.'
      },
      en: {
        tag: 'Feature · Distance Radar',
        title: 'Live Kilometer Proximity Radar',
        sub: 'Spot the closest active pros & urgent requests sorted by km',
        stacked: ['1–5 km Radius', 'Closest Sort', 'Live Active'],
        pills: ['Optional GPS', 'Exact Distance', 'City Fallback', 'Faster Visit'],
        miniTitle: 'Active Radar Sweep',
        menu: ['Within 2 km', 'Within 5 km', 'All Districts'],
        ogTitle: 'Live Kilometer Proximity Radar · Wasla',
        ogDesc: 'Find the closest verified technicians and service requests sorted by real distance.'
      },
      zh: {
        tag: '核心功能 · 距离雷达',
        title: '附近实时公里级距离雷达',
        sub: '按公里距离实时排列周边的活跃技师与紧急服务需求',
        stacked: ['1-5公里圈', '由近到远', '实时接单'],
        pills: ['定位可选', '精确距离', '城市兜底', '极速上门'],
        miniTitle: '雷达实时扫描',
        menu: ['2公里内', '5公里内', '全城浏览'],
        ogTitle: '实时公里级同城服务雷达 · Wasla',
        ogDesc: '实时发现离您最近的空档技师与新发布需求，按距离智能排序。'
      },
      de: {
        tag: 'Funktion · Live-Radar',
        title: 'Kilometer-Radar in deiner Nähe',
        sub: 'Sieh aktive Handwerker & Anfragen nach echter Entfernung sortiert',
        stacked: ['1–5 km Kreis', 'Nächste zuerst', 'Sofort aktiv'],
        pills: ['GPS optional', 'Distanz in km', 'Stadt-Modus', 'Schneller da'],
        miniTitle: 'Radar-Reichweite',
        menu: ['Im 2 km Kreis', 'Im 5 km Kreis', 'Ganze Stadt'],
        ogTitle: 'Entfernungs-Radar nach Kilometern · Wasla',
        ogDesc: 'Entdecke aktive Profis und Aufträge sortiert nach echter Entfernung in deiner Umgebung.'
      },
      ru: {
        tag: 'Функция · Радар',
        title: 'Живой радар расстояний (км)',
        sub: 'Находите ближайших свободных мастеров и заказы рядом с вами',
        stacked: ['Радиус 1–5 км', 'Ближе всех', 'В сети'],
        pills: ['GPS по желанию', 'Точность в км', 'По городу', 'Быстрый выезд'],
        miniTitle: 'Сканер округи',
        menu: ['До 2 км', 'До 5 км', 'Весь город'],
        ogTitle: 'Радар ближайших мастеров и заказов в км · Wasla',
        ogDesc: 'Мгновенная сортировка исполнителей и заявок по расстоянию от вашей локации.'
      },
      fr: {
        tag: 'Fonction · Radar km',
        title: 'Radar de proximité au kilomètre',
        sub: 'Repérez en direct les artisans disponibles et demandes les plus proches',
        stacked: ['Rayon 1–5 km', 'Plus proches', 'Actif live'],
        pills: ['GPS optionnel', 'Distance réelle', 'Par ville', 'Arrivée vite'],
        miniTitle: 'Portée radar locale',
        menu: ['Moins de 2 km', 'Moins de 5 km', 'Toute ville'],
        ogTitle: 'Radar de proximité en kilomètres · Wasla',
        ogDesc: 'Visualisez les pros et demandes classés par distance réelle autour de vous.'
      },
      tr: {
        tag: 'Özellik · Radar',
        title: 'Kilometre Bazlı Yakınlık Radarı',
        sub: 'Çevrendeki müsait ustaları ve yeni talepleri mesafeye göre gör',
        stacked: ['1–5 km Alan', 'En Yakın Sıra', 'Anlık Aktif'],
        pills: ['İsteğe Bağlı GPS', 'Net Mesafe', 'Şehir Modu', 'Hızlı Ulaşım'],
        miniTitle: 'Yakın Alan Radarı',
        menu: ['2 km Çevre', '5 km Çevre', 'Tüm Şehir'],
        ogTitle: 'Kilometre Bazlı Canlı Yakınlık Radarı · Wasla',
        ogDesc: 'Konumunuza en yakın aktif ustaları ve iş taleplerini mesafeye göre sıralayın.'
      },
      es: {
        tag: 'Radar en vivo',
        title: 'Radar por kilómetros cerca',
        sub: 'Ubica profesionales libres y pedidos cercanos ordenados por km',
        stacked: ['Radio 1–5 km', 'Más cerca', 'Activos hoy'],
        pills: ['GPS opcional', 'Distancia real', 'Por ciudad', 'Visita ágil'],
        miniTitle: 'Barrido de radar',
        menu: ['Hasta 2 km', 'Hasta 5 km', 'Toda ciudad'],
        ogTitle: 'Radar de proximidad por kilómetros · Wasla',
        ogDesc: 'Encuentra técnicos disponibles y solicitudes activas según la distancia real.'
      }
    }
  },
  {
    id: 'feat-quotes',
    slug: 'quotes',
    file: 'feat-quotes.png',
    group: 'feature',
    section: 'Feature · Compare Live Quotes',
    palette: THEMES.sunLav,
    diag: 'A',
    icon: 'scales',
    widget: 'quotes',
    copy: {
      ar: {
        tag: 'مقارنة عروض الأسعار',
        title: 'قارن العروض واختر الأنسب',
        sub: 'شاهد التقييم والخبرة والسعر بين عدة عروض في طلب واحد بشفافية',
        stacked: ['أفضل سعر', 'أعلى تقييم', 'أقرب وقت'],
        pills: ['عروض متعددة', 'مقارنة عادلة', 'تاريخ التسليم', 'اختيار حر'],
        miniTitle: 'لوحة مقارنة العروض',
        menu: ['حسب السعر', 'حسب التقييم', 'حسب المسافة'],
        ogTitle: 'قارن عروض الأسعار واختر الأنسب على وصلة',
        ogDesc: 'قارن التقييم والخبرة والسعر بين عدة عروض في طلب واحد بشفافية تامة.'
      },
      en: {
        tag: 'Feature · Quote Matrix',
        title: 'Compare Live Quotes Side by Side',
        sub: 'Review price, rating & experience across multiple offers on one request',
        stacked: ['Best Value', 'Top Rated', 'Fastest ETA'],
        pills: ['Multi-Offer', 'Transparent', 'Zero Pressure', 'Pick Free'],
        miniTitle: '3-Quote Comparison',
        menu: ['Lowest Price', 'Top Score', 'Nearest Pro'],
        ogTitle: 'Compare Multiple Service Quotes Side by Side · Wasla',
        ogDesc: 'Weigh price, verified experience and ratings across multiple offers in one view.'
      },
      zh: {
        tag: '功能 · 报价对比',
        title: '多方实时报价透明对比',
        sub: '在同一个需求中同时对比价格、评分与师傅从业经验，择优选择',
        stacked: ['高性价比', '五星好评', '最快上门'],
        pills: ['多方报价', '全程透明', '自由挑选', '零隐藏费'],
        miniTitle: '报价对比矩阵',
        menu: ['按报价低高', '按星级排序', '按距离排序'],
        ogTitle: '服务报价实时对比与择优挑选 · Wasla',
        ogDesc: '一单获取多个师傅实名报价，清晰比对价格与过往评价后再做决定。'
      },
      de: {
        tag: 'Angebotsvergleich',
        title: 'Angebote fair & klar vergleichen',
        sub: 'Preise, Bewertungen & Erfahrung mehrerer Anbieter in einer Ansicht',
        stacked: ['Bester Preis', 'Top bewertet', 'Schnellster'],
        pills: ['Mehrere Angebote', 'Volle Klarheit', 'Kein Zwang', 'Freie Wahl'],
        miniTitle: 'Angebots-Vergleich',
        menu: ['Preis', 'Bewertung', 'Entfernung'],
        ogTitle: 'Handwerker-Angebote direkt vergleichen · Wasla',
        ogDesc: 'Vergleiche mehrere Angebote transparent nach Preis, Bewertung und Verfügbarkeit.'
      },
      ru: {
        tag: 'Сравнение цен',
        title: 'Сравнивайте цены и отзывы сразу',
        sub: 'Несколько откликов на одну заявку: рейтинг, опыт и цена наглядно',
        stacked: ['Выгоднее', 'Высший балл', 'Быстрее всех'],
        pills: ['Много откликов', 'Честно', 'Свободный выбор', 'Без переплат'],
        miniTitle: 'Таблица предложений',
        menu: ['По цене', 'По отзывам', 'По опыту'],
        ogTitle: 'Сравнение предложений мастеров в одном окне · Wasla',
        ogDesc: 'Выбирайте лучшего исполнителя по цене, рейтингу и реальному опыту.'
      },
      fr: {
        tag: 'Comparateur devis',
        title: 'Comparez les devis en un clin d’œil',
        sub: 'Mettez en balance tarif, note et expérience pour chaque demande',
        stacked: ['Meilleur prix', 'Mieux noté', 'Plus rapide'],
        pills: ['Multi-devis', 'Transparent', 'Sans pression', 'Libre choix'],
        miniTitle: 'Tableau des devis',
        menu: ['Prix croissant', 'Meilleure note', 'Plus proche'],
        ogTitle: 'Comparateur de devis transparent · Wasla',
        ogDesc: 'Comparez prix, notes vérifiées et disponibilités entre plusieurs artisans.'
      },
      tr: {
        tag: 'Teklif Kıyaslama',
        title: 'Teklifleri Yan Yana Karşılaştır',
        sub: 'Tek talepte gelen fiyat, deneyim ve puanları şeffafça karşılaştır',
        stacked: ['En İyi Fiyat', 'Yüksek Puan', 'Erken Randevu'],
        pills: ['Çoklu Teklif', 'Şeffaf Ekran', 'Özgür Seçim', 'Ek Ücret Yok'],
        miniTitle: 'Teklif Tablosu',
        menu: ['Fiyata Göre', 'Puana Göre', 'Yakınlığa Göre'],
        ogTitle: 'Gelen Teklifleri Şeffafça Karşılaştır · Wasla',
        ogDesc: 'Bir talepte birden çok ustanın teklifini fiyat ve puana göre karşılaştırın.'
      },
      es: {
        tag: 'Comparador',
        title: 'Compara ofertas lado a lado',
        sub: 'Evalúa precio, calificación y experiencia en un mismo pedido',
        stacked: ['Mejor tarifa', 'Mejor nota', 'Más cercano'],
        pills: ['Varios pros', 'Transparente', 'Sin presiones', 'Tú eliges'],
        miniTitle: 'Matriz de cotización',
        menu: ['Por precio', 'Por estrellas', 'Por distancia'],
        ogTitle: 'Compara varias ofertas en un mismo lugar · Wasla',
        ogDesc: 'Analiza tarifas, experiencia y reputación entre cotizaciones con claridad.'
      }
    }
  },
  {
    id: 'feat-estimator',
    slug: 'estimator',
    file: 'feat-estimator.png',
    group: 'feature',
    section: 'Feature · Budget Estimator',
    palette: THEMES.peachMint,
    diag: 'B',
    icon: 'calculator',
    widget: 'quotes',
    copy: {
      ar: {
        tag: 'حاسبة متوسط الأسعار',
        title: 'حاسبة الميزانية ومتوسط السوق',
        sub: 'اعرف التقدير العملي للمصنعية والخامات قبل نشر طلبك على وصلة',
        stacked: ['نطاق عادل', 'خامات ومصنعية', 'تحديد سريع'],
        pills: ['تقدير فوري', 'شفافية مالية', 'قبل النشر', 'تفاوض ذكي'],
        miniTitle: 'تقدير التكلفة المتوقعة',
        menu: ['حد أدنى', 'متوسط السوق', 'شامل الخامات'],
        ogTitle: 'حاسبة الميزانية ومتوسط الأسعار على وصلة',
        ogDesc: 'تقدير عملي لتكلفة المصنعية والخامات قبل نشر طلبك على وصلة.'
      },
      en: {
        tag: 'Budget Guide',
        title: 'Smart Service Cost Estimator',
        sub: 'Gauge fair labor & material ranges before posting your request',
        stacked: ['Fair Range', 'Labor + Parts', 'Zero Guesswork'],
        pills: ['Market Guide', 'Pre-Post', 'Clear Budget', 'Smart Quote'],
        miniTitle: 'Estimated Cost Band',
        menu: ['Standard Fix', 'Avg Market', 'Full Parts'],
        ogTitle: 'Service Budget & Average Price Estimator · Wasla',
        ogDesc: 'Know realistic labor and material cost ranges before you publish your service request.'
      },
      zh: {
        tag: '预算评估',
        title: '施工费用与市场均价估算器',
        sub: '发布需求前掌握合理人工及辅材费用区间，拒绝虚高报价',
        stacked: ['合理区间', '工费材料分开', '心中有数'],
        pills: ['行情参考', '发布前测算', '透明预算', '从容议价'],
        miniTitle: '预算测算刻度',
        menu: ['基础人工', '市场均价', '全包预算'],
        ogTitle: '服务预算与市场参考价估算器 · Wasla',
        ogDesc: '提前了解本地人工及耗材大致费用范围，让发布预算更有依据。'
      },
      de: {
        tag: 'Kostenrechner',
        title: 'Budget- & Preis-Kalkulator',
        sub: 'Realistische Arbeits- & Materialspannen vor der Anfrage abschätzen',
        stacked: ['Faire Spanne', 'Arbeit & Teil', 'Klare Sicht'],
        pills: ['Marktwerte', 'Vor Buchung', 'Ohne Rätsel', 'Klarer Rahmen'],
        miniTitle: 'Kostenschätzung',
        menu: ['Basispreis', 'Durchschnitt', 'Inkl. Material'],
        ogTitle: 'Budget-Rechner & Richtpreise · Wasla',
        ogDesc: 'Praktische Kostenspanne für Arbeitszeit und Material vorab einschätzen.'
      },
      ru: {
        tag: 'Калькулятор цен',
        title: 'Оценка бюджета до публикации',
        sub: 'Понятный ориентир по стоимости работы и материалов до заказа',
        stacked: ['Справедливо', 'Работа + части', 'Без сюрпризов'],
        pills: ['Рынок цен', 'До публикации', 'Умный бюджет', 'Торг проще'],
        miniTitle: 'Диапазон стоимости',
        menu: ['Минимум', 'Средняя цена', 'Под ключ'],
        ogTitle: 'Калькулятор бюджета и средних цен услуг · Wasla',
        ogDesc: 'Помогает заранее оценить стоимость работ и материалов перед поиском мастера.'
      },
      fr: {
        tag: 'Simulateur coûts',
        title: 'Estimez le budget de vos travaux',
        sub: 'Fourchette réaliste main-d’œuvre et fournitures avant publication',
        stacked: ['Prix juste', 'Pose & pièces', 'Aperçu net'],
        pills: ['Repère marché', 'Avant envoi', 'Budget maîtrisé', 'Négocier juste'],
        miniTitle: 'Fourchette estimée',
        menu: ['Basique', 'Tarif moyen', 'Matériel inclus'],
        ogTitle: 'Estimateur de budget & tarifs moyens · Wasla',
        ogDesc: 'Évaluez les fourchettes de main-d’œuvre et fournitures avant de demander des devis.'
      },
      tr: {
        tag: 'Bütçe Rehberi',
        title: 'Akıllı İş Maliyet Hesaplayıcı',
        sub: 'Talep açmadan önce işçilik ve malzeme ortalamasını kolayca öğren',
        stacked: ['Adil Aralık', 'İşçilik + Parça', 'Net Tahmin'],
        pills: ['Piyasa Rehberi', 'İlan Öncesi', 'Bütçe Kontrol', 'Bilinçli Seçim'],
        miniTitle: 'Tahmini Bütçe Çubuğu',
        menu: ['Temel Bakım', 'Ortalama', 'Malzeme Dahil'],
        ogTitle: 'İşçilik ve Bütçe Hesaplayıcı · Wasla',
        ogDesc: 'Talebinizi yayınlamadan önce tahmini işçilik ve malzeme tutarını görün.'
      },
      es: {
        tag: 'Guía de costos',
        title: 'Calculadora de presupuesto',
        sub: 'Conoce rangos reales de mano de obra y material antes de publicar',
        stacked: ['Rango justo', 'Mano + piezas', 'Sin sorpresas'],
        pills: ['Guía mercado', 'Antes de pedir', 'Presupuesto claro', 'Mejor trato'],
        miniTitle: 'Estimación rango',
        menu: ['Básico', 'Promedio', 'Con material'],
        ogTitle: 'Estimador de costos y presupuesto de servicios · Wasla',
        ogDesc: 'Calcula rangos prácticos de mano de obra y materiales antes de recibir ofertas.'
      }
    }
  },
  {
    id: 'feat-chat',
    slug: 'chat',
    file: 'feat-chat.png',
    group: 'feature',
    section: 'Feature · Encrypted Direct Chat',
    palette: THEMES.lavBlush,
    diag: 'A',
    icon: 'chat',
    widget: 'chat',
    copy: {
      ar: {
        tag: 'دردشة فورية ومباشرة',
        title: 'تواصل بالصوت والصور والموقع',
        sub: 'رسائل سريعة بمشاركة دقيقة على الخريطة وإشعار القراءة الفعلي ✓✓',
        stacked: ['رسائل صوتية', 'تحديد خريطة', 'علامة القراءة'],
        pills: ['قراءة حقيقية ✓✓', 'خزنة وسائط', 'ترجمة فورية', 'سريع وآمن'],
        miniTitle: 'محادثة مباشرة نشطة',
        menu: ['مشاركة موقع', 'فويس صوتي', 'بطاقة اتفاق'],
        ogTitle: 'تواصل مباشر بالصوت والصور والموقع على وصلة',
        ogDesc: 'دردشة فورية مع مشاركة الموقع بدقة الخريطة ورسائل صوتية واضحة.'
      },
      en: {
        tag: 'Feature · Live Chat',
        title: 'Voice, Photo & Pin Drop Chat',
        sub: 'Real-time thread with GPS pins, voice notes & true open-chat ticks ✓✓',
        stacked: ['Voice Notes', 'Map Pin Drop', 'True Seen ✓✓'],
        pills: ['Media Vault', 'Live Translate', 'Deal Card', 'Private Thread'],
        miniTitle: 'Active Thread Card',
        menu: ['Drop Map Pin', 'Voice Note', 'Send Deal'],
        ogTitle: 'Instant Chat with Voice, Photos & Map Pin · Wasla',
        ogDesc: 'Coordinate cleanly with live location pins, crisp voice notes and real seen receipts.'
      },
      zh: {
        tag: '功能 · 即时通讯',
        title: '语音、实拍图片与精准地图直聊',
        sub: '实时收发高清语音、施工图片、地图定位与真实已读双勾确认',
        stacked: ['清晰语音', '精准地图点', '真实已读 ✓✓'],
        pills: ['媒体文件库', '多语种翻译', '价格协议卡', '私密防窥'],
        miniTitle: '实时聊天窗口',
        menu: ['发送位置', '发送语音', '发起协议卡'],
        ogTitle: '即时沟通：语音、图文与位置共享 · Wasla',
        ogDesc: '支持语音留言、现场图片传输与地图位置精准对齐，沟通一步到位。'
      },
      de: {
        tag: 'Direkt-Chat',
        title: 'Chat mit Sprache, Foto & Karte',
        sub: 'Sofortiger Austausch mit Standort-Pin, Sprachnotiz & echten Haken ✓✓',
        stacked: ['Sprachnotiz', 'Karten-Pin', 'Echt gelesen ✓✓'],
        pills: ['Medien-Tresor', 'Übersetzer', 'Deal-Karte', 'Privat-Modus'],
        miniTitle: 'Aktiver Chat',
        menu: ['Standort teilen', 'Sprachnotiz', 'Deal senden'],
        ogTitle: 'Direkt-Chat mit Sprache, Fotos & Standort · Wasla',
        ogDesc: 'Klarer Austausch per Sprachnotiz, Fotos, Kartenpunkt und echten Lesebestätigungen.'
      },
      ru: {
        tag: 'Чат и медиа',
        title: 'Чат с голосом, фото и картой',
        sub: 'Быстрая переписка с точкой на карте, голосовыми и статусом ✓✓',
        stacked: ['Голосовые', 'Точка карты', 'Статус прочтения'],
        pills: ['Архив медиа', 'Автоперевод', 'Карта сделки', 'Приватность'],
        miniTitle: 'Диалог в чате',
        menu: ['Геопозиция', 'Аудиосообщение', 'Сделка'],
        ogTitle: 'Удобный чат с фото, голосом и точкой карты · Wasla',
        ogDesc: 'Отправляйте фото задачи, голосовые сообщения и геометку прямо в чате.'
      },
      fr: {
        tag: 'Messagerie live',
        title: 'Chat vocal, photos & carte',
        sub: 'Échange rapide avec point GPS précis, notes vocales et vraie lecture ✓✓',
        stacked: ['Messages vocaux', 'Point carte', 'Lecture réelle ✓✓'],
        pills: ['Coffre médias', 'Traduction', 'Carte d’accord', 'Sécurisé'],
        miniTitle: 'Fil de discussion',
        menu: ['Envoyer lieu', 'Note vocale', 'Carte accord'],
        ogTitle: 'Chat instantané avec vocal, photos et carte · Wasla',
        ogDesc: 'Partagez des photos, notes vocales et points carte avec confirmation réelle.'
      },
      tr: {
        tag: 'Anlık Sohbet',
        title: 'Ses, Fotoğraf & Konum Sohbeti',
        sub: 'Harita konum paylaşımı, sesli mesaj ve gerçek okundu bilgisi ✓✓',
        stacked: ['Sesli Mesaj', 'Harita Pini', 'Gerçek Okundu ✓✓'],
        pills: ['Medya Kasası', 'Anlık Çeviri', 'Anlaşma Kartı', 'Gizli Sohbet'],
        miniTitle: 'Aktif Sohbet',
        menu: ['Konum Gönder', 'Ses Kaydı', 'Anlaşma Kartı'],
        ogTitle: 'Sesli, Fotoğraflı ve Konumlu Anlık Sohbet · Wasla',
        ogDesc: 'Harita üzerinden konum atın, sesli mesaj gönderin ve güvenle anlaşın.'
      },
      es: {
        tag: 'Chat directo',
        title: 'Chat con voz, fotos y mapa',
        sub: 'Mensajes ágiles con ubicación GPS exacta y lectura real ✓✓',
        stacked: ['Notas de voz', 'Pin de mapa', 'Visto real ✓✓'],
        pills: ['Bóveda media', 'Traductor vivo', 'Tarjeta trato', 'Privado'],
        miniTitle: 'Conversación viva',
        menu: ['Enviar punto', 'Nota de voz', 'Crear trato'],
        ogTitle: 'Chat en vivo con voz, fotos y mapa · Wasla',
        ogDesc: 'Coordina con ubicación exacta en mapa, audios claros y confirmación real.'
      }
    }
  },
  {
    id: 'feat-vault',
    slug: 'vault',
    file: 'feat-vault.png',
    group: 'feature',
    section: 'Feature · Passcode Chat Lock',
    palette: THEMES.sunLav,
    diag: 'B',
    icon: 'lock',
    widget: 'vault',
    copy: {
      ar: {
        tag: 'خزنة قفل الدردشة',
        title: 'خزنة قفل الدردشة برمز مركب',
        sub: 'حماية محلية برمز من 6 خانات يجمع الحروف والأرقام مع إخفاء الأسماء',
        stacked: ['6 خانات مركبة', 'حروف + أرقام', 'إخفاء المعاينة'],
        pills: ['قفل فوري', 'حماية الاسم', 'خزنة مستقلة', 'خصوصية تامة'],
        miniTitle: 'تأمين برمز مركّب',
        menu: ['قفل محادثة', 'تغيير الرمز', 'إخفاء التنبيه'],
        ogTitle: 'خزنة قفل الدردشة برمز متطور على وصلة',
        ogDesc: 'خصوصية كاملة بمستوى تشفير محلي ورمز أمان مركب لحماية محادثاتك.'
      },
      en: {
        tag: 'Feature · Privacy Vault',
        title: '6-Char Alphanumeric Chat Lock',
        sub: 'Protect sensitive threads with combined letters + digits & blurred preview',
        stacked: ['6-Char Code', 'Letters + Digits', 'Stealth Blur'],
        pills: ['Zero Leak', 'Custom Vault', 'Master Reset', 'Privacy Guard'],
        miniTitle: 'Alphanumeric Code Gate',
        menu: ['Lock Thread', 'Update Code', 'Hide Sender'],
        ogTitle: '6-Character Alphanumeric Chat Lock Vault · Wasla',
        ogDesc: 'Lock private chats using strong 6-character letter & number codes with hidden previews.'
      },
      zh: {
        tag: '隐私保护 · 密码锁',
        title: '字母数字组合 6 位对话安全锁',
        sub: '支持英文字母与数字混排密码保护敏感会话，并自动隐藏消息姓名',
        stacked: ['6位复合密码', '字母 + 数字', '消息防偷窥'],
        pills: ['本地安全锁', '姓名隐藏', '独立保险箱', '防误触解锁'],
        miniTitle: '6 位混合密码验证',
        menu: ['锁定此会话', '修改主密码', '隐藏预览'],
        ogTitle: '6 位字母数字复合对话隐私锁 · Wasla',
        ogDesc: '使用字母和数字混合设置的 6 位安全密码锁定私密对话，全面隐藏头像与内容预览。'
      },
      de: {
        tag: 'Sicherheit · Tresor',
        title: '6-stelliger Kombi-Chat-Schutz',
        sub: 'Schütze sensible Chats mit Buchstaben + Ziffern & unsichtbarer Vorschau',
        stacked: ['6-Zeichen-Code', 'Buchstabe + Zahl', 'Vorschau-Schutz'],
        pills: ['Lokal versperrt', 'Name verdeckt', 'Sofort-Sperre', 'Privatsphäre'],
        miniTitle: 'Kombi-Code-Sperre',
        menu: ['Chat sperren', 'Code ändern', 'Namen tarnt'],
        ogTitle: 'Sicherer Chat-Tresor mit Kombi-Code · Wasla',
        ogDesc: 'Schütze private Verläufe mit 6-stelligem Code aus Buchstaben und Zahlen.'
      },
      ru: {
        tag: 'Приватный сейф',
        title: 'Сейф чата с кодом из букв и цифр',
        sub: '6-значный пароль (буквы + цифры) и скрытие имени собеседника',
        stacked: ['6 символов', 'Буквы + цифры', 'Скрыть текст'],
        pills: ['Локальный ключ', 'Скрытое имя', 'Сброс кода', 'Без следов'],
        miniTitle: 'Кодовый замок чата',
        menu: ['Закрыть чат', 'Сменить код', 'Скрыть превью'],
        ogTitle: 'Приватный сейф чата с комбинированным кодом · Wasla',
        ogDesc: 'Надёжная защита переписок 6-значным паролем из латинских букв и цифр.'
      },
      fr: {
        tag: 'Sécurité · Coffre',
        title: 'Coffre-fort chat alphanumérique',
        sub: 'Code 6 caractères mêlant lettres + chiffres et masquage des aperçus',
        stacked: ['Code 6 car.', 'Lettres + chiffres', 'Aperçu flouté'],
        pills: ['Verrou immédiat', 'Nom caché', 'Coffre privé', 'Haute sûreté'],
        miniTitle: 'Verrou 6 caractères',
        menu: ['Verrouiller', 'Changer code', 'Masquer nom'],
        ogTitle: 'Verrouillage de chat par code alphanumérique · Wasla',
        ogDesc: 'Protégez vos discussions avec un code combiné lettres et chiffres à 6 caractères.'
      },
      tr: {
        tag: 'Gizlilik Kasası',
        title: 'Harf & Rakam 6 Haneli Kasa Kilidi',
        sub: 'Hassas sohbetleri harf ve rakam karışımı 6 haneli şifreyle koruyun',
        stacked: ['6 Haneli Kod', 'Harf + Rakam', 'İsim Gizleme'],
        pills: ['Anında Kilit', 'Önizleme Gizli', 'Güçlü Parola', 'Tam Gizlilik'],
        miniTitle: 'Güvenli Kod Kapısı',
        menu: ['Sohbeti Kilitle', 'Şifre Güncelle', 'Bildirim Gizle'],
        ogTitle: 'Harf ve Rakam Kombinasyonlu Sohbet Kilidi · Wasla',
        ogDesc: 'Özel sohbetlerinizi harf ve rakam içeren 6 haneli güçlü kilit ile koruma altına alın.'
      },
      es: {
        tag: 'Bóveda PIN',
        title: 'Bloqueo alfanumérico de 6 dígitos',
        sub: 'Protege chats con combinación obligatoria de letras + números y privacidad',
        stacked: ['6 caracteres', 'Letras + cifras', 'Modo discreto'],
        pills: ['Cierre rápido', 'Nombre oculto', 'Cambio de PIN', 'Máxima cautela'],
        miniTitle: 'Compuerta alfanumérica',
        menu: ['Bloquear chat', 'Cambiar código', 'Ocultar vista'],
        ogTitle: 'Bloqueo alfanumérico de chats en Wasla',
        ogDesc: 'Resguarda tus conversaciones privadas con clave combinada de letras y números.'
      }
    }
  },
  {
    id: 'feat-reviews',
    slug: 'reviews',
    file: 'feat-reviews.png',
    group: 'feature',
    section: 'Feature · Verified Job Reviews',
    palette: THEMES.studio,
    diag: 'A',
    icon: 'star',
    widget: 'deal',
    copy: {
      ar: {
        tag: 'تقييمات موثّقة فقط',
        title: 'تقييمات حقيقية بعد إتمام الخدمة',
        sub: 'كل تقييم على وصلة مرتبط بطلب مكتمل فعلياً لمنع التقييمات الوهمية',
        stacked: ['تقييم بعد الإتمام', 'صفر مجاملات', 'تاريخ واضح'],
        pills: ['5 نجوم حقيقية', 'معاملة موثقة', 'شفافية كاملة', 'ثقة المجتمع'],
        miniTitle: 'ملخص تقييم العملاء',
        menu: ['تقييمات 5★', 'أعمال منجزة', 'سجل الثقة'],
        ogTitle: 'تقييمات حقيقية بعد إتمام الخدمة على وصلة',
        ogDesc: 'كل تقييم على وصلة مرتبط بطلب مكتمل فعلياً بين الطرفين.'
      },
      en: {
        tag: 'Verified Reviews',
        title: 'Reviews Only From Real Deals',
        sub: 'Every rating is linked to an actual completed job between both sides',
        stacked: ['Post-Job Only', 'Zero Fake Stars', 'Dated Record'],
        pills: ['5-Star Meter', 'Verified Pair', 'Honest Feedback', 'Public History'],
        miniTitle: 'Verified Score Board',
        menu: ['Top Ratings', 'Done Deals', 'Client Notes'],
        ogTitle: 'Verified Job Reviews Built on Real Deals · Wasla',
        ogDesc: 'Every review comes strictly from a confirmed finished request — never fabricated.'
      },
      zh: {
        tag: '口碑 · 真实评价',
        title: '仅限真实完单后的可信评价',
        sub: '每一条星级与评语均严格绑定真实双方确认完工的订单',
        stacked: ['完工后评价', '杜绝刷单', '时间可溯'],
        pills: ['五星维度', '实名成交', '全程公开', '社区互信'],
        miniTitle: '服务评价看板',
        menu: ['高分榜', '完单纪录', '客户寄语'],
        ogTitle: '真实订单背书的星级口碑系统 · Wasla',
        ogDesc: '杜绝虚假刷好评，每一条评价都来自双方确认完毕的真实订单。'
      },
      de: {
        tag: 'Echte Bewertungen',
        title: 'Bewertungen nur nach Auftragsende',
        sub: 'Jede Stern-Bewertung ist fest an einen abgeschlossenen Auftrag gekoppelt',
        stacked: ['Nach Abschluss', 'Keine Fakes', 'Zeitstempel'],
        pills: ['5-Sterne-Skala', 'Echter Auftrag', 'Transparent', 'Vertrauen'],
        miniTitle: 'Bewertungs-Schnitt',
        menu: ['Bestnoten', 'Abgeschlossen', 'Kommentare'],
        ogTitle: 'Geprüfte Bewertungen nach echtem Abschluss · Wasla',
        ogDesc: 'Nur echte Kunden nach bestätigtem Projektabschluss können bewerten.'
      },
      ru: {
        tag: 'Честные отзывы',
        title: 'Отзывы только после сделки',
        sub: 'Каждая оценка привязана к реально завершённому заказу без накруток',
        stacked: ['По факту дела', 'Без накруток', 'Дата сделки'],
        pills: ['Рейтинг 5★', 'Обе стороны', 'Прозрачно', 'Доверие'],
        miniTitle: 'Карта отзывов',
        menu: ['Лучшие оценки', 'История дел', 'Отзывы людей'],
        ogTitle: 'Честные отзывы по реальным заказам · Wasla',
        ogDesc: 'Оставить отзыв можно только по завершённому заказу между клиентом и мастером.'
      },
      fr: {
        tag: 'Avis vérifiés',
        title: 'Avis uniquement sur vrais travaux',
        sub: 'Chaque note dépend d’une demande réellement clôturée des deux côtés',
        stacked: ['Post-travaux', 'Zéro faux avis', 'Horodaté'],
        pills: ['Barème 5★', 'Accord réel', 'Transparence', 'Confiance'],
        miniTitle: 'Bilan satisfaction',
        menu: ['Notes 5★', 'Missions finies', 'Commentaires'],
        ogTitle: 'Avis authentiques liés aux missions réelles · Wasla',
        ogDesc: 'Seuls les clients ayant validé la fin réelle d’un projet peuvent publier une note.'
      },
      tr: {
        tag: 'Gerçek Yorumlar',
        title: 'Sadece Tamamlanan İşten Puan',
        sub: 'Her değerlendirme iki tarafın onayladığı gerçek bir siparişe bağlıdır',
        stacked: ['İş Sonrası', 'Sahte Oy Yok', 'Tarihli Kayıt'],
        pills: ['5 Yıldız Ölçeği', 'Gerçek İşlem', 'Şeffaf Geçmiş', 'Toplum Güveni'],
        miniTitle: 'Müşteri Puan Özeti',
        menu: ['Yüksek Puanlar', 'Biten İşler', 'Yorumlar'],
        ogTitle: 'Gerçek Siparişlere Dayalı Doğrulanmış Yorumlar · Wasla',
        ogDesc: 'Yalnızca tamamlanmış gerçek hizmetler üzerinden değerlendirme yapılır.'
      },
      es: {
        tag: 'Reseñas reales',
        title: 'Reseñas solo tras trabajos reales',
        sub: 'Cada calificación se vincula a un pedido realmente completado',
        stacked: ['Tras entrega', 'Cero engaños', 'Fecha exacta'],
        pills: ['Escala 5★', 'Trato real', 'Transparencia', 'Confianza'],
        miniTitle: 'Tablero de notas',
        menu: ['Mejores 5★', 'Trabajos hechos', 'Opiniones'],
        ogTitle: 'Reseñas verificadas tras cada servicio · Wasla',
        ogDesc: 'Solo clientes con trabajos reales completados pueden dejar puntuación.'
      }
    }
  },
  {
    id: 'feat-deal',
    slug: 'deal',
    file: 'feat-deal.png',
    group: 'feature',
    section: 'Feature · Mutual Deal Card',
    palette: THEMES.skySun,
    diag: 'B',
    icon: 'handshake',
    widget: 'deal',
    copy: {
      ar: {
        tag: 'بطاقة اتفاق موثقة',
        title: 'وثّق الاتفاق بالسعر والميعاد',
        sub: 'كارت منظم داخل الدردشة لتأكيد السعر وميعاد التنفيذ من الطرفين',
        stacked: ['سعر محدد', 'ميعاد مضبوط', 'تأكيد مزدوج'],
        pills: ['إخفاء بضغطة', 'حفظ بالمحادثة', 'ضمان الاتفاق', 'نسخ البنود'],
        miniTitle: 'بطاقة بنود الاتفاق',
        menu: ['السعر المتفق', 'الميعاد', 'تأكيد الطرفين'],
        ogTitle: 'بطاقة اتفاق موثقة بالسعر والميعاد على وصلة',
        ogDesc: 'وثّق تفاصيل الشغل وموعد التنفيذ بتأكيد مزدوج من العميل ومقدم الخدمة.'
      },
      en: {
        tag: 'Feature · Deal Card',
        title: 'Lock Price & Schedule In Chat',
        sub: 'Structured in-thread card confirming scope, rate & date mutually',
        stacked: ['Locked Price', 'Exact Slot', 'Dual Confirm'],
        pills: ['Tap-to-Blur', 'Thread Saved', 'Copy Terms', 'Dispute Proof'],
        miniTitle: 'Confirmed Deal Card',
        menu: ['Agreed Rate', 'Visit Date', 'Mutual Stamp'],
        ogTitle: 'Mutual Price & Schedule Deal Cards · Wasla',
        ogDesc: 'Lock in scope, final price and appointment time cleanly inside Wasla chat.'
      },
      zh: {
        tag: '协议 · 约定卡片',
        title: '聊天内直发价格与预约协议卡',
        sub: '清晰锁定服务项目、商定费用及上门时刻，双方共同见证留存',
        stacked: ['锁定报价', '预约时间', '双向确认'],
        pills: ['点击显隐价格', '聊天留痕', '一键复制', '保障权益'],
        miniTitle: '双方协议单据',
        menu: ['约定总价', '预约日期', '双向盖章'],
        ogTitle: '对话内锁定价格与上门时间的协议卡片 · Wasla',
        ogDesc: '告别口头说不清，使用结构化协议卡把服务范围、工钱和时间定清楚。'
      },
      de: {
        tag: 'Deal-Karte',
        title: 'Preis & Termin sicher festhalten',
        sub: 'Klare Vereinbarungskarte direkt im Chat mit beidseitiger Bestätigung',
        stacked: ['Festpreis', 'Fixer Termin', 'Doppelt bestätigt'],
        pills: ['Preis ausblendbar', 'Im Chat fixiert', 'Details kopieren', 'Klare Sicht'],
        miniTitle: 'Vereinbarungs-Karte',
        menu: ['Vereinbart', 'Zeitfenster', 'Bestätigung'],
        ogTitle: 'Preis- & Termin-Karten direkt im Chat · Wasla',
        ogDesc: 'Halte Umfang, Festpreis und Termin sauber per beidseitiger Karte im Chat fest.'
      },
      ru: {
        tag: 'Карта сделки',
        title: 'Фиксация цены и времени в чате',
        sub: 'Удобная карточка условий прямо в диалоге с подтверждением сторон',
        stacked: ['Точная цена', 'Дата визита', 'Обоюдный ОК'],
        pills: ['Скрытие цены', 'Всегда в чате', 'Копия текста', 'Защита сторон'],
        miniTitle: 'Бланк условий сделки',
        menu: ['Итоговая цена', 'Время работ', 'Подтвердить'],
        ogTitle: 'Карточки договорённости с ценой и сроком · Wasla',
        ogDesc: 'Фиксируйте объём работ, точную сумму и время приезда прямо в переписке.'
      },
      fr: {
        tag: 'Carte d’accord',
        title: 'Fixez prix & rendez-vous en chat',
        sub: 'Carte structurée dans la discussion validant tarif et horaire à deux',
        stacked: ['Tarif bloqué', 'Horaire exact', 'Double accord'],
        pills: ['Floutage clic', 'Archivé chat', 'Copie clauses', 'Sûreté deux côtés'],
        miniTitle: 'Accord structuré',
        menu: ['Prix convenu', 'Rendez-vous', 'Validation'],
        ogTitle: 'Cartes d’accord prix & rendez-vous sur Wasla',
        ogDesc: 'Enregistrez clairement le prix convenu et le créneau de visite dans la discussion.'
      },
      tr: {
        tag: 'Anlaşma Kartı',
        title: 'Fiyat & Randevuyu Sohbette Sabitle',
        sub: 'İş kapsamını, net ücreti ve saati sohbet içi kartla karşılıklı onayla',
        stacked: ['Net Fiyat', 'Kesin Randevu', 'Çift Onay'],
        pills: ['Fiyat Gizleme', 'Sohbette Kayıt', 'Kopyalanır', 'Tarafları Korur'],
        miniTitle: 'Onaylı Anlaşma Kartı',
        menu: ['Anlaşılan Tutar', 'Randevu Saati', 'Çift Taraflı Onay'],
        ogTitle: 'Sohbet İçi Fiyat ve Randevu Anlaşma Kartları · Wasla',
        ogDesc: 'Anlaşılan iş kapsamını, fiyatı ve zamanı doğrudan sohbet kartıyla güvenceye alın.'
      },
      es: {
        tag: 'Tarjeta de trato',
        title: 'Fija precio y horario en el chat',
        sub: 'Tarjeta ordenada dentro del chat para acordar monto y cita mutua',
        stacked: ['Tarifa fija', 'Fecha exacta', 'Doble visto'],
        pills: ['Ocultar cifra', 'En tu historial', 'Copiar acuerdo', 'Respaldo mutuo'],
        miniTitle: 'Hoja de acuerdo',
        menu: ['Precio final', 'Cita y hora', 'Confirmación'],
        ogTitle: 'Tarjetas de acuerdo con precio y horario · Wasla',
        ogDesc: 'Documenta precio final, alcance y fecha acordada directamente dentro del chat.'
      }
    }
  },
  {
    id: 'feat-languages',
    slug: 'languages',
    file: 'feat-languages.png',
    group: 'feature',
    section: 'Feature · 8 Global Languages',
    palette: THEMES.lavBlush,
    diag: 'A',
    icon: 'globe',
    widget: 'hero',
    copy: {
      ar: {
        tag: 'تجربة متعددة اللغات',
        title: 'وصلة بـ 8 لغات عالمية متكاملة',
        sub: 'تصفح وتواصل بالعربية، الإنجليزية، الصينية، الألمانية، الروسية، الفرنسية، التركية والإسبانية',
        stacked: ['8 لغات كاملة', 'اكتشاف تلقائي', 'ترجمة رسائل'],
        pills: ['AR / EN', '中文 / DE', 'RU / FR', 'TR / ES'],
        miniTitle: 'لوحة تبديل اللغة الحية',
        menu: ['العربية RTL', 'English US', '中文 / More'],
        ogTitle: 'وصلة بـ 8 لغات عالمية متكاملة للجميع',
        ogDesc: 'تصفح وتواصل بالعربية والإنجليزية والصينية والألمانية والروسية والفرنسية والتركية والإسبانية.'
      },
      en: {
        tag: '8 Global Languages',
        title: 'Wasla in 8 World Languages',
        sub: 'Seamless UI & share cards in AR, EN, ZH, DE, RU, FR, TR & ES',
        stacked: ['Auto-Detect', '8 Full Locales', 'Chat Translate'],
        pills: ['AR / EN', '中文 / DE', 'RU / FR', 'TR / ES'],
        miniTitle: 'Global Locale Engine',
        menu: ['English', 'Arabic RTL', '6 More Langs'],
        ogTitle: 'Wasla in 8 Global Languages & Localized Cards',
        ogDesc: 'Seamless interface switching and chat translation across 8 major world languages.'
      },
      zh: {
        tag: '全球 8 种语言',
        title: '全面支持全球 8 种主要语言',
        sub: '支持阿语、英语、简体中文、德语、俄语、法语、土耳其语和西班牙语',
        stacked: ['自动识区选语', '8大完整语言包', '对话实时译'],
        pills: ['简体中文', 'EN / AR', 'DE / FR', 'RU / TR / ES'],
        miniTitle: '全球语言切换中心',
        menu: ['简体中文', 'English', '更多6种语言'],
        ogTitle: '支持 8 种全球语言的本地化服务平台 · Wasla',
        ogDesc: '系统按所在地区智能匹配语言，支持 8 大语言无缝切换与跨语言聊天。'
      },
      de: {
        tag: '8 Weltsprachen',
        title: 'Wasla in 8 Sprachen weltweit',
        sub: 'Nahtlos auf Deutsch, Englisch, Arabisch, Chinesisch, Russisch, Französisch, Türkisch & Spanisch',
        stacked: ['Auto-Erkennung', '8 Vollversionen', 'Chat-Übersetzer'],
        pills: ['DE / EN', 'AR / 中文', 'FR / ES', 'RU / TR'],
        miniTitle: 'Sprach-Steuerung',
        menu: ['Deutsch', 'English', 'Weitere 6'],
        ogTitle: 'Wasla in 8 Sprachen weltweit · Lokal & Global',
        ogDesc: 'Komplette Oberfläche, geteilte Grafiken und Chat-Übersetzung in 8 Sprachen.'
      },
      ru: {
        tag: '8 языков мира',
        title: 'Wasla на 8 языках с автовыбором',
        sub: 'Русский, арабский, английский, китайский, немецкий, французский, турецкий, испанский',
        stacked: ['Автоопределение', '8 локализаций', 'Перевод в чате'],
        pills: ['RU / EN', 'AR / 中文', 'DE / FR', 'TR / ES'],
        miniTitle: 'Центр языков',
        menu: ['Русский', 'English', 'Ещё 6 языков'],
        ogTitle: 'Wasla на 8 мировых языках · Перевод и карточки',
        ogDesc: 'Интерфейс, умное определение по устройству и переводы чатов на 8 языках.'
      },
      fr: {
        tag: '8 Langues mondiales',
        title: 'Wasla en 8 langues internationales',
        sub: 'Interface et visuels adaptés : FR, EN, AR, ZH, DE, RU, TR et ES',
        stacked: ['Détection auto', '8 langues natives', 'Traduction chat'],
        pills: ['FR / EN', 'AR / 中文', 'DE / ES', 'RU / TR'],
        miniTitle: 'Sélecteur de langue',
        menu: ['Français', 'English', '6 autres langues'],
        ogTitle: 'Wasla en 8 langues mondiales · Sans barrière',
        ogDesc: 'Changez de langue en un geste et traduisez vos messages instantanément.'
      },
      tr: {
        tag: '8 Dünya Dili',
        title: '8 Dilde Küresel Wasla Deneyimi',
        sub: 'Türkçe, Arapça, İngilizce, Çince, Almanca, Rusça, Fransızca ve İspanyolca',
        stacked: ['Otomatik Algıla', '8 Tam Dil', 'Sohbet Çeviri'],
        pills: ['TR / EN', 'AR / 中文', 'DE / FR', 'RU / ES'],
        miniTitle: 'Dil Merkezi',
        menu: ['Türkçe', 'English', 'Diğer 6 Dil'],
        ogTitle: '8 Farklı Dünya Dilinde Wasla Platformu',
        ogDesc: 'Cihaz ve konuma göre dil seçimi ve anında mesaj çevirisiyle engelleri kaldırın.'
      },
      es: {
        tag: '8 Idiomas globales',
        title: 'Wasla en 8 idiomas internacionales',
        sub: 'Interfaz y tarjetas completas en ES, EN, AR, ZH, DE, RU, FR y TR',
        stacked: ['Detección auto', '8 idiomas reales', 'Chat traducido'],
        pills: ['ES / EN', 'AR / 中文', 'DE / FR', 'RU / TR'],
        miniTitle: 'Selector global',
        menu: ['Español', 'English', '6 idiomas más'],
        ogTitle: 'Wasla en 8 idiomas globales y traducción en vivo',
        ogDesc: 'Cambia al instante entre 8 idiomas con portadas adaptadas y traducción en chat.'
      }
    }
  },
  {
    id: 'feat-safety',
    slug: 'safety',
    file: 'feat-safety.png',
    group: 'feature',
    section: 'Feature · Trust Meter & Safeguards',
    palette: THEMES.skySun,
    diag: 'B',
    icon: 'shield',
    widget: 'vault',
    copy: {
      ar: {
        tag: 'مقياس الثقة والأمان',
        title: 'مقياس الثقة وحماية التعاملات',
        sub: 'حساب مستوى الموثوقية من الصفقات المكتملة وسجل التحذيرات المجتمعي',
        stacked: ['تحقق الصفقات', 'ضوابط عدل', 'سجل شفاف'],
        pills: ['إنذار 3 أطراف', 'تأكيد مزدوج', 'تقييم حقيقي', 'أمان الدردشة'],
        miniTitle: 'مؤشر موثوقية الحساب',
        menu: ['رصيد الإنجاز', 'التحقق العادل', 'بلاغ مجتمعي'],
        ogTitle: 'مقياس الثقة وحماية التعاملات على وصلة',
        ogDesc: 'معاملات موثقة وسجل إنجاز شفاف يحمي حقوق الطرفين في كل طلب.'
      },
      en: {
        tag: 'Feature · Trust Guard',
        title: 'Trust Meter & Fair Safeguards',
        sub: 'Live reliability score from completed deals & 3-party fair alerts',
        stacked: ['Deal Proof Gate', '3-User Fairness', 'Transparent Log'],
        pills: ['No Unfair Flags', 'Mutual Finish', 'Verified History', 'Safe Deals'],
        miniTitle: 'Account Trust Gauge',
        menu: ['Trust Ratio', 'Fair Check', 'Safety Rules'],
        ogTitle: 'Community Trust Meter & Deal Safeguards · Wasla',
        ogDesc: 'Verified completion badges and anti-abuse community warnings protect both parties.'
      },
      zh: {
        tag: '安全保障 · 信用分',
        title: '社区信用仪表盘与防误伤守护',
        sub: '基于真实完单计算信任评分，三重核验防恶意投诉保障双方公平',
        stacked: ['真实订单核验', '三人联签才显', '信用可追溯'],
        pills: ['防恶意举报', '双方确认完工', '透明度拉满', '安全沟通'],
        miniTitle: '账号信誉度分析',
        menu: ['完单信用', '公平核查', '风险守则'],
        ogTitle: '信用仪表盘与公平社区守护机制 · Wasla',
        ogDesc: '仅限真实合作双方确认后评价，配合三重独立提醒机制公正护航。'
      },
      de: {
        tag: 'Vertrauen & Schutz',
        title: 'Vertrauens-Check & Fairer Schutz',
        sub: 'Echter Score aus abgeschlossenen Aufträgen & Missbrauchsschutz',
        stacked: ['Auftragsbeleg', '3-Nutzer-Regel', 'Klare Historie'],
        pills: ['Keine Willkür', 'Beide bestätigt', 'Verifiziert', 'Schutzschild'],
        miniTitle: 'Konto-Vertrauen',
        menu: ['Erfüllungsrate', 'Fair-Prüfung', 'Schutzregeln'],
        ogTitle: 'Vertrauensbarometer & fairer Schutz · Wasla',
        ogDesc: 'Geprüfte Erfolgsbilanz und fairer Schutz gegen unberechtigte Meldungen.'
      },
      ru: {
        tag: 'Шкала доверия',
        title: 'Индекс доверия и защита сделок',
        sub: 'Честный рейтинг по закрытым заказам и защита от ложных жалоб',
        stacked: ['Проверка сделки', 'От 3 клиентов', 'Чистый архив'],
        pills: ['Без наговоров', 'Обоюдный старт', 'Подтверждено', 'Безопасно'],
        miniTitle: 'Уровень надёжности',
        menu: ['Успешные дела', 'Честный отбор', 'Правила'],
        ogTitle: 'Индекс доверия и честная защита сделок · Wasla',
        ogDesc: 'Прозрачная история выполненных заказов и система защиты репутации.'
      },
      fr: {
        tag: 'Indice confiance',
        title: 'Jauge de confiance & protection',
        sub: 'Score issu des missions clôturées et alertes équitables à 3 témoins',
        stacked: ['Preuve accord', 'Équité 3 avis', 'Historique sûr'],
        pills: ['Anti-abus', 'Double fin', 'Vérifié', 'Protection'],
        miniTitle: 'Indice fiabilité',
        menu: ['Taux succès', 'Contrôle juste', 'Règles sûres'],
        ogTitle: 'Indice de confiance et protection des accords · Wasla',
        ogDesc: 'Des preuves de chantiers terminés et des garde-fous contre les avis abusifs.'
      },
      tr: {
        tag: 'Güven Ölçer',
        title: 'Güven Ölçer ve Adil Koruma',
        sub: 'Biten işlerden hesaplanan güven puanı ve 3 onaylı topluluk uyarısı',
        stacked: ['İşlem Kanıtı', '3 Kişi Kuralı', 'Şeffaf Sicil'],
        pills: ['Haksız İftira Yok', 'Çift Bitiş', 'Onaylı Geçmiş', 'Güvenli'],
        miniTitle: 'Hesap Güven Skoru',
        menu: ['Başarı Oranı', 'Adalet Filtresi', 'Güvenlik'],
        ogTitle: 'Güven Ölçer ve Adil Topluluk Koruması · Wasla',
        ogDesc: 'Gerçek tamamlanan işler ve kötüye kullanıma kapalı şeffaf güvenlik sistemi.'
      },
      es: {
        tag: 'Confianza',
        title: 'Medidor de confianza y respaldo',
        sub: 'Puntaje real por tratos cerrados y alertas comunitarias justas',
        stacked: ['Trato real', 'Filtro 3 pares', 'Registro claro'],
        pills: ['Sin abusos', 'Cierre mutuo', 'Historial fiel', 'Trato seguro'],
        miniTitle: 'Nivel de confianza',
        menu: ['Cumplimiento', 'Regla justa', 'Seguridad'],
        ogTitle: 'Medidor de confianza y respaldo mutuo · Wasla',
        ogDesc: 'Reputación basada en pedidos terminados y alertas verificadas sin falsos reportes.'
      }
    }
  },
  {
    id: 'feat-install',
    slug: 'install',
    file: 'feat-install.png',
    group: 'feature',
    section: 'Feature · Installable PWA App',
    palette: THEMES.studio,
    diag: 'A',
    icon: 'download',
    widget: 'hero',
    copy: {
      ar: {
        tag: 'تثبيت تطبيق وصلة',
        title: 'ثبّت تطبيق وصلة في ثانية',
        sub: 'وصول مباشر كـ تطبيق مستقل على الموبايل والكمبيوتر بدون متجر',
        stacked: ['تثبيت فوري', 'خفيف وسريع', 'تحديث تلقائي'],
        pills: ['iOS & Android', 'شاشة رئيسية', 'فتح مباشر', 'حجم خفيف'],
        miniTitle: 'تشغيل التطبيق المستقل',
        menu: ['تثبيت أندرويد', 'إضافة للآيفون', 'تثبيت كمبيوتر'],
        ogTitle: 'ثبّت تطبيق وصلة واستمتع بسرعة فائقة',
        ogDesc: 'وصول مباشر لخدماتك وطلباتك على الموبايل والكمبيوتر في ثانية.'
      },
      en: {
        tag: 'Feature · Instant App',
        title: 'Install Wasla App In 1 Tap',
        sub: 'Runs standalone on Android, iOS & Desktop straight from your browser',
        stacked: ['1-Tap Setup', 'Ultra Light', 'Auto Sync'],
        pills: ['iOS & Android', 'Home Icon', 'No Store Fee', 'Instant Launch'],
        miniTitle: 'Standalone Web App',
        menu: ['Android Install', 'iPhone Safari', 'Desktop App'],
        ogTitle: 'Install Wasla Web App on Phone & Desktop · Wasla',
        ogDesc: 'Launch Wasla directly from your home screen like a native app in one tap.'
      },
      zh: {
        tag: '安装 · 桌面应用',
        title: '一键安装 Wasla 轻量级应用',
        sub: '免应用商店下载，在手机和电脑主屏幕秒开使用的独立 PWA 应用',
        stacked: ['一秒安装', '极轻量级', '自动更新'],
        pills: ['手机端兼容', '桌面快捷图标', '全屏体验', '极速加载'],
        miniTitle: '独立客户端模式',
        menu: ['安卓添加', 'iPhone添加', '电脑安装'],
        ogTitle: '一键安装 Wasla 轻量独立应用',
        ogDesc: '无需应用商店即可将 Wasla 添加到主屏幕，随点随开更加流畅。'
      },
      de: {
        tag: 'App installieren',
        title: 'Wasla-App direkt installieren',
        sub: 'Startet wie eine native App auf Handy & PC ganz ohne App-Store',
        stacked: ['1-Klick-Setup', 'Ultraleicht', 'Immer aktuell'],
        pills: ['iOS & Android', 'Startbildschirm', 'Ohne Store', 'Sofortstart'],
        miniTitle: 'Web-App Installation',
        menu: ['Android', 'iPhone Safari', 'Desktop PC'],
        ogTitle: 'Wasla Web-App mit einem Tipp installieren',
        ogDesc: 'Direkter Start vom Homescreen auf Smartphone und Computer.'
      },
      ru: {
        tag: 'Установка PWA',
        title: 'Установите Wasla на свой экран',
        sub: 'Мгновенный запуск как отдельное приложение на телефоне и ПК',
        stacked: ['За 1 секунду', 'Малый вес', 'Автообновление'],
        pills: ['iOS и Android', 'Иконка дома', 'Без магазина', 'Быстрый вход'],
        miniTitle: 'Независимое приложение',
        menu: ['На Android', 'На iPhone', 'На компьютер'],
        ogTitle: 'Установите приложение Wasla на экран за секунду',
        ogDesc: 'Удобный доступ к чатам и заказам прямо с главного экрана без сторов.'
      },
      fr: {
        tag: 'App instantanée',
        title: 'Installez l’app Wasla en 1 clic',
        sub: 'Fonctionne comme une vraie appli sur mobile et PC sans passer par un store',
        stacked: ['Pose éclair', 'Ultra légère', 'Mise à jour auto'],
        pills: ['iOS & Android', 'Écran d’accueil', 'Sans store', 'Accès direct'],
        miniTitle: 'Application web PWA',
        menu: ['Pour Android', 'Sur iPhone', 'Sur ordinateur'],
        ogTitle: 'Installer l’application Wasla sur mobile & PC',
        ogDesc: 'Accès direct depuis votre écran d’accueil avec chargement instantané.'
      },
      tr: {
        tag: 'Uygulamayı Kur',
        title: 'Wasla Uygulamasını Anında Kur',
        sub: 'Mağaza gerekmeden telefon ve bilgisayarda bağımsız uygulama hızı',
        stacked: ['Tek Dokunuş', 'Çok Hafif', 'Güncel Sürüm'],
        pills: ['iOS & Android', 'Ana Ekran', 'Mağazasız', 'Anında Açılış'],
        miniTitle: 'Bağımsız Web App',
        menu: ['Android Kur', 'iPhone Ekle', 'Bilgisayar'],
        ogTitle: 'Wasla Uygulamasını Ana Ekrana Kurun',
        ogDesc: 'Tek dokunuşla ana ekranınıza ekleyin ve uygulama hızında kullanın.'
      },
      es: {
        tag: 'Instalar App',
        title: 'Instala Wasla en un toque',
        sub: 'Úsala como app nativa en móvil y PC directo desde tu navegador',
        stacked: ['En 1 toque', 'Muy ligera', 'Siempre al día'],
        pills: ['iOS y Android', 'Pantalla inicio', 'Sin tienda', 'Acceso directo'],
        miniTitle: 'App independiente',
        menu: ['En Android', 'En iPhone', 'En computadora'],
        ogTitle: 'Instala la aplicación Wasla en tu móvil o PC',
        ogDesc: 'Abre tus chats y pedidos en un instante desde tu pantalla de inicio.'
      }
    }
  }
].filter((item) => item.id !== 'feat-estimator');

export function buildManifestPayload() {
  const out = {
    version: '2026-neo-brutalism-v1',
    totalThemes: SHARE_ITEMS.length,
    totalLanguages: SUPPORTED_SHARE_LANGS.length,
    totalImages: SHARE_ITEMS.length * SUPPORTED_SHARE_LANGS.length,
    languages: SUPPORTED_SHARE_LANGS,
    entries: []
  };
  for (const item of SHARE_ITEMS) {
    const perLang = {};
    for (const lang of SUPPORTED_SHARE_LANGS) {
      const locCopy = item.copy[lang] || item.copy.en;
      perLang[lang] = {
        file: `assets/shares/${lang}/${item.file}`,
        route: `s/${lang}/${item.slug}/`,
        ogTitle: locCopy.ogTitle,
        ogDesc: locCopy.ogDesc,
        bannerTitle: locCopy.title,
        bannerSub: locCopy.sub,
        regionScope: REGION_LABEL_BY_LANG[lang]
      };
    }
    out.entries.push({
      id: item.id,
      slug: item.slug,
      fileName: item.file,
      group: item.group,
      section: item.section,
      rootFallbackFile: `assets/shares/${item.file}`,
      legacyRoute: item.slug === 'home' ? '' : `s/${item.slug}/`,
      locales: perLang
    });
  }
  return out;
}
