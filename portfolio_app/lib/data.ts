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

export type Project = { slug: string; title: string; tag: string; kind: "exam" | "chat" | "chart" | "grid"; hue: number; what: string; points: string[]; stack: string[]; live?: string; code?: string; shot?: string };

export const PROJECTS: Project[] = [
  {
    slug: "mylat", title: "MyLAT", tag: "Live product · Ed-tech · 1,000+ users", kind: "exam", hue: 222, live: "https://mylatindia.com/", shot: MYLAT_SHOT,
    what: "Level Assessment Test platform I built and led. A student pays the fee, books a batch slot, takes one 60-minute, 100-question test, and instantly gets a verified Level 1–5 with a QR-verifiable certificate — then placement matching by level.",
    points: ["1,000+ users handled on the live platform", "100-question timed exam, server-side timer and autosave", "Instant level result with QR-verifiable certificate"],
    stack: ["PHP 8.2", "MySQL", "Modular Architecture", "QR Certificates"],
  },
  {
    slug: "hrms", title: "HRMS · E2V Workforce", tag: "Live product · Enterprise HRMS", kind: "grid", hue: 160, live: "https://hrms.e2vllp.com/", shot: HRMS_SHOT,
    what: "Employee workflow tracking platform running live for a real company. Five role portals — Admin, Manager, Team Leader, HR and Employee — with a desktop companion that tracks work only between clock-in and clock-out. No screenshots, ever.",
    points: ["Geofenced login and clock-in inside office hours, WFH approvals", "Retroactive idle tracking, overtime approvals, monthly TCR reports", "Onboarding with document upload, policy acknowledgement, Drive sync"],
    stack: ["Laravel", "React", "Electron", "MySQL"],
  },
  {
    slug: "saarthi", title: "Saarthi · MantraSetu", tag: "AI product · Hinglish voice companion", kind: "chat", hue: 24, live: "https://saarthi-mantrasetu.vercel.app/", shot: SAARTHI_SHOT,
    what: "My main personal project: a Hinglish voice-first AI companion that talks the way people actually talk. It greets you, narrates what it understood, what it is doing and what it verified — everything white-box, visible on screen.",
    points: ["Model-first AI brain with multi-agent orchestration and RAG", "Confirmation-gated actions — never claims done without proof", "Built with security, auth and end-to-end testing from day one"],
    stack: ["Python", "LLMs", "RAG", "Multi-Agent", "Voice AI"],
  },
  {
    slug: "shopping-plugin-ai", title: "Shopping Plugin AI", tag: "AI product · Voice shopping", kind: "chat", hue: 280, code: "https://github.com/yash2595/Shopping-plugin-ai", shot: SHOPPING_SHOT,
    what: "The project Saarthi grew out of: a voice shopping assistant that understands Hinglish, compares products across stores, and explains prices, specs and reviews out loud — like a friend standing next to you in the shop.",
    points: ["Hinglish voice search and product comparison", "Price, specification and review explanation", "Electron desktop app with a Chrome extension"],
    stack: ["FastAPI", "PostgreSQL", "Electron", "Chrome Extension"],
  },
  {
    slug: "dam-ai-guardian", title: "DAM AI Guardian", tag: "Live project · Monitoring", kind: "chart", hue: 188, live: "https://dam-ai-guardian-sx3t.vercel.app/login", code: "https://github.com/yash2595/dam-ai-guardian", shot: DAM_SHOT,
    what: "Full-stack dam safety monitoring app. A real-time dashboard tracks incoming data continuously and raises alerts, deployed on Vercel with a login-protected dashboard.",
    points: ["Real-time dashboard and alerting", "REST API with MongoDB storage"],
    stack: ["React", "Node.js", "Express", "MongoDB"],
  },
];

