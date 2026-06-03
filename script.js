/* ========== دوال ومنطق NEMO SHOP ========== */

// ---------- الترجمة ----------
function updateTranslation() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18n[currentLang] && i18n[currentLang][key]) {
            el.innerHTML = i18n[currentLang][key];
        }
    });
    const chatInput = document.getElementById('pageChatInput');
    if (chatInput) chatInput.placeholder = i18n[currentLang].placeholderChat;
}

// ---------- إشعارات التوست المنبثقة ----------
function showToast(message, icon = 'fa-circle-check', duration = 4000) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.innerHTML = `
        <i class="fa-solid ${icon} toast-icon text-brandPurple"></i>
        <span class="flex-1">${message}</span>
        <i class="fa-solid fa-xmark toast-close" onclick="this.parentElement.classList.add('removing'); setTimeout(()=>this.parentElement.remove(),300)"></i>
    `;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('removing');
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// ---------- نظام الإشعارات المخزنة ----------
function addNotification(username, messageKey, type = 'order') {
    const db = JSON.parse(localStorage.getItem('NEMO_NOTIFICATIONS_DB'));
    if (!db[username]) db[username] = [];
    db[username].push({
        id: Date.now(),
        type: type,
        messageKey: messageKey,
        timestamp: new Date().toLocaleString('ar-EG'),
        read: false
    });
    localStorage.setItem('NEMO_NOTIFICATIONS_DB', JSON.stringify(db));
}

function getUnreadNotificationsCount(username) {
    if (!username) return 0;
    const db = JSON.parse(localStorage.getItem('NEMO_NOTIFICATIONS_DB'));
    if (!db[username]) return 0;
    return db[username].filter(n => !n.read).length;
}

function markAllNotificationsAsRead(username) {
    const db = JSON.parse(localStorage.getItem('NEMO_NOTIFICATIONS_DB'));
    if (db[username]) {
        db[username].forEach(n => n.read = true);
        localStorage.setItem('NEMO_NOTIFICATIONS_DB', JSON.stringify(db));
    }
}

function renderNotificationsDropdown() {
    if (!activeUser) return;
    const db = JSON.parse(localStorage.getItem('NEMO_NOTIFICATIONS_DB'));
    const userNotifs = (db[activeUser.username] || []).slice().reverse();
    const dropdown = document.getElementById('notificationsDropdown');
    if (!dropdown) return;
    const trans = i18n[currentLang];

    if (userNotifs.length === 0) {
        dropdown.innerHTML = `<div class="notif-empty">🔔 ${trans.noNotifications}</div>`;
    } else {
        dropdown.innerHTML = userNotifs.map(n => {
            const msg = trans[n.messageKey] || n.messageKey;
            return `<div class="notif-item ${n.read ? '' : 'unread'}" onclick="markAllNotificationsAsRead('${activeUser.username}'); updateNotificationsBadge(); this.parentElement.remove();">
                <span>${msg}</span>
                <div style="font-size:10px;color:#9ca3af;margin-top:2px;">${n.timestamp}</div>
            </div>`;
        }).join('');
    }
}

function updateNotificationsBadge() {
    const badge = document.getElementById('notifBadge');
    const count = activeUser ? getUnreadNotificationsCount(activeUser.username) : 0;
    if (!badge) return;
    if (count > 0) {
        badge.innerText = count > 99 ? '99+' : count;
        badge.classList.remove('hidden');
    } else {
        badge.classList.add('hidden');
    }
}

function toggleNotificationsDropdown() {
    const dropdown = document.getElementById('notificationsDropdown');
    if (!dropdown) return;
    const isHidden = dropdown.classList.contains('hidden');
    // إغلاق أي قوائم أخرى
    dropdown.classList.toggle('hidden');
    if (!dropdown.classList.contains('hidden')) {
        renderNotificationsDropdown();
    }
}

// إغلاق قائمة الإشعارات عند النقر خارجها
document.addEventListener('click', function(e) {
    const dropdown = document.getElementById('notificationsDropdown');
    const bellBtn = document.getElementById('notifBellBtn');
    if (dropdown && !dropdown.classList.contains('hidden') && !dropdown.contains(e.target) && !bellBtn.contains(e.target)) {
        dropdown.classList.add('hidden');
    }
});

