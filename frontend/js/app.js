'use strict';

/* Shared mock authentication used by Login and the application shell. */
(() => {
    const SESSION_KEY = 'dmTimeSession';
    const MEMBERS_KEY = 'dmTimeMembers';
    const PASSWORD_FLOW_KEY = 'dmTimePasswordFlow';
    const VALID_ROLES = new Set(['Assistant Manager', 'Member']);
    const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const LOCAL_MOCK_PASSWORD = 'Test1234';
    const LOCAL_MOCK_ACCOUNT_IDS = new Set(['m-001', 'm-member-demo']);

    const builtInAccounts = [
        { id: 'm-001', username: 'manager', fullName: 'Narin Chantarat', email: 'manager@dmtime.local', role: 'Assistant Manager', status: 'Active', initialPassword: false, passwordSetupPending: false, accountDeleted: false, acceptsDemoPassword: false },
        { id: 'm-member-demo', username: 'member', fullName: 'Member Demo', email: 'member@dmtime.local', role: 'Member', status: 'Active', initialPassword: false, passwordSetupPending: false, accountDeleted: false, acceptsDemoPassword: false },
        { id: 'm-newmember-demo', username: 'newmember', fullName: 'New Member Demo', email: 'newmember@dmtime.local', role: 'Member', status: 'Active', initialPassword: true, passwordSetupPending: true, accountDeleted: false, acceptsDemoPassword: false },
        { id: 'm-inactive-demo', username: 'inactive', fullName: 'Inactive Demo', email: 'inactive@dmtime.local', role: 'Member', status: 'Inactive', initialPassword: false, passwordSetupPending: false, accountDeleted: false, acceptsDemoPassword: false },
    ];

    function safeParse(value, fallback) {
        try {
            const parsed = JSON.parse(value);
            return parsed ?? fallback;
        } catch {
            return fallback;
        }
    }

    function normalizeEmail(value) {
        return String(value || '').trim().toLowerCase();
    }

    function normalizeUsername(value) {
        return String(value || '').trim().toLowerCase();
    }

    function isValidEmail(value) {
        return EMAIL_PATTERN.test(normalizeEmail(value));
    }

    function normalizeAccount(account) {
        if (!account || typeof account !== 'object') return null;
        const username = String(account.username || '').trim();
        const fallbackEmail = username.includes('@') ? username : '';
        return {
            ...account,
            id: String(account.id || ''),
            username,
            fullName: String(account.fullName || '').trim(),
            email: normalizeEmail(account.email || fallbackEmail),
            role: VALID_ROLES.has(account.role) ? account.role : 'Invalid',
            status: ['Active', 'Inactive'].includes(account.status) ? account.status : 'Invalid',
            initialPassword: Boolean(account.initialPassword),
            passwordSetupPending: Boolean(account.passwordSetupPending ?? account.initialPassword),
            accountDeleted: Boolean(account.accountDeleted),
            acceptsDemoPassword: Boolean(account.acceptsDemoPassword),
            passwordHash: typeof account.passwordHash === 'string' ? account.passwordHash : '',
        };
    }

    function readStoredMembers() {
        const raw = localStorage.getItem(MEMBERS_KEY);
        if (!raw) return [];
        try {
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) throw new TypeError('Members must be an array');
            return parsed.map(normalizeAccount).filter(Boolean);
        } catch {
            localStorage.removeItem(MEMBERS_KEY);
            return [];
        }
    }

    function writeStoredMembers(members) {
        localStorage.setItem(MEMBERS_KEY, JSON.stringify(members.map(normalizeAccount).filter(Boolean)));
    }

    function getAccounts() {
        const accounts = new Map(builtInAccounts.map((account) => [account.id, normalizeAccount(account)]));
        readStoredMembers().forEach((stored) => {
            const builtIn = accounts.get(stored.id);
            if (builtIn) {
                accounts.set(stored.id, normalizeAccount({
                    ...builtIn,
                    ...stored,
                    email: stored.email || builtIn.email,
                    acceptsDemoPassword: stored.passwordHash ? false : (stored.acceptsDemoPassword || builtIn.acceptsDemoPassword),
                }));
            } else {
                accounts.set(stored.id, stored);
            }
        });
        return [...accounts.values()];
    }

    function findAccountByUsername(username) {
        const normalized = normalizeUsername(username);
        return getAccounts().find((account) => normalizeUsername(account.username) === normalized) || null;
    }

    function findAccountByEmail(email) {
        const normalized = normalizeEmail(email);
        return getAccounts().find((account) => normalizeEmail(account.email) === normalized) || null;
    }

    function findAccountById(id) {
        return getAccounts().find((account) => account.id === id) || null;
    }

    function isLocalMockMode() {
        return window.location.protocol === 'file:'
            || ['localhost', '127.0.0.1', '::1', '[::1]'].includes(window.location.hostname);
    }

    function isLocalMockAccount(account) {
        return Boolean(account && LOCAL_MOCK_ACCOUNT_IDS.has(account.id));
    }

    function isActiveAccount(account) {
        return Boolean(
            account
            && account.id
            && account.username
            && account.fullName
            && VALID_ROLES.has(account.role)
            && isValidEmail(account.email)
            && account.status === 'Active'
            && !account.accountDeleted,
        );
    }

    function sessionStorageFor(remember) {
        return remember ? localStorage : sessionStorage;
    }

    function clearSession() {
        localStorage.removeItem(SESSION_KEY);
        sessionStorage.removeItem(SESSION_KEY);
    }

    function createSession(account, remember = false) {
        clearSession();
        const session = {
            version: 1,
            memberId: account.id,
            username: account.username,
            fullName: account.fullName,
            email: account.email,
            role: account.role,
            accountStatus: account.status,
            forcePasswordChange: Boolean(account.passwordSetupPending || account.initialPassword),
            remember: Boolean(remember),
            issuedAt: Date.now(),
        };
        sessionStorageFor(remember).setItem(SESSION_KEY, JSON.stringify(session));
        return session;
    }

    function readSessionCandidate(storage) {
        const raw = storage.getItem(SESSION_KEY);
        if (!raw) return null;
        const parsed = safeParse(raw, null);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
            storage.removeItem(SESSION_KEY);
            return null;
        }
        return { session: parsed, storage };
    }

    function getValidSession() {
        const candidates = [readSessionCandidate(localStorage), readSessionCandidate(sessionStorage)].filter(Boolean);
        for (const candidate of candidates) {
            const { session, storage } = candidate;
            const account = findAccountById(session.memberId);
            const valid = session.version === 1
                && account
                && normalizeUsername(session.username) === normalizeUsername(account.username)
                && session.role === account.role
                && session.accountStatus === account.status
                && VALID_ROLES.has(session.role)
                && isActiveAccount(account)
                && (!isLocalMockAccount(account) || isLocalMockMode())
                && !account.passwordSetupPending
                && !account.initialPassword;
            if (valid) return { ...session, email: account.email, fullName: account.fullName };
            storage.removeItem(SESSION_KEY);
        }
        return null;
    }

    function refreshCurrentSession(account) {
        const localSession = readSessionCandidate(localStorage)?.session;
        const temporarySession = readSessionCandidate(sessionStorage)?.session;
        const active = localSession || temporarySession;
        if (!active || active.memberId !== account.id) return false;
        createSession(account, Boolean(localSession));
        return true;
    }

    async function hashPassword(password) {
        if (!window.crypto?.subtle) throw new Error('Password setup is unavailable in this browser.');
        const data = new TextEncoder().encode(password);
        const digest = await window.crypto.subtle.digest('SHA-256', data);
        return [...new Uint8Array(digest)].map((value) => value.toString(16).padStart(2, '0')).join('');
    }

    async function verifyPassword(account, password) {
        if (!password) return false;
        if (isLocalMockAccount(account)) {
            return isLocalMockMode() && password === LOCAL_MOCK_PASSWORD;
        }
        if (account.passwordHash) return account.passwordHash === await hashPassword(password);
        return false;
    }

    function upsertStoredAccount(account) {
        const members = readStoredMembers();
        const normalized = normalizeAccount(account);
        const index = members.findIndex((member) => member.id === normalized.id || normalizeUsername(member.username) === normalizeUsername(normalized.username));
        if (index >= 0) members[index] = { ...members[index], ...normalized };
        else members.push(normalized);
        writeStoredMembers(members);
        return normalized;
    }

    function createPasswordFlow(account, purpose) {
        const flow = {
            token: window.crypto?.randomUUID?.() || `mock-${Date.now()}-${Math.random().toString(16).slice(2)}`,
            accountId: account.id,
            purpose,
            email: account.email,
            expiresAt: Date.now() + 15 * 60 * 1000,
        };
        localStorage.setItem(PASSWORD_FLOW_KEY, JSON.stringify(flow));
        return flow;
    }

    function requestPasswordFlow(email, purpose) {
        const account = findAccountByEmail(email);
        if (!isValidEmail(email)) return { ok: false, reason: 'invalid-email', account: null, flow: null };
        if (!isActiveAccount(account)) return { ok: true, reason: 'generic', account: null, flow: null };
        if (isLocalMockAccount(account)) {
            return isLocalMockMode()
                ? { ok: false, reason: 'local-mock-fixed', account, flow: null }
                : { ok: true, reason: 'generic', account: null, flow: null };
        }
        if (purpose === 'setup' && !account.passwordSetupPending && !account.initialPassword) {
            return { ok: false, reason: 'already-configured', account, flow: null };
        }
        return { ok: true, reason: 'ready', account, flow: createPasswordFlow(account, purpose) };
    }

    async function setAccountPassword(accountId, password) {
        const account = findAccountById(accountId);
        if (!isActiveAccount(account)) return { ok: false, reason: 'invalid-account' };
        if (isLocalMockAccount(account)) return { ok: false, reason: 'local-mock-fixed' };
        const updated = upsertStoredAccount({
            ...account,
            passwordHash: await hashPassword(password),
            acceptsDemoPassword: false,
            initialPassword: false,
            passwordSetupPending: false,
        });
        refreshCurrentSession(updated);
        return { ok: true, account: updated };
    }

    async function completePasswordFlow(token, password) {
        const flow = safeParse(localStorage.getItem(PASSWORD_FLOW_KEY), null);
        if (!flow || flow.token !== token || flow.expiresAt < Date.now()) {
            localStorage.removeItem(PASSWORD_FLOW_KEY);
            return { ok: false, reason: 'expired' };
        }
        const account = findAccountById(flow.accountId);
        if (!isActiveAccount(account) || isLocalMockAccount(account)) return { ok: false, reason: 'invalid-account' };
        const passwordHash = await hashPassword(password);
        const updated = upsertStoredAccount({
            ...account,
            passwordHash,
            acceptsDemoPassword: false,
            initialPassword: false,
            passwordSetupPending: false,
        });
        localStorage.removeItem(PASSWORD_FLOW_KEY);
        clearSession();
        return { ok: true, account: updated };
    }

    window.DMAuth = Object.freeze({
        SESSION_KEY,
        MEMBERS_KEY,
        PASSWORD_FLOW_KEY,
        VALID_ROLES,
        builtInAccounts: builtInAccounts.map((account) => ({ ...account })),
        normalizeAccount,
        normalizeEmail,
        normalizeUsername,
        isValidEmail,
        readStoredMembers,
        writeStoredMembers,
        getAccounts,
        findAccountByUsername,
        findAccountByEmail,
        findAccountById,
        isLocalMockMode,
        isLocalMockAccount,
        isActiveAccount,
        clearSession,
        createSession,
        getValidSession,
        refreshCurrentSession,
        verifyPassword,
        setAccountPassword,
        upsertStoredAccount,
        requestPasswordFlow,
        completePasswordFlow,
    });
})();

