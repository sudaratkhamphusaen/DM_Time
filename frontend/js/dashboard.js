'use strict';

/* Date helpers and mock data */
const today = new Date();
today.setHours(0, 0, 0, 0);

function toDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function fromDateKey(key) {
    const [year, month, day] = key.split('-').map(Number);
    return new Date(year, month - 1, day);
}

function startOfMonth(date) {
    return new Date(date.getFullYear(), date.getMonth(), 1);
}

function dateInRelativeMonth(monthOffset, day) {
    return new Date(today.getFullYear(), today.getMonth() + monthOffset, day);
}

function keyInRelativeMonth(monthOffset, day) {
    return toDateKey(dateInRelativeMonth(monthOffset, day));
}

function createCalendarEntry({ afternoon = [], continuous = [], leaves = [], holiday = null } = {}) {
    return { afternoon, continuous, leaves, holiday };
}

const calendarData = {
    [keyInRelativeMonth(-1, 12)]: createCalendarEntry({
        afternoon: ['พิมพ์ชนก'],
    }),
    [keyInRelativeMonth(-1, 21)]: createCalendarEntry({
        continuous: ['ธนา'],
        leaves: [{
            name: 'กิตติ',
            leaveType: 'ลาพักร้อน',
            paymentSource: 'welfare-leave',
        }],
    }),
    [keyInRelativeMonth(0, 4)]: createCalendarEntry({
        afternoon: ['กิตติ', 'พิมพ์ชนก'],
    }),
    [keyInRelativeMonth(0, 7)]: createCalendarEntry({
        continuous: ['อรทัย'],
    }),
    [keyInRelativeMonth(0, 10)]: createCalendarEntry({
        leaves: [
            {
                name: 'ธนา',
                leaveType: 'ลาพักร้อน',
                paymentSource: 'welfare-leave',
            },
            {
                name: 'มณีรัตน์',
                leaveType: 'ลาป่วย',
                paymentSource: 'welfare-leave',
            },
        ],
    }),
    [keyInRelativeMonth(0, 14)]: createCalendarEntry({
        holiday: 'วันหยุดบริษัทประจำไตรมาส',
    }),
    [keyInRelativeMonth(0, 18)]: createCalendarEntry({
        afternoon: ['กิตติ', 'พิมพ์ชนก', 'ธนา'],
        continuous: ['อรทัย'],
        leaves: [{
            name: 'มณีรัตน์',
            leaveType: 'ลากิจ',
            paymentSource: 'accumulated-special-hours',
            paymentDescription: 'ใช้ชั่วโมงพิเศษ',
            startTime: '17:00',
            endTime: '18:00',
        }],
    }),
    [keyInRelativeMonth(0, 22)]: createCalendarEntry({
        afternoon: ['มณีรัตน์'],
    }),
    [keyInRelativeMonth(0, 26)]: createCalendarEntry({
        continuous: ['ธนา', 'กิตติ'],
        leaves: [{
            name: 'พิมพ์ชนก',
            leaveType: 'ลากิจ',
            paymentSource: 'welfare-leave',
        }],
    }),
    [keyInRelativeMonth(1, 6)]: createCalendarEntry({
        afternoon: ['อรทัย', 'มณีรัตน์'],
    }),
    [keyInRelativeMonth(1, 11)]: createCalendarEntry({
        continuous: ['พิมพ์ชนก'],
    }),
    [keyInRelativeMonth(1, 17)]: createCalendarEntry({
        holiday: 'วันหยุดบริษัท',
    }),
};

const profile = {
    fullName: 'Narin Chantarat',
    username: 'narin.c',
    role: 'Assistant Manager',
    department: 'Operations',
    accountStatus: 'Active',
    imageDataUrl: null,
};

