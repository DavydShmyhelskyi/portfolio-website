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

// Кейси узагальнені до рівня дозволених фактів про роботу: без назв клієнтів, баз і внутрішніх кодів.
// TODO(Давид): додати конкретні деталі кожного кейсу (що саме було складним, який результат).
export const cases = [
  {
    title: "Documents",
    task: "ERP modules (Grain Elevator, Sowing Planning, Fleet Management and more) work with business documents.",
    did: "Wrote the server-side business logic for these documents.",
    tech: ["C#", ".NET Framework", "T-SQL", "SQL Server"],
  },
  {
    title: "Screen forms",
    task: "Users enter and review module data on screen forms.",
    did: "Implemented the server-side logic behind the screen forms.",
    tech: ["C#", ".NET Framework", "SQL Server"],
  },
  {
    title: "Data imports",
    task: "Data from outside has to get into the system without manual entry.",
    did: "Built data imports for the modules.",
    tech: ["C#", "T-SQL", "SQL Server"],
  },
  {
    title: "Statistical and tax reports",
    task: "Customers need statistical and tax reports.",
    did: "Implemented statistical and tax reports.",
    tech: ["T-SQL", "SQL Server", "C#"],
  },
];