// ---------- التنبيهات العامة ----------
function showAppAlert(title, message, isSuccess = true) {
    document.getElementById('alertTitle').innerText = title;
    document.getElementById('alertMessage').innerHTML = message;
    document.getElementById('alertIcon').innerHTML = isSuccess
        ? '<i class="fa-solid fa-circle-check text-green-500"></i>'
        : '<i class="fa-solid fa-circle-exclamation text-red-500"></i>';
    document.getElementById('customAlert').classList.remove('hidden');
}
function closeCustomAlert() {
    document.getElementById('customAlert').classList.add('hidden');
}

function showConfirm(title, message, onConfirm) {
    _confirmCallback = onConfirm;
    const modal = document.getElementById('orderModal');
    const content = document.getElementById('modalContent');
    modal.classList.remove('hidden');
    content.innerHTML = `
        <div class="text-center space-y-3 text-xs">
            <div class="text-amber-500 text-3xl"><i class="fa-solid fa-circle-question"></i></div>
            <h4 class="font-black text-gray-900 dark:text-white text-sm">${title}</h4>
            <p class="text-gray-600 dark:text-gray-300">${message}</p>
            <div class="grid grid-cols-2 gap-2 pt-1">
                <button onclick="_confirmCallback && _confirmCallback(); closeOrderModal();" class="bg-red-600 text-white font-bold py-2.5 rounded-xl hover:bg-red-700 transition">نعم، تأكيد</button>
                <button onclick="closeOrderModal()" class="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white font-bold py-2.5 rounded-xl transition">إلغاء</button>
            </div>
        </div>`;
}

function triggerAuthPopup(mode = 'login') {
    authMode = mode;
    document.getElementById('authPopup').classList.remove('hidden');
    updateAuthPopupUI();
}
function closeAuthPopup() { document.getElementById('authPopup').classList.add('hidden'); }
function closeOrderModal() { document.getElementById('orderModal').classList.add('hidden'); }
function switchAuthMode() {
    authMode = (authMode === 'login') ? 'register' : 'login';
    updateAuthPopupUI();
}

function updateAuthPopupUI() {
    const title = document.getElementById('authPopupTitle');
    const btn = document.getElementById('authMainSubmitBtn');
    const toggle = document.getElementById('toggleAuthModeBtn');
    if (authMode === 'login') {
        title.innerText = currentLang === 'ar' ? "تسجيل الدخول للمتجر" : "Login to Store";
        btn.innerText = currentLang === 'ar' ? "دخول وثيق" : "Secure Login";
        toggle.innerText = currentLang === 'ar' ? "ليس لديك حساب؟ إنشاء حساب جديد" : "Don't have an account? Create new account";
    } else {
        title.innerText = currentLang === 'ar' ? "إنشاء حساب جديد بالكامل" : "Create Brand New Account";
        btn.innerText = currentLang === 'ar' ? "تسجيل الحساب وتفعيله" : "Register & Activate Account";
        toggle.innerText = currentLang === 'ar' ? "تمتلك حساباً بالفعل؟ سجل دخولك" : "Already have an account? Login";
    }
}

