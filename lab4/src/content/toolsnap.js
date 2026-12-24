// Дані сторінки ToolSnap. Кожен пункт перевірено в коді репозиторіїв ToolSnap (див. звіт).

const GITHUB_PROFILE = "https://github.com/DavydShmyhelskyi";

export const repos = [
  {
    name: "ToolSnap.Server",
    url: `${GITHUB_PROFILE}/ToolSnap.Server`,
    tag: "ASP.NET Core · .NET 10",
    what: "API, background workers (detection, notifications), PostgreSQL migrations, Docker Compose, integration tests on a real PostgreSQL, architecture and API docs.",
  },
  {
    name: "ToolSnap.AdminReact",
    url: `${GITHUB_PROFILE}/ToolSnap.AdminReact`,
    tag: "React 19 · react-admin",
    what: "Web admin panel with Ukrainian and English UI, charts, maps, Excel import, unit, accessibility and browser scenario tests.",
  },
  {
    name: "ToolSnap.Flutter",
    url: `${GITHUB_PROFILE}/ToolSnap.Flutter`,
    tag: "Flutter · Android",
    what: "Mobile app for workers: camera, QR labels, geolocation, local PIN lock, offline queue, push notifications.",
  },
  {
    name: "ToolSnap.Demo",
    url: `${GITHUB_PROFILE}/ToolSnap.Demo`,
    tag: "JavaScript · Flutter web",
    what: "The real panel and app in the browser with invented data; an in-memory server checked against recorded API responses.",
  },
];

export const githubProfile = GITHUB_PROFILE;

export const demoUrl = "https://davydshmyhelskyi.github.io/ToolSnap.Demo/";

export const stack = [
  {
    part: "Server",
    rows: [
      ["Runtime and framework", "ASP.NET Core on .NET 10"],
      ["Architecture", "Clean Architecture (Domain, Application, Infrastructure, Api); MediatR 14 commands with FluentValidation 12 pipeline checks; LanguageExt 4 (Either / Option) for errors"],
      ["Data", "Entity Framework Core 10, Npgsql provider, PostgreSQL 16 (Docker Compose)"],
      ["Auth", "JWT bearer (access token plus refresh token, one session per device), BCrypt password hashing, role policies checked by a test for every route"],
      ["Integrations", "Google Gemini API (photo recognition), Firebase Admin SDK 3.7 (FCM push)"],
      ["Background work", "Two .NET Worker Services (detection, notifications) reading queue tables in PostgreSQL"],
      ["Quality", "xUnit 2.9 integration tests on a real PostgreSQL, GitHub Actions CI, Docker images for API and workers, Swagger / OpenAPI"],
    ],
  },
  {
    part: "Admin",
    rows: [
      ["UI", "React 19, react-admin 5, Material UI 7"],
      ["Tooling", "Vite 7, React Router 7, Vitest 5, axe-core, browser scenarios on the built panel with a stubbed API (playwright-core)"],
      ["Maps and files", "Leaflet 1.9 with react-leaflet 5; Excel import and export in the browser (ExcelJS); PDF with pdfmake"],
      ["Language", "Ukrainian and English interface"],
    ],
  },
  {
    part: "Mobile",
    rows: [
      ["Framework", "Flutter (Dart 3.14), Android build"],
      ["Navigation and state", "go_router 18, provider 6"],
      ["Device features", "camera 0.12, geolocator 14, local_auth 3 (biometrics), mobile_scanner 7 (QR), image_picker"],
      ["Storage", "Encrypted local SQLite (SQLite3 Multiple Ciphers via sqlite3 3.9), flutter_secure_storage 11"],
      ["Push and maps", "firebase_messaging 17, flutter_local_notifications, flutter_map 8"],
      ["Quality", "Unit and widget tests in GitHub Actions with analyze and a debug APK build; integration tests run on an emulator"],
    ],
  },
];

export const decisions = [
  {
    title: "Every take and return carries photo evidence",
    why: "A photo session with coordinates and a client timestamp is attached to each action in the mobile app. In a transfer the recipient adds the photos on acceptance. Owners and administrators may record an action without photos; it is then flagged \"from panel\", so the audit trail stays honest.",
  },
  {
    title: "Recognition mismatches raise a flag instead of blocking work",
    why: "Gemini's answer (type, brand, model, confidence) is compared with the tool the worker chose. A different model or a confidence below 0.7 creates a coloured attention flag that an administrator reviews. A false alarm never stops someone on a job site.",
  },
  {
    title: "Location is checked on the server",
    why: "The server computes the distance between the reported coordinates and the registered location and flags actions beyond a configurable threshold (50 m by default), missing coordinates, mock locations and a gap of more than 24 hours between the device clock and the server. The phone only reports the facts; the server compares them and decides on the flags.",
  },
  {
    title: "Tool recognition goes through a queue and a separate worker",
    why: "The API enqueues a job in PostgreSQL (FOR UPDATE SKIP LOCKED) and waits briefly for the result. The worker owns the paid, slow, unreliable call: it caps parallel calls, backs off when Gemini is overloaded, reuses identical results and can restart without touching the API. The API enforces a daily limit per company. Push notifications use the same pattern (an outbox table). Comparisons of photos (on demand and after each take or return) are called by the API itself.",
  },
  {
    title: "Changes in one company go one at a time",
    why: "Two people can act on the same tool in the same second. Take, return, transfer, rental, debt and shift commands take a PostgreSQL advisory lock for the company, so a return and a transfer cannot overwrite each other. Different companies do not wait for each other.",
  },
  {
    title: "The phone keeps working without a connection",
    why: "Actions and their photos wait in an encrypted database on the phone and are sent later with the time they really happened. A rejected action stays visible with a reason instead of disappearing.",
  },
  {
    title: "Local PIN lock with optional biometrics",
    why: "The PIN is never stored or sent: the device keeps a random salt and a PBKDF2-HMAC-SHA256 hash in secure storage. Five wrong attempts sign the user out, and the app locks again after two minutes in the background. Biometrics only unlock this local lock; they are not a server login.",
  },
  {
    title: "One session per device and phone-approved admin sign-in",
    why: "Each device gets its own refresh session, so one lost phone can be revoked without logging everyone out. The admin panel can sign in with a code that an owner or administrator approves in the mobile app.",
  },
];

