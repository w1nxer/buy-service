// ===== YETTI BUY SERVICE — CLEAN FIXED SCRIPT =====

// ===== DATA =====

let shops = JSON.parse(localStorage.getItem("shops")) || {
    adidas: 50,
    nike: 60,
    puma: 55,
    rayban: 50,
    meta: 70
};

let branches = JSON.parse(localStorage.getItem("branches")) || [];
let users = JSON.parse(localStorage.getItem("users")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];
let chats = JSON.parse(localStorage.getItem("chats")) || [];
let posts = JSON.parse(localStorage.getItem("posts")) || [];

let adminProfile = JSON.parse(localStorage.getItem("adminProfile")) || {
    name: "Yetti Admin",
    username: "@yetti_buy",
    schedule: "10:00–22:00",
    bio: "Обработка заявок и поддержка клиентов",
    avatar: ""
};

let currentClientTg = localStorage.getItem("currentClientTg") || "";
let currentOrderChatId = null;
let activeAdminChatId = null;
let previousScreen = "home";
let currentFeedFilter = "all";
let currentTheme = localStorage.getItem("theme") || "dark";
let currentLang = localStorage.getItem("lang") || "ua";
let publicFeedMode = "posts";

// ===== LANGUAGE =====

const UI_TEXT = {
    ua: {
        appSubtitle: "CRM-платформа для заявок, угод, чатів і новин",
        menu: "Меню",
        login: "Увійти в профіль",
        register: "Реєстрація",
        checkOrder: "Перевірити заявку",
        adminPanel: "Адмін-панель",
        feedTitle: "Стрічка Yetti Buy",
        feedDesc: "Новини, актуальні відсотки, результати, тимчасові пропозиції та оновлення сервісу.",
        createOrder: "➕ Створити заявку",
        all: "Усі",
        news: "Новини",
        promo: "Акції",
        results: "Результати",
        back: "← Назад",
        logout: "← Вийти",
        loginTitle: "Вхід",
        registerTitle: "Реєстрація",
        profileEdit: "Редагувати профіль",
        activeOrders: "Активні заявки",
        finishedDeals: "Завершені угоди",
        createOrderTitle: "Створити заявку",
        guestOrder: "Заявка без реєстрації",
        guestCheck: "Перевірити заявку",
        adminOrders: "📦 Заявки",
        adminStats: "📈 Статистика",
        adminDatabase: "📊 База",
        adminUsers: "👥 Клієнти",
        adminChats: "💬 Чати",
        adminPosts: "📢 Стрічка",
        adminSettings: "⚙️ Профіль адміна",
        adminDashboard: "Дашборд",
        adminStaff: "Співробітники",
        noPosts: "Поки немає постів",
        noPostsDesc: "Тут будуть новини, результати, акції та зміни умов.",
        publicShopsTitle: "🏪 Доступні магазини",
        publicShopsDesc: "Оберіть магазин у заявці — виплата рахується за вказаним відсотком.",
        successRate: "Відсоток успішних угод",
        success: "Успішно",
        failed: "Неуспішно",
        loginShort: "Увійти",
        registerShort: "Реєстрація",
        createOrderNoReg: "Створити заявку без реєстрації",
        createOrderNoRegLong: "Створити заявку без реєстрації →",
        guestModeBadge: "⚡ Працює без реєстрації",
        homeHeroTitle: "Покупки без кордонів і зайвих складнощів",
        homeHeroLead:
            "Оформлюйте заявки без акаунта, слідкуйте за статусом і читайте новини. Лайки та коментарі — після входу.",
        trustSafe: "🔒 Безпечно",
        trustFast: "⚡ Швидко",
        trustFair: "💶 Прозоро",
        trustSupport: "💬 Підтримка",
        viewAsGuest: "Гість · лише перегляд",
        feedGuestHint:
            "Стрічку та заявку без реєстрації можна переглядати та створювати. Щоб лайкати й коментувати —",
        feedGuestSub: "Лайки та коментарі — після входу в профіль.",
        feedStickyGuest: "Увійдіть у профіль, щоб лайкати та коментувати.",
        navGuestOrderShort: "Заявка без реєстрації",
        heroOrderLink: "Оформити заявку →",
        shopsCommissionHint: "Комісія сервісу по магазинах (не «рейтинг»).",
        loginToLike: "Увійдіть у профіль, щоб ставити лайки.",
        loginToComment: "Увійдіть у профіль, щоб коментувати.",
        popularShopsTitle: "Популярні магазини",
        quickOrderCardTitle: "Швидка заявка",
        quickOrderCardDesc: "Разове замовлення без реєстрації — вкажіть Telegram і товар.",
        widgetsGuestFooter: "Повний профіль, історія та коментарі — після реєстрації або входу.",
        widgetsLoggedHint: "Дякуємо, що з нами — історія замовлень у профілі.",
        feedBrandTag: "CRM · новини · заявки",
        feedScreenTitle: "Стрічка",
        feedDescShort: "Оновлення сервісу, угоди, акції та новини команди.",
        feedCreatePost: "+ Створити пост",
        feedTabAll: "Усі пости",
        feedTabNews: "Новини",
        feedTabPromo: "Акції",
        feedTabResults: "Результати",
        sidebarSupportTitle: "Підтримка 24/7",
        sidebarSupportDesc: "Менеджер відповість у чаті сервісу.",
        sidebarSupportBtn: "Написати менеджеру",
        sidebarSysOk: "Система стабільна",
        sidebarAppSettings: "⚙️ Налаштування застосунку",
        sidebarNavFinance: "Фінанси",
        sidebarRoleClient: "Клієнт",
        sidebarRoleManager: "Менеджер",
        widgetStatOrders: "Всього заявок",
        widgetStatDeals: "Успішних угод",
        widgetStatPayout: "Сума виплат",
        widgetStatAvg: "Середній дохід",
        widgetTopStoresShort: "Топ магазинів",
        widgetLevelTitle: "Рівень менеджера",
        widgetLevelName: "Professional",
        widgetQuickActions: "Швидкі дії",
        quickActOrder: "Створити заявку",
        quickActCheck: "Перевірити статус",
        quickActWithdraw: "Вивести кошти",
        quickActManager: "Написати менеджеру",
        feedAuthorManager: "Менеджер",
        feedAuthorSupport: "Yetti Support",
        commentVerb: "Коментувати",
        browseShopsLink: "Магазини · %",
        profileShort: "Профіль",
        commentPlaceholder: "Написати коментар",
        sendComment: "Надіслати"
    }
};


function t(key) {
    return UI_TEXT.ua[key] || key;
}

const I18N_API_URL = "http://localhost:3000/api/translate";
const I18N_TARGETS = ["en", "pl", "de"];
const I18N_CACHE_VERSION = "v2";
const I18N_LABELS = {
    ua: { flag: "🇺🇦", label: "UA" },
    en: { flag: "🇬🇧", label: "EN" },
    pl: { flag: "🇵🇱", label: "PL" },
    de: { flag: "🇩🇪", label: "DE" }
};
const I18N_LOCAL_FALLBACK = {
    en: {
        "Головна": "Home",
        "Створити заявку": "Create request",
        "Мої заявки": "My requests",
        "Чат з менеджером": "Chat with manager",
        "Стрічка заявок": "Requests feed",
        "Профіль": "Profile",
        "Статистика": "Statistics",
        "Підтримка": "Support",
        "Налаштування": "Settings",
        "Мова": "Language",
        "Вийти": "Log out",
        "Привіт": "Hello",
        "Активні заявки": "Active requests",
        "Завершено заявок": "Completed requests",
        "Чистий прибуток": "Net profit",
        "В очікуванні": "Pending",
        "Мої чати": "My chats",
        "Надіслати": "Send",
        "Важливо знати": "Important to know",
        "Ваш прибуток": "Your profit",
        "Як це працює?": "How does it work?",
        "Потрібна допомога?": "Need help?",
        "Написати в чат": "Write to chat",
        "Клієнти": "Clients",
        "База даних": "Database",
        "Заявки": "Requests",
        "Усі": "All",
        "На розгляді": "Under review",
        "У роботі": "In progress",
        "Очікує оплати": "Waiting for payment",
        "Завершено": "Completed",
        "Зберегти": "Save",
        "Видалити": "Delete",
        "Редагувати": "Edit",
        "Відкрити посилання": "Open link",
        "Магазин": "Store",
        "Ціна товару (€)": "Product price (€)",
        "Назва товару": "Product name",
        "Посилання на товар": "Product link",
        "Кількість": "Quantity",
        "Скасувати": "Cancel",
        "Дашборд": "Dashboard",
        "База": "Database",
        "Чати": "Chats",
        "Пости": "Posts",
        "Стрічка": "Feed",
        "Співробітники": "Employees",
        "Оголошення": "Announcements",
        "Профіль адміна": "Admin profile",
        "На головну": "To home",
        "Адмін": "Admin",
        "Усього заявок": "Total requests",
        "за сьогодні": "today",
        "Загальний прибуток сервісу": "Total service profit",
        "Нові заявки": "New requests",
        "Усі заявки": "All requests",
        "Свіжі заявки": "Recent requests",
        "сума": "amount",
        "комісія сервісу": "service fee",
        "статус": "status",
        "Сума": "Amount",
        "Комісія": "Fee",
        "Статус": "Status",
        "Час": "Time",
        "Швидкі дії": "Quick actions",
        "Нова заявка": "New request",
        "Додати магазин": "Add store",
        "Додати клієнта": "Add client",
        "Створити промокод": "Create promo code",
        "Статистика сьогодні": "Today statistics",
        "Накопичений прибуток сервісу по годинах": "Accumulated service profit by hours",
        "Сьогодні": "Today",
        "Недавня активність": "Recent activity",
        "Магазини": "Stores",
        "Додати магазин": "Add store",
        "Підтримка 24/7": "Support 24/7",
        "Менеджер відповість у чаті сервісу.": "A manager will answer in the service chat.",
        "Оновлення сервісу, угоди, акції та новини команди.": "Service updates, deals, promotions and team news.",
        "Створити пост": "Create post",
        "Усі пости": "All posts",
        "Новини": "News",
        "Результати": "Results",
        "Акції": "Promotions",
        "Коментувати": "Comment",
        "Популярні магазини": "Popular stores",
        "Швидка заявка": "Quick request",
        "Перевірити статус": "Check status",
        "Вивести кошти": "Withdraw funds",
        "Написати менеджеру": "Write to manager",
        "Фінанси": "Finance",
        "Клієнт": "Client",
        "Менеджер": "Manager",
        "Всього заявок": "Total requests",
        "Успішних угод": "Successful deals",
        "Сума виплат": "Payout amount",
        "Середній дохід": "Average income",
        "Топ магазинів": "Top stores",
        "Рівень менеджера": "Manager level",
        "Оформити заявку": "Place request",
        "Увійти": "Log in",
        "Реєстрація": "Registration",
        "Перевірити заявку": "Check request"
    },
    pl: {
        "Головна": "Główna",
        "Створити заявку": "Utwórz zgłoszenie",
        "Мої заявки": "Moje zgłoszenia",
        "Чат з менеджером": "Czat z menedżerem",
        "Стрічка заявок": "Lista zgłoszeń",
        "Профіль": "Profil",
        "Статистика": "Statystyka",
        "Підтримка": "Wsparcie",
        "Налаштування": "Ustawienia",
        "Мова": "Język",
        "Вийти": "Wyloguj",
        "Привіт": "Cześć",
        "Активні заявки": "Aktywne zgłoszenia",
        "Завершено заявок": "Zakończone zgłoszenia",
        "Чистий прибуток": "Zysk netto",
        "В очікуванні": "Oczekujące",
        "Мої чати": "Moje czaty",
        "Надіслати": "Wyślij",
        "Важливо знати": "Ważne informacje",
        "Ваш прибуток": "Twój zysk",
        "Як це працює?": "Jak to działa?",
        "Потрібна допомога?": "Potrzebujesz pomocy?",
        "Написати в чат": "Napisz na czacie",
        "Клієнти": "Klienci",
        "База даних": "Baza danych",
        "Заявки": "Zgłoszenia",
        "Усі": "Wszystkie",
        "На розгляді": "W trakcie sprawdzania",
        "У роботі": "W pracy",
        "Очікує оплати": "Oczekuje płatności",
        "Завершено": "Zakończono",
        "Зберегти": "Zapisz",
        "Видалити": "Usuń",
        "Редагувати": "Edytuj",
        "Відкрити посилання": "Otwórz link",
        "Магазин": "Sklep",
        "Ціна товару (€)": "Cena produktu (€)",
        "Назва товару": "Nazwa produktu",
        "Посилання на товар": "Link do produktu",
        "Кількість": "Ilość",
        "Скасувати": "Anuluj",
        "Дашборд": "Panel",
        "База": "Baza",
        "Чати": "Czaty",
        "Пости": "Posty",
        "Стрічка": "Feed",
        "Співробітники": "Pracownicy",
        "Оголошення": "Ogłoszenia",
        "Профіль адміна": "Profil administratora",
        "На головну": "Do strony głównej",
        "Адмін": "Administrator",
        "Усього заявок": "Łącznie zgłoszeń",
        "за сьогодні": "dzisiaj",
        "Загальний прибуток сервісу": "Całkowity zysk serwisu",
        "Нові заявки": "Nowe zgłoszenia",
        "Усі заявки": "Wszystkie zgłoszenia",
        "Свіжі заявки": "Świeże zgłoszenia",
        "сума": "kwota",
        "комісія сервісу": "prowizja serwisu",
        "статус": "status",
        "Сума": "Kwota",
        "Комісія": "Prowizja",
        "Статус": "Status",
        "Час": "Czas",
        "Швидкі дії": "Szybkie działania",
        "Нова заявка": "Nowe zgłoszenie",
        "Додати магазин": "Dodaj sklep",
        "Додати клієнта": "Dodaj klienta",
        "Створити промокод": "Utwórz kod promocyjny",
        "Статистика сьогодні": "Statystyka dzisiaj",
        "Накопичений прибуток сервісу по годинах": "Skumulowany zysk serwisu według godzin",
        "Сьогодні": "Dzisiaj",
        "Недавня активність": "Ostatnia aktywność",
        "Магазини": "Sklepy",
        "Підтримка 24/7": "Wsparcie 24/7",
        "Менеджер відповість у чаті сервісу.": "Menedżer odpowie na czacie serwisu.",
        "Оновлення сервісу, угоди, акції та новини команди.": "Aktualizacje serwisu, oferty, promocje i wiadomości zespołu.",
        "Створити пост": "Utwórz post",
        "Усі пости": "Wszystkie posty",
        "Новини": "Wiadomości",
        "Результати": "Wyniki",
        "Акції": "Promocje",
        "Коментувати": "Komentuj",
        "Популярні магазини": "Popularne sklepy",
        "Швидка заявка": "Szybkie zgłoszenie",
        "Перевірити статус": "Sprawdź status",
        "Вивести кошти": "Wypłać środki",
        "Написати менеджеру": "Napisz do menedżera",
        "Фінанси": "Finanse",
        "Клієнт": "Klient",
        "Менеджер": "Menedżer",
        "Всього заявок": "Łącznie zgłoszeń",
        "Успішних угод": "Udanych transakcji",
        "Сума виплат": "Suma wypłat",
        "Середній дохід": "Średni dochód",
        "Топ магазинів": "Top sklepy",
        "Рівень менеджера": "Poziom menedżera",
        "Оформити заявку": "Złóż zgłoszenie",
        "Увійти": "Zaloguj",
        "Реєстрація": "Rejestracja",
        "Перевірити заявку": "Sprawdź zgłoszenie"
    },
    de: {
        "Головна": "Startseite",
        "Створити заявку": "Anfrage erstellen",
        "Мої заявки": "Meine Anfragen",
        "Чат з менеджером": "Chat mit Manager",
        "Стрічка заявок": "Anfragen-Feed",
        "Профіль": "Profil",
        "Статистика": "Statistik",
        "Підтримка": "Support",
        "Налаштування": "Einstellungen",
        "Мова": "Sprache",
        "Вийти": "Abmelden",
        "Привіт": "Hallo",
        "Активні заявки": "Aktive Anfragen",
        "Завершено заявок": "Abgeschlossene Anfragen",
        "Чистий прибуток": "Nettogewinn",
        "В очікуванні": "Ausstehend",
        "Мої чати": "Meine Chats",
        "Надіслати": "Senden",
        "Важливо знати": "Wichtig zu wissen",
        "Ваш прибуток": "Ihr Gewinn",
        "Як це працює?": "Wie funktioniert es?",
        "Потрібна допомога?": "Brauchen Sie Hilfe?",
        "Написати в чат": "In den Chat schreiben",
        "Клієнти": "Kunden",
        "База даних": "Datenbank",
        "Заявки": "Anfragen",
        "Усі": "Alle",
        "На розгляді": "In Prüfung",
        "У роботі": "In Bearbeitung",
        "Очікує оплати": "Wartet auf Zahlung",
        "Завершено": "Abgeschlossen",
        "Зберегти": "Speichern",
        "Видалити": "Löschen",
        "Редагувати": "Bearbeiten",
        "Відкрити посилання": "Link öffnen",
        "Магазин": "Shop",
        "Ціна товару (€)": "Produktpreis (€)",
        "Назва товару": "Produktname",
        "Посилання на товар": "Produktlink",
        "Кількість": "Menge",
        "Скасувати": "Abbrechen",
        "Дашборд": "Dashboard",
        "База": "Datenbank",
        "Чати": "Chats",
        "Пости": "Beiträge",
        "Стрічка": "Feed",
        "Співробітники": "Mitarbeiter",
        "Оголошення": "Ankündigungen",
        "Профіль адміна": "Adminprofil",
        "На головну": "Zur Startseite",
        "Адмін": "Admin",
        "Усього заявок": "Anfragen insgesamt",
        "за сьогодні": "heute",
        "Загальний прибуток сервісу": "Gesamtgewinn des Dienstes",
        "Нові заявки": "Neue Anfragen",
        "Усі заявки": "Alle Anfragen",
        "Свіжі заявки": "Neue Anfragen",
        "сума": "Betrag",
        "комісія сервісу": "Servicegebühr",
        "статус": "Status",
        "Сума": "Betrag",
        "Комісія": "Gebühr",
        "Статус": "Status",
        "Час": "Zeit",
        "Швидкі дії": "Schnellaktionen",
        "Нова заявка": "Neue Anfrage",
        "Додати магазин": "Shop hinzufügen",
        "Додати клієнта": "Kunden hinzufügen",
        "Створити промокод": "Promocode erstellen",
        "Статистика сьогодні": "Statistik heute",
        "Накопичений прибуток сервісу по годинах": "Kumulierter Servicegewinn nach Stunden",
        "Сьогодні": "Heute",
        "Недавня активність": "Letzte Aktivität",
        "Магазини": "Shops",
        "Підтримка 24/7": "Support 24/7",
        "Менеджер відповість у чаті сервісу.": "Ein Manager antwortet im Service-Chat.",
        "Оновлення сервісу, угоди, акції та новини команди.": "Service-Updates, Deals, Aktionen und Team-News.",
        "Створити пост": "Beitrag erstellen",
        "Усі пости": "Alle Beiträge",
        "Новини": "Nachrichten",
        "Результати": "Ergebnisse",
        "Акції": "Aktionen",
        "Коментувати": "Kommentieren",
        "Популярні магазини": "Beliebte Shops",
        "Швидка заявка": "Schnelle Anfrage",
        "Перевірити статус": "Status prüfen",
        "Вивести кошти": "Geld auszahlen",
        "Написати менеджеру": "Manager schreiben",
        "Фінанси": "Finanzen",
        "Клієнт": "Kunde",
        "Менеджер": "Manager",
        "Всього заявок": "Anfragen insgesamt",
        "Успішних угод": "Erfolgreiche Deals",
        "Сума виплат": "Auszahlungsbetrag",
        "Середній дохід": "Durchschnittseinkommen",
        "Топ магазинів": "Top Shops",
        "Рівень менеджера": "Managerlevel",
        "Оформити заявку": "Anfrage aufgeben",
        "Увійти": "Einloggen",
        "Реєстрація": "Registrierung",
        "Перевірити заявку": "Anfrage prüfen"
    }
};

function getI18nCache(lang) {
    try {
        return JSON.parse(localStorage.getItem(`i18n_cache_${I18N_CACHE_VERSION}_${lang}`)) || {};
    } catch (error) {
        return {};
    }
}

function setI18nCache(lang, cache) {
    localStorage.setItem(`i18n_cache_${I18N_CACHE_VERSION}_${lang}`, JSON.stringify(cache));
}

function getLocalTranslation(text, lang) {
    let clean = String(text || "").trim();
    let dict = I18N_LOCAL_FALLBACK[lang] || {};
    if (dict[clean]) return dict[clean];

    let translated = clean;
    Object.entries(dict)
        .sort((a, b) => b[0].length - a[0].length)
        .forEach(([source, target]) => {
            translated = translated.split(source).join(target);
        });

    return translated !== clean ? translated : "";
}

function getAutoI18nTextNodes() {
    let walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            let parent = node.parentElement;
            if (!parent) return NodeFilter.FILTER_REJECT;
            if (parent.closest("script,style,svg,#langSelect")) return NodeFilter.FILTER_REJECT;
            if (!isTranslatableText(node.nodeValue)) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
        }
    });

    let nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    return nodes;
}