// ---------- المصادقة وتسجيل الدخول ----------
function handleAuthSubmit() {
    const userInp = document.getElementById('authUsername').value.trim();
    const passInp = document.getElementById('authPassword').value;
    const trans = i18n[currentLang];

    if (!userInp || !passInp) {
        showAppAlert(
            currentLang === 'ar' ? "بيانات ناقصة" : "Missing Data",
            currentLang === 'ar' ? "يرجى تعبئة حقول اسم المستخدم وكلمة السر." : "Please fill username and password fields.",
            false
        );
        return;
    }

    if (userInp === 'nemox123' && passInp === 'Sasuke123@') {
        activeUser = { username: 'nemox123', name: 'المدير نيمو', isAdmin: true, balance: 0 };
        localStorage.setItem('NEMO_ACTIVE_SESSION', JSON.stringify(activeUser));
        closeAuthPopup();
        updateApplicationAuthUI();
        showAppAlert(
            currentLang === 'ar' ? "ترحيب برتبة الإدارة" : "Admin Welcome",
            currentLang === 'ar' ? "أهلاً بك يا آدمن نيمو، تم فتح لوحة التحكم بنجاح." : "Welcome Admin Nemo."
        );
        return;
    }

    const subAdmins = JSON.parse(localStorage.getItem('NEMO_SUB_ADMINS_DB')) || [];
    const matchedSubAdmin = subAdmins.find(sa => sa.username === userInp && sa.password === passInp);
    if (matchedSubAdmin) {
        activeUser = {
            username: matchedSubAdmin.username,
            name: 'أدمن فرعي: ' + matchedSubAdmin.username,
            isAdmin: false,
            isSubAdmin: true,
            perms: matchedSubAdmin.perms,
            balance: 0
        };
        localStorage.setItem('NEMO_ACTIVE_SESSION', JSON.stringify(activeUser));
        closeAuthPopup();
        updateApplicationAuthUI();
        showAppAlert("مرحباً", `تم تسجيل دخول الأدمن الفرعي [ ${matchedSubAdmin.username} ] بنجاح.`);
        return;
    }

    let usersDB = JSON.parse(localStorage.getItem('NEMO_USERS_DB'));

    if (authMode === 'register') {
        if (usersDB.some(u => u.username.toLowerCase() === userInp.toLowerCase()) || userInp === 'nemox123') {
            showAppAlert(
                currentLang === 'ar' ? "اسم مستخدم مكرر" : "Username Taken",
                currentLang === 'ar' ? "اسم المستخدم هذا مأخوذ من قبل مستخدم آخر." : "Username already taken.",
                false
            );
            return;
        }
        const newUser = {
            username: userInp,
            password: passInp,
            name: userInp.toUpperCase(),
            email: '',
            phone: '',
            balance: 0,
            theme: 'light',
            lang: currentLang
        };
        usersDB.push(newUser);
        localStorage.setItem('NEMO_USERS_DB', JSON.stringify(usersDB));
        activeUser = newUser;
        localStorage.setItem('NEMO_ACTIVE_SESSION', JSON.stringify(activeUser));
        closeAuthPopup();
        updateApplicationAuthUI();
        showAppAlert(
            currentLang === 'ar' ? "تم إنشاء الحساب" : "Account Created",
            currentLang === 'ar' ? "مبارك لك! تم إنشاء حسابك بنجاح." : "Account registered successfully."
        );
    } else {
        const foundUser = usersDB.find(
            u => u.username.toLowerCase() === userInp.toLowerCase() && u.password === passInp
        );
        if (!foundUser) {
            showAppAlert(
                currentLang === 'ar' ? "فشل التوثيق" : "Authentication Failed",
                currentLang === 'ar' ? "اسم المستخدم أو كلمة المرور غير صحيحة." : "Invalid details.",
                false
            );
            return;
        }
        activeUser = foundUser;
        localStorage.setItem('NEMO_ACTIVE_SESSION', JSON.stringify(activeUser));
        closeAuthPopup();
        updateApplicationAuthUI();
        applyUserPreferences();
        // إظهار الإشعارات غير المقروءة عند تسجيل الدخول
        checkPendingNotifications();
        showAppAlert(
            currentLang === 'ar' ? "نجاح الدخول" : "Login Successful",
            `مرحباً بعودتك يا ${activeUser.name}.`
        );
    }
}

// فحص الإشعارات غير المقروءة وعرضها كتوست
function checkPendingNotifications() {
    if (!activeUser) return;
    const db = JSON.parse(localStorage.getItem('NEMO_NOTIFICATIONS_DB'));
    const userNotifs = (db[activeUser.username] || []).filter(n => !n.read);
    const trans = i18n[currentLang];
    // عرض أول 3 إشعارات كتوست
    userNotifs.slice(0, 3).forEach(n => {
        const msg = trans[n.messageKey] || n.messageKey;
        showToast(msg, 'fa-bell', 5000);
    });
    // تعليم الكل كمقروء
    if (userNotifs.length > 0) {
        markAllNotificationsAsRead(activeUser.username);
        updateNotificationsBadge();
    }
}

// ---------- التفضيلات ----------
function changeThemeOption(theme) {
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    if (activeUser && !activeUser.isAdmin) {
        activeUser.theme = theme;
        saveUserToDBAsync();
    }
}

function changeLanguageOption(lang) {
    currentLang = lang;
    if (lang === 'en') {
        document.documentElement.dir = 'ltr';
        document.documentElement.lang = 'en';
    } else {
        document.documentElement.dir = 'rtl';
        document.documentElement.lang = 'ar';
    }
    if (activeUser && !activeUser.isAdmin) {
        activeUser.lang = lang;
        saveUserToDBAsync();
    }
    updateTranslation();
    renderMainProducts();
    renderAccountsStore();
}

