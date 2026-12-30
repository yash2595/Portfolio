import { HRMS_SHOT, SHOPPING_SHOT, MYLAT_SHOT, SAARTHI_SHOT, DAM_SHOT } from "./shots";

export const P = {
  name: "Yash Mishra",
  roleA: "AI Engineer",
  roleB: "Full-Stack Developer",
  email: "yashmishra2147@gmail.com",
  phone: "+91 73003 89702",
  resume: "/Portfolio/resume.html",
  github: "https://github.com/yash2595",
  linkedin: "https://www.linkedin.com/in/yash-mishra-dev",
};

export const HERO = {
  base: "/Portfolio/images/yash.webp",
  reveal: "/Portfolio/images/yash.webp",
  baseFilter: "grayscale(1) contrast(1.15) brightness(.98)",
  revealFilter: "saturate(1.15) contrast(1.04)",
};

export const NAV: [string, string][] = [["Home", "/"], ["Work", "/work"], ["About", "/about"], ["Journey", "/journey"], ["Stack", "/stack"], ["Contact", "/contact"]];

export const METRICS: [number, string, string][] = [[1000, "Users on MyLAT", "1,000+"], [2, "Live platforms led", "2"], [900, "Teams beaten as SNU Hackathon finalist", "900+"], [200, "Attendees at GDG events I led", "200+"]];

export const ROLES = ["AI + Full-Stack Developer", "Laravel · React · Electron", "PHP · MySQL · Node.js", "LLM · RAG · Voice AI Builder"];

export type Project = { slug: string; title: string; tag: string; kind: "exam" | "chat" | "chart" | "grid"; hue: number; what: string; outcome: string; points: string[]; stack: string[]; live?: string; code?: string; shot?: string };