function isTranslatableText(text) {
    let value = String(text || "").trim();
    if (!value) return false;
    if (value.length < 2) return false;
    if (/^[\d\s.,:;№#€₴%+\-—–/()]+$/.test(value)) return false;
    if (/^[@#]?[a-z0-9_.-]+$/i.test(value)) return false;
    return /[А-Яа-яІіЇїЄєҐґA-Za-z]/.test(value);
}

function getAutoI18nElements() {
    return Array.from(
        document.querySelectorAll("h1,h2,h3,p,button,label,span,small,summary,th,option,a")
    ).filter(el => {
        if (el.closest("script,style,svg")) return false;
        if (el.closest("#langSelect")) return false;
        if (el.children.length > 0 && !el.matches("button,a,summary")) return false;
        return isTranslatableText(el.textContent);
    });
}

async function requestTranslations(texts, lang) {
    let response = await fetch(I18N_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texts, targetLang: lang })
    });

    if (!response.ok) {
        throw new Error(`Translate API error: ${response.status}`);
    }

    let data = await response.json();
    return Array.isArray(data.translations) ? data.translations : texts;
}

async function translateVisibleInterface() {
    if (!I18N_TARGETS.includes(currentLang)) return;

    let textNodes = getAutoI18nTextNodes();
    let placeholderElements = Array.from(document.querySelectorAll("input[placeholder],textarea[placeholder]"));
    let cache = getI18nCache(currentLang);
    let missing = [];

    console.log(`[i18n] lang=${currentLang}, textNodes=${textNodes.length}, placeholders=${placeholderElements.length}`);

    textNodes.forEach(node => {
        if (!node.__i18nSource) node.__i18nSource = node.nodeValue.trim();
        let source = node.__i18nSource;
        if (!isTranslatableText(source)) return;

        let local = getLocalTranslation(source, currentLang);
        if (local) {
            cache[source] = local;
            node.nodeValue = node.nodeValue.replace(source, local);
            return;
        }

        if (!cache[source] && !missing.includes(source)) missing.push(source);
    });

    placeholderElements.forEach(el => {
        if (!el.dataset.i18nPlaceholderSource) el.dataset.i18nPlaceholderSource = el.getAttribute("placeholder") || "";
        let source = el.dataset.i18nPlaceholderSource;
        if (!isTranslatableText(source)) return;

        let local = getLocalTranslation(source, currentLang);
        if (local) {
            cache[source] = local;
            el.setAttribute("placeholder", local);
            return;
        }

        if (!cache[source] && !missing.includes(source)) missing.push(source);
    });

    setI18nCache(currentLang, cache);

    if (missing.length) {
        try {
            let translations = await requestTranslations(missing, currentLang);
            missing.forEach((text, index) => {
                cache[text] = getLocalTranslation(text, currentLang) || translations[index] || text;
            });
            setI18nCache(currentLang, cache);
        } catch (error) {
            missing.forEach(text => {
                cache[text] = getLocalTranslation(text, currentLang) || text;
            });
            setI18nCache(currentLang, cache);
        }
    }

    textNodes.forEach(node => {
        let source = node.__i18nSource;
        if (source && cache[source]) {
            node.nodeValue = node.nodeValue.replace(source, cache[source]);
        }
    });

    placeholderElements.forEach(el => {
        let source = el.dataset.i18nPlaceholderSource;
        if (source && cache[source]) el.setAttribute("placeholder", cache[source]);
    });
}

function restoreUkrainianInterface() {
    document.querySelectorAll("[data-i18n-source]").forEach(el => {
        el.textContent = el.dataset.i18nSource;
    });

    getAutoI18nTextNodes().forEach(node => {
        if (node.__i18nSource) node.nodeValue = node.nodeValue.replace(node.nodeValue.trim(), node.__i18nSource);
    });

    document.querySelectorAll("[data-i18n-placeholder-source]").forEach(el => {
        el.setAttribute("placeholder", el.dataset.i18nPlaceholderSource);
    });
}

// ===== UTILITIES =====

function $(id) {
    return document.getElementById(id);
}

function normalizeTg(value) {
    value = String(value || "").trim().replace(/\s+/g, "");
    if (!value) return "";
    return value.startsWith("@") ? value : "@" + value;
}

function safeText(value, fallback = "") {
    if (value === undefined || value === null || value === "undefined") return fallback;
    return String(value);
}

function safeNumber(value, fallback = 0) {
    let n = Number(value);
    return Number.isFinite(n) ? n : fallback;
}

function escapeHtml(value) {
    return safeText(value).replace(/[&<>'"]/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#039;",
        "\"": "&quot;"
    }[char]));
}

function formatMoney(value) {
    return `${safeNumber(value, 0).toFixed(2)}€`;
}

function saveAll() {
    localStorage.setItem("shops", JSON.stringify(shops));
    localStorage.setItem("branches", JSON.stringify(branches));
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.setItem("chats", JSON.stringify(chats));
    localStorage.setItem("posts", JSON.stringify(posts));
    localStorage.setItem("adminProfile", JSON.stringify(adminProfile));
    localStorage.setItem("currentClientTg", currentClientTg || "");
    localStorage.setItem("theme", currentTheme);
    localStorage.setItem("lang", currentLang);
}

function getUserByTg(tg) {
    return users.find(u => u.tg === normalizeTg(tg));
}

function getOrderById(id) {
    return orders.find(o => Number(o.id) === Number(id));
}

function getChatMessages(orderId) {
    return chats.filter(c => Number(c.orderId) === Number(orderId));
}

function getClientName(tg) {
    let user = getUserByTg(tg);
    return user ? user.name : tg || "Гость";
}

function getAvatar(tg, size = "small") {
    let user = getUserByTg(tg);
    let cls = size === "large" ? "avatar-large" : "avatar-small";

    if (user && user.avatar) {
        return `<img class="${cls}" src="${user.avatar}" alt="avatar">`;
    }

    return `<div class="${cls} guest-avatar ${size === "large" ? "big" : ""}">🙂</div>`;
}

function getAdminAvatar(size = "small") {
    let cls = size === "large" ? "avatar-large" : "avatar-small";

    if (adminProfile.avatar) {
        return `<img class="${cls}" src="${adminProfile.avatar}" alt="admin">`;
    }

    return `<div class="${cls} guest-avatar ${size === "large" ? "big" : ""}">👑</div>`;
}

function getOnlineStatus(tg) {
    let user = getUserByTg(tg);

    if (!user) {
        return { online: false, text: "гость", dot: `<span class="offline-dot"></span>` };
    }

    if (user.online) {
        return { online: true, text: "в сети", dot: `<span class="online-dot"></span>` };
    }

    return {
        online: false,
        text: user.lastSeen ? `был(а): ${formatShortTime(user.lastSeen)}` : "не в сети",
        dot: `<span class="offline-dot"></span>`
    };
}

function formatShortTime(dateStr) {
    let d = new Date(dateStr);
    if (isNaN(d)) return safeText(dateStr, "");

    let now = new Date();
    let sameDay = d.toDateString() === now.toDateString();
    let yesterday = new Date();
    yesterday.setDate(now.getDate() - 1);
    let isYesterday = d.toDateString() === yesterday.toDateString();
    let time = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    if (sameDay) return time;
    if (isYesterday) return `вчера ${time}`;

    return `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")} ${time}`;
}

function clearInputs(ids) {
    ids.forEach(id => {
        let el = $(id);
        if (el) el.value = "";
    });
}

function setMessage(id, text, isError = false) {
    let el = $(id);
    if (!el) return;
    el.textContent = text || "";
    el.classList.toggle("error", Boolean(isError));
}

function showToast(text) {
    let toast = $("toast");
    if (!toast) {
        console.log(text);
        return;
    }
    toast.textContent = text;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
}

function scrollChatToBottom(id) {
    let box = $(id);
    if (box) box.scrollTop = box.scrollHeight;
}

function getNextOrderNumber() {
    if (!orders.length) return 1;
    return Math.max(...orders.map(o => safeNumber(o.number, 0))) + 1;
}

// ===== NORMALIZATION =====

function normalizeOldData() {
    users = users.map(user => ({
        tg: normalizeTg(user.tg),
        name: safeText(user.name, "Пользователь"),
        password: safeText(user.password || user.pass, ""),
        bio: safeText(user.bio, ""),
        avatar: safeText(user.avatar, ""),
        registered: user.registered !== false,
        online: Boolean(user.online),
        lastSeen: safeText(user.lastSeen, ""),
        created: safeText(user.created, new Date().toISOString())
    })).filter(user => user.tg);

    orders = orders.map((order, index) => {
        let price = safeNumber(order.price, 0);
        let quantity = safeNumber(order.quantity, 1) || 1;
        let percent = safeNumber(order.percent, 0);
        let result = safeNumber(order.result || order.payout, ((price * percent) / 100) * quantity);
        let status = safeText(order.status, "на рассмотрении");
        let successful = order.successful === true || status === "успешно завершено" || status === "success";
        let finished = Boolean(order.finished) || status === "успешно завершено" || status === "неуспешно завершено" || status === "завершено";

        if (status === "success") status = "успешно завершено";
        if (status === "failed") status = "неуспешно завершено";

        return {
            id: order.id || Date.now() + index,
            number: order.number || index + 1,
            tg: normalizeTg(order.tg),
            registered: Boolean(order.registered),
            shop: safeText(order.shop, "не указано").toLowerCase(),
            price,
            item: safeText(order.item, "Без названия"),
            link: safeText(order.link, "#"),
            quantity,
            percent,
            result,
            status,
            branch: safeText(order.branch, ""),
            finished,
            successful,
            date: safeText(order.date, new Date().toISOString())
        };
    });

    chats = chats.map((chat, index) => ({
        id: chat.id || Date.now() + index,
        orderId: chat.orderId,
        tg: normalizeTg(chat.tg),
        from: chat.from === "admin" ? "admin" : "client",
        text: safeText(chat.text, ""),
        image: safeText(chat.image, ""),
        readByAdmin: Boolean(chat.readByAdmin),
        readByClient: Boolean(chat.readByClient),
        date: safeText(chat.date, new Date().toISOString())
    })).filter(chat => chat.orderId);

    posts = posts.map((post, index) => ({
        id: post.id || Date.now() + index,
        text: safeText(post.text, ""),
        type: ["news", "promo", "result"].includes(post.type) ? post.type : "news",
        images: Array.isArray(post.images) ? post.images : (post.image ? [post.image] : []),
        pinned: Boolean(post.pinned),
        draft: Boolean(post.draft),
        views: safeNumber(post.views, 0),
        likedBy: Array.isArray(post.likedBy)
            ? post.likedBy.filter(x => x && String(x) !== "guest")
            : [],
        comments: Array.isArray(post.comments) ? post.comments : [],
        date: safeText(post.date, new Date().toISOString())
    })).filter(post => post.text || post.images.length);

    branches = branches.map(branch => ({
        id: branch.id || Date.now() + Math.random(),
        name: safeText(branch.name, "Відділення"),
        address: safeText(branch.address, ""),
        limit: safeNumber(branch.limit, 100) || 100
    }));

    saveAll();
}

// ===== NAVIGATION =====

function openScreen(id) {
    previousScreen = document.querySelector(".screen.active")?.id?.replace("screen-", "") || "home";

    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));

    let el = $("screen-" + id);
    if (el) el.classList.add("active");

    document.body.classList.toggle("dashboard-client", id === "profile");
    document.body.classList.toggle("admin-app-active", id === "admin");
    document.body.classList.toggle("home-screen", id === "home");

    if (id === "profile") renderClientProfile();
    if (id === "admin") renderAdmin();
    if (id === "home") renderFeed();
    applyLang();
}

function goBack() {
    openScreen(previousScreen || "home");
}

// ===== AUTH =====

function registerUser() {
    let tg = normalizeTg($("regTg")?.value);
    let name = $("regName")?.value.trim();
    let password = $("regPassword")?.value.trim();
    let bio = $("regBio")?.value.trim();
    let file = $("regAvatar")?.files[0];

    setMessage("registerResult", "");

    if (!tg || !name || !password) {
        setMessage("registerResult", "Заповніть Telegram, імʼя та пароль", true);
        showToast("Заповніть Telegram, імʼя та пароль");
        return;
    }

    if (getUserByTg(tg)) {
        setMessage("registerResult", "Такий користувач уже є. Увійдіть у профіль.", true);
        showToast("Такий користувач уже зареєстрований");
        return;
    }

    function saveUserWithAvatar(avatar = "") {
        users.push({
            tg,
            name,
            password,
            bio,
            avatar,
            registered: true,
            online: true,
            lastSeen: "",
            created: new Date().toISOString()
        });

        currentClientTg = tg;
        saveAll();
        clearInputs(["regTg", "regName", "regPassword", "regBio", "regAvatar"]);
        showToast("Профіль зареєстровано");
        openScreen("profile");
        renderAll();
    }

    if (file) {
        resizeImageFile(file, 600, 0.75).then(saveUserWithAvatar);
    } else {
        saveUserWithAvatar("");
    }
}

function loginClient() {
    let tg = normalizeTg($("loginTg")?.value);
    let password = $("loginPassword")?.value.trim();

    setMessage("loginResult", "");

    if (!tg || !password) {
        setMessage("loginResult", "Введите Telegram и пароль", true);
        showToast("Введите Telegram и пароль");
        return;
    }

    let user = users.find(u => u.tg === tg);

    if (!user) {
        setMessage("loginResult", "Пользователь не найден", true);
        showToast("Пользователь не найден");
        return;
    }

    if (user.password !== password) {
        setMessage("loginResult", "Невірний пароль", true);
        showToast("Невірний пароль");
        return;
    }

    user.online = true;
    user.lastSeen = "";
    currentClientTg = tg;

    saveAll();
    clearInputs(["loginTg", "loginPassword"]);
    showToast("Вхід виконано");
    openScreen("profile");
    renderAll();
}

function logoutClient() {
    let user = getUserByTg(currentClientTg);

    if (user) {
        user.online = false;
        user.lastSeen = new Date().toISOString();
    }

    currentClientTg = "";
    currentOrderChatId = null;
    activeAdminChatId = null;

    saveAll();
    showToast("Ви вийшли");
    openScreen("home");
}

function openEditProfile() {
    let user = getUserByTg(currentClientTg);
    if (!user) return;

    if ($("editName")) $("editName").value = user.name || "";
    if ($("editBio")) $("editBio").value = user.bio || "";
    if ($("editPassword")) $("editPassword").value = "";

    openScreen("edit-profile");
}

function saveProfileEdit() {
    let user = getUserByTg(currentClientTg);
    if (!user) return;

    let name = $("editName")?.value.trim();
    let bio = $("editBio")?.value.trim();
    let password = $("editPassword")?.value.trim();
    let file = $("editAvatar")?.files[0];

    if (name) user.name = name;
    user.bio = bio || "";
    if (password) user.password = password;

    function finishSave() {
        saveAll();
        showToast("Профіль оновлено");
        openScreen("profile");
        renderAll();
    }

    if (file) {
        resizeImageFile(file, 600, 0.75).then(img => {
            user.avatar = img;
            finishSave();
        });
    } else {
        finishSave();
    }
}

function resizeImageFile(file, maxWidth = 900, quality = 0.75) {
    return new Promise(resolve => {
        let reader = new FileReader();
        reader.onload = e => {
            let img = new Image();
            img.onload = () => {
                let canvas = document.createElement("canvas");
                let scale = Math.min(maxWidth / img.width, 1);
                canvas.width = Math.round(img.width * scale);
                canvas.height = Math.round(img.height * scale);
                let ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                resolve(canvas.toDataURL("image/jpeg", quality));
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    });
}

// ===== ORDERS =====

function calculatePayout(shop, price, quantity) {
    let shopKey = String(shop || "").trim().toLowerCase();
    let percent = shops[shopKey];
    if (percent === undefined || percent === null) return null;

    let cleanPrice = safeNumber(price, 0);
    let cleanQuantity = safeNumber(quantity, 1) || 1;

    return {
        percent: safeNumber(percent, 0),
        result: ((cleanPrice * safeNumber(percent, 0)) / 100) * cleanQuantity
    };
}

function createProfileOrder() {
    if (!currentClientTg) {
        showToast("Спочатку увійдіть у профіль");
        return;
    }

    createOrder({
        tg: currentClientTg,
        registered: true,
        shop: $("profileShop")?.value,
        price: $("profilePrice")?.value,
        item: $("profileItem")?.value,
        link: $("profileLink")?.value,
        quantity: $("profileQuantity")?.value,
        resultBoxId: "profileOrderResult"
    });
}

function createGuestOrder() {
    createOrder({
        tg: normalizeTg($("guestTg")?.value),
        registered: false,
        shop: $("guestShop")?.value,
        price: $("guestPrice")?.value,
        item: $("guestItem")?.value,
        link: $("guestLink")?.value,
        quantity: $("guestQuantity")?.value,
        resultBoxId: "guestOrderResult"
    });
}

function createOrder(data) {
    let tg = normalizeTg(data.tg);
    let shop = String(data.shop || "").trim().toLowerCase();
    let price = safeNumber(data.price, 0);
    let quantity = safeNumber(data.quantity, 1) || 1;
    let item = String(data.item || "").trim();
    let link = String(data.link || "").trim();
    let resultBoxId = data.resultBoxId || "guestOrderResult";

    setMessage(resultBoxId, "");

    if (!tg || !shop || !price || !item || !quantity) {
        setMessage(resultBoxId, "Заповніть Telegram, магазин, товар, ціну та кількість", true);
        showToast("Заповніть усі обовʼязкові поля");
        return;
    }

    let payout = calculatePayout(shop, price, quantity);

    if (!payout) {
        setMessage(resultBoxId, "Магазин не найден в базе", true);
        showToast("Магазин не найден в базе");
        return;
    }

    let order = {
        id: Date.now(),
        number: getNextOrderNumber(),
        tg,
        registered: Boolean(data.registered),
        shop,
        price,
        item,
        link: link || "#",
        quantity,
        percent: payout.percent,
        result: payout.result,
        status: "на рассмотрении",
        branch: "",
        finished: false,
        successful: false,
        date: new Date().toISOString()
    };

    orders.push(order);
    saveAll();

    let message = `Ваша заявка №${order.number} створена. Відсоток: ${order.percent}%. Виплата: ${formatMoney(order.result)}.`;
    setMessage(resultBoxId, message);
    showToast(message);

    if (data.registered) {
        clearInputs(["profileShop", "profilePrice", "profileItem", "profileLink"]);
        if ($("profileQuantity")) $("profileQuantity").value = 1;
    } else {
        clearInputs(["guestTg", "guestShop", "guestPrice", "guestItem", "guestLink"]);
        if ($("guestQuantity")) $("guestQuantity").value = 1;
    }

    renderAll();
}

function checkGuestOrder() {
    let value = $("guestCheckValue")?.value.trim();
    let box = $("guestCheckResult");
    if (!box) return;

    if (!value) {
        box.innerHTML = "<p>Введіть номер заявки або Telegram</p>";
        return;
    }

    let normalized = normalizeTg(value);
    let found = orders.filter(order => String(order.number) === value || order.tg === normalized);

    if (!found.length) {
        box.innerHTML = "<p>Заявки не знайдено</p>";
        return;
    }

    box.innerHTML = found.map(order => {
        if (order.finished && !order.registered) {
            return `<div class="order-card">Заявка №${order.number} завершена та прихована.</div>`;
        }
        return renderOrder(order, false);
    }).join("");
}

function getStatusLabel(status) {
    if (status === "на рассмотрении") return "На розгляді";
    if (status === "подтверждено") return "Підтверджено";
    if (status === "ожидает оплаты") return "Очікує оплати";
    if (status === "отклонено") return "Відхилено";
    if (status === "успешно завершено") return "Успішно завершено";
    if (status === "неуспешно завершено") return "Неуспішно завершено";
    if (status === "завершено") return "Завершено";
    return status || "На розгляді";
}

function getStatusClass(order) {
    if (order.status === "подтверждено") return "status-ok";
    if (order.status === "ожидает оплаты") return "status-wait";
    if (order.status === "отклонено") return "status-bad";
    if (order.status === "неуспешно завершено") return "status-bad";
    if (order.finished) return "status-done";
    return "status-wait";
}

function getAdminOrderActionGroups(order) {
    let id = order.id;
    let primary = [];
    let secondary = [];

    if (!order.finished && order.status === "на рассмотрении") {
        primary.push({ kind: "ok", label: "Підтвердити", on: `changeStatus(${id}, 'подтверждено')` });
        primary.push({ kind: "danger", label: "Відхилити", on: `changeStatus(${id}, 'отклонено')` });
    }

    if (!order.finished && order.status === "подтверждено") {
        primary.push({ kind: "soft", label: "До оплати", on: `changeStatus(${id}, 'ожидает оплаты')` });
    }

    if (!order.finished && order.status === "ожидает оплаты") {
        primary.push({ kind: "soft", label: "У роботу", on: `changeStatus(${id}, 'подтверждено')` });
    }

    if (!order.finished) {
        primary.push({ kind: "soft", label: "Чат", on: `openOrderChat(${id}, 'admin')` });
        secondary.push({ kind: "soft", label: "Редагувати", on: `editOrder(${id})` });
        secondary.push({ kind: "gold", label: t("success"), on: `finishOrder(${id}, true)` });
        secondary.push({ kind: "danger", label: t("failed"), on: `finishOrder(${id}, false)` });
        secondary.push({ kind: "danger", label: "Видалити", on: `deleteOrder(${id})` });
    } else {
        secondary.push({ kind: "danger", label: "Видалити", on: `deleteOrder(${id})` });
    }

    return { primary, secondary };
}

function getAdminOrderActions(order) {
    let g = getAdminOrderActionGroups(order);
    return [...g.primary, ...g.secondary];
}

function formatAdminOrderActionsHtml(order, variant = "adm") {
    let rows = getAdminOrderActions(order);
    let mapAdm = { ok: "adm-oc-btn--ok", danger: "adm-oc-btn--danger", gold: "adm-oc-btn--gold", soft: "adm-oc-btn--soft" };
    let mapLegacy = { ok: "btn-ok", danger: "btn-danger", gold: "btn-gold", soft: "btn-soft" };

    return rows
        .map(r => {
            let cls = variant === "adm" ? `adm-oc-btn ${mapAdm[r.kind]}` : mapLegacy[r.kind];
            return `<button type="button" class="${cls}" onclick="${r.on}">${escapeHtml(r.label)}</button>`;
        })
        .join("");
}

function formatAdminOrderToolbarHtml(order) {
    let mapAdm = { ok: "adm-oc-btn--ok", danger: "adm-oc-btn--danger", gold: "adm-oc-btn--gold", soft: "adm-oc-btn--soft" };
    let { primary, secondary } = getAdminOrderActionGroups(order);

    let btn = r => {
        let cls = `adm-oc-btn ${mapAdm[r.kind]}`;
        return `<button type="button" class="${cls}" onclick="${r.on}">${escapeHtml(r.label)}</button>`;
    };

    let main = primary.map(btn).join("");
    let more = secondary.map(btn).join("");

    if (!more) {
        return `<div class="adm-oc-toolbar"><div class="adm-oc-toolbar-main">${main}</div></div>`;
    }

    return `
        <div class="adm-oc-toolbar">
            <div class="adm-oc-toolbar-main">${main}</div>
            <details class="adm-oc-details">
                <summary class="adm-oc-details-sum">Ще дії</summary>
                <div class="adm-oc-toolbar-more">${more}</div>
            </details>
        </div>
    `;
}

function renderAdminOrderCard(order) {
    let linkBlock =
        order.link && order.link !== "#"
            ? `<a class="adm-oc-link" href="${escapeHtml(order.link)}" target="_blank" rel="noopener">Відкрити посилання</a>`
            : `<span class="adm-oc-link adm-oc-link--muted">Немає посилання</span>`;

    let amount = safeNumber(order.price, 0) * safeNumber(order.quantity, 1);
    let payout = safeNumber(order.result, 0);
    let sumMain = amount || payout;

    let pillClass = admDashPillClass(order);
    let toolbar = formatAdminOrderToolbarHtml(order);

    return `
        <div class="adm-order-card" data-adm-search-row>
            <div class="adm-oc-toprow">
                <div class="adm-oc-col adm-oc-col--info">
                    <span class="adm-oc-id">#${order.number}</span>
                    <div class="adm-oc-shop">${escapeHtml(order.shop || "—")}</div>
                    <div class="adm-oc-tg">${escapeHtml(order.tg || "")}</div>
                    <div class="adm-oc-item">${escapeHtml(order.item || "Без назви")}</div>
                </div>
                <div class="adm-oc-col adm-oc-col--money">
                    <div class="adm-oc-amount-label">Сума угоди</div>
                    <div class="adm-oc-amount-main">${formatMoney(sumMain)}</div>
                    <div class="adm-oc-sublines">
                        <span>Виплата <b>${formatMoney(payout)}</b></span>
                        <span>Комісія <b>${safeNumber(order.percent, 0)}%</b></span>
                        <span>К-сть <b>${safeNumber(order.quantity, 1)}</b></span>
                    </div>
                </div>
                <div class="adm-oc-col adm-oc-col--status">
                    <span class="${pillClass}">${escapeHtml(getStatusLabel(order.status))}</span>
                    <span class="adm-oc-date">${order.date ? formatShortTime(order.date) : "—"}</span>
                </div>
            </div>
            <div class="adm-oc-linkrow">${linkBlock}</div>
            ${toolbar}
        </div>
    `;
}

function renderOrder(order, isAdmin = true) {
    let linkBlock = order.link && order.link !== "#"
        ? `<a class="order-link" href="${escapeHtml(order.link)}" target="_blank">🔗 Відкрити</a>`
        : `<span class="order-link disabled">Немає посилання</span>`;

    let chatButton = !order.finished
        ? `<button class="btn-soft" onclick="openOrderChat(${order.id}, '${isAdmin ? "admin" : "client"}')">💬 Чат</button>`
        : "";

    let actions = isAdmin ? formatAdminOrderActionsHtml(order, "legacy") : chatButton;

    return `
        <div class="order-card order-premium-card">
            <div class="order-premium-head">
                <div>
                    <div class="order-number">№${order.number}</div>
                    <h3>${escapeHtml(order.item || "Без названия")}</h3>
                    <p>${escapeHtml(order.tg || "не указан")} · ${order.registered ? "зарегистрирован" : "гость"}</p>
                </div>

                <div class="order-status ${getStatusClass(order)}">
                    ${getStatusLabel(order.status)}
                </div>
            </div>

            <div class="order-premium-money">
                <span>Виплата клієнту</span>
                <b>${formatMoney(order.result)}</b>
            </div>

            <div class="order-premium-grid">
                <div><span>Магазин</span><b>${escapeHtml(order.shop || "—")}</b></div>
                <div><span>Процент</span><b>${safeNumber(order.percent, 0)}%</b></div>
                <div><span>Количество</span><b>${safeNumber(order.quantity, 1)}</b></div>
                <div><span>Дата</span><b>${formatShortTime(order.date)}</b></div>
            </div>

            <div class="order-premium-footer">
                <div>
                    <span>Відділення</span>
                    <b>${escapeHtml(order.branch || "ещё не назначено")}</b>
                </div>
                ${linkBlock}
            </div>

            <div class="order-actions">${actions}</div>
        </div>
    `;
}

function changeStatus(id, status) {
    let order = getOrderById(id);
    if (!order) return;

    order.status = status;

    if (status === "подтверждено" && !order.branch) {
        let branch = findAvailableBranch();
        order.branch = branch ? branch.name : "Нет свободного отделения";
    }

    saveAll();
    renderAll();

    if (status === "подтверждено") showOrderTab("approved");
    if (status === "отклонено") showOrderTab("all");
    if (status === "ожидает оплаты") showOrderTab("payment");
}

function editOrder(id) {
    let order = getOrderById(id);
    if (!order) return;

    let newItem = prompt("Название товара:", order.item);
    let newPayout = prompt("Сумма выплаты:", order.result);
    let newBranch = prompt("Відділення:", order.branch);
    let newQuantity = prompt("Количество:", order.quantity);
    let newStatus = prompt("Статус:", order.status);

    if (newItem !== null && newItem.trim()) order.item = newItem.trim();
    if (newPayout !== null && newPayout !== "") order.result = safeNumber(newPayout, order.result);
    if (newBranch !== null) order.branch = newBranch.trim();
    if (newQuantity !== null && newQuantity !== "") order.quantity = safeNumber(newQuantity, order.quantity) || 1;
    if (newStatus !== null && newStatus.trim()) order.status = newStatus.trim();

    if (["успешно завершено", "неуспешно завершено", "завершено"].includes(order.status)) {
        order.finished = true;
        order.successful = order.status === "успешно завершено";
    }

    saveAll();
    renderAll();
}

function finishOrder(id, success) {
    let order = getOrderById(id);
    if (!order) return;

    if (!confirm(success ? "Завершить сделку успешно?" : "Отметить сделку как неуспешную?")) return;

    order.finished = true;
    order.successful = Boolean(success);
    order.status = success ? "успешно завершено" : "неуспешно завершено";

    saveAll();
    renderAll();
    showOrderTab("finished");
}

function deleteOrder(id) {
    if (!confirm("Видалити заявку?")) return;

    orders = orders.filter(order => Number(order.id) !== Number(id));
    chats = chats.filter(chat => Number(chat.orderId) !== Number(id));

    saveAll();
    renderAll();
}

// ===== ADMIN =====

function renderAdmin() {
    renderAdminProfile();
    renderAdminOrders();
    renderDatabase();
    renderUsers();
    renderStats();
    renderAdminPosts();
    renderChatList();
    admUpdateSidebarBadges();
    showAdminTab("dashboard");
}

function showAdminTab(tab) {
    if (tab !== "dashboard") admDestroyDashboardChart();

    document.querySelectorAll(".admin-tab").forEach(block => {
        block.style.display = "none";
    });

    let target = $("admin-" + tab);
    if (!target) return;
    target.style.display = "block";

    document.querySelectorAll(".adm-nav-btn").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-adm-tab") === tab);
    });

    if (tab === "dashboard") renderAdminDashboard();
    if (tab === "orders") showOrderTab("all");
    if (tab === "stats") renderStats();
    if (tab === "database") renderDatabase();
    if (tab === "users") renderUsers();
    if (tab === "posts") renderAdminPosts();
    if (tab === "chat") {
        renderChatList();
        if (activeAdminChatId) {
            if ($("admChatPlaceholder")) $("admChatPlaceholder").style.display = "none";
            if ($("admChatThread")) $("admChatThread").style.display = "flex";
            renderAdminChat();
        } else {
            if ($("admChatPlaceholder")) $("admChatPlaceholder").style.display = "flex";
            if ($("admChatThread")) $("admChatThread").style.display = "none";
        }
    }

    admUpdateSidebarBadges();
    applyLang();
}

