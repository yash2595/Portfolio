import type { Metadata } from "next";
import Link from "next/link";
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

const DETAIL: Record<string, { role: string; story: string[] }> = {
  mylat: {
    role: "Built and led end to end",
    story: [
      "MyLAT is a Level Assessment Test platform: a candidate pays the fee, books a batch and slot, takes one 60-minute, 100-question test, and immediately receives a verified Level 1–5 result with a QR-verifiable certificate. Placement matching then happens by level, so employers see proof instead of claims.",
      "I built and led the platform on a PHP 8.2 / MySQL modular stack — exam engine with a server-side timer and autosave, instant scoring, certificate generation, and the admin flows behind batches and results. It has handled 1,000+ users live.",
    ],
  },
  hrms: {
    role: "Built end to end — backend, frontend, desktop companion",
    story: [
      "E2V Workforce is the employee workflow tracking platform running live at hrms.e2vllp.com for Employment Express Verband LLP. Five role portals — Admin, Manager, Team Leader, HR and Employee — share one system for onboarding, attendance, tasks, leave, overtime and monthly work reports.",
      "Tracking is tied strictly to clock-in and clock-out through an Electron desktop companion paired to the same machine. There are no screenshots — only keyboard/mouse idle with a retroactive five-minute rule. Office-hours geofencing, WFH approvals, biometric attendance import and Google Drive document sync are all part of the live system, built on Laravel, React and MySQL.",
    ],
  },
  saarthi: {
    role: "My main personal project — concept, brain, product",
    story: [
      "Saarthi is a universal Hinglish voice-first AI companion: it greets you, speaks the way people actually talk, and narrates two-way what it understood, what it is doing, and what it verified. Everything is white-box and visible on screen — no silent actions, no fake confirmations.",
      "Under the hood it is a model-first AI brain with multi-agent orchestration, RAG knowledge, confirmation-gated actions, consent-gated memory and honest fallbacks, built with security, authentication and end-to-end testing from day one. The MantraSetu deployment shows Saarthi guiding users inside a real product.",
    ],
  },
  "shopping-plugin-ai": {
    role: "Built end to end — the project Saarthi grew out of",
    story: [
      "Shopping Plugin AI is a Hinglish voice shopping assistant: ask out loud, and it searches, compares products across stores, and explains prices, specifications and reviews like a friend standing next to you in the shop.",
      "It combines a FastAPI/PostgreSQL backend with an Electron desktop app and a Chrome extension, with grounded product data — it only says what it can verify. This is the foundation Saarthi later grew from into a universal companion.",
    ],
  },
  "dam-ai-guardian": {
    role: "Full-stack build, deployed live",
    story: [
      "DAM AI Guardian is a dam safety monitoring application with a real-time dashboard: incoming sensor data is tracked continuously, levels and alerts are visualised live, and operators get a single clear view of dam health.",
      "Built with React, Node.js, Express and MongoDB, with a REST API behind a login-protected dashboard, deployed on Vercel and open to try from the live link.",
    ],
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
            <div className="rv"><Pill>The story</Pill></div>
            {d?.story.map((para) => <p key={para.slice(0, 24)} className="rv text-lg leading-relaxed text-ink/75">{para}</p>)}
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
