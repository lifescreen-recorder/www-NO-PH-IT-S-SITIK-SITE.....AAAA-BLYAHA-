(function () {
  var LANGS = [
    ['en', 'English (US)'],
    ['en-GB', 'English (UK)'],
    ['uk', 'Українська'],
    ['de', 'Deutsch'],
    ['fr', 'Français'],
    ['pl', 'Polski'],
    ['pt-BR', 'Português (BR)'],
    ['es', 'Español'],
    ['ro', 'Română'],
    ['ro-MD', 'Română (MD)'],
    ['nb', 'Norsk'],
    ['zh', '中文 (简体)'],
    ['zh-TW', '中文 (繁體)'],
    ['ja', '日本語'],
    ['ko', '한국어'],
    ['hi', 'हिन्दी'],
    ['ar', 'العربية'],
    ['he', 'עברית']
  ];

  var T = {
    en: {
      nav_features: 'Features', nav_compare: 'Compare', nav_docs: 'Docs', nav_donate: 'Support', nav_download: 'Download', nav_home: 'Home',
      hero_title: 'Fast & lightweight screen and game recorder',
      hero_desc: 'Built in Zig and C with Zero-Copy GPU capture (DirectX 11/12, OpenGL, Vulkan). Record games with AV1/HDR, stream via RTMP/SRT, suppress noise with AI, edit webcam overlays, and capture screenshots in one lightweight app.',
      hero_btn_dl: 'Download', hero_btn_cmp: 'Compare with others',
      sec_features: 'Core Technologies', sec_compare: 'Compare with Other Recorders', sec_compare_sub: 'How LifeScreen stacks up against popular recording apps',
      f1_t: 'Zero-Copy GPU (DX11/12, OpenGL, Vulkan)', f1_d: 'Direct game and screen capture with automatic recovery on Alt+Tab, UAC, and resolution changes. Exact BT.709 color on GPU.',
      f2_t: 'NVENC HQ, Intel QSV, AMD AMF & AV1', f2_d: 'Hardware encoding tuned with multipass/AQ for crisp video at low bitrates, plus an optimized Weak PC Mode (2 GB RAM).',
      f3_t: 'Live Streaming (RTMP / RTMPS / SRT)', f3_d: 'Stream to YouTube, Twitch, Kick, or custom servers using the same GPU encoder — with optional simultaneous local backup recording.',
      f4_t: 'AI Noise Suppression & Audio Isolation', f4_d: 'Low-latency spectral voice denoiser, per-process game audio capture (mute Discord), and mic-in-video with system audio saved to WAV.',
      f5_t: 'Webcam Studio, GIF & Screenshot Editor', f5_d: 'Live drag & resize webcam with filters, chroma key, animated GIF/web overlays, plus a Screenshot Studio with blur, arrows, and clipboard copy.',
      f6_t: 'Tray, Custom Keybinds, 18 Languages & Updater', f6_d: 'Control recordings from the system tray, bind any key combo, switch 3 themes and 18 languages, and update from GitHub in one click.',
      sec_dl: 'Choose Your Download', sec_dl_sub: 'Pick the right package for your platform',
      sec_donate: 'Support the Project', sec_donate_sub: 'LifeScreen is free and open source. Your support helps build new features faster.',
      don_kofi_d: 'One-time support from anywhere in the world', don_kofi_c: 'Support on Ko-fi →',
      don_mono_d: 'Quick jar donation for supporters in Ukraine', don_mono_c: 'Open Jar →',
      don_yt_d: 'Channel membership and monthly development support', don_yt_c: 'Become a Member →',
      docs_h1: 'LifeScreen Documentation',
      docs_lead: 'Complete technical guide to LifeScreen Recorder (v0.1.4) — an ultra-lightweight open-source (GPLv3) screen recorder, game capture engine, live streamer, and screenshot editor built in Zig, C11, and C++17.',
      toc_title: 'Documentation',
      t_overview: 'What is LifeScreen?', t_why: 'Why Zig & Native C?', t_how: 'How It Works', t_capture: 'Capture Backends',
      t_enc: 'GPU Encoding', t_audio: 'Audio & AI Denoiser', t_cam: 'Webcam Studio', t_stream: 'Live Streaming',
      t_shot: 'Screenshot Studio', t_keys: 'Keybinds & Tray', t_build: 'Build From Source', t_sup: 'Support the Project'
    },
    uk: {
      nav_features: 'Особливості', nav_compare: 'Порівняння', nav_docs: 'Docs', nav_donate: 'Підтримати', nav_download: 'Завантажити', nav_home: 'Головна',
      hero_title: 'Швидкий та легкий рекордер екрану для ігор і робочого столу',
      hero_desc: 'Створений на Zig та C з апаратним Zero-Copy GPU захопленням (DirectX 11/12, OpenGL, Vulkan). Запис ігор з AV1/HDR, прямі трансляції RTMP/SRT, AI-шумозаглушення, вебкамера з фільтрами та студія скріншотів — усе в одному легкому застосунку.',
      hero_btn_dl: 'Завантажити програму', hero_btn_cmp: 'Порівняти з іншими',
      sec_features: 'Головні технології', sec_compare: 'Порівняння з іншими програмами', sec_compare_sub: 'Чим LifeScreen відрізняється від популярних програм',
      f1_t: 'Zero-Copy GPU (DX11/12, OpenGL, Vulkan)', f1_d: 'Пряме захоплення ігор та екрана з автовідновленням при Alt+Tab, UAC і зміні роздільної здатності. Точна передача кольору BT.709 на відеокарті.',
      f2_t: 'NVENC HQ, Intel QSV, AMD AMF & AV1', f2_d: 'Апаратне прискорення з multipass/AQ для максимально чіткого зображення при низькому бітрейті та режимом для слабких ПК (2 ГБ ОЗП).',
      f3_t: 'Прямі трансляції (RTMP / RTMPS / SRT)', f3_d: 'Стрім на YouTube, Twitch, Kick або власний сервер через той самий GPU-енкодер — із одночасним записом копії на диск.',
      f4_t: 'AI-шумодав та ізоляція аудіо', f4_d: 'Спектральний шумоподав голосу, захоплення звуку окремої гри (без Discord) і запис мікрофона у відео, а звуку системи окремо у WAV.',
      f5_t: 'Вебкамера, GIF та студія скріншотів', f5_d: 'Живе перетягування камери мишкою, фільтри, хромакей, анімовані GIF/веб-оверлеї та редактор скріншотів із блюром і буфером обміну.',
      f6_t: 'Трей, власні бінди, 18 мов та автооновлення', f6_d: 'Керування з трею, власні гарячі клавіші для запису/стріму/скріншотів, 3 теми, 18 мов та оновлення з GitHub в один клік.',
      sec_dl: 'Вибір завантаження', sec_dl_sub: 'Оберіть відповідний пакет для вашої платформи',
      sec_donate: 'Підтримати проєкт', sec_donate_sub: 'LifeScreen повністю безкоштовний і відкритий. Ваша підтримка допомагає розвивати нові функції швидше.',
      don_kofi_d: 'Разова підтримка з будь-якої країни світу', don_kofi_c: 'Підтримати на Ko-fi →',
      don_mono_d: 'Швидкий донат на банку для користувачів з України', don_mono_c: 'Відкрити банку →',
      don_yt_d: 'Спонсорство каналу та щомісячна підтримка розробки', don_yt_c: 'Стати спонсором →',
      docs_h1: 'Документація LifeScreen',
      docs_lead: 'Повний технічний посібник LifeScreen Recorder (v0.1.4) — ультралегкий open-source (GPLv3) рекордер екрана, стрімінг і студія скріншотів на Zig, C11 та C++17.',
      toc_title: 'Зміст',
      t_overview: 'Що таке LifeScreen?', t_why: 'Чому Zig та C?', t_how: 'Як це працює', t_capture: 'Захоплення відео',
      t_enc: 'Кодування GPU', t_audio: 'Аудіо та AI-шумодав', t_cam: 'Студія вебкамери', t_stream: 'Прямі трансляції',
      t_shot: 'Студія скріншотів', t_keys: 'Бінди та трей', t_build: 'Збірка з коду', t_sup: 'Підтримати проєкт'
    },
    de: {
      nav_features: 'Funktionen', nav_compare: 'Vergleich', nav_docs: 'Doku', nav_donate: 'Unterstützen', nav_download: 'Download', nav_home: 'Start',
      hero_title: 'Schneller & leichter Bildschirm- und Spielerekorder',
      hero_desc: 'In Zig und C mit Zero-Copy-GPU-Aufnahme (DX11/12, OpenGL, Vulkan). AV1/HDR, RTMP/SRT-Streaming, KI-Rauschfilter, Webcam-Studio und Screenshot-Editor in einer App.',
      hero_btn_dl: 'Herunterladen', hero_btn_cmp: 'Vergleichen',
      sec_features: 'Haupttechnologien', sec_compare: 'Vergleich mit anderen Programmen', sec_compare_sub: 'So schlägt sich LifeScreen im Vergleich',
      sec_dl: 'Download wählen', sec_dl_sub: 'Wählen Sie das Paket für Ihr System',
      sec_donate: 'Projekt unterstützen', sec_donate_sub: 'LifeScreen ist kostenlos und Open Source.',
      docs_h1: 'LifeScreen Dokumentation', toc_title: 'Dokumentation',
      t_overview: 'Was ist LifeScreen?', t_why: 'Warum Zig & C?', t_how: 'Wie es funktioniert', t_capture: 'Aufnahme-Backends',
      t_enc: 'GPU-Encoding', t_audio: 'Audio & KI-Filter', t_cam: 'Webcam-Studio', t_stream: 'Live-Streaming',
      t_shot: 'Screenshot-Studio', t_keys: 'Hotkeys & Tray', t_build: 'Selbst kompilieren', t_sup: 'Unterstützen'
    },
    fr: {
      nav_features: 'Fonctionnalités', nav_compare: 'Comparer', nav_docs: 'Docs', nav_donate: 'Soutenir', nav_download: 'Télécharger', nav_home: 'Accueil',
      hero_title: 'Enregistreur d’écran et de jeu rapide et léger',
      hero_desc: 'Conçu en Zig et C avec capture GPU Zero-Copy (DX11/12, OpenGL, Vulkan). AV1/HDR, streaming RTMP/SRT, réduction de bruit IA, studio webcam et éditeur de captures.',
      hero_btn_dl: 'Télécharger', hero_btn_cmp: 'Comparer',
      sec_features: 'Technologies clés', sec_compare: 'Comparaison avec les autres', sec_compare_sub: 'Pourquoi choisir LifeScreen',
      sec_dl: 'Choisir le téléchargement', sec_dl_sub: 'Sélectionnez votre plateforme',
      sec_donate: 'Soutenir le projet', sec_donate_sub: 'LifeScreen est gratuit et open source.',
      docs_h1: 'Documentation LifeScreen', toc_title: 'Documentation',
      t_overview: 'Qu’est-ce que LifeScreen ?', t_why: 'Pourquoi Zig & C ?', t_how: 'Fonctionnement', t_capture: 'Moteurs de capture',
      t_enc: 'Encodage GPU', t_audio: 'Audio & IA', t_cam: 'Studio Webcam', t_stream: 'Diffusion en direct',
      t_shot: 'Studio Captures', t_keys: 'Raccourcis & Barre', t_build: 'Compiler', t_sup: 'Soutenir'
    },
    pl: {
      nav_features: 'Funkcje', nav_compare: 'Porównanie', nav_docs: 'Docs', nav_donate: 'Wesprzyj', nav_download: 'Pobierz', nav_home: 'Start',
      hero_title: 'Szybki i lekki rejestrator ekranu oraz gier',
      hero_desc: 'Zbudowany w Zig i C z przechwytywaniem GPU Zero-Copy (DX11/12, OpenGL, Vulkan). AV1/HDR, transmisje RTMP/SRT, redukcja szumów AI, studio kamery i edytor zrzutów.',
      hero_btn_dl: 'Pobierz', hero_btn_cmp: 'Porównaj',
      sec_features: 'Główne technologie', sec_compare: 'Porównanie z innymi', sec_compare_sub: 'Jak wypada LifeScreen',
      sec_dl: 'Wybierz plik', sec_dl_sub: 'Wybierz pakiet dla swojego systemu',
      sec_donate: 'Wesprzyj projekt', sec_donate_sub: 'LifeScreen jest darmowy i open source.',
      docs_h1: 'Dokumentacja LifeScreen', toc_title: 'Dokumentacja',
      t_overview: 'Czym jest LifeScreen?', t_why: 'Dlaczego Zig i C?', t_how: 'Jak to działa', t_capture: 'Metody przechwytywania',
      t_enc: 'Kodowanie GPU', t_audio: 'Audio i AI', t_cam: 'Studio Kamery', t_stream: 'Transmisja na żywo',
      t_shot: 'Studio Zrzutów', t_keys: 'Skróty i Zasobnik', t_build: 'Kompilacja', t_sup: 'Wesprzyj'
    },
    'pt-BR': {
      nav_features: 'Recursos', nav_compare: 'Comparar', nav_docs: 'Docs', nav_donate: 'Apoiar', nav_download: 'Baixar', nav_home: 'Início',
      hero_title: 'Gravador de tela e jogos rápido e leve',
      hero_desc: 'Feito em Zig e C com captura GPU Zero-Copy (DX11/12, OpenGL, Vulkan). AV1/HDR, live RTMP/SRT, redução de ruído por IA, estúdio de webcam e editor de capturas.',
      sec_features: 'Tecnologias principais', sec_compare: 'Comparação', sec_dl: 'Baixar', sec_donate: 'Apoiar o projeto',
      docs_h1: 'Documentação do LifeScreen', toc_title: 'Documentação', t_overview: 'O que é o LifeScreen?', t_why: 'Por que Zig?', t_how: 'Como funciona'
    },
    es: {
      nav_features: 'Funciones', nav_compare: 'Comparar', nav_docs: 'Docs', nav_donate: 'Apoyar', nav_download: 'Descargar', nav_home: 'Inicio',
      hero_title: 'Grabador de pantalla y juegos rápido y ligero',
      hero_desc: 'Creado en Zig y C con captura GPU Zero-Copy (DX11/12, OpenGL, Vulkan). AV1/HDR, streaming RTMP/SRT, supresión de ruido IA, estudio webcam y capturas.',
      sec_features: 'Tecnologías clave', sec_compare: 'Comparación', sec_dl: 'Descargar', sec_donate: 'Apoyar el proyecto',
      docs_h1: 'Documentación de LifeScreen', toc_title: 'Documentación', t_overview: '¿Qué es LifeScreen?', t_why: '¿Por qué Zig?', t_how: 'Cómo funciona'
    },
    ro: {
      nav_features: 'Funcții', nav_compare: 'Comparare', nav_docs: 'Docs', nav_donate: 'Susține', nav_download: 'Descarcă', nav_home: 'Acasă',
      hero_title: 'Înregistrator de ecran și jocuri rapid și ușor',
      sec_features: 'Tehnologii cheie', sec_compare: 'Comparare', sec_dl: 'Descarcă', sec_donate: 'Susține proiectul',
      docs_h1: 'Documentație LifeScreen', toc_title: 'Documentație', t_overview: 'Ce este LifeScreen?', t_why: 'De ce Zig?'
    },
    'ro-MD': {
      nav_features: 'Funcții', nav_compare: 'Comparare', nav_docs: 'Docs', nav_donate: 'Susține', nav_download: 'Descarcă', nav_home: 'Acasă',
      hero_title: 'Înregistrator de ecran și jocuri rapid și ușor',
      sec_features: 'Tehnologii cheie', sec_compare: 'Comparare', sec_dl: 'Descarcă', sec_donate: 'Susține proiectul',
      docs_h1: 'Documentație LifeScreen', toc_title: 'Documentație', t_overview: 'Ce este LifeScreen?', t_why: 'De ce Zig?'
    },
    nb: {
      nav_features: 'Funksjoner', nav_compare: 'Sammenlign', nav_docs: 'Docs', nav_donate: 'Støtt', nav_download: 'Last ned', nav_home: 'Hjem',
      hero_title: 'Rask og lett skjerm- og spillopptaker',
      sec_features: 'Kjerneteknologier', sec_compare: 'Sammenligning', sec_dl: 'Last ned', sec_donate: 'Støtt prosjektet',
      docs_h1: 'LifeScreen Dokumentasjon', toc_title: 'Dokumentasjon', t_overview: 'Hva er LifeScreen?', t_why: 'Hvorfor Zig?'
    },
    zh: {
      nav_features: '功能', nav_compare: '对比', nav_docs: '文档', nav_donate: '赞助', nav_download: '下载', nav_home: '首页',
      hero_title: '极速轻量的屏幕与游戏录制工具',
      hero_desc: '采用 Zig 与 C 编写的零拷贝 GPU 捕获引擎（DX11/12、OpenGL、Vulkan）。支持 AV1/HDR、RTMP/SRT 直播、AI 降噪、摄像头滤镜和截图打码编辑。',
      sec_features: '核心技术', sec_compare: '与其他软件对比', sec_dl: '选择下载', sec_donate: '支持项目',
      docs_h1: 'LifeScreen 技术文档', toc_title: '目录', t_overview: '什么是 LifeScreen？', t_why: '为什么选择 Zig？', t_how: '工作原理'
    },
    'zh-TW': {
      nav_features: '功能', nav_compare: '比較', nav_docs: '文件', nav_donate: '贊助', nav_download: '下載', nav_home: '首頁',
      hero_title: '極速輕量的螢幕與遊戲錄製工具',
      hero_desc: '採用 Zig 與 C 打造的零拷貝 GPU 擷取引擎（DX11/12、OpenGL、Vulkan）。支援 AV1/HDR、RTMP/SRT 直播、AI 降噪、攝影機濾鏡與截圖編輯。',
      sec_features: '核心技術', sec_compare: '與其他軟體比較', sec_dl: '選擇下載', sec_donate: '支持專案',
      docs_h1: 'LifeScreen 技術文件', toc_title: '目錄', t_overview: '什麼是 LifeScreen？', t_why: '為什麼選擇 Zig？', t_how: '運作原理'
    },
    ja: {
      nav_features: '機能', nav_compare: '比較', nav_docs: 'ドキュメント', nav_donate: '支援', nav_download: 'ダウンロード', nav_home: 'ホーム',
      hero_title: '高速・軽量な画面＆ゲーム録画ソフト',
      hero_desc: 'Zig と C 製の Zero-Copy GPU キャプチャ（DX11/12・OpenGL・Vulkan）。AV1/HDR、RTMP/SRT 配信、AI ノイズ除去、カメラフィルター、スクショ編集に対応。',
      sec_features: '主要技術', sec_compare: '他ソフトとの比較', sec_dl: 'ダウンロード', sec_donate: 'プロジェクトを支援',
      docs_h1: 'LifeScreen ドキュメント', toc_title: '目次', t_overview: 'LifeScreenとは？', t_why: 'なぜZigなのか？'
    },
    ko: {
      nav_features: '기능', nav_compare: '비교', nav_docs: '문서', nav_donate: '후원', nav_download: '다운로드', nav_home: '홈',
      hero_title: '빠르고 가벼운 화면 및 게임 녹화기',
      hero_desc: 'Zig와 C로 제작된 Zero-Copy GPU 캡처 엔진(DX11/12, OpenGL, Vulkan). AV1/HDR, RTMP/SRT 방송, AI 노이즈 제거, 웹캠 필터, 스크린샷 편집 지원.',
      sec_features: '핵심 기술', sec_compare: '다른 프로그램과 비교', sec_dl: '다운로드 선택', sec_donate: '프로젝트 후원',
      docs_h1: 'LifeScreen 문서', toc_title: '목차', t_overview: 'LifeScreen이란?', t_why: '왜 Zig인가?'
    },
    hi: {
      nav_features: 'विशेषताएँ', nav_compare: 'तुलना', nav_docs: 'दस्तावेज़', nav_donate: 'सहायता', nav_download: 'डाउनलोड', nav_home: 'होम',
      hero_title: 'तेज़ और हल्का स्क्रीन और गेम रिकॉर्डर',
      sec_features: 'मुख्य तकनीकें', sec_compare: 'तुलना', sec_dl: 'डाउनलोड चुनें', sec_donate: 'प्रोजेक्ट का समर्थन करें',
      docs_h1: 'LifeScreen दस्तावेज़ीकरण', toc_title: 'दस्तावेज़', t_overview: 'LifeScreen क्या है?', t_why: 'Zig क्यों?'
    },
    ar: {
      nav_features: 'الميزات', nav_compare: 'مقارنة', nav_docs: 'التوثيق', nav_donate: 'دعم', nav_download: 'تنزيل', nav_home: 'الرئيسية',
      hero_title: 'مسجل شاشة وألعاب سريع وخفيف',
      sec_features: 'التقنيات الأساسية', sec_compare: 'المقارنة', sec_dl: 'اختر التنزيل', sec_donate: 'ادعم المشروع',
      docs_h1: 'توثيق LifeScreen', toc_title: 'المحتويات', t_overview: 'ما هو LifeScreen؟', t_why: 'لماذا Zig؟'
    },
    he: {
      nav_features: 'תכונות', nav_compare: 'השוואה', nav_docs: 'תיעוד', nav_donate: 'תמיכה', nav_download: 'הורדה', nav_home: 'בית',
      hero_title: 'מקליט מסך ומשחקים מהיר וקל',
      sec_features: 'טכנולוגיות עיקריות', sec_compare: 'השוואה', sec_dl: 'בחר הורדה', sec_donate: 'תמיכה בפרויקט',
      docs_h1: 'תיעוד LifeScreen', toc_title: 'תוכן עניינים', t_overview: 'מה זה LifeScreen?', t_why: 'למה Zig?'
    }
  };
  T['en-GB'] = T.en;

  function applyLang(code) {
    var dict = T[code] || T.en;
    var fallback = T.en;
    document.documentElement.lang = code;
    document.documentElement.dir = (code === 'ar' || code === 'he') ? 'rtl' : 'ltr';
    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var k = els[i].getAttribute('data-i18n');
      if (dict[k]) els[i].textContent = dict[k];
      else if (fallback[k]) els[i].textContent = fallback[k];
    }
    var sel = document.getElementById('lang-switcher');
    if (sel && sel.value !== code) sel.value = code;
    try { localStorage.setItem('ls_lang', code); } catch (e) {}
  }

  function detectLang() {
    try {
      var saved = localStorage.getItem('ls_lang');
      if (saved && T[saved]) return saved;
    } catch (e) {}
    var nav = (navigator.language || 'en').toLowerCase();
    for (var i = 0; i < LANGS.length; i++) {
      if (LANGS[i][0].toLowerCase() === nav) return LANGS[i][0];
    }
    var short = nav.split('-')[0];
    if (T[short]) return short;
    return 'uk';
  }

  function init() {
    var nav = document.querySelector('.nav');
    if (nav && !document.getElementById('lang-switcher')) {
      var sel = document.createElement('select');
      sel.id = 'lang-switcher';
      sel.setAttribute('aria-label', 'Language');
      sel.style.cssText = 'background:#1e2633;color:#e2e8f0;border:1px solid #334155;border-radius:6px;padding:4px 8px;font-size:0.85rem;cursor:pointer;';
      for (var i = 0; i < LANGS.length; i++) {
        var opt = document.createElement('option');
        opt.value = LANGS[i][0];
        opt.textContent = LANGS[i][1];
        sel.appendChild(opt);
      }
      sel.addEventListener('change', function () { applyLang(sel.value); });
      nav.appendChild(sel);
    }
    applyLang(detectLang());
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