function showOrderTab(tab) {
    ["all", "new", "approved", "payment", "finished"].forEach(name => {
        let box = $("orders-" + name);
        if (box) box.style.display = name === tab ? "block" : "none";
    });
}

function renderAdminOrders() {
    let allBox = $("orders-all");
    let newBox = $("orders-new");
    let approvedBox = $("orders-approved");
    let paymentBox = $("orders-payment");
    let finishedBox = $("orders-finished");
    if (!allBox || !newBox || !approvedBox || !paymentBox || !finishedBox) return;

    let sortDesc = (a, b) => Number(b.id) - Number(a.id);

    let allOrders = [...orders].sort(sortDesc);
    let newOrders = orders.filter(o => !o.finished && o.status === "на рассмотрении").sort(sortDesc);
    let approvedOrders = orders.filter(o => !o.finished && o.status === "подтверждено").sort(sortDesc);
    let paymentOrders = orders.filter(o => !o.finished && o.status === "ожидает оплаты").sort(sortDesc);
    let finishedOrders = orders.filter(o => o.finished).sort(sortDesc);

    let empty = msg => `<p class="adm-muted">${msg}</p>`;
    let mapCards = arr => (arr.length ? arr.map(o => renderAdminOrderCard(o)).join("") : empty("Немає заявок"));

    allBox.innerHTML = mapCards(allOrders);
    newBox.innerHTML = newOrders.length ? newOrders.map(o => renderAdminOrderCard(o)).join("") : empty("Немає заявок на розгляді");
    approvedBox.innerHTML = approvedOrders.length ? approvedOrders.map(o => renderAdminOrderCard(o)).join("") : empty("Немає заявок у роботі");
    paymentBox.innerHTML = paymentOrders.length ? paymentOrders.map(o => renderAdminOrderCard(o)).join("") : empty("Немає заявок в очікуванні оплати");
    finishedBox.innerHTML = finishedOrders.length ? finishedOrders.map(o => renderAdminOrderCard(o)).join("") : empty("Немає завершених угод");

    if ($("tab-all")) $("tab-all").innerText = `Усі (${allOrders.length})`;
    if ($("tab-new")) $("tab-new").innerText = `На розгляді (${newOrders.length})`;
    if ($("tab-approved")) $("tab-approved").innerText = `У роботі (${approvedOrders.length})`;
    if ($("tab-payment")) $("tab-payment").innerText = `Очікує оплати (${paymentOrders.length})`;
    if ($("tab-finished")) $("tab-finished").innerText = `Завершено (${finishedOrders.length})`;
}

function renderAdminProfile() {
    let box = $("adminProfileBox");
    if (!box) return;

    box.innerHTML = `
        <div class="adm-profile-chip">
            ${getAdminAvatar()}
            <div class="adm-profile-chip-text">
                <b>${escapeHtml(adminProfile.name)}</b>
                <span>${escapeHtml(adminProfile.username)}</span>
            </div>
        </div>
    `;
}

function admIsToday(iso) {
    if (!iso) return false;
    let d = new Date(iso);
    if (isNaN(d.getTime())) return false;
    let n = new Date();
    return d.toDateString() === n.toDateString();
}

function admIsYesterday(iso) {
    if (!iso) return false;
    let d = new Date(iso);
    if (isNaN(d.getTime())) return false;
    let n = new Date();
    n.setDate(n.getDate() - 1);
    return d.toDateString() === n.toDateString();
}

function admRelativeOrderTime(iso) {
    if (!iso) return "—";
    let d = new Date(iso);
    if (isNaN(d.getTime())) return "—";
    let diffMs = Date.now() - d.getTime();
    if (diffMs < 45000) return "сейчас";
    let m = Math.floor(diffMs / 60000);
    if (m < 60) return `${m} мин назад`;
    let h = Math.floor(m / 60);
    if (admIsToday(iso)) return `${h} ч назад`;
    return formatShortTime(iso);
}

function dashHourlyProfitCumulativeToday() {
    let perHour = new Array(24).fill(0);
    orders.forEach(o => {
        if (!admIsToday(o.date)) return;
        let d = new Date(o.date);
        if (isNaN(d.getTime())) return;
        let h = d.getHours();
        perHour[h] += orderFinanceProfit(o);
    });
    let cumulative = [];
    let s = 0;
    perHour.forEach(v => cumulative.push((s += v)));
    let labels = Array.from({ length: 24 }, (_, h) => `${String(h).padStart(2, "0")}:00`);
    return { labels, data: cumulative };
}

function admDashYesterdayPulse() {
    let ys = orders.filter(o => admIsYesterday(o.date));
    let cnt = ys.length;
    let profit = ys.reduce((s, o) => s + orderFinanceProfit(o), 0);
    let conv = cnt ? Math.round((ys.filter(o => o.finished).length / cnt) * 100) : 0;
    return { cnt, profit, conv };
}

function admDashMetrics() {
    let total = orders.length;
    let finished = orders.filter(o => o.finished).length;
    let inProgress = orders.filter(o => !o.finished).length;
    let profitTotal = orders.reduce((s, o) => s + orderFinanceProfit(o), 0);

    let todayOrders = orders.filter(o => admIsToday(o.date));
    let todayNew = todayOrders.length;
    let todayFinished = orders.filter(o => o.finished && admIsToday(o.date)).length;
    let todayOpen = orders.filter(o => !o.finished && admIsToday(o.date)).length;
    let todayProfit = todayOrders.reduce((s, o) => s + orderFinanceProfit(o), 0);

    let conversionToday = todayNew ? Math.round((todayFinished / todayNew) * 100) : 0;

    let succ = orders.filter(o => o.finished && o.successful === true).length;
    let rate = finished ? Math.round((succ / finished) * 100) : 0;

    let y = admDashYesterdayPulse();
    let trTodayOrders = admPctTrend(todayNew, y.cnt);
    let trTodayProfit = admPctTrend(todayProfit, y.profit);
    let trTodayConv = admPctTrend(conversionToday, y.conv);

    return {
        total,
        finished,
        inProgress,
        profitTotal,
        todayNew,
        todayFinished,
        todayOpen,
        todayProfit,
        conversionToday,
        rate,
        trTodayOrders,
        trTodayProfit,
        trTodayConv
    };
}

function admActiveChatThreads() {
    return orders.filter(o => !o.finished && chats.some(c => Number(c.orderId) === Number(o.id))).length;
}

function admUpdateSidebarBadges() {
    let bo = $("admBadgeOrders");
    let bc = $("admBadgeChats");
    if (!bo || !bc) return;

    let pend = orders.filter(o => !o.finished && o.status === "на рассмотрении").length;
    bo.textContent = pend;
    bo.style.display = pend ? "" : "none";

    let threads = admActiveChatThreads();
    bc.textContent = threads;
    bc.style.display = threads ? "" : "none";
}

function admSearchFilter(q) {
    q = (q || "").trim().toLowerCase();
    document.querySelectorAll("[data-adm-search-row]").forEach(row => {
        row.style.display = !q || row.textContent.toLowerCase().includes(q) ? "" : "none";
    });
}

function admDashPillClass(order) {
    if (order.finished) return "adm-pill adm-pill--done";
    if (order.status === "на рассмотрении") return "adm-pill adm-pill--review";
    if (order.status === "ожидает оплаты") return "adm-pill adm-pill--payment";
    if (order.status === "подтверждено") return "adm-pill adm-pill--progress";
    if (order.status === "отклонено") return "adm-pill adm-pill--bad";
    return "adm-pill adm-pill--wait";
}

function renderAdminDashboard() {
    admDestroyDashboardChart();

    let mount = $("admDashboardMount");
    if (!mount) return;

    let m = admDashMetrics();

    let recent = [...orders].sort((a, b) => Number(b.id) - Number(a.id)).slice(0, 10);
    let tableRows = recent.length
        ? recent
              .map(o => {
                  let amount = safeNumber(o.price, 0) * safeNumber(o.quantity, 1);
                  let fin =
                      typeof calculateFullFinance === "function"
                          ? calculateFullFinance(o)
                          : { feePercent: safeNumber(o.percent, 0), serviceFee: 0 };
                  return `
            <tr data-adm-search-row>
                <td><b class="adm-order-num-accent">#${escapeHtml(String(o.number))}</b></td>
                <td>${escapeHtml(o.shop || "—")}</td>
                <td><b>${formatMoney(amount)}</b></td>
                <td class="adm-td-muted">${fin.feePercent}% · ${formatMoney(fin.serviceFee)}</td>
                <td><span class="${admDashPillClass(o)}">${escapeHtml(getStatusLabel(o.status))}</span></td>
                <td class="adm-td-muted">${o.date ? admRelativeOrderTime(o.date) : "—"}</td>
            </tr>`;
              })
              .join("")
        : `<tr><td colspan="6" class="adm-td-empty">Заявок пока нет</td></tr>`;

    let topClients = getUsersList()
        .map(u => enrichUserStats(u))
        .sort((a, b) => b.totalSum - a.totalSum)
        .slice(0, 5);
    let clientRows = topClients.length
        ? topClients
              .map(u => {
                  let tgJs = JSON.stringify(normalizeTg(u.tg));
                  return `
            <div class="adm-client-row adm-client-row--compact" data-adm-search-row>
                <button type="button" class="adm-client-strip-btn" onclick="openUserFromAdmin(${tgJs})" aria-label="Профіль">
                    ${getAvatar(u.tg)}
                </button>
                <div class="adm-client-strip-mid">
                    <div class="adm-client-strip-name">${escapeHtml(u.name)}</div>
                    <div class="adm-client-strip-meta">${escapeHtml(u.tg)} · заявок: ${u.count}</div>
                </div>
                <div class="adm-client-strip-sum">${formatMoney(u.totalSum)}</div>
            </div>`;
              })
              .join("")
        : `<p class="adm-muted">Клиентов пока нет</p>`;

    let shopAgg = {};
    orders.forEach(o => {
        let k = String(o.shop || "").toLowerCase().trim() || "—";
        if (!shopAgg[k]) shopAgg[k] = { cnt: 0, profit: 0 };
        shopAgg[k].cnt++;
        shopAgg[k].profit += orderFinanceProfit(o);
    });

    let shopKeys = new Set([...Object.keys(shops || {}), ...Object.keys(shopAgg)]);
    let shopRowsSorted = [...shopKeys].sort(
        (a, b) => (shopAgg[b]?.profit || 0) - (shopAgg[a]?.profit || 0)
    );
    let dashShopHtml = shopRowsSorted.length
        ? `
        <div class="adm-table-wrap adm-dash-shop-wrap">
            <table class="adm-table adm-dash-shops-mini">
                <thead><tr><th>Магазин</th><th>Комісія</th><th>Заявок</th><th>Прибуток</th></tr></thead>
                <tbody>
                    ${shopRowsSorted.slice(0, 8).map(nameKey => {
                        let agg = shopAgg[nameKey] || { cnt: 0, profit: 0 };
                        let feeShow = typeof getShopFee === "function" ? getShopFee(nameKey) : 5;
                        return `
                    <tr data-adm-search-row>
                        <td><b>${escapeHtml(nameKey)}</b></td>
                        <td class="adm-td-muted">${feeShow}%</td>
                        <td>${agg.cnt}</td>
                        <td><b>${formatMoney(agg.profit)}</b></td>
                    </tr>`;
                    }).join("")}
                </tbody>
            </table>
            <button type="button" class="adm-dash-shop-more" onclick="showAdminTab('database')">+ Додати магазин</button>
        </div>`
        : `<span class="adm-muted">Нет данных</span>`;

    let activityItems = [];
    [...orders]
        .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))
        .slice(0, 14)
        .forEach(o => {
            let amount = safeNumber(o.price, 0) * safeNumber(o.quantity, 1);
            activityItems.push({
                t: o.date,
                icon: "📦",
                title: `Новая заявка #${escapeHtml(String(o.number))}`,
                sub: `${escapeHtml(o.shop || "магазин")} · ${formatMoney(amount)}`
            });
        });

    [...users].forEach(user => {
        if (!user || !user.created) return;
        activityItems.push({
            t: user.created,
            icon: "👤",
            title: `Регистрация клиента · ${escapeHtml(user.name || "без имени")}`,
            sub: `${escapeHtml(user.tg)}`
        });
    });

    posts.slice(-8).reverse().forEach(p => {
        activityItems.push({
            t: p.date || p.created || "",
            icon: "📢",
            title: `Лента · ${getPostTypeLabel(p.type || "news")}`,
            sub: escapeHtml((p.text || "").slice(0, 92))
        });
    });

    activityItems.sort((a, b) => new Date(b.t || 0) - new Date(a.t || 0));
    let activityHtml = activityItems.slice(0, 12).length
        ? activityItems
              .slice(0, 12)
              .map(
                  it => `
            <div class="adm-act-row adm-act-row--timeline" data-adm-search-row>
                <span class="adm-act-time">${it.t ? formatShortTime(it.t) : "—"}</span>
                <span class="adm-act-ico">${it.icon}</span>
                <div><div class="adm-act-title">${it.title}</div><small>${it.sub}</small></div>
            </div>`
              )
              .join("")
        : `<p class="adm-muted">Событий пока нет</p>`;

    mount.innerHTML = `
        <div class="adm-dash-head">
            <div>
                <h1 class="adm-dash-title">Ласкаво просимо, ${escapeHtml(adminProfile.name)}</h1>
                <p class="adm-dash-sub">Огляд заявок та операцій сервісу за сьогодні</p>
            </div>
        </div>

        <div class="adm-kpi-grid adm-kpi-grid--hero">
            <div class="adm-kpi adm-kpi--blue">
                <div class="adm-kpi-ico"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg></div>
                <div class="adm-kpi-val">${m.total}</div>
                <div class="adm-kpi-label">Усього заявок</div>
                <div class="adm-kpi-delta adm-kpi-delta-glow">+${m.todayNew} за сьогодні</div>
            </div>
            <div class="adm-kpi adm-kpi--green">
                <div class="adm-kpi-ico"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div>
                <div class="adm-kpi-val">${m.finished}</div>
                <div class="adm-kpi-label">Завершено</div>
                <div class="adm-kpi-delta adm-kpi-delta-glow">+${m.todayFinished} за сьогодні</div>
            </div>
            <div class="adm-kpi adm-kpi--purple">
                <div class="adm-kpi-ico"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
                <div class="adm-kpi-val">${m.inProgress}</div>
                <div class="adm-kpi-label">У роботі</div>
                <div class="adm-kpi-delta adm-kpi-delta-glow">+${m.todayOpen} за сьогодні</div>
            </div>
            <div class="adm-kpi adm-kpi--orange">
                <div class="adm-kpi-ico"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div>
                <div class="adm-kpi-val">${formatMoney(m.profitTotal)}</div>
                <div class="adm-kpi-label">Загальний прибуток сервісу</div>
                <div class="adm-kpi-delta adm-kpi-delta-glow">+${formatMoney(m.todayProfit)} за сьогодні</div>
            </div>
        </div>

        <div class="adm-dash-grid">
            <div class="adm-card adm-card--hero adm-card--table adm-dash-focus">
                <div class="adm-card-head">
                    <h2 class="adm-card-title-main">Нові заявки</h2>
                    <button type="button" class="adm-link-btn" onclick="showAdminTab('orders')">Усі заявки</button>
                    <p class="adm-card-head-note">Свіжі заявки: сума · комісія сервісу · статус</p>
                </div>
                <div class="adm-table-wrap">
                    <table class="adm-table adm-dash-table adm-dash-new-orders">
                        <thead><tr><th>ID</th><th>Магазин</th><th>Сумма</th><th>Комісія</th><th>Статус</th><th>Время</th></tr></thead>
                        <tbody>${tableRows}</tbody>
                    </table>
                </div>
            </div>

            <div class="adm-card-stack adm-dash-side">
                <div class="adm-card adm-quick adm-card--compact">
                    <div class="adm-card-head"><h2 class="adm-card-title-secondary">Швидкі дії</h2></div>
                    <button type="button" class="adm-qbtn adm-qbtn--blue" onclick="openScreen('guest-order'); showToast('Нова заявка без реєстрації')">+ Нова заявка</button>
                    <button type="button" class="adm-qbtn adm-qbtn--green" onclick="showAdminTab('database'); addShopRow();">+ Додати магазин</button>
                    <button type="button" class="adm-qbtn adm-qbtn--purple" onclick="openScreen('home'); showToast('Клієнт може зареєструватися з головної сторінки')">+ Додати клієнта</button>
                    <button type="button" class="adm-qbtn adm-qbtn--orange" onclick="showAdminTab('posts'); showToast('Створіть пост — тип «Акція» для промо')">+ Створити промокод</button>
                </div>

                <div class="adm-card adm-mini-chart-card adm-card--compact">
                    <div class="adm-card-head"><h2 class="adm-card-title-secondary">Статистика сьогодні</h2><p class="adm-card-head-note">Накопичений прибуток сервісу по годинах (сьогодні)</p></div>
                    <div class="adm-spark adm-dash-today-chart-wrap">
                        <canvas id="admDashTodayProfit" height="132"></canvas>
                    </div>
                    <div class="adm-mini-metrics">
                        <div class="adm-mini-metric-cell"><span>Заявки</span><b>${m.todayNew}</b>${admTrendSpan(m.trTodayOrders)}</div>
                        <div class="adm-mini-metric-cell"><span>Прибуток</span><b>${formatMoney(m.todayProfit)}</b>${admTrendSpan(m.trTodayProfit)}</div>
                        <div class="adm-mini-metric-cell"><span>Конверсія</span><b>${m.conversionToday}%</b>${admTrendSpan(m.trTodayConv)}</div>
                    </div>
                </div>
            </div>
        </div>

        <div class="adm-dash-bottom">
            <div class="adm-card adm-card--compact">
                <div class="adm-card-head"><h2 class="adm-card-title-secondary">Клієнти</h2><button type="button" class="adm-link-btn" onclick="showAdminTab('users')">Усі</button></div>
                <div class="adm-dash-scrollbox adm-client-list adm-client-list--strip">${clientRows}</div>
            </div>

            <div class="adm-card adm-card--compact">
                <div class="adm-card-head"><h2 class="adm-card-title-secondary">Магазины</h2></div>
                ${dashShopHtml}
            </div>

            <div class="adm-card adm-card--compact">
                <div class="adm-card-head"><h2 class="adm-card-title-secondary">Недавняя активность</h2></div>
                <div class="adm-dash-scrollbox adm-activity">${activityHtml}</div>
            </div>
        </div>
    `;

    scheduleDashboardTodayChart();

    let q = ($("admSearch") && $("admSearch").value) || "";
    if (q) admSearchFilter(q);
}