export const PROJECTS: Project[] = [
  {
    slug: "mylat", title: "MyLAT", tag: "Live product · Ed-tech · 1,000+ users", kind: "exam", hue: 222, live: "https://mylatindia.com/", shot: MYLAT_SHOT,
    what: "A complete Level Assessment Test platform that I built and led from concept to live product. The flow is simple for the student and strict underneath: pay the fee, choose a batch and slot, sit one 60-minute, 100-question test, and receive a verified Level 1–5 result with a QR-verifiable certificate the moment the test ends. Employers then match candidates by proven level instead of unverified claims on a resume.",
    outcome: "1,000+ users assessed and certified on the live platform",
    points: ["End-to-end flow: fee, batch/slot booking, exam, instant result, certificate", "100-question timed exam with a server-side timer, autosave and resume safety", "Instant Level 1–5 scoring with a QR-verifiable certificate anyone can check", "Admin flows for batches, slots, results and candidate records"],
    stack: ["PHP 8.2", "MySQL", "Modular Architecture", "QR Certificates"],
  },
  {
    slug: "hrms", title: "HRMS · E2V Workforce", tag: "Live product · Enterprise HRMS", kind: "grid", hue: 160, live: "https://hrms.e2vllp.com/", shot: HRMS_SHOT,
    what: "An enterprise HRMS and employee workflow tracking platform running live for a real company on its own domain. Five role-based portals — Admin, Manager, Team Leader, HR and Employee — run the full working day in one system: onboarding, attendance, tasks, leave, overtime, approvals and monthly work reports. A paired Electron desktop companion tracks work strictly between clock-in and clock-out. There are no screenshots and no screen recording, ever — only keyboard/mouse activity.",
    outcome: "Live in production, running a real company's daily workflow",
    points: ["Five role portals with hierarchy-safe visibility and no self-approval anywhere", "Geofenced login and clock-in during office hours, with manager-approved WFH", "Retroactive idle tracking (full idle counted after 5 minutes), disconnect time bucketed honestly", "Overtime to the team leader with the logout report; monthly TCR compiled to Excel/PDF", "Onboarding with document upload, policy acknowledgement and Google Drive sync", "Biometric attendance import (easy TimePro Excel) with duplicate-safe preview"],
    stack: ["Laravel", "React", "Electron", "MySQL"],
  },
  {
    slug: "saarthi", title: "Saarthi · MantraSetu", tag: "AI product · Hinglish voice companion", kind: "chat", hue: 24, live: "https://saarthi-mantrasetu.vercel.app/", shot: SAARTHI_SHOT,
    what: "Saarthi is the Hinglish voice companion I built for MantraSetu: it greets you, speaks the way people in India actually talk, and guides users through the platform by voice — narrating what it understood and what it is doing, white-box on screen, so users always know exactly what happened.",
    outcome: "Live voice companion experience on the MantraSetu platform",
    points: ["Everyday Hinglish voice guidance, not stiff English commands", "White-box narration: what it understood, is doing, and verified", "Confirmation before anything important — never claims done without proof", "Consent-gated memory and honest fallbacks"],
    stack: ["Python", "LLMs", "RAG", "Multi-Agent", "Voice AI"],
  },
  {
    slug: "shopping-plugin-ai", title: "Vaani AI", tag: "Currently building · Hinglish voice-first AI companion", kind: "chat", hue: 280, code: "https://github.com/yash2595/Shopping-plugin-ai", shot: SHOPPING_SHOT,
    what: "Vaani AI is my main project and a startup in the making: a universal Hinglish voice-first AI companion for everyday work — not just shopping. It evolved from Shopping Plugin AI and outgrew that name. Vaani will greet you, listen the way people in India actually talk, and help across shopping, forms, reminders and calendar, bill and recharge guidance, yatra planning and email drafting as it grows — narrating two-way what it understood, what it is doing, and what it verified, white-box on screen.",
    outcome: "Currently building — a launchable product, one companion for everyday work",
    points: ["Everyday Hinglish both ways — boliye, Vaani karegi", "Shopping, forms, reminders, bills, yatra and email help in one companion", "White-box narration: samjha, kar rahi hoon, verify kar liya", "Confirmation before anything important — never claims done without proof", "Model-first AI brain, multi-agent orchestration and RAG knowledge"],
    stack: ["Python", "FastAPI", "LLMs", "RAG", "Voice AI", "Electron"],
  },
  {
    slug: "dam-ai-guardian", title: "DAM AI Guardian", tag: "Live project · Monitoring", kind: "chart", hue: 188, live: "https://dam-ai-guardian-sx3t.vercel.app/", code: "https://github.com/yash2595/dam-ai-guardian", shot: DAM_SHOT,
    what: "A full-stack dam safety monitoring application. Sensor-style data flows into a real-time dashboard that visualises water levels and system health continuously, with alert rules that flag abnormal readings early — giving operators one clear, live view instead of scattered readings.",
    outcome: "Deployed live on Vercel, open to try from the link",
    points: ["Real-time dashboard with live charts and alert rules", "REST API with MongoDB storage and a login-protected dashboard", "Clean operator view: levels, flow and sensor status at a glance"],
    stack: ["React", "Node.js", "Express", "MongoDB"],
  },
];

