// ─────────────────────────────────────────────────────────────────────────────
// All site content lives here. Edit this file to update the portfolio —
// no need to touch the components.
// ─────────────────────────────────────────────────────────────────────────────

export const PROFILE = {
  name: "Palanivel Palanisamy",
  firstName: "Palanivel",
  role: "Software Developer",
  location: "Chennai, Tamil Nadu",
  timezone: "Asia/Kolkata",
  tzLabel: "IST · UTC+5:30",
  email: "velumsd2109@gmail.com",
  phone: "+91 63829 72009",
  phoneHref: "tel:+916382972009",
  linkedin: "https://www.linkedin.com/in/palanivelp",
  github: "https://github.com/palanivel-p",
  // The CV in /public. Its Word source is resume/Palanivel-Palanisamy-Resume.docx (see README).
  // Set to "" to hide the "Download CV" buttons.
  resume: "/Palanivel-Palanisamy-Resume.pdf",
  // Shows an "Open to opportunities" badge in the hero when true.
  openToWork: false,
};

export const NAV = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "about", label: "About" },
];

export const STATS = [
  { value: "3.5", suffix: "+", label: "Years building production SaaS" },
  { value: "7", suffix: "", label: "SaaS product lines worked on" },
  { value: "4", suffix: "+", label: "Payment gateways integrated" },
  { value: "3", suffix: "", label: "Client platforms on my APIs — React, Android, Flutter" },
];

export const MARQUEE = [
  "PHP", "Laravel", "TypeScript", "React.js", "Next.js", "NestJS", "MySQL", "PostgreSQL", "Supabase", "Redis",
  "REST APIs", "Webhooks", "Laravel Queue", "Supervisor", "WhatsApp Cloud API",
  "Razorpay", "M-Pesa", "Pesapal", "CC Avenue", "Apple Wallet", "Google Wallet",
  "Grubtech", "Talabat", "Noon", "React Native", "Expo", "Tailwind CSS", "OPcache",
  "Vercel", "Git", "Claude Code",
];

