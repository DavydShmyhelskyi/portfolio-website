// Дані головної сторінки та досвіду.
// Скіли взято зі старої версії сайту; нічого нового не додано.

export const hardSkills = [
  {
    area: "Back-end",
    items: ["C# / .NET", "ASP.NET Core", "Entity Framework Core", "REST API", "SQL (PostgreSQL, SQL Server, T-SQL)"],
  },
  {
    area: "Front-end",
    items: ["React", "Blazor"],
  },
  {
    area: "Mobile",
    items: ["Flutter (ToolSnap)"],
  },
  {
    area: "Tools",
    items: ["Git", "Docker", "Postman", "AI assistants for debugging and code analysis"],
  },
];

export const softSkills = [
  "Attention to detail",
  "Problem solving",
  "Clear communication",
  "Teamwork",
  "Diligence",
  "Fast learning of new technologies",
];

export const languages = [
  ["Ukrainian", "Native"],
  ["English", "Upper-Intermediate"],
  ["Polish", "Elementary"],
];

// Інші публічні роботи з GitHub. Описи складено лише за кодом і README репозиторіїв.
export const otherProjects = [
  {
    name: "FoodHub",
    kind: "Flutter",
    url: "https://github.com/DavydShmyhelskyi/food_hub_app",
    text: "Recipe search app: Firebase sign-in, favourites synced through Firestore, profile photo from camera or gallery, light and dark themes, Ukrainian, English and Polish UI. Riverpod, go_router, TheMealDB API.",
  },
  {
    name: "Travelship",
    kind: "ASP.NET Core",
    url: "https://github.com/DavydShmyhelskyi/Travelship",
    text: "Web API for a small social network for planning trips: countries, cities, places, travels, followers and feedback. Controllers, DTOs, FluentValidation validators and error factories in a layered solution.",
  },
];

// Напрями роботи в IT-Enterprise (продукт MASTER). Факти лише з тексту, затвердженого Давидом:
// без назв клієнтів, баз даних, внутрішніх кодів, годин, імен колег. Кожна картка — окремий елемент масиву.
export const cases = [
  {
    id: "sowing-planning",
    title: "Sowing planning (MASTER: Agro)",
    context: "Farms plan crops field by field and compare the plan with what was actually done.",
    did: "Plan and fact scenarios; a plan-vs-fact comparison with highlighted deviations; a hierarchical report of resource expenses by field; a configurable import of fact data from documents into work and resource records, with batch inserts and a processing queue.",
    tech: ["C#", "T-SQL", "SQL Server"],
  },
  {
    id: "grain-elevator",
    title: "Grain elevator",
    context: "An elevator receives, dries, stores and ships grain, and every step has to be documented together with quality data.",
    did: "New documents for changing a crop's class and for laboratory-analysis cards based on stock; an act for destroying waste; printed grain-quality certificates and lab cards; a grain movement report by harvest year; a quantity-and-quality book built on top of the trial balance; a review of outdated reports and menu items.",
    tech: ["C#", "T-SQL", "SQL Server"],
  },
  {
    id: "fleet-management",
    title: "Fleet management",
    context: "Companies track vehicles, drivers, fuel and mileage through waybills.",
    did: "A custom waybill screen where works and multi-fuel consumption are entered in one grid; a fuel write-off document that imports a telematics (CAN) report from Excel; FIFO pricing and posting; automatic waybill generation from the write-off act, with protection against deleting linked documents.",
    tech: ["C#", "T-SQL", "SQL Server"],
  },
  // TODO(Давид): підтвердити, чи показувати (картка «у роботі»)
  {
    id: "logistics",
    title: "Logistics (in progress)",
    context: "Transport requests have to reach the right logistician depending on the type of transport and cargo.",
    did: "Currently building directories for cargo types, logistician-to-transport-type mapping and priorities, plus new fields in request and route-task documents and the screens for them.",
    tech: ["C#", "T-SQL", "SQL Server"],
  },
  {
    id: "reporting",
    title: "Statutory and tax reporting",
    context: "Ukrainian businesses file statistical and tax reports in strictly defined formats.",
    did: "Updated State Statistics forms (4-sg, 24-sg, 24, 36), including a mode by territorial community code (KATOTTG); built the XML of a single-tax declaration (group 4) that validates against the schema and imports into M.E.Doc without errors; worked on the XML export of related tax calculations.",
    tech: ["C#", "T-SQL", "SQL Server", "XML/XSD"],
  },
  // TODO(Давид): підтвердити, чи показувати
  {
    id: "customs",
    title: "Customs-service integration",
    context: "MASTER exchanges data with the systems of the State Customs Service.",
    did: "A directory of customs-code violation articles with a rich-text view, and storage for goods that were rejected during validation so they can be reviewed later.",
    tech: ["C#", "T-SQL", "SQL Server"],
  },
  {
    id: "instructions",
    title: "In-product video instructions (MASTER: Agro)",
    context: "Users and analysts need training material inside the product.",
    did: "A video and text instructions page generated from a table of links, grouped by module and section, searchable, responsive and opening full screen from a button in the system; an analyst refreshes it with one button.",
    tech: ["C#", "HTML/CSS"],
  },
];

// Рекомендаційний лист (оригінал українською, у public/). Цитата — переклад останнього абзацу листа.
export const recommendation = {
  quote:
    "I recommend Davyd without reservation as a developer who can be trusted not only with individual tasks, but also with independent work on an entire functional module.",
  author: "Yurii Stanishchuk",
  role: "Team Lead, AS-DEV, IT-Enterprise",
  date: "December 2026",
  file: "recommendation-it-enterprise.pdf",
};

export const howIWork = [
  "Large rename migration: moved a module's C# code and database metadata to a new naming scheme using mapping tables, without touching names that were not in the mapping.",
  "Performance and compatibility: batch inserts instead of row-by-row, code that stays compatible with .NET Framework 4.6.",
  "Debugging from stack traces and generated SQL, down to the exact cursor or relation that fails.",
  "AI assistants for research, code analysis and checklists; the code and decisions stay mine and are reviewed by the team.",
];
