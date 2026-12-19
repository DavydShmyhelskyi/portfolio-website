// Дані сторінки ToolSnap. Кожен пункт перевірено в коді репозиторіїв ToolSnap (див. звіт).

const GITHUB_PROFILE = "https://github.com/DavydShmyhelskyi";

export const repos = [
  {
    name: "ToolSnap.Server",
    url: `${GITHUB_PROFILE}/ToolSnap.Server`,
    tag: "ASP.NET Core · .NET 10",
    what: "API, background workers (detection, notifications), PostgreSQL migrations, Docker Compose, integration tests and CI.",
    private: true,
  },
  {
    name: "ToolSnap.AdminReact",
    url: `${GITHUB_PROFILE}/ToolSnap.AdminReact`,
    tag: "React 19 · react-admin",
    what: "Web admin panel with Ukrainian and English UI, maps, Excel import and unit tests.",
    private: true,
  },
  {
    name: "ToolSnap.Flutter",
    url: `${GITHUB_PROFILE}/ToolSnap.Flutter`,
    tag: "Flutter · Android",
    what: "Mobile app for workers: camera, geolocation, local PIN lock, offline queue, push notifications.",
    private: true,
  },
];

export const githubProfile = GITHUB_PROFILE;

export const stack = [
  {
    part: "Server",
    rows: [
      ["Runtime and framework", "ASP.NET Core on .NET 10"],
      ["Architecture", "Clean Architecture (Domain, Application, Infrastructure, Api); MediatR 14 commands with FluentValidation 12 pipeline checks; LanguageExt 4 (Either / Option) for errors"],
      ["Data", "Entity Framework Core 10, Npgsql provider, PostgreSQL 16 (Docker Compose)"],
      ["Auth", "JWT bearer (access token plus refresh token, one session per device), BCrypt password hashing, role policies"],
      ["Integrations", "Google Gemini API (photo recognition), Firebase Admin SDK 3.7 (FCM push)"],
      ["Background work", "Two .NET Worker Services (detection, notifications) reading queue tables in PostgreSQL"],
      ["Quality", "xUnit 2.9 integration tests on a real PostgreSQL, GitHub Actions CI, Docker images for API and workers, Swagger / OpenAPI"],
    ],
  },
  {
    part: "Admin",
    rows: [
      ["UI", "React 19, react-admin 5.14, Material UI 7"],
      ["Tooling", "Vite 7, React Router 7, Vitest 5"],
      ["Maps and files", "Leaflet 1.9 with react-leaflet 5; Excel import in the browser (ExcelJS, xlsx)"],
      ["Language", "Ukrainian and English interface"],
    ],
  },
  {
    part: "Mobile",
    rows: [
      ["Framework", "Flutter (Dart 3.14), Android build"],
      ["Navigation and state", "go_router 18, provider 6"],
      ["Device features", "camera 0.12, geolocator 14, local_auth 3 (biometrics), image_picker"],
      ["Storage", "Encrypted local SQLite (SQLite3 Multiple Ciphers via sqlite3 3.9), flutter_secure_storage 11"],
      ["Push and maps", "firebase_messaging 17, flutter_local_notifications, flutter_map 8"],
      ["Quality", "Unit, widget and integration tests; GitHub Actions runs analyze, tests and a debug APK build"],
    ],
  },
];

export const decisions = [
  {
    title: "Every take and return carries photo evidence",
    why: "A photo session with coordinates and a client timestamp is attached to each action in the mobile app. Actions entered from the admin panel without photos are recorded too, but flagged as \"from panel\", so the audit trail stays honest.",
  },
  {
    title: "Recognition mismatches raise a flag instead of blocking work",
    why: "Gemini's answer (type, brand, model, confidence) is compared with the tool the worker chose. A different model or a confidence below 0.7 creates a coloured attention flag that an administrator reviews. A false alarm never stops someone on a job site.",
  },
  {
    title: "Location is checked on the server",
    why: "The server computes the distance between the reported coordinates and the registered location and flags actions beyond a configurable threshold (50 m by default), missing coordinates, mock locations and large gaps between the device clock and the server. The client is not trusted to judge itself.",
  },
  {
    title: "Gemini calls go through a queue and a separate worker",
    why: "The API enqueues a job in PostgreSQL (FOR UPDATE SKIP LOCKED) and waits briefly for the result. The worker owns the paid, slow, unreliable call: it limits request rate, deduplicates repeated requests and can restart without touching the API. Push notifications use the same pattern (transactional outbox).",
  },
  {
    title: "Local PIN lock with optional biometrics",
    why: "The PIN is never stored or sent: the device keeps a random salt and a PBKDF2-HMAC-SHA256 hash in secure storage, locks after five wrong attempts and re-locks after two minutes in the background. Biometrics only unlock this local lock; they are not a server login.",
  },
  {
    title: "One session per device and phone-approved admin sign-in",
    why: "Each device gets its own refresh session, so one lost phone can be revoked without logging everyone out. The admin panel can sign in with a code that the owner approves in the mobile app.",
  },
];