function saveUserToDBAsync() {
    let usersDB = JSON.parse(localStorage.getItem('NEMO_USERS_DB'));
    let idx = usersDB.findIndex(u => u.username === activeUser.username);
    if (idx !== -1) {
        usersDB[idx] = activeUser;
        localStorage.setItem('NEMO_USERS_DB', JSON.stringify(usersDB));
    }
}

function applyUserPreferences() {
    if (activeUser) {
        if (activeUser.theme === 'dark') {
            document.documentElement.classList.add('dark');
            if (document.getElementById('settingsThemeSelect'))
                document.getElementById('settingsThemeSelect').value = 'dark';
        }
        if (activeUser.lang === 'en') {
            currentLang = 'en';
            document.documentElement.dir = 'ltr';
            if (document.getElementById('settingsLangSelect'))
                document.getElementById('settingsLangSelect').value = 'en';
        }
        if (document.getElementById('settingsEmail'))
            document.getElementById('settingsEmail').value = activeUser.email || '';
        if (document.getElementById('settingsPhone'))
            document.getElementById('settingsPhone').value = activeUser.phone || '';
        updateTranslation();
    }
}

function checkPasswordStrength(val) {
    const meter = document.getElementById('passStrengthMeter');
    if (!val) {
        meter.innerText = "قوة كلمة المرور: لم يتم الإدخال";
        meter.className = "mt-1.5 font-bold text-[10px] text-gray-400";
        return;
    }
    if (val.length < 6) {
        meter.innerText = "🔴 ضعيفة جداً";
        meter.className = "mt-1.5 font-bold text-[10px] text-red-500";
    } else {
        meter.innerText = "🟢 قوية وآمنة تماماً";
        meter.className = "mt-1.5 font-bold text-[10px] text-green-600";
    }
}

// ---------- تحديث الأسعار ----------
function updateGlobalPrices() {
    const prices = {
        auto_100: parseFloat(document.getElementById('price_auto_100').value) || 4400,
        auto_200: parseFloat(document.getElementById('price_auto_200').value) || 8800,
        auto_500: parseFloat(document.getElementById('price_auto_500').value) || 21000
    };
    localStorage.setItem('NEMO_PRICES', JSON.stringify(prices));
    showAppAlert("تحديث الأسعار", "تم تعديل الأسعار بنجاح.");
    renderMainProducts();
}