// `flow` drives the animated diagram on each card: an array of columns,
// each column an array of node labels (keep labels ≤ 13 characters).
// `core` is the index of the column to highlight.
// `links` (optional) adds buttons under the card, such as a live demo and the source code; the first is the main one.
export const PROJECTS = [
  {
    title: "Multi-tenant POS SaaS",
    meta: "Connective Links · 2024 — now",
    summary:
      "One platform, many businesses. A point-of-sale SaaS serving multiple clients from a single codebase, with centralized configuration for every tenant.",
    points: [
      "Multi-tenant architecture on a lightweight, custom PHP MVC framework",
      "3+ payment gateways, plus WhatsApp order notifications and OTP",
      "Offline synchronization support for uninterrupted billing",
    ],
    tags: ["Core PHP", "MVC", "MySQL", "Redis", "WhatsApp Cloud API", "Razorpay"],
    flow: [["Restaurant", "Retail", "Salon"], ["Tenant config"], ["PHP MVC core"], ["Payments", "WhatsApp", "Offline sync"]],
    captions: ["tenants", "config", "core", "services"],
    core: 2,
  },
  {
    title: "Third-party integration middleware",
    meta: "API integrations · Connective Links",
    summary:
      "A middleware platform for third-party integrations. Outside applications connect to our application through it, and the API requests and responses between them are managed in one place.",
    points: [
      "One middleware layer between our application and any third-party application",
      "API requests and responses for every connected application managed from a single platform",
      "Built with Laravel and Core PHP, with Redis-backed queues for background processing",
    ],
    tags: ["Laravel", "Core PHP", "Redis", "Queues", "Middleware", "API integration"],
    flow: [["3rd-party A", "3rd-party B", "3rd-party C"], ["Middleware"], ["Redis queue"], ["Our app"]],
    captions: ["third parties", "api layer", "queue", "application"],
    core: 1,
  },
  {
    title: "AI Resume Matcher",
    meta: "Personal project · Live demo",
    summary:
      "Scores a résumé against up to five job posts, shows the missing skills and the evidence for each requirement, and can reword chosen lines in the job’s language. The résumé is analysed in the visitor’s own browser, and the site costs $0 to run.",
    points: [
      "Sentence-embedding model (all-MiniLM-L6-v2) running in the browser with Transformers.js, in a Web Worker",
      "Skill-dictionary matching plus meaning-based evidence for every job requirement",
      "Optional AI rewrites through the Groq API: strict JSON schema, checked with zod, daily rate limits",
    ],
    tags: ["Next.js", "React", "TypeScript", "Transformers.js", "Groq API", "Vercel"],
    flow: [["Résumé", "Job post"], ["pdf.js"], ["MiniLM model"], ["Match score", "Skill gaps", "AI rewrites"]],
    captions: ["inputs", "read", "in-browser ai", "report"],
    core: 2,
    links: [
      { label: "Live demo", href: "https://palanivel-resume-matcher.vercel.app" },
      { label: "Source code", href: "https://github.com/palanivel-p/resume-matcher" },
    ],
  },
  {
    title: "Grubtech, Talabat & Noon integrations",
    meta: "Aggregator sync · Connective Links",
    summary:
      "Orders from Grubtech, Talabat and Noon land in the POS in real time, with menus and order status kept in step across platforms.",
    points: [
      "REST APIs and webhooks for real-time order synchronization",
      "Menu updates and order-status management across all three platforms",
      "Retry logic and error handling on Laravel Queue + Redis",
    ],
    tags: ["Laravel", "REST API", "Webhooks", "Laravel Queue", "Redis"],
    flow: [["Grubtech", "Talabat", "Noon"], ["Webhooks"], ["Redis queue"], ["Orders", "Menu updates", "Order status"]],
    captions: ["platforms", "ingest", "queue + retry", "pos"],
    core: 2,
  },
  {
    title: "Feedback management platform",
    meta: "Laravel · Background processing",
    summary:
      "A configurable feedback system: businesses build questionnaires from reusable templates, and responses are processed in the background and pushed to other systems.",
    points: [
      "Multi-template questionnaires — emoji ratings, text, phone, checkbox, radio, multi-select",
      "Redis-powered Laravel Queue, Supervisor and cron jobs for background work",
      "Webhook and REST / Open API integrations",
    ],
    tags: ["Laravel", "Redis", "Supervisor", "Cron", "Open API"],
    flow: [["Emoji rating", "Multi-select", "Text input"], ["Templates"], ["Laravel Queue"], ["Webhooks", "Open API"]],
    captions: ["questions", "templates", "workers", "outputs"],
    core: 2,
  },
  {
    title: "Restaurant billing & POS",
    meta: "Admin · POS · Customer web app",
    summary:
      "End-to-end restaurant software: an admin back office, a POS for the counter, and a mobile web app where customers pre-order and pay.",
    points: [
      "Products, inventory, purchases, CRM, expenses and reports",
      "Invoice and Excel generation, order notifications, pre-order booking",
      "CC Avenue payments in the mobile customer web app",
    ],
    tags: ["PHP", "Laravel", "MySQL", "JavaScript", "AJAX", "Bootstrap"],
    flow: [["Admin", "POS", "Customer app"], ["Billing core"], ["Invoices", "Excel reports", "CC Avenue"]],
    captions: ["clients", "core", "outputs"],
    core: 1,
  },
];

export const MORE_WORK = [
  {
    icon: "code",
    title: "In-house PHP framework",
    text:
      "A lightweight MVC framework with routing, a service layer, middleware and a query builder — plus CLI tools for migrations, tenant management, background tasks and deployment.",
    tags: ["PHP", "MVC", "CLI"],
  },
  {
    icon: "wallet",
    title: "Apple & Google Wallet passes",
    text:
      "Dynamic Apple Wallet and Google Wallet pass generation, built with multi-client support on the same platform.",
    tags: ["Apple Wallet", "Google Wallet", "PHP"],
  },
  {
    icon: "layers",
    title: "Client apps at GB Tech",
    text:
      "ERP & inventory, charity donations, cargo tracking and a job-consultancy portal — each with admin panels, payments and reporting.",
    tags: ["PHP", "MySQL", "AJAX", "CC Avenue", "Dompdf"],
  },
];