function saveAdminProfile() {
    let name = $("adminName")?.value.trim();
    let username = $("adminUsername")?.value.trim();
    let schedule = $("adminSchedule")?.value.trim();
    let bio = $("adminBio")?.value.trim();
    let file = $("adminAvatar")?.files[0];

    if (name) adminProfile.name = name;
    if (username) adminProfile.username = normalizeTg(username);
    if (schedule) adminProfile.schedule = schedule;
    if (bio) adminProfile.bio = bio;

    function finishSave() {
        saveAll();
        renderAdminProfile();
        showToast("Профіль админа сохранён");
    }

    if (file) {
        resizeImageFile(file, 600, 0.75).then(img => {
            adminProfile.avatar = img;
            finishSave();
        });
    } else {
        finishSave();
    }
}

// ===== DATABASE =====

function addShopRow() {
    let name = prompt("Название магазина:");
    if (!name || !name.trim()) return;
    let percent = prompt("Процент:");
    if (percent === null || percent === "") return;
    shops[name.trim().toLowerCase()] = safeNumber(percent, 0);
    saveAll();
    renderDatabase();
    showToast("Магазин добавлен");
}

function updateShop(oldName) {
    let nameInput = $(`shop-name-${oldName}`);
    let percentInput = $(`shop-percent-${oldName}`);
    if (!nameInput || !percentInput) return;

    let newName = nameInput.value.trim().toLowerCase();
    let newPercent = safeNumber(percentInput.value, 0);
    if (!newName) {
        showToast("Название магазина не может быть пустым");
        return;
    }

    delete shops[oldName];
    shops[newName] = newPercent;
    saveAll();
    renderDatabase();
    showToast("Магазин обновлён");
}

function deleteShop(name) {
    if (!confirm("Видалити магазин?")) return;
    delete shops[name];
    saveAll();
    renderDatabase();
    showToast("Магазин удалён");
}

function addBranchRow() {
    let name = prompt("Название отделения:");
    if (!name || !name.trim()) return;
    let address = prompt("Адреса / отримувач:");
    if (!address || !address.trim()) return;
    let limit = prompt("Ліміт заявок:", "100");

    branches.push({
        id: Date.now(),
        name: name.trim(),
        address: address.trim(),
        limit: safeNumber(limit, 100) || 100
    });

    saveAll();
    renderDatabase();
    showToast("Відділення добавлено");
}

function updateBranch(id) {
    let branch = branches.find(b => Number(b.id) === Number(id));
    if (!branch) return;

    let nameInput = $(`branch-name-${id}`);
    let addressInput = $(`branch-address-${id}`);
    let limitInput = $(`branch-limit-${id}`);
    if (!nameInput || !addressInput || !limitInput) return;

    let newName = nameInput.value.trim();
    let newAddress = addressInput.value.trim();
    let newLimit = safeNumber(limitInput.value, 100);

    if (!newName || !newAddress || !newLimit) {
        showToast("Заповніть відділення, адресу та ліміт");
        return;
    }

    orders.forEach(order => {
        if (order.branch === branch.name) order.branch = newName;
    });

    branch.name = newName;
    branch.address = newAddress;
    branch.limit = newLimit;

    saveAll();
    renderDatabase();
    renderAdminOrders();
    showToast("Відділення обновлено");
}

function deleteBranch(id) {
    if (!confirm("Видалити отделение?")) return;
    branches = branches.filter(b => Number(b.id) !== Number(id));
    saveAll();
    renderDatabase();
    showToast("Відділення удалено");
}

function getBranchLoad(name) {
    return orders.filter(o => o.branch === name && !o.finished).length;
}

function findAvailableBranch() {
    for (let branch of branches) {
        if (getBranchLoad(branch.name) < Number(branch.limit)) return branch;
    }
    return null;
}

function renderDatabase() {
    let shopsBox = $("shopsTable");
    let branchesBox = $("branchesTable");
    if (!shopsBox || !branchesBox) return;

    let shopRows = Object.entries(shops).map(([name, percent]) => `
        <tr>
            <td><input class="adm-db-input" value="${escapeHtml(name)}" id="shop-name-${escapeHtml(name)}"></td>
            <td><input class="adm-db-input" type="number" value="${percent}" id="shop-percent-${escapeHtml(name)}"></td>
            <td class="adm-db-actions">
                <button type="button" class="adm-db-btn" onclick="updateShop('${escapeHtml(name)}')">Зберегти</button>
                <button type="button" class="adm-db-btn danger" onclick="deleteShop('${escapeHtml(name)}')">Видалити</button>
            </td>
        </tr>
    `).join("");

    shopsBox.innerHTML = `
        <section class="adm-db-section">
            <header class="adm-db-section-head">
                <h3>Магазины и комиссии</h3>
                <p>Доля сервиса по каждому магазину. Используется при расчётах в заявках.</p>
                <button type="button" class="adm-db-add" onclick="addShopRow()">+ Додати магазин</button>
            </header>
            <div class="adm-table-wrap adm-db-table-wrap">
                <table class="adm-table adm-db-table">
                    <thead><tr><th>Магазин</th><th>Комісія, %</th><th>Дії</th></tr></thead>
                    <tbody>${shopRows || `<tr><td colspan="3" class="adm-td-empty">Магазинов пока нет</td></tr>`}</tbody>
                </table>
            </div>
        </section>
    `;

    let branchRows = branches.map(branch => `
        <tr>
            <td><input class="adm-db-input" value="${escapeHtml(branch.name)}" id="branch-name-${branch.id}"></td>
            <td><input class="adm-db-input" value="${escapeHtml(branch.address)}" id="branch-address-${branch.id}"></td>
            <td><input class="adm-db-input" type="number" value="${branch.limit}" id="branch-limit-${branch.id}"></td>
            <td><span class="adm-db-load">${getBranchLoad(branch.name)}/${branch.limit}</span></td>
            <td class="adm-db-actions">
                <button type="button" class="adm-db-btn" onclick="updateBranch(${branch.id})">Зберегти</button>
                <button type="button" class="adm-db-btn danger" onclick="deleteBranch(${branch.id})">Видалити</button>
            </td>
        </tr>
    `).join("");

    branchesBox.innerHTML = `
        <section class="adm-db-section adm-db-section--spaced">
            <header class="adm-db-section-head">
                <h3>Отделения и лимиты</h3>
                <p>Куда направляются заявки после подтверждения. Ліміт — максимум активных заявок на точку.</p>
                <button type="button" class="adm-db-add" onclick="addBranchRow()">+ Добавить отделение</button>
            </header>
            <div class="adm-table-wrap adm-db-table-wrap">
                <table class="adm-table adm-db-table">
                    <thead><tr><th>Відділення</th><th>Адреса / отримувач</th><th>Ліміт</th><th>Завантаження</th><th>Дії</th></tr></thead>
                    <tbody>${branchRows || `<tr><td colspan="5" class="adm-td-empty">Отделений пока нет</td></tr>`}</tbody>
                </table>
            </div>
        </section>
    `;
}

// ===== STATS / PROFILE =====

function getClientStats(tg) {
    let myOrders = orders.filter(o => o.tg === tg);
    let active = myOrders.filter(o => !o.finished).length;
    let finished = myOrders.filter(o => o.finished).length;
    let success = myOrders.filter(o => o.successful === true).length;
    let failed = Math.max(finished - success, 0);
    let totalPayout = myOrders.reduce((sum, o) => sum + safeNumber(o.result, 0), 0);
    let successPercent = finished ? Math.round((success / finished) * 100) : 100;
    let stage = getUserStage(success);

    return {
        active,
        finished,
        success,
        failed,
        totalPayout,
        successPercent,
        level: stage.name,
        nextLevel: stage.next || "MAX"
    };
}

function getUserStage(success) {
    if (success >= 50) return { name: "👑 Elite", next: null, min: 50 };
    if (success >= 20) return { name: "🔥 Pro", next: 50, min: 20 };
    if (success >= 5) return { name: "⚡ Runner", next: 20, min: 5 };
    return { name: "🧊 New", next: 5, min: 0 };
}

function renderStageBlockByStats(stats) {
    let success = stats.success || 0;
    let failed = stats.failed || 0;
    let stage = getUserStage(success);
    let progress = stage.next ? Math.min(((success - stage.min) / (stage.next - stage.min)) * 100, 100) : 100;
    let total = success + failed;
    let successPercent = total ? Math.round((success / total) * 100) : 100;

    return `
        <div class="stage-card">
            <h3>Stage</h3>
            <div class="stage-title">${stage.name}</div>

            <div class="stage-progress">
                <div class="stage-bar"><div style="width:${progress}%"></div></div>
                <span>${success}/${stage.next || "MAX"}</span>
            </div>

            <div class="stage-list">
                <div class="${success >= 0 ? "active" : ""}">🧊 New · старт</div>
                <div class="${success >= 5 ? "active" : ""}">⚡ Runner · от 5 сделок</div>
                <div class="${success >= 20 ? "active" : ""}">🔥 Pro · от 20 сделок</div>
                <div class="${success >= 50 ? "active" : ""}">👑 Elite · от 50 сделок</div>
            </div>

            <div class="stage-success">
                <span>${t("successRate")}</span>
                <div class="success-bar">
                    <div class="green" style="width:${successPercent}%"></div>
                    <div class="red" style="width:${100 - successPercent}%"></div>
                </div>
                <b>${successPercent}%</b>
            </div>
        </div>
    `;
}

function renderClientProfile() {
    let tg = currentClientTg;
    if (!tg) return;

    let user = getUserByTg(tg);
    let status = getOnlineStatus(tg);
    let stats = getClientStats(tg);
    let lastOrders = orders.filter(o => o.tg === tg).slice(-3).reverse();
    let profileBox = $("clientProfileBox");
    if (!profileBox) return;

    profileBox.innerHTML = `
        <div class="final-client-profile">
            <div class="final-client-header">
                <div>${getAvatar(tg, "large")}</div>

                <div>
                    <h2>${escapeHtml(getClientName(tg))}</h2>
                    <p>${escapeHtml(tg)}</p>
                    <p>${status.dot}${status.text}</p>
                    <p>${user && user.bio ? escapeHtml(user.bio) : "Описание профиля отсутствует"}</p>
                    <div class="client-rank-badge">${stats.level}</div>
                </div>

                <div class="final-client-actions">
                    <button onclick="openEditProfile()">⚙️ Редагувати</button>
                    <button onclick="openClientChats()">💬 Мої чати</button>
                    <button onclick="openScreen('home')">📢 Стрічка</button>
                    <button onclick="logoutClient()">🚪 Вийти</button>
                </div>
            </div>

            <div class="final-client-stats">
                <div><b>${stats.active}</b><span>Активные заявки</span></div>
                <div><b>${stats.finished}</b><span>Завершённые</span></div>
                <div><b>${stats.success}</b><span>Успешные</span></div>
                <div><b>${stats.successPercent}%</b><span>Успех</span></div>
                <div><b>${formatMoney(stats.totalPayout)}</b><span>Выплаты</span></div>
            </div>

            <div class="final-client-grid">
                <div class="final-client-block">
                    ${renderStageBlockByStats(stats)}
                    <h3>🏪 Доступные магазины</h3>
                    <div class="final-shop-list">
                        ${Object.entries(shops).map(([name, percent]) => `
                            <div><b>${escapeHtml(name)}</b><span>${percent}%</span></div>
                        `).join("")}
                    </div>
                </div>

                <div class="final-client-block">
                    <h3>📦 Последние заявки</h3>
                    ${lastOrders.length ? lastOrders.map(o => renderOrder(o, false)).join("") : "<p>Заявок пока нет</p>"}
                </div>
            </div>

            <div id="clientProfileDynamicBox" class="final-client-block" style="display:none;"></div>
        </div>
    `;

    if ($("clientActiveOrders")) $("clientActiveOrders").innerHTML = "";
    if ($("clientFinishedOrders")) $("clientFinishedOrders").innerHTML = "";
}

function getMonthKey(dateStr) {
    let d = new Date(dateStr);
    if (isNaN(d)) return "unknown";
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function getMonthLabel(monthKey) {
    if (monthKey === "all") return "За весь час";
    if (monthKey === "unknown") return "Без даты";
    let [year, month] = monthKey.split("-");
    return `${month}.${year}`;
}

function getAvailableMonths() {
    let months = [...new Set(orders.map(o => getMonthKey(o.date)))];
    months = months.filter(m => m !== "unknown").sort().reverse();
    return ["all", ...months];
}

let __admStatsCharts = [];

function admDestroyStatsCharts() {
    __admStatsCharts.forEach(c => {
        try {
            c.destroy();
        } catch (_) {}
    });
    __admStatsCharts = [];
}

let __admDashTodayChart = null;

function admDestroyDashboardChart() {
    try {
        if (__admDashTodayChart) __admDashTodayChart.destroy();
    } catch (_) {}
    __admDashTodayChart = null;
}

function scheduleDashboardTodayChart() {
    requestAnimationFrame(() => {
        requestAnimationFrame(() => admInitDashboardTodayChart());
    });
}

function admInitDashboardTodayChart() {
    if (typeof Chart === "undefined") return;
    admDestroyDashboardChart();
    let el = $("admDashTodayProfit");
    if (!el || !el.getContext) return;

    let { labels, data } = dashHourlyProfitCumulativeToday();

    let ctx = el.getContext("2d");
    if (!ctx) return;

    let padBottom = Math.max(el.clientHeight || 132, 132);
    let fillGradient = ctx.createLinearGradient(0, 0, 0, padBottom);
    fillGradient.addColorStop(0, "rgba(56, 189, 248, 0.32)");
    fillGradient.addColorStop(1, "rgba(56, 189, 248, 0)");

    try {
        __admDashTodayChart = new Chart(ctx, {
            type: "line",
            data: {
                labels,
                datasets: [
                    {
                        label: "Прибуток",
                        data,
                        borderColor: "#38bdf8",
                        backgroundColor: fillGradient,
                        borderWidth: 2.5,
                        tension: 0.4,
                        fill: true,
                        pointRadius: 0,
                        pointHoverRadius: 5,
                        pointBackgroundColor: "#38bdf8",
                        pointBorderColor: "#0b1220"
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 1000, easing: "easeOutQuart" },
                interaction: { intersect: false, mode: "index" },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: ctx0 => {
                                let y = ctx0.parsed && typeof ctx0.parsed.y === "number" ? ctx0.parsed.y : ctx0.raw;
                                return formatMoney(y);
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { color: "rgba(148,163,184,0.06)" },
                        ticks: { color: "#64748b", maxRotation: 0, autoSkip: true, maxTicksLimit: 12 }
                    },
                    y: {
                        beginAtZero: true,
                        grid: { color: "rgba(148,163,184,0.1)" },
                        ticks: {
                            color: "#64748b",
                            callback: v =>
                                `${v >= 1000 ? (v / 1000).toFixed(v % 1000 === 0 ? 0 : 1) + "k" : Number(v).toFixed(0)}€`
                        }
                    }
                }
            }
        });
    } catch (err) {
        console.error("admInitDashboardTodayChart", err);
        return;
    }

    requestAnimationFrame(() => {
        try {
            __admDashTodayChart?.resize();
        } catch (_) {}
    });
}

function formatRuDateFromIso(iso) {
    if (!iso) return "—";
    let d = new Date(iso);
    if (isNaN(d.getTime())) return "—";
    return `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}.${d.getFullYear()}`;
}

function orderFinanceProfit(o) {
    try {
        if (typeof calculateFullFinance !== "function") return 0;
        return safeNumber(calculateFullFinance(o).adminProfit, 0);
    } catch (_) {
        return 0;
    }
}

function prevCalendarMonthKey(mk) {
    if (!mk || mk === "unknown") return null;
    let [y0, mo0] = mk.split("-").map(Number);
    let d = new Date(y0, mo0 - 2, 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function filterOrdersMonth(mk) {
    if (!mk || mk === "all") return orders;
    return orders.filter(o => getMonthKey(o.date) === mk);
}

function filterOrdersRollingEndDay(endExclusive, spanDays) {
    let msDay = 86400000;
    let start = endExclusive - spanDays * msDay;
    return orders.filter(o => {
        let t = new Date(o.date).getTime();
        return !isNaN(t) && t >= start && t < endExclusive;
    });
}

function admPctTrend(curr, prev) {
    if (!prev || prev <= 0) return curr > 0 ? 100 : curr < 0 ? -100 : 0;
    return Math.round(((curr - prev) / prev) * 100);
}

function admTrendSpan(delta) {
    if (delta > 0)
        return `<span class="adm-trend adm-trend--up"><span class="adm-trend-ico">▲</span> ${delta}%</span>`;
    if (delta < 0)
        return `<span class="adm-trend adm-trend--down"><span class="adm-trend-ico">▼</span> ${Math.abs(delta)}%</span>`;
    return `<span class="adm-trend adm-trend-flat">— 0%</span>`;
}

function countNewRegsInMonth(monthKey) {
    if (monthKey === "all") {
        let cutoff = Date.now() - 30 * 86400000;
        return users.filter(u => u.created && new Date(u.created).getTime() >= cutoff).length;
    }
    let [yy, mm] = monthKey.split("-").map(Number);
    let s = new Date(yy, mm - 1, 1).getTime();
    let e = new Date(yy, mm, 0, 23, 59, 59).getTime();
    return users.filter(u => {
        if (!u.created) return false;
        let t = new Date(u.created).getTime();
        return t >= s && t <= e;
    }).length;
}

function countNewRegsPrevWindow(monthKey) {
    if (monthKey === "all") {
        let end = Date.now() - 30 * 86400000;
        let start = end - 30 * 86400000;
        return users.filter(u => {
            if (!u.created) return false;
            let t = new Date(u.created).getTime();
            return t >= start && t < end;
        }).length;
    }
    let pm = prevCalendarMonthKey(monthKey);
    return pm ? countNewRegsInMonth(pm) : 0;
}

function statsMetricsFromOrders(orderList) {
    let total = orderList.length;
    let finished = orderList.filter(o => o.finished).length;
    let inWork = orderList.filter(
        o => !o.finished && (o.status === "подтверждено" || o.status === "ожидает оплаты")
    ).length;
    let payoutTotal = orderList.reduce((s, o) => s + safeNumber(o.result, 0), 0);
    let adminProfitTotal = orderList.reduce((s, o) => s + orderFinanceProfit(o), 0);
    let conversion = total ? Math.round((finished / total) * 100) : 0;
    let turnover = orderList.reduce((s, o) => s + safeNumber(o.price, 0) * safeNumber(o.quantity, 1), 0);
    let avgCheck = total ? turnover / total : 0;
    let avgProfitPerFinished = finished ? adminProfitTotal / finished : 0;
    return {
        total,
        finished,
        inWork,
        payoutTotal,
        adminProfitTotal,
        conversion,
        avgCheck,
        avgProfitPerFinished
    };
}

function statsLineBuckets(selectedMonth, orderList) {
    if (selectedMonth !== "all") {
        let [yy, mm] = selectedMonth.split("-").map(Number);
        let lastD = new Date(yy, mm, 0).getDate();
        let labels = [];
        let vals = [];
        for (let day = 1; day <= lastD; day++) {
            labels.push(`${day}.${String(mm).padStart(2, "0")}`);
            let dayProfit = orderList.reduce((sum, o) => {
                let d = new Date(o.date);
                if (!isNaN(d.getTime()) && d.getFullYear() === yy && d.getMonth() === mm - 1 && d.getDate() === day) {
                    return sum + orderFinanceProfit(o);
                }
                return sum;
            }, 0);
            vals.push(dayProfit);
        }
        let acc = 0;
        let cumulative = vals.map(v => (acc += v));
        return { labels, vals, cumulative };
    }
    let byMonthVal = {};
    orderList.forEach(o => {
        let mk = getMonthKey(o.date);
        if (mk === "unknown") return;
        byMonthVal[mk] = (byMonthVal[mk] || 0) + orderFinanceProfit(o);
    });
    let keys = Object.keys(byMonthVal).sort();
    keys = keys.slice(-12);
    if (!keys.length) keys.push(getMonthKey(new Date().toISOString()));
    let vals = keys.map(k => byMonthVal[k] || 0);
    let labels = keys.map(k => getMonthLabel(k));
    let s = 0;
    let cumulative = vals.map(v => (s += v));
    return { labels, vals, cumulative };
}

function statsDonutSlices(orderList) {
    let by = {};
    orderList.forEach(o => {
        let k = (o.shop || "—").toLowerCase();
        by[k] = (by[k] || 0) + orderFinanceProfit(o);
    });
    let ent = Object.entries(by).sort((a, b) => b[1] - a[1]);
    return ent.slice(0, 8);
}

function admInitStatsCharts(lineLabels, lineData, donutSlices) {
    if (typeof Chart === "undefined") return;
    let pal = ["#3b82f6", "#2563eb", "#8b5cf6", "#f59e0b", "#eab308", "#06b6d4", "#ec4899", "#64748b"];
    let lineEl = $("admStatsProfitLine");
    if (
        lineEl &&
        Array.isArray(lineLabels) &&
        lineLabels.length &&
        Array.isArray(lineData) &&
        lineData.length === lineLabels.length
    ) {
        let lc = new Chart(lineEl.getContext("2d"), {
            type: "line",
            data: {
                labels: lineLabels,
                datasets: [
                    {
                        label: "Прибуток",
                        data: lineData,
                        borderColor: "#38bdf8",
                        backgroundColor: "rgba(56, 189, 248, 0.14)",
                        borderWidth: 3,
                        tension: 0.42,
                        fill: true,
                        pointRadius: 2,
                        pointHoverRadius: 6,
                        pointBackgroundColor: "#38bdf8",
                        pointBorderColor: "#0c1222"
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 900, easing: "easeOutQuart" },
                interaction: { intersect: false, mode: "index" },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: x => `${formatMoney(x.parsed.y)}`
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { color: "rgba(148,163,184,0.08)" },
                        ticks: { color: "#94a3b8", maxRotation: 0, autoSkip: true, maxTicksLimit: 14 }
                    },
                    y: {
                        grid: { color: "rgba(148,163,184,0.12)" },
                        ticks: {
                            color: "#94a3b8",
                            callback: v => `${v >= 1000 ? (v / 1000).toFixed(v % 1000 === 0 ? 0 : 1) + "k" : v}€`
                        },
                        beginAtZero: true
                    }
                }
            }
        });
        __admStatsCharts.push(lc);
    }

    let dEl = $("admStatsShopDonut");
    if (dEl && donutSlices.length) {
        let totPie = donutSlices.reduce((sum, [, v]) => sum + v, 0);
        let dc = new Chart(dEl.getContext("2d"), {
            type: "doughnut",
            data: {
                labels: donutSlices.map(([n]) => n),
                datasets: [
                    {
                        data: donutSlices.map(([, v]) => v),
                        backgroundColor: donutSlices.map((_, i) => pal[i % pal.length]),
                        borderWidth: 0,
                        hoverOffset: 10
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 900, easing: "easeOutQuart" },
                cutout: "70%",
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: ctx => {
                                let v = ctx.raw;
                                let pct = totPie ? Math.round((v / totPie) * 100) : 0;
                                return `${ctx.label}: ${pct}% (${formatMoney(v)})`;
                            }
                        }
                    }
                }
            }
        });
        __admStatsCharts.push(dc);
    }

    requestAnimationFrame(() => {
        __admStatsCharts.forEach(c => {
            try {
                c.resize();
            } catch (_) {}
        });
    });
}