// ---------- عرض المنتجات ----------
function renderMainProducts() {
    const prices = JSON.parse(localStorage.getItem('NEMO_PRICES'));
    const trans = i18n[currentLang];

    document.getElementById('sectionAuto').innerHTML = `
        <div class="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-2xl p-5 text-center flex flex-col justify-between items-center shadow-sm">
            <div class="w-12 h-12 bg-purple-50 dark:bg-gray-700 rounded-full flex items-center justify-center text-brandPurple text-xl mb-2"><i class="fa-solid fa-gem"></i></div>
            <h3 class="font-bold text-sm text-gray-900 dark:text-white">100 ${trans.gemUnit}</h3>
            <span class="text-base font-black text-brandPurple mb-4">${prices.auto_100.toLocaleString()} ${trans.currency}</span>
            <button onclick="openOrderModal('auto', 100, ${prices.auto_100})" class="w-full bg-brandPurple text-white font-bold py-2.5 rounded-xl text-xs hover:bg-brandPurpleHover transition">${trans.autoChargeBtn}</button>
        </div>
        <div class="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-2xl p-5 text-center flex flex-col justify-between items-center shadow-sm">
            <div class="w-12 h-12 bg-purple-50 dark:bg-gray-700 rounded-full flex items-center justify-center text-brandPurple text-xl mb-2"><i class="fa-solid fa-gem"></i></div>
            <h3 class="font-bold text-sm text-gray-900 dark:text-white">200 ${trans.gemUnit}</h3>
            <span class="text-base font-black text-brandPurple mb-4">${prices.auto_200.toLocaleString()} ${trans.currency}</span>
            <button onclick="openOrderModal('auto', 200, ${prices.auto_200})" class="w-full bg-brandPurple text-white font-bold py-2.5 rounded-xl text-xs hover:bg-brandPurpleHover transition">${trans.autoChargeBtn}</button>
        </div>
        <div class="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-2xl p-5 text-center flex flex-col justify-between items-center shadow-sm">
            <div class="w-12 h-12 bg-purple-50 dark:bg-gray-700 rounded-full flex items-center justify-center text-brandPurple text-xl mb-2"><i class="fa-solid fa-gem"></i></div>
            <h3 class="font-bold text-sm text-gray-900 dark:text-white">500 ${trans.gemUnit}</h3>
            <span class="text-base font-black text-brandPurple mb-4">${prices.auto_500.toLocaleString()} ${trans.currency}</span>
            <button onclick="openOrderModal('auto', 500, ${prices.auto_500})" class="w-full bg-brandPurple text-white font-bold py-2.5 rounded-xl text-xs hover:bg-brandPurpleHover transition">${trans.autoChargeBtn}</button>
        </div>
    `;

    document.getElementById('sectionManual').innerHTML = `
        <div class="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-2xl p-5 text-center flex flex-col justify-between items-center shadow-sm">
            <div class="w-12 h-12 bg-gray-50 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-700 dark:text-gray-200 text-xl mb-2"><i class="fa-solid fa-ticket"></i></div>
            <h3 class="font-bold text-sm text-gray-900 dark:text-white">${trans.codeUnit} 100 ${trans.gemUnit}</h3>
            <span class="text-base font-black text-brandPurple mb-4">${prices.auto_100.toLocaleString()} ${trans.currency}</span>
            <button onclick="openOrderModal('manual', 100, ${prices.auto_100})" class="w-full bg-brandPurple text-white font-bold py-2.5 rounded-xl text-xs hover:bg-brandPurpleHover transition">${trans.buyCodeBtn}</button>
        </div>
        <div class="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-2xl p-5 text-center flex flex-col justify-between items-center shadow-sm">
            <div class="w-12 h-12 bg-gray-50 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-700 dark:text-gray-200 text-xl mb-2"><i class="fa-solid fa-ticket"></i></div>
            <h3 class="font-bold text-sm text-gray-900 dark:text-white">${trans.codeUnit} 200 ${trans.gemUnit}</h3>
            <span class="text-base font-black text-brandPurple mb-4">${prices.auto_200.toLocaleString()} ${trans.currency}</span>
            <button onclick="openOrderModal('manual', 200, ${prices.auto_200})" class="w-full bg-brandPurple text-white font-bold py-2.5 rounded-xl text-xs hover:bg-brandPurpleHover transition">${trans.buyCodeBtn}</button>
        </div>
        <div class="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-2xl p-5 text-center flex flex-col justify-between items-center shadow-sm">
            <div class="w-12 h-12 bg-gray-50 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-700 dark:text-gray-200 text-xl mb-2"><i class="fa-solid fa-ticket"></i></div>
            <h3 class="font-bold text-sm text-gray-900 dark:text-white">${trans.codeUnit} 500 ${trans.gemUnit}</h3>
            <span class="text-base font-black text-brandPurple mb-4">${prices.auto_500.toLocaleString()} ${trans.currency}</span>
            <button onclick="openOrderModal('manual', 500, ${prices.auto_500})" class="w-full bg-brandPurple text-white font-bold py-2.5 rounded-xl text-xs hover:bg-brandPurpleHover transition">${trans.buyCodeBtn}</button>
        </div>
    `;
}

// ---------- فحص الإشعارات الحمراء للدعم ----------
function checkRedUpdateDotsVisibility() {
    if (!activeUser || activeUser.isAdmin) {
        document.getElementById('sidebarSupportDot').classList.add('hidden');
        document.getElementById('headerSupportDot').classList.add('hidden');
        return;
    }
    const ticketsDB = JSON.parse(localStorage.getItem('NEMO_TICKETS_DB'));
    const myTicket = ticketsDB[activeUser.username];
    if (myTicket && myTicket.messages && myTicket.messages.length > 0) {
        const lastMsg = myTicket.messages[myTicket.messages.length - 1];
        if (lastMsg.sender === 'admin') {
            document.getElementById('sidebarSupportDot').classList.remove('hidden');
            document.getElementById('headerSupportDot').classList.remove('hidden');
            return;
        }
    }
    document.getElementById('sidebarSupportDot').classList.add('hidden');
    document.getElementById('headerSupportDot').classList.add('hidden');
}