const now = Date.now();
let notifications = [
    {
        id: 1,
        type: 'Schedule',
        message: 'มีการปรับตารางเวรพิเศษของทีม',
        receivedAt: new Date(now - 12 * 60 * 1000),
        unread: true,
        target: { view: 'calendar', date: keyInRelativeMonth(0, 18) },
    },
    {
        id: 2,
        type: 'Leave',
        message: 'มีรายละเอียดวันลาที่อัปเดตล่าสุด',
        receivedAt: new Date(now - 55 * 60 * 1000),
        unread: true,
        target: { view: 'calendar', date: keyInRelativeMonth(0, 10) },
    },
    {
        id: 3,
        type: 'Holiday',
        message: 'ประกาศวันหยุดบริษัทประจำไตรมาส',
        receivedAt: new Date(now - 3 * 60 * 60 * 1000),
        unread: true,
        target: { view: 'calendar', date: keyInRelativeMonth(0, 14) },
    },
    {
        id: 4,
        type: 'Account',
        message: 'ตรวจสอบข้อมูลโปรไฟล์ของคุณให้เป็นปัจจุบัน',
        receivedAt: new Date(now - 8 * 60 * 60 * 1000),
        unread: true,
        target: { view: 'profile' },
    },
    {
        id: 5,
        type: 'Schedule',
        message: 'ตารางเวรต่อเนื่องได้รับการยืนยันแล้ว',
        receivedAt: new Date(now - 26 * 60 * 60 * 1000),
        unread: false,
        target: { view: 'calendar', date: keyInRelativeMonth(0, 7) },
    },
    {
        id: 6,
        type: 'Schedule',
        message: 'เพิ่มรายชื่อผู้เข้าเวรบ่ายในเดือนถัดไป',
        receivedAt: new Date(now - 2 * 24 * 60 * 60 * 1000),
        unread: false,
        target: { view: 'calendar', date: keyInRelativeMonth(1, 6) },
    },
    {
        id: 7,
        type: 'Leave',
        message: 'บันทึกรายการลาของเดือนก่อนหน้าแล้ว',
        receivedAt: new Date(now - 4 * 24 * 60 * 60 * 1000),
        unread: false,
        target: { view: 'calendar', date: keyInRelativeMonth(-1, 21) },
    },
    {
        id: 8,
        type: 'Holiday',
        message: 'เพิ่มวันหยุดบริษัทในเดือนถัดไป',
        receivedAt: new Date(now - 7 * 24 * 60 * 60 * 1000),
        unread: false,
        target: { view: 'calendar', date: keyInRelativeMonth(1, 17) },
    },
];

/* DOM references */
const elements = {
    pageTitle: document.querySelector('#page-title'),
    backToTeamCalendar: document.querySelector('#back-to-team-calendar'),
    teamCalendarView: document.querySelector('#team-calendar-view'),
    notificationsView: document.querySelector('#notifications-view'),
    profileView: document.querySelector('#profile-view'),
    placeholderView: document.querySelector('#placeholder-view'),
    placeholderTitle: document.querySelector('#placeholder-title'),

    navigationMenuButton: document.querySelector('#navigation-menu-button'),
    navigationDrawer: document.querySelector('#navigation-drawer'),
    navigationDrawerClose: document.querySelector('#navigation-drawer-close'),
    navigationScrim: document.querySelector('#navigation-scrim'),
    navigationItems: [...document.querySelectorAll('[data-main-menu]')],
    managementNavigationItem: document.querySelector('[data-main-menu="management"]'),

    notificationAnchor: document.querySelector('#notification-anchor'),
    notificationButton: document.querySelector('#notification-button'),
    notificationBadge: document.querySelector('#notification-badge'),
    notificationPanel: document.querySelector('#notification-panel'),
    notificationPanelCount: document.querySelector('#notification-panel-count'),
    notificationPanelList: document.querySelector('#notification-panel-list'),
    panelMarkAllRead: document.querySelector('#panel-mark-all-read'),
    viewAllNotifications: document.querySelector('#view-all-notifications'),
    notificationCenterList: document.querySelector('#notification-center-list'),
    centerMarkAllRead: document.querySelector('#center-mark-all-read'),
    notificationTabs: [...document.querySelectorAll('[data-notification-tab]')],

    profileAnchor: document.querySelector('#profile-anchor'),
    profileButton: document.querySelector('#profile-button'),
    profileMenu: document.querySelector('#profile-menu'),
    openProfile: document.querySelector('#open-profile'),
    profileInitials: [...document.querySelectorAll('[data-profile-initials]')],
    profileImages: [...document.querySelectorAll('[data-profile-image]')],
    profilePhotoInput: document.querySelector('#profile-photo-input'),
    profilePhotoUpload: document.querySelector('#profile-photo-upload'),
    profilePhotoRemove: document.querySelector('#profile-photo-remove'),
    profilePhotoStatus: document.querySelector('#profile-photo-status'),
    profileFullName: document.querySelector('#profile-full-name'),
    profileUsername: document.querySelector('#profile-username'),
    profileRole: document.querySelector('#profile-role'),
    profileDepartment: document.querySelector('#profile-department'),
    profileAccountStatus: document.querySelector('#profile-account-status'),

    passwordForm: document.querySelector('#password-change-form'),
    currentPassword: document.querySelector('#current-password'),
    newPassword: document.querySelector('#new-password'),
    confirmNewPassword: document.querySelector('#confirm-new-password'),
    passwordFormStatus: document.querySelector('#password-form-status'),
    cancelPasswordChange: document.querySelector('#cancel-password-change'),

    openLogoutDialog: document.querySelector('#open-logout-dialog'),
    logoutDialog: document.querySelector('#logout-dialog'),
    confirmLogout: document.querySelector('#confirm-logout'),

    calendarMonth: document.querySelector('#calendar-month'),
    calendarDays: document.querySelector('#calendar-days'),
    previousMonth: document.querySelector('#previous-month'),
    nextMonth: document.querySelector('#next-month'),
    currentMonth: document.querySelector('#current-month'),
    monthYearAnchor: document.querySelector('#month-year-anchor'),
    monthYearButton: document.querySelector('#month-year-button'),
    monthYearPicker: document.querySelector('#month-year-picker'),
    monthPickerSelect: document.querySelector('#month-picker-select'),
    yearPickerInput: document.querySelector('#year-picker-input'),
    dailyDetails: document.querySelector('#daily-details'),
    dailyDetailsTitle: document.querySelector('#daily-details-title'),
    dailyDetailsContent: document.querySelector('#daily-details-content'),
};