// start/end are months since Nov 2024 (used to draw the timeline). Axis runs to Dec 2026 (JOURNEY_SPAN).
export const JOURNEY_SPAN = 26;
export const JOURNEY_NOW = 25.9; // ~27 Dec 2026
export type Job = { org: string; via?: string; role: string; when: string; status: "ongoing" | "done"; start: number; end: number; points: string[]; stack: string[] };
export const JOURNEY: Job[] = [
  { org: "HRMS + MyLAT", role: "Full-Stack Developer (Intern to Full-Time) — live platforms", when: "2026 – Present", status: "ongoing", start: 20, end: JOURNEY_NOW, points: ["Built and led MyLAT end to end — exam engine, payments flow, QR certificates — now used by 1,000+ users", "Built the E2V Workforce HRMS end to end: Laravel API, React portals for five roles, and an Electron desktop companion, live on hrms.e2vllp.com", "Own the full lifecycle: database design, APIs, UI, deployment, and fixing real-user issues in production", "Joined as a Full Stack Developer Intern for 3 months and converted to full-time","Work directly with leadership on requirements, and ship in small, verified releases"], stack: ["Laravel", "React", "PHP", "MySQL", "Electron"] },
  { org: "Internboot", role: "Full Stack Intern", when: "19 Aug 2026 – Present", status: "ongoing", start: 21.6, end: JOURNEY_NOW, points: ["Full-stack web development in the Internboot internship programme — React interfaces backed by Node.js APIs", "Building and shipping features in a team workflow with reviews and deadlines"], stack: ["React", "Node.js", "MongoDB"] },
  { org: "MantraSetu", role: "Backend / AI Intern", when: "Jul 2026 – 3 Oct 2026", status: "done", start: 20, end: 23.07, points: ["Built REST APIs with Node.js and Express for a conversational AI product", "Designed MongoDB schemas and data models that the AI features sit on", "This is where Saarthi, my Hinglish voice companion, took shape"], stack: ["Node.js", "Express", "MongoDB"] },
  { org: "Modern Insulators Limited", role: "Data Analyst Intern", when: "01 Jun – 31 Jul 2026", status: "done", start: 19, end: 21, points: ["Analyzed production and business datasets using Python (Pandas, NumPy) to surface trends for data-driven decisions", "Built interactive dashboards and visualizations turning raw operational data into actionable insights", "Cleaned multi-source datasets with statistical and AI/ML techniques to improve accuracy and reliability"], stack: ["Python", "Pandas", "NumPy"] },
  { org: "AWS Generative AI", via: "AICTE EduSkills", role: "Virtual Intern", when: "Jan – Mar 2026", status: "done", start: 14, end: 17, points: ["10-week AWS generative AI programme through AICTE EduSkills", "Deployed 3+ cloud-based AI applications using S3 and Lambda", "Learned how AI features are hosted, scaled and kept affordable in the cloud"], stack: ["AWS S3", "Lambda", "GenAI"] },
  { org: "Vault of Codes", role: "Web Development Intern", when: "Nov – Dec 2024", status: "done", start: 0, end: 2, points: ["Built responsive React applications and the RESTful APIs behind them", "Integrated MongoDB and MySQL, and tuned queries to cut response time", "First experience shipping code that other people actually used"], stack: ["React", "Node.js", "MySQL"] },
];

export const BADGES: [string, string, string][] = [["Laravel", "8%", "12%"], ["React", "70%", "8%"], ["MySQL", "80%", "46%"], ["LLMs", "66%", "82%"], ["Python", "6%", "70%"], ["Electron", "2%", "40%"]];

