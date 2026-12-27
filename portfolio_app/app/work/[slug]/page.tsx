import type { Metadata } from "next";
import Link from "@/components/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/data";
import { Pill, CtaBand } from "@/components/site";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  return p ? { title: `${p.title} — Yash Mishra`, description: p.what } : {};
}

const DETAIL: Record<string, { role: string; problem: string; story: string[]; how: string[]; arch: [string, string][]; decisions: string[]; impact: string }> = {
  mylat: {
    role: "Built and led end to end — product, backend, exam engine, deployment",
    problem: "Employers cannot trust skill claims on a resume, and candidates have no simple, credible way to prove their level. A fair, timed, verifiable assessment solves both sides — but only if the exam is strict, the result is instant, and the certificate can be checked by anyone.",
    story: [
      "MyLAT is a Level Assessment Test platform with one clear flow: a candidate pays the fee, books a batch and slot, takes a single 60-minute, 100-question test, and immediately receives a verified Level 1–5 result with a QR-verifiable certificate. Placement matching then happens by level, so employers see proof instead of claims.",
      "I built and led the platform on a PHP 8.2 / MySQL modular stack — the exam engine with a server-side timer and autosave, instant scoring, certificate generation with QR verification, and the admin flows behind batches, slots and results. Every part was designed for real exam-day pressure: no lost answers, no disputed timers, no manual result work.",
    ],
    how: [
      "I designed the candidate journey first — fee, batch and slot, exam, instant result, certificate — then built each module around it so the flow never breaks between steps.",
      "The exam engine was the hard part: a server-side timer that cannot be tampered with from the browser, autosave on every answer, and instant scoring the moment the test ends. Admin screens for batches, slots and results sit behind the same system, so operations never need manual spreadsheets.",
    ],
    arch: [
      ["Frontend", "Candidate-facing web flow for registration, slot booking, the timed exam and instant results, designed to stay simple under exam-day pressure."],
      ["Backend", "PHP 8.2 modular application — exam engine, scoring, certificate generation and admin modules separated so each can evolve independently."],
      ["Database", "MySQL holding candidates, batches, slots, questions, answers, results and certificates, with the server as the source of truth for time and score."],
      ["Verification", "QR-coded certificates that any employer can scan to confirm a candidate's verified level."],
      ["Deployment", "Live in production at mylatindia.com, handling real candidates in real batches."],
    ],
    decisions: [
      "Server-side timer and autosave, so a dropped connection never eats a candidate's answers or time",
      "Modular PHP architecture — exam, payments flow, certificates and admin evolve independently",
      "QR-verifiable certificates, so any employer can confirm a result in seconds",
      "Instant scoring: the level is known the moment the test ends, no waiting, no follow-up calls",
    ],
    impact: "1,000+ users have been assessed and certified on the live platform at mylatindia.com.",
  },
  hrms: {
    role: "Built end to end — Laravel backend, React portals, Electron companion, deployment",
    problem: "A growing company was running attendance, tasks, leave and work reports across scattered tools and spreadsheets. Management needed one trustworthy system for the whole working day — without turning employee tracking into surveillance.",
    story: [
      "E2V Workforce is the employee workflow tracking platform running live at hrms.e2vllp.com for Employment Express Verband LLP. Five role portals — Admin, Manager, Team Leader, HR and Employee — share one system for onboarding, attendance, tasks, leave, overtime and monthly work reports, with hierarchy-safe visibility and no self-approval anywhere.",
      "Tracking is tied strictly to clock-in and clock-out through an Electron desktop companion paired to the same machine. There are no screenshots — only keyboard/mouse idle with a retroactive five-minute rule, so the numbers stay honest and privacy stays intact. Office-hours geofencing, WFH approvals, biometric attendance import and Google Drive document sync are all part of the live system.",
    ],
    how: [
      "I built it layer by layer around one rule: the server is the single source of truth. The Laravel API owns every number — attendance, idle, overtime, reports — the React portals display exactly what the server says, and the Electron companion only collects activity between clock-in and clock-out.",
      "Role portals were built hierarchy-first: Admin, Manager, Team Leader, HR and Employee each see only what they should, approvals never go to yourself, and every sensitive flow (geofence, WFH, overtime, leave) has an explicit approval path. Delivery to the live server happens as verified changed-file packages so production never breaks mid-update.",
    ],
    arch: [
      ["Frontend", "React portals for five roles — Admin, Manager, Team Leader, HR, Employee — with role switching and plain-language pages a first-time user can follow."],
      ["Backend", "Laravel API handling auth, onboarding, attendance, tasks, leave, overtime, TCR reports and notifications, with hierarchy-safe authorisation on every route."],
      ["Desktop companion", "Electron app paired to the employee's own machine; tracks keyboard/mouse activity only between clock-in and clock-out, syncs intervals to the server, no screenshots."],
      ["Database", "MySQL as the single source of truth — companion and dashboard always show identical numbers, unsynced time shown as a separate labelled delta."],
      ["Integrations", "Biometric attendance import from easy TimePro Excel exports, and Google Drive sync for employee documents and policy acknowledgements."],
      ["Deployment", "Live on Hostinger at hrms.e2vllp.com with a downloadable desktop installer served from the domain."],
    ],
    decisions: [
      "Server as the single source of truth — companion and dashboard always show identical numbers",
      "No screenshots, ever: idle is measured from keyboard/mouse only, counted retroactively after 5 minutes",
      "Clock-in only from the paired machine inside the office geofence during office hours; WFH by approval",
      "Disconnect time goes to an honest named bucket — time never silently vanishes or inflates",
      "Changed-files delivery with full dependency closure, so the live server updates safely",
    ],
    impact: "Live in production on its own domain, running the company's real onboarding, attendance and reporting every working day.",
  },
  saarthi: {
    role: "My main personal project — concept, AI brain, product, testing",
    problem: "Most AI assistants speak stiff English and act silently — users cannot tell what was understood, what is happening, or whether anything actually got done. For everyday India, that breaks trust before it builds it.",
    story: [
      "Saarthi is a universal Hinglish voice-first AI companion for all kinds of everyday work. It began as Shopping Plugin AI — a shopping-only assistant — and outgrew that name. As it grows it will help with shopping, forms, reminders and calendar, bill and recharge guidance, yatra planning and email drafting, speaking the way people actually talk and narrating two-way what it understood, what it is doing, and what it verified. Everything is white-box and visible on screen — no silent actions, no fake confirmations, no claiming a message was sent or a booking was made without proof.",
      "Under the hood it is a model-first AI brain with multi-agent orchestration, RAG knowledge, confirmation-gated actions, consent-gated memory and honest fallbacks. I built it with security, authentication and end-to-end testing from day one, and I test understanding the hard way — with messy, real, everyday speech, not clean demo sentences.",
    ],
    how: [
      "I built the brain first: a model-first AI layer that understands everyday Hinglish intent and decides the action, with multi-agent orchestration breaking bigger requests into steps. Rules exist only as a labelled fallback — understanding drives action, not keyword matching.",
      "Every action passes through gates: clarification when the request is ambiguous, confirmation before anything important, and verification before claiming success. Memory is consent-gated, security and authentication were built in from the start, and I test understanding with messy real speech and large evaluation sets, not clean demo sentences.",
    ],
    arch: [
      ["Voice layer", "Hinglish speech in and out — Saarthi speaks normal everyday language and narrates what it understood, is doing, and verified."],
      ["AI brain", "Model-first intent understanding with multi-agent orchestration; emergency and clarification gates run before any action."],
      ["Knowledge", "RAG over a vector store so answers are grounded in real information, not invented."],
      ["Actions", "Confirmation-gated execution — email, calendar, forms, bookings and everyday tasks only after the user approves, with proof shown on screen."],
      ["Memory & safety", "Consent-gated memory, authentication, and honest fallbacks that say plainly when something cannot be verified."],
      ["Status", "Currently in active development — built and tested locally end to end, with live providers connected step by step and verified before any claim is made."],
    ],
    decisions: [
      "Model-first brain: the AI understands intent and drives the action; rules are only a labelled fallback",
      "Confirmation before anything important, and proof before claiming anything is done",
      "Consent-gated memory — Saarthi remembers only what the user allows",
      "Emergency and clarification gates first: when unsure, it asks instead of guessing",
    ],
    impact: "Currently building — my main project, and the one I am building towards a startup: one trusted companion for everyday work, in everyday language.",
  },
  "shopping-plugin-ai": {
    role: "Built end to end — voice layer, backend, desktop app, extension",
    problem: "Online shopping assumes fluent English and patience with filters and spec sheets. For a Hinglish speaker, comparing products across stores is slow and confusing — exactly where a voice companion helps most.",
    story: [
      "Saarthi began as Shopping Plugin AI, a Hinglish voice shopping assistant: ask out loud, and it searches, compares products across stores, and explains prices, specifications and reviews in simple spoken language — like a knowledgeable friend standing next to you in the shop.",
      "It combines a FastAPI/PostgreSQL backend with an Electron desktop app and a Chrome extension, with grounded product data throughout — it only says what it can verify. Building it taught me the core lesson behind Saarthi: people trust an assistant that shows its work.",
    ],
    how: [
      "I started from the user, not the catalogue: a Hinglish speaker asking out loud. The voice layer understands intent, the backend fetches and grounds real product data, and the assistant explains the comparison in simple spoken language.",
      "The desktop app and Chrome extension bring the assistant to where shopping already happens, while the FastAPI backend keeps product data, comparison logic and conversation state in one place.",
    ],
    arch: [
      ["Frontend", "Electron desktop app plus a Chrome extension, so help is present inside the browser while shopping."],
      ["Backend", "FastAPI service handling conversation, product search and comparison logic."],
      ["Database", "PostgreSQL for product, price and review data that answers are grounded in."],
      ["AI layer", "Hinglish intent understanding with spoken, plain-language explanations of price, specs and reviews."],
      ["Safety", "Cart and purchase actions blocked by design — the assistant advises, the human decides."],
    ],
    decisions: [
      "Grounded answers only: prices, specs and reviews come from real product data, never invented",
      "Spoken explanations first, screens second — designed for non-technical users",
      "Cart and purchase actions blocked by design; the assistant advises, the human decides",
    ],
    impact: "The foundation Saarthi later grew from — from shopping-only assistant to universal companion.",
  },
  "dam-ai-guardian": {
    role: "Full-stack build — dashboard, API, database, deployment",
    problem: "Dam safety depends on watching levels and sensor readings continuously. Scattered readings and manual checks mean abnormal patterns are spotted late, when they are expensive or dangerous.",
    story: [
      "DAM AI Guardian is a dam safety monitoring application with a real-time dashboard: incoming data is tracked continuously, water levels and alerts are visualised live, and operators get one clear view of dam health instead of raw numbers.",
      "Built with React, Node.js, Express and MongoDB, with a REST API behind a login-protected dashboard. It is deployed on Vercel and open to try from the live link — a compact example of how I build monitoring products end to end.",
    ],
    how: [
      "I built it as a classic full-stack monitoring product: a React dashboard operators can read at a glance, a Node/Express REST API serving live data, and MongoDB storing readings and alert state.",
      "Alert rules sit on top of the data stream so abnormal levels surface immediately instead of waiting for someone to open a report.",
    ],
    arch: [
      ["Frontend", "React dashboard with live charts for water level, flow and sensor status."],
      ["Backend", "Node.js + Express REST API serving readings, history and alert state."],
      ["Database", "MongoDB storing sensor-style readings and monitoring records."],
      ["Alerting", "Threshold rules that flag abnormal readings as they arrive."],
      ["Deployment", "Live on Vercel with a login-protected dashboard, open to try."],
    ],
    decisions: [
      "Live charts and alert rules over static reports, so abnormal readings surface immediately",
      "Login-protected operator dashboard with a clean REST API behind it",
      "Deployed and publicly tryable — proof over screenshots",
    ],
    impact: "Deployed live on Vercel with a working dashboard anyone can open and explore.",
  },
};

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = PROJECTS.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = PROJECTS[i];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const d = DETAIL[p.slug];
  const host = p.live ? p.live.replace(/^https?:\/\//, "").replace(/\/$/, "") : "";
  return (
    <main>
      <section className="relative overflow-hidden bg-deep px-6 pb-16 pt-32 text-white md:pt-40">
        <div className="blob -right-24 -top-24 h-96 w-96" style={{ background: `hsl(${p.hue} 85% 45%)`, opacity: 0.4 }} />
        <div className="relative mx-auto max-w-6xl">
          <Link href="/work" className="rv font-mono text-xs font-bold uppercase tracking-widest text-sky-300">← All projects</Link>
          <div className="rv mt-6 flex flex-wrap items-center gap-3">
            <span className="text-5xl font-extrabold text-white/20">{String(i + 1).padStart(2, "0")}<span className="text-xl">/{String(PROJECTS.length).padStart(2, "0")}</span></span>
            <Pill dark>{p.tag}</Pill>
          </div>
          <h1 className="rv mt-5 max-w-3xl text-[clamp(2.4rem,7vw,4.6rem)] font-extrabold leading-[1.02] tracking-tight">{p.title}</h1>
          <p className="rv mt-4 font-mono text-sm font-bold uppercase tracking-widest text-sky-300">{d?.role}</p>
          <p className="rv mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{p.what}</p>
          <p className="rv mt-5 inline-flex items-center gap-2 rounded-full border border-green-400/40 bg-green-400/10 px-4 py-2 text-sm font-bold text-green-300"><i className="live-dot h-2 w-2 shrink-0 rounded-full bg-green-400" />{p.outcome}</p>
          <div className="rv mt-8 flex flex-wrap gap-3">
            {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-6 py-3 text-sm font-bold text-ink transition hover:bg-brand hover:text-white">Visit live site ↗</a>}
            {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-6 py-3 text-sm font-bold transition hover:bg-white/10">View on GitHub ↗</a>}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="rv overflow-hidden rounded-3xl border border-ink/10 shadow-[0_30px_80px_rgba(12,17,29,.18)]">
          <div className="flex items-center gap-2 border-b border-white/10 bg-[#0a0f1d] px-4 py-2.5">
            <i className="h-2.5 w-2.5 rounded-full bg-red-400" /><i className="h-2.5 w-2.5 rounded-full bg-yellow-400" /><i className="h-2.5 w-2.5 rounded-full bg-green-400" />
            <span className="ml-3 flex-1 truncate rounded-md bg-white/10 px-3 py-1 font-mono text-[11px] text-white/60">{host || p.title}</span>
          </div>
          {p.shot && <img src={p.shot} alt={`${p.title} — real screenshot`} className="block w-full object-cover object-top" />}
        </div>
        <p className="mt-3 text-center font-mono text-[11px] text-ink/45">Real screenshot{host ? ` of ${host}` : ""}</p>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-6">
            <div className="rv"><Pill>The problem</Pill></div>
            <p className="rv text-lg leading-relaxed text-ink/75">{d?.problem}</p>
            <div className="rv pt-4"><Pill>What I built</Pill></div>
            {d?.story.map((para) => <p key={para.slice(0, 24)} className="rv text-lg leading-relaxed text-ink/75">{para}</p>)}
            <div className="rv pt-4"><Pill>How I built it</Pill></div>
            {d?.how.map((para) => <p key={para.slice(0, 24)} className="rv leading-relaxed text-ink/75">{para}</p>)}
            <div className="rv pt-4"><Pill>Architecture</Pill></div>
            <div className="space-y-3">
              {d?.arch.map(([k, v]) => (
                <div key={k} className="rv grid gap-1 rounded-2xl border border-ink/10 bg-white p-5 sm:grid-cols-[170px_1fr] sm:gap-4">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-brand">{k}</p>
                  <p className="leading-relaxed text-ink/75">{v}</p>
                </div>
              ))}
            </div>
            <div className="rv pt-4"><Pill>Key decisions</Pill></div>
            <ul className="space-y-3">
              {d?.decisions.map((x) => <li key={x} className="rv flex gap-3 leading-relaxed text-ink/75"><span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand/10 text-[11px] text-brand">✓</span>{x}</li>)}
            </ul>
            <div className="rv rounded-3xl bg-gradient-to-br from-brand to-violet-600 p-7 text-white">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-white/70">Result</p>
              <p className="mt-2 text-lg font-bold leading-relaxed">{d?.impact}</p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="rv rounded-3xl border border-ink/10 bg-white p-7">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-brand">Key features</p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink/80">
                {p.points.map((x) => <li key={x} className="flex gap-3"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand/10 text-[11px] text-brand">✓</span>{x}</li>)}
              </ul>
            </div>
            <div className="rv rounded-3xl bg-deep p-7 text-white">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-sky-300">Built with</p>
              <div className="mt-4 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="rounded-md bg-white/10 px-2.5 py-1.5 font-mono text-[11px]">{s}</span>)}</div>
              {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="mt-6 block rounded-full bg-white px-6 py-3 text-center text-sm font-bold text-ink transition hover:bg-brand hover:text-white">Open {host} ↗</a>}
            </div>
          </div>
        </div>

        <Link href={`/work/${next.slug}`} className="rv group mt-16 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-deep p-8 text-white transition hover:bg-ink md:p-10">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-sky-300">Next project</p>
            <p className="mt-2 text-3xl font-extrabold">{next.title}</p>
            <p className="mt-1 text-sm text-white/60">{next.tag}</p>
          </div>
          <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-2xl text-ink transition group-hover:translate-x-1 group-hover:bg-brand group-hover:text-white">→</span>
        </Link>
      </section>
      <CtaBand />
    </main>
  );
}