/* Login-page interactions. The application page loads this file for DMAuth only. */
const loginForm = document.querySelector('#login-form');

if (loginForm) {
    const usernameInput = document.querySelector('#username');
    const passwordInput = document.querySelector('#password');
    const rememberInput = document.querySelector('#remember-me');
    const passwordToggle = document.querySelector('#password-toggle');
    const showPasswordIcon = passwordToggle.querySelector('[data-password-icon="show"]');
    const hidePasswordIcon = passwordToggle.querySelector('[data-password-icon="hide"]');
    const formMessage = document.querySelector('#form-message');
    const loginPanel = document.querySelector('#login-panel');
    const recoveryPanel = document.querySelector('#recovery-panel');
    const recoveryForm = document.querySelector('#recovery-form');
    const recoveryHeading = document.querySelector('#recovery-heading');
    const recoveryInstructions = document.querySelector('#recovery-instructions');
    const recoveryEmail = document.querySelector('#recovery-email');
    const recoveryMessage = document.querySelector('#recovery-message');
    const setupPanel = document.querySelector('#password-setup-panel');
    const setupForm = document.querySelector('#password-setup-form');
    const setupToken = document.querySelector('#password-setup-token');
    const setupPassword = document.querySelector('#setup-password');
    const setupConfirm = document.querySelector('#setup-confirm-password');
    const setupMessage = document.querySelector('#password-setup-message');
    const forgotPasswordButton = document.querySelector('#forgot-password-button');
    const firstTimeSetupButton = document.querySelector('#first-time-setup-button');
    const recoveryBack = document.querySelector('#recovery-back');
    const setupBack = document.querySelector('#password-setup-back');
    let recoveryPurpose = 'recovery';

    function showMessage(element, message, type = 'error') {
        element.textContent = message;
        element.className = type === 'success' ? 'form-message form-message--success' : 'form-message';
        element.hidden = false;
    }

    function clearMessage(element) {
        element.textContent = '';
        element.className = 'form-message';
        element.hidden = true;
    }

    function showPanel(panel) {
        [loginPanel, recoveryPanel, setupPanel].forEach((item) => item.hidden = item !== panel);
    }

    function setPasswordVisibility(isVisible) {
        passwordInput.type = isVisible ? 'text' : 'password';
        passwordToggle.setAttribute('aria-pressed', String(isVisible));
        passwordToggle.setAttribute('aria-label', isVisible ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน');
        showPasswordIcon.hidden = isVisible;
        hidePasswordIcon.hidden = !isVisible;
        passwordInput.focus({ preventScroll: true });
    }

    function openRecovery(purpose) {
        recoveryPurpose = purpose;
        recoveryForm.reset();
        clearMessage(recoveryMessage);
        recoveryHeading.textContent = purpose === 'setup' ? 'ตั้งรหัสผ่านครั้งแรก' : 'Forgot Password';
        recoveryInstructions.textContent = purpose === 'setup'
            ? 'กรอกอีเมลที่ Assistant Manager ผูกกับบัญชี ระบบจะเปิดขั้นตอนตั้งรหัสผ่านจำลองใน Browser นี้'
            : 'กรอกอีเมลที่ลงทะเบียนไว้ ระบบจะจำลองขั้นตอนกู้คืนโดยไม่มีการส่งอีเมลจริง';
        showPanel(recoveryPanel);
        recoveryEmail.focus();
    }

    passwordToggle.addEventListener('click', () => setPasswordVisibility(passwordInput.type !== 'text'));
    [usernameInput, passwordInput].forEach((field) => field.addEventListener('input', () => {
        field.setAttribute('aria-invalid', 'false');
        clearMessage(formMessage);
    }));

    loginForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const enteredUsername = usernameInput.value;
        const username = enteredUsername.trim();
        const password = passwordInput.value;
        usernameInput.setAttribute('aria-invalid', String(!username));
        passwordInput.setAttribute('aria-invalid', String(!password));
        if (!username || !password) {
            showMessage(formMessage, 'กรุณากรอก Username และ Password');
            (!username ? usernameInput : passwordInput).focus();
            return;
        }

        const account = window.DMAuth.findAccountByUsername(username);
        if (!account || (window.DMAuth.isLocalMockAccount(account) && enteredUsername !== account.username)) {
            showMessage(formMessage, 'Username หรือ Password ไม่ถูกต้อง');
            return;
        }
        if (!window.DMAuth.isActiveAccount(account)) {
            showMessage(formMessage, 'บัญชีนี้ถูกปิดใช้งาน กรุณาติดต่อ Assistant Manager');
            return;
        }
        if (account.passwordSetupPending || account.initialPassword) {
            showMessage(formMessage, 'บัญชีนี้ยังไม่ได้ตั้งรหัสผ่าน กรุณาเลือก “ตั้งรหัสผ่านครั้งแรก”');
            return;
        }
        try {
            if (!await window.DMAuth.verifyPassword(account, password)) {
                showMessage(formMessage, 'Username หรือ Password ไม่ถูกต้อง');
                return;
            }
        } catch {
            showMessage(formMessage, 'Browser นี้ไม่รองรับการตรวจสอบรหัสผ่านจำลอง');
            return;
        }
        window.DMAuth.createSession(account, rememberInput.checked);
        showMessage(formMessage, 'Login Demo สำเร็จ', 'success');
        window.location.href = 'team-calendar.html';
    });

    forgotPasswordButton.addEventListener('click', () => openRecovery('recovery'));
    firstTimeSetupButton.addEventListener('click', () => openRecovery('setup'));
    recoveryBack.addEventListener('click', () => showPanel(loginPanel));
    setupBack.addEventListener('click', () => showPanel(loginPanel));

    recoveryForm.addEventListener('submit', (event) => {
        event.preventDefault();
        clearMessage(recoveryMessage);
        const result = window.DMAuth.requestPasswordFlow(recoveryEmail.value, recoveryPurpose);
        recoveryEmail.setAttribute('aria-invalid', String(result.reason === 'invalid-email'));
        if (result.reason === 'invalid-email') {
            showMessage(recoveryMessage, 'กรุณากรอกอีเมลให้ถูกต้อง');
            return;
        }
        if (result.reason === 'local-mock-fixed') {
            showMessage(recoveryMessage, 'บัญชีทดสอบ Local Mock ใช้รหัสผ่านคงที่ตาม README และไม่รองรับการเปลี่ยนหรือกู้คืนรหัสผ่าน');
            return;
        }
        if (result.reason === 'already-configured') {
            showMessage(recoveryMessage, 'บัญชีนี้ตั้งรหัสผ่านแล้ว กรุณาใช้ Forgot Password');
            return;
        }
        if (!result.flow) {
            showMessage(recoveryMessage, 'หากอีเมลนี้เชื่อมกับบัญชีที่ใช้งานได้ ระบบได้สร้างคำขอกู้คืนแบบ Mock แล้ว', 'success');
            return;
        }
        setupForm.reset();
        setupToken.value = result.flow.token;
        clearMessage(setupMessage);
        showPanel(setupPanel);
        setupPassword.focus();
    });

    setupForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        clearMessage(setupMessage);
        const password = setupPassword.value;
        const confirmation = setupConfirm.value;
        if (password.length < 8) {
            showMessage(setupMessage, 'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร');
            return;
        }
        if (password !== confirmation) {
            showMessage(setupMessage, 'รหัสผ่านใหม่และการยืนยันไม่ตรงกัน');
            return;
        }
        try {
            const result = await window.DMAuth.completePasswordFlow(setupToken.value, password);
            if (!result.ok) {
                showMessage(setupMessage, 'ลิงก์จำลองหมดอายุหรือไม่สามารถใช้งานได้ กรุณาเริ่มใหม่');
                return;
            }
            showPanel(loginPanel);
            usernameInput.value = result.account.username;
            passwordInput.value = '';
            showMessage(formMessage, 'ตั้งรหัสผ่านสำเร็จแล้ว กรุณาเข้าสู่ระบบ ไม่มีการส่งอีเมลจริง', 'success');
            passwordInput.focus();
        } catch {
            showMessage(setupMessage, 'Browser นี้ไม่รองรับการตั้งรหัสผ่านจำลอง');
        }
    });

    const query = new URLSearchParams(window.location.search);
    if (query.get('account') === 'inactive') {
        showMessage(formMessage, 'Session สิ้นสุดลงเนื่องจากบัญชีถูกปิดใช้งานหรือถูกลบ');
    }
}