// ---------- تحديث واجهة المستخدم ----------
function updateApplicationAuthUI() {
    const topAuthBtn = document.getElementById('topAuthBtn');
    const adminBadge = document.getElementById('adminBadge');
    const adminPanelSection = document.getElementById('adminPanelSection');
    const sidebarUserInfo = document.getElementById('sidebarUserInfo');
    const logoutContainer = document.getElementById('sidebarLogoutContainer');
    const trans = i18n[currentLang];

    if (activeUser && !activeUser.isAdmin && !activeUser.isSubAdmin) {
        let usersDB = JSON.parse(localStorage.getItem('NEMO_USERS_DB'));
        let currentInDB = usersDB.find(u => u.username === activeUser.username);
        if (currentInDB) activeUser = currentInDB;
    }

    document.getElementById('walletLiveBalanceText').innerText =
        (activeUser ? activeUser.balance.toLocaleString() : "0") + ` ${trans.currency}`;

    if (activeUser) {
        topAuthBtn.innerHTML = `
            <div class="bg-gray-50 dark:bg-gray-700 px-3 py-1.5 rounded-xl border dark:border-gray-600 flex items-center gap-1.5">
                <div class="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                <span class="text-xs font-black text-gray-800 dark:text-white">${activeUser.name}</span>
            </div>
        `;
        sidebarUserInfo.innerHTML = `
            <p class="font-bold text-gray-800 dark:text-white text-xs">${activeUser.name}</p>
            <span class="text-[9px] bg-green-50 text-green-600 font-bold px-2 py-0.5 rounded-full mt-1 inline-block">${trans.activeAccountBadge}</span>
        `;
        logoutContainer.classList.remove('hidden');
        if (document.getElementById('settingsName'))
            document.getElementById('settingsName').value = activeUser.name;

        if (activeUser.isAdmin) {
            adminBadge.classList.remove('hidden');
            adminPanelSection.classList.remove('hidden');
            const prices = JSON.parse(localStorage.getItem('NEMO_PRICES'));
            document.getElementById('price_auto_100').value = prices.auto_100;
            document.getElementById('price_auto_200').value = prices.auto_200;
            document.getElementById('price_auto_500').value = prices.auto_500;
            refreshAdminOrdersList();
            refreshAdminTicketsList();
            refreshAdminUsersControlList();
            renderSubAdminsPanel();
        } else if (activeUser.isSubAdmin) {
            adminBadge.classList.remove('hidden');
            adminBadge.innerHTML = '<i class="fa-solid fa-user-shield"></i> <span>أدمن فرعي</span>';
            adminPanelSection.classList.remove('hidden');
            if (activeUser.perms && activeUser.perms.manageOrders) refreshAdminOrdersList();
            else {
                const oc = document.getElementById('adminOrdersContainer');
                if (oc) oc.innerHTML = '<p class="text-gray-400 text-center text-[10px]">لا تملك صلاحية هذا القسم.</p>';
            }
            if (activeUser.perms && activeUser.perms.supportTickets) refreshAdminTicketsList();
            else {
                const tc = document.getElementById('adminTicketsContainer');
                if (tc) tc.innerHTML = '<p class="text-gray-400 text-center text-[10px]">لا تملك صلاحية هذا القسم.</p>';
            }
            const uc = document.getElementById('adminUsersControlContainer');
            if (uc) uc.innerHTML = '<p class="text-gray-400 text-center text-[10px]">هذا القسم للأدمن الرئيسي فقط.</p>';
        } else {
            adminBadge.classList.add('hidden');
            adminPanelSection.classList.add('hidden');
        }
    } else {
        topAuthBtn.innerHTML = `
            <button onclick="triggerAuthPopup('login')" class="bg-gray-100 text-gray-700 px-3 py-2 rounded-xl text-xs font-bold transition hover:bg-gray-200">${trans.loginHeaderBtn}</button>
            <button onclick="triggerAuthPopup('register')" class="bg-brandPurple text-white px-3 py-2 rounded-xl text-xs font-bold transition hover:bg-brandPurpleHover shadow-sm">${trans.registerHeaderBtn}</button>
        `;
        sidebarUserInfo.innerHTML = trans.guestNotice;
        logoutContainer.classList.add('hidden');
        adminBadge.classList.add('hidden');
        adminPanelSection.classList.add('hidden');
    }
    renderAccountsStore();
    renderUserTicketMessages();
    checkRedUpdateDotsVisibility();
    updateNotificationsBadge();
}