function renderStats(selectedMonth = "all") {
    admDestroyStatsCharts();
    let box = $("statsBox");
    if (!box) return;

    let monthsOpt = getAvailableMonths();
    let filtered = filterOrdersMonth(selectedMonth);
    let prevList = [];
    if (selectedMonth === "all") {
        prevList = filterOrdersRollingEndDay(Date.now() - 30 * 86400000, 30);
    } else {
        let pm = prevCalendarMonthKey(selectedMonth);
        if (pm) prevList = filterOrdersMonth(pm);
    }

    let cur = statsMetricsFromOrders(filtered);
    let prv = statsMetricsFromOrders(prevList);

    let newRegs = countNewRegsInMonth(selectedMonth);
    let newRegsPrev = countNewRegsPrevWindow(selectedMonth);

    let line = statsLineBuckets(selectedMonth, filtered);
    let linePlot = selectedMonth !== "all" ? line.cumulative : line.vals;

    let donutSlices = statsDonutSlices(filtered);
    let donutPieTotal = donutSlices.reduce((s, [, v]) => s + v, 0);
    let donutPal = ["#3b82f6", "#2563eb", "#8b5cf6", "#f59e0b", "#eab308", "#06b6d4", "#ec4899", "#64748b"];
    let donutLeg =
        donutSlices.length === 0
            ? `<p class="adm-muted">Немає даних по магазинах</p>`
            : donutSlices
                  .map(([name, val], i) => {
                      let pct = donutPieTotal ? Math.round((val / donutPieTotal) * 100) : 0;
                      let c = donutPal[i % donutPal.length];
                      return `<div class="adm-stats-leg"><span class="adm-dot" style="background:${c}"></span>${escapeHtml(
                          name
                      )}<span class="adm-stats-leg-pct">${pct}%</span><b>${formatMoney(val)}</b></div>`;
                  })
                  .join("");

    let activeClientsCur = [...new Set(filtered.map(o => o.tg).filter(Boolean))].length;
    let activeClientsPrev = [...new Set(prevList.map(o => o.tg).filter(Boolean))].length;

    box.innerHTML = `
        <div class="adm-stats-inner-toolbar">
            <select class="admin-month-filter adm-stats-select-main" id="admStatsMonthSelect" onchange="renderStats(this.value)">
                ${monthsOpt
                    .map(
                        mk =>
                            `<option value="${mk}" ${mk === selectedMonth ? "selected" : ""}>${escapeHtml(getMonthLabel(mk))}</option>`
                    )
                    .join("")}
            </select>
        </div>

        <div class="adm-stats-kpi5">
            <div class="adm-stat-mini">
                <span>Усього заявок</span><b>${cur.total}</b>${admTrendSpan(admPctTrend(cur.total, prv.total))}
            </div>
            <div class="adm-stat-mini">
                <span>Завершено</span><b>${cur.finished}</b>${admTrendSpan(admPctTrend(cur.finished, prv.finished))}
            </div>
            <div class="adm-stat-mini">
                <span>У роботі</span><b>${cur.inWork}</b>${admTrendSpan(admPctTrend(cur.inWork, prv.inWork))}
            </div>
            <div class="adm-stat-mini">
                <span>Загальний прибуток</span><b>${formatMoney(cur.adminProfitTotal)}</b>${admTrendSpan(
        admPctTrend(cur.adminProfitTotal, prv.adminProfitTotal)
    )}
            </div>
            <div class="adm-stat-mini">
                <span>Конверсія</span><b>${cur.conversion}%</b>${admTrendSpan(admPctTrend(cur.conversion, prv.conversion))}
            </div>
        </div>

        <div class="adm-stats-mid">
            <div class="adm-card adm-stats-chart-card--live">
                <div class="adm-stats-card-head">
                    <div>
                        <h2 class="adm-stats-card-title">Прибуток</h2>
                        <p class="adm-stats-card-note">Накопичений прибуток · ${escapeHtml(getMonthLabel(selectedMonth))}</p>
                    </div>
                    <span class="adm-stats-pill">Живий графік</span>
                </div>
                <div class="adm-stats-chart-frame adm-stats-canvas-holder">
                    <canvas id="admStatsProfitLine"></canvas>
                </div>
            </div>
            <div class="adm-card adm-stats-donut-card--live">
                <div class="adm-stats-card-head">
                    <div>
                        <h2 class="adm-stats-card-title">По магазинах</h2>
                        <p class="adm-stats-card-note">Прибуток сервісу по точках</p>
                    </div>
                    <span class="adm-stats-pill alt">Зріз</span>
                </div>
                <div class="adm-donut-live">
                    <div class="adm-donut-live-inner">
                        <canvas id="admStatsShopDonut"></canvas>
                        <div class="adm-donut-sum-overlay">
                            <b>${donutSlices.length ? formatMoney(donutPieTotal) : "—"}</b>
                            <small>прибуток</small>
                        </div>
                    </div>
                    <div class="adm-stats-donut-legend">${donutLeg}</div>
                </div>
            </div>
        </div>

        <div class="adm-stats-service-profit-bar">
            <span>Прибуток сервісу за період</span>
            <b>${formatMoney(cur.adminProfitTotal)}</b>
        </div>

        <div class="adm-stats-kpi4">
            <div class="adm-stat-mini">
                <span>Середній чек</span><b>${formatMoney(cur.avgCheck)}</b>${admTrendSpan(
        admPctTrend(cur.avgCheck, prv.avgCheck)
    )}
            </div>
            <div class="adm-stat-mini">
                <span>Середній прибуток із заявки</span><b>${formatMoney(cur.avgProfitPerFinished)}</b>${admTrendSpan(
        admPctTrend(cur.avgProfitPerFinished, prv.avgProfitPerFinished)
    )}
            </div>
            <div class="adm-stat-mini">
                <span>Активні клієнти</span><b>${activeClientsCur}</b>${admTrendSpan(
        admPctTrend(activeClientsCur, activeClientsPrev)
    )}
            </div>
            <div class="adm-stat-mini">
                <span>Нові клієнти</span><b>${newRegs}</b>${admTrendSpan(admPctTrend(newRegs, newRegsPrev))}
            </div>
        </div>

        <details class="adm-stats-more">
            <summary>Зведення по виплатах</summary>
            <div class="stats-grid adm-stats-legacy-grid">
                <div class="stat-card">Сума виплат клієнтам<br><b>${formatMoney(cur.payoutTotal)}</b></div>
                <div class="stat-card">Заявок у вибірці<br><b>${cur.total}</b></div>
            </div>
        </details>
    `;

    queueMicrotask(() => admInitStatsCharts(line.labels, linePlot, donutSlices));
}

// ===== USERS =====

function getUsersList() {
    let map = {};

    users.forEach(user => {
        map[user.tg] = {
            tg: user.tg,
            name: user.name || "Користувач",
            avatar: user.avatar || "",
            bio: user.bio || "",
            registered: true,
            online: Boolean(user.online),
            lastSeen: user.lastSeen || "",
            created: user.created || "",
            count: 0
        };
    });

    orders.forEach(order => {
        if (!map[order.tg]) {
            map[order.tg] = {
                tg: order.tg,
                name: "Гість",
                avatar: "",
                bio: "",
                registered: false,
                online: false,
                lastSeen: "",
                created: "",
                count: 0
            };
        }
        map[order.tg].count++;
    });

    return Object.values(map);
}

function enrichUserStats(user) {
    let mine = orders.filter(o => normalizeTg(o.tg) === normalizeTg(user.tg));
    let totalSum = mine.reduce((s, o) => s + safeNumber(o.price, 0) * safeNumber(o.quantity, 1), 0);
    let profit = mine.reduce((s, o) => s + orderFinanceProfit(o), 0);
    let dates = mine.map(o => o.date).filter(Boolean).sort();
    let regDate =
        user.created && !isNaN(new Date(user.created).getTime())
            ? formatRuDateFromIso(user.created)
            : "—";
    return {
        ...user,
        totalSum,
        profit,
        regDate,
        since: dates[0] ? formatShortTime(dates[0]) : "—"
    };
}

window.__admUsersPage = 1;

function admUsersGo(page) {
    window.__admUsersPage = Math.max(1, page);
    renderUsers();
}

function admInviteClientStub() {
    showToast("Клієнти додаються через реєстрацію на сайті");
}

function renderUsers() {
    let box = $("usersTable");
    if (!box) return;

    let raw = getUsersList()
        .map(enrichUserStats)
        .sort((a, b) => b.totalSum - a.totalSum || b.count - a.count);
    let q = (($("admUsersSearch") && $("admUsersSearch").value) || "").trim().toLowerCase();
    let list = q
        ? raw.filter(u => `${u.name} ${u.tg}`.toLowerCase().includes(q))
        : raw;

    let toolbarHtml = `
        <div class="adm-users-toolbar">
            <div class="adm-users-search">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <input type="search" id="admUsersSearch" class="adm-users-search-input" placeholder="Пошук клієнтів…" value="${escapeHtml(q)}" oninput="window.__admUsersPage=1; renderUsers()">
            </div>
            <select class="adm-users-filter" onchange="showToast('Фільтри скоро')">
                <option>Фільтри ▾</option>
            </select>
            <button type="button" class="adm-btn-primary" onclick="admInviteClientStub()">Додати клієнта</button>
        </div>`;

    if (!raw.length) {
        box.innerHTML = `${toolbarHtml}<p class="adm-muted">Клієнтів поки немає</p>`;
        return;
    }

    if (!list.length) {
        box.innerHTML = `${toolbarHtml}<p class="adm-muted">За запитом нікого не знайдено</p>`;
        return;
    }

    let pageSize = 8;
    let page = window.__admUsersPage || 1;
    let pages = Math.max(1, Math.ceil(list.length / pageSize));
    if (page > pages) page = pages;
    window.__admUsersPage = page;

    let slice = list.slice((page - 1) * pageSize, page * pageSize);

    let pageNums = "";
    let maxBtns = 8;
    let start = Math.max(1, page - 3);
    let end = Math.min(pages, start + maxBtns - 1);
    start = Math.max(1, end - maxBtns + 1);
    for (let n = start; n <= end; n++) {
        pageNums += `<button type="button" class="${n === page ? "is-active" : ""}" onclick="admUsersGo(${n})">${n}</button>`;
    }
    let pagHtml = `<div class="adm-pagination">
            <button type="button" class="adm-pagination-arrow" ${page <= 1 ? "disabled" : ""} onclick="admUsersGo(${page - 1})">‹</button>
            ${pageNums}
            <button type="button" class="adm-pagination-arrow" ${page >= pages ? "disabled" : ""} onclick="admUsersGo(${page + 1})">›</button>
        </div>`;

    let tbody = slice
        .map(u => {
            let tgJs = JSON.stringify(normalizeTg(u.tg));
            let statusLbl = u.registered
                ? `<span class="adm-user-status adm-user-status--ok">Активний</span>`
                : `<span class="adm-user-status adm-user-status--guest">Гість</span>`;
            return `
            <tr data-adm-search-row>
                <td>
                    <div class="adm-user-cell">
                        ${getAvatar(u.tg)}
                        <div><b>${escapeHtml(u.name)}</b></div>
                    </div>
                </td>
                <td class="adm-td-muted">${escapeHtml(u.tg)}</td>
                <td>${u.count}</td>
                <td>${formatMoney(u.totalSum)}</td>
                <td><b>${formatMoney(u.profit)}</b></td>
                <td>${statusLbl}</td>
                <td class="adm-td-muted">${escapeHtml(u.regDate)}</td>
                <td class="adm-users-actions-cell">
                    <button type="button" class="adm-mini-btn" onclick='openUserFromAdmin(${tgJs})'>Профіль</button>
                </td>
            </tr>`;
        })
        .join("");

    box.innerHTML = `
        ${toolbarHtml}
        <div class="adm-table-wrap adm-users-wrap">
            <table class="adm-table adm-users-data-table">
                <thead><tr>
                    <th>Клієнт</th>
                    <th>Telegram</th>
                    <th>Заявок</th>
                    <th>Сума замовлень</th>
                    <th>Прибуток</th>
                    <th>Статус</th>
                    <th>Дата реєстрації</th>
                    <th></th>
                </tr></thead>
                <tbody>${tbody}</tbody>
            </table>
        </div>
        ${pagHtml}
    `;
}

function openUserFromAdmin(tg) {
    currentClientTg = normalizeTg(tg);
    openScreen("profile");
    renderClientProfile();
}

function openUserChatsFromAdmin(tg) {
    showAdminTab("chat");
    renderChatList(normalizeTg(tg));
}

function openClientChats() {
    let box = $("clientProfileDynamicBox");
    if (!box) return;

    box.style.display = "block";
    let myOrders = orders.filter(o => o.tg === currentClientTg && !o.finished);

    box.innerHTML = `
        <h3>💬 Мої чати</h3>
        ${myOrders.length ? myOrders.map(order => `
            <div class="chat-item" onclick="openOrderChat(${order.id}, 'client')">
                ${getAdminAvatar()}
                <div class="chat-preview">
                    <b>${escapeHtml(adminProfile.name)}</b><br>
                    Заявка №${order.number} — ${escapeHtml(order.item)}<br>
                    <small>Відкрити чат</small>
                </div>
            </div>
        `).join("") : "<p>Активних чатів поки немає</p>"}
    `;
}

// ===== FEED / PUBLIC SHOPS =====

function renderStories() {
    let box = $("storiesBar");
    if (!box) return;

    let stories = [
        { icon: "🔥", title: "Актуально", filter: "promo" },
        { icon: "📦", title: "Результаты", filter: "result" },
        { icon: "📢", title: "Новости", filter: "news" },
        { icon: "🏪", title: "Магазины", action: "shops" },
        { icon: "⚡", title: "Заявка", action: "order" }
    ];

    box.innerHTML = stories.map(story => `
        <div class="story-item" onclick="openStory('${story.filter || ""}', '${story.action || ""}')">
            <div class="story-circle"><div class="story-inner">${story.icon}</div></div>
            <small>${story.title}</small>
        </div>
    `).join("");
}

function openStory(filter, action) {
    if (action === "order") {
        openScreen("guest-order");
        return;
    }

    if (action === "shops") {
        publicFeedMode = "shops";
        showPublicShops();
        return;
    }

    if (filter) {
        publicFeedMode = "posts";
        currentFeedFilter = filter;
        renderFeed();
    }
}

function showPublicShops() {
    let box = $("feedBox");
    if (!box) return;

    renderHomeSidebar();
    renderStories();

    box.innerHTML = `
        <div class="public-shops-box">
            <h2>${t("publicShopsTitle")}</h2>
            <p>${t("publicShopsDesc")}</p>
            <div class="public-shops-grid">
                ${Object.entries(shops).map(([name, percent]) => `
                    <div class="public-shop-card">
                        <b>${escapeHtml(name)}</b>
                        <span>${percent}%</span>
                    </div>
                `).join("")}
            </div>
        </div>
    `;
}

function getPostTypeLabel(type) {
    if (type === "promo") return t("promo");
    if (type === "result") return t("results");
    return t("news");
}

function setFeedFilter(type) {
    publicFeedMode = "posts";
    currentFeedFilter = type;
    renderFeed();
}

function goAdminTab(tab) {
    openScreen("admin");
    setTimeout(() => showAdminTab(tab), 50);
}

function goCreatePost() {
    openScreen("admin");
    setTimeout(() => showAdminTab("posts"), 60);
}

function homeQuickWithdraw() {
    if (currentClientTg) {
        openScreen("profile");
        return;
    }
    showToast(t("loginShort"));
    openScreen("login");
}

function formatMoneyUah(n) {
    let v = Math.round(safeNumber(n, 0));
    return (
        new Intl.NumberFormat("uk-UA", { maximumFractionDigits: 0 }).format(v) + "₴"
    );
}

function getFeedFilterCounts() {
    let pub = posts.filter(p => !p.draft);
    return {
        all: pub.length,
        news: pub.filter(p => p.type === "news").length,
        promo: pub.filter(p => p.type === "promo").length,
        result: pub.filter(p => p.type === "result").length
    };
}

function updateFeedFilterCounts() {
    let c = getFeedFilterCounts();
    ["all", "news", "promo", "result"].forEach(k => {
        let el = $("feed-count-" + k);
        if (el) el.textContent = c[k];
    });
}

function getDashboardOrderStats() {
    let total = orders.length;
    let done = orders.filter(o => o.finished && o.successful !== false).length;
    let sum = orders.reduce((a, o) => a + safeNumber(o.result || o.payout, 0), 0);
    let shopEntries = Object.entries(shops || {});
    let avgPct = shopEntries.length
        ? shopEntries.reduce((a, [, p]) => a + safeNumber(p, 0), 0) / shopEntries.length / 100
        : 0;
    return { total, done, sum, avgPct };
}