// Місця для скріншотів: імена файлів лежать у src/assets/toolsnap/.
export const adminShots = [
  { file: "admin-01-overview.png", alt: "Admin panel overview: counters for tools, open check-outs, overdue items and inventory value", caption: "Overview: tools, open check-outs, overdue items, inventory value and a block of items that need attention." },
  { file: "admin-09-company-stats.png", alt: "Company statistics: active employees, check-outs and returns in a period, average holding time, open debts and a daily trend", caption: "Company statistics for a chosen period: activity, average holding time, open debts and daily trend." },
  { file: "admin-10-employee-stats.png", alt: "Employee statistics table with check-outs, returns, overdue items, average time and debt", caption: "Per-employee statistics: check-outs, returns, overdue items, average holding time, debt." },
  { file: "admin-11-fleet-stats.png", alt: "Fleet overview: equipment units, fuel this month, expiring documents and service due soon", caption: "Fleet overview: units, fuel spend, expiring documents, service due soon." },
  { file: "admin-02-tools.png", alt: "Tool register with serial numbers, models, statuses and who holds each tool", caption: "Tool register: model, status, availability and who currently holds each tool." },
  { file: "admin-03-assignments.png", alt: "List of check-outs and returns with state and return deadline", caption: "Check-outs and returns: state, employee, deadline." },
  { file: "admin-04-photo-sessions.png", alt: "List of capture sessions with employee, tool and coordinates", caption: "Capture sessions: every take and return with employee, item, coordinates and time." },
  { file: "admin-05-locations-map.png", alt: "Map with tool storage locations and a table of sites and warehouses", caption: "Locations on a map, used for the server-side distance check." },
  { file: "admin-06-overdue-report.png", alt: "Report of overdue check-outs grouped by employee", caption: "Overdue report grouped by employee." },
  { file: "admin-07-vehicles.png", alt: "Vehicle list with plates, status and driver", caption: "Fleet module: vehicles with status, assignment and driver." },
  { file: "admin-08-import.png", alt: "Excel import page with a five-step flow", caption: "Excel import for tools, locations, workers and vehicles." },
];

export const mobileShots = [
  { file: "mobile-01-home.png", alt: "Mobile app home screen with two actions: take a tool and return a tool", caption: "Home: take or return a tool." },
  { file: "mobile-02-my-tools.png", alt: "My tools screen with the total value of tools in hand and a list", caption: "My tools: what the worker holds now, with a tab for transfers." },
  { file: "mobile-03-take-capture.png", alt: "Take tool screen with a camera button and a disabled recognize button", caption: "Take a tool: photograph it, then recognize it or pick it manually." },
  { file: "mobile-04-photo-required.png", alt: "Return screen with a message that a photo must be taken first", caption: "A photo is required before the action can continue." },
  { file: "mobile-05-map.png", alt: "Map with markers of tool storage locations", caption: "Map of locations." },
  { file: "mobile-06-vehicles.png", alt: "Fleet screen with a vehicle and actions: refuel, report damage, transfer, return", caption: "Fleet: refuelling, damage report, transfer and return of a vehicle." },
  { file: "mobile-07-history.png", alt: "History of actions with takes, returns and transfers and their statuses", caption: "History of takes, returns and transfers with their statuses." },
  { file: "mobile-10-profile.png", alt: "Profile screen with role, theme, language and quick sign-in settings", caption: "Profile: role, theme, language (Ukrainian or English), PIN change." },
  { file: "mobile-08-pin-lock.png", alt: "PIN code lock screen with a numeric keypad", caption: "Local PIN lock that opens the app." },
  { file: "mobile-09-notifications.png", alt: "Notifications list with two incoming transfer requests", caption: "Notifications: incoming transfer requests." },
];

export const status = {
  works: [
    "Taking, returning and transferring tools with photos, location and timestamp",
    "Photo recognition through Gemini with a review queue for mismatches",
    "Damage reports, overdue-return report, tool valuations",
    "Fleet module: vehicles, trailers, fuel logs, maintenance, documents",
    "Roles with per-company data isolation covered by integration tests",
    "Local PIN lock, offline queue and encrypted local database on Android",
    "Admin panel in Ukrainian and English, Excel import",
  ],
  inProgress: [
    "Push delivery through FCM: the outbox and sender are implemented, but delivery to a physical device is still being verified",
  ],
};
