'use strict';

/* Mock workflows share the existing calendar, profile and notification state. */
const workflowToday = new Date(today);
const workflowUserId = profile.memberId;

function workflowDateKey(monthOffset, day) {
    return toDateKey(dateInRelativeMonth(monthOffset, day));
}

const workflowState = {
    activeRequestTab: 'leave',
    activeExchangeListTab: 'incoming',
    activeManagementTab: 'approvals',
    activeMemberManagementTab: 'members',
    activeImportTab: 'roster',
    activeApproval: null,
    memberFilter: 'all',
    selectedMemberId: null,
    activeMemberDetailTab: 'profile',
    historyMonths: {
        leave: workflowDateKey(0, 1).slice(0, 7),
        exchange: workflowDateKey(0, 1).slice(0, 7),
        roster: workflowDateKey(0, 1).slice(0, 7),
        myRoster: workflowDateKey(0, 1).slice(0, 7),
    },
    memberLeaveRecords: {},
    leaveRequests: [
        {
            id: 'leave-001',
            requesterId: workflowUserId,
            leaveType: 'special-hours',
            leaveLabel: 'ลาใช้ชั่วโมงพิเศษ',
            startDate: workflowDateKey(1, 4),
            endDate: workflowDateKey(1, 4),
            daily: [{ date: workflowDateKey(1, 4), period: 'afternoon', startTime: '14:00', endTime: '18:00', included: true }],
            reason: 'ธุระส่วนตัว',
            status: 'pending',
            createdAt: new Date(Date.now() - 45 * 60 * 1000),
            updatedAt: new Date(Date.now() - 45 * 60 * 1000),
            actor: profile.fullName,
        },
        {
            id: 'leave-002',
            requesterId: workflowUserId,
            leaveType: 'sick',
            leaveLabel: 'ลาป่วย',
            startDate: workflowDateKey(-1, 10),
            endDate: workflowDateKey(-1, 10),
            daily: [{ date: workflowDateKey(-1, 10), period: 'full', included: true }],
            reason: '',
            status: 'approved',
            createdAt: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 34 * 24 * 60 * 60 * 1000),
            actor: 'Assistant Manager B',
        },
        {
            id: 'leave-003',
            requesterId: workflowUserId,
            leaveType: 'personal',
            leaveLabel: 'ลากิจ',
            startDate: workflowDateKey(-2, 8),
            endDate: workflowDateKey(-2, 8),
            daily: [{ date: workflowDateKey(-2, 8), period: 'morning', startTime: '09:00', endTime: '12:00', included: true }],
            reason: '',
            status: 'rejected',
            rejectionReason: 'มีสมาชิกลาในช่วงเวลาเดียวกันครบจำนวนแล้ว',
            createdAt: new Date(Date.now() - 65 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 64 * 24 * 60 * 60 * 1000),
            actor: 'Assistant Manager B',
        },
        {
            id: 'leave-overlap-001',
            requesterId: 'm-002',
            leaveType: 'annual',
            leaveLabel: 'ลาพักร้อน',
            startDate: workflowDateKey(1, 15),
            endDate: workflowDateKey(1, 15),
            daily: [{ date: workflowDateKey(1, 15), period: 'full', included: true }],
            reason: '', status: 'approved', createdAt: new Date(), updatedAt: new Date(), actor: 'Assistant Manager B',
        },
        {
            id: 'leave-overlap-002',
            requesterId: 'm-003',
            leaveType: 'sick',
            leaveLabel: 'ลาป่วย',
            startDate: workflowDateKey(1, 15),
            endDate: workflowDateKey(1, 15),
            daily: [{ date: workflowDateKey(1, 15), period: 'morning', startTime: '09:00', endTime: '12:00', included: true }],
            reason: '', status: 'approved', createdAt: new Date(), updatedAt: new Date(), actor: 'Assistant Manager B',
        },
    ],
    exchangeRequests: [
        {
            id: 'exchange-001',
            senderId: 'm-002',
            senderName: 'กิตติ',
            recipientId: workflowUserId,
            recipientName: profile.fullName,
            ownDate: workflowDateKey(1, 8),
            ownShift: 'afternoon',
            otherDate: workflowDateKey(1, 9),
            otherShift: 'morning',
            reason: 'ติดประชุมภายนอก',
            status: 'pending',
            createdAt: new Date(Date.now() - 30 * 60 * 1000),
        },
        {
            id: 'exchange-002',
            senderId: workflowUserId,
            senderName: profile.fullName,
            recipientId: 'm-003',
            recipientName: 'พิมพ์ชนก',
            ownDate: workflowDateKey(1, 12),
            ownShift: 'continuous',
            otherDate: workflowDateKey(1, 13),
            otherShift: 'morning',
            reason: '',
            status: 'pending',
            createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
        },
        {
            id: 'exchange-003',
            senderId: workflowUserId,
            senderName: profile.fullName,
            recipientId: 'm-004',
            recipientName: 'อรทัย',
            ownDate: workflowDateKey(-1, 18),
            ownShift: 'morning',
            otherDate: workflowDateKey(-1, 19),
            otherShift: 'afternoon',
            reason: '',
            status: 'accepted',
            createdAt: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 39 * 24 * 60 * 60 * 1000),
        },
    ],
    specialHoursRequests: [
        {
            id: 'hours-request-001',
            memberId: 'm-002',
            memberName: 'กิตติ',
            date: workflowDateKey(0, 7),
            requestedHours: 2,
            reason: 'ทำงานเพิ่มเติมหลังเวร',
            status: 'pending',
            createdAt: new Date(Date.now() - 20 * 60 * 1000),
        },
    ],
    hoursHistory: {
        [workflowUserId]: hoursTransactions,
        'm-002': [],
        'm-003': [],
        'm-004': [],
        'm-005': [],
    },
    members: [
        { id: workflowUserId, fullName: profile.fullName, nickname: profile.fullName.split(' ')[0], username: profile.username, email: profile.email || '', role: profile.role, status: profile.accountStatus, initialPassword: profile.forcePasswordChange, passwordSetupPending: profile.forcePasswordChange, accountDeleted: false },
        { id: 'm-002', fullName: 'กิตติ วัฒนา', nickname: 'กิตติ', username: 'kitti', email: 'kitti@example.com', role: 'Member', status: 'Active', initialPassword: true, passwordSetupPending: true, accountDeleted: false },
        { id: 'm-003', fullName: 'พิมพ์ชนก ศรีสุข', nickname: 'พิมพ์ชนก', username: 'pim', email: 'pim@example.com', role: 'Member', status: 'Active', initialPassword: true, passwordSetupPending: true, accountDeleted: false },
        { id: 'm-004', fullName: 'อรทัย มีสุข', nickname: 'อรทัย', username: 'orn', email: 'orn@example.com', role: 'Assistant Manager', status: 'Active', initialPassword: true, passwordSetupPending: true, accountDeleted: false },
        { id: 'm-005', fullName: 'ธนา บุญดี', nickname: 'ธนา', username: 'thana', email: 'thana@example.com', role: 'Member', status: 'Inactive', initialPassword: false, passwordSetupPending: false, accountDeleted: false },
    ],
    rosterRecords: [
        { memberId: workflowUserId, date: workflowDateKey(0, 4), shift: 'afternoon', method: 'bulk-upload' },
        { memberId: workflowUserId, date: workflowDateKey(0, 7), shift: 'continuous', method: 'bulk-upload' },
        { memberId: workflowUserId, date: workflowDateKey(0, 14), shift: 'holiday', method: 'bulk-upload' },
        { memberId: workflowUserId, date: workflowDateKey(0, 18), shift: 'afternoon', method: 'exchange' },
        { memberId: workflowUserId, date: workflowDateKey(0, 26), shift: 'afternoon', method: 'bulk-upload' },
        { memberId: 'm-002', date: workflowDateKey(0, 18), shift: 'continuous', method: 'bulk-upload' },
        { memberId: 'm-003', date: workflowDateKey(0, 22), shift: 'afternoon', method: 'individual-edit' },
        { memberId: 'm-002', date: workflowDateKey(1, 8), shift: 'afternoon', method: 'bulk-upload' },
        { memberId: workflowUserId, date: workflowDateKey(1, 9), shift: 'morning', method: 'bulk-upload' },
        { memberId: workflowUserId, date: workflowDateKey(1, 12), shift: 'continuous', method: 'bulk-upload' },
        { memberId: 'm-003', date: workflowDateKey(1, 13), shift: 'morning', method: 'bulk-upload' },
    ],
    rosterHistory: [
        {
            id: 'roster-history-001',
            editedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
            editor: profile.fullName,
            memberId: 'm-003',
            shiftDate: workflowDateKey(0, 22),
            oldShift: 'morning',
            newShift: 'afternoon',
            method: 'individual-edit',
        },
        {
            id: 'roster-history-002',
            editedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
            editor: profile.fullName,
            method: 'bulk-upload',
            dateRange: `${workflowDateKey(0, 1)} – ${workflowDateKey(0, 31)}`,
            changes: [
                { memberId: 'm-002', date: workflowDateKey(0, 18), oldShift: 'morning', newShift: 'continuous' },
                { memberId: workflowUserId, date: workflowDateKey(0, 18), oldShift: 'morning', newShift: 'afternoon' },
            ],
        },
    ],
    holidays: [
        { id: 'holiday-001', name: 'วันหยุดประจำไตรมาส', startDate: workflowDateKey(0, 14), endDate: workflowDateKey(0, 14) },
        { id: 'holiday-002', name: 'วันหยุดปีใหม่', startDate: workflowDateKey(1, 17), endDate: workflowDateKey(1, 17) },
    ],
    overlapCounts: new Map([[workflowDateKey(1, 15), 2]]),
    excelPreview: null,
    holidayImportPreview: null,
};

workflowState.members = workflowState.members.filter((member, index, members) =>
    members.findIndex((candidate) => candidate.id === member.id) === index,
);

function persistWorkflowMembers() {
    if (window.DMAuth) {
        const members = workflowState.members.map((member) => ({
            ...(window.DMAuth.findAccountById(member.id) || {}),
            ...member,
        }));
        window.DMAuth.writeStoredMembers(members);
        return;
    }
    localStorage.setItem('dmTimeMembers', JSON.stringify(workflowState.members));
}

try {
    const storedMembers = window.DMAuth
        ? window.DMAuth.readStoredMembers()
        : JSON.parse(localStorage.getItem('dmTimeMembers') || '[]');
    storedMembers.forEach((stored) => {
        const existing = workflowState.members.find((member) => member.id === stored.id || member.username.toLowerCase() === String(stored.username || '').toLowerCase());
        if (existing) Object.assign(existing, stored);
        else workflowState.members.push(stored);
    });
} catch {
    localStorage.removeItem('dmTimeMembers');
}

const workflowElements = {
    requestTabs: [...document.querySelectorAll('[data-request-tab]')],
    leavePanel: document.querySelector('#leave-requests-panel'),
    exchangePanel: document.querySelector('#exchange-requests-panel'),
    leaveForm: document.querySelector('#leave-request-form'),
    leaveRequestId: document.querySelector('#leave-request-id'),
    leaveType: document.querySelector('#leave-type'),
    leaveOtherGroup: document.querySelector('#leave-other-group'),
    leaveOtherText: document.querySelector('#leave-other-text'),
    leaveStart: document.querySelector('#leave-start-date'),
    leaveEnd: document.querySelector('#leave-end-date'),
    leaveReason: document.querySelector('#leave-reason'),
    leaveDailyConfig: document.querySelector('#leave-daily-config'),
    leaveSummary: document.querySelector('#leave-summary'),
    leaveStatus: document.querySelector('#leave-form-status'),
    leavePendingList: document.querySelector('#leave-pending-list'),
    leaveHistoryToggle: document.querySelector('#leave-history-toggle'),
    leaveHistoryContent: document.querySelector('#leave-history-panel'),
    leaveHistoryMonth: document.querySelector('#leave-history-month'),
    leaveHistoryYear: document.querySelector('#leave-history-year'),
    leaveHistoryList: document.querySelector('#leave-history-list'),
    exchangeForm: document.querySelector('#exchange-request-form'),
    exchangeOwnDate: document.querySelector('#exchange-own-date'),
    exchangeOwnShift: document.querySelector('#exchange-own-shift'),
    exchangeOwnDetails: document.querySelector('#exchange-own-details'),
    exchangeMember: document.querySelector('#exchange-member'),
    exchangeOtherDate: document.querySelector('#exchange-other-date'),
    exchangeOtherShift: document.querySelector('#exchange-other-shift'),
    exchangeOtherDetails: document.querySelector('#exchange-other-details'),
    exchangeReview: document.querySelector('#exchange-review'),
    exchangeReviewContent: document.querySelector('#exchange-review-content'),
    exchangeReason: document.querySelector('#exchange-reason'),
    exchangeStatus: document.querySelector('#exchange-form-status'),
    exchangeIncomingList: document.querySelector('#exchange-incoming-list'),
    exchangeSentList: document.querySelector('#exchange-sent-list'),
    exchangeListTabs: [...document.querySelectorAll('[data-exchange-list-tab]')],
    exchangeListPanels: {
        incoming: document.querySelector('#exchange-incoming-panel'),
        sent: document.querySelector('#exchange-sent-panel'),
    },
    exchangeRequestLists: document.querySelector('#exchange-request-lists'),
    exchangeHistoryToggle: document.querySelector('#exchange-history-toggle'),
    exchangeHistoryContent: document.querySelector('#exchange-history-panel'),
    exchangeHistoryMonth: document.querySelector('#exchange-history-month'),
    exchangeHistoryYear: document.querySelector('#exchange-history-year'),
    exchangeHistoryList: document.querySelector('#exchange-history-list'),
    exchangeHistoryDialog: document.querySelector('#exchange-history-dialog'),
    exchangeHistoryDialogContent: document.querySelector('#exchange-history-dialog-content'),
    exchangeDialogWorkflowActions: document.querySelector('#exchange-dialog-workflow-actions'),
    closeExchangeHistoryDialog: document.querySelector('#close-exchange-history-dialog'),
    closeExchangeHistoryDialogFooter: document.querySelector('#close-exchange-history-dialog-footer'),
    managementTabs: [...document.querySelectorAll('[data-management-tab]')],
    memberManagementTabsContainer: document.querySelector('#member-management-tabs'),
    memberManagementTabs: [...document.querySelectorAll('[data-member-management-tab]')],
    managementPanels: {
        roster: document.querySelector('#management-roster-panel'),
        approvals: document.querySelector('#management-approvals-panel'),
        members: document.querySelector('#management-members-panel'),
        settings: document.querySelector('#management-settings-panel'),
    },
    rosterForm: document.querySelector('#roster-edit-form'),
    rosterMember: document.querySelector('#roster-member'),
    rosterDate: document.querySelector('#roster-date'),
    rosterShift: document.querySelector('#roster-shift'),
    rosterStatus: document.querySelector('#roster-form-status'),
    rosterTableBody: document.querySelector('#roster-table-body'),
    rosterFilterMember: document.querySelector('#roster-filter-member'),
    rosterFilterDate: document.querySelector('#roster-filter-date'),
    rosterFilterShift: document.querySelector('#roster-filter-shift'),
    clearRosterFilters: document.querySelector('#clear-roster-filters'),
    rosterHistoryButton: document.querySelector('#open-roster-history'),
    rosterHistoryPanel: document.querySelector('#roster-history-panel'),
    rosterHistoryList: document.querySelector('#roster-history-list'),
    historyMonth: document.querySelector('#history-month'),
    historyYear: document.querySelector('#history-year'),
    historyMember: document.querySelector('#history-member'),
    historyType: document.querySelector('#history-type'),
    rosterImportSection: document.querySelector('#roster-import-section'),
    importTabs: [...document.querySelectorAll('[data-import-tab]')],
    importRosterPanel: document.querySelector('#import-roster-panel'),
    importHolidayPanel: document.querySelector('#import-holiday-panel'),
    holidayUploadFile: document.querySelector('#holiday-upload-file'),
    holidayImportStatus: document.querySelector('#holiday-import-status'),
    holidayImportPreview: document.querySelector('#holiday-import-preview'),
    holidaySettingsSection: document.querySelector('#holiday-settings-section'),
    approvalList: document.querySelector('#approval-list'),
    approvalDialog: document.querySelector('#approval-dialog'),
    approvalDialogTitle: document.querySelector('#approval-dialog-title'),
    approvalDialogContent: document.querySelector('#approval-dialog-content'),
    approvalDialogActions: document.querySelector('#approval-dialog-actions'),
    approvalRejectionGroup: document.querySelector('#approval-rejection-group'),
    approvalRejectionReason: document.querySelector('#approval-rejection-reason'),
    closeApprovalDialog: document.querySelector('#close-approval-dialog'),
    memberSearch: document.querySelector('#member-search'),
    memberFilters: [...document.querySelectorAll('[data-member-filter]')],
    memberForm: document.querySelector('#member-form'),
    memberId: document.querySelector('#member-id'),
    memberFullName: document.querySelector('#member-full-name'),
    memberNickname: document.querySelector('#member-nickname'),
    memberUsername: document.querySelector('#member-username'),
    memberEmail: document.querySelector('#member-email'),
    memberRole: document.querySelector('#member-role'),
    memberStatus: document.querySelector('#member-status'),
    memberFormStatus: document.querySelector('#member-form-status'),
    memberList: document.querySelector('#member-list'),
    memberDetails: document.querySelector('#member-details'),
    memberDetailsTitle: document.querySelector('#member-details-title'),
    memberDetailTabs: [...document.querySelectorAll('[data-member-detail-tab]')],
    memberDetailFilters: document.querySelector('#member-detail-filters'),
    memberDetailStart: document.querySelector('#member-detail-start'),
    memberDetailEnd: document.querySelector('#member-detail-end'),
    memberDetailsContent: document.querySelector('#member-details-content'),
    rosterUploadStart: document.querySelector('#roster-upload-start'),
    rosterUploadEnd: document.querySelector('#roster-upload-end'),
    rosterUploadFile: document.querySelector('#roster-upload-file'),
    excelPreview: document.querySelector('#excel-preview'),
    holidayForm: document.querySelector('#holiday-form'),
    holidayId: document.querySelector('#holiday-id'),
    holidayName: document.querySelector('#holiday-name'),
    holidayStart: document.querySelector('#holiday-start'),
    holidayEnd: document.querySelector('#holiday-end'),
    holidayStatus: document.querySelector('#holiday-form-status'),
    holidayList: document.querySelector('#holiday-list'),
    specialHoursForm: document.querySelector('#special-hours-form'),
    specialHoursDate: document.querySelector('#special-hours-date'),
    specialHoursAmount: document.querySelector('#special-hours-amount'),
    specialHoursReason: document.querySelector('#special-hours-reason'),
    specialHoursStatus: document.querySelector('#special-hours-form-status'),
    specialHoursRequestList: document.querySelector('#special-hours-request-list'),
    myRosterHistoryButton: document.querySelector('#open-my-roster-history'),
    myRosterHistoryPanel: document.querySelector('#my-roster-history-panel'),
    myRosterHistoryMonth: document.querySelector('#my-roster-history-month'),
    myRosterHistoryYear: document.querySelector('#my-roster-history-year'),
    myRosterHistoryList: document.querySelector('#my-roster-history-list'),
};