function getClientBalanceUah(tg) {
    if (!tg) return 0;
    return orders
        .filter(o => normalizeTg(o.tg) === normalizeTg(tg))
        .reduce((s, o) => s + safeNumber(o.result || o.payout, 0), 0);
}

function extractPromoRange(text) {
    if (!text) return { body: "", range: "" };
    let m = String(text).match(/(\d{2}\.\d{2}\.\d{4})\s*[–-]\s*(\d{2}\.\d{2}\.\d{4})/);
    if (!m) return { body: text, range: "" };
    let body = String(text)
        .replace(m[0], "")
        .replace(/^\s*\n+/, "")
        .trim();
    return { body, range: m[1] + " – " + m[2] };
}

function splitPostLeadBody(text) {
    let parts = String(text || "").split(/\n\n+/);
    if (parts.length < 2) return { lead: text || "", body: "" };
    return { lead: parts[0], body: parts.slice(1).join("\n\n") };
}

function feedAuthorInitials(name) {
    let s = String(name || "?").trim();
    if (!s) return "?";
    let parts = s.split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return s.slice(0, 2).toUpperCase();
}

function openFeedThread(postId) {
    let d = $("ft-" + postId);
    if (d) {
        d.open = true;
        let inp = $("comment-" + postId);
        if (inp) setTimeout(() => inp.focus(), 250);
    }
}

function getPostAuthorDisplay(post) {
    if (post.type === "result") return t("feedAuthorManager");
    if (post.type === "promo") return t("feedAuthorSupport");
    return adminProfile.name || "Yetti Admin";
}

function renderHomeSidebar() {
    let nav = $("homeSidebarNav");
    let userBox = $("homeSidebarUser");
    if (!nav || !userBox) return;

    let nOrders = orders.length;
    let nChats = chats.length;

    let iDash =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>';
    let iFeed =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>';
    let iOrd =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>';
    let iUsers =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>';
    let iDb =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';
    let iChat =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
    let iStat =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>';
    let iFin =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>';
    let iSet =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';

    nav.innerHTML = `
        <button type="button" class="home-nav-item" data-home-nav="dash" onclick="goAdminTab('dashboard')"><span class="home-nav-ico">${iDash}</span><span>${escapeHtml(t("adminDashboard"))}</span></button>
        <button type="button" class="home-nav-item home-nav-item--active" data-home-nav="feed" onclick="openScreen('home')"><span class="home-nav-ico">${iFeed}</span><span>${escapeHtml(t("feedScreenTitle"))}</span></button>
        <button type="button" class="home-nav-item" data-home-nav="orders" onclick="goAdminTab('orders')"><span class="home-nav-ico">${iOrd}</span><span>${escapeHtml(t("adminOrders"))}</span>${nOrders ? `<span class="home-nav-badge home-nav-badge--green">${nOrders}</span>` : ""}</button>
        <button type="button" class="home-nav-item" data-home-nav="users" onclick="goAdminTab('users')"><span class="home-nav-ico">${iUsers}</span><span>${escapeHtml(t("adminUsers"))}</span></button>
        <button type="button" class="home-nav-item" data-home-nav="database" onclick="goAdminTab('database')"><span class="home-nav-ico">${iDb}</span><span>${escapeHtml(t("adminDatabase"))}</span></button>
        <button type="button" class="home-nav-item" data-home-nav="chat" onclick="goAdminTab('chat')"><span class="home-nav-ico">${iChat}</span><span>${escapeHtml(t("adminChats"))}</span>${nChats ? `<span class="home-nav-badge home-nav-badge--blue">${nChats}</span>` : ""}</button>
        <button type="button" class="home-nav-item" data-home-nav="stats" onclick="goAdminTab('stats')"><span class="home-nav-ico">${iStat}</span><span>${escapeHtml(t("adminStats"))}</span></button>
        <button type="button" class="home-nav-item" data-home-nav="staff" onclick="goAdminTab('staff')"><span class="home-nav-ico">${iUsers}</span><span>${escapeHtml(t("adminStaff"))}</span></button>
        <button type="button" class="home-nav-item" data-home-nav="finance" onclick="goAdminTab('stats')"><span class="home-nav-ico">${iFin}</span><span>${escapeHtml(t("sidebarNavFinance"))}</span></button>
        <button type="button" class="home-nav-item" data-home-nav="admset" onclick="goAdminTab('settings')"><span class="home-nav-ico">${iSet}</span><span>${escapeHtml(t("adminSettings"))}</span></button>
    `;

    if (!currentClientTg) {
        userBox.innerHTML = `
            <div class="home-user home-user--guest">
                <button type="button" class="home-user-btn primary" onclick="openScreen('login')">${escapeHtml(t("loginShort"))}</button>
                <button type="button" class="home-user-btn" onclick="openScreen('register')">${escapeHtml(t("registerShort"))}</button>
                <button type="button" class="home-user-ghost" onclick="openScreen('guest-order')">${escapeHtml(t("createOrderNoReg"))}</button>
            </div>`;
        return;
    }

    let status = getOnlineStatus(currentClientTg);
    let bal = formatMoneyUah(getClientBalanceUah(currentClientTg));

    userBox.innerHTML = `
        <div class="home-user home-user--logged">
            ${getAvatar(currentClientTg)}
            <div class="home-user-meta">
                <div class="home-user-name">${escapeHtml(getClientName(currentClientTg))}</div>
                <div class="home-user-role">${escapeHtml(t("sidebarRoleClient"))}</div>
                <div class="home-user-bal">${escapeHtml(bal)}</div>
                <div class="home-user-status">${status.dot}${escapeHtml(status.text)}</div>
                <div class="home-user-links">
                    <button type="button" class="home-user-mini" onclick="openScreen('profile')">${escapeHtml(t("profileShort"))}</button>
                    <button type="button" class="home-user-mini muted" onclick="openScreen('guest-check')">${escapeHtml(t("checkOrder"))}</button>
                    <button type="button" class="home-user-mini muted" onclick="logoutClient()">${escapeHtml(t("logout"))}</button>
                </div>
            </div>
        </div>`;
}

function renderHomeWidgets() {
    let box = $("homeWidgets");
    if (!box) return;

    let st = getDashboardOrderStats();
    let fmtNum = n =>
        new Intl.NumberFormat("uk-UA", { maximumFractionDigits: 0 }).format(
            Math.round(safeNumber(n, 0))
        );

    let entries = Object.entries(shops || {}).sort((a, b) => safeNumber(b[1], 0) - safeNumber(a[1], 0));
    let maxPct = Math.max(...entries.map(([, p]) => safeNumber(p, 0)), 1);

    let shopBars = entries.slice(0, 6).map(([name, pct]) => {
        let p = safeNumber(pct, 0);
        let w = Math.round((p / maxPct) * 100);
        return `
            <div class="hw-store-row">
                <span class="hw-store-name">${escapeHtml(name)}</span>
                <div class="hw-store-track" aria-hidden="true"><span class="hw-store-fill" style="width:${w}%"></span></div>
                <span class="hw-store-pct">${p}%</span>
            </div>`;
    }).join("");

    let xpCur = 875;
    let xpMax = 1000;
    let xpPct = Math.round((xpCur / xpMax) * 100);

    box.innerHTML = `
        <div class="hw-kpi-grid card">
            <div class="hw-kpi">
                <span class="hw-kpi-label">${escapeHtml(t("widgetStatOrders"))}</span>
                <div class="hw-kpi-value">${st.total}</div>
                <span class="hw-kpi-delta delta-pos">+12%</span>
            </div>
            <div class="hw-kpi">
                <span class="hw-kpi-label">${escapeHtml(t("widgetStatDeals"))}</span>
                <div class="hw-kpi-value">${st.done}</div>
                <span class="hw-kpi-delta delta-pos">+8%</span>
            </div>
            <div class="hw-kpi">
                <span class="hw-kpi-label">${escapeHtml(t("widgetStatPayout"))}</span>
                <div class="hw-kpi-value hw-kpi-value--sm">${fmtNum(st.sum)}₴</div>
                <span class="hw-kpi-delta delta-pos">+18%</span>
            </div>
            <div class="hw-kpi">
                <span class="hw-kpi-label">${escapeHtml(t("widgetStatAvg"))}</span>
                <div class="hw-kpi-value">${(st.avgPct * 100).toFixed(1)}%</div>
                <span class="hw-kpi-delta delta-pos">+0.3%</span>
            </div>
        </div>

        <div class="hw-level card">
            <div class="hw-level-head">
                <span>${escapeHtml(t("widgetLevelTitle"))}</span>
                <strong>${escapeHtml(t("widgetLevelName"))}</strong>
            </div>
            <div class="hw-level-bar" aria-hidden="true"><span class="hw-level-fill" style="width:${xpPct}%"></span></div>
            <div class="hw-level-meta">${xpCur} / ${xpMax} XP</div>
        </div>

        <div class="hw-stores card">
            <h3 class="hw-stores-title">${escapeHtml(t("widgetTopStoresShort"))}</h3>
            <p class="hw-stores-hint">${escapeHtml(t("shopsCommissionHint"))}</p>
            <div class="hw-stores-list">${shopBars || `<p class="hw-muted">${escapeHtml(t("noPosts"))}</p>`}</div>
        </div>

        <div class="hw-quick card">
            <h3 class="hw-quick-title">${escapeHtml(t("widgetQuickActions"))}</h3>
            <div class="hw-quick-grid">
                <button type="button" class="hw-q hw-q--green" onclick="openScreen('guest-order')">
                    <span class="hw-q-ico">＋</span><span>${escapeHtml(t("quickActOrder"))}</span>
                </button>
                <button type="button" class="hw-q hw-q--teal" onclick="openScreen('guest-check')">
                    <span class="hw-q-ico">🔎</span><span>${escapeHtml(t("quickActCheck"))}</span>
                </button>
                <button type="button" class="hw-q hw-q--purple" onclick="homeQuickWithdraw()">
                    <span class="hw-q-ico">💸</span><span>${escapeHtml(t("quickActWithdraw"))}</span>
                </button>
                <button type="button" class="hw-q hw-q--blue" onclick="goAdminTab('chat')">
                    <span class="hw-q-ico">💬</span><span>${escapeHtml(t("quickActManager"))}</span>
                </button>
            </div>
        </div>

        <div class="hw-card hw-card--notice card">
            <p class="hw-notice-text">${escapeHtml(currentClientTg ? t("widgetsLoggedHint") : t("widgetsGuestFooter"))}</p>
            ${currentClientTg ? "" : `<button type="button" class="hw-notice-btn" onclick="openScreen('login')">${escapeHtml(t("loginShort"))}</button>`}
        </div>
    `;
}

function guestNeedLogin(kind) {
    showToast(kind === "comment" ? t("loginToComment") : t("loginToLike"));
    openScreen("login");
}

function renderFeed() {
    let box = $("feedBox");
    if (!box) return;

    renderHomeSidebar();
    renderStories();
    renderHomeWidgets();
    updateFeedFilterCounts();

    let gb = $("feedGuestBadge");
    let gsub = $("feedGuestSub");
    if (gb) gb.style.display = currentClientTg ? "none" : "inline-flex";
    if (gsub) gsub.hidden = Boolean(currentClientTg);

    if (publicFeedMode === "shops") {
        showPublicShops();
        return;
    }

    ["all", "news", "promo", "result"].forEach(type => {
        let btn = $("feed-filter-" + type);
        if (btn) btn.classList.toggle("active-filter", currentFeedFilter === type);
    });

    let filtered = posts.filter(
        post => !post.draft && (currentFeedFilter === "all" || post.type === currentFeedFilter)
    );

    filtered.sort((a, b) => {
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;
        return Number(b.id) - Number(a.id);
    });

    if (!filtered.length) {
        box.innerHTML = `
            <div class="feed-empty">
                <h3>${t("noPosts")}</h3>
                <p>${t("noPostsDesc")}</p>
            </div>
        `;
        return;
    }

    box.innerHTML = filtered.map(post => renderPost(post, false)).join("");
}

// ===== POSTS =====

function renderPost(post, isAdmin = false) {
    let userKey = currentClientTg;
    let liked = Boolean(userKey && post.likedBy && post.likedBy.includes(userKey));
    let likeCount = Array.isArray(post.likedBy) ? post.likedBy.filter(x => x && x !== "guest").length : 0;
    let views = safeNumber(post.views, 0);
    let nComments = (post.comments || []).length;

    let likeBtn = currentClientTg
        ? `<button type="button" class="feed-post-like" onclick="toggleLike(${post.id})">${liked ? "❤️" : "🤍"} ${likeCount}</button>`
        : `<button type="button" class="feed-post-like feed-post-like--guest" onclick="guestNeedLogin('like')">
                <span>${liked ? "❤️" : "🤍"} ${likeCount}</span>
                <span class="feed-post-lock" title="${escapeHtml(t("loginToLike"))}">🔒</span>
            </button>`;

    let author = getPostAuthorDisplay(post);
    let initials = feedAuthorInitials(author);
    let typeLabel = getPostTypeLabel(post.type);
    let imgs = Array.isArray(post.images) ? post.images : [];

    let pinHtml = post.pinned ? `<div class="feed-post-pin" aria-label="pinned">📌</div>` : "";

    let imgClick = src => `onclick='openImageModal(${JSON.stringify(String(src))})'`;

    let extraGrid =
        imgs.length > 1
            ? `<div class="feed-post-grid">
                ${imgs
                    .slice(1)
                    .map(
                        src => `
                    <button type="button" class="feed-post-cell" ${imgClick(src)}>
                        <img src="${escapeHtml(src)}" alt="">
                    </button>`
                    )
                    .join("")}
               </div>`
            : "";

    let bodyHtml = "";

    if (post.type === "promo") {
        let pr = extractPromoRange(post.text);
        let promoRangeHtml = pr.range
            ? `<div class="feed-promo-range">${escapeHtml(pr.range)}</div>`
            : "";
        let txt = pr.body || post.text;
        bodyHtml = `
            ${promoRangeHtml}
            <div class="feed-post-text">${escapeHtml(txt)}</div>
            ${
                imgs.length
                    ? `<div class="feed-post-banner feed-post-banner--sm"><button type="button" class="feed-post-banner-inner" ${imgClick(imgs[0])}><img src="${escapeHtml(imgs[0])}" alt=""></button></div>${extraGrid}`
                    : ""
            }`;
    } else if (post.type === "result" && imgs.length > 0) {
        let sp = splitPostLeadBody(post.text);
        bodyHtml = `
            <div class="feed-post-split">
                <div class="feed-post-split-text">
                    <p class="feed-post-lead">${escapeHtml(sp.lead)}</p>
                    ${sp.body ? `<div class="feed-post-bodytxt">${escapeHtml(sp.body)}</div>` : ""}
                </div>
                <button type="button" class="feed-post-split-media" ${imgClick(imgs[0])}>
                    <img src="${escapeHtml(imgs[0])}" alt="">
                </button>
            </div>
            ${extraGrid}`;
    } else if (post.type === "news" && imgs.length > 0) {
        bodyHtml = `
            <div class="feed-post-banner"><button type="button" class="feed-post-banner-inner" ${imgClick(imgs[0])}><img src="${escapeHtml(imgs[0])}" alt=""></button></div>
            <div class="feed-post-text">${escapeHtml(post.text)}</div>
            ${extraGrid}`;
    } else {
        bodyHtml = `<div class="feed-post-text">${escapeHtml(post.text)}</div>`;
        if (imgs.length) {
            bodyHtml += `
                <div class="feed-post-grid">
                    ${imgs
                        .map(
                            src => `
                        <button type="button" class="feed-post-cell" ${imgClick(src)}>
                            <img src="${escapeHtml(src)}" alt="">
                        </button>`
                        )
                        .join("")}
                </div>`;
        }
    }

    return `
        <article class="feed-post feed-post--${post.type} ${post.pinned ? "is-pinned" : ""} ${!currentClientTg ? "is-guest" : ""}">
            ${pinHtml}
            <header class="feed-post-head">
                <div class="feed-post-author">
                    <span class="feed-post-avatar">${escapeHtml(initials)}</span>
                    <div>
                        <div class="feed-post-author-name">${escapeHtml(author)}</div>
                        <time class="feed-post-time">${formatShortTime(post.date)}</time>
                    </div>
                </div>
                <span class="feed-post-badge feed-post-badge--${post.type}">${escapeHtml(typeLabel)}</span>
            </header>
            ${bodyHtml}
            <footer class="feed-post-foot">
                <div class="feed-post-metrics">
                    <span>❤️ ${likeCount}</span>
                    <span>💬 ${nComments}</span>
                    <span>👁 ${views}</span>
                </div>
                <div class="feed-post-foot-actions">
                    ${likeBtn}
                    <button type="button" class="feed-post-comment-btn" onclick="openFeedThread(${post.id})">${escapeHtml(t("commentVerb"))}</button>
                </div>
            </footer>
            <details class="feed-thread" id="ft-${post.id}">
                <summary class="feed-thread-summary"><span>💬</span> ${nComments}</summary>
                <div class="comment-box feed-comment-box">
                    ${renderComments(post)}
                    ${
                        currentClientTg
                            ? `
                        <div class="comment-form">
                            <input id="comment-${post.id}" placeholder="${escapeHtml(t("commentPlaceholder"))}">
                            <button type="button" onclick="addComment(${post.id})">${escapeHtml(t("sendComment"))}</button>
                        </div>`
                            : `<div class="comment-locked comment-locked--guest">
                        <span class="comment-lock-ico" aria-hidden="true">🔒</span>
                        <span>${escapeHtml(t("loginToComment"))}</span>
                        <button type="button" class="btn-link-inline" onclick="guestNeedLogin('comment')">${escapeHtml(t("loginShort"))}</button>
                    </div>`
                    }
                </div>
            </details>
        </article>
    `;
}

function renderComments(post) {
    if (!post.comments || post.comments.length === 0) {
        return `<p class="comment-locked">Комментариев пока нет</p>`;
    }

    return post.comments.map(comment => {
        let replies = Array.isArray(comment.replies) ? comment.replies : [];
        return `
            <div class="comment-row">
                <b>${escapeHtml(comment.name || comment.tg)}</b>: ${escapeHtml(comment.text)}<br>
                <small class="short-time">${formatShortTime(comment.date)}</small>
                ${currentClientTg ? `<br><button class="comment-reply-btn" onclick="replyToComment(${post.id}, ${comment.id})">Ответить</button>` : ""}
                ${replies.map(reply => `
                    <div class="reply-box">
                        <b>${escapeHtml(reply.name || reply.tg)}</b><br>
                        ${escapeHtml(reply.text)}<br>
                        <small class="short-time">${formatShortTime(reply.date)}</small>
                    </div>
                `).join("")}
            </div>
        `;
    }).join("");
}

function createPost() {
    let text = $("postText")?.value.trim();
    let type = $("postType")?.value || "news";
    let files = Array.from($("postImage")?.files || []);
    let btn = $("publishPostBtn");

    setMessage("postPublishResult", "");

    if (!text && !files.length) {
        setMessage("postPublishResult", "Добавьте текст или фото", true);
        showToast("Добавьте текст или фото");
        return;
    }

    if (btn) {
        btn.disabled = true;
        btn.textContent = "Публикуется...";
    }

    Promise.all(files.map(file => resizeImageFile(file, 900, 0.72))).then(images => {
        posts.unshift({
            id: Date.now(),
            text,
            type,
            images,
            pinned: false,
            likedBy: [],
            comments: [],
            date: new Date().toISOString(),
            draft: false,
            views: 0
        });

        saveAll();
        clearInputs(["postText", "postImage"]);
        setMessage("postPublishResult", "Пост опубликован");
        showToast("Пост опубликован");

        if (btn) {
            btn.disabled = false;
            btn.textContent = "Опубликовать пост";
        }

        publicFeedMode = "posts";
        renderFeed();
        renderAdminPosts();
    });
}

function toggleLike(postId) {
    if (!currentClientTg) {
        guestNeedLogin("like");
        return;
    }

    let post = posts.find(p => Number(p.id) === Number(postId));
    if (!post) return;
    if (!Array.isArray(post.likedBy)) post.likedBy = [];

    post.likedBy = post.likedBy.filter(x => x && x !== "guest");

    let userKey = currentClientTg;
    if (post.likedBy.includes(userKey)) {
        post.likedBy = post.likedBy.filter(x => x !== userKey);
    } else {
        post.likedBy.push(userKey);
    }

    saveAll();
    renderFeed();
    renderAdminPosts();
}

function addComment(postId) {
    if (!currentClientTg) {
        showToast("Коментарі доступні тільки після входу");
        return;
    }

    let post = posts.find(p => Number(p.id) === Number(postId));
    let input = $("comment-" + postId);
    if (!post || !input) return;

    let text = input.value.trim();
    if (!text) return;

    let user = getUserByTg(currentClientTg);
    if (!Array.isArray(post.comments)) post.comments = [];

    post.comments.push({
        id: Date.now(),
        tg: currentClientTg,
        name: user ? user.name : currentClientTg,
        text,
        replies: [],
        date: new Date().toISOString()
    });

    input.value = "";
    saveAll();
    renderFeed();
    renderAdminPosts();
}

function replyToComment(postId, commentId) {
    if (!currentClientTg) {
        showToast("Відповіді доступні тільки після входу");
        return;
    }

    let text = prompt("Ответ на комментарий:");
    if (!text || !text.trim()) return;

    let post = posts.find(p => Number(p.id) === Number(postId));
    if (!post || !Array.isArray(post.comments)) return;

    let comment = post.comments.find(c => Number(c.id) === Number(commentId));
    if (!comment) return;
    if (!Array.isArray(comment.replies)) comment.replies = [];

    let user = getUserByTg(currentClientTg);

    comment.replies.push({
        id: Date.now(),
        tg: currentClientTg,
        name: user ? user.name : currentClientTg,
        text: text.trim(),
        date: new Date().toISOString()
    });

    saveAll();
    renderFeed();
    renderAdminPosts();
}