// start/end are months since Nov 2024 (used to draw the timeline). Axis runs to Dec 2026 (JOURNEY_SPAN).
export const JOURNEY_SPAN = 26;
export const JOURNEY_NOW = 25.9; // ~27 Dec 2026
export type Job = { org: string; via?: string; role: string; when: string; status: "ongoing" | "done"; start: number; end: number; points: string[]; stack: string[] };
export const JOURNEY: Job[] = [
  { org: "HRMS + MyLAT", role: "Full-Stack Developer — live platforms", when: "2026 – Present", status: "ongoing", start: 20, end: JOURNEY_NOW, points: ["Built and led MyLAT, a level assessment platform now used by 1,000+ users", "Built the E2V Workforce HRMS end to end — Laravel, React and an Electron desktop companion, live on its own domain", "Own everything from database design to deployment and real-user support"], stack: ["Laravel", "React", "PHP", "MySQL", "Electron"] },
  { org: "Internboot", role: "Full Stack Intern", when: "19 Aug 2026 – Present", status: "ongoing", start: 21.6, end: JOURNEY_NOW, points: ["Working on full-stack web development tasks as part of the Internboot internship programme"], stack: ["React", "Node.js", "MongoDB"] },
  { org: "MantraSetu", role: "Backend / AI Intern", when: "Jul 2026 – 3 Oct 2026", status: "done", start: 20, end: 23.07, points: ["Built REST APIs with Node.js and Express", "Designed MongoDB schemas for a conversational AI navigation product"], stack: ["Node.js", "Express", "MongoDB"] },
  { org: "AWS Generative AI", via: "AICTE EduSkills", role: "Virtual Intern", when: "Jan – Mar 2026", status: "done", start: 14, end: 17, points: ["10-week programme on generative AI with AWS", "Deployed 3+ cloud-based AI applications using S3 and Lambda"], stack: ["AWS S3", "Lambda", "GenAI"] },
  { org: "Vault of Codes", role: "Web Development Intern", when: "Nov – Dec 2024", status: "done", start: 0, end: 2, points: ["Built responsive React apps and RESTful APIs", "Integrated MongoDB and MySQL to cut query response time"], stack: ["React", "Node.js", "MySQL"] },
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
  { t: "AI-powered products", b: ["LLM chat, voice and guidance flows", "RAG and multi-agent workflows"], s: ["Python", "LLMs", "RAG"] },
  { t: "Full-stack applications", b: ["REST APIs with validation", "Schema design and indexing"], s: ["Laravel", "Node.js", "MySQL"] },
  { t: "SaaS & business portals", b: ["Auth, dashboards, admin panels", "Role-based access, deployed live"], s: ["React", "Laravel", "Electron"] },
  { t: "Landing pages", b: ["Fast, responsive layouts", "Motion that serves the story"], s: ["Next.js", "GSAP", "Tailwind"] },
];

export const FACTS: [string, string][] = [["Based in", "Ghaziabad, India (IST)"], ["Right now", "Building live platforms — MyLAT & HRMS"], ["Focus", "AI + Full-Stack"], ["Education", "B.Tech CSE, IMS · 2023–2027"]];

export const ACHIEVE = [
  { n: 1000, suffix: "+", dec: 0, title: "Users on MyLAT", d: "Real students assessed and certified on the platform I built and led.", icon: "🎓" },
  { n: 900, suffix: "+", dec: 0, title: "SNU Hackathon finalist", d: "Reached the finals out of 900+ competing teams.", icon: "🏆" },
  { n: 200, suffix: "+", dec: 0, title: "GDG events led", d: "Led Google Developer Group events with 200+ attendees.", icon: "🎤" },
];

export const EDU = { degree: "B.Tech, Computer Science & Engineering", school: "IMS Engineering College, Ghaziabad · 2023–2027", cgpa: "8.0", subjects: ["DSA", "OOP", "DBMS", "SQL", "Java"] };

export const WHY = [
  ["Frontend to database, one person", "I build the React interface, the Laravel or Node API, and the MySQL or MongoDB layer behind it — and ship the whole thing."],
  ["Live products, real users", "MyLAT has assessed 1,000+ users and the HRMS runs a real company's daily workflow. Not demos — production."],
  ["AI that actually ships", "LLM, RAG and voice features wired into real products, like the Saarthi Hinglish companion."],
  ["Tested before it ships", "End-to-end testing, exact-number verification, and honest status — done, partial, or not verified."],
];

export const STEPS = [
  { t: "Understand", d: "Start with the goal, the users and the constraints, so the right thing gets built.", tags: ["Requirements", "User flows"] },
  { t: "Design", d: "Plan the data model and API contracts first, then the screens that sit on top.", tags: ["Schema design", "REST APIs"] },
  { t: "Build", d: "React frontends, Laravel or Node backends, Electron companions, and AI features through LLMs.", tags: ["React", "Laravel", "LLMs"] },
  { t: "Ship & improve", d: "Deploy, test end to end with real users, then iterate on real feedback.", tags: ["Deployment", "Testing", "Support"] },
];

export const FAQ = [
  ["What do you build?", "AI + full-stack products: web platforms, business portals, desktop companions and LLM-powered features — taken from idea to live, with real users."],
  ["What is your tech stack?", "React and Next.js on the frontend; Laravel, Core PHP, Node.js and Express with MySQL, MongoDB or PostgreSQL on the backend; Python, LLMs and RAG for AI; Electron for desktop."],
  ["Have you shipped anything live?", "Yes. MyLAT (1,000+ users) and the E2V Workforce HRMS are both live in production, and DAM AI Guardian is deployed and open to try. Links are in the Work section."],
  ["What is the best way to reach you?", "Email or WhatsApp is fastest. The contact section has the form, a Gmail compose button and my phone number."],
  ["Where are you based?", "Ghaziabad, India, on IST (UTC+5:30). Happy to work remote or relocate for the right opportunity."],
];