// ... (باقي الدوال كما هي مع التعديلات المطلوبة)

/* 
   تنبيه: نظراً لطول الكود، سأكتفي بإظهار الدوال المعدلة والمضافة الجديدة فقط،
   أما باقي الدوال (refreshAdminUsersControlList, adminDeleteUserAccount, triggerLogout,
   toggleSidebar, navigateTo, saveAdvancedSettings, submitWalletFillRequest, switchCategory,
   renderAccountsStore, viewAccountDetailsPage, addToCartItems, renderCartPage, removeFromCart,
   triggerCartCheckout, submitCartReceiptToAdmin, triggerAccountDirectPurchase, openOrderModal,
   proceedAutoCharge, finalizeAutoCharge, processBotManualCodeDistribution,
   showPurchasedCodePage, renderMyCodesPage, renderUserOrdersLog, renderUserTicketMessages,
   sendPageUserMessage, createNewTicket, refreshAdminTicketsList, sendAdminReply,
   promptCloseTicket, closeTicketAndProcess, refreshAdminOrdersList, adminAddNewAccount,
   adminDeleteAccount, adminEditAccount, saveEditedAccount, adminContactClient,
   adminOpenTicketForUser, renderSubAdminsPanel, addSubAdmin, removeSubAdmin,
   switchAdminTab, adminAddManualCode, renderManualCodesAdmin, adminDeleteManualCode,
   renderAdminAccountsList, checkAutoLoginSession) 
   فسيتم نسخها كما هي بدون تغيير، مع تعديل adminAddNewAccount لدعم الصور المتعددة
   وتعديل approveAdminOrder لإرسال إشعار عند إكمال الطلب.
*/

// ---------- نسخة محدثة من adminAddNewAccount (عدد غير محدود من الصور، أي صيغة) ----------
function adminAddNewAccount() {
    const name = document.getElementById('accInputName').value.trim();
    const price = document.getElementById('accInputPrice').value;
    const email = document.getElementById('accInputEmail').value.trim();
    const pass = document.getElementById('accInputPass').value.trim();
    const desc = document.getElementById('accInputDesc').value.trim() || "عرض حصري مضاف حديثاً بنظام التسليم التلقائي.";
    const fileInput = document.getElementById('accInputFileJpg');

    if (!name || !price || !email || !pass) {
        showAppAlert("خطأ", "يرجى تعبئة كافة الحقول لنشر الحساب.", false);
        return;
    }
    if (!fileInput.files || fileInput.files.length === 0) {
        showAppAlert("صورة مفقودة", "يجب رفع صورة واحدة على الأقل للحساب.", false);
        return;
    }

    const files = Array.from(fileInput.files);
    const readers = files.map(file => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = e => resolve(e.target.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    });

    Promise.all(readers).then(images => {
        let inventory = JSON.parse(localStorage.getItem('NEMO_INVENTORY_DB'));
        inventory.push({
            id: Date.now(),
            name,
            desc,
            price: parseFloat(price),
            email,
            pass,
            isSold: false,
            images: images  // مصفوفة صور (عدد غير محدود)
        });
        localStorage.setItem('NEMO_INVENTORY_DB', JSON.stringify(inventory));
        showAppAlert("تم النشر بنجاح", `تم إضافة الحساب مع ${images.length} صورة بنجاح.`);
        document.getElementById('accInputName').value = '';
        document.getElementById('accInputPrice').value = '';
        document.getElementById('accInputEmail').value = '';
        document.getElementById('accInputPass').value = '';
        document.getElementById('accInputDesc').value = '';
        fileInput.value = '';
        renderAccountsStore();
    }).catch(() => {
        showAppAlert("خطأ", "فشل في قراءة الصور. حاول مرة أخرى.", false);
    });
}