function editPost(postId) {
    let post = posts.find(p => Number(p.id) === Number(postId));
    if (!post) return;

    let text = prompt("Текст поста:", post.text);
    if (text === null) return;

    let type = prompt("Тип поста: news / promo / result", post.type);
    if (type && ["news", "promo", "result"].includes(type.trim())) post.type = type.trim();
    post.text = text.trim();

    saveAll();
    renderFeed();
    renderAdminPosts();
}

function togglePinPost(postId) {
    let post = posts.find(p => Number(p.id) === Number(postId));
    if (!post) return;
    post.pinned = !post.pinned;
    saveAll();
    renderFeed();
    renderAdminPosts();
}

function deletePost(postId) {
    if (!confirm("Видалити пост?")) return;
    posts = posts.filter(p => Number(p.id) !== Number(postId));
    saveAll();
    renderFeed();
    renderAdminPosts();
    showToast("Пост видалено");
}

function deleteSelectedPosts() {
    let checked = document.querySelectorAll(".post-check:checked");
    if (!checked.length) {
        setMessage("postPublishResult", "Оберіть пости", true);
        return;
    }

    if (!confirm(`Видалити выбранные посты: ${checked.length}?`)) return;
    let ids = Array.from(checked).map(x => Number(x.value));
    posts = posts.filter(p => !ids.includes(Number(p.id)));
    saveAll();
    renderFeed();
    renderAdminPosts();
    setMessage("postPublishResult", "Пости видалено");
}

function showPostAdminStats(postId) {
    let p = posts.find(x => Number(x.id) === Number(postId));
    if (!p) return;
    let likes = (p.likedBy || []).length;
    let comments = (p.comments || []).length;
    let views = Number(p.views || 0);
    showToast(`Лайки: ${likes} · Коментарі: ${comments} · Перегляди: ${views}`);
}

function renderAdminFeedCommentsStrip(post) {
    let list = post.comments || [];
    let n = list.length;
    if (!n) {
        return `<section class="adm-feed-comments-adm"><div class="adm-feed-comments-head">Коментарі</div><p class="adm-muted adm-feed-comments-empty">Пока нет комментариев</p></section>`;
    }
    let items = list
        .slice(0, 25)
        .map(
            c => `
        <div class="adm-feed-comment-item">
            <div class="adm-feed-comment-meta"><b>${escapeHtml(c.name || c.tg)}</b><span>${c.date ? formatShortTime(c.date) : ""}</span></div>
            <p>${escapeHtml(c.text)}</p>
        </div>`
        )
        .join("");
    return `
        <section class="adm-feed-comments-adm">
            <div class="adm-feed-comments-head">Коментарі · ${n}</div>
            <div class="adm-feed-comments-scroll">${items}</div>
        </section>
    `;
}

function renderAdminFeedPost(post) {
    let typeLabel = getPostTypeLabel(post.type);
    let lines = (post.text || "").split("\n");
    let title = (lines[0] || "Без текста").trim().slice(0, 200);
    let rest = lines
        .slice(1)
        .join("\n")
        .trim();
    let img =
        post.images && post.images[0]
            ? `<div class="adm-feed-media-inner"><img src="${escapeHtml(post.images[0])}" alt=""></div>`
            : "";
    let likes = (post.likedBy || []).length;
    let comments = (post.comments || []).length;
    let views = Number(post.views || 0);
    let pub = post.draft
        ? `<span class="adm-feed-status adm-feed-status--draft"><span class="adm-dot-amber">●</span> Черновик</span>`
        : `<span class="adm-feed-status adm-feed-status--ok"><span class="adm-dot-green">●</span> Опубликовано</span>`;

    return `
        <article class="adm-feed-card ${post.pinned ? "is-pinned" : ""} ${post.draft ? "is-draft" : ""}" data-adm-search-row>
            <label class="adm-feed-check"><input type="checkbox" class="post-check" value="${post.id}"></label>

            <header class="adm-feed-card-bar">
                <span class="adm-feed-badge adm-feed-badge--${post.type || "news"}">${escapeHtml(typeLabel)}</span>
                ${pub}
            </header>

            <div class="adm-feed-card-body">
                <section class="adm-feed-block adm-feed-block--text">
                    <h3 class="adm-feed-title">${escapeHtml(title)}</h3>
                    ${rest ? `<div class="adm-feed-desc">${escapeHtml(rest)}</div>` : ""}
                </section>

                ${img ? `<section class="adm-feed-block adm-feed-block--media">${img}</section>` : ""}

                <section class="adm-feed-block adm-feed-block--meta">
                    <div class="adm-feed-meta">
                        <span>${post.date ? formatShortTime(post.date) : "—"}</span>
                        <span>❤️ ${likes}</span>
                        <span>💬 ${comments}</span>
                        <span>👁 ${views}</span>
                    </div>
                </section>

                <section class="adm-feed-block adm-feed-block--toolbar">
                    <div class="adm-feed-toolbar">
                        <div class="adm-feed-toolbar-group">
                            <button type="button" class="adm-feed-tbtn primary" onclick="editPost(${post.id})">Редагувати</button>
                            <button type="button" class="adm-feed-tbtn" onclick="togglePinPost(${post.id})">${post.pinned ? "Открепить" : "Закрепить"}</button>
                        </div>
                        <button type="button" class="adm-feed-tbtn muted" onclick="showPostAdminStats(${post.id})">Статистика</button>
                        <button type="button" class="adm-feed-tbtn danger" onclick="deletePost(${post.id})">Видалити</button>
                    </div>
                </section>

                ${renderAdminFeedCommentsStrip(post)}
            </div>
        </article>
    `;
}

function savePostDraft() {
    let text = $("postText")?.value.trim();
    let type = $("postType")?.value || "news";
    let files = Array.from($("postImage")?.files || []);
    let btn = $("draftPostBtn");

    setMessage("postPublishResult", "");

    if (!text && !files.length) {
        setMessage("postPublishResult", "Добавьте текст или фото", true);
        showToast("Добавьте текст или фото");
        return;
    }

    if (btn) {
        btn.disabled = true;
        btn.textContent = "Сохранение...";
    }

    Promise.all(files.map(file => resizeImageFile(file, 900, 0.72))).then(images => {
        posts.unshift({
            id: Date.now(),
            text,
            type,
            images,
            pinned: false,
            likedBy: [],
            comments: [],
            date: new Date().toISOString(),
            draft: true,
            views: 0
        });

        saveAll();
        clearInputs(["postText", "postImage"]);
        setMessage("postPublishResult", "Чернетку збережено");
        showToast("Чернетку збережено");

        if (btn) {
            btn.disabled = false;
            btn.textContent = "Зберегти чернетку";
        }

        renderAdminPosts();
    });
}

function renderAdminPosts() {
    let box = $("adminPostsList");
    if (!box) return;

    if (!posts.length) {
        box.innerHTML = `<p class="adm-muted">Постов пока нет</p>`;
        return;
    }

    let sorted = [...posts].sort((a, b) => {
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;
        return Number(b.id) - Number(a.id);
    });

    box.innerHTML = `<div class="adm-feed-published">${sorted.map(post => renderAdminFeedPost(post)).join("")}</div>`;
}

// ===== CHATS =====

function openOrderChat(orderId, role) {
    currentOrderChatId = Number(orderId);

    if (role === "admin") {
        activeAdminChatId = Number(orderId);
        showAdminTab("chat");
        openAdminChatWindow(orderId);
        return;
    }

    openScreen("order-chat");
    renderOrderChat();
}

function backFromOrderChat() {
    openScreen("profile");
    renderClientProfile();
}

function saveChatMessage(orderId, tg, from, text, image = "") {
    chats.push({
        id: Date.now(),
        orderId: Number(orderId),
        tg: normalizeTg(tg),
        from,
        text: safeText(text, ""),
        image: safeText(image, ""),
        readByAdmin: from === "admin",
        readByClient: from === "client",
        date: new Date().toISOString()
    });
    saveAll();
}

function sendOrderChatMessage() {
    let input = $("orderChatText");
    let imageInput = $("chatImageInput");
    let order = getOrderById(currentOrderChatId);
    if (!order || !input || !imageInput) return;

    let text = input.value.trim();
    let file = imageInput.files[0];
    if (!text && !file) return;

    if (file) {
        resizeImageFile(file, 800, 0.72).then(img => {
            saveChatMessage(order.id, order.tg, "client", text, img);
            input.value = "";
            imageInput.value = "";
            renderOrderChat();
            showToast("Повідомлення надіслано");
        });
        return;
    }

    saveChatMessage(order.id, order.tg, "client", text);
    input.value = "";
    renderOrderChat();
    showToast("Повідомлення надіслано");
}

function sendAdminChatMessage() {
    let input = $("adminChatText");
    let imageInput = $("adminChatImageInput");
    let order = getOrderById(activeAdminChatId);
    if (!order || !input || !imageInput) return;

    let text = input.value.trim();
    let file = imageInput.files[0];
    if (!text && !file) return;

    if (file) {
        resizeImageFile(file, 800, 0.72).then(img => {
            saveChatMessage(order.id, order.tg, "admin", text, img);
            input.value = "";
            imageInput.value = "";
            renderAdminChat();
            renderChatList();
            showToast("Повідомлення надіслано");
        });
        return;
    }

    saveChatMessage(order.id, order.tg, "admin", text);
    input.value = "";
    renderAdminChat();
    renderChatList();
    showToast("Повідомлення надіслано");
}

function renderMessage(message, role, tg) {
    let mine = (role === "admin" && message.from === "admin") || (role === "client" && message.from === "client");
    let avatar = message.from === "client" ? getAvatar(tg) : getAdminAvatar();
    let readTicks =
        role === "admin" && mine && message.readByClient
            ? `<span class="adm-chat-ticks" aria-hidden="true">✓✓</span>`
            : role === "admin" && mine
              ? `<span class="adm-chat-ticks muted" aria-hidden="true">✓✓</span>`
              : "";

    return `
        <div class="chat-line ${mine ? "mine" : "theirs"} ${role === "admin" ? "adm-chat-line" : ""}">
            ${!mine ? avatar : ""}
            <div class="chat-bubble ${role === "admin" && mine ? "adm-out" : ""} ${role === "admin" && !mine ? "adm-in" : ""}">
                ${message.text ? `<div>${escapeHtml(message.text)}</div>` : ""}
                ${message.image ? `<img class="chat-image" src="${message.image}">` : ""}
                <small>${formatShortTime(message.date)}${readTicks}</small>
            </div>
            ${mine ? avatar : ""}
        </div>
    `;
}

function renderOrderChat() {
    let order = getOrderById(currentOrderChatId);
    if (!order) return;

    if ($("orderChatTitle")) $("orderChatTitle").innerText = `${adminProfile.name} · заявка №${order.number}`;
    if ($("orderChatStatus")) $("orderChatStatus").innerHTML = `<span class="online-dot"></span>${adminProfile.username}`;

    chats.forEach(c => {
        if (Number(c.orderId) === Number(order.id) && c.from === "admin") c.readByClient = true;
    });
    saveAll();

    let box = $("orderChatMessages");
    if (!box) return;

    box.innerHTML = getChatMessages(order.id).map(m => renderMessage(m, "client", order.tg)).join("");
    scrollChatToBottom("orderChatMessages");
}

function filterAdminChatList(q) {
    q = (q || "").trim().toLowerCase();
    document.querySelectorAll(".adm-chat-item").forEach(el => {
        el.style.display = !q || el.textContent.toLowerCase().includes(q) ? "" : "none";
    });
}

function renderChatList(filterTg = null) {
    let box = $("chatList");
    if (!box) return;

    let chatOrders = orders.filter(order => {
        if (order.finished) return false;
        if (filterTg && order.tg !== normalizeTg(filterTg)) return false;
        return chats.some(c => Number(c.orderId) === Number(order.id));
    });

    if (!chatOrders.length) {
        box.innerHTML = `<p class="adm-muted">Чатів поки немає</p>`;
        return;
    }

    box.innerHTML = chatOrders.map(order => {
        let messages = getChatMessages(order.id);
        let last = messages[messages.length - 1];
        let unread = messages.filter(m => m.from === "client" && !m.readByAdmin).length;
        let sel = Number(activeAdminChatId) === Number(order.id);
        let tg = normalizeTg(order.tg);
        let preview = last ? escapeHtml((last.text || "📷 Фото").slice(0, 80)) : "Нет сообщений";

        return `
            <div class="adm-chat-item chat-item ${sel ? "is-selected" : ""}" data-order-id="${order.id}" onclick="openAdminChatWindow(${order.id})">
                ${getAvatar(order.tg)}
                <div class="adm-chat-item-body">
                    <div class="adm-chat-item-top">
                        <b>${escapeHtml(tg)}</b>
                        <span class="adm-chat-item-time">${last && last.date ? formatShortTime(last.date) : ""}</span>
                    </div>
                    <div class="adm-chat-item-preview">${preview}</div>
                </div>
                ${unread ? `<span class="adm-chat-unread">${unread}</span>` : ""}
            </div>
        `;
    }).join("");
}

function openAdminChatWindow(orderId) {
    activeAdminChatId = Number(orderId);
    if ($("admChatPlaceholder")) $("admChatPlaceholder").style.display = "none";
    if ($("admChatThread")) $("admChatThread").style.display = "flex";
    renderChatList();
    renderAdminChat();
}

function backToChatList() {
    activeAdminChatId = null;
    if ($("admChatPlaceholder")) $("admChatPlaceholder").style.display = "flex";
    if ($("admChatThread")) $("admChatThread").style.display = "none";
    renderChatList();
}

function renderAdminChat() {
    let order = getOrderById(activeAdminChatId);
    if (!order) return;

    chats.forEach(c => {
        if (Number(c.orderId) === Number(order.id) && c.from === "client") c.readByAdmin = true;
    });
    saveAll();

    let status = getOnlineStatus(order.tg);
    let tgDisp = normalizeTg(order.tg);
    if ($("adminChatTitle")) $("adminChatTitle").innerText = tgDisp;
    if ($("adminChatStatus")) $("adminChatStatus").innerHTML = `${status.dot} ${status.text}`;
    if ($("adminChatIdLine")) $("adminChatIdLine").innerText = `ID: ${order.number}`;

    let box = $("adminChatMessages");
    if (!box) return;

    box.innerHTML = getChatMessages(order.id).map(m => renderMessage(m, "admin", order.tg)).join("");
    scrollChatToBottom("adminChatMessages");
}

function addEmoji(e) {
    if ($("orderChatText")) $("orderChatText").value += e;
}

function addAdminEmoji(e) {
    if ($("adminChatText")) $("adminChatText").value += e;
}

// ===== SETTINGS =====

function applyTheme() {
    document.body.classList.remove("dark", "light", "cyber", "neon", "ice");
    document.body.classList.add(currentTheme);
    if ($("themeSelect")) $("themeSelect").value = currentTheme;
}

function setTheme(theme) {
    currentTheme = theme;
    saveAll();
    applyTheme();
}

function applyLang() {
    localStorage.setItem("lang", currentLang);
    if ($("langSelect")) $("langSelect").value = currentLang;

    document.querySelectorAll("[data-i18n]").forEach(el => {
        let key = el.getAttribute("data-i18n");
        el.textContent = t(key);
    });

    let headerSubtitle = document.querySelector("header p");
    if (headerSubtitle) headerSubtitle.textContent = t("appSubtitle");

    if (currentLang === "ua") {
        restoreUkrainianInterface();
    } else {
        setTimeout(translateVisibleInterface, 0);
        setTimeout(translateVisibleInterface, 150);
        setTimeout(translateVisibleInterface, 700);
    }
}

function setLang(lang) {
    currentLang = I18N_TARGETS.includes(lang) ? lang : "ua";
    if (currentLang !== "ua") localStorage.removeItem(`i18n_cache_${I18N_CACHE_VERSION}_${currentLang}`);
    saveAll();
    applyLang();
    renderAll();
    showToast(currentLang === "ua" ? "Мову змінено" : "Переклад виконується через API");
}

function openSettings() {
    if ($("settingsModal")) $("settingsModal").style.display = "flex";
}

function closeSettings() {
    if ($("settingsModal")) $("settingsModal").style.display = "none";
}

function openImageModal(src) {
    if ($("modalImg")) $("modalImg").src = src;
    if ($("imageModal")) $("imageModal").style.display = "flex";
}

function closeImageModal() {
    if ($("imageModal")) $("imageModal").style.display = "none";
}

// ===== RENDER ALL =====

function renderAll() {
    renderAdminProfile();
    renderAdminOrders();
    renderDatabase();
    renderUsers();
    renderStats();
    renderStories();
    renderFeed();
    renderAdminPosts();
    renderChatList();

    if (currentClientTg && $("screen-profile")?.classList.contains("active")) renderClientProfile();
    if (currentOrderChatId && $("screen-order-chat")?.classList.contains("active")) renderOrderChat();
    if (activeAdminChatId) renderAdminChat();

    if ($("screen-admin")?.classList.contains("active")) {
        renderAdminDashboard();
        admUpdateSidebarBadges();
    }

    applyLang();
}

// ===== START =====
// renderAll() вызывается в конце файла — после патчей calculateFullFinance / getShopFee,
// иначе «Статистика сьогодні» и расчёты прибыли на дашборде работают с неполной логикой.

normalizeOldData();
applyTheme();
applyLang();

document.addEventListener("keydown", e => {
    if (!document.body.classList.contains("admin-app-active")) return;
    if ((e.ctrlKey || e.metaKey) && e.key === "/") {
        e.preventDefault();
        $("admSearch")?.focus();
    }
});
// ===== BUSINESS UPGRADE (SAFE PATCH) =====
let SERVICE_FEE = 5;

function calculateFullFinance(order) {
    let price = safeNumber(order.price, 0);
    let quantity = safeNumber(order.quantity, 1);

    let clientPayout = safeNumber(order.result, 0);
    let serviceFee = (price * SERVICE_FEE / 100) * quantity;
    let adminProfit = serviceFee;

    return {
        clientPayout,
        serviceFee,
        adminProfit
    };
}

const oldCreateOrderFinancePatch = createOrder;

createOrder = function(data) {
    oldCreateOrderFinancePatch(data);

    let lastOrder = orders[orders.length - 1];
    if (!lastOrder) return;

    let finance = calculateFullFinance(lastOrder);

    lastOrder.serviceFee = finance.serviceFee;
    lastOrder.adminProfit = finance.adminProfit;

    saveAll();
};

const oldRenderOrderFinancePatch = renderOrder;

renderOrder = function(order, isAdmin = true) {
    let html = oldRenderOrderFinancePatch(order, isAdmin);

    let finance = calculateFullFinance(order);

    let financeBlock = `
        <div class="order-finance-block">
            <div>
                <span>Клієнт</span>
                <b>${formatMoney(finance.clientPayout)}</b>
            </div>
            <div>
                <span>Комісія</span>
                <b>${formatMoney(finance.serviceFee)}</b>
            </div>
            <div>
                <span>Прибуток</span>
                <b>${formatMoney(finance.adminProfit)}</b>
            </div>
        </div>
    `;

    return html.replace(
        `</div>\n        </div>`,
        `${financeBlock}</div></div>`
    );
};
// ===== STORE COMMISSION PATCH =====

let shopFees = JSON.parse(localStorage.getItem("shopFees")) || {
    adidas: 5,
    nike: 6,
    puma: 5,
    rayban: 7,
    meta: 8
};

function getShopFee(shop) {
    let key = String(shop || "").toLowerCase();
    return safeNumber(shopFees[key], SERVICE_FEE || 5);
}

calculateFullFinance = function(order) {
    let price = safeNumber(order.price, 0);
    let quantity = safeNumber(order.quantity, 1);
    let clientPayout = safeNumber(order.result, 0);
    let feePercent = getShopFee(order.shop);

    let serviceFee = (price * feePercent / 100) * quantity;
    let adminProfit = serviceFee;

    return {
        clientPayout,
        serviceFee,
        adminProfit,
        feePercent
    };
};

const oldRenderDatabaseShopFeePatch = renderDatabase;

renderDatabase = function() {
    oldRenderDatabaseShopFeePatch();

    let shopsBox = $("shopsTable");
    if (!shopsBox) return;

    shopsBox.innerHTML += `
        <h3>Комісія сервісу по магазинах</h3>
        <table>
            <tr>
                <th>Магазин</th>
                <th>Комісія сервісу %</th>
                <th>Дія</th>
            </tr>
            ${Object.keys(shops).map(name => `
                <tr>
                    <td>${name}</td>
                    <td>
                        <input type="number" value="${getShopFee(name)}" id="fee-${name}">
                    </td>
                    <td>
                        <button onclick="saveShopFee('${name}')">Зберегти</button>
                    </td>
                </tr>
            `).join("")}
        </table>
    `;
};

function saveShopFee(name) {
    let input = $("fee-" + name);
    if (!input) return;

    shopFees[name] = safeNumber(input.value, 5);
    localStorage.setItem("shopFees", JSON.stringify(shopFees));

    showToast("Комісію магазину збережено");
    renderDatabase();
    renderAll();
}
// ===== PROFILE 2.0 DASHBOARD PATCH =====

function y2Money(value) {
    return `${Number(value || 0).toFixed(2)}€`;
}

function y2User(tg) {
    if (typeof getUserByTg === "function") return getUserByTg(tg);
    if (typeof getUser === "function") return getUser(tg);
    return users.find(u => u.tg === tg);
}

function y2ClientStats(tg) {
    let myOrders = orders.filter(o => o.tg === tg);

    let active = myOrders.filter(o => !o.finished && !["success", "failed", "rejected", "успешно завершено", "неуспешно завершено"].includes(o.status)).length;
    let finished = myOrders.filter(o => o.finished || ["success", "failed", "успешно завершено", "неуспешно завершено"].includes(o.status)).length;
    let success = myOrders.filter(o => o.successful === true || o.status === "success" || o.status === "успешно завершено").length;
    let failed = Math.max(finished - success, 0);

    let cleanProfit = myOrders
        .filter(o => o.successful === true || o.status === "success" || o.status === "успешно завершено")
        .reduce((sum, o) => {
            if (typeof calculateFullFinance === "function") return sum + calculateFullFinance(o).clientPayout;
            if (typeof calcFinance === "function") return sum + calcFinance(o).clientPayout;
            return sum + Number(o.result || 0);
        }, 0);

    let pending = myOrders
        .filter(o => !o.finished && !["success", "failed", "rejected", "успешно завершено", "неуспешно завершено"].includes(o.status))
        .reduce((sum, o) => {
            if (typeof calculateFullFinance === "function") return sum + calculateFullFinance(o).clientPayout;
            if (typeof calcFinance === "function") return sum + calcFinance(o).clientPayout;
            return sum + Number(o.result || 0);
        }, 0);

    let successRate = finished ? Math.round((success / finished) * 100) : 100;

    return { active, finished, success, failed, cleanProfit, pending, successRate };
}

