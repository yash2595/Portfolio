import type { Metadata } from "next";
import Link from "@/components/link";
import { PageHero, Pill, Stats, CtaBand } from "@/components/site";
import { Beyond, Faq } from "@/components/more";
import { HERO, FACTS } from "@/lib/data";

export const metadata: Metadata = { title: "About — Yash Mishra", description: "AI + full-stack developer from Ghaziabad. B.Tech CSE at IMS Engineering College (2023–2027). Builder of MyLAT and HRMS; now building Vaani AI." };

export default function AboutPage() {
  return (
    <main>
      <PageHero kicker="About me" title="Clean code on both sides of the" accent="API." sub="I'm Yash Mishra, an AI + full-stack developer from Ghaziabad. I design the database, build the API and the interface, wire in the AI, deploy it, and support the real users on it — MyLAT for 1,000+ people, an HRMS a company runs on, and Saarthi, my Hinglish voice companion." />
      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 md:grid-cols-2 md:items-center">
        <div className="rv relative aspect-[4/5] overflow-hidden rounded-3xl bg-slate-100 shadow-[0_20px_60px_rgba(12,17,29,.15)]">
          <img src={HERO.reveal} alt="Yash Mishra" className="h-full w-full origin-top scale-110 object-cover object-top" />
        </div>
        <div className="space-y-6">
          <div className="rv"><Pill>Who I am</Pill></div>
          <p className="rv text-lg leading-relaxed text-ink/75">I'm a B.Tech Computer Engineering student at IMS Engineering College, Ghaziabad (2023–2027). While studying, I built and led two live platforms — <b>MyLAT</b>, a level assessment test used by 1,000+ people, and the <b>E2V Workforce HRMS</b>, which runs a real company's daily workflow.</p>
          <p className="rv leading-relaxed text-ink/70">My main personal project is <b>Saarthi</b>, a Hinglish voice-first AI companion that talks the way people actually talk, narrates what it understood and verified, and never claims something is done without proof. That honesty-first approach is how I build everything: exact numbers, end-to-end testing on the real user path, and clear status — done, partial, or not verified.</p>
          <p className="rv leading-relaxed text-ink/70">What I bring to a team is ownership. I have taken products from a blank page to a live domain with real users, worked directly with leadership on requirements, and fixed production issues under real deadlines. I am looking for AI and full-stack opportunities where that end-to-end ownership matters.</p>
          <div className="rv grid grid-cols-2 gap-3">
            {FACTS.map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-ink/10 bg-white p-4 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md">
                <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink/40">{k}</div>
                <div className="mt-1 font-extrabold leading-snug">{v}</div>
              </div>
            ))}
          </div>
          <div className="rv flex flex-wrap gap-3">
            <Link href="/work" className="rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition hover:bg-brand">See my work →</Link>
            <Link href="/journey" className="rounded-full border border-ink/20 bg-white px-6 py-3 text-sm font-bold transition hover:border-brand hover:text-brand">My journey</Link>
          </div>
        </div>
      </section>
      <Stats />
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rv mb-4"><Pill>Proof, not promises</Pill></div>
        <h2 className="rv mb-12 max-w-2xl text-4xl font-extrabold leading-tight md:text-5xl">Numbers from <span className="text-shine">real work.</span></h2>
        <Beyond />
      </section>
      <section className="mx-auto max-w-3xl px-6 py-20">
        <div className="rv mb-4"><Pill>FAQ</Pill></div>
        <h2 className="rv mb-10 text-4xl font-extrabold leading-tight md:text-5xl">Quick <span className="text-shine">answers.</span></h2>
        <Faq />
      </section>
      <CtaBand />
    </main>
  );
}