const views = {
    'team-calendar': elements.teamCalendarView,
    notifications: elements.notificationsView,
    profile: elements.profileView,
    placeholder: elements.placeholderView,
};

const viewTitles = {
    'team-calendar': 'Team Calendar',
    notifications: 'Notifications',
    profile: 'My Profile',
    placeholder: 'Coming Soon',
};

const monthFormatter = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
});

const fullDateFormatter = new Intl.DateTimeFormat('th-TH-u-ca-gregory', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
});

const notificationDateFormatter = new Intl.DateTimeFormat('th-TH-u-ca-gregory', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
});

let activeView = 'team-calendar';
let activeNotificationTab = 'all';
let displayedMonth = startOfMonth(today);
let selectedDateKey = null;
let activeMainMenu = 'team-calendar';
const permanentNavigationMedia = window.matchMedia('(min-width: 48rem)');

/* Shared view and popover behavior */
function setView(viewName, { focusTitle = true, title = null } = {}) {
    activeView = viewName;

    Object.entries(views).forEach(([name, view]) => {
        view.hidden = name !== viewName;
    });

    elements.pageTitle.textContent = title || viewTitles[viewName];
    elements.backToTeamCalendar.hidden = viewName === 'team-calendar';
    closeNotificationPanel();
    closeProfileMenu();
    closeMonthYearPicker();
    closeNavigationDrawer();

    if (viewName === 'team-calendar') {
        setActiveMainMenu('team-calendar');
    }

    if (viewName === 'notifications') {
        renderNotificationCenter();
    }

    if (viewName === 'profile') {
        renderProfile();
    }

    window.scrollTo(0, 0);

    if (focusTitle) {
        requestAnimationFrame(() => elements.pageTitle.focus());
    }
}

function closeNotificationPanel() {
    elements.notificationPanel.hidden = true;
    elements.notificationButton.setAttribute('aria-expanded', 'false');
}

function closeProfileMenu() {
    elements.profileMenu.hidden = true;
    elements.profileButton.setAttribute('aria-expanded', 'false');
}

function closeMonthYearPicker() {
    elements.monthYearPicker.hidden = true;
    elements.monthYearButton.setAttribute('aria-expanded', 'false');
}

function toggleMonthYearPicker() {
    const shouldOpen = elements.monthYearPicker.hidden;
    closeNotificationPanel();
    closeProfileMenu();
    closeNavigationDrawer();
    elements.monthYearPicker.hidden = !shouldOpen;
    elements.monthYearButton.setAttribute('aria-expanded', String(shouldOpen));

    if (shouldOpen) {
        elements.monthPickerSelect.focus();
    }
}

function setActiveMainMenu(menuName) {
    activeMainMenu = menuName;

    elements.navigationItems.forEach((item) => {
        const isActive = item.dataset.mainMenu === menuName;
        item.classList.toggle('is-active', isActive);

        if (isActive) {
            item.setAttribute('aria-current', 'page');
        } else {
            item.removeAttribute('aria-current');
        }
    });
}

function openNavigationDrawer() {
    if (permanentNavigationMedia.matches) {
        return;
    }

    closeNotificationPanel();
    closeProfileMenu();
    closeMonthYearPicker();
    elements.navigationScrim.hidden = false;
    elements.navigationDrawer.hidden = false;
    elements.navigationDrawer.setAttribute('aria-hidden', 'false');
    elements.navigationMenuButton.setAttribute('aria-expanded', 'true');
    document.body.classList.add('navigation-open');
    elements.navigationDrawerClose.focus();
}