const leaveTypeLabels = {
    'special-hours': 'ลาใช้ชั่วโมงพิเศษ',
    personal: 'ลากิจ',
    sick: 'ลาป่วย',
    annual: 'ลาพักร้อน',
    other: 'อื่น ๆ',
};

const leaveStatusLabels = {
    pending: 'รออนุมัติ',
    recorded: 'บันทึกแล้ว',
    approved: 'อนุมัติแล้ว',
    rejected: 'ไม่อนุมัติ',
    cancelled: 'ยกเลิกแล้ว',
};

const exchangeStatusLabels = {
    pending: 'รอการตอบรับ',
    accepted: 'แลกเวรสำเร็จ',
    rejected: 'ปฏิเสธ',
    cancelled: 'ยกเลิกแล้ว',
};

const shiftLabels = {
    morning: 'เวรเช้า',
    afternoon: 'เวรบ่าย',
    continuous: 'เวรต่อเนื่อง',
    holiday: 'เวร Holiday',
    off: 'OFF',
};

const shiftScheduleDetails = {
    morning: '09:00–18:00',
    afternoon: '14:00–22:00',
    continuous: '09:00–22:00',
    holiday: '09:00–22:00',
    off: 'ไม่มีเวร',
};

const rosterMethodLabels = {
    'bulk-upload': 'Team Calendar Update',
    'individual-edit': 'แก้ไขรายบุคคล',
    exchange: 'แลกเวร',
};

function isAssistantManager() {
    return profile.role === 'Assistant Manager' && profile.accountStatus === 'Active';
}

function requireAssistantManager(statusElement = null) {
    if (isAssistantManager()) return true;
    if (statusElement) setWorkflowStatus(statusElement, 'คุณไม่มีสิทธิ์ดำเนินการนี้');
    return false;
}