// Скріншоти: імена файлів лежать у src/assets/toolsnap/.
export const adminShots = [
  { file: "admin-01-overview.webp", alt: "Admin panel overview with counters, a weekly chart of check-outs and returns, and tools by state", caption: "Overview: what needs attention, check-outs and returns by week, tools by state, fuel costs, debts." },
  { file: "admin-02-tools.webp", alt: "Tool catalogue as photo cards with state, holder and usage", caption: "Tool catalogue: state, who holds each tool, time in use and price." },
  { file: "admin-03-assignments.webp", alt: "Table of check-outs and returns with employee, state and return deadline", caption: "Check-outs and returns: employee, state, deadline." },
  { file: "admin-13-damage.webp", alt: "Damage report with a before and after photo slider", caption: "Damage report: photos at check-out and at return on one slider." },
  { file: "admin-07-vehicles.webp", alt: "Vehicle list in the dark theme with plate, status and driver", caption: "Fleet module in the dark theme: vehicles, status and driver." },
  { file: "admin-12-work-time.webp", alt: "Timesheet with hours per employee and day", caption: "Work time: shifts and a monthly timesheet." },
  { file: "admin-05-locations-map.webp", alt: "Map with warehouses and sites and a table of locations", caption: "Warehouses and sites on a map, used for the server-side distance check." },
  { file: "admin-06-overdue-report.webp", alt: "Report of overdue check-outs grouped by employee with the amount at risk", caption: "Overdue report grouped by employee." },
  { file: "admin-08-import.webp", alt: "Excel import page with a five-step flow", caption: "Excel import for tools, locations, workers and vehicles." },
];

export const mobileShots = [
  { file: "mobile-01-home.webp", alt: "Home screen with counters and buttons to take or return a tool", caption: "Home: tools in hand, take or return, QR label, recent activity." },
  { file: "mobile-02-my-tools.webp", alt: "My tools screen with the total value and a list", caption: "My tools: what the worker holds now and its value." },
  { file: "mobile-11-where.webp", alt: "Where is a tool screen with holder, site and expected return", caption: "Where is a tool: who has it, at which site, when it frees up." },
  { file: "mobile-06-vehicles.webp", alt: "Equipment screen with a truck and actions", caption: "Equipment: refuelling, hand-over, return and damage report." },
  { file: "mobile-12-work-time.webp", alt: "Work time screen with a start shift button and past shifts", caption: "Work time: shifts and the worker's own timesheet." },
  { file: "mobile-07-history.webp", alt: "History of takes, returns and transfers with statuses", caption: "History of takes, returns and transfers." },
  { file: "mobile-10-profile.webp", alt: "Profile screen with theme, language, header colour and quick sign-in settings", caption: "Profile: theme, language, header colour, PIN." },
  { file: "mobile-13-home-dark.webp", alt: "Home screen in the dark theme", caption: "The same home screen in the dark theme." },
];

export const status = {
  works: [
    "Taking, returning and transferring tools with photos, location and timestamp",
    "Photo recognition through Gemini with a review queue for mismatches (real Gemini calls checked on an earlier build); optional QR labels as a way without AI",
    "After each take and return the server checks the photos: another tool or new damage goes to an administrator, nothing is blocked (real Gemini not verified on the latest version)",
    "Damage reports with before and after photos, worker liabilities, overdue report",
    "Fleet module: vehicles, trailers, fuel logs, maintenance, documents",
    "Optional modules: work time, photo reports, rental",
    "Roles with per-company data isolation covered by integration tests",
    "PIN lock, offline queue and encrypted local database on Android",
    "Ukrainian and English interface, light and dark themes in the panel and the app",
  ],
  inProgress: [
    "Trial on real phones: the latest version of the app has been checked on an Android emulator only",
    "Push delivery through FCM: the outbox and sender are implemented, delivery to a physical device has not been verified yet",
    "iOS: the code is there, but it has not been built yet",
  ],
};