function closeNavigationDrawer({ restoreFocus = false } = {}) {
    if (permanentNavigationMedia.matches) {
        elements.navigationScrim.hidden = true;
        elements.navigationDrawer.hidden = false;
        elements.navigationDrawer.setAttribute('aria-hidden', 'false');
        elements.navigationMenuButton.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('navigation-open');
        return;
    }

    const wasOpen = !elements.navigationDrawer.hidden;
    elements.navigationScrim.hidden = true;
    elements.navigationDrawer.hidden = true;
    elements.navigationDrawer.setAttribute('aria-hidden', 'true');
    elements.navigationMenuButton.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('navigation-open');

    if (wasOpen && restoreFocus) {
        elements.navigationMenuButton.focus();
    }
}

function configureNavigationMode() {
    if (permanentNavigationMedia.matches) {
        elements.navigationScrim.hidden = true;
        elements.navigationDrawer.hidden = false;
        elements.navigationDrawer.setAttribute('aria-hidden', 'false');
        elements.navigationMenuButton.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('navigation-open');
        return;
    }

    closeNavigationDrawer();
}

function openMainMenuItem(item) {
    const menuName = item.dataset.mainMenu;
    const label = item.dataset.menuLabel;
    setActiveMainMenu(menuName);

    if (menuName === 'team-calendar') {
        setView('team-calendar');
        return;
    }

    elements.placeholderTitle.textContent = label;
    setView('placeholder', { title: label });
}

function configureRoleBasedNavigation() {
    elements.managementNavigationItem.hidden = profile.role !== 'Assistant Manager';
}

function toggleNotificationPanel() {
    const shouldOpen = elements.notificationPanel.hidden;
    closeProfileMenu();
    closeMonthYearPicker();
    closeNavigationDrawer();
    elements.notificationPanel.hidden = !shouldOpen;
    elements.notificationButton.setAttribute('aria-expanded', String(shouldOpen));

    if (shouldOpen) {
        renderNotificationPanel();
    }
}

function toggleProfileMenu() {
    const shouldOpen = elements.profileMenu.hidden;
    closeNotificationPanel();
    closeMonthYearPicker();
    closeNavigationDrawer();
    elements.profileMenu.hidden = !shouldOpen;
    elements.profileButton.setAttribute('aria-expanded', String(shouldOpen));

    if (shouldOpen) {
        elements.openProfile.focus();
    }
}

/* Notification behavior */
function getSortedNotifications() {
    return [...notifications].sort((first, second) => second.receivedAt - first.receivedAt);
}

function getUnreadCount() {
    return notifications.filter((notification) => notification.unread).length;
}

function updateNotificationControls() {
    const unreadCount = getUnreadCount();
    elements.notificationBadge.hidden = unreadCount === 0;
    elements.notificationBadge.textContent = unreadCount > 99 ? '99+' : String(unreadCount);
    elements.notificationBadge.setAttribute(
        'aria-label',
        `${unreadCount} unread notification${unreadCount === 1 ? '' : 's'}`,
    );
    elements.notificationPanelCount.textContent = unreadCount > 0
        ? `${unreadCount} unread`
        : 'All caught up';
    elements.panelMarkAllRead.disabled = unreadCount === 0;
    elements.centerMarkAllRead.disabled = unreadCount === 0;
}

function createNotificationItem(notification) {
    const row = document.createElement('div');
    row.className = 'notification-list__row';
    row.setAttribute('role', 'listitem');

    const button = document.createElement('button');
    button.className = `notification-item${notification.unread ? ' is-unread' : ''}`;
    button.type = 'button';
    button.dataset.notificationId = String(notification.id);

    const dot = document.createElement('span');
    dot.className = 'notification-item__dot';
    dot.setAttribute('aria-hidden', 'true');

    const content = document.createElement('span');
    content.className = 'notification-item__content';

    const type = document.createElement('span');
    type.className = 'notification-item__type';
    type.textContent = notification.type;

    const message = document.createElement('span');
    message.className = 'notification-item__message';
    message.textContent = notification.message;

    const time = document.createElement('time');
    time.dateTime = notification.receivedAt.toISOString();
    time.textContent = notificationDateFormatter.format(notification.receivedAt);

    content.append(type, message);
    button.append(dot, content, time);
    button.addEventListener('click', () => openNotification(notification.id));
    row.append(button);

    return row;
}

function renderNotificationList(container, items, emptyMessage) {
    const fragment = document.createDocumentFragment();

    if (items.length === 0) {
        const message = document.createElement('p');
        message.className = 'empty-state';
        message.textContent = emptyMessage;
        fragment.append(message);
    } else {
        items.forEach((notification) => {
            fragment.append(createNotificationItem(notification));
        });
    }

    container.replaceChildren(fragment);
}

function renderNotificationPanel() {
    const latestNotifications = getSortedNotifications().slice(0, 5);
    renderNotificationList(
        elements.notificationPanelList,
        latestNotifications,
        'No notifications yet.',
    );
    updateNotificationControls();
}