function escapeHtml(value) {
    return String(value ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

function isValidHourAmount(value) {
    return Number.isFinite(value) && value >= 0.5 && Number.isInteger(value * 2);
}

function workflowId(prefix) {
    return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`;
}

function workflowDate(value) {
    return fromDateKey(value);
}

function workflowDateText(value) {
    return shortDateFormatter.format(workflowDate(value));
}

function workflowTimestamp(value) {
    return notificationDateFormatter.format(value);
}

function workflowDateRange(start, end) {
    const dates = [];
    const current = workflowDate(start);
    const last = workflowDate(end);
    while (current <= last) {
        dates.push(toDateKey(current));
        current.setDate(current.getDate() + 1);
    }
    return dates;
}

function memberById(id) {
    return workflowState.members.find((member) => member.id === id);
}

function setWorkflowStatus(element, message, type = 'error') {
    element.textContent = message;
    element.className = `form-status ${type === 'success' ? 'is-success' : 'is-error'}`;
    element.hidden = false;
}

function clearWorkflowStatus(element) {
    element.textContent = '';
    element.className = 'form-status';
    element.hidden = true;
}

function createEmptyState(message) {
    const empty = document.createElement('p');
    empty.className = 'empty-state empty-state--compact';
    empty.textContent = message;
    return empty;
}

function createStatusBadge(status, label) {
    const badge = document.createElement('span');
    badge.className = `request-status request-status--${status}`;
    badge.textContent = label;
    return badge;
}

function addWorkflowNotification(type, message, target, recipients = 'current') {
    notifications.push({
        id: Math.max(...notifications.map((item) => item.id), 0) + 1,
        type,
        message,
        receivedAt: new Date(),
        unread: true,
        target,
        recipients,
    });
    renderNotifications();
}

function syncCalendars() {
    renderCalendar();
    renderDailyDetails();
    renderMyScheduleCalendar();
    renderMyScheduleDailyDetails();
}

function getRosterStatus(dateKey) {
    const date = workflowDate(dateKey);
    const entry = getPersonalScheduleEntry(date);
    const rosterRecord = workflowState.rosterRecords.find((record) => record.memberId === workflowUserId && record.date === dateKey);
    const storedPersonalRoster = myScheduleData[dateKey];
    const hasStoredPersonalRoster = Boolean(storedPersonalRoster && !storedPersonalRoster.derivedFromDefaultRoster);
    const hasExplicitRoster = Boolean(rosterRecord || hasStoredPersonalRoster);
    const shift = rosterRecord?.shift || getEffectivePersonalShift(entry);
    if (entry.holiday && !hasExplicitRoster) {
        return { label: `Holiday: ${entry.holiday}`, included: false, shift: null, holiday: true };
    }
    if (entry.dayOff || shift === 'off') return { label: 'OFF', included: false, shift: null, holiday: Boolean(entry.holiday) };
    if (entry.holiday && !shift) return { label: `Holiday: ${entry.holiday}`, included: false, shift: null, holiday: true };
    return {
        label: entry.holiday ? `${entry.holiday} · ${personalShiftDetails[shift]?.label || 'มีเวร'}` : personalShiftDetails[shift]?.label || 'เวรเช้า',
        included: true,
        shift: shift || 'morning',
        holiday: Boolean(entry.holiday),
    };
}

function readLeaveDailyConfig() {
    return [...workflowElements.leaveDailyConfig.querySelectorAll('[data-leave-day]')].map((row) => {
        const period = row.querySelector('[data-period]').value;
        return {
            date: row.dataset.leaveDay,
            included: row.dataset.included === 'true',
            period,
            startTime: period === 'custom' ? row.querySelector('[data-start-time]').value : period === 'morning' ? '09:00' : period === 'afternoon' ? '14:00' : null,
            endTime: period === 'custom' ? row.querySelector('[data-end-time]').value : period === 'morning' ? '12:00' : period === 'afternoon' ? '18:00' : null,
        };
    });
}

function buildLeaveDailyConfig() {
    const start = workflowElements.leaveStart.value;
    const end = workflowElements.leaveEnd.value;
    workflowElements.leaveDailyConfig.replaceChildren();
    workflowElements.leaveSummary.hidden = true;
    if (!start || !end || end < start) return;

    workflowDateRange(start, end).forEach((dateKey) => {
        const roster = getRosterStatus(dateKey);
        const row = document.createElement('div');
        row.className = `daily-config-row${roster.included ? '' : ' is-skipped'}`;
        row.dataset.leaveDay = dateKey;
        row.dataset.included = String(roster.included);
        row.innerHTML = `
            <div><strong>${workflowDateText(dateKey)}</strong><span>${escapeHtml(roster.label)}</span></div>
            <label>ช่วงเวลา
                <select data-period ${roster.included ? '' : 'disabled'}>
                    <option value="full">ทั้งวัน</option>
                    <option value="morning">ช่วงเช้า</option>
                    <option value="afternoon">ช่วงบ่าย</option>
                    <option value="custom">ระบุช่วงเวลา</option>
                </select>
            </label>
            <div class="custom-time" hidden><input data-start-time type="time" aria-label="เวลาเริ่ม"><span>–</span><input data-end-time type="time" aria-label="เวลาสิ้นสุด"></div>`;
        workflowElements.leaveDailyConfig.append(row);
    });
    updateLeaveSummary();
}

function updateLeaveSummary() {
    const daily = readLeaveDailyConfig();
    const included = daily.filter((day) => day.included);
    if (daily.length === 0) {
        workflowElements.leaveSummary.hidden = true;
        return;
    }
    const rows = daily.map((day) => {
        const roster = getRosterStatus(day.date);
        if (!day.included) {
            return `<li><strong>${workflowDateText(day.date)}</strong><span>${escapeHtml(roster.label)} · ข้าม ไม่ถือเป็นวันลา</span></li>`;
        }
        const period = day.period === 'full' ? 'ทั้งวัน' : day.period === 'morning' ? 'ช่วงเช้า · 09:00–12:00' : day.period === 'afternoon' ? 'ช่วงบ่าย · 14:00–18:00' : `${day.startTime || '—'}–${day.endTime || '—'}`;
        return `<li><strong>${workflowDateText(day.date)}</strong><span>${escapeHtml(roster.label)} · ${period}</span></li>`;
    }).join('');
    const pendingFormula = workflowElements.leaveType.value === 'special-hours'
        ? '<p class="calculation-pending-note">ชั่วโมงที่จะใช้: รอกำหนดสูตร (Calculation Rules Pending)</p>'
        : '';
    workflowElements.leaveSummary.innerHTML = `<h3>Leave Summary</h3><ul>${rows || '<li>ไม่มีวันที่ที่นับเป็นวันลา</li>'}</ul><p>จำนวนวันที่นับเป็นลา: ${included.length}</p>${pendingFormula}`;
    workflowElements.leaveSummary.hidden = false;
}

function resetLeaveForm() {
    workflowElements.leaveForm.reset();
    workflowElements.leaveRequestId.value = '';
    workflowElements.leaveOtherGroup.hidden = true;
    workflowElements.leaveDailyConfig.replaceChildren();
    workflowElements.leaveSummary.hidden = true;
    clearWorkflowStatus(workflowElements.leaveStatus);
    workflowElements.leaveForm.hidden = true;
}

function leavePeriodBounds(day) {
    if (day.period === 'full') return ['00:00', '23:59'];
    if (day.period === 'morning') return ['09:00', '12:00'];
    if (day.period === 'afternoon') return ['14:00', '18:00'];
    return [day.startTime || '00:00', day.endTime || '23:59'];
}

function leavePeriodsOverlap(first, second) {
    const [firstStart, firstEnd] = leavePeriodBounds(first);
    const [secondStart, secondEnd] = leavePeriodBounds(second);
    return firstStart < secondEnd && secondStart < firstEnd;
}

function confirmedLeaveOverlapCount(day, currentRequestId = null) {
    return workflowState.leaveRequests.filter((request) =>
        request.id !== currentRequestId
        && ['recorded', 'approved'].includes(request.status)
        && request.daily.some((existingDay) => existingDay.included && existingDay.date === day.date && leavePeriodsOverlap(day, existingDay)),
    ).length;
}

function leaveRequiresApproval(daily, currentRequestId = null) {
    return daily.some((item) => {
        if (!item.included) return false;
        const date = workflowDate(item.date);
        const roster = getRosterStatus(item.date);
        const weekend = date.getDay() === 0 || date.getDay() === 6;
        const overlap = confirmedLeaveOverlapCount(item, currentRequestId);
        return weekend || roster.holiday || overlap >= 2;
    });
}

function applyLeaveRecord(record) {
    if (!['recorded', 'approved'].includes(record.status)) return;
    const requester = memberById(record.requesterId);
    const requesterName = requester?.fullName || record.requesterId;
    const memberRecords = workflowState.memberLeaveRecords[record.requesterId]
        || (workflowState.memberLeaveRecords[record.requesterId] = {});

    record.daily.filter((day) => day.included).forEach((day) => {
        const leaveRecord = {
            leaveType: record.leaveLabel,
            paymentSource: record.leaveType === 'special-hours' ? 'accumulated-special-hours' : 'welfare-leave',
            paymentDescription: record.leaveLabel,
            durationLabel: day.period === 'full' ? 'ทั้งวัน' : day.period === 'morning' ? 'ช่วงเช้า' : day.period === 'afternoon' ? 'ช่วงบ่าย' : 'ระบุช่วงเวลา',
            startTime: day.startTime,
            endTime: day.endTime,
            requestId: record.id,
        };
        memberRecords[day.date] = leaveRecord;

        const teamEntry = calendarData[day.date] || createCalendarEntry();
        teamEntry.leaves = [
            ...teamEntry.leaves.filter((item) => item.requestId !== record.id),
            { name: requesterName, ...leaveRecord },
        ];
        calendarData[day.date] = teamEntry;

        if (record.requesterId === workflowUserId) {
            const hadStoredRoster = Object.prototype.hasOwnProperty.call(myScheduleData, day.date);
            const hasRosterRecord = workflowState.rosterRecords.some((item) => item.memberId === workflowUserId && item.date === day.date);
            const personalEntry = getPersonalScheduleEntry(workflowDate(day.date));
            myScheduleData[day.date] = {
                ...personalEntry,
                derivedFromDefaultRoster: Boolean(personalEntry.derivedFromDefaultRoster || (!hadStoredRoster && !hasRosterRecord)),
                leave: { ...leaveRecord },
            };
        }
    });
    syncCalendars();
}

function removeLeaveRecord(record) {
    record.daily.forEach((day) => {
        if (calendarData[day.date]) {
            calendarData[day.date].leaves = calendarData[day.date].leaves.filter((item) => item.requestId !== record.id);
        }
        const memberRecords = workflowState.memberLeaveRecords[record.requesterId];
        if (memberRecords?.[day.date]?.requestId === record.id) delete memberRecords[day.date];
        if (record.requesterId === workflowUserId && myScheduleData[day.date]?.leave?.requestId === record.id) {
            if (myScheduleData[day.date].derivedFromDefaultRoster) delete myScheduleData[day.date];
            else myScheduleData[day.date] = { ...myScheduleData[day.date], leave: null };
        }
    });
    syncCalendars();
}

function createWorkflowCard(title, meta, status, actions = []) {
    const card = document.createElement('article');
    card.className = 'workflow-list-item';
    const content = document.createElement('div');
    const heading = document.createElement('h4');
    heading.textContent = title;
    const description = document.createElement('p');
    description.textContent = meta;
    content.append(heading, description);
    const side = document.createElement('div');
    side.className = 'workflow-list-item__side';
    if (status) side.append(status);
    if (actions.length) {
        const actionRow = document.createElement('div');
        actionRow.className = 'inline-actions';
        actions.forEach((action) => actionRow.append(action));
        side.append(actionRow);
    }
    card.append(content, side);
    return card;
}

function actionButton(label, action, id, style = 'text-button') {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = style;
    button.textContent = label;
    button.dataset.action = action;
    button.dataset.id = id;
    return button;
}

function leaveRequestSummary(request) {
    const dates = request.startDate === request.endDate
        ? workflowDateText(request.startDate)
        : `${workflowDateText(request.startDate)} – ${workflowDateText(request.endDate)}`;
    const periods = request.daily.filter((day) => day.included).map((day) => {
        if (day.period === 'full') return 'ทั้งวัน';
        if (day.period === 'morning') return 'ช่วงเช้า';
        if (day.period === 'afternoon') return 'ช่วงบ่าย';
        return `${day.startTime || '—'}–${day.endTime || '—'}`;
    });
    return `${dates} · ${periods.join(', ') || 'ไม่มีวันที่นับเป็นลา'}`;
}

function renderLeaveRequests() {
    const own = workflowState.leaveRequests
        .filter((request) => request.requesterId === workflowUserId)
        .sort((a, b) => b.createdAt - a.createdAt);
    const pending = own.filter((request) => request.status === 'pending');
    setPeriodControls(workflowElements.leaveHistoryMonth, workflowElements.leaveHistoryYear, workflowState.historyMonths.leave);
    const history = own.filter((request) => request.status !== 'pending' && request.startDate.slice(0, 7) === workflowState.historyMonths.leave);

    workflowElements.leavePendingList.replaceChildren();
    if (!pending.length) workflowElements.leavePendingList.append(createEmptyState('ไม่มีคำขอที่รออนุมัติ'));
    pending.forEach((request) => {
        workflowElements.leavePendingList.append(createWorkflowCard(
            request.leaveLabel,
            leaveRequestSummary(request),
            createStatusBadge(request.status, leaveStatusLabels[request.status]),
            [actionButton('แก้ไข', 'edit-leave', request.id), actionButton('ยกเลิก', 'cancel-leave', request.id, 'text-button text-button--danger')],
        ));
    });

    workflowElements.leaveHistoryList.replaceChildren();
    if (!history.length) workflowElements.leaveHistoryList.append(createEmptyState('ยังไม่มีประวัติการลา'));
    history.forEach((request) => {
        const actions = [];
        if (['recorded', 'approved'].includes(request.status) && workflowDate(request.startDate) > workflowToday) {
            actions.push(actionButton('ยกเลิก', 'cancel-leave', request.id, 'text-button text-button--danger'));
        }
        const card = createWorkflowCard(
            request.leaveLabel,
            `${leaveRequestSummary(request)} · ${request.rejectionReason || leaveStatusLabels[request.status]}`,
            createStatusBadge(request.status, leaveStatusLabels[request.status]),
            actions,
        );
        workflowElements.leaveHistoryList.append(card);
    });
}

function populateMemberSelects() {
    const activeMembers = workflowState.members.filter((member) => member.status === 'Active' && !member.accountDeleted);
    const setOptions = (select, members, placeholder = null) => {
        const selectedValue = select.value;
        select.replaceChildren();
        if (placeholder !== null) {
            const option = document.createElement('option');
            option.value = '';
            option.textContent = placeholder;
            select.append(option);
        }
        members.forEach((member) => {
            const option = document.createElement('option');
            option.value = member.id;
            option.textContent = member.fullName;
            select.append(option);
        });
        if ([...select.options].some((option) => option.value === selectedValue)) select.value = selectedValue;
    };
    setOptions(workflowElements.exchangeMember, activeMembers.filter((member) => member.id !== workflowUserId), 'เลือกสมาชิก');
    setOptions(workflowElements.rosterMember, activeMembers);
    setOptions(workflowElements.rosterFilterMember, workflowState.members.filter((member) => !member.accountDeleted), 'สมาชิกทั้งหมด');
    setOptions(workflowElements.historyMember, workflowState.members, 'สมาชิกทั้งหมด');
}

function renderExchangeRequests() {
    const incoming = workflowState.exchangeRequests.filter((item) => item.recipientId === workflowUserId && item.status === 'pending');
    const sent = workflowState.exchangeRequests.filter((item) => item.senderId === workflowUserId && item.status === 'pending');
    setPeriodControls(workflowElements.exchangeHistoryMonth, workflowElements.exchangeHistoryYear, workflowState.historyMonths.exchange);
    const history = workflowState.exchangeRequests.filter((item) =>
        item.status !== 'pending'
        && (item.senderId === workflowUserId || item.recipientId === workflowUserId)
        && (item.ownDate.slice(0, 7) === workflowState.historyMonths.exchange || item.otherDate.slice(0, 7) === workflowState.historyMonths.exchange),
    );

    const renderList = (container, items) => {
        container.replaceChildren();
        if (!items.length) container.append(createEmptyState('ไม่มีรายการ'));
        items.forEach((item) => {
            const actions = [];
            const card = createWorkflowCard(
                `${item.senderName} ↔ ${item.recipientName}`,
                `${workflowDateText(item.ownDate)} · ${shiftLabels[item.ownShift]} ↔ ${workflowDateText(item.otherDate)} · ${shiftLabels[item.otherShift]}`,
                createStatusBadge(item.status, exchangeStatusLabels[item.status]),
                actions,
            );
            card.classList.add('workflow-list-item--interactive');
            card.dataset.exchangeRequestId = item.id;
            card.tabIndex = 0;
            card.setAttribute('role', 'button');
            card.setAttribute('aria-label', `ดูรายละเอียดการแลกเวร ${item.senderName} และ ${item.recipientName}`);
            container.append(card);
        });
    };
    renderList(workflowElements.exchangeIncomingList, incoming);
    renderList(workflowElements.exchangeSentList, sent);
    renderList(workflowElements.exchangeHistoryList, history);
}

function closeExchangeHistoryDialog() {
    if (workflowElements.exchangeHistoryDialog.open) workflowElements.exchangeHistoryDialog.close();
}

function openExchangeHistoryDialog(id) {
    const request = workflowState.exchangeRequests.find((item) =>
        item.id === id
        && (item.senderId === workflowUserId || item.recipientId === workflowUserId),
    );
    if (!request) return;

    workflowElements.exchangeHistoryDialogContent.replaceChildren();
    workflowElements.exchangeDialogWorkflowActions.replaceChildren();
    const overview = document.createElement('dl');
    overview.className = 'approval-detail-list';
    const addOverviewRow = (label, value) => {
        const row = document.createElement('div');
        const term = document.createElement('dt');
        const detail = document.createElement('dd');
        term.textContent = label;
        detail.textContent = value || '-';
        row.append(term, detail);
        overview.append(row);
    };
    addOverviewRow('วันที่ส่งคำขอ', request.createdAt ? workflowTimestamp(request.createdAt) : '-');
    addOverviewRow('สถานะคำขอ', exchangeStatusLabels[request.status] || request.status || '-');
    addOverviewRow('ดำเนินการเสร็จสิ้น', request.updatedAt ? workflowTimestamp(request.updatedAt) : '-');
    addOverviewRow('เหตุผล / หมายเหตุ', request.reason || '-');

    const parties = document.createElement('div');
    parties.className = 'exchange-history-parties';
    const createParty = (title, name, date, originalShift, resultingShift) => {
        const section = document.createElement('section');
        section.className = 'exchange-history-party';
        const heading = document.createElement('h4');
        heading.textContent = title;
        const list = document.createElement('dl');
        [
            ['ชื่อสมาชิก', name || '-'],
            ['วันที่และเวรเดิม', date && originalShift ? `${workflowDateText(date)} · ${shiftLabels[originalShift] || originalShift}` : '-'],
            ['เวรหลังแลกเปลี่ยน', request.status === 'accepted' && date && resultingShift ? `${workflowDateText(date)} · ${shiftLabels[resultingShift] || resultingShift}` : '-'],
        ].forEach(([label, value]) => {
            const row = document.createElement('div');
            const term = document.createElement('dt');
            const detail = document.createElement('dd');
            term.textContent = label;
            detail.textContent = value;
            row.append(term, detail);
            list.append(row);
        });
        section.append(heading, list);
        return section;
    };
    parties.append(
        createParty('ผู้ส่งคำขอ', request.senderName, request.ownDate, request.ownShift, request.otherShift),
        createParty('ผู้รับคำขอ', request.recipientName, request.otherDate, request.otherShift, request.ownShift),
    );
    workflowElements.exchangeHistoryDialogContent.append(overview, parties);
    workflowElements.exchangeHistoryDialog.showModal();
}

function setRequestTab(tabName) {
    workflowState.activeRequestTab = tabName;
    workflowElements.leavePanel.hidden = tabName !== 'leave';
    workflowElements.exchangePanel.hidden = tabName !== 'exchange';
    workflowElements.leaveHistoryToggle.hidden = tabName !== 'leave';
    workflowElements.exchangeHistoryToggle.hidden = tabName !== 'exchange';
    workflowElements.requestTabs.forEach((tab) => {
        const active = tab.dataset.requestTab === tabName;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
    });
}

function renderRequests() {
    populateMemberSelects();
    setRequestTab(workflowState.activeRequestTab);
    renderLeaveRequests();
    renderExchangeRequests();
}

function submitLeaveRequest(event) {
    event.preventDefault();
    clearWorkflowStatus(workflowElements.leaveStatus);
    const type = workflowElements.leaveType.value;
    const startDate = workflowElements.leaveStart.value;
    const endDate = workflowElements.leaveEnd.value;
    const daily = readLeaveDailyConfig();
    if (!type || !startDate || !endDate || endDate < startDate) {
        setWorkflowStatus(workflowElements.leaveStatus, 'กรุณากรอกประเภทและช่วงวันที่ให้ถูกต้อง');
        return;
    }
    if (type === 'other' && !workflowElements.leaveOtherText.value.trim()) {
        setWorkflowStatus(workflowElements.leaveStatus, 'กรุณาระบุประเภทการลา');
        return;
    }
    if (daily.some((day) => day.included && day.period === 'custom' && (!day.startTime || !day.endTime || day.endTime <= day.startTime))) {
        setWorkflowStatus(workflowElements.leaveStatus, 'กรุณาระบุช่วงเวลาแต่ละวันให้ถูกต้อง');
        return;
    }
    const included = daily.filter((day) => day.included);
    if (!included.length) {
        setWorkflowStatus(workflowElements.leaveStatus, 'ช่วงวันที่เลือกไม่มีวันที่ต้องส่งคำขอลา');
        return;
    }

    const existingId = workflowElements.leaveRequestId.value;
    const existing = existingId
        ? workflowState.leaveRequests.find((request) => request.id === existingId && request.requesterId === workflowUserId && request.status === 'pending')
        : null;
    if (existingId && !existing) {
        setWorkflowStatus(workflowElements.leaveStatus, 'ไม่สามารถแก้ไขคำขอนี้ได้ กรุณาโหลดรายการใหม่');
        return;
    }
    const label = type === 'other' ? workflowElements.leaveOtherText.value.trim() : leaveTypeLabels[type];
    const status = leaveRequiresApproval(daily, existingId || null) ? 'pending' : 'recorded';
    const record = existing || { id: workflowId('leave'), requesterId: workflowUserId, createdAt: new Date() };
    Object.assign(record, {
        leaveType: type,
        leaveLabel: label,
        startDate,
        endDate,
        daily,
        reason: workflowElements.leaveReason.value.trim(),
        status,
        updatedAt: new Date(),
        actor: profile.fullName,
    });
    if (!existing) workflowState.leaveRequests.push(record);
    if (status === 'recorded') applyLeaveRecord(record);
    addWorkflowNotification('Leave', status === 'pending' ? 'ส่งคำขอลาเพื่อรออนุมัติแล้ว' : 'บันทึกการลาเรียบร้อยแล้ว', { view: 'requests', tab: 'leave', id: record.id });
    if (status === 'pending') {
        addWorkflowNotification('Leave Approval', `${profile.fullName} ส่งคำขอลาที่ต้องอนุมัติ`, { view: 'management', tab: 'approvals', id: record.id }, 'assistant-managers');
    }
    resetLeaveForm();
    renderRequests();
}

function getMemberRosterShift(memberId, dateKey) {
    const record = workflowState.rosterRecords.find((item) => item.memberId === memberId && item.date === dateKey);
    if (record) return record.shift;
    const date = workflowDate(dateKey);
    return date.getDay() === 0 || date.getDay() === 6 ? 'off' : 'morning';
}

function setExchangeShiftDisplay(input, details, shift) {
    input.dataset.shift = shift || '';
    input.value = shift ? shiftLabels[shift] : '';
    details.textContent = shift
        ? `${shiftLabels[shift]} · ${shiftScheduleDetails[shift]}`
        : 'เลือกข้อมูลให้ครบเพื่อดึงเวรจากตาราง';
}

function updateExchangeReview() {
    const ownDate = workflowElements.exchangeOwnDate.value;
    const otherDate = workflowElements.exchangeOtherDate.value;
    const member = memberById(workflowElements.exchangeMember.value);
    const ownShift = workflowElements.exchangeOwnShift.dataset.shift;
    const otherShift = workflowElements.exchangeOtherShift.dataset.shift;
    workflowElements.exchangeReview.hidden = !(ownDate && otherDate && member && ownShift && otherShift);
    workflowElements.exchangeReviewContent.replaceChildren();
    if (workflowElements.exchangeReview.hidden) return;

    const list = document.createElement('dl');
    list.className = 'exchange-review-list';
    [
        ['ผู้ส่ง', profile.fullName],
        ['วันที่และเวรของผู้ส่ง', `${workflowDateText(ownDate)} · ${shiftLabels[ownShift]} (${shiftScheduleDetails[ownShift]})`],
        ['คู่แลก', member.fullName],
        ['วันที่และเวรของคู่แลก', `${workflowDateText(otherDate)} · ${shiftLabels[otherShift]} (${shiftScheduleDetails[otherShift]})`],
    ].forEach(([term, value]) => {
        const row = document.createElement('div');
        const dt = document.createElement('dt');
        const dd = document.createElement('dd');
        dt.textContent = term;
        dd.textContent = value;
        row.append(dt, dd);
        list.append(row);
    });
    workflowElements.exchangeReviewContent.append(list);
}

function updateOwnExchangeShift() {
    const date = workflowElements.exchangeOwnDate.value;
    const shift = date ? getMemberRosterShift(workflowUserId, date) : '';
    setExchangeShiftDisplay(workflowElements.exchangeOwnShift, workflowElements.exchangeOwnDetails, shift);
    updateExchangeReview();
}

function updateOtherExchangeShift() {
    const memberId = workflowElements.exchangeMember.value;
    workflowElements.exchangeOtherDate.disabled = !memberId;
    const date = workflowElements.exchangeOtherDate.value;
    const shift = memberId && date ? getMemberRosterShift(memberId, date) : '';
    setExchangeShiftDisplay(workflowElements.exchangeOtherShift, workflowElements.exchangeOtherDetails, shift);
    updateExchangeReview();
}

function resetExchangeForm() {
    workflowElements.exchangeForm.reset();
    workflowElements.exchangeForm.hidden = true;
    workflowElements.exchangeOtherDate.disabled = true;
    setExchangeShiftDisplay(workflowElements.exchangeOwnShift, workflowElements.exchangeOwnDetails, '');
    setExchangeShiftDisplay(workflowElements.exchangeOtherShift, workflowElements.exchangeOtherDetails, '');
    workflowElements.exchangeReview.hidden = true;
    workflowElements.exchangeReviewContent.replaceChildren();
    clearWorkflowStatus(workflowElements.exchangeStatus);
}

function upsertRosterRecord(memberId, date, shift, method = 'individual-edit') {
    const record = workflowState.rosterRecords.find((item) => item.memberId === memberId && item.date === date);
    if (record) Object.assign(record, { shift, method });
    else workflowState.rosterRecords.push({ memberId, date, shift, method });
}

function submitExchangeRequest(event) {
    event.preventDefault();
    clearWorkflowStatus(workflowElements.exchangeStatus);
    const ownDate = workflowElements.exchangeOwnDate.value;
    const otherDate = workflowElements.exchangeOtherDate.value;
    const memberId = workflowElements.exchangeMember.value;
    const ownShift = workflowElements.exchangeOwnShift.dataset.shift || '';
    const otherShift = workflowElements.exchangeOtherShift.dataset.shift || '';
    const member = memberById(memberId);
    if (!ownDate || !otherDate || !member || !ownShift || !otherShift) {
        setWorkflowStatus(workflowElements.exchangeStatus, 'กรุณากรอกข้อมูลเวรของทั้งสองฝ่ายให้ครบ');
        return;
    }
    if (workflowDate(ownDate) <= workflowToday || workflowDate(otherDate) <= workflowToday) {
        setWorkflowStatus(workflowElements.exchangeStatus, 'วันที่แลกเวรต้องเป็นวันที่ในอนาคต');
        return;
    }
    const actualOwnShift = getMemberRosterShift(workflowUserId, ownDate);
    const actualOtherShift = getMemberRosterShift(memberId, otherDate);
    if (actualOwnShift === 'off' || actualOtherShift === 'off' || actualOwnShift !== ownShift || actualOtherShift !== otherShift) {
        setWorkflowStatus(workflowElements.exchangeStatus, 'เวรที่เลือกไม่ตรงกับตารางเวรปัจจุบันของสมาชิก');
        return;
    }
    const hasLeaveConflict = (targetMemberId, targetDate) => workflowState.leaveRequests.some((request) =>
        request.requesterId === targetMemberId
        && ['recorded', 'approved'].includes(request.status)
        && request.daily.some((day) => day.included && day.date === targetDate),
    );
    if (hasLeaveConflict(workflowUserId, ownDate) || hasLeaveConflict(memberId, otherDate)) {
        setWorkflowStatus(workflowElements.exchangeStatus, 'ไม่สามารถแลกเวรได้เนื่องจากมีการลาที่อนุมัติแล้ว');
        return;
    }
    const requestedDates = new Set([ownDate, otherDate]);
    const requestedMembers = new Set([workflowUserId, memberId]);
    const duplicate = workflowState.exchangeRequests.some((item) => {
        if (item.status !== 'pending') return false;
        const overlapsDate = requestedDates.has(item.ownDate) || requestedDates.has(item.otherDate);
        const overlapsMember = requestedMembers.has(item.senderId) || requestedMembers.has(item.recipientId);
        return overlapsDate && overlapsMember;
    });
    if (duplicate) {
        setWorkflowStatus(workflowElements.exchangeStatus, 'มีคำขอรอการตอบรับที่ทับช่วงนี้แล้ว');
        return;
    }
    const record = {
        id: workflowId('exchange'),
        senderId: workflowUserId,
        senderName: profile.fullName,
        recipientId: member.id,
        recipientName: member.fullName,
        ownDate,
        ownShift,
        otherDate,
        otherShift,
        reason: workflowElements.exchangeReason.value.trim(),
        status: 'pending',
        createdAt: new Date(),
    };
    workflowState.exchangeRequests.push(record);
    addWorkflowNotification('Exchange', `มีคำขอแลกเวรใหม่จาก ${profile.fullName}`, { view: 'requests', tab: 'exchange', id: record.id }, member.id);
    resetExchangeForm();
    renderExchangeRequests();
}

function canAcceptExchange(request) {
    const senderShift = getMemberRosterShift(request.senderId, request.ownDate);
    const recipientShift = getMemberRosterShift(request.recipientId, request.otherDate);
    const senderLeave = workflowState.leaveRequests.some((item) => ['recorded', 'approved'].includes(item.status) && item.requesterId === request.senderId && item.daily.some((day) => day.included && day.date === request.ownDate));
    const recipientLeave = workflowState.leaveRequests.some((item) => ['recorded', 'approved'].includes(item.status) && item.requesterId === request.recipientId && item.daily.some((day) => day.included && day.date === request.otherDate));
    const conflictingPending = workflowState.exchangeRequests.some((item) => item.id !== request.id && item.status === 'pending' && [item.ownDate, item.otherDate].some((date) => date === request.ownDate || date === request.otherDate));
    const datesAreFuture = workflowDate(request.ownDate) > workflowToday && workflowDate(request.otherDate) > workflowToday;
    return datesAreFuture && senderShift === request.ownShift && recipientShift === request.otherShift && !senderLeave && !recipientLeave && !conflictingPending;
}

function resolveExchange(id, status) {
    const request = workflowState.exchangeRequests.find((item) => item.id === id);
    if (!request || request.status !== 'pending') return;
    const canRespond = request.recipientId === workflowUserId && ['accepted', 'rejected'].includes(status);
    const canCancel = request.senderId === workflowUserId && status === 'cancelled';
    if (!canRespond && !canCancel) return;
    if (status === 'accepted' && !canAcceptExchange(request)) {
        window.alert('ไม่สามารถยอมรับคำขอได้ เนื่องจากตารางเวรหรือสถานะการลามีการเปลี่ยนแปลง');
        return;
    }
    request.status = status;
    request.updatedAt = new Date();
    if (status === 'accepted') {
        upsertRosterRecord(request.senderId, request.ownDate, request.otherShift, 'exchange');
        upsertRosterRecord(request.recipientId, request.otherDate, request.ownShift, 'exchange');
        applyRosterRecordToCalendars({ memberId: request.senderId, date: request.ownDate, shift: request.otherShift });
        applyRosterRecordToCalendars({ memberId: request.recipientId, date: request.otherDate, shift: request.ownShift });
        workflowState.rosterHistory.push(
            { id: workflowId('roster-history'), editedAt: new Date(), editor: request.recipientName, memberId: request.senderId, shiftDate: request.ownDate, oldShift: request.ownShift, newShift: request.otherShift, method: 'exchange' },
            { id: workflowId('roster-history'), editedAt: new Date(), editor: request.recipientName, memberId: request.recipientId, shiftDate: request.otherDate, oldShift: request.otherShift, newShift: request.ownShift, method: 'exchange' },
        );
        const currentEntry = getPersonalScheduleEntry(workflowDate(request.otherDate));
        myScheduleData[request.otherDate] = {
            ...currentEntry,
            exchange: {
                status: 'confirmed',
                previousShift: request.otherShift,
                updatedShift: request.ownShift,
                otherMember: request.senderName,
                otherMemberShift: request.otherShift,
                otherShiftDate: request.ownDate,
            },
        };
        syncCalendars();
        addWorkflowNotification('Exchange', 'แลกเวรสำเร็จและอัปเดตตารางแล้ว', { view: 'my-schedule', date: request.otherDate }, [request.senderId, request.recipientId]);
    } else {
        const recipient = status === 'cancelled' ? request.recipientId : request.senderId;
        addWorkflowNotification('Exchange', status === 'rejected' ? 'คำขอแลกเวรถูกปฏิเสธ' : 'คำขอแลกเวรถูกยกเลิก', { view: 'requests', tab: 'exchange', id }, recipient);
    }
    renderExchangeRequests();
}

function setMemberManagementTab(tabName) {
    if (!requireAssistantManager()) return;
    workflowState.activeMemberManagementTab = tabName;
    workflowElements.memberManagementTabs.forEach((tab) => {
        const active = tab.dataset.memberManagementTab === tabName;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
    });
    workflowElements.managementPanels.members.hidden = tabName !== 'members';
    workflowElements.managementPanels.roster.hidden = tabName !== 'roster';
    workflowElements.managementPanels.settings.hidden = tabName !== 'import';
    workflowElements.rosterImportSection.hidden = tabName !== 'import';
    workflowElements.holidaySettingsSection.hidden = true;
    if (tabName === 'members') renderMembers();
    if (tabName === 'roster') renderRoster();
    if (tabName === 'import') {
        renderExcelPreview();
        setImportTab(workflowState.activeImportTab);
    }
}

function setManagementTab(tabName) {
    if (!isAssistantManager()) {
        setView('team-calendar');
        return;
    }
    workflowState.activeManagementTab = tabName;
    workflowElements.managementTabs.forEach((tab) => {
        const active = tab.dataset.managementTab === tabName;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
    });
    Object.values(workflowElements.managementPanels).forEach((panel) => panel.hidden = true);
    workflowElements.memberManagementTabsContainer.hidden = tabName !== 'member-management';
    if (tabName === 'approvals') {
        workflowElements.managementPanels.approvals.hidden = false;
        renderApprovals();
    }
    if (tabName === 'member-management') setMemberManagementTab(workflowState.activeMemberManagementTab);
    if (tabName === 'settings') {
        workflowElements.managementPanels.settings.hidden = false;
        workflowElements.rosterImportSection.hidden = true;
        workflowElements.holidaySettingsSection.hidden = false;
        renderSettings();
    }
}

function renderRoster() {
    populateMemberSelects();
    const memberFilter = workflowElements.rosterFilterMember.value;
    const dateFilter = workflowElements.rosterFilterDate.value;
    const shiftFilter = workflowElements.rosterFilterShift.value;
    const rows = [...workflowState.rosterRecords]
        .filter((record) => !memberFilter || record.memberId === memberFilter)
        .filter((record) => !dateFilter || record.date === dateFilter)
        .filter((record) => !shiftFilter || record.shift === shiftFilter)
        .sort((a, b) => b.date.localeCompare(a.date));
    workflowElements.rosterTableBody.replaceChildren();
    if (!rows.length) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');
        cell.colSpan = 4;
        cell.className = 'table-empty-state';
        cell.textContent = 'ไม่พบข้อมูลตารางเวรตามตัวกรอง';
        row.append(cell);
        workflowElements.rosterTableBody.append(row);
    }
    rows.forEach((record) => {
        const row = document.createElement('tr');
        [
            memberById(record.memberId)?.fullName || 'อดีตสมาชิก',
            workflowDateText(record.date),
            shiftLabels[record.shift],
            rosterMethodLabels[record.method] || 'แก้ไขตารางเวร',
        ].forEach((value) => {
            const cell = document.createElement('td');
            cell.textContent = value;
            row.append(cell);
        });
        workflowElements.rosterTableBody.append(row);
    });
    renderRosterHistory();
}

function renderMyRosterHistory() {
    setPeriodControls(workflowElements.myRosterHistoryMonth, workflowElements.myRosterHistoryYear, workflowState.historyMonths.myRoster);
    const entries = workflowState.rosterHistory
        .filter((entry) => toDateKey(entry.editedAt).slice(0, 7) === workflowState.historyMonths.myRoster)
        .filter((entry) => entry.memberId === workflowUserId || entry.changes?.some((change) => change.memberId === workflowUserId))
        .sort((a, b) => b.editedAt - a.editedAt);
    workflowElements.myRosterHistoryList.replaceChildren();
    if (!entries.length) {
        workflowElements.myRosterHistoryList.append(createEmptyState('ยังไม่มีประวัติตารางเวรของคุณ'));
        return;
    }
    entries.forEach((entry) => {
        if (entry.method === 'bulk-upload') {
            const changes = entry.changes.filter((change) => change.memberId === workflowUserId);
            const details = document.createElement('details');
            details.className = 'history-details';
            const summary = document.createElement('summary');
            summary.textContent = `${workflowTimestamp(entry.editedAt)} · Team Calendar Update · ${entry.dateRange}`;
            const list = document.createElement('ul');
            changes.forEach((change) => {
                const item = document.createElement('li');
                item.textContent = `${workflowDateText(change.date)} · ${shiftLabels[change.oldShift]} → ${shiftLabels[change.newShift]}`;
                list.append(item);
            });
            details.append(summary, list);
            workflowElements.myRosterHistoryList.append(details);
        } else {
            workflowElements.myRosterHistoryList.append(createWorkflowCard(
                `${workflowDateText(entry.shiftDate)} · ${shiftLabels[entry.oldShift]} → ${shiftLabels[entry.newShift]}`,
                `${entry.editor} · ${workflowTimestamp(entry.editedAt)} · ${rosterMethodLabels[entry.method] || 'แก้ไขตารางเวร'}`,
                null,
            ));
        }
    });
}

function renderRosterHistory() {
    workflowElements.rosterHistoryList.replaceChildren();
    setPeriodControls(workflowElements.historyMonth, workflowElements.historyYear, workflowState.historyMonths.roster);
    const memberId = workflowElements.historyMember.value;
    const type = workflowElements.historyType.value;
    const entries = [...workflowState.rosterHistory]
        .filter((entry) => {
            const editedMonth = toDateKey(entry.editedAt).slice(0, 7);
            const matchesDate = editedMonth === workflowState.historyMonths.roster;
            const matchesType = !type || entry.method === type;
            const matchesMember = !memberId || entry.memberId === memberId || entry.changes?.some((change) => change.memberId === memberId);
            return matchesDate && matchesType && matchesMember;
        })
        .sort((a, b) => b.editedAt - a.editedAt);
    if (!entries.length) workflowElements.rosterHistoryList.append(createEmptyState('ไม่พบประวัติตามตัวกรอง'));
    entries.forEach((entry) => {
        if (entry.method === 'bulk-upload') {
            const details = document.createElement('details');
            details.className = 'history-details';
            const summary = document.createElement('summary');
            summary.textContent = `${workflowTimestamp(entry.editedAt)} · Team Calendar Update · ${entry.dateRange}`;
            const list = document.createElement('ul');
            [...entry.changes].sort((a, b) => (memberById(a.memberId)?.fullName || '').localeCompare(memberById(b.memberId)?.fullName || '', 'th')).forEach((change) => {
                const item = document.createElement('li');
                item.textContent = `${memberById(change.memberId)?.fullName || 'อดีตสมาชิก'} · ${workflowDateText(change.date)} · ${shiftLabels[change.oldShift]} → ${shiftLabels[change.newShift]}`;
                list.append(item);
            });
            details.append(summary, list);
            workflowElements.rosterHistoryList.append(details);
        } else {
            workflowElements.rosterHistoryList.append(createWorkflowCard(
                `${memberById(entry.memberId)?.fullName || 'อดีตสมาชิก'} · ${workflowDateText(entry.shiftDate)}`,
                `${shiftLabels[entry.oldShift]} → ${shiftLabels[entry.newShift]} · ${rosterMethodLabels[entry.method] || 'แก้ไขตารางเวร'} · ${entry.editor} · ${workflowTimestamp(entry.editedAt)}`,
                null,
            ));
        }
    });
}

function applyRosterRecordToCalendars(record) {
    const member = memberById(record.memberId);
    if (!member) return;
    const displayName = member.nickname || member.fullName;
    const teamEntry = calendarData[record.date] || createCalendarEntry();
    teamEntry.afternoon = teamEntry.afternoon.filter((name) => name !== displayName);
    teamEntry.continuous = teamEntry.continuous.filter((name) => name !== displayName);
    teamEntry.holidayShift = teamEntry.holidayShift.filter((name) => name !== displayName);
    if (record.shift === 'afternoon') teamEntry.afternoon.push(displayName);
    if (record.shift === 'continuous') teamEntry.continuous.push(displayName);
    if (record.shift === 'holiday') teamEntry.holidayShift.push(displayName);
    calendarData[record.date] = teamEntry;

    if (record.memberId === workflowUserId) {
        const current = getPersonalScheduleEntry(workflowDate(record.date));
        myScheduleData[record.date] = {
            ...current,
            shift: record.shift === 'off' ? null : record.shift,
            dayOff: record.shift === 'off',
            exchange: record.method === 'exchange' ? current.exchange : null,
        };
    }
}

function submitRosterEdit(event) {
    event.preventDefault();
    if (!requireAssistantManager(workflowElements.rosterStatus)) return;
    clearWorkflowStatus(workflowElements.rosterStatus);
    const memberId = workflowElements.rosterMember.value;
    const date = workflowElements.rosterDate.value;
    const shift = workflowElements.rosterShift.value;
    const member = memberById(memberId);
    if (!member || member.status !== 'Active' || member.accountDeleted || !date || !['morning', 'afternoon', 'continuous', 'holiday', 'off'].includes(shift)) {
        setWorkflowStatus(workflowElements.rosterStatus, 'กรุณาเลือกสมาชิกที่ Active วันที่ และประเภทเวรให้ถูกต้อง');
        return;
    }
    const existing = workflowState.rosterRecords.find((item) => item.memberId === memberId && item.date === date);
    const oldShift = existing?.shift || getMemberRosterShift(memberId, date);
    if (oldShift === shift) {
        setWorkflowStatus(workflowElements.rosterStatus, 'เวรที่เลือกตรงกับตารางปัจจุบันแล้ว', 'success');
        return;
    }
    if (existing) Object.assign(existing, { shift, method: 'individual-edit' });
    else workflowState.rosterRecords.push({ memberId, date, shift, method: 'individual-edit' });
    workflowState.rosterHistory.push({ id: workflowId('roster-history'), editedAt: new Date(), editor: profile.fullName, memberId, shiftDate: date, oldShift, newShift: shift, method: 'individual-edit' });
    applyRosterRecordToCalendars({ memberId, date, shift });
    syncCalendars();
    addWorkflowNotification('มีการแก้ไขตารางเวร', `ตารางเวรของคุณวันที่ ${workflowDateText(date)} มีการเปลี่ยนแปลง กรุณาตรวจสอบตารางเวรของคุณ`, { view: 'my-schedule', date }, memberId);
    setWorkflowStatus(workflowElements.rosterStatus, 'บันทึกการแก้ไขตารางเวรแล้ว', 'success');
    renderRoster();
}

function closeApprovalDialog() {
    workflowState.activeApproval = null;
    workflowElements.approvalRejectionReason.value = '';
    if (workflowElements.approvalDialog.open) workflowElements.approvalDialog.close();
}

function openApprovalDialog(type, id) {
    if (!requireAssistantManager()) return;
    const request = type === 'leave'
        ? workflowState.leaveRequests.find((item) => item.id === id && item.status === 'pending')
        : workflowState.specialHoursRequests.find((item) => item.id === id && item.status === 'pending');
    if (!request) return;
    workflowState.activeApproval = { type, id };
    workflowElements.approvalDialogContent.replaceChildren();
    workflowElements.approvalDialogActions.replaceChildren();
    workflowElements.approvalRejectionReason.value = '';

    const requester = type === 'leave' ? memberById(request.requesterId) : memberById(request.memberId);
    workflowElements.approvalDialogTitle.textContent = type === 'leave' ? 'รายละเอียดคำขอลา' : 'รายละเอียดคำขอบันทึกชั่วโมงพิเศษ';
    const details = document.createElement('dl');
    details.className = 'approval-detail-list';
    const rows = type === 'leave'
        ? [
            ['ผู้ขอ', requester?.fullName || request.requesterId],
            ['ประเภทคำขอ', request.leaveLabel],
            ['ช่วงวันที่', request.startDate === request.endDate ? workflowDateText(request.startDate) : `${workflowDateText(request.startDate)} – ${workflowDateText(request.endDate)}`],
            ['รายละเอียดรายวัน', request.daily.filter((day) => day.included).map((day) => `${workflowDateText(day.date)} · ${day.period === 'full' ? 'ทั้งวัน' : `${leavePeriodBounds(day).join('–')}`}`).join(', ')],
            ['เหตุผล', request.reason || 'ไม่มีเหตุผลเพิ่มเติม'],
            ['ชั่วโมง', 'รอกำหนดสูตร (Calculation Rules Pending)'],
        ]
        : [
            ['ผู้ขอ', requester?.fullName || request.memberName],
            ['ประเภทคำขอ', 'บันทึกชั่วโมงพิเศษ'],
            ['วันที่', workflowDateText(request.date)],
            ['จำนวน', `${request.requestedHours} ชม. (DEMO ONLY)`],
            ['เหตุผล', request.reason],
        ];
    rows.forEach(([term, value]) => {
        const row = document.createElement('div');
        const dt = document.createElement('dt');
        const dd = document.createElement('dd');
        dt.textContent = term;
        dd.textContent = value;
        row.append(dt, dd);
        details.append(row);
    });
    workflowElements.approvalDialogContent.append(details);
    workflowElements.approvalRejectionGroup.hidden = type !== 'leave';

    const reject = document.createElement('button');
    reject.type = 'button';
    reject.className = 'secondary-button';
    reject.dataset.approvalDialogAction = 'reject';
    reject.textContent = 'ไม่อนุมัติ';
    const approve = document.createElement('button');
    approve.type = 'button';
    approve.className = 'primary-button';
    approve.dataset.approvalDialogAction = 'approve';
    approve.textContent = 'อนุมัติ';
    workflowElements.approvalDialogActions.append(reject, approve);
    workflowElements.approvalDialog.showModal();
}

function renderApprovals() {
    if (!requireAssistantManager()) return;
    const pendingLeaves = workflowState.leaveRequests.filter((item) => item.status === 'pending');
    const pendingHours = workflowState.specialHoursRequests.filter((item) => item.status === 'pending');
    workflowElements.approvalList.replaceChildren();
    if (!pendingLeaves.length && !pendingHours.length) workflowElements.approvalList.append(createEmptyState('ไม่มีรายการที่รอดำเนินการ'));
    pendingLeaves.forEach((request) => {
        const requester = memberById(request.requesterId);
        workflowElements.approvalList.append(createWorkflowCard(
            `${requester?.fullName || request.requesterId} · การลา`,
            `${request.leaveLabel} · ${workflowDateText(request.startDate)}${request.startDate !== request.endDate ? ` – ${workflowDateText(request.endDate)}` : ''}`,
            createStatusBadge('pending', 'รออนุมัติ'),
            [actionButton('ดูรายละเอียด', 'open-approval-leave', request.id, 'secondary-button')],
        ));
    });
    pendingHours.forEach((request) => {
        workflowElements.approvalList.append(createWorkflowCard(
            `${request.memberName} · ชั่วโมงพิเศษ`,
            `${workflowDateText(request.date)} · ${request.requestedHours} ชม. (DEMO ONLY)`,
            createStatusBadge('pending', 'รออนุมัติ'),
            [actionButton('ดูรายละเอียด', 'open-approval-hours', request.id, 'secondary-button')],
        ));
    });
}

function resolveApproval(type, id, approved, rejectionReason = '') {
    if (!requireAssistantManager()) return;
    if (type === 'leave') {
        const request = workflowState.leaveRequests.find((item) => item.id === id);
        if (!request || request.status !== 'pending') return;
        request.status = approved ? 'approved' : 'rejected';
        request.updatedAt = new Date();
        request.actor = profile.fullName;
        if (!approved) request.rejectionReason = rejectionReason;
        if (approved) applyLeaveRecord(request);
        addWorkflowNotification('Leave', approved ? 'คำขอลาได้รับการอนุมัติ' : 'คำขอลาไม่ได้รับอนุมัติ', { view: 'requests', tab: 'leave', id }, request.requesterId);
    } else {
        const request = workflowState.specialHoursRequests.find((item) => item.id === id);
        if (!request || request.status !== 'pending') return;
        request.status = approved ? 'approved' : 'rejected';
        request.updatedAt = new Date();
        request.actor = profile.fullName;
        if (approved) {
            const history = workflowState.hoursHistory[request.memberId] || (workflowState.hoursHistory[request.memberId] = []);
            history.push({ date: workflowDate(request.date), amount: request.requestedHours, description: request.reason, demoOnly: true });
            if (request.memberId === workflowUserId) renderHours();
        }
        addWorkflowNotification('Hours', approved ? 'คำขอชั่วโมงพิเศษได้รับการอนุมัติ' : 'คำขอชั่วโมงพิเศษไม่ได้รับอนุมัติ', { view: 'hours', id }, request.memberId);
    }
    renderApprovals();
    renderRequests();
    renderSpecialHoursRequests();
}

function renderMembers() {
    const query = workflowElements.memberSearch.value.trim().toLocaleLowerCase('th');
    const members = workflowState.members.filter((member) => {
        if (member.accountDeleted) return false;
        const searchable = [member.fullName, member.nickname, member.username, member.email].join(' ').toLocaleLowerCase('th');
        const matchesSearch = searchable.includes(query);
        const matchesFilter = workflowState.memberFilter === 'all' || member.status.toLowerCase() === workflowState.memberFilter;
        return matchesSearch && matchesFilter;
    });
    workflowElements.memberList.replaceChildren();
    if (!members.length) workflowElements.memberList.append(createEmptyState('ไม่พบสมาชิก'));
    members.forEach((member) => {
        const row = document.createElement('article');
        row.className = 'member-list-item';
        const open = document.createElement('button');
        open.type = 'button';
        open.dataset.memberOpen = member.id;
        const name = document.createElement('strong');
        name.textContent = member.fullName;
        const identity = document.createElement('span');
        identity.textContent = `${member.nickname} · ${member.username} · ${member.email || 'ไม่มีอีเมล'}`;
        open.append(name, identity);
        const meta = document.createElement('div');
        const status = document.createElement('span');
        status.className = `status-badge status-badge--${member.status.toLowerCase()}`;
        status.textContent = member.status;
        const role = document.createElement('span');
        role.textContent = member.role;
        meta.append(status, role);
        row.append(open, meta);
        workflowElements.memberList.append(row);
    });
}

function resetMemberForm() {
    workflowElements.memberForm.reset();
    workflowElements.memberId.value = '';
    workflowElements.memberForm.hidden = true;
    clearWorkflowStatus(workflowElements.memberFormStatus);
}

function submitMember(event) {
    event.preventDefault();
    if (!requireAssistantManager(workflowElements.memberFormStatus)) return;
    clearWorkflowStatus(workflowElements.memberFormStatus);
    const id = workflowElements.memberId.value;
    const existing = workflowState.members.find((member) => member.id === id);
    const fullName = workflowElements.memberFullName.value.trim();
    const nickname = workflowElements.memberNickname.value.trim();
    const username = workflowElements.memberUsername.value.trim();
    const email = window.DMAuth?.normalizeEmail(workflowElements.memberEmail.value) || workflowElements.memberEmail.value.trim().toLowerCase();
    const role = workflowElements.memberRole.value;
    const status = workflowElements.memberStatus.value;
    if (!fullName || !nickname || !username || !email) {
        setWorkflowStatus(workflowElements.memberFormStatus, 'กรุณากรอกข้อมูลที่จำเป็นให้ครบ');
        return;
    }
    if (!/^[A-Za-z0-9._-]{3,}$/.test(username)) {
        setWorkflowStatus(workflowElements.memberFormStatus, 'Username ต้องมีอย่างน้อย 3 ตัว และใช้ตัวอักษร ตัวเลข จุด ขีดกลาง หรือขีดล่าง');
        return;
    }
    if (!(window.DMAuth?.isValidEmail(email) ?? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
        setWorkflowStatus(workflowElements.memberFormStatus, 'กรุณากรอก Email ให้ถูกต้อง');
        return;
    }
    if (existing && existing.role === 'Assistant Manager' && existing.status === 'Active' && (role !== 'Assistant Manager' || status !== 'Active')) {
        const activeManagers = workflowState.members.filter((member) => member.id !== existing.id && member.role === 'Assistant Manager' && member.status === 'Active' && !member.accountDeleted);
        if (!activeManagers.length) {
            setWorkflowStatus(workflowElements.memberFormStatus, 'ต้องมี Active Assistant Manager อย่างน้อยหนึ่งคน');
            return;
        }
    }
    const knownAccounts = window.DMAuth?.getAccounts?.() || workflowState.members;
    const duplicateUsername = knownAccounts.some((member) => member.id !== id && String(member.username || '').toLowerCase() === username.toLowerCase())
        || workflowState.members.some((member) => member.id !== id && member.username.toLowerCase() === username.toLowerCase());
    const duplicateEmail = knownAccounts.some((member) => member.id !== id && String(member.email || '').toLowerCase() === email)
        || workflowState.members.some((member) => member.id !== id && String(member.email || '').toLowerCase() === email);
    if (duplicateUsername || duplicateEmail) {
        setWorkflowStatus(workflowElements.memberFormStatus, duplicateUsername ? 'Username นี้ถูกใช้งานแล้ว' : 'Email นี้เชื่อมกับบัญชีอื่นแล้ว');
        return;
    }
    if (existing && existing.status !== status) {
        const action = status === 'Inactive' ? 'ปิดใช้งาน' : 'เปิดใช้งานอีกครั้ง';
        if (!window.confirm(`ยืนยันการ${action}บัญชี ${existing.fullName}?`)) return;
    }

    const activated = Boolean(existing && existing.status === 'Inactive' && status === 'Active');
    let savedMember;
    if (existing) {
        Object.assign(existing, { fullName, nickname, username, email, role, status });
        if (activated) Object.assign(existing, { initialPassword: true, passwordSetupPending: true, passwordHash: '', acceptsDemoPassword: false });
        savedMember = existing;
    } else {
        savedMember = {
            id: workflowId('member'),
            fullName,
            nickname,
            username,
            email,
            role,
            status,
            initialPassword: true,
            passwordSetupPending: true,
            passwordHash: '',
            acceptsDemoPassword: false,
            accountDeleted: false,
        };
        workflowState.members.push(savedMember);
    }

    persistWorkflowMembers();
    if (activated || !existing) {
        addWorkflowNotification('Account Setup', 'เตรียม First-time Password Setup แบบ Mock แล้ว; ไม่มีการส่งอีเมลจริง', { view: 'profile' }, savedMember.id);
    }
    if (savedMember.id === workflowUserId) {
        profile.fullName = fullName;
        profile.username = username;
        profile.email = email;
        profile.role = role;
        profile.accountStatus = status;
        renderProfile();
        configureRoleBasedNavigation();
        if (status !== 'Active' || savedMember.accountDeleted) {
            window.DMAuth?.clearSession?.();
            window.location.href = 'index.html?account=inactive';
            return;
        }
        window.DMAuth?.refreshCurrentSession?.(savedMember);
        if (role !== 'Assistant Manager') setView('team-calendar');
    }

    populateMemberSelects();
    renderMembers();
    workflowElements.memberId.value = savedMember.id;
    setWorkflowStatus(
        workflowElements.memberFormStatus,
        activated || !existing
            ? 'บันทึกสมาชิกแล้ว และเตรียม First-time Password Setup แบบ Mock แล้ว (ไม่มีการส่งอีเมลจริง)'
            : 'บันทึกข้อมูลสมาชิกแล้ว',
        'success',
    );
}

function openMemberDetails(memberId) {
    if (!requireAssistantManager()) return;
    workflowState.selectedMemberId = memberId;
    const member = memberById(memberId);
    if (!member) return;
    workflowElements.memberDetailsTitle.textContent = member.fullName;
    setMemberDetailsTab('profile');
    workflowElements.memberDetails.showModal();
}

function setMemberDetailsTab(tabName) {
    if (!requireAssistantManager()) return;
    const member = memberById(workflowState.selectedMemberId);
    if (!member) return;
    workflowState.activeMemberDetailTab = tabName;
    workflowElements.memberDetailFilters.hidden = tabName === 'profile';
    const start = workflowElements.memberDetailStart.value;
    const end = workflowElements.memberDetailEnd.value;
    const inRange = (date) => (!start || date >= start) && (!end || date <= end);
    workflowElements.memberDetailTabs.forEach((tab) => {
        const active = tab.dataset.memberDetailTab === tabName;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
    });
    const content = document.createElement('div');
    const appendTextRecords = (records, formatter, emptyMessage) => {
        if (!records.length) {
            const empty = document.createElement('p');
            empty.textContent = emptyMessage;
            content.append(empty);
            return;
        }
        records.forEach((record) => {
            const paragraph = document.createElement('p');
            paragraph.textContent = formatter(record);
            content.append(paragraph);
        });
    };

    if (tabName === 'profile') {
        const list = document.createElement('dl');
        list.className = 'detail-list';
        [
            ['Full name', member.fullName],
            ['Nickname', member.nickname],
            ['Username', member.username],
            ['Email', member.email || '—'],
            ['Role', member.role],
            ['Status', member.status],
            ['Password setup', member.passwordSetupPending || member.initialPassword ? 'รอตั้งรหัสผ่านครั้งแรก' : 'พร้อมใช้งาน'],
        ].forEach(([label, value]) => {
            const row = document.createElement('div');
            const term = document.createElement('dt');
            const detail = document.createElement('dd');
            term.textContent = label;
            detail.textContent = value;
            row.append(term, detail);
            list.append(row);
        });
        const actions = document.createElement('div');
        actions.className = 'inline-actions';
        const edit = actionButton('แก้ไข', 'noop', member.id, 'secondary-button');
        delete edit.dataset.action;
        edit.dataset.memberEdit = member.id;
        const remove = actionButton('Delete Login', 'noop', member.id, 'text-button text-button--danger');
        delete remove.dataset.action;
        remove.dataset.memberDelete = member.id;
        actions.append(edit, remove);
        content.append(list, actions);
    } else if (tabName === 'roster') {
        const records = workflowState.rosterRecords.filter((item) => item.memberId === member.id && inRange(item.date)).sort((a, b) => b.date.localeCompare(a.date));
        appendTextRecords(records, (item) => `${workflowDateText(item.date)} · ${shiftLabels[item.shift]} · ${rosterMethodLabels[item.method] || 'แก้ไขตารางเวร'}`, 'ไม่มีข้อมูลตารางเวร');
    } else if (tabName === 'leave') {
        const records = workflowState.leaveRequests
            .filter((item) => item.requesterId === member.id && inRange(item.startDate))
            .sort((a, b) => b.startDate.localeCompare(a.startDate));
        appendTextRecords(records, (item) => `${item.leaveLabel} · ${leaveStatusLabels[item.status]}`, 'ไม่มีประวัติการลา');
    } else if (tabName === 'exchange') {
        const records = workflowState.exchangeRequests
            .filter((item) => (item.senderId === member.id || item.recipientId === member.id) && (inRange(item.ownDate) || inRange(item.otherDate)))
            .sort((a, b) => b.createdAt - a.createdAt);
        appendTextRecords(records, (item) => `${item.senderName} ↔ ${item.recipientName} · ${exchangeStatusLabels[item.status]}`, 'ไม่มีประวัติการแลกเวร');
    } else {
        const note = document.createElement('p');
        note.className = 'calculation-pending-note';
        note.textContent = 'Calculation Rules Pending — ประวัติชั่วโมงเป็น Mock Data เท่านั้น';
        content.append(note);
        const entries = (workflowState.hoursHistory[member.id] || [])
            .filter((item) => inRange(toDateKey(item.date)))
            .sort((a, b) => b.date - a.date);
        appendTextRecords(entries, (item) => `${hoursDateFormatter.format(item.date)} · ${item.description} · ${item.amount === null ? 'รอกำหนดสูตร' : `${item.amount > 0 ? '+' : ''}${formatHours(item.amount)} DEMO ONLY`}`, 'ไม่มีประวัติชั่วโมง');
        const direct = document.createElement('button');
        direct.type = 'button';
        direct.className = 'primary-button';
        direct.dataset.directHours = member.id;
        direct.textContent = '+ เพิ่มชั่วโมงพิเศษ';
        const directForm = document.createElement('div');
        directForm.dataset.directHoursForm = '';
        directForm.hidden = true;
        content.append(direct, directForm);
    }
    workflowElements.memberDetailsContent.replaceChildren(content);
}

function renderSettings() {
    renderHolidayList();
}

function rangesOverlap(startA, endA, startB, endB) {
    return startA <= endB && endA >= startB;
}

function applyHoliday(holiday) {
    workflowDateRange(holiday.startDate, holiday.endDate).forEach((dateKey) => {
        const entry = calendarData[dateKey] || createCalendarEntry();
        calendarData[dateKey] = { ...entry, holiday: holiday.name };
    });
    syncCalendars();
}

function removeHolidayDesignation(holiday) {
    workflowDateRange(holiday.startDate, holiday.endDate).forEach((dateKey) => {
        if (calendarData[dateKey]?.holiday === holiday.name) calendarData[dateKey].holiday = null;
        if (myScheduleData[dateKey]?.holiday === holiday.name) {
            myScheduleData[dateKey] = { ...myScheduleData[dateKey], holiday: null };
        }
    });
    syncCalendars();
}

function renderHolidayList() {
    workflowElements.holidayList.replaceChildren();
    [...workflowState.holidays].sort((a, b) => a.startDate.localeCompare(b.startDate)).forEach((holiday) => {
        workflowElements.holidayList.append(createWorkflowCard(
            holiday.name,
            `${workflowDateText(holiday.startDate)}${holiday.startDate !== holiday.endDate ? ` – ${workflowDateText(holiday.endDate)}` : ''}`,
            null,
            [actionButton('แก้ไข', 'edit-holiday', holiday.id), actionButton('ลบ', 'delete-holiday', holiday.id, 'text-button text-button--danger')],
        ));
    });
}

function submitHoliday(event) {
    event.preventDefault();
    if (!requireAssistantManager(workflowElements.holidayStatus)) return;
    clearWorkflowStatus(workflowElements.holidayStatus);
    const id = workflowElements.holidayId.value;
    const name = workflowElements.holidayName.value.trim();
    const startDate = workflowElements.holidayStart.value;
    const endDate = workflowElements.holidayEnd.value;
    if (!name || !startDate || !endDate || endDate < startDate) {
        setWorkflowStatus(workflowElements.holidayStatus, 'กรุณากรอกข้อมูล Holiday ให้ถูกต้อง');
        return;
    }
    const overlap = workflowState.holidays.some((item) => item.id !== id && rangesOverlap(startDate, endDate, item.startDate, item.endDate));
    if (overlap) {
        setWorkflowStatus(workflowElements.holidayStatus, 'ช่วงวันที่ทับซ้อน Holiday ที่มีอยู่แล้ว');
        return;
    }
    const existing = workflowState.holidays.find((item) => item.id === id);
    if (existing && !window.confirm(`ยืนยันการแก้ไข Holiday ${existing.name}?`)) return;
    if (existing) {
        removeHolidayDesignation(existing);
        Object.assign(existing, { name, startDate, endDate });
        applyHoliday(existing);
        addWorkflowNotification('แก้ไขวันหยุดบริษัท', `${name} · ${workflowDateText(startDate)}${startDate !== endDate ? ` – ${workflowDateText(endDate)}` : ''}`, { view: 'calendar', date: startDate }, 'all');
    } else {
        const holiday = { id: workflowId('holiday'), name, startDate, endDate };
        workflowState.holidays.push(holiday);
        applyHoliday(holiday);
        addWorkflowNotification('เพิ่มวันหยุดบริษัท', `${name} · ${workflowDateText(startDate)}${startDate !== endDate ? ` – ${workflowDateText(endDate)}` : ''}`, { view: 'calendar', date: startDate }, 'all');
    }
    workflowElements.holidayForm.reset();
    workflowElements.holidayId.value = '';
    setWorkflowStatus(workflowElements.holidayStatus, 'บันทึก Holiday แล้ว', 'success');
    renderHolidayList();
}

function renderExcelPreview() {
    const preview = workflowState.excelPreview;
    workflowElements.excelPreview.replaceChildren();
    if (!preview) {
        workflowElements.excelPreview.hidden = true;
        return;
    }
    workflowElements.excelPreview.hidden = false;
    const summary = document.createElement('div');
    const heading = document.createElement('h3');
    heading.textContent = 'Team Calendar Update Preview';
    const range = document.createElement('p');
    range.textContent = `ช่วงวันที่: ${preview.startDate || '—'} – ${preview.endDate || '—'}`;
    const count = document.createElement('p');
    count.textContent = `สมาชิก: ${preview.memberCount} คน · Valid records: ${preview.validCount}`;
    summary.append(heading, range, count);
    workflowElements.excelPreview.append(summary);
    if (preview.errors.length) {
        const list = document.createElement('ul');
        preview.errors.forEach((error) => {
            const item = document.createElement('li');
            item.textContent = `Row ${error.row}: ${error.reason}`;
            list.append(item);
        });
        workflowElements.excelPreview.append(list);
    }
    const actions = document.createElement('div');
    actions.className = 'form-actions';
    const confirm = document.createElement('button');
    confirm.type = 'button';
    confirm.className = 'primary-button';
    confirm.textContent = 'ยืนยัน Team Calendar Update';
    confirm.dataset.action = 'confirm-excel';
    confirm.disabled = preview.errors.length > 0;
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.className = 'secondary-button';
    cancel.textContent = 'ยกเลิก';
    cancel.dataset.action = 'cancel-excel';
    actions.append(confirm, cancel);
    workflowElements.excelPreview.append(actions);
}

function previewExcel(file) {
    if (!requireAssistantManager()) return;
    const startDate = workflowElements.rosterUploadStart.value;
    const endDate = workflowElements.rosterUploadEnd.value;
    const errors = [];
    if (!startDate || !endDate || endDate < startDate) errors.push({ row: 0, reason: 'ช่วงวันที่อัปโหลดไม่ถูกต้อง' });
    if (file.name.toLowerCase().includes('error')) {
        errors.push({ row: 3, reason: 'Username ไม่พบหรือ Inactive' }, { row: 5, reason: 'ประเภทเวรไม่ถูกต้อง' });
    }
    const records = errors.length ? [] : [
        { memberId: workflowUserId, date: startDate, shift: 'afternoon' },
        { memberId: 'm-002', date: startDate, shift: 'continuous' },
    ];
    const duplicateKeys = records.map((record) => `${record.memberId}|${record.date}`);
    if (new Set(duplicateKeys).size !== duplicateKeys.length) errors.push({ row: 0, reason: 'พบข้อมูลสมาชิก/วันที่ซ้ำ' });
    records.forEach((record, index) => {
        const member = memberById(record.memberId);
        if (!member || member.status !== 'Active' || member.accountDeleted) errors.push({ row: index + 2, reason: 'Username ไม่พบหรือ Inactive' });
        if (!['morning', 'afternoon', 'continuous', 'holiday'].includes(record.shift)) errors.push({ row: index + 2, reason: 'ประเภทเวรไม่ถูกต้อง' });
        if (record.date < startDate || record.date > endDate) errors.push({ row: index + 2, reason: 'วันที่อยู่นอกช่วงอัปโหลด' });
    });
    workflowState.excelPreview = {
        fileName: file.name,
        startDate,
        endDate,
        memberCount: new Set(records.map((record) => record.memberId)).size,
        validCount: errors.length ? 0 : records.length,
        errors,
        records: errors.length ? [] : records,
    };
    renderExcelPreview();
}

function confirmExcelUpload() {
    if (!requireAssistantManager()) return;
    const preview = workflowState.excelPreview;
    if (!preview || preview.errors.length || !preview.startDate || !preview.endDate) return;
    const existingInRange = workflowState.rosterRecords.filter((record) => record.date >= preview.startDate && record.date <= preview.endDate);
    const newByKey = new Map(preview.records.map((record) => [`${record.memberId}|${record.date}`, record]));
    const oldByKey = new Map(existingInRange.map((record) => [`${record.memberId}|${record.date}`, record]));
    const changes = [];

    existingInRange.forEach((record) => {
        const replacement = newByKey.get(`${record.memberId}|${record.date}`);
        if (!replacement) {
            const date = workflowDate(record.date);
            const baseline = date.getDay() === 0 || date.getDay() === 6 ? 'off' : 'morning';
            applyRosterRecordToCalendars({ memberId: record.memberId, date: record.date, shift: baseline });
            changes.push({ memberId: record.memberId, date: record.date, oldShift: record.shift, newShift: baseline });
        }
    });

    workflowState.rosterRecords = workflowState.rosterRecords.filter((record) => record.date < preview.startDate || record.date > preview.endDate);
    preview.records.forEach((record) => {
        workflowState.rosterRecords.push({ ...record, method: 'bulk-upload' });
        applyRosterRecordToCalendars(record);
        changes.push({ ...record, oldShift: oldByKey.get(`${record.memberId}|${record.date}`)?.shift || (workflowDate(record.date).getDay() === 0 || workflowDate(record.date).getDay() === 6 ? 'off' : 'morning'), newShift: record.shift });
    });
    syncCalendars();
    workflowState.rosterHistory.push({ id: workflowId('roster-history'), editedAt: new Date(), editor: profile.fullName, method: 'bulk-upload', dateRange: `${preview.startDate} – ${preview.endDate}`, changes });
    addWorkflowNotification('Team Calendar Update', `อัปเดตตารางเวรสำหรับวันที่ ${preview.startDate} – ${preview.endDate} แล้ว กรุณาตรวจสอบตารางเวรของคุณ`, { view: 'calendar', date: preview.startDate }, 'all');
    workflowState.excelPreview = null;
    renderExcelPreview();
    renderRoster();
}

function setImportTab(tabName) {
    if (!requireAssistantManager()) return;
    workflowState.activeImportTab = tabName;
    workflowElements.importTabs.forEach((tab) => {
        const active = tab.dataset.importTab === tabName;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
    });
    workflowElements.importRosterPanel.hidden = tabName !== 'roster';
    workflowElements.importHolidayPanel.hidden = tabName !== 'holiday';
    if (tabName === 'holiday') renderHolidayImportPreview();
}

function renderHolidayImportPreview() {
    const preview = workflowState.holidayImportPreview;
    workflowElements.holidayImportPreview.replaceChildren();
    workflowElements.holidayImportPreview.hidden = !preview;
    if (!preview) return;
    const heading = document.createElement('h3');
    heading.textContent = 'Holiday Import Preview';
    const summary = document.createElement('p');
    summary.textContent = `${preview.records.length} รายการ · ${preview.errors.length} ข้อผิดพลาด`;
    workflowElements.holidayImportPreview.append(heading, summary);
    const list = document.createElement('ul');
    if (preview.errors.length) {
        preview.errors.forEach((error) => {
            const item = document.createElement('li');
            item.textContent = `Row ${error.row}: ${error.reason}`;
            list.append(item);
        });
    } else {
        preview.records.forEach((record) => {
            const item = document.createElement('li');
            item.textContent = `${record.name} · ${workflowDateText(record.startDate)}${record.startDate !== record.endDate ? ` – ${workflowDateText(record.endDate)}` : ''}`;
            list.append(item);
        });
    }
    workflowElements.holidayImportPreview.append(list);
    const actions = document.createElement('div');
    actions.className = 'form-actions';
    const confirm = actionButton('ยืนยัน Import Holiday', 'confirm-holiday-import', 'holiday-import', 'primary-button');
    confirm.disabled = preview.errors.length > 0;
    const cancel = actionButton('ยกเลิก', 'cancel-holiday-import', 'holiday-import', 'secondary-button');
    actions.append(confirm, cancel);
    workflowElements.holidayImportPreview.append(actions);
}

function previewHolidayImport(file) {
    if (!requireAssistantManager()) return;
    clearWorkflowStatus(workflowElements.holidayImportStatus);
    const errors = [];
    const records = file.name.toLowerCase().includes('error')
        ? []
        : [{
            name: 'วันหยุดบริษัทนำเข้า (Mock)',
            startDate: workflowDateKey(2, 20),
            endDate: workflowDateKey(2, 20),
        }];
    if (file.name.toLowerCase().includes('error')) {
        errors.push({ row: 2, reason: 'ชื่อ Holiday หรือวันที่ไม่ถูกต้อง' });
    }
    records.forEach((record, index) => {
        if (!record.name || !record.startDate || !record.endDate || record.endDate < record.startDate) {
            errors.push({ row: index + 2, reason: 'ข้อมูล Holiday ไม่ครบหรือช่วงวันที่ไม่ถูกต้อง' });
        }
        const duplicateName = workflowState.holidays.some((holiday) => holiday.name.toLocaleLowerCase('th') === record.name.toLocaleLowerCase('th'));
        const overlap = workflowState.holidays.some((holiday) => rangesOverlap(record.startDate, record.endDate, holiday.startDate, holiday.endDate));
        const duplicateInFile = records.slice(0, index).some((holiday) =>
            holiday.name.toLocaleLowerCase('th') === record.name.toLocaleLowerCase('th')
            || rangesOverlap(record.startDate, record.endDate, holiday.startDate, holiday.endDate),
        );
        if (duplicateName) errors.push({ row: index + 2, reason: 'ชื่อ Holiday ซ้ำกับข้อมูลที่มีอยู่' });
        if (overlap) errors.push({ row: index + 2, reason: 'วันที่ทับซ้อน Company Holiday ที่มีอยู่' });
        if (duplicateInFile) errors.push({ row: index + 2, reason: 'พบชื่อหรือวันที่ Holiday ซ้ำภายในไฟล์' });
    });
    workflowState.holidayImportPreview = { fileName: file.name, records, errors };
    renderHolidayImportPreview();
    if (errors.length) setWorkflowStatus(workflowElements.holidayImportStatus, 'พบข้อมูลที่ไม่ผ่าน Validation กรุณาตรวจสอบ Preview');
}

function confirmHolidayImport() {
    if (!requireAssistantManager()) return;
    const preview = workflowState.holidayImportPreview;
    if (!preview || preview.errors.length) return;
    preview.records.forEach((record) => {
        const holiday = { id: workflowId('holiday'), ...record };
        workflowState.holidays.push(holiday);
        applyHoliday(holiday);
    });
    addWorkflowNotification('Import Holiday', `เพิ่ม Company Holiday ${preview.records.length} รายการแล้ว โดยไม่เปลี่ยน roster เดิม`, { view: 'calendar', date: preview.records[0]?.startDate }, 'all');
    workflowState.holidayImportPreview = null;
    workflowElements.holidayUploadFile.value = '';
    renderHolidayImportPreview();
    renderHolidayList();
    setWorkflowStatus(workflowElements.holidayImportStatus, `Import Holiday สำเร็จ ${preview.records.length} รายการ`, 'success');
}

function renderManagement() {
    if (!isAssistantManager()) {
        setView('team-calendar');
        return;
    }
    populateMemberSelects();
    setManagementTab(workflowState.activeManagementTab);
}

function renderSpecialHoursRequests() {
    const requests = workflowState.specialHoursRequests
        .filter((request) => request.memberId === workflowUserId)
        .sort((a, b) => b.createdAt - a.createdAt);
    workflowElements.specialHoursRequestList.replaceChildren();
    if (!requests.length) {
        workflowElements.specialHoursRequestList.append(createEmptyState('ยังไม่มีคำขอชั่วโมงพิเศษ'));
        return;
    }
    requests.forEach((request) => {
        const actions = request.status === 'pending'
            ? [actionButton('ยกเลิก', 'cancel-hours-request', request.id, 'text-button text-button--danger')]
            : [];
        workflowElements.specialHoursRequestList.append(createWorkflowCard(
            request.reason,
            `${workflowDateText(request.date)} · ${request.requestedHours} ชม. (DEMO ONLY)`,
            createStatusBadge(request.status, request.status === 'pending' ? 'รออนุมัติ' : request.status === 'approved' ? 'อนุมัติแล้ว' : request.status === 'rejected' ? 'ไม่อนุมัติ' : 'ยกเลิกแล้ว'),
            actions,
        ));
    });
}

function submitSpecialHours(event) {
    event.preventDefault();
    const date = workflowElements.specialHoursDate.value;
    const amount = Number(workflowElements.specialHoursAmount.value);
    const reason = workflowElements.specialHoursReason.value.trim();
    if (!date || !isValidHourAmount(amount) || !reason) {
        setWorkflowStatus(workflowElements.specialHoursStatus, 'กรุณากรอกวันที่ จำนวนชั่วโมงครั้งละ 0.5 และเหตุผลให้ครบ');
        return;
    }
    workflowState.specialHoursRequests.push({ id: workflowId('hours-request'), memberId: workflowUserId, memberName: profile.fullName, date, requestedHours: amount, reason, status: 'pending', createdAt: new Date() });
    addWorkflowNotification('Hours Approval', `${profile.fullName} ส่งคำขอบันทึกชั่วโมงพิเศษ`, { view: 'management', tab: 'approvals' }, 'assistant-managers');
    workflowElements.specialHoursForm.reset();
    workflowElements.specialHoursForm.hidden = true;
    renderSpecialHoursRequests();
    renderApprovals();
}

function handleWorkflowAction(event) {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const { action, id } = button.dataset;
    const managementActions = new Set(['open-approval-leave', 'open-approval-hours', 'approve-leave', 'reject-leave', 'approve-hours', 'reject-hours', 'edit-holiday', 'delete-holiday', 'confirm-excel', 'cancel-excel', 'confirm-holiday-import', 'cancel-holiday-import']);
    if (managementActions.has(action) && !requireAssistantManager()) return;
    if (action === 'edit-leave') {
        const request = workflowState.leaveRequests.find((item) => item.id === id && item.status === 'pending' && item.requesterId === workflowUserId);
        if (!request) return;
        workflowElements.leaveRequestId.value = request.id;
        workflowElements.leaveType.value = request.leaveType;
        workflowElements.leaveOtherGroup.hidden = request.leaveType !== 'other';
        workflowElements.leaveOtherText.value = request.leaveType === 'other' ? request.leaveLabel : '';
        workflowElements.leaveStart.value = request.startDate;
        workflowElements.leaveEnd.value = request.endDate;
        workflowElements.leaveReason.value = request.reason;
        workflowElements.leaveForm.hidden = false;
        buildLeaveDailyConfig();
        request.daily.forEach((day) => {
            const row = workflowElements.leaveDailyConfig.querySelector(`[data-leave-day="${day.date}"]`);
            if (!row) return;
            row.querySelector('[data-period]').value = day.period;
            row.querySelector('.custom-time').hidden = day.period !== 'custom';
            if (day.startTime) row.querySelector('[data-start-time]').value = day.startTime;
            if (day.endTime) row.querySelector('[data-end-time]').value = day.endTime;
        });
        updateLeaveSummary();
    }
    if (action === 'cancel-leave') {
        const request = workflowState.leaveRequests.find((item) => item.id === id && item.requesterId === workflowUserId);
        const canCancel = request?.status === 'pending'
            || (['recorded', 'approved'].includes(request?.status) && workflowDate(request.startDate) > workflowToday);
        if (!request || !canCancel || !window.confirm('ยืนยันการยกเลิกรายการลา?')) return;
        removeLeaveRecord(request);
        request.status = 'cancelled';
        request.updatedAt = new Date();
        addWorkflowNotification('Leave', 'ยกเลิกรายการลาแล้ว', { view: 'requests', tab: 'leave', id });
        renderRequests();
    }
    if (action === 'accept-exchange') resolveExchange(id, 'accepted');
    if (action === 'reject-exchange') resolveExchange(id, 'rejected');
    if (action === 'cancel-exchange' && window.confirm('ยืนยันการยกเลิกคำขอแลกเวร?')) resolveExchange(id, 'cancelled');
    if (action === 'open-approval-leave') openApprovalDialog('leave', id);
    if (action === 'open-approval-hours') openApprovalDialog('hours', id);
    if (action === 'approve-leave') resolveApproval('leave', id, true);
    if (action === 'reject-leave') {
        const reason = window.prompt('เหตุผลที่ไม่อนุมัติ (ไม่บังคับ)', '');
        if (reason !== null) resolveApproval('leave', id, false, reason.trim());
    }
    if (action === 'approve-hours') resolveApproval('hours', id, true);
    if (action === 'reject-hours') resolveApproval('hours', id, false);
    if (action === 'cancel-hours-request') {
        const request = workflowState.specialHoursRequests.find((item) => item.id === id && item.memberId === workflowUserId);
        if (request?.status === 'pending' && window.confirm('ยืนยันการยกเลิกคำขอชั่วโมงพิเศษ?')) {
            request.status = 'cancelled';
            request.updatedAt = new Date();
            renderSpecialHoursRequests();
            renderApprovals();
        }
    }
    if (action === 'edit-holiday') {
        const holiday = workflowState.holidays.find((item) => item.id === id);
        if (!holiday) return;
        workflowElements.holidayId.value = holiday.id;
        workflowElements.holidayName.value = holiday.name;
        workflowElements.holidayStart.value = holiday.startDate;
        workflowElements.holidayEnd.value = holiday.endDate;
    }
    if (action === 'delete-holiday') {
        const holiday = workflowState.holidays.find((item) => item.id === id);
        if (!holiday || !window.confirm(`ยืนยันการลบ Holiday ${holiday.name}?`)) return;
        removeHolidayDesignation(holiday);
        workflowState.holidays = workflowState.holidays.filter((item) => item.id !== id);
        addWorkflowNotification('ลบวันหยุดบริษัท', `${holiday.name} · ${workflowDateText(holiday.startDate)}${holiday.startDate !== holiday.endDate ? ` – ${workflowDateText(holiday.endDate)}` : ''}`, { view: 'calendar', date: holiday.startDate }, 'all');
        renderHolidayList();
    }
    if (action === 'confirm-excel') confirmExcelUpload();
    if (action === 'confirm-holiday-import') confirmHolidayImport();
    if (action === 'cancel-holiday-import') {
        workflowState.holidayImportPreview = null;
        workflowElements.holidayUploadFile.value = '';
        clearWorkflowStatus(workflowElements.holidayImportStatus);
        renderHolidayImportPreview();
    }
    if (action === 'cancel-excel') {
        workflowState.excelPreview = null;
        workflowElements.rosterUploadFile.value = '';
        renderExcelPreview();
    }
}

function initializeWorkflowEvents() {
    workflowElements.requestTabs.forEach((tab) => tab.addEventListener('click', () => setRequestTab(tab.dataset.requestTab)));
    document.querySelector('#open-leave-form').addEventListener('click', () => { workflowElements.leaveForm.hidden = false; resetLeaveForm(); workflowElements.leaveForm.hidden = false; });
    document.querySelector('#cancel-leave-form').addEventListener('click', resetLeaveForm);
    workflowElements.leaveType.addEventListener('change', () => { workflowElements.leaveOtherGroup.hidden = workflowElements.leaveType.value !== 'other'; updateLeaveSummary(); });
    workflowElements.leaveStart.addEventListener('change', buildLeaveDailyConfig);
    workflowElements.leaveEnd.addEventListener('change', buildLeaveDailyConfig);
    workflowElements.leaveDailyConfig.addEventListener('change', (event) => {
        const row = event.target.closest('[data-leave-day]');
        if (event.target.matches('[data-period]') && row) row.querySelector('.custom-time').hidden = event.target.value !== 'custom';
        updateLeaveSummary();
    });
    workflowElements.leaveForm.addEventListener('submit', submitLeaveRequest);
    [workflowElements.leaveHistoryMonth, workflowElements.leaveHistoryYear].forEach((control) => control.addEventListener('change', () => {
        workflowState.historyMonths.leave = periodKeyFromControls(workflowElements.leaveHistoryMonth, workflowElements.leaveHistoryYear, workflowToday);
        renderLeaveRequests();
    }));
    workflowElements.leaveHistoryToggle.addEventListener('click', () => toggleDisclosure(workflowElements.leaveHistoryToggle, workflowElements.leaveHistoryContent));
    document.querySelector('#open-exchange-form').addEventListener('click', () => {
        resetExchangeForm();
        populateMemberSelects();
        const tomorrow = new Date(workflowToday);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const minimumDate = toDateKey(tomorrow);
        workflowElements.exchangeOwnDate.min = minimumDate;
        workflowElements.exchangeOtherDate.min = minimumDate;
        workflowElements.exchangeForm.hidden = false;
    });
    document.querySelector('#cancel-exchange-form').addEventListener('click', resetExchangeForm);
    workflowElements.exchangeOwnDate.addEventListener('change', updateOwnExchangeShift);
    workflowElements.exchangeMember.addEventListener('change', () => {
        workflowElements.exchangeOtherDate.value = '';
        updateOtherExchangeShift();
    });
    workflowElements.exchangeOtherDate.addEventListener('change', updateOtherExchangeShift);
    [workflowElements.exchangeHistoryMonth, workflowElements.exchangeHistoryYear].forEach((control) => control.addEventListener('change', () => {
        workflowState.historyMonths.exchange = periodKeyFromControls(workflowElements.exchangeHistoryMonth, workflowElements.exchangeHistoryYear, workflowToday);
        renderExchangeRequests();
    }));
    workflowElements.exchangeHistoryToggle.addEventListener('click', () => toggleDisclosure(workflowElements.exchangeHistoryToggle, workflowElements.exchangeHistoryContent));
    workflowElements.exchangeHistoryList.addEventListener('click', (event) => {
        const item = event.target.closest('[data-exchange-history-id]');
        if (item) openExchangeHistoryDialog(item.dataset.exchangeHistoryId);
    });
    workflowElements.exchangeHistoryList.addEventListener('keydown', (event) => {
        if (!['Enter', ' '].includes(event.key)) return;
        const item = event.target.closest('[data-exchange-history-id]');
        if (!item) return;
        event.preventDefault();
        openExchangeHistoryDialog(item.dataset.exchangeHistoryId);
    });
    workflowElements.closeExchangeHistoryDialog.addEventListener('click', closeExchangeHistoryDialog);
    workflowElements.closeExchangeHistoryDialogFooter.addEventListener('click', closeExchangeHistoryDialog);
    workflowElements.exchangeHistoryDialog.addEventListener('click', (event) => {
        if (event.target === workflowElements.exchangeHistoryDialog) closeExchangeHistoryDialog();
    });
    workflowElements.exchangeForm.addEventListener('submit', submitExchangeRequest);

    workflowElements.managementTabs.forEach((tab) => tab.addEventListener('click', () => setManagementTab(tab.dataset.managementTab)));
    workflowElements.memberManagementTabs.forEach((tab) => tab.addEventListener('click', () => setMemberManagementTab(tab.dataset.memberManagementTab)));
    workflowElements.importTabs.forEach((tab) => tab.addEventListener('click', () => setImportTab(tab.dataset.importTab)));
    workflowElements.closeApprovalDialog.addEventListener('click', closeApprovalDialog);
    workflowElements.approvalDialog.addEventListener('cancel', () => { workflowState.activeApproval = null; });
    workflowElements.approvalDialogActions.addEventListener('click', (event) => {
        const button = event.target.closest('[data-approval-dialog-action]');
        const active = workflowState.activeApproval;
        if (!button || !active) return;
        const approved = button.dataset.approvalDialogAction === 'approve';
        const reason = workflowElements.approvalRejectionReason.value.trim();
        closeApprovalDialog();
        resolveApproval(active.type, active.id, approved, reason);
    });
    workflowElements.rosterForm.addEventListener('submit', submitRosterEdit);
    workflowElements.rosterHistoryButton.addEventListener('click', () => {
        if (!requireAssistantManager()) return;
        const opened = toggleDisclosure(workflowElements.rosterHistoryButton, workflowElements.rosterHistoryPanel);
        if (opened) renderRosterHistory();
    });
    [workflowElements.historyMonth, workflowElements.historyYear].forEach((control) => control.addEventListener('change', () => {
        workflowState.historyMonths.roster = periodKeyFromControls(workflowElements.historyMonth, workflowElements.historyYear, workflowToday);
        renderRosterHistory();
    }));
    [workflowElements.historyMember, workflowElements.historyType].forEach((control) => control.addEventListener('change', renderRosterHistory));
    [workflowElements.rosterFilterMember, workflowElements.rosterFilterDate, workflowElements.rosterFilterShift].forEach((control) => control.addEventListener('change', renderRoster));
    workflowElements.clearRosterFilters.addEventListener('click', () => {
        workflowElements.rosterFilterMember.value = '';
        workflowElements.rosterFilterDate.value = '';
        workflowElements.rosterFilterShift.value = '';
        renderRoster();
    });
    workflowElements.memberSearch.addEventListener('input', renderMembers);
    workflowElements.memberFilters.forEach((tab) => tab.addEventListener('click', () => {
        workflowState.memberFilter = tab.dataset.memberFilter;
        workflowElements.memberFilters.forEach((item) => {
            const active = item === tab;
            item.classList.toggle('is-active', active);
            item.setAttribute('aria-selected', String(active));
        });
        renderMembers();
    }));
    document.querySelector('#open-member-form').addEventListener('click', () => {
        if (!requireAssistantManager()) return;
        resetMemberForm();
        workflowElements.memberForm.hidden = false;
    });
    document.querySelector('#cancel-member-form').addEventListener('click', resetMemberForm);
    workflowElements.memberForm.addEventListener('submit', submitMember);
    document.querySelector('#close-member-details').addEventListener('click', () => workflowElements.memberDetails.close());
    workflowElements.memberDetailTabs.forEach((tab) => tab.addEventListener('click', () => setMemberDetailsTab(tab.dataset.memberDetailTab)));
    [workflowElements.memberDetailStart, workflowElements.memberDetailEnd].forEach((control) => control.addEventListener('change', () => setMemberDetailsTab(workflowState.activeMemberDetailTab)));
    workflowElements.holidayForm.addEventListener('submit', submitHoliday);
    [workflowElements.rosterUploadStart, workflowElements.rosterUploadEnd].forEach((control) => control.addEventListener('change', () => {
        const [file] = workflowElements.rosterUploadFile.files;
        if (file) previewExcel(file);
        else {
            workflowState.excelPreview = null;
            renderExcelPreview();
        }
    }));
    workflowElements.rosterUploadFile.addEventListener('change', () => {
        const [file] = workflowElements.rosterUploadFile.files;
        if (!file || !workflowElements.rosterUploadStart.value || !workflowElements.rosterUploadEnd.value) {
            workflowState.excelPreview = { startDate: workflowElements.rosterUploadStart.value, endDate: workflowElements.rosterUploadEnd.value, memberCount: 0, validCount: 0, errors: [{ row: 0, reason: 'กรุณาเลือกช่วงวันที่และไฟล์' }], records: [] };
            renderExcelPreview();
            return;
        }
        previewExcel(file);
    });
    workflowElements.holidayUploadFile.addEventListener('change', () => {
        const [file] = workflowElements.holidayUploadFile.files;
        if (!file) {
            workflowState.holidayImportPreview = null;
            renderHolidayImportPreview();
            return;
        }
        previewHolidayImport(file);
    });
    document.querySelector('#open-special-hours-form').addEventListener('click', () => { workflowElements.specialHoursForm.hidden = false; clearWorkflowStatus(workflowElements.specialHoursStatus); });
    workflowElements.myRosterHistoryButton.addEventListener('click', () => {
        const opened = toggleDisclosure(workflowElements.myRosterHistoryButton, workflowElements.myRosterHistoryPanel);
        if (opened) renderMyRosterHistory();
    });
    [workflowElements.myRosterHistoryMonth, workflowElements.myRosterHistoryYear].forEach((control) => control.addEventListener('change', () => {
        workflowState.historyMonths.myRoster = periodKeyFromControls(workflowElements.myRosterHistoryMonth, workflowElements.myRosterHistoryYear, workflowToday);
        renderMyRosterHistory();
    }));
    document.querySelector('#cancel-special-hours-form').addEventListener('click', () => { workflowElements.specialHoursForm.reset(); workflowElements.specialHoursForm.hidden = true; });
    workflowElements.specialHoursForm.addEventListener('submit', submitSpecialHours);

    document.addEventListener('click', (event) => {
        handleWorkflowAction(event);
        const memberButton = event.target.closest('[data-member-open]');
        if (memberButton && isAssistantManager()) openMemberDetails(memberButton.dataset.memberOpen);
        const editButton = event.target.closest('[data-member-edit]');
        if (editButton) {
            if (!requireAssistantManager()) return;
            const member = memberById(editButton.dataset.memberEdit);
            if (!member) return;
            workflowElements.memberId.value = member.id;
            workflowElements.memberFullName.value = member.fullName;
            workflowElements.memberNickname.value = member.nickname;
            workflowElements.memberUsername.value = member.username;
            workflowElements.memberEmail.value = member.email || '';
            workflowElements.memberRole.value = member.role;
            workflowElements.memberStatus.value = member.status;
            workflowElements.memberForm.hidden = false;
            if (workflowElements.memberDetails.open) workflowElements.memberDetails.close();
        }
        const deleteButton = event.target.closest('[data-member-delete]');
        if (deleteButton) {
            if (!requireAssistantManager()) return;
            const member = memberById(deleteButton.dataset.memberDelete);
            const otherActiveManagers = workflowState.members.filter((item) => item.id !== member?.id && item.role === 'Assistant Manager' && item.status === 'Active' && !item.accountDeleted);
            if (member?.role === 'Assistant Manager' && member.status === 'Active' && !otherActiveManagers.length) {
                window.alert('ไม่สามารถลบ Assistant Manager คนสุดท้ายได้');
                return;
            }
            if (member && window.confirm(`ยืนยันการลบ Login Account ของ ${member.fullName}?`)) {
                member.accountDeleted = true;
                member.status = 'Inactive';
                member.passwordHash = '';
                member.acceptsDemoPassword = false;
                member.initialPassword = false;
                member.passwordSetupPending = false;
                persistWorkflowMembers();
                if (member.id === workflowUserId) {
                    window.DMAuth?.clearSession?.();
                    window.location.href = 'index.html?account=inactive';
                    return;
                }
                renderMembers();
                if (workflowElements.memberDetails.open) workflowElements.memberDetails.close();
            }
        }
        const directHours = event.target.closest('[data-direct-hours]');
        if (directHours) {
            if (!requireAssistantManager()) return;
            const container = workflowElements.memberDetailsContent.querySelector('[data-direct-hours-form]');
            container.hidden = false;
            container.innerHTML = '<div class="form-grid"><input data-hours-date type="date"><input data-hours-amount type="number" min="0.5" step="0.5" placeholder="Hours"><input data-hours-reason placeholder="Reason"><button class="primary-button" data-save-direct-hours type="button">บันทึก</button></div><p class="calculation-pending-note">DEMO ONLY · Calculation Rules Pending</p>';
        }
        if (event.target.closest('[data-save-direct-hours]')) {
            if (!requireAssistantManager()) return;
            const container = workflowElements.memberDetailsContent.querySelector('[data-direct-hours-form]');
            const member = memberById(workflowState.selectedMemberId);
            const date = container.querySelector('[data-hours-date]').value;
            const amount = Number(container.querySelector('[data-hours-amount]').value);
            const reason = container.querySelector('[data-hours-reason]').value.trim();
            if (member && date && isValidHourAmount(amount) && reason) {
                const history = workflowState.hoursHistory[member.id] || (workflowState.hoursHistory[member.id] = []);
                history.push({ date: workflowDate(date), amount, description: reason, demoOnly: true });
                if (member.id === workflowUserId) renderHours();
                addWorkflowNotification('Hours', 'Assistant Manager เพิ่มชั่วโมงพิเศษ (DEMO ONLY)', { view: 'hours' }, member.id);
                container.innerHTML = '<p class="form-status is-success">บันทึก Mock entry แล้ว; ยอดจริงรอสูตร</p>';
                renderHours();
            } else {
                const message = document.createElement('p');
                message.className = 'form-status';
                message.textContent = 'กรุณากรอกวันที่ ชั่วโมงครั้งละ 0.5 และเหตุผลให้ครบ';
                container.append(message);
            }
        }
    });
}

window.DMWorkflows = {
    state: workflowState,
    currentMemberId: workflowUserId,
    renderRequests,
    renderManagement,
    renderHoursRequests: renderSpecialHoursRequests,
    openTarget(target) {
        if (target.view === 'requests') {
            setView('requests');
            setRequestTab(target.tab || 'leave');
        }
        if (target.view === 'hours') {
            setView('my-schedule');
            setPersonalTab('hours');
        }
        if (target.view === 'my-schedule') {
            setView('my-schedule');
            setPersonalTab('calendar');
            if (target.date) {
                myDisplayedMonth = startOfMonth(workflowDate(target.date));
                mySelectedDateKey = target.date;
                renderMyScheduleCalendar();
                renderMyScheduleDailyDetails();
            }
        }
        if (target.view === 'management') {
            setView('management');
            if (['roster', 'members', 'import'].includes(target.tab)) {
                setManagementTab('member-management');
                setMemberManagementTab(target.tab);
            } else {
                setManagementTab(target.tab || 'approvals');
            }
        }
    },
};

workflowState.rosterRecords.forEach((record) => applyRosterRecordToCalendars(record));
syncCalendars();
initializeWorkflowEvents();
renderRequests();
renderSpecialHoursRequests();
if (isAssistantManager()) renderManagement();
renderExcelPreview();
renderHolidayImportPreview();
