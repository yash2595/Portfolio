"use client";
import { useEffect, useRef, useState } from "react";
import Link from "@/components/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { P, NAV, METRICS, PROJECTS, SERVICES } from "@/lib/data";
import { Progress, Cursor, CountUp, Words } from "@/components/fx";

gsap.registerPlugin(ScrollTrigger);

export const Pill = ({ children, dark }: { children: React.ReactNode; dark?: boolean }) => (
  <span className={`inline-block rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest ${dark ? "border-white/20 bg-white/5 text-white" : "border-ink/15 bg-white"}`}>{children}</span>
);

export function Header() {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <>
      <header className="fixed left-1/2 top-4 z-50 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-white/60 bg-white/70 p-2 shadow-[0_8px_30px_rgba(12,17,29,.10)] backdrop-blur-xl md:flex">
        <Link href="/" className="px-4 text-sm font-extrabold">YM</Link>
        {NAV.map(([l, h]) => (
          <Link key={h} href={h} aria-current={active(h) ? "page" : undefined} className={`rounded-full px-4 py-2 text-sm font-medium transition ${active(h) ? "bg-ink text-white" : "hover:bg-ink hover:text-white"}`}>{l}</Link>
        ))}
        <a href={P.resume} className="rounded-full bg-brand px-4 py-2 text-sm font-bold text-white transition hover:bg-ink">Resume</a>
      </header>
      <div className="fixed left-4 top-4 z-[55] md:hidden">
        <Link href="/" className="flex h-11 items-center rounded-full bg-white/85 px-4 text-sm font-extrabold shadow backdrop-blur">YM</Link>
      </div>
      <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className="fixed right-4 top-4 z-[55] flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full bg-white/85 shadow backdrop-blur md:hidden">
        <span className={`h-0.5 w-5 bg-ink transition ${open ? "translate-y-2 rotate-45" : ""}`} />
        <span className={`h-0.5 w-5 bg-ink transition ${open ? "opacity-0" : ""}`} />
        <span className={`h-0.5 w-5 bg-ink transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
      </button>
      <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-black/90 text-3xl font-extrabold text-white backdrop-blur-lg transition-opacity duration-300 md:hidden ${open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}>
        {NAV.map(([l, h]) => <Link key={h} href={h} onClick={() => setOpen(false)} className={active(h) ? "text-sky-300" : ""}>{l}</Link>)}
        <a href={P.resume} onClick={() => setOpen(false)} className="rounded-full bg-brand px-6 py-3 text-lg">Resume ↓</a>
      </div>
      <nav aria-label="Pages" className="fixed inset-x-3 bottom-3 z-[55] flex items-center justify-between rounded-full border border-white/60 bg-white/85 p-1.5 shadow-[0_12px_40px_rgba(12,17,29,.18)] backdrop-blur-xl md:hidden">
        {NAV.map(([l, h]) => (
          <Link key={h} href={h} aria-current={active(h) ? "page" : undefined} className={`rounded-full px-2.5 py-2 text-[11px] font-bold transition ${active(h) ? "bg-ink text-white" : "text-ink/70"}`}>{l}</Link>
        ))}
      </nav>
    </>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-white px-6 pb-24 pt-10 md:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 text-sm text-ink/60 md:flex-row">
        <p className="font-bold text-ink">YM · {P.name}</p>
        <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {NAV.map(([l, h]) => <Link key={h} href={h} className="transition hover:text-brand">{l}</Link>)}
          <a href={P.resume} className="transition hover:text-brand">Resume</a>
        </nav>
        <div className="flex gap-5 font-bold">
          <a href={P.github} target="_blank" rel="noopener noreferrer" className="transition hover:text-brand">GitHub ↗</a>
          <a href={P.linkedin} target="_blank" rel="noopener noreferrer" className="transition hover:text-brand">LinkedIn ↗</a>
        </div>
      </div>
      <p className="mt-6 text-center font-mono text-[11px] text-ink/35">© {new Date().getFullYear()} {P.name} · {P.roleA} &amp; {P.roleB} · Ghaziabad, India</p>
    </footer>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".rv").forEach((el) =>
        gsap.from(el, { y: 44, opacity: 0, duration: 0.85, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } })
      );
    }, root);
    const t = setTimeout(() => ScrollTrigger.refresh(), 500);
    return () => { clearTimeout(t); ctx.revert(); };
  }, []);
  return (
    <div ref={root}>
      <Progress /><Cursor /><Header />
      {children}
      <Footer />
    </div>
  );
}

export function PageHero({ kicker, title, accent, sub, dark }: { kicker: string; title: string; accent: string; sub: string; dark?: boolean }) {
  return (
    <section className={`relative overflow-hidden px-6 pb-16 pt-32 md:pt-40 ${dark ? "bg-deep text-white" : ""}`}>
      <div className="blob -right-24 -top-24 h-96 w-96 bg-sky-300" style={{ opacity: dark ? 0.35 : 0.6 }} />
      <div className="blob -left-24 bottom-0 h-72 w-72 bg-violet-300" style={{ opacity: dark ? 0.3 : 0.55, animationDelay: "-5s" }} />
      <div className="relative mx-auto max-w-6xl">
        <div className="rv mb-5"><Pill dark={dark}>{kicker}</Pill></div>
        <h1 className="rv max-w-3xl text-[clamp(2.4rem,7vw,4.6rem)] font-extrabold leading-[1.02] tracking-tight">{title} <span className="text-shine">{accent}</span></h1>
        <p className={`rv mt-5 max-w-2xl text-lg leading-relaxed ${dark ? "text-white/70" : "text-ink/70"}`}>{sub}</p>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {METRICS.map(([n, label, disp]) => (
          <div key={label} className="rv rounded-3xl border border-ink/10 bg-white p-6 shadow-[0_14px_40px_rgba(12,17,29,.06)] transition hover:-translate-y-1 hover:border-brand/40">
            <div className="text-4xl font-extrabold text-brand md:text-5xl"><CountUp to={n} suffix={disp.includes("+") ? "+" : ""} /></div>
            <p className="mt-2 text-sm font-bold leading-snug text-ink/70">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function FeaturedWork() {
  return (
    <section className="relative overflow-hidden bg-deep py-20 text-white">
      <div className="blob -right-20 top-10 h-96 w-96 bg-brand" style={{ opacity: 0.35 }} />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="rv mb-4"><Pill dark>Selected work</Pill></div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><h2 className="rv max-w-xl text-4xl font-extrabold leading-tight md:text-5xl">Products people can <span className="text-shine">actually use.</span></h2><p className="rv mt-4 max-w-xl leading-relaxed text-white/65">Every project below is real and reachable — live platforms with real users, shown with real screenshots. Open a case study for the problem, my role, how I built it, the architecture, and the result.</p></div>
          <Link href="/work" className="rv rounded-full bg-white px-6 py-3 text-sm font-bold text-ink transition hover:bg-brand hover:text-white">All projects →</Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Link key={p.slug} href={`/work/${p.slug}`} className={`rv group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:border-white/30 ${i === 0 ? "md:col-span-2 lg:col-span-1" : ""}`}>
              <div className="relative h-48 overflow-hidden bg-[#0a0f1d]">
                {p.shot && <img src={p.shot} alt={`${p.title} — real screenshot`} loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />}
                <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur">{p.tag}</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-extrabold">{p.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/65">{p.what}</p><p className="mt-3 flex items-start gap-2 text-sm font-bold text-green-300"><i className="live-dot mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-400" />{p.outcome}</p>
                <div className="mt-4 flex flex-wrap gap-2">{p.stack.slice(0, 4).map((s) => <span key={s} className="rounded-md bg-white/10 px-2 py-1 font-mono text-[10px]">{s}</span>)}</div>
                <p className="mt-5 text-sm font-bold text-sky-300">View case study →</p>
              </div>
            </Link>
          ))}
          <Link href="/contact" className="rv group flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-violet-600 p-6 transition duration-300 hover:-translate-y-1.5">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-white/70">Next project</p>
              <h3 className="mt-3 text-2xl font-extrabold leading-tight">Yours could be the next one here.</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">AI product, full-stack platform, or automation — I build it end to end and ship it live.</p>
            </div>
            <p className="mt-8 text-sm font-bold">Start a conversation →</p>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function SaarthiHighlight() {
  const p = PROJECTS[3];
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="rv grid overflow-hidden rounded-[2rem] bg-deep text-white shadow-2xl lg:grid-cols-2">
        <div className="relative min-h-64">
          {p.shot && <img src={p.shot} alt="Vaani AI — Hinglish voice-first AI companion" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />}
          <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-black/55 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest backdrop-blur"><i className="live-dot h-2 w-2 rounded-full bg-green-400" />Currently building</span>
        </div>
        <div className="relative p-8 md:p-12">
          <div className="blob -right-16 -top-16 h-64 w-64 bg-orange-500" style={{ opacity: 0.3 }} />
          <div className="relative">
            <Pill dark>My main project · Startup in the making</Pill>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-4xl">Vaani AI — boliye, <span className="text-shine">Vaani karegi.</span></h2>
            <p className="mt-4 leading-relaxed text-white/70">{p.what}</p>
            <ul className="mt-6 space-y-3 text-sm text-white/85">
              {p.points.map((x) => <li key={x} className="flex gap-3"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-orange-500/25 text-[11px] text-orange-300">✓</span>{x}</li>)}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/work/shopping-plugin-ai" className="rounded-full bg-white px-6 py-3 text-sm font-bold text-ink transition hover:bg-brand hover:text-white">Vaani AI case study →</Link>
              {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-6 py-3 text-sm font-bold transition hover:bg-white/10">View on GitHub ↗</a>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesGrid() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="rv mb-4"><Pill>What I do</Pill></div>
      <h2 className="rv max-w-2xl text-4xl font-extrabold leading-tight md:text-5xl">One person, <span className="text-shine">whole product.</span></h2>
      <p className="rv mt-4 max-w-2xl leading-relaxed text-ink/65">Database design, APIs, interfaces, AI features, desktop companions and deployment — I own the full path of a product, so nothing falls between teams and every layer is built to fit the next.</p>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, i) => (
          <div key={s.t} className="rv group rounded-3xl border border-ink/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_50px_rgba(0,85,255,.12)]">
            <span className="font-mono text-xs font-extrabold text-brand">0{i + 1}</span>
            <h3 className="mt-3 text-lg font-extrabold">{s.t}</h3>
            <ul className="mt-4 space-y-2 text-sm text-ink/70">{s.b.map((b) => <li key={b}>• {b}</li>)}</ul>
            <div className="mt-5 flex flex-wrap gap-2">{s.s.map((t) => <span key={t} className="rounded-md bg-brand/10 px-2 py-1 font-mono text-[11px] text-brand">{t}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-deep px-6 py-20 text-center text-white">
      <div className="blob left-1/4 top-0 h-80 w-80 bg-brand" style={{ opacity: 0.4 }} />
      <div className="blob bottom-0 right-1/4 h-72 w-72 bg-violet-600" style={{ opacity: 0.35, animationDelay: "-6s" }} />
      <div className="relative mx-auto max-w-3xl">
        <h2 className="rv text-4xl font-extrabold leading-tight md:text-5xl"><Words text="Have something" /> <Words text="to build?" cls="text-shine" /></h2>
        <p className="rv mx-auto mt-4 max-w-xl text-white/70">Hiring for an AI or full-stack role, or have a product idea? I read every message and reply myself.</p>
        <div className="rv mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-ink transition hover:bg-brand hover:text-white">Get in touch →</Link>
          <a href={P.resume} className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-bold transition hover:bg-white/10">Download resume ↓</a>
        </div>
      </div>
    </section>
  );
}