function renderNotificationCenter() {
    const sortedNotifications = getSortedNotifications();
    const visibleNotifications = activeNotificationTab === 'unread'
        ? sortedNotifications.filter((notification) => notification.unread)
        : sortedNotifications;

    renderNotificationList(
        elements.notificationCenterList,
        visibleNotifications,
        activeNotificationTab === 'unread'
            ? 'No unread notifications.'
            : 'No notifications yet.',
    );

    elements.notificationTabs.forEach((tab) => {
        const isActive = tab.dataset.notificationTab === activeNotificationTab;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
    });

    updateNotificationControls();
}

function renderNotifications() {
    renderNotificationPanel();
    renderNotificationCenter();
}

function markAllNotificationsAsRead() {
    notifications = notifications.map((notification) => ({
        ...notification,
        unread: false,
    }));
    renderNotifications();
}

function openNotification(notificationId) {
    const notification = notifications.find((item) => item.id === notificationId);

    if (!notification) {
        return;
    }

    notification.unread = false;
    renderNotifications();
    closeNotificationPanel();

    if (notification.target.view === 'calendar') {
        const targetDate = fromDateKey(notification.target.date);
        displayedMonth = startOfMonth(targetDate);
        selectedDateKey = notification.target.date;
        renderCalendar();
        renderDailyDetails();
        setView('team-calendar', { focusTitle: false });

        requestAnimationFrame(() => {
            elements.dailyDetails.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        });
        return;
    }

    if (notification.target.view === 'profile') {
        setView('profile');
    }
}

/* Calendar behavior */
function isCurrentDisplayedMonth() {
    return displayedMonth.getFullYear() === today.getFullYear()
        && displayedMonth.getMonth() === today.getMonth();
}

function buildCalendarAriaLabel(date, entry) {
    const details = [];

    if (entry.afternoon.length > 0) {
        details.push(`เวรบ่าย ${entry.afternoon.length} คน`);
    }

    if (entry.continuous.length > 0) {
        details.push(`เวรต่อเนื่อง ${entry.continuous.length} คน`);
    }

    if (entry.leaves.length > 0) {
        details.push(`วันลา ${entry.leaves.length} คน`);
    }

    if (entry.holiday) {
        details.push(entry.holiday);
    }

    const suffix = details.length > 0 ? `, ${details.join(', ')}` : '';
    return `${fullDateFormatter.format(date)}${suffix}`;
}

const shiftEmojis = {
    afternoon: '🌜',
    continuous: '🌘',
};

function createShiftEmoji(type) {
    const emoji = document.createElement('span');
    emoji.className = `shift-emoji shift-emoji--${type}`;
    emoji.setAttribute('aria-hidden', 'true');
    emoji.textContent = shiftEmojis[type];
    return emoji;
}

function createAssignment(name, type) {
    const assignment = document.createElement('span');
    assignment.className = 'calendar-assignment';

    const personName = document.createElement('span');
    personName.className = 'calendar-assignment__name';
    personName.textContent = name;

    assignment.append(createShiftEmoji(type), personName);
    return assignment;
}

function createCalendarDay(date) {
    const key = toDateKey(date);
    const entry = calendarData[key] || createCalendarEntry();
    const button = document.createElement('button');
    button.className = 'calendar-day';
    button.type = 'button';
    button.dataset.date = key;
    button.setAttribute('aria-label', buildCalendarAriaLabel(date, entry));
    button.setAttribute('aria-pressed', String(key === selectedDateKey));

    if (key === toDateKey(today)) {
        button.classList.add('is-today');
    }

    if (key === selectedDateKey) {
        button.classList.add('is-selected');
    }

    if (entry.holiday) {
        button.classList.add('is-holiday');
    }

    const top = document.createElement('span');
    top.className = 'calendar-day__top';

    const dayNumber = document.createElement('span');
    dayNumber.className = 'calendar-day__number';
    dayNumber.textContent = String(date.getDate());
    top.append(dayNumber);

    button.append(top);

    if (entry.holiday) {
        const holiday = document.createElement('span');
        holiday.className = 'calendar-day__holiday';
        holiday.textContent = entry.holiday;
        holiday.title = entry.holiday;
        button.append(holiday);
    }

    const assignments = [
        ...entry.afternoon.map((name) => ({ name, type: 'afternoon' })),
        ...entry.continuous.map((name) => ({ name, type: 'continuous' })),
    ];

    if (assignments.length > 0) {
        const assignmentsContainer = document.createElement('span');
        assignmentsContainer.className = 'calendar-day__assignments';

        assignments.slice(0, 2).forEach((assignment) => {
            assignmentsContainer.append(createAssignment(assignment.name, assignment.type));
        });

        if (assignments.length > 2) {
            const remaining = document.createElement('span');
            remaining.className = 'calendar-day__more';
            remaining.textContent = `+${assignments.length - 2}`;
            assignmentsContainer.append(remaining);
        }

        button.append(assignmentsContainer);
    }

    return button;
}

