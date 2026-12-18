// Дані сторінки ToolSnap. Кожен пункт перевірено в коді репозиторіїв ToolSnap (див. звіт).

const GITHUB_PROFILE = "https://github.com/DavydShmyhelskyi";

export const repos = [
  {
    name: "ToolSnap.Server",
    url: `${GITHUB_PROFILE}/ToolSnap.Server`,
    what: "ASP.NET Core API, background workers (detection, notifications), PostgreSQL migrations, Docker Compose, integration tests and CI.",
  },
  {
    name: "ToolSnap.AdminReact",
    url: `${GITHUB_PROFILE}/ToolSnap.AdminReact`,
    what: "Web admin panel: React, react-admin and MUI, Ukrainian and English UI, unit tests.",
  },
  {
    name: "ToolSnap.Flutter",
    url: `${GITHUB_PROFILE}/ToolSnap.Flutter`,
    what: "Mobile app for workers: camera, geolocation, local PIN lock, offline queue, push notifications.",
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
      ["Maps and files", "Leaflet 1.9 with react-leaflet 5; Excel import in the browser (xlsx)"],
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
  { file: "admin-01-overview.png", alt: "Admin panel overview page with statistics and the attention block", caption: "Overview: current statistics and a block with actions that need attention." },
  { file: "admin-02-tools.png", alt: "List of tools in the admin panel with filters", caption: "Tool register with filters by type, brand and status." },
  { file: "admin-03-assignments.png", alt: "History of tool take and return records", caption: "History of who took and returned which tool, and when." },
  { file: "admin-04-attention.png", alt: "Attention flags of different severity with review buttons", caption: "Attention flags (location, recognition, time gap) waiting for an administrator's review." },
  { file: "admin-05-photo-session.png", alt: "Photo session with uploaded photos and recognized tools", caption: "A photo session: the photos taken by a worker and what Gemini recognized on them." },
  { file: "admin-06-locations-map.png", alt: "Map with tool storage locations", caption: "Locations on a map, used for the server-side distance check." },
  { file: "admin-07-overdue-report.png", alt: "Report of tools that were not returned on time", caption: "Report of tools that are overdue for return." },
  { file: "admin-08-vehicles.png", alt: "Vehicle list with plates and statuses", caption: "Fleet module: vehicles with their status and assignments." },
  { file: "admin-09-import.png", alt: "Excel import page with a preview of rows", caption: "Importing data from an Excel file with a row-by-row preview." },
];

export const mobileShots = [
  { file: "mobile-01-home.png", alt: "Mobile app home screen with main actions", caption: "Home screen: take, return, transfer and vehicles." },
  { file: "mobile-02-my-tools.png", alt: "List of tools currently held by the worker", caption: "My tools: what is currently on the worker's hands." },
  { file: "mobile-03-take-capture.png", alt: "Camera screen while taking photos of a tool", caption: "Taking a tool: photo capture with a quality check." },
  { file: "mobile-04-confirm-detection.png", alt: "Screen that confirms the recognized tool", caption: "Confirming the tool recognized by Gemini before the action is saved." },
  { file: "mobile-05-return.png", alt: "Return tool screen with a location and photos", caption: "Returning a tool to a location with photo evidence." },
  { file: "mobile-06-damage-report.png", alt: "Damage report form with photos", caption: "Reporting damage with photos and a description." },
  { file: "mobile-07-map.png", alt: "Map with locations and the device position", caption: "Map of locations and the current position." },
  { file: "mobile-08-pin-lock.png", alt: "PIN entry screen with a biometric button", caption: "Local PIN lock with biometric unlock." },
  { file: "mobile-09-offline-queue.png", alt: "Queue of actions waiting to be sent", caption: "Actions made without a connection wait in a queue and are sent later." },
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