function y2ClientUnreadCount() {
    if (!currentClientTg || !Array.isArray(chats)) return 0;
    return chats.filter(
        c => c.tg === currentClientTg && c.from === "admin" && !c.readByClient
    ).length;
}

function y2ScrollToOrders() {
    document.getElementById("y2-section-orders")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function y2ScrollToStats() {
    document.getElementById("y2-section-stats")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function y2QuickToggleTheme() {
    let next = currentTheme === "dark" ? "light" : "dark";
    setTheme(next);
    if (currentClientTg && $("screen-profile")?.classList.contains("active")) renderClientProfile();
}

function y2RenderClientOrder(order) {
    let payout = 0;

    if (typeof calculateFullFinance === "function") payout = calculateFullFinance(order).clientPayout;
    else if (typeof calcFinance === "function") payout = calcFinance(order).clientPayout;
    else payout = Number(order.result || 0);

    let isSuccess = order.successful === true || order.status === "success" || order.status === "успешно завершено";
    let isFailed = order.status === "failed" || order.status === "неуспешно завершено";
    let progress = isSuccess ? 100 : isFailed ? 50 : 35;

    let statusText = isSuccess ? "Успішно завершено" : isFailed ? "Неуспішно завершено" : "У роботі";
    let statusClass = isSuccess ? "success" : isFailed ? "failed" : "pending";
    let numClass = isSuccess ? "y2-order-num--win" : isFailed ? "y2-order-num--fail" : "y2-order-num--wait";
    let lineClass = isSuccess ? "y2-line-fill--full" : isFailed ? "y2-line-fill--half" : "y2-line-fill--partial";

    let title = escapeHtml(order.item || "Без назви");
    let shop = escapeHtml(order.shop || "");
    let dateStr = order.date ? formatShortTime(order.date) : "";

    return `
        <div class="y2-order">
            <div class="y2-order-left">
                <div class="y2-order-num ${numClass}">№${order.number || order.id}</div>
                <div class="y2-order-meta">
                    <h3>${title}${shop ? ` <span class="y2-order-brand">${shop}</span>` : ""}</h3>
                    <span class="y2-date">${dateStr}</span>
                    <div class="y2-status ${statusClass}">${statusText}</div>
                </div>
            </div>

            <div class="y2-profit">
                <span>Чистий прибуток для вас</span>
                <b>${y2Money(payout)}</b>
                <small>${isSuccess ? "Виплачено" : "Очікує умов"}</small>
            </div>

            <div class="y2-progress">
                <span>Прогрес заявки</span>
                <b>${progress}%</b>
                <div class="y2-line">
                    <div class="y2-line-fill ${lineClass}" style="width:${progress}%"></div>
                </div>
                <button type="button" class="y2-btn-details" onclick="openScreen('guest-check')">Детальніше</button>
            </div>
        </div>
    `;
}

renderClientProfile = function() {
    let tg = currentClientTg;
    if (!tg) return;

    let user = y2User(tg) || {};
    let stats = y2ClientStats(tg);
    let myOrders = orders.filter(o => o.tg === tg).slice().reverse();
    let unread = typeof y2ClientUnreadCount === "function" ? y2ClientUnreadCount() : 0;
    let mode = typeof y2ProfileMode !== "undefined" ? y2ProfileMode : "orders";
    let displayName = escapeHtml(user.name || getClientName(tg) || "Клієнт");
    let langMeta = I18N_LABELS[currentLang] || I18N_LABELS.ua;

    let box = document.getElementById("clientProfileBox");
    if (!box) return;

    box.innerHTML = `
        <div class="y2-dashboard">

            <aside class="y2-left">
                <div class="y2-logo">
                    <div class="y2-logo-icon" aria-hidden="true">
                        <svg width="34" height="34" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="20" cy="22" r="14" fill="#f1f5f9"/>
                            <circle cx="14" cy="18" r="3.2" fill="#0f172a"/>
                            <circle cx="26" cy="18" r="3.2" fill="#0f172a"/>
                            <ellipse cx="20" cy="26" rx="7" ry="4.5" fill="#94a3b8"/>
                            <circle cx="11" cy="12" r="4" fill="#f1f5f9"/>
                            <circle cx="29" cy="12" r="4" fill="#f1f5f9"/>
                        </svg>
                    </div>
                    <div class="y2-logo-text">
                        <b>YETTI</b>
                        <span>BUY SERVICE</span>
                    </div>
                </div>

                <nav class="y2-nav" aria-label="Меню клієнта">
                    <button type="button" class="y2-nav-link ${mode === "orders" ? "active" : ""}" onclick="y2SetProfileMode('orders')">
                        <span class="y2-ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></span>
                        Головна
                    </button>
                    <button type="button" class="y2-nav-link ${mode === "create" ? "active" : ""}" onclick="y2SetProfileMode('create')">
                        <span class="y2-ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg></span>
                        Створити заявку
                    </button>
                    <button type="button" class="y2-nav-link" onclick="y2SetProfileMode('orders'); setTimeout(y2ScrollToOrders, 80)">
                        <span class="y2-ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></span>
                        Мої заявки
                    </button>
                    <button type="button" class="y2-nav-link" onclick="y2OpenChat()">
                        <span class="y2-ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span>
                        Чат з менеджером
                    </button>
                    <button type="button" class="y2-nav-link" onclick="openScreen('home')">
                        <span class="y2-ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg></span>
                        Стрічка заявок
                    </button>
                    <button type="button" class="y2-nav-link" onclick="openEditProfile()">
                        <span class="y2-ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>
                        Профіль
                    </button>
                    <button type="button" class="y2-nav-link y2-nav-stats" onclick="y2ScrollToStats()">
                        <span class="y2-ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg></span>
                        Статистика
                        <span class="y2-badge-new">НОВЕ</span>
                    </button>
                    <button type="button" class="y2-nav-link" onclick="openSettings(); showToast('Розділ підтримки: напишіть менеджеру в чаті.')">
                        <span class="y2-ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></span>
                        Підтримка
                    </button>
                </nav>

                <div class="y2-settings-frame">
                    <button type="button" class="y2-settings-frame__title" onclick="openSettings()">
                        <span class="y2-ico"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></span>
                        Налаштування
                        <span class="y2-chev">›</span>
                    </button>

                    <div class="y2-settings-frame__body">
                        <div class="y2-settings-label-row">
                            <span class="y2-settings-label">Тема</span>
                            <div class="y2-theme-switch" role="group" aria-label="Тема">
                                <button type="button" class="y2-theme-btn ${currentTheme !== "dark" ? "active" : ""}" onclick="setTheme('light'); renderClientProfile();" title="Світла" aria-label="Світла тема">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
                                </button>
                                <button type="button" class="y2-theme-btn ${currentTheme === "dark" ? "active" : ""}" onclick="setTheme('dark'); renderClientProfile();" title="Темна" aria-label="Темна тема">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                                </button>
                            </div>
                        </div>
                        <button type="button" class="y2-settings-lang-row" onclick="openSettings()">
                            <span class="y2-settings-label">Мова</span>
                            <span class="y2-settings-lang-val"><span class="y2-flag">${langMeta.flag}</span> ${langMeta.label}</span>
                            <span class="y2-chev">›</span>
                        </button>
                    </div>

                    <button type="button" class="y2-logout y2-logout--framed" onclick="logoutClient()">
                        <span class="y2-ico"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg></span>
                        Вийти
                    </button>
                </div>
            </aside>

            <main class="y2-main">

                <section class="y2-hero">
                    <div class="y2-hero-text">
                        <h1>Привіт, ${displayName}! 👋</h1>
                        <p>Сьогодні чудовий день для нових покупок.</p>
                    </div>
                    <div class="y2-hero-right">
                        <div class="y2-hero-user">
                            ${getAvatar(tg)}
                            <div>
                                <b>${displayName}</b>
                                <span>Клієнт</span>
                            </div>
                        </div>
                        <button type="button" class="y2-bell" onclick="openSettings()" aria-label="Сповіщення">
                            <span class="y2-bell-svg-wrap" aria-hidden="true">
                                <svg class="y2-bell-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                            </span>
                            ${unread > 0 ? `<span class="y2-bell-badge">${unread > 99 ? "99+" : unread}</span>` : `<span class="y2-bell-badge y2-bell-badge--demo">3</span>`}
                        </button>
                    </div>
                </section>

                <section class="y2-kpis">
                    <div class="y2-kpi blue">
                        <div class="y2-kpi-ico" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg></div>
                        <b>${stats.active}</b>
                        <span>Активні заявки</span>
                    </div>

                    <div class="y2-kpi green">
                        <div class="y2-kpi-ico" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div>
                        <b>${stats.success}</b>
                        <span>Завершено заявок</span>
                    </div>

                    <div class="y2-kpi purple">
                        <div class="y2-kpi-ico" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg></div>
                        <b>${y2Money(stats.cleanProfit)}</b>
                        <span>Чистий прибуток</span>
                    </div>

                    <div class="y2-kpi orange">
                        <div class="y2-kpi-ico" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
                        <b>${y2Money(stats.pending)}</b>
                        <span>В очікуванні</span>
                    </div>
                </section>

                <section class="y2-card y2-card--orders" id="y2-section-orders">
                    <div class="y2-card-head">
                        <h2>Мої заявки</h2>
                        <button type="button" class="y2-linkish" onclick="openScreen('guest-check')">Усі заявки</button>
                    </div>

                    <div class="y2-orders y2-orders--panel">
                        ${
                            myOrders.length
                                ? myOrders.map(y2RenderClientOrder).join("")
                                : `<div class="y2-empty">Заявок поки немає</div>`
                        }
                    </div>

                    <div class="y2-balance">
                        <div class="y2-balance-icon" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg></div>
                        <div class="y2-balance-text">
                            <h3>Ваш баланс до виведення</h3>
                        </div>
                        <b class="y2-balance-sum">${y2Money(stats.pending)}</b>
                        <button type="button" class="y2-withdraw">Вивести кошти</button>
                    </div>
                </section>

                <section class="y2-card" id="y2-section-stats">
                    <div class="y2-card-head">
                        <h2>Моя статистика</h2>
                        <select class="y2-period-select" aria-label="Період">
                            <option>Цей місяць</option>
                            <option>Минулий місяць</option>
                            <option>За весь час</option>
                        </select>
                    </div>

                    <div class="y2-stats">
                        <div class="y2-chart-line">
                            <svg viewBox="0 0 520 210" class="y2-svg-chart" preserveAspectRatio="xMidYMid meet">
                                <defs>
                                    <linearGradient id="y2ChartFill" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stop-color="#10b981" stop-opacity="0.35"></stop>
                                        <stop offset="100%" stop-color="#10b981" stop-opacity="0"></stop>
                                    </linearGradient>
                                    <filter id="y2Glow" x="-50%" y="-50%" width="200%" height="200%">
                                        <feGaussianBlur stdDeviation="3" result="b"/>
                                        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                                    </filter>
                                </defs>

                                <text x="4" y="22" class="y2-ch-axis">100€</text>
                                <text x="4" y="62" class="y2-ch-axis">80€</text>
                                <text x="4" y="102" class="y2-ch-axis">60€</text>
                                <text x="4" y="142" class="y2-ch-axis">40€</text>
                                <text x="4" y="182" class="y2-ch-axis">0€</text>

                                <line class="y2-ch-grid" x1="50" y1="22" x2="500" y2="22"></line>
                                <line class="y2-ch-grid" x1="50" y1="62" x2="500" y2="62"></line>
                                <line class="y2-ch-grid" x1="50" y1="102" x2="500" y2="102"></line>
                                <line class="y2-ch-grid" x1="50" y1="142" x2="500" y2="142"></line>
                                <line class="y2-ch-grid" x1="50" y1="180" x2="500" y2="180"></line>

                                <polygon points="50,178 105,178 165,178 230,178 295,178 335,174 365,160 395,120 425,95 455,50 490,24 490,180 50,180" fill="url(#y2ChartFill)"></polygon>

                                <polyline class="y2-ch-line" points="50,178 105,178 165,178 230,178 295,178 335,174 365,160 395,120 425,95 455,50 490,24"></polyline>

                                <circle class="y2-ch-dot" cx="490" cy="24" r="5"></circle>

                                <text x="46" y="204" class="y2-ch-axis">1</text>
                                <text x="98" y="204" class="y2-ch-axis">5</text>
                                <text x="158" y="204" class="y2-ch-axis">10</text>
                                <text x="218" y="204" class="y2-ch-axis">15</text>
                                <text x="278" y="204" class="y2-ch-axis">20</text>
                                <text x="338" y="204" class="y2-ch-axis">25</text>
                                <text x="398" y="204" class="y2-ch-axis">30</text>
                                <text x="468" y="204" class="y2-ch-axis">31</text>
                            </svg>
                        </div>

                        <div class="y2-stat-grid">
                            <div><span>Загальний чистий прибуток</span><b>${y2Money(stats.cleanProfit)}</b></div>
                            <div><span>Завершено заявок</span><b>${stats.success}</b></div>
                            <div><span>Середній прибуток із заявки</span><b>${y2Money(stats.success ? stats.cleanProfit / stats.success : 0)}</b></div>
                            <div><span>Успішність</span><b>${stats.successRate}%</b></div>
                        </div>
                    </div>

                    <p class="y2-note">Статистика відображає тільки ваш чистий прибуток без урахування комісії сервісу.</p>
                </section>

            </main>

            <aside class="y2-right">
                <div class="y2-info blue">
                    <h3><span class="y2-info-ico">ⓘ</span> Важливо знати</h3>
                    <ul class="y2-info-list">
                        <li>Ви бачите тільки свій чистий прибуток.</li>
                        <li>Комісія сервісу прихована і не відображається у вашій статистиці.</li>
                        <li>Ми беремо комісію автоматично з кожної заявки.</li>
                    </ul>
                </div>

                <div class="y2-info green">
                    <h3><span class="y2-info-ico">🌿</span> Ваш прибуток</h3>
                    <p>Це гроші, які ви отримаєте після успішного виконання заявки.</p>
                    <p>Виведення доступне одразу після завершення заявки.</p>
                </div>

                <div class="y2-info purple">
                    <h3><span class="y2-info-ico">🕐</span> Як це працює?</h3>
                    <ol class="y2-steps">
                        <li>Ви створюєте заявку</li>
                        <li>Ми виконуємо покупку</li>
                        <li>Заявка завершується</li>
                        <li>Ви отримуєте прибуток</li>
                        <li class="y2-step-hot">Ми беремо комісію</li>
                    </ol>
                </div>

                <div class="y2-info blue y2-info-help">
                    <h3><span class="y2-info-ico">💬</span> Потрібна допомога?</h3>
                    <p>Наша підтримка завжди на звʼязку</p>
                    <button type="button" class="y2-help-chat">Написати в чат</button>
                </div>
            </aside>
        </div>
    `;
};
// ===== PROFILE 2.1 ACTION FIX =====

function y2Withdraw() {
    showToast("Заявку на виведення надіслано менеджеру");
}

// заменяем действия кнопок после отрисовки профиля
const y2OldRenderClientProfile21 = renderClientProfile;

renderClientProfile = function() {
    y2OldRenderClientProfile21();

    document.querySelectorAll(".y2-right button, .y2-left button").forEach(btn => {
        if (btn.textContent.includes("чат") || btn.textContent.includes("менеджером")) {
            btn.onclick = y2OpenChat;
        }
    });

    document.querySelectorAll(".y2-balance button").forEach(btn => {
        btn.onclick = y2Withdraw;
    });
};
// ===== PROFILE 2.2 REAL SAVED ORDER CHAT =====

let y2ActiveChatOrderId = null;

function y2GetOrderChats(orderId) {
    if (!Array.isArray(chats)) chats = [];

    return chats.filter(m =>
        Number(m.orderId) === Number(orderId) &&
        m.tg === currentClientTg
    );
}

function y2OpenChat(orderId = null) {
    let myOrders = orders.filter(o => o.tg === currentClientTg);

    if (!myOrders.length) {
        showToast("Спочатку створіть заявку");
        return;
    }

    y2ActiveChatOrderId = orderId || myOrders[myOrders.length - 1].id;

    y2RenderChatModal();
}

function y2RenderChatModal() {
    let myOrders = orders.filter(o => o.tg === currentClientTg).slice().reverse();
    let activeOrder = orders.find(o => Number(o.id) === Number(y2ActiveChatOrderId)) || myOrders[0];

    if (!activeOrder) return;

    let messages = y2GetOrderChats(activeOrder.id);

    let old = document.getElementById("y2ChatModal");
    if (old) old.remove();

    document.body.insertAdjacentHTML("beforeend", `
        <div id="y2ChatModal" class="y2-chat-modal">
            <div class="y2-chat-window">

                <div class="y2-chat-left">
                    <h3>Мої чати</h3>

                    ${myOrders.map(order => `
                        <div class="y2-chat-order ${Number(order.id) === Number(activeOrder.id) ? "active" : ""}"
                             onclick="y2OpenChat(${order.id})">
                            <b>№${order.number}</b>
                            <span>${order.item}</span>
                            <small>${order.shop}</small>
                        </div>
                    `).join("")}
                </div>

                <div class="y2-chat-main">
                    <div class="y2-chat-head">
                        <div>
                            <h3>Чат за заявкою №${activeOrder.number}</h3>
                            <p>${activeOrder.item} · ${activeOrder.shop}</p>
                        </div>
                        <button onclick="y2CloseChat()">×</button>
                    </div>

                    <div id="y2ChatMessages" class="y2-chat-messages">
                        ${
                            messages.length
                                ? messages.map(y2RenderChatMessage).join("")
                                : `<div class="y2-chat-empty">Повідомлень поки немає. Напишіть менеджеру щодо цієї заявки.</div>`
                        }
                    </div>

                    <div class="y2-chat-input">
                        <input id="y2ChatText" placeholder="Повідомлення менеджеру...">
                        <button onclick="y2SendChatMessage()">Надіслати</button>
                    </div>
                </div>

            </div>
        </div>
    `);

    let box = document.getElementById("y2ChatMessages");
    if (box) box.scrollTop = box.scrollHeight;
}

function y2RenderChatMessage(message) {
    let mine = message.from === "client";

    return `
        <div class="y2-chat-line ${mine ? "mine" : "admin"}">
            <div class="y2-chat-bubble">
                <b>${mine ? getClientName(currentClientTg) : "Yetti Admin"}</b>
                <p>${message.text}</p>
                <small>${message.date ? formatShortTime(message.date) : ""}</small>
            </div>
        </div>
    `;
}

function y2SendChatMessage() {
    let input = document.getElementById("y2ChatText");
    if (!input) return;

    let text = input.value.trim();
    if (!text) return;

    let order = orders.find(o => Number(o.id) === Number(y2ActiveChatOrderId));
    if (!order) return;

    if (!Array.isArray(chats)) chats = [];

    chats.push({
        id: Date.now(),
        orderId: Number(order.id),
        tg: currentClientTg,
        from: "client",
        text,
        image: "",
        readByAdmin: false,
        readByClient: true,
        date: new Date().toISOString()
    });

    input.value = "";
    saveAll();
    y2RenderChatModal();
}

function y2CloseChat() {
    let modal = document.getElementById("y2ChatModal");
    if (modal) modal.remove();
}

// ===== PROFILE 2.3 CREATE ORDER INSIDE DASHBOARD =====

let y2ProfileMode = "orders";

function y2SetProfileMode(mode) {
    y2ProfileMode = mode;
    renderClientProfile();
}

const y2OldRenderClientProfile23 = renderClientProfile;

renderClientProfile = function() {
    y2OldRenderClientProfile23();

    document.querySelectorAll(".y2-left button").forEach(btn => {
        if (btn.textContent.includes("Створити заявку")) {
            btn.onclick = function() {
                y2SetProfileMode("create");
            };
        }

        if (btn.textContent.includes("Головна")) {
            btn.onclick = function() {
                y2SetProfileMode("orders");
            };
        }
    });

    if (y2ProfileMode === "create") {
        y2ShowCreateOrderBlock();
    }
};

function y2ShowCreateOrderBlock() {
    const cards = document.querySelectorAll(".y2-card");
    let ordersCard = Array.from(cards).find(card => card.textContent.includes("Мої заявки"));

    if (!ordersCard) return;

    ordersCard.innerHTML = `
        <div class="y2-card-head">
            <h2>Створити заявку</h2>
            <button onclick="y2SetProfileMode('orders')">← Мої заявки</button>
        </div>

        <div class="y2-create-form">
            <input id="guestTg" value="${currentClientTg}" style="display:none;">

            <label>Магазин</label>
            <input id="guestShop" placeholder="Наприклад: adidas">

            <label>Ціна товару (€)</label>
            <input id="guestPrice" type="number" placeholder="Наприклад: 140">

            <label>Назва товару</label>
            <input id="guestItem" placeholder="Наприклад: Skibrille SP0040">

            <label>Посилання на товар</label>
            <input id="guestLink" placeholder="https://...">

            <label>Кількість</label>
            <input id="guestQuantity" type="number" value="1">

            <div id="guestOrderResult" class="form-message"></div>

            <div class="y2-create-actions">
                <button onclick="y2CreateOrderFromProfile()">Створити заявку</button>
                <button class="ghost-btn" onclick="y2SetProfileMode('orders')">Скасувати</button>
            </div>
        </div>
    `;
}

function y2CreateOrderFromProfile() {
    createGuestOrder();

    setTimeout(() => {
        y2ProfileMode = "orders";
        renderClientProfile();
    }, 350);
}

// Первый полный render после всех патчей внизу файла (финансы, комиссии магазинов и т.д.)
renderAll();
showOrderTab("all");
backToChatList();

if ($("screen-home")?.classList.contains("active")) {
    document.body.classList.add("home-screen");
}