function renderCalendar() {
    const year = displayedMonth.getFullYear();
    const month = displayedMonth.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const totalCells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
    const fragment = document.createDocumentFragment();

    elements.calendarMonth.textContent = monthFormatter.format(displayedMonth);
    elements.currentMonth.hidden = isCurrentDisplayedMonth();
    elements.monthPickerSelect.value = String(month);
    elements.yearPickerInput.value = String(year);
    elements.yearPickerInput.setAttribute('aria-invalid', 'false');

    for (let cellIndex = 0; cellIndex < totalCells; cellIndex += 1) {
        const day = cellIndex - firstWeekday + 1;

        if (day < 1 || day > daysInMonth) {
            const emptyCell = document.createElement('div');
            emptyCell.className = 'calendar-day--empty';
            emptyCell.setAttribute('aria-hidden', 'true');
            fragment.append(emptyCell);
            continue;
        }

        fragment.append(createCalendarDay(new Date(year, month, day)));
    }

    elements.calendarDays.replaceChildren(fragment);
}

function formatThaiTime(time) {
    const [hours, minutes] = time.split(':');
    return `${hours}.${minutes}`;
}

function appendLeaveRecord(listItem, record) {
    const name = document.createElement('strong');
    name.textContent = record.name;

    const description = document.createElement('span');
    description.className = 'leave-record__description';
    description.textContent = record.paymentSource === 'accumulated-special-hours'
        ? record.paymentDescription
        : record.leaveType;

    listItem.className = 'leave-record';
    listItem.append(name, document.createTextNode(' — '), description);

    if (record.startTime && record.endTime) {
        const timeRange = document.createElement('span');
        timeRange.className = 'leave-record__time';
        timeRange.textContent = `${formatThaiTime(record.startTime)}–${formatThaiTime(record.endTime)} น.`;
        listItem.append(document.createTextNode(' '), timeRange);
    }
}

function createDetailSection(title, items, modifier = '', shiftType = null) {
    const section = document.createElement('section');
    section.className = `detail-section${modifier ? ` detail-section--${modifier}` : ''}`;

    const heading = document.createElement('h4');
    const headingText = document.createElement('span');
    headingText.textContent = title;

    if (shiftType) {
        heading.append(createShiftEmoji(shiftType));
    }

    heading.append(headingText);

    const list = document.createElement('ul');
    items.forEach((item) => {
        const listItem = document.createElement('li');

        if (typeof item === 'string') {
            listItem.textContent = item;
        } else if (modifier === 'leave') {
            appendLeaveRecord(listItem, item);
        } else {
            const name = document.createElement('strong');
            name.textContent = item.name;
            listItem.append(name, document.createTextNode(` — ${item.detail || ''}`));
        }

        list.append(listItem);
    });

    section.append(heading, list);
    return section;
}

function renderDailyDetails() {
    if (!selectedDateKey) {
        const prompt = document.createElement('p');
        prompt.className = 'daily-details__empty';
        prompt.textContent = 'เลือกวันที่เพื่อดูรายละเอียด';
        elements.dailyDetailsTitle.textContent = 'Daily Details';
        elements.dailyDetails.classList.add('is-prompt');
        elements.dailyDetailsContent.replaceChildren(prompt);
        elements.dailyDetails.hidden = false;
        return;
    }

    const selectedDate = fromDateKey(selectedDateKey);
    const entry = calendarData[selectedDateKey] || createCalendarEntry();
    const fragment = document.createDocumentFragment();
    let sectionCount = 0;

    elements.dailyDetailsTitle.textContent = fullDateFormatter.format(selectedDate);
    elements.dailyDetails.classList.remove('is-prompt');

    if (entry.afternoon.length > 0) {
        fragment.append(createDetailSection('เวรบ่าย', entry.afternoon, 'afternoon', 'afternoon'));
        sectionCount += 1;
    }

    if (entry.continuous.length > 0) {
        fragment.append(createDetailSection('เวรต่อเนื่อง', entry.continuous, 'continuous', 'continuous'));
        sectionCount += 1;
    }

    if (entry.leaves.length > 0) {
        fragment.append(createDetailSection('รายละเอียดวันลา', entry.leaves, 'leave'));
        sectionCount += 1;
    }

    if (entry.holiday) {
        fragment.append(createDetailSection('วันหยุดบริษัท', [entry.holiday], 'holiday'));
        sectionCount += 1;
    }

    if (sectionCount === 0) {
        const emptyMessage = document.createElement('p');
        emptyMessage.className = 'daily-details__empty';
        emptyMessage.textContent = 'ไม่มีข้อมูลเพิ่มเติมสำหรับวันที่เลือก';
        fragment.append(emptyMessage);
    }

    elements.dailyDetailsContent.replaceChildren(fragment);
    elements.dailyDetails.hidden = false;
}

function changeDisplayedMonth(monthOffset) {
    displayedMonth = new Date(
        displayedMonth.getFullYear(),
        displayedMonth.getMonth() + monthOffset,
        1,
    );
    selectedDateKey = null;
    renderCalendar();
    renderDailyDetails();
}

function returnToCurrentMonth() {
    displayedMonth = startOfMonth(today);
    selectedDateKey = null;
    renderCalendar();
    renderDailyDetails();
}

function updateCalendarFromMonthYearPicker() {
    const selectedMonth = Number(elements.monthPickerSelect.value);
    const selectedYear = Number(elements.yearPickerInput.value);
    const isValidYear = Number.isInteger(selectedYear)
        && selectedYear >= 1900
        && selectedYear <= 2100;

    elements.yearPickerInput.setAttribute('aria-invalid', String(!isValidYear));

    if (!isValidYear || selectedMonth < 0 || selectedMonth > 11) {
        return;
    }

    displayedMonth = new Date(selectedYear, selectedMonth, 1);
    selectedDateKey = null;
    renderCalendar();
    renderDailyDetails();
}

/* Profile behavior */
function getInitials(fullName) {
    const names = fullName.trim().split(/\s+/).filter(Boolean);

    if (names.length === 0) {
        return '';
    }

    const firstInitial = names[0][0];
    const lastInitial = names.length > 1 ? names[names.length - 1][0] : '';
    return `${firstInitial}${lastInitial}`.toUpperCase();
}

function setFormStatus(element, message, type) {
    element.textContent = message;
    element.className = `form-status ${type === 'success' ? 'is-success' : 'is-error'}`;
    element.hidden = false;
}

function clearFormStatus(element) {
    element.textContent = '';
    element.className = 'form-status';
    element.hidden = true;
}

function renderProfileImage() {
    const initials = getInitials(profile.fullName);

    elements.profileInitials.forEach((element) => {
        element.textContent = initials;
        element.hidden = Boolean(profile.imageDataUrl);
    });

    elements.profileImages.forEach((image) => {
        if (profile.imageDataUrl) {
            image.src = profile.imageDataUrl;
            image.hidden = false;
        } else {
            image.removeAttribute('src');
            image.hidden = true;
        }
    });

    elements.profilePhotoUpload.textContent = profile.imageDataUrl ? 'Replace' : 'Upload';
    elements.profilePhotoRemove.hidden = !profile.imageDataUrl;
}

function renderProfile() {
    elements.profileFullName.textContent = profile.fullName;
    elements.profileUsername.textContent = profile.username;
    elements.profileRole.textContent = profile.role;
    elements.profileDepartment.textContent = profile.department;
    elements.profileAccountStatus.textContent = profile.accountStatus;
    elements.profileAccountStatus.className = `status-badge status-badge--${
        profile.accountStatus.toLowerCase() === 'active' ? 'active' : 'inactive'
    }`;
    renderProfileImage();
}

function handleProfilePhoto(file) {
    if (!file || !file.type.startsWith('image/')) {
        setFormStatus(elements.profilePhotoStatus, 'Please select a valid image file.', 'error');
        return;
    }

    const reader = new FileReader();

    reader.addEventListener('load', () => {
        profile.imageDataUrl = reader.result;
        renderProfileImage();
        setFormStatus(elements.profilePhotoStatus, 'Profile picture updated.', 'success');
    });

    reader.addEventListener('error', () => {
        setFormStatus(elements.profilePhotoStatus, 'Unable to read the selected image.', 'error');
    });

    reader.readAsDataURL(file);
}

function resetPasswordForm() {
    elements.passwordForm.reset();
    [elements.currentPassword, elements.newPassword, elements.confirmNewPassword].forEach((input) => {
        input.setAttribute('aria-invalid', 'false');
    });
    clearFormStatus(elements.passwordFormStatus);
}

function handlePasswordSubmit(event) {
    event.preventDefault();

    const currentPassword = elements.currentPassword.value;
    const newPassword = elements.newPassword.value;
    const confirmNewPassword = elements.confirmNewPassword.value;
    const fields = [
        { input: elements.currentPassword, missing: currentPassword === '' },
        { input: elements.newPassword, missing: newPassword === '' },
        { input: elements.confirmNewPassword, missing: confirmNewPassword === '' },
    ];

    fields.forEach(({ input, missing }) => {
        input.setAttribute('aria-invalid', String(missing));
    });

    const firstMissingField = fields.find(({ missing }) => missing);

    if (firstMissingField) {
        setFormStatus(elements.passwordFormStatus, 'Please complete all password fields.', 'error');
        firstMissingField.input.focus();
        return;
    }

    if (newPassword !== confirmNewPassword) {
        elements.newPassword.setAttribute('aria-invalid', 'true');
        elements.confirmNewPassword.setAttribute('aria-invalid', 'true');
        setFormStatus(
            elements.passwordFormStatus,
            'New password and confirmation do not match.',
            'error',
        );
        elements.confirmNewPassword.focus();
        return;
    }

    elements.passwordForm.reset();
    setFormStatus(elements.passwordFormStatus, 'Password updated successfully.', 'success');
}

