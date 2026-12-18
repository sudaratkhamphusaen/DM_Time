# DM Time

DM Time is a frontend-first Team Management System for roster schedules, leave, shift exchanges, special-hours records, member management, Holidays, notifications, and audit history.

This repository currently runs in **Mock Mode** using HTML, CSS, and Vanilla JavaScript only.

## Current scope

- Login and mock account/session handling
- Shared responsive shell, sidebar, header, notifications, profile, and logout
- Team Calendar and Daily Details
- My Schedule and Hours
- Requests: leave and shift exchange
- Management: approvals, combined member/roster management, Roster Import, Settings, Holiday, and mock Excel preview
- Roster History and Notification Center
- Responsive layouts for desktop, tablet, and mobile

There is no backend, API, database, PostgreSQL, n8n, or external UI library in this phase.

## Run Frontend Mock Mode

From the project root:

```powershell
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/frontend/index.html
```

Opening the HTML files directly also works in modern browsers, but a local HTTP server is recommended for consistent browser behavior.

## Mock accounts

Built-in demo accounts:

| Username | Password / setup | Registered email | Role / behavior |
| --- | --- | --- | --- |
| `manager` | `Test1234` | `manager@dmtime.local` | Assistant Manager; Management is visible |
| `member` | `Test1234` | `member@dmtime.local` | Member; Management is hidden |
| `newmember` | Use **ตั้งรหัสผ่านครั้งแรก** | `newmember@dmtime.local` | Member; remains pending for first-time password setup testing |
| `inactive` | Login blocked | `inactive@dmtime.local` | Inactive Member |

The fixed `manager` and `member` credentials work only in **Local Mock Mode** on `localhost`, loopback addresses, or when opening the files with `file://`. They are intentionally rejected on other hostnames and must never be copied into a real authentication system.

Username and password matching are exact for the two fixed test accounts. Unknown usernames and incorrect passwords are rejected. Members created in Management require a unique Username and Email, then use the mock first-time password setup. No real email is sent.

### Local test Login

1. Start the local server and open `http://localhost:8000/frontend/index.html`.
2. Enter `manager` or `member` as the Username.
3. Enter `Test1234` exactly, including the capital `T`.
4. Optionally select Remember Me, then choose Sign In.
5. Use `newmember` with **ตั้งรหัสผ่านครั้งแรก** to test the first-time setup flow instead of the fixed password.

`Remember Me` stores the validated session in `localStorage`; an unchecked Login stores it in `sessionStorage` for the current browser tab. Actual passwords are never stored as plain text. Mock custom passwords use a browser-side SHA-256 hash and are not suitable for production authentication.

To clear local mock account/session data, remove these browser storage keys:

```text
dmTimeSession
dmTimeMembers
dmTimePasswordFlow
```

## Mock Excel behavior

The current frontend does **not** parse real `.xlsx` binary content because no external Excel library is included.

The Excel control simulates preview and whole-file validation:

- A filename containing `error` generates row-level validation errors and blocks confirmation.
- Other filenames generate a valid mock preview.
- Confirming a valid preview replaces mock roster records only inside the selected date range.
- One Team Calendar Update history entry and one notification are created per confirmed import.

## Calculation Rules Pending

**No real special-hours formula is implemented.**

The following calculations are intentionally pending user-provided formulas:

- Hours earned from shift types and Holidays
- Leave deductions for full-day, half-day, and custom time ranges
- Refunds when approved leave is cancelled
- Historical balance adjustments

Hours summary cards display `รอกำหนดสูตร`. Numeric history values are sample data marked `DEMO ONLY` and must not be treated as business rules.

The UI uses a pending calculation interface (`DMCalculationRules`) so real formulas can be added later without redesigning the screens.

## Project structure

```text
DM_Time/
├── frontend/
│   ├── index.html
│   ├── team-calendar.html
│   ├── css/
│   │   ├── style.css
│   │   └── dashboard.css
│   ├── js/
│   │   ├── app.js
│   │   ├── dashboard.js
│   │   └── workflows.js
│   └── assets/
├── backend/
│   └── requirements.txt
├── DM_Time_Kiro_Complete_Specification.md
├── .gitignore
└── README.md
```

`dashboard.css` and `dashboard.js` retain their names because they contain the shared application shell and calendar rendering used by `team-calendar.html`. `workflows.js` contains Requests, Management, approvals, member, Holiday, Excel mock, Hours request, and audit interactions.

## Mock-data limitations

- Mock workflow state is primarily in-memory and resets when the page reloads.
- Mock member account and password-setup state is persisted in browser storage for Login, role, status, Remember Me, and recovery testing.
- Forgot Password and first-time setup are browser-only simulations; no email is sent.
- Confirmations and validations simulate frontend behavior only.
- Notifications are in-app only.
- Historical records are retained in the current mock session and are not deleted by workflow actions.

## Specification

The implementation source of truth is:

```text
DM_Time_Kiro_Complete_Specification.md
```