export const EXPERIENCE = [
  {
    role: "Software Developer",
    company: "Connective Links Technology",
    period: "Sep 2024 — Present",
    location: "Chennai",
    // false hides the "Current role" badge and the "Currently" tile in About (kept hidden on purpose, as on the
    // old site). The period still says "Present".
    current: false,
    points: [
      "Develop and maintain enterprise multi-tenant POS SaaS applications using Laravel and Core PHP.",
      "Build and maintain secure REST APIs consumed by React.js, Android and Flutter applications.",
      "Integrate payment gateways (Razorpay, M-Pesa, Pesapal), Apple Wallet, Google Wallet and WhatsApp Cloud API for order notifications, e-bills and OTP verification.",
      "Implement queue-based background processing with Laravel Queue, Redis and Supervisor for webhooks, notifications and scheduled tasks.",
      "Integrate Grubtech, Talabat and Noon with the POS via REST APIs and webhooks, with real-time order sync, menu and order-status updates, and retry mechanisms.",
      "Build a middleware platform in Laravel and Core PHP with Redis queues that connects third-party applications to our application and manages their API requests and responses.",
      "Optimize MySQL queries, API response times and app performance with OPcache and APCu caching.",
      "Work across Restaurant POS, CRM, Kiosk, Retail, Gym, Salon and Laundry SaaS products.",
    ],
    stack: ["Laravel", "Core PHP", "MySQL", "Redis", "React.js"],
  },
  {
    role: "Junior Web Developer",
    company: "GB Tech Corp",
    period: "Jan 2023 — Aug 2024",
    location: "Chennai",
    current: false,
    points: [
      "Developed ERP, cargo management, charity management, job consultancy and project management web applications.",
      "Built responsive, mobile-first interfaces using PHP, MySQL, JavaScript, AJAX and Bootstrap.",
      "Developed CRUD modules, authentication systems and database-driven features.",
      "Integrated CC Avenue payments, Dompdf invoice / receipt generation and Excel report exports.",
      "Wrote and optimized SQL queries, fixed production bugs and maintained deployed applications.",
      "Worked with cross-functional teams to gather requirements and support production deployments.",
    ],
    stack: ["PHP", "MySQL", "JavaScript", "AJAX", "Bootstrap"],
  },
];

export const SKILLS = [
  { group: "Languages", items: ["PHP", "JavaScript", "TypeScript", "SQL", "HTML5", "CSS3"] },
  { group: "Frameworks & libraries", items: ["Laravel", "Core PHP (MVC)", "React.js", "Next.js", "NestJS", "React Native", "Expo", "Tailwind CSS", "Bootstrap", "jQuery", "AJAX"] },
  { group: "Database & caching", items: ["MySQL", "PostgreSQL", "Supabase", "Redis", "OPcache", "APCu"] },
  { group: "Backend & architecture", items: ["REST APIs", "Webhooks", "Laravel Queue", "Cron jobs", "Supervisor", "Multi-tenant SaaS", "MVC", "Integration middleware"] },
  { group: "Integrations", items: ["Razorpay", "CC Avenue", "M-Pesa", "Pesapal", "WhatsApp Cloud API", "Apple Wallet", "Google Wallet", "Grubtech", "Talabat", "Noon"] },
  { group: "Tools & platforms", items: ["Git", "GitHub", "GitLab", "Vercel", "Postman", "VS Code", "Claude Code", "PhpStorm", "Laragon", "XAMPP", "cPanel", "Plesk", "FileZilla", "AI tools"] },
];

export const INDUSTRIES = ["Restaurant POS", "CRM", "Kiosk", "Retail", "Gym", "Salon", "Laundry"];

export const FOCUS = [
  { title: "Performance", text: "Query tuning, OPcache & APCu, fast API responses." },
  { title: "Clean architecture", text: "MVC, service layers, queues — structure that scales." },
  { title: "Maintainability", text: "Production-ready code the next developer can own." },
];

export const EDUCATION = {
  degree: "B.E. Computer Science Engineering",
  school: "Arasu Engineering College, Kumbakonam",
  years: "2018 — 2022",
};

// Decorative lines for the animated "live log" in the hero.
export const LOG_LINES = [
  { kind: "POST", tone: "http", msg: "/webhooks/talabat", status: "200", ms: "42ms" },
  { kind: "QUEUE", tone: "queue", msg: "SyncAggregatorOrder", status: "queued" },
  { kind: "JOB", tone: "job", msg: "SyncAggregatorOrder", status: "done", ms: "118ms" },
  { kind: "WA", tone: "wa", msg: "order.confirmed → customer", status: "sent" },
  { kind: "POST", tone: "http", msg: "/api/v1/payments/mpesa/callback", status: "200", ms: "87ms" },
  { kind: "PASS", tone: "job", msg: "wallet.pass.updated · apple", status: "ok" },
  { kind: "GET", tone: "http", msg: "/api/v1/menu?tenant=…", status: "200", ms: "12ms" },
  { kind: "CRON", tone: "queue", msg: "reports:daily-sales", status: "done" },
  { kind: "POST", tone: "http", msg: "/webhooks/grubtech", status: "200", ms: "39ms" },
  { kind: "JOB", tone: "job", msg: "SendEBill", status: "done", ms: "64ms" },
  { kind: "POST", tone: "http", msg: "/api/v1/orders", status: "201", ms: "54ms" },
  { kind: "RETRY", tone: "warn", msg: "SyncAggregatorOrder #2", status: "ok" },
  { kind: "WA", tone: "wa", msg: "otp.verify → +91 ••••", status: "sent" },
];