// ---------- نسخة محدثة من approveAdminOrder (مع إشعار للمستخدم) ----------
function approveAdminOrder(id) {
    showConfirm('تأكيد الطلب', 'هل تريد تأكيد هذا الطلب وتسليمه للعميل؟', () => {
        let ordersDB = JSON.parse(localStorage.getItem('NEMO_ORDERS_DB'));
        const order = ordersDB.find(o => o.id === id);
        if (order) {
            order.status = 'تم التسليم';
            const trans = i18n[currentLang];

            // إرسال إشعار للمستخدم
            if (order.user) {
                if (order.type.includes('شحن جواهر تلقائي') || order.type.includes('Auto')) {
                    addNotification(order.user, 'orderCompletedMsg', 'order');
                } else if (order.type === 'شراء حسابات من السلة') {
                    addNotification(order.user, 'orderCompletedMsg', 'order');
                }

                // إذا كان المستخدم مسجلاً دخوله حالياً، أظهر له توست فوري
                if (activeUser && activeUser.username === order.user) {
                    showToast(trans.orderCompletedMsg, 'fa-circle-check', 6000);
                }
            }

            if (order.type === 'شراء حسابات من السلة') {
                let inventory = JSON.parse(localStorage.getItem('NEMO_INVENTORY_DB'));
                order.itemsAttached.forEach(item => {
                    const matched = inventory.find(a => a.id === item.id);
                    if (matched) matched.isSold = true;
                });
                localStorage.setItem('NEMO_INVENTORY_DB', JSON.stringify(inventory));
                renderAccountsStore();
                const deliveredInfo = order.itemsAttached
                    .map(item => `📦 الحساب: [${item.name}] <br> اليوزر: ${item.email} <br> الباسورد: ${item.pass}`)
                    .join('<br><br>');
                showAppAlert("بيانات التسليم", `<div class="text-right space-y-1">${deliveredInfo}</div>`);
            } else if (order.type === 'شحن محفظة') {
                let usersDB = JSON.parse(localStorage.getItem('NEMO_USERS_DB'));
                let matchedUser = usersDB.find(u => u.username === order.user);
                if (matchedUser) {
                    matchedUser.balance += order.amount || 50000;
                    localStorage.setItem('NEMO_USERS_DB', JSON.stringify(usersDB));
                }
            }
        }
        localStorage.setItem('NEMO_ORDERS_DB', JSON.stringify(ordersDB));
        refreshAdminOrdersList();
        updateApplicationAuthUI();
    });
}

// ---------- دالة فحص الجلسة السابقة ----------
function checkAutoLoginSession() {
    const savedSession = localStorage.getItem('NEMO_ACTIVE_SESSION');
    if (savedSession) {
        const parsed = JSON.parse(savedSession);
        if (parsed.isAdmin) {
            activeUser = parsed;
        } else {
            let usersDB = JSON.parse(localStorage.getItem('NEMO_USERS_DB'));
            let found = usersDB.find(u => u.username === parsed.username);
            if (found) activeUser = found;
        }
        applyUserPreferences();
    }
}

// ========== دوال إدارة الحسابات، الأدمن الفرعي، التبويبات، الأكواد (نسخ كامل دون تغيير) ==========
// [هنا يتم لصق جميع الدوال المتبقية من الكود الأصلي كما هي بدون أي تعديل]
// refreshAdminUsersControlList, adminDeleteUserAccount, triggerLogout, toggleSidebar,
// navigateTo, saveAdvancedSettings, submitWalletFillRequest, switchCategory,
// renderAccountsStore, viewAccountDetailsPage, addToCartItems, renderCartPage,
// removeFromCart, triggerCartCheckout, submitCartReceiptToAdmin,
// triggerAccountDirectPurchase, openOrderModal, proceedAutoCharge,
// finalizeAutoCharge, processBotManualCodeDistribution, showPurchasedCodePage,
// renderMyCodesPage, renderUserOrdersLog, renderUserTicketMessages,
// sendPageUserMessage, createNewTicket, refreshAdminTicketsList, sendAdminReply,
// promptCloseTicket, closeTicketAndProcess, refreshAdminOrdersList,
// rejectAdminOrder, adminDeleteAccount, adminEditAccount, saveEditedAccount,
// adminContactClient, adminOpenTicketForUser, renderSubAdminsPanel, addSubAdmin,
// removeSubAdmin, switchAdminTab, adminAddManualCode, renderManualCodesAdmin,
// adminDeleteManualCode, renderAdminAccountsList

// ========== تهيئة الصفحة عند التحميل ==========
checkAutoLoginSession();
updateTranslation();
renderMainProducts();
updateApplicationAuthUI();