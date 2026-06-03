/* ========== بيانات NEMO SHOP الثابتة والمتغيرات العامة ========== */

// ---------- الترجمات (i18n) ----------
const i18n = {
    ar: {
        alertTitle: "تنبيه من NEMO SHOP",
        okBtn: "حسناً",
        closeTicketTitle: "إغلاق التذكرة",
        closeTicketConfirm: "هل ترغب في حذف المحادثة نهائياً أم الاحتفاظ بسجلها؟",
        deleteChatBtn: "حذف المحادثة",
        keepChatBtn: "الاحتفاظ بها",
        adminBadge: "الإدارة",
        loginTitle: "تسجيل الدخول للمتجر",
        usernameLabel: "اسم المستخدم (Username):",
        passwordLabel: "كلمة المرور:",
        loginBtn: "دخول وثيق",
        toggleRegister: "ليس لديك حساب؟ إنشاء حساب جديد",
        cancelGuest: "إلغاء وتصفح كزائر",
        sidebarTitle: "القائمة الجانبية",
        guestNotice: "تتصفح حالياً كـ (زائر بدون حساب).",
        menuWallet: "محفظتي ورصيدي",
        menuSettings: "الإعدادات والملف الشخصي",
        menuOrders: "سجل طلباتي",
        menuSupport: "المراسلة مع الدعم الفني",
        logoutBtn: "تسجيل الخروج",
        welcomeTitle: 'مرحباً بك في متجر <span class="text-brandPurple">NEMO SHOP</span>',
        welcomeSub: "شحن فوري للجواهر وحسابات فري فاير النادرة بأفضل الأسعار المعتمدة.",
        catAuto: "شحن تلقائي",
        catManual: "شحن يدوي",
        catAccounts: "متجر الحسابات",
        backToHome: "العودة للمتجر الرئيسي",
        cartTitlePage: "سلة مشترياتك",
        settingsTitlePage: "إعدادات الحساب وتفضيلات النظام",
        displayNameLabel: "اسم العرض داخل المتجر:",
        emailLabel: "بريد العميل الموثق:",
        phoneLabel: "رقم الهاتف الفعال:",
        updatePassLabel: "تحديث كلمة المرور الحالية:",
        passStrengthNone: "قوة كلمة المرور: لم يتم الإدخال",
        securityDataTitle: "بيانات أمان الحساب والجهاز الحالية:",
        ipLabel: "عنوان الـ IP الافتراضي للجلسة:",
        platformLabel: "منصة التشغيل المتزامنة:",
        encryptionLabel: "تشفير حماية قاعدة البيانات:",
        encryptionActive: "نشط ومتصل (AES-256 الافتراضي)",
        langLabel: "لغة واجهة العرض للمتجر:",
        themeLabel: "مظهر المتجر العام:",
        themeLight: "الوضع النهاري المضيء",
        themeDark: "الوضع الليلي الداكن",
        notifTitle: "تفضيلات الإشعارات والخصوصية الحصرية",
        notifEmail: "تفعيل إشعارات البريد الإلكتروني عند تسليم الطلبات:",
        hideActivity: "إخفاء نشاط الشراء العام من المتجر:",
        saveSettingsBtn: "حفظ التغييرات وتحديث السجلات",
        ordersTitlePage: "سجل مستندات طلباتك الموثقة",
        noOrders: "لا توجد عمليات سابقة محفوظة مسجلة على هذا الحساب حالياً.",
        supportTitlePage: "تذكرة الدعم الحية لـ NEMO SHOP",
        exitToStore: "خروج للمتجر",
        ticketClosedTitle: "تم إغلاق تذكرتك. الرجاء فتح تذكرة جديدة",
        ticketClosedDesc: "إذا كان لديك أي استفسار آخر، يسعدنا خدمتك عبر فتح تذكرة دعم فني جديدة فوراً.",
        openNewTicketBtn: "فتح تذكرة جديدة وبدء المحادثة",
        walletTitlePage: "محفظتي الرقمية المعتمدة",
        balanceLabel: "الرصيد المتاح حالياً للاستخدام الفوري",
        walletFillTitle: "طلب تعبئة رصيد إضافي للمحفظة:",
        walletFillDesc: "حول القيمة التي ترغب بها لرقم الكاشي التالي ثم ارفع صورة الإشعار:",
        submitWalletBtn: "تقديم طلب شحن المحفظة",
        loginHeaderBtn: "تسجيل الدخول",
        registerHeaderBtn: "إنشاء حساب",
        activeAccountBadge: "حساب نشط بقاعدة البيانات",
        autoChargeBtn: "شحن تلقائي",
        buyCodeBtn: "شراء كود",
        viewDetailsBtn: "تفاصيل وعرض الشراء",
        soldOutText: "تم بيع الحساب وتسليمه",
        gemUnit: "جوهرة",
        codeUnit: "كود",
        currency: "ج.س",
        placeholderChat: "اكتب تفاصيل استفسارك هنا...",
        orderCompletedTitle: "🎉 تم إكمال طلبك!",
        orderCompletedMsg: "طلبك مكتمل وتم شحن الجواهر لحسابك. شكراً لثقتك في NEMO SHOP!",
        noNotifications: "لا توجد إشعارات حالياً",
        notificationsTitle: "الإشعارات"
    },
    en: {
        alertTitle: "NEMO SHOP Alert",
        okBtn: "OK",
        closeTicketTitle: "Close Ticket",
        closeTicketConfirm: "Do you want to permanently delete the chat or keep its history?",
        deleteChatBtn: "Delete Chat",
        keepChatBtn: "Keep It",
        adminBadge: "Admin",
        loginTitle: "Login to Store",
        usernameLabel: "Username:",
        passwordLabel: "Password:",
        loginBtn: "Secure Login",
        toggleRegister: "Don't have an account? Create new account",
        cancelGuest: "Cancel and browse as guest",
        sidebarTitle: "Sidebar Menu",
        guestNotice: "Currently browsing as (Guest without account).",
        menuWallet: "My Wallet & Balance",
        menuSettings: "Settings & Profile",
        menuOrders: "My Orders History",
        menuSupport: "Support Chat Tickets",
        logoutBtn: "Logout",
        welcomeTitle: 'Welcome to <span class="text-brandPurple">NEMO SHOP</span>',
        welcomeSub: "Instant diamonds top-up and rare Free Fire accounts at best approved prices.",
        catAuto: "Auto Top-up",
        catManual: "Manual Code",
        catAccounts: "Accounts Store",
        backToHome: "Back to Main Store",
        cartTitlePage: "Your Shopping Cart",
        settingsTitlePage: "Account Settings & System Preferences",
        displayNameLabel: "Display Name in Store:",
        emailLabel: "Verified Client Email:",
        phoneLabel: "Active Phone Number:",
        updatePassLabel: "Update Current Password:",
        passStrengthNone: "Password Strength: Not Entered",
        securityDataTitle: "Current Account & Device Security Data:",
        ipLabel: "Session Default IP Address:",
        platformLabel: "Synchronized Operating Platform:",
        encryptionLabel: "Database Protection Encryption:",
        encryptionActive: "Active & Connected (Default AES-256)",
        langLabel: "Store Interface Language:",
        themeLabel: "General Store Theme:",
        themeLight: "Light Theme Mode",
        themeDark: "Dark Theme Mode",
        notifTitle: "Exclusive Notification & Privacy Preferences",
        notifEmail: "Enable email notifications upon order delivery:",
        hideActivity: "Hide public purchasing activity from store:",
        saveSettingsBtn: "Save Changes & Update Records",
        ordersTitlePage: "Your Documented Orders Log",
        noOrders: "No previous operations registered on this account currently.",
        supportTitlePage: "Live Support Ticket for NEMO SHOP",
        exitToStore: "Exit to Store",
        ticketClosedTitle: "Your ticket has been closed. Please open a new ticket",
        ticketClosedDesc: "If you have any other inquiry, we are happy to serve you by opening a new ticket immediately.",
        openNewTicketBtn: "Open New Ticket & Start Chat",
        walletTitlePage: "My Approved Digital Wallet",
        balanceLabel: "Available balance for immediate use",
        walletFillTitle: "Request Additional Wallet Top-up:",
        walletFillDesc: "Transfer the desired value to the following Cashy number then upload the receipt image:",
        submitWalletBtn: "Submit Wallet Top-up Request",
        loginHeaderBtn: "Login",
        registerHeaderBtn: "Register",
        activeAccountBadge: "Active Account in DB",
        autoChargeBtn: "Top-up Now",
        buyCodeBtn: "Buy Code",
        viewDetailsBtn: "Details & Purchase",
        soldOutText: "Account Sold & Delivered",
        gemUnit: "Diamonds",
        codeUnit: "Code",
        currency: "SDG",
        placeholderChat: "Type your inquiry details here...",
        orderCompletedTitle: "🎉 Order Completed!",
        orderCompletedMsg: "Your order is complete and diamonds have been shipped to your account. Thanks for trusting NEMO SHOP!",
        noNotifications: "No notifications yet",
        notificationsTitle: "Notifications"
    }
};