export const STACK: [string, string[]][] = [
  ["Frontend", ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Responsive design"]],
  ["Backend & databases", ["Laravel", "Core PHP", "Node.js", "Express.js", "REST APIs", "MySQL", "MongoDB", "PostgreSQL"]],
  ["AI engineering", ["LLM integration", "RAG", "Multi-agent workflows", "Voice AI", "NLP", "Python", "FastAPI"]],
  ["Desktop & cloud", ["Electron", "AWS S3 & Lambda", "Vercel", "Hostinger", "GitHub Pages"]],
  ["Languages & CS", ["JavaScript", "TypeScript", "PHP", "Python", "Java", "SQL", "DSA", "OOP", "DBMS"]],
  ["Tooling", ["Git & GitHub", "Postman", "Playwright", "VS Code"]],
];

export const SERVICES = [
  { t: "AI-powered products", b: ["LLM chat, voice and guidance flows people enjoy using", "RAG knowledge search and multi-agent workflows", "Confirmation-gated actions with honest verification"], s: ["Python", "LLMs", "RAG", "Voice AI"] },
  { t: "Full-stack applications", b: ["REST APIs with validation, auth and clean contracts", "Database schema design, indexing and performance tuning", "Admin panels and dashboards for daily operations"], s: ["Laravel", "Node.js", "MySQL", "React"] },
  { t: "SaaS & business portals", b: ["Role-based portals — admin, manager, team, customer", "Onboarding, approvals, reports and audit trails", "Deployed live with real users, not just demos"], s: ["React", "Laravel", "Electron"] },
  { t: "Landing pages & portfolios", b: ["Fast, responsive pages that load instantly", "Motion and storytelling that serve the message", "SEO-ready, mobile-first, easy to maintain"], s: ["Next.js", "GSAP", "Tailwind"] },
];

export const FACTS: [string, string][] = [["Based in", "Ghaziabad, India (IST)"], ["Right now", "Building live platforms — MyLAT & HRMS"], ["Focus", "AI + Full-Stack"], ["Education", "B.Tech CSE, IMS · 2023–2027"]];

export const ACHIEVE = [
  { n: 1000, suffix: "+", dec: 0, title: "Users on MyLAT", d: "Real students assessed and certified on the platform I built and led.", icon: "🎓" },
  { n: 900, suffix: "+", dec: 0, title: "SNU Hackathon finalist", d: "Reached the finals out of 900+ competing teams.", icon: "🏆" },
  { n: 200, suffix: "+", dec: 0, title: "GDG events led", d: "Led Google Developer Group events with 200+ attendees.", icon: "🎤" },
];

export const EDU = { degree: "B.Tech, Computer Science & Engineering", school: "IMS Engineering College, Ghaziabad · 2023–2027", cgpa: "8.0", subjects: ["DSA", "OOP", "DBMS", "SQL", "Java"] };

export const WHY = [
  ["Frontend to database, one person", "I design the database, build the Laravel or Node API, craft the React interface, wire in the AI, and deploy the whole thing — so nothing falls between teams and every layer fits."],
  ["Live products, real users", "MyLAT has assessed 1,000+ users and the HRMS runs a real company's daily workflow on its own domain. These are production systems with real users, real data and real deadlines — not demos."],
  ["AI that actually ships", "LLM, RAG, multi-agent and voice features wired into real products — like Saarthi, my Hinglish voice companion that shows its work and never fakes a confirmation."],
  ["Tested before it ships", "End-to-end testing on the real user path, exact-number verification, and honest status reporting — done, partial, or not verified. You always know where things stand."],
];

export const STEPS = [
  { t: "Understand", d: "I start with the goal, the users and the constraints — who will use this, what success looks like, and what must never break — so the right thing gets built first time.", tags: ["Requirements", "User flows"] },
  { t: "Design", d: "Data model and API contracts first, screens second. A clean foundation means features stay easy to add months later instead of turning into rewrites.", tags: ["Schema design", "REST APIs"] },
  { t: "Build", d: "React frontends, Laravel or Node backends, Electron desktop companions, and AI features through LLMs and RAG — built in small pieces, each one working before the next begins.", tags: ["React", "Laravel", "LLMs"] },
  { t: "Ship & improve", d: "Deploy to a real domain, test the full user journey end to end, watch real users, and iterate on their feedback. Shipping is the start, not the finish.", tags: ["Deployment", "Testing", "Support"] },
];

export const FAQ = [
  ["What do you build?", "AI + full-stack products taken from idea to live: web platforms, business portals with role-based access, desktop companions, and LLM-powered features like voice assistants and RAG search. MyLAT and the E2V Workforce HRMS are both in production with real users today."],
  ["What is your tech stack?", "React and Next.js on the frontend; Laravel, Core PHP, Node.js and Express with MySQL, MongoDB or PostgreSQL on the backend; Python, LLMs and RAG for AI; Electron for desktop."],
  ["Have you shipped anything live?", "Yes — that is the core of my work. MyLAT (1,000+ users, QR-verifiable certificates) and the E2V Workforce HRMS (five role portals, desktop tracking companion) are live in production, Saarthi is live on MantraSetu, Vaani AI is in active development, and DAM AI Guardian is open to try. Every project on the Work page links to the real product."],
  ["What is the best way to reach you?", "Email or WhatsApp is fastest. The contact section has the form, a Gmail compose button and my phone number."],
  ["Where are you based?", "Ghaziabad, India (IST, UTC+5:30), studying B.Tech Computer Engineering at IMS Engineering College (2023–2027). I work well remotely and I am happy to relocate for the right opportunity."],
];
