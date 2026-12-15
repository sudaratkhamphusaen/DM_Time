'use strict';

const loginForm = document.querySelector('#login-form');
const usernameInput = document.querySelector('#username');
const passwordInput = document.querySelector('#password');
const passwordToggle = document.querySelector('#password-toggle');
const showPasswordIcon = passwordToggle.querySelector('[data-password-icon="show"]');
const hidePasswordIcon = passwordToggle.querySelector('[data-password-icon="hide"]');
const formMessage = document.querySelector('#form-message');

const formFields = [usernameInput, passwordInput];

function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = type === 'success'
        ? 'form-message form-message--success'
        : 'form-message';
    formMessage.hidden = false;
}

function clearMessage() {
    formMessage.textContent = '';
    formMessage.className = 'form-message';
    formMessage.hidden = true;
}

function setPasswordVisibility(isVisible) {
    passwordInput.type = isVisible ? 'text' : 'password';
    passwordToggle.setAttribute('aria-pressed', String(isVisible));
    passwordToggle.setAttribute('aria-label', isVisible ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน');
    showPasswordIcon.hidden = isVisible;
    hidePasswordIcon.hidden = !isVisible;
    passwordInput.focus({ preventScroll: true });
}

passwordToggle.addEventListener('click', () => {
    const isPasswordVisible = passwordInput.type === 'text';
    setPasswordVisibility(!isPasswordVisible);
});

formFields.forEach((field) => {
    field.addEventListener('input', () => {
        if (field.value.trim()) {
            field.setAttribute('aria-invalid', 'false');
        }

        clearMessage();
    });
});

loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const isUsernameMissing = usernameInput.value.trim() === '';
    const isPasswordMissing = passwordInput.value.trim() === '';

    usernameInput.setAttribute('aria-invalid', String(isUsernameMissing));
    passwordInput.setAttribute('aria-invalid', String(isPasswordMissing));

    if (isUsernameMissing || isPasswordMissing) {
        if (isUsernameMissing && isPasswordMissing) {
            showMessage('กรุณากรอก Username และ Password', 'error');
        } else if (isUsernameMissing) {
            showMessage('กรุณากรอก Username', 'error');
        } else {
            showMessage('กรุณากรอก Password', 'error');
        }

        const firstMissingField = isUsernameMissing ? usernameInput : passwordInput;
        firstMissingField.focus();
        return;
    }

    showMessage('Login Demo สำเร็จ', 'success');
    window.location.href = 'team-calendar.html';
});