// ---------- متغيرات الحالة العامة ----------
let currentLang = 'ar';
let activeUser = null;
let authMode = 'login';
let cartItems = [];
let currentTicketIdToClose = null;
let _confirmCallback = null;

// ---------- تهيئة قواعد البيانات المحلية ----------
if (!localStorage.getItem('NEMO_PRICES')) {
    localStorage.setItem('NEMO_PRICES', JSON.stringify({ auto_100: 4400, auto_200: 8800, auto_500: 21000 }));
}
if (!localStorage.getItem('NEMO_USERS_DB')) {
    localStorage.setItem('NEMO_USERS_DB', JSON.stringify([]));
}
if (!localStorage.getItem('NEMO_ORDERS_DB')) {
    localStorage.setItem('NEMO_ORDERS_DB', JSON.stringify([]));
}
if (!localStorage.getItem('NEMO_TICKETS_DB')) {
    localStorage.setItem('NEMO_TICKETS_DB', JSON.stringify({}));
}
if (!localStorage.getItem('NEMO_INVENTORY_DB')) {
    localStorage.setItem('NEMO_INVENTORY_DB', JSON.stringify([]));
}
if (!localStorage.getItem('NEMO_SUB_ADMINS_DB')) {
    localStorage.setItem('NEMO_SUB_ADMINS_DB', JSON.stringify([]));
}
if (!localStorage.getItem('NEMO_MANUAL_CODES_DB')) {
    localStorage.setItem('NEMO_MANUAL_CODES_DB', JSON.stringify([]));
}
if (!localStorage.getItem('NEMO_MY_CODES_DB')) {
    localStorage.setItem('NEMO_MY_CODES_DB', JSON.stringify({}));
}
// نظام الإشعارات الجديد
if (!localStorage.getItem('NEMO_NOTIFICATIONS_DB')) {
    localStorage.setItem('NEMO_NOTIFICATIONS_DB', JSON.stringify({}));
}