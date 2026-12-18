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

const sharedMonthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function populatePeriodMonthSelect(select) {
    if (!select || select.options.length) return;
    sharedMonthNames.forEach((name, index) => {
        const option = document.createElement('option');
        option.value = String(index);
        option.textContent = name;
        select.append(option);
    });
}

function setPeriodControls(monthSelect, yearInput, periodKey) {
    populatePeriodMonthSelect(monthSelect);
    const [year, month] = periodKey.split('-').map(Number);
    monthSelect.value = String(month - 1);
    yearInput.value = String(year);
}

function periodKeyFromControls(monthSelect, yearInput, fallbackDate = today) {
    const month = Number(monthSelect.value);
    const year = Number(yearInput.value);
    if (!Number.isInteger(month) || month < 0 || month > 11 || !Number.isInteger(year) || year < 1900 || year > 2100) {
        return toDateKey(fallbackDate).slice(0, 7);
    }
    return `${year}-${String(month + 1).padStart(2, '0')}`;
}

function toggleDisclosure(button, content, forceOpen = null) {
    const shouldOpen = forceOpen === null ? content.hidden : forceOpen;
    content.hidden = !shouldOpen;
    button.setAttribute('aria-expanded', String(shouldOpen));
    button.classList.toggle('is-active', shouldOpen);
    return shouldOpen;
}

function createCalendarEntry({ afternoon = [], continuous = [], holidayShift = [], leaves = [], holiday = null } = {}) {
    return { afternoon, continuous, holidayShift, leaves, holiday };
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
        holidayShift: ['กิตติ'],
        holiday: 'วันหยุดประจำไตรมาส',
    }),
    [keyInRelativeMonth(0, 16)]: createCalendarEntry({
        holidayShift: ['ธนา'],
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
        holiday: 'วันหยุดปีใหม่',
    }),
};

function createPersonalScheduleEntry({
    shift = 'morning',
    dayOff = false,
    leave = null,
    holiday = null,
    exchange = null,
} = {}) {
    return { shift, dayOff, leave, holiday, exchange };
}

const myScheduleData = {
    [keyInRelativeMonth(0, 1)]: createPersonalScheduleEntry({ shift: 'morning' }),
    [keyInRelativeMonth(0, 4)]: createPersonalScheduleEntry({ shift: 'afternoon' }),
    [keyInRelativeMonth(0, 7)]: createPersonalScheduleEntry({ shift: 'continuous' }),
    [keyInRelativeMonth(0, 9)]: createPersonalScheduleEntry({ shift: null, dayOff: true }),
    [keyInRelativeMonth(0, 10)]: createPersonalScheduleEntry({
        shift: null,
        leave: {
            leaveType: 'ลาป่วย',
            paymentSource: 'welfare-leave',
            durationLabel: 'ทั้งวัน',
        },
    }),
    [keyInRelativeMonth(0, 12)]: createPersonalScheduleEntry({
        shift: null,
        leave: {
            leaveType: 'ลากิจ',
            paymentSource: 'accumulated-special-hours',
            paymentDescription: 'ลาใช้ชั่วโมงพิเศษ',
            durationLabel: 'ช่วงบ่าย',
            startTime: '14:00',
            endTime: '18:00',
        },
    }),
    [keyInRelativeMonth(0, 14)]: createPersonalScheduleEntry({
        shift: 'holiday',
        holiday: 'วันหยุดประจำไตรมาส',
    }),
    [keyInRelativeMonth(0, 18)]: createPersonalScheduleEntry({
        shift: 'morning',
        exchange: {
            status: 'confirmed',
            previousShift: 'morning',
            updatedShift: 'afternoon',
            otherMember: 'สมาชิก A',
            otherMemberShift: 'morning',
            otherShiftDate: keyInRelativeMonth(0, 30),
        },
    }),
    [keyInRelativeMonth(0, 20)]: createPersonalScheduleEntry({
        shift: 'morning',
        exchange: { status: 'pending', updatedShift: 'continuous' },
    }),
    [keyInRelativeMonth(0, 22)]: createPersonalScheduleEntry({
        shift: 'morning',
        exchange: { status: 'rejected', updatedShift: 'afternoon' },
    }),
    [keyInRelativeMonth(0, 26)]: createPersonalScheduleEntry({ shift: 'afternoon' }),
    [keyInRelativeMonth(1, 5)]: createPersonalScheduleEntry({ shift: 'continuous' }),
    [keyInRelativeMonth(1, 17)]: createPersonalScheduleEntry({ shift: null, dayOff: true, holiday: 'วันหยุดปีใหม่' }),
    [keyInRelativeMonth(-1, 24)]: createPersonalScheduleEntry({ shift: null, dayOff: true }),
};

function getPersonalScheduleEntry(date) {
    const key = toDateKey(date);
    const stored = myScheduleData[key];
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const base = stored
        ? { ...stored }
        : createPersonalScheduleEntry({ shift: isWeekend ? null : 'morning', dayOff: isWeekend });
    const companyHoliday = calendarData[key]?.holiday || null;
    return companyHoliday ? { ...base, holiday: companyHoliday } : base;
}

const calculationRules = Object.freeze({
    status: 'pending',
    calculate() {
        return { status: 'pending', value: null };
    },
});
window.DMCalculationRules = calculationRules;

const hoursSummary = {
    remaining: null,
    used: null,
    calculationStatus: calculationRules.status,
};

const hoursTransactions = [
    { date: dateInRelativeMonth(0, 12), amount: null, type: 'adjustment', description: 'ปรับปรุงรายการชั่วโมง · แก้ไขข้อมูลย้อนหลัง · ยอดเดิม/ยอดใหม่: รอกำหนดสูตร · ผู้ดำเนินการ: Assistant Manager', demoOnly: true },
    { date: dateInRelativeMonth(0, 8), amount: 4, description: 'ทำงานเวรต่อเนื่องในวันหยุด', demoOnly: true },
    { date: dateInRelativeMonth(0, 2), amount: -2, description: 'ลาโดยใช้ชั่วโมงพิเศษ', demoOnly: true },
    { date: dateInRelativeMonth(-1, 20), amount: 8, description: 'ทำงานเวรต่อเนื่องในวันหยุด', demoOnly: true },
    { date: dateInRelativeMonth(-1, 11), amount: -4, description: 'ลาโดยใช้ชั่วโมงพิเศษ', demoOnly: true },
    { date: dateInRelativeMonth(-2, 18), amount: 8, description: 'ทำงานเวรต่อเนื่องในวันหยุด', demoOnly: true },
    { date: dateInRelativeMonth(-2, 6), amount: -2, description: 'ลาโดยใช้ชั่วโมงพิเศษ', demoOnly: true },
];

const validatedSession = window.DMAuth?.getValidSession?.() || null;
if (!validatedSession) {
    window.DMAuth?.clearSession?.();
    window.location.replace('index.html');
}
const mockSession = validatedSession || {
    memberId: 'invalid-session',
    username: '',
    fullName: '',
    email: '',
    role: 'Member',
    accountStatus: 'Inactive',
    forcePasswordChange: false,
};
const profile = {
    memberId: mockSession.memberId,
    fullName: mockSession.fullName,
    username: mockSession.username,
    email: mockSession.email || '',
    role: mockSession.role,
    department: 'Operations',
    accountStatus: mockSession.accountStatus,
    imageDataUrl: null,
    forcePasswordChange: Boolean(mockSession.forcePasswordChange),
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
        message: 'ประกาศวันหยุดประจำไตรมาส',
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
        message: 'เพิ่มวันหยุดในเดือนถัดไป',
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
    myScheduleView: document.querySelector('#my-schedule-view'),
    requestsView: document.querySelector('#requests-view'),
    managementView: document.querySelector('#management-view'),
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
    profileMenuName: document.querySelector('#profile-menu-name'),
    profileMenuRole: document.querySelector('#profile-menu-role'),
    openProfile: document.querySelector('#open-profile'),
    profileInitials: [...document.querySelectorAll('[data-profile-initials]')],
    profileImages: [...document.querySelectorAll('[data-profile-image]')],
    profilePhotoInput: document.querySelector('#profile-photo-input'),
    profilePhotoUpload: document.querySelector('#profile-photo-upload'),
    profilePhotoRemove: document.querySelector('#profile-photo-remove'),
    profilePhotoStatus: document.querySelector('#profile-photo-status'),
    profileFullName: document.querySelector('#profile-full-name'),
    profileUsername: document.querySelector('#profile-username'),
    profileEmail: document.querySelector('#profile-email'),
    profileRole: document.querySelector('#profile-role'),
    profileDepartment: document.querySelector('#profile-department'),
    profileAccountStatus: document.querySelector('#profile-account-status'),

    passwordForm: document.querySelector('#password-change-form'),
    currentPassword: document.querySelector('#current-password'),
    newPassword: document.querySelector('#new-password'),
    confirmNewPassword: document.querySelector('#confirm-new-password'),
    passwordFormStatus: document.querySelector('#password-form-status'),
    cancelPasswordChange: document.querySelector('#cancel-password-change'),

    logoutButton: document.querySelector('#logout-button'),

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

    personalTabs: [...document.querySelectorAll('[data-personal-tab]')],
    myScheduleCalendarPanel: document.querySelector('#my-schedule-calendar-panel'),
    myScheduleHoursPanel: document.querySelector('#my-schedule-hours-panel'),
    myCalendarMonth: document.querySelector('#my-calendar-month'),
    myCalendarDays: document.querySelector('#my-calendar-days'),
    myPreviousMonth: document.querySelector('#my-previous-month'),
    myNextMonth: document.querySelector('#my-next-month'),
    myCurrentMonth: document.querySelector('#my-current-month'),
    myMonthYearAnchor: document.querySelector('#my-month-year-anchor'),
    myMonthYearButton: document.querySelector('#my-month-year-button'),
    myMonthYearPicker: document.querySelector('#my-month-year-picker'),
    myMonthPickerSelect: document.querySelector('#my-month-picker-select'),
    myYearPickerInput: document.querySelector('#my-year-picker-input'),
    myDailyDetails: document.querySelector('#my-daily-details'),
    myDailyDetailsTitle: document.querySelector('#my-daily-details-title'),
    myDailyDetailsContent: document.querySelector('#my-daily-details-content'),
    hoursRemaining: document.querySelector('#hours-remaining'),
    hoursUsed: document.querySelector('#hours-used'),
    hoursHistoryToggle: document.querySelector('#open-hours-history'),
    hoursHistoryContent: document.querySelector('#hours-history-panel'),
    hoursHistoryMonth: document.querySelector('#hours-history-month'),
    hoursHistoryYear: document.querySelector('#hours-history-year'),
    hoursHistoryList: document.querySelector('#hours-history-list'),
    openMyRosterHistory: document.querySelector('#open-my-roster-history'),
};

const views = {
    'team-calendar': elements.teamCalendarView,
    'my-schedule': elements.myScheduleView,
    requests: elements.requestsView,
    management: elements.managementView,
    notifications: elements.notificationsView,
    profile: elements.profileView,
    placeholder: elements.placeholderView,
};

const viewTitles = {
    'team-calendar': 'Team Calendar',
    'my-schedule': 'My Schedule',
    requests: 'Requests',
    management: 'Management',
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

const shortDateFormatter = new Intl.DateTimeFormat('th-TH-u-ca-gregory', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
});

const hoursMonthFormatter = new Intl.DateTimeFormat('th-TH-u-ca-gregory', {
    month: 'long',
    year: 'numeric',
});

const hoursDateFormatter = new Intl.DateTimeFormat('th-TH-u-ca-gregory', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
});

let activeView = 'team-calendar';
let activeNotificationTab = 'all';
let activePersonalTab = 'calendar';
let displayedMonth = startOfMonth(today);
let selectedDateKey = null;
let myDisplayedMonth = startOfMonth(today);
let mySelectedDateKey = null;
let selectedHoursHistoryMonth = toDateKey(today).slice(0, 7);
let activeMainMenu = 'team-calendar';
const permanentNavigationMedia = window.matchMedia('(min-width: 48rem)');

/* Shared view and popover behavior */
function setView(viewName, { focusTitle = true, title = null } = {}) {
    if (profile.forcePasswordChange && viewName !== 'profile') {
        viewName = 'profile';
        title = 'My Profile';
    }
    activeView = viewName;

    Object.entries(views).forEach(([name, view]) => {
        view.hidden = name !== viewName;
    });

    elements.pageTitle.textContent = title || viewTitles[viewName];
    elements.backToTeamCalendar.hidden = ['team-calendar', 'my-schedule', 'requests', 'management'].includes(viewName);
    closeNotificationPanel();
    closeProfileMenu();
    closeMonthYearPicker();
    closeMyMonthYearPicker();
    closeNavigationDrawer();

    if (viewName === 'team-calendar') {
        setActiveMainMenu('team-calendar');
    }

    if (viewName === 'my-schedule') {
        setActiveMainMenu('my-schedule');
        renderMyScheduleCalendar();
        renderMyScheduleDailyDetails();
        renderHours();
        window.DMWorkflows?.renderHoursRequests();
    }

    if (viewName === 'requests') {
        setActiveMainMenu('requests');
        window.DMWorkflows?.renderRequests();
    }

    if (viewName === 'management') {
        setActiveMainMenu('management');
        window.DMWorkflows?.renderManagement();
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

function closeMyMonthYearPicker() {
    elements.myMonthYearPicker.hidden = true;
    elements.myMonthYearButton.setAttribute('aria-expanded', 'false');
}

function toggleMonthYearPicker() {
    const shouldOpen = elements.monthYearPicker.hidden;
    closeNotificationPanel();
    closeProfileMenu();
    closeMyMonthYearPicker();
    closeNavigationDrawer();
    elements.monthYearPicker.hidden = !shouldOpen;
    elements.monthYearButton.setAttribute('aria-expanded', String(shouldOpen));

    if (shouldOpen) {
        elements.monthPickerSelect.focus();
    }
}

function toggleMyMonthYearPicker() {
    const shouldOpen = elements.myMonthYearPicker.hidden;
    closeNotificationPanel();
    closeProfileMenu();
    closeMonthYearPicker();
    closeNavigationDrawer();
    elements.myMonthYearPicker.hidden = !shouldOpen;
    elements.myMonthYearButton.setAttribute('aria-expanded', String(shouldOpen));

    if (shouldOpen) {
        elements.myMonthPickerSelect.focus();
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
    closeMyMonthYearPicker();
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

    if (menuName === 'my-schedule') {
        setView('my-schedule');
        return;
    }

    if (menuName === 'requests') {
        setView('requests');
        return;
    }

    if (menuName === 'management' && profile.role === 'Assistant Manager' && profile.accountStatus === 'Active') {
        setView('management');
        return;
    }

    elements.placeholderTitle.textContent = label;
    setView('placeholder', { title: label });
}

function configureRoleBasedNavigation() {
    elements.managementNavigationItem.hidden = profile.role !== 'Assistant Manager' || profile.accountStatus !== 'Active';
}

function toggleNotificationPanel() {
    const shouldOpen = elements.notificationPanel.hidden;
    closeProfileMenu();
    closeMonthYearPicker();
    closeMyMonthYearPicker();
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
    closeMyMonthYearPicker();
    closeNavigationDrawer();
    elements.profileMenu.hidden = !shouldOpen;
    elements.profileButton.setAttribute('aria-expanded', String(shouldOpen));

    if (shouldOpen) {
        elements.openProfile.focus();
    }
}

/* Notification behavior */
function isNotificationVisible(notification) {
    const recipients = notification.recipients;
    if (!recipients || recipients === 'current' || recipients === 'all' || recipients === 'both') return true;
    if (recipients === 'assistant-managers') return profile.role === 'Assistant Manager';
    const currentMemberId = window.DMWorkflows?.currentMemberId;
    if (Array.isArray(recipients)) return recipients.includes(currentMemberId) || recipients.includes(profile.username);
    return recipients === currentMemberId || recipients === profile.username;
}

function getSortedNotifications() {
    return [...notifications]
        .filter(isNotificationVisible)
        .sort((first, second) => second.receivedAt - first.receivedAt);
}

function getUnreadCount() {
    return notifications.filter((notification) => notification.unread && isNotificationVisible(notification)).length;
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
    notifications = notifications.map((notification) => isNotificationVisible(notification)
        ? { ...notification, unread: false }
        : notification);
    renderNotifications();
}

function openNotification(notificationId) {
    const notification = notifications.find((item) => item.id === notificationId && isNotificationVisible(item));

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
        return;
    }

    if (window.DMWorkflows) {
        window.DMWorkflows.openTarget(notification.target);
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

    if (entry.holidayShift.length > 0) {
        details.push(`เวร Holiday ${entry.holidayShift.length} คน`);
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

function createShiftIcon(type) {
    const icon = createSvgElement('svg', {
        class: `shift-icon shift-icon--${type}`,
        viewBox: '0 0 24 24',
        'aria-hidden': 'true',
        focusable: 'false',
    });
    icon.append(createSvgElement('path', { d: 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z' }));
    if (type === 'continuous' || type === 'holiday') {
        icon.append(createSvgElement('path', { d: 'M19 3v4M21 5h-4' }));
    }
    return icon;
}

function createSvgElement(tagName, attributes = {}) {
    const element = document.createElementNS('http://www.w3.org/2000/svg', tagName);
    Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
    return element;
}

function createScheduleIcon(type) {
    const icon = createSvgElement('svg', {
        class: `schedule-icon schedule-icon--${type}`,
        viewBox: '0 0 24 24',
        'aria-hidden': 'true',
        focusable: 'false',
    });

    if (type === 'leave') {
        icon.append(
            createSvgElement('rect', { x: '3', y: '4', width: '18', height: '17', rx: '2' }),
            createSvgElement('path', { d: 'M8 2v4M16 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01' }),
        );
        return icon;
    }

    if (type === 'holiday') {
        icon.append(
            createSvgElement('rect', { x: '3', y: '4', width: '18', height: '17', rx: '2' }),
            createSvgElement('path', { d: 'M8 2v4M16 2v4M3 10h18' }),
            createSvgElement('path', { d: 'M12 18s-3-1.8-3-4a1.8 1.8 0 0 1 3-1.3 1.8 1.8 0 0 1 3 1.3c0 2.2-3 4-3 4Z' }),
        );
        return icon;
    }

    icon.append(
        createSvgElement('path', { d: 'm17 1 4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3' }),
    );
    return icon;
}

function createAssignment(name, type) {
    const assignment = document.createElement('span');
    assignment.className = 'calendar-assignment';

    const personName = document.createElement('span');
    personName.className = 'calendar-assignment__name';
    personName.textContent = name;

    assignment.append(createShiftIcon(type), personName);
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

    if (date.getDay() === 0 || date.getDay() === 6) {
        button.classList.add('is-weekend');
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
        holiday.title = entry.holiday;

        const holidayName = document.createElement('span');
        holidayName.className = 'calendar-day__holiday-name';
        holidayName.textContent = entry.holiday;

        holiday.append(createScheduleIcon('holiday'), holidayName);
        button.append(holiday);
    }

    const assignments = [
        ...entry.afternoon.map((name) => ({ name, type: 'afternoon' })),
        ...entry.continuous.map((name) => ({ name, type: 'continuous' })),
        ...entry.holidayShift.map((name) => ({ name, type: 'holiday' })),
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

    if (shiftType === 'afternoon' || shiftType === 'continuous' || shiftType === 'holiday-shift') {
        heading.append(createShiftIcon(shiftType === 'holiday-shift' ? 'holiday' : shiftType));
    } else if (shiftType) {
        heading.append(createScheduleIcon(shiftType));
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

    if (entry.holidayShift.length > 0) {
        fragment.append(createDetailSection('เวร Holiday', entry.holidayShift, 'holiday-shift', 'holiday-shift'));
        sectionCount += 1;
    }

    if (entry.leaves.length > 0) {
        fragment.append(createDetailSection('รายละเอียดวันลา', entry.leaves, 'leave'));
        sectionCount += 1;
    }

    if (entry.holiday) {
        fragment.append(createDetailSection('Holiday', [entry.holiday], 'holiday', 'holiday'));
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

/* My Schedule behavior */
const personalShiftDetails = {
    morning: { label: 'เวรเช้า', time: '09:00–18:00' },
    afternoon: { label: 'เวรบ่าย', time: '14:00–22:00' },
    continuous: { label: 'เวรต่อเนื่อง', time: '09:00–22:00' },
    holiday: { label: 'เวร Holiday', time: '09:00–22:00' },
};

function getEffectivePersonalShift(entry) {
    if (entry.exchange?.status === 'confirmed') {
        return entry.exchange.updatedShift;
    }
    return entry.shift;
}

function isMyCurrentDisplayedMonth() {
    return myDisplayedMonth.getFullYear() === today.getFullYear()
        && myDisplayedMonth.getMonth() === today.getMonth();
}

function buildMyScheduleAriaLabel(date, entry) {
    const details = [];
    const shift = getEffectivePersonalShift(entry);

    if (shift === 'afternoon' || shift === 'continuous' || shift === 'holiday') {
        details.push(personalShiftDetails[shift].label);
    }
    if (entry.dayOff) details.push('Day Off');
    if (entry.leave) details.push(entry.leave.leaveType);
    if (entry.holiday) details.push(entry.holiday);
    if (entry.exchange?.status === 'confirmed') details.push('แลกเวรยืนยันแล้ว');

    return `${fullDateFormatter.format(date)}${details.length ? `, ${details.join(', ')}` : ''}`;
}

function createMyScheduleDay(date) {
    const key = toDateKey(date);
    const entry = getPersonalScheduleEntry(date);
    const effectiveShift = getEffectivePersonalShift(entry);
    const button = document.createElement('button');
    button.className = 'calendar-day personal-calendar-day';
    button.type = 'button';
    button.dataset.date = key;
    button.setAttribute('aria-label', buildMyScheduleAriaLabel(date, entry));
    button.setAttribute('aria-pressed', String(key === mySelectedDateKey));

    if (key === toDateKey(today)) button.classList.add('is-today');
    if (key === mySelectedDateKey) button.classList.add('is-selected');
    if (date.getDay() === 0 || date.getDay() === 6) button.classList.add('is-weekend');
    if (entry.holiday) button.classList.add('is-holiday');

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
        holiday.title = entry.holiday;
        const holidayName = document.createElement('span');
        holidayName.className = 'calendar-day__holiday-name';
        holidayName.textContent = entry.holiday;
        holiday.append(createScheduleIcon('holiday'), holidayName);
        button.append(holiday);
    }

    const indicators = document.createElement('span');
    indicators.className = 'personal-day__indicators';

    if (entry.dayOff) {
        const off = document.createElement('span');
        off.className = 'schedule-short-label';
        off.textContent = 'OFF';
        indicators.append(off);
    }

    if (entry.leave) {
        indicators.append(createScheduleIcon('leave'));
    }

    if (entry.exchange?.status === 'confirmed') {
        indicators.append(createScheduleIcon('exchange'));
        if (['afternoon', 'continuous', 'holiday'].includes(effectiveShift)) {
            indicators.append(createShiftIcon(effectiveShift));
        }
    } else if (['afternoon', 'continuous', 'holiday'].includes(effectiveShift)) {
        indicators.append(createShiftIcon(effectiveShift));
    }

    if (indicators.childElementCount > 0) button.append(indicators);
    return button;
}

function renderMyScheduleCalendar() {
    const year = myDisplayedMonth.getFullYear();
    const month = myDisplayedMonth.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const totalCells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
    const fragment = document.createDocumentFragment();

    elements.myCalendarMonth.textContent = monthFormatter.format(myDisplayedMonth);
    elements.myCurrentMonth.hidden = isMyCurrentDisplayedMonth();
    elements.myMonthPickerSelect.value = String(month);
    elements.myYearPickerInput.value = String(year);
    elements.myYearPickerInput.setAttribute('aria-invalid', 'false');

    for (let index = 0; index < totalCells; index += 1) {
        const day = index - firstWeekday + 1;
        if (day < 1 || day > daysInMonth) {
            const empty = document.createElement('div');
            empty.className = 'calendar-day--empty';
            empty.setAttribute('aria-hidden', 'true');
            fragment.append(empty);
        } else {
            fragment.append(createMyScheduleDay(new Date(year, month, day)));
        }
    }
    elements.myCalendarDays.replaceChildren(fragment);
}

function createPersonalDetailItem(type, title, lines = []) {
    const item = document.createElement('article');
    item.className = `personal-detail-item personal-detail-item--${type}`;
    const heading = document.createElement('h4');

    if (type === 'afternoon' || type === 'continuous' || type === 'holiday-shift') {
        heading.append(createShiftIcon(type === 'holiday-shift' ? 'holiday' : type));
    } else if (type === 'leave' || type === 'holiday' || type === 'exchange') {
        heading.append(createScheduleIcon(type));
    }

    const headingText = document.createElement('span');
    headingText.textContent = title;
    heading.append(headingText);
    item.append(heading);

    lines.forEach((line, index) => {
        const paragraph = document.createElement('p');
        paragraph.className = index === 0 ? 'personal-detail-item__primary' : 'personal-detail-item__secondary';
        paragraph.textContent = line;
        item.append(paragraph);
    });
    return item;
}

function getPersonalLeaveDescription(leave) {
    return leave.paymentSource === 'accumulated-special-hours'
        ? leave.paymentDescription
        : leave.leaveType;
}

function getPersonalLeaveDuration(leave) {
    if (leave.startTime && leave.endTime) {
        return `${leave.durationLabel} · ${leave.startTime}–${leave.endTime}`;
    }
    return leave.durationLabel;
}

function renderMyScheduleDailyDetails() {
    if (!mySelectedDateKey) {
        elements.myDailyDetailsContent.replaceChildren();
        elements.myDailyDetails.hidden = true;
        return;
    }

    const date = fromDateKey(mySelectedDateKey);
    const entry = getPersonalScheduleEntry(date);
    const effectiveShift = getEffectivePersonalShift(entry);
    const fragment = document.createDocumentFragment();
    let count = 0;

    elements.myDailyDetailsTitle.textContent = fullDateFormatter.format(date);
    elements.myDailyDetails.classList.remove('is-prompt');

    if (entry.dayOff) {
        fragment.append(createPersonalDetailItem(
            'off',
            'Enjoy your day off! ☀️',
            ['พักผ่อนให้เต็มที่ แล้วกลับมาลุยกันใหม่นะ!'],
        ));
        count += 1;
    }

    if (entry.leave) {
        fragment.append(createPersonalDetailItem(
            'leave',
            getPersonalLeaveDescription(entry.leave),
            [getPersonalLeaveDuration(entry.leave)],
        ));
        count += 1;
    }

    if (entry.holiday) {
        fragment.append(createPersonalDetailItem('holiday', 'Holiday', [entry.holiday]));
        count += 1;
    }

    if (entry.exchange?.status === 'confirmed') {
        const updated = personalShiftDetails[entry.exchange.updatedShift];
        const other = personalShiftDetails[entry.exchange.otherMemberShift];
        fragment.append(createPersonalDetailItem('exchange', 'แลกเวร', [
            `${updated.label} · ${updated.time}`,
            `แลกเวรกับ: ${entry.exchange.otherMember} · ${other.label} · ${shortDateFormatter.format(fromDateKey(entry.exchange.otherShiftDate))}`,
        ]));
        count += 1;
    } else if (['afternoon', 'continuous', 'holiday'].includes(effectiveShift)) {
        const shift = personalShiftDetails[effectiveShift];
        const detailType = effectiveShift === 'holiday' ? 'holiday-shift' : effectiveShift;
        fragment.append(createPersonalDetailItem(detailType, shift.label, [shift.time]));
        count += 1;
    }

    if (count === 0) {
        elements.myDailyDetailsContent.replaceChildren();
        elements.myDailyDetails.hidden = true;
        return;
    }
    elements.myDailyDetailsContent.replaceChildren(fragment);
    elements.myDailyDetails.hidden = false;
}

function changeMyDisplayedMonth(offset) {
    myDisplayedMonth = new Date(myDisplayedMonth.getFullYear(), myDisplayedMonth.getMonth() + offset, 1);
    mySelectedDateKey = null;
    renderMyScheduleCalendar();
    renderMyScheduleDailyDetails();
}

function returnMyToCurrentMonth() {
    myDisplayedMonth = startOfMonth(today);
    mySelectedDateKey = null;
    renderMyScheduleCalendar();
    renderMyScheduleDailyDetails();
}

function updateMyCalendarFromPicker() {
    const month = Number(elements.myMonthPickerSelect.value);
    const year = Number(elements.myYearPickerInput.value);
    const valid = Number.isInteger(year) && year >= 1900 && year <= 2100;
    elements.myYearPickerInput.setAttribute('aria-invalid', String(!valid));
    if (!valid || month < 0 || month > 11) return;
    myDisplayedMonth = new Date(year, month, 1);
    mySelectedDateKey = null;
    renderMyScheduleCalendar();
    renderMyScheduleDailyDetails();
}

function setPersonalTab(tabName) {
    activePersonalTab = tabName;
    const showCalendar = tabName === 'calendar';
    elements.myScheduleCalendarPanel.hidden = !showCalendar;
    elements.myScheduleHoursPanel.hidden = showCalendar;
    elements.openMyRosterHistory.hidden = !showCalendar;
    elements.hoursHistoryToggle.hidden = showCalendar;
    elements.personalTabs.forEach((tab) => {
        const active = tab.dataset.personalTab === tabName;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
    });
    if (showCalendar) {
        renderMyScheduleCalendar();
        renderMyScheduleDailyDetails();
    } else {
        closeMyMonthYearPicker();
        renderHours();
    }
}

function formatHours(value) {
    if (value === null || value === undefined) return 'รอกำหนดสูตร';
    return `${Number.isInteger(value) ? value : value.toFixed(1)} ชม.`;
}

function renderHours() {
    elements.hoursRemaining.textContent = formatHours(hoursSummary.remaining);
    elements.hoursUsed.textContent = formatHours(hoursSummary.used);
    setPeriodControls(elements.hoursHistoryMonth, elements.hoursHistoryYear, selectedHoursHistoryMonth);

    const transactions = [...hoursTransactions]
        .filter((transaction) => toDateKey(transaction.date).slice(0, 7) === selectedHoursHistoryMonth)
        .sort((first, second) => second.date - first.date);
    const fragment = document.createDocumentFragment();
    if (!transactions.length) {
        const empty = document.createElement('p');
        empty.className = 'empty-state';
        empty.textContent = 'ไม่มีประวัติชั่วโมงในเดือนที่เลือก';
        fragment.append(empty);
    } else {
        const list = document.createElement('div');
        list.className = 'hours-transaction-list';
        transactions.forEach((transaction) => {
            const row = document.createElement('div');
            row.className = 'hours-transaction';
            const content = document.createElement('div');
            const description = document.createElement('strong');
            description.textContent = transaction.description;
            const date = document.createElement('time');
            date.dateTime = transaction.date.toISOString();
            date.textContent = hoursDateFormatter.format(transaction.date);
            content.append(description, date);

            const amount = document.createElement('span');
            const amountState = transaction.amount === null ? 'is-pending' : transaction.amount > 0 ? 'is-positive' : 'is-negative';
            amount.className = `hours-transaction__amount ${amountState}`;
            amount.textContent = transaction.amount === null
                ? 'รอกำหนดสูตร'
                : `${transaction.amount > 0 ? '+' : ''}${formatHours(transaction.amount)}`;
            if (transaction.demoOnly) {
                const demoLabel = document.createElement('small');
                demoLabel.className = 'demo-only-label';
                demoLabel.textContent = 'DEMO ONLY';
                amount.append(demoLabel);
            }
            row.append(content, amount);
            list.append(row);
        });
        fragment.append(list);
    }
    elements.hoursHistoryList.replaceChildren(fragment);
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
    elements.profileMenuName.textContent = profile.fullName;
    elements.profileMenuRole.textContent = profile.role;
    elements.profileFullName.textContent = profile.fullName;
    elements.profileUsername.textContent = profile.username;
    elements.profileEmail.textContent = profile.email || '—';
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

async function handlePasswordSubmit(event) {
    event.preventDefault();

    const currentPassword = elements.currentPassword.value;
    const newPassword = elements.newPassword.value;
    const confirmNewPassword = elements.confirmNewPassword.value;
    const fields = [
        { input: elements.currentPassword, missing: currentPassword === '' },
        { input: elements.newPassword, missing: newPassword === '' },
        { input: elements.confirmNewPassword, missing: confirmNewPassword === '' },
    ];

    fields.forEach(({ input, missing }) => input.setAttribute('aria-invalid', String(missing)));
    const firstMissingField = fields.find(({ missing }) => missing);
    if (firstMissingField) {
        setFormStatus(elements.passwordFormStatus, 'Please complete all password fields.', 'error');
        firstMissingField.input.focus();
        return;
    }
    if (newPassword.length < 8) {
        elements.newPassword.setAttribute('aria-invalid', 'true');
        setFormStatus(elements.passwordFormStatus, 'New password must contain at least 8 characters.', 'error');
        elements.newPassword.focus();
        return;
    }
    if (newPassword !== confirmNewPassword) {
        elements.newPassword.setAttribute('aria-invalid', 'true');
        elements.confirmNewPassword.setAttribute('aria-invalid', 'true');
        setFormStatus(elements.passwordFormStatus, 'New password and confirmation do not match.', 'error');
        elements.confirmNewPassword.focus();
        return;
    }

    const account = window.DMAuth?.findAccountById(profile.memberId);
    try {
        if (!account || !await window.DMAuth.verifyPassword(account, currentPassword)) {
            elements.currentPassword.setAttribute('aria-invalid', 'true');
            setFormStatus(elements.passwordFormStatus, 'Current password is incorrect.', 'error');
            elements.currentPassword.focus();
            return;
        }
        const result = await window.DMAuth.setAccountPassword(profile.memberId, newPassword);
        if (!result.ok) {
            setFormStatus(
                elements.passwordFormStatus,
                result.reason === 'local-mock-fixed'
                    ? 'บัญชีทดสอบ Local Mock ใช้รหัสผ่านคงที่ตาม README'
                    : 'Unable to update this account.',
                'error',
            );
            return;
        }
        profile.forcePasswordChange = false;
        elements.passwordForm.reset();
        setFormStatus(elements.passwordFormStatus, 'Password updated successfully.', 'success');
    } catch {
        setFormStatus(elements.passwordFormStatus, 'Password update is unavailable in this browser.', 'error');
    }
}

function enforceSessionValidity() {
    const session = window.DMAuth?.getValidSession?.();
    if (session) return true;
    window.DMAuth?.clearSession?.();
    window.location.replace('index.html?account=inactive');
    return false;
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

elements.personalTabs.forEach((tab) => {
    tab.addEventListener('click', () => setPersonalTab(tab.dataset.personalTab));
});

[elements.hoursHistoryMonth, elements.hoursHistoryYear].forEach((control) => control.addEventListener('change', () => {
    selectedHoursHistoryMonth = periodKeyFromControls(elements.hoursHistoryMonth, elements.hoursHistoryYear, today);
    renderHours();
}));

elements.hoursHistoryToggle.addEventListener('click', () => {
    toggleDisclosure(elements.hoursHistoryToggle, elements.hoursHistoryContent);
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

elements.logoutButton.addEventListener('click', () => {
    closeProfileMenu();
    window.DMAuth?.clearSession?.();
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

elements.myPreviousMonth.addEventListener('click', () => changeMyDisplayedMonth(-1));
elements.myNextMonth.addEventListener('click', () => changeMyDisplayedMonth(1));
elements.myCurrentMonth.addEventListener('click', returnMyToCurrentMonth);
elements.myMonthYearButton.addEventListener('click', toggleMyMonthYearPicker);
elements.myMonthPickerSelect.addEventListener('change', updateMyCalendarFromPicker);
elements.myYearPickerInput.addEventListener('change', updateMyCalendarFromPicker);
elements.myYearPickerInput.addEventListener('input', () => {
    if (/^\d{4}$/.test(elements.myYearPickerInput.value)) {
        updateMyCalendarFromPicker();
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

elements.myCalendarDays.addEventListener('click', (event) => {
    const dayButton = event.target.closest('.calendar-day[data-date]');
    if (!dayButton) return;
    mySelectedDateKey = dayButton.dataset.date;
    renderMyScheduleCalendar();
    renderMyScheduleDailyDetails();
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

    if (!elements.myMonthYearAnchor.contains(event.target)) {
        closeMyMonthYearPicker();
    }
});

window.addEventListener('storage', (event) => {
    if ([window.DMAuth?.SESSION_KEY, window.DMAuth?.MEMBERS_KEY].includes(event.key)) enforceSessionValidity();
});

window.addEventListener('pageshow', enforceSessionValidity);
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') enforceSessionValidity();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeNotificationPanel();
        closeProfileMenu();
        closeMonthYearPicker();
        closeMyMonthYearPicker();
        closeNavigationDrawer({ restoreFocus: true });
    }
});

/* Initial render */
configureRoleBasedNavigation();
configureNavigationMode();
setActiveMainMenu('team-calendar');
renderCalendar();
renderDailyDetails();
renderMyScheduleCalendar();
renderMyScheduleDailyDetails();
renderHours();
renderNotifications();
renderProfile();

if (profile.forcePasswordChange) {
    requestAnimationFrame(() => {
        setView('profile');
        setFormStatus(elements.passwordFormStatus, 'กรุณาเปลี่ยนรหัสผ่านเริ่มต้นก่อนใช้งานระบบ', 'error');
        elements.currentPassword.focus();
    });
}