/* Event listeners */
elements.notificationButton.addEventListener('click', toggleNotificationPanel);
elements.profileButton.addEventListener('click', toggleProfileMenu);
elements.navigationMenuButton.addEventListener('click', openNavigationDrawer);
elements.navigationDrawerClose.addEventListener('click', () => closeNavigationDrawer({ restoreFocus: true }));
elements.navigationScrim.addEventListener('click', () => closeNavigationDrawer({ restoreFocus: true }));
permanentNavigationMedia.addEventListener('change', configureNavigationMode);
elements.backToTeamCalendar.addEventListener('click', () => setView('team-calendar'));

elements.navigationItems.forEach((item) => {
    item.addEventListener('click', () => openMainMenuItem(item));
});

elements.panelMarkAllRead.addEventListener('click', markAllNotificationsAsRead);
elements.centerMarkAllRead.addEventListener('click', markAllNotificationsAsRead);
elements.viewAllNotifications.addEventListener('click', () => setView('notifications'));

elements.notificationTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        activeNotificationTab = tab.dataset.notificationTab;
        renderNotificationCenter();
    });
});

elements.openProfile.addEventListener('click', () => setView('profile'));

elements.profilePhotoUpload.addEventListener('click', () => {
    clearFormStatus(elements.profilePhotoStatus);
    elements.profilePhotoInput.click();
});

elements.profilePhotoInput.addEventListener('change', () => {
    const [file] = elements.profilePhotoInput.files;
    handleProfilePhoto(file);
    elements.profilePhotoInput.value = '';
});

elements.profilePhotoRemove.addEventListener('click', () => {
    profile.imageDataUrl = null;
    renderProfileImage();
    setFormStatus(elements.profilePhotoStatus, 'Profile picture removed.', 'success');
});

elements.passwordForm.addEventListener('submit', handlePasswordSubmit);
elements.cancelPasswordChange.addEventListener('click', resetPasswordForm);

[elements.currentPassword, elements.newPassword, elements.confirmNewPassword].forEach((input) => {
    input.addEventListener('input', () => {
        input.setAttribute('aria-invalid', 'false');
        clearFormStatus(elements.passwordFormStatus);
    });
});

elements.openLogoutDialog.addEventListener('click', () => {
    closeProfileMenu();
    elements.logoutDialog.showModal();
});

elements.confirmLogout.addEventListener('click', (event) => {
    event.preventDefault();
    window.location.href = 'index.html';
});

elements.previousMonth.addEventListener('click', () => changeDisplayedMonth(-1));
elements.nextMonth.addEventListener('click', () => changeDisplayedMonth(1));
elements.currentMonth.addEventListener('click', returnToCurrentMonth);
elements.monthYearButton.addEventListener('click', toggleMonthYearPicker);
elements.monthPickerSelect.addEventListener('change', updateCalendarFromMonthYearPicker);
elements.yearPickerInput.addEventListener('change', updateCalendarFromMonthYearPicker);
elements.yearPickerInput.addEventListener('input', () => {
    if (/^\d{4}$/.test(elements.yearPickerInput.value)) {
        updateCalendarFromMonthYearPicker();
    }
});

elements.calendarDays.addEventListener('click', (event) => {
    const dayButton = event.target.closest('.calendar-day[data-date]');

    if (!dayButton) {
        return;
    }

    selectedDateKey = dayButton.dataset.date;
    renderCalendar();
    renderDailyDetails();
});

document.addEventListener('click', (event) => {
    if (!elements.notificationAnchor.contains(event.target)) {
        closeNotificationPanel();
    }

    if (!elements.profileAnchor.contains(event.target)) {
        closeProfileMenu();
    }

    if (!elements.monthYearAnchor.contains(event.target)) {
        closeMonthYearPicker();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeNotificationPanel();
        closeProfileMenu();
        closeMonthYearPicker();
        closeNavigationDrawer({ restoreFocus: true });
    }
});

/* Initial render */
configureRoleBasedNavigation();
configureNavigationMode();
setActiveMainMenu('team-calendar');
renderCalendar();
renderDailyDetails();
renderNotifications();
renderProfile();
