"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { P, HERO, ROLES, FACTS } from "@/lib/data";
import Link from "@/components/link";
import { Stats, FeaturedWork, SaarthiHighlight, ServicesGrid, CtaBand, Pill } from "@/components/site";
import { Magnetic, Scramble, Marquee } from "@/components/fx";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MASK = "radial-gradient(circle var(--reveal-radius) at var(--reveal-x) var(--reveal-y), black 100%, transparent 100%)";
const FADE = "[mask-image:linear-gradient(to_bottom,#000_60%,transparent_92%)]";
const TECH = ["Laravel", "React", "PHP", "MySQL", "Node.js", "Electron", "Python", "LLMs", "RAG", "Voice AI", "AWS", "Next.js"];


function Layer({ src, filter, style }: { src: string; filter: string; style?: React.CSSProperties }) {
  return (
    <div className="absolute inset-0" style={style}>
      <div className={`absolute right-0 top-0 h-full w-full md:w-[62%] ${FADE}`}>
        <img src={src} alt="" className="h-full w-full object-cover object-[68%_top] md:object-top" style={{ filter }} />
      </div>
    </div>
  );
}

export default function GlassHero() {
  const root = useRef<HTMLElement>(null);
  const hero = useRef<HTMLElement>(null);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);

  useEffect(() => {
    const el = hero.current!;
    const s = { x: el.clientWidth * 0.68, y: el.clientHeight * 0.35, tx: 0, ty: 0, r: 0, tr: 150 };
    s.tx = s.x; s.ty = s.y;
    const tick = () => {
      s.x += (s.tx - s.x) * 0.14; s.y += (s.ty - s.y) * 0.14; s.r += (s.tr - s.r) * 0.12;
      el.style.setProperty("--reveal-x", s.x + "px");
      el.style.setProperty("--reveal-y", s.y + "px");
      el.style.setProperty("--reveal-radius", Math.max(s.r, 0.5) + "px");
    };
    const to = (cx: number, cy: number) => { const b = el.getBoundingClientRect(); s.tx = cx - b.left; s.ty = cy - b.top; s.tr = 170; };
    const pm = (e: PointerEvent) => to(e.clientX, e.clientY);
    const tm = (e: TouchEvent) => to(e.touches[0].clientX, e.touches[0].clientY);
    const off = () => { s.tr = 0; };
    el.addEventListener("pointermove", pm, { passive: true });
    el.addEventListener("touchmove", tm, { passive: true });
    el.addEventListener("pointerleave", off);
    el.addEventListener("touchend", off);
    gsap.ticker.add(tick);
    const pulse = gsap.delayedCall(1.2, off);
    return () => {
      pulse.kill(); gsap.ticker.remove(tick);
      el.removeEventListener("pointermove", pm); el.removeEventListener("touchmove", tm);
      el.removeEventListener("pointerleave", off); el.removeEventListener("touchend", off);
    };
  }, []);

  useGSAP(() => {
    gsap.from(".hl", { yPercent: 110, duration: 0.9, ease: "power4.out", stagger: 0.08, delay: 0.1 });
    gsap.from(".hero-fade", { y: 24, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.06, delay: 0.25 });
    gsap.utils.toArray<HTMLElement>(".rv").forEach((el) =>
      gsap.from(el, { y: 60, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } })
    );
    gsap.to(".hero-blob", { yPercent: 25, ease: "none", scrollTrigger: { trigger: "#sec-hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.utils.toArray<HTMLElement>(".split").forEach((el) =>
      gsap.from(el.querySelectorAll(".wd"), { yPercent: 115, rotate: 4, duration: 0.9, ease: "power4.out", stagger: 0.07, scrollTrigger: { trigger: el, start: "top 85%", once: true } })
    );
    gsap.delayedCall(0.6, () => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    const sk = { v: 0 }, setSkew = gsap.quickSetter(".marquee", "skewX", "deg");
    ScrollTrigger.create({ onUpdate: (self) => { const v = gsap.utils.clamp(-6, 6, self.getVelocity() / -250); if (Math.abs(v) > Math.abs(sk.v)) { sk.v = v; gsap.to(sk, { v: 0, duration: 0.8, ease: "power3", overwrite: true, onUpdate: () => setSkew(sk.v) }); } setSkew(sk.v); } });
  }, { scope: root });


  return (
    <>
      <main ref={root}>
        {/* Hero */}
        <section id="sec-hero" ref={hero} style={{ "--reveal-radius": "0px", "--reveal-x": "68%", "--reveal-y": "35%" } as React.CSSProperties} className="relative overflow-hidden md:min-h-[100svh]">
          <div className="hero-blob absolute inset-0">
            <div className="blob -left-24 top-10 h-80 w-80 bg-sky-300" />
            <div className="blob bottom-0 left-1/3 h-72 w-72 bg-violet-300" style={{ animationDelay: "-5s" }} />
          </div>
          {/* Mobile: portrait is its own top block, text sits on a solid white panel below it — nothing is lost over the photo.
              Desktop: same full-bleed portrait design as before, with a soft left scrim. */}
          <div className="relative h-[52svh] min-h-[380px] md:absolute md:inset-0 md:h-auto md:min-h-0">
            <Layer src={HERO.base} filter={HERO.baseFilter} />
            <Layer src={HERO.reveal} filter={HERO.revealFilter} style={{ maskImage: MASK, WebkitMaskImage: MASK }} />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent md:hidden" />
          </div>
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-white/85 via-white/35 via-45% to-transparent to-65% md:block" />
          <div className="relative z-10 mx-auto -mt-10 flex w-full max-w-[100vw] flex-col rounded-t-[2rem] bg-white px-5 pb-12 pt-8 shadow-[0_-18px_50px_rgba(12,17,29,.12)] md:mt-0 md:min-h-[100svh] md:justify-center md:rounded-none md:bg-transparent md:px-14 md:pb-0 md:pt-0 md:shadow-none">
            <p className="hero-fade mb-5 flex max-w-[92vw] items-start gap-2 font-mono text-[11px] font-bold uppercase leading-relaxed tracking-widest text-brand md:items-center md:text-xs"><i className="live-dot mt-1 h-2 w-2 shrink-0 rounded-full bg-green-500 md:mt-0" /><span>{P.roleA} &amp; {P.roleB} · Live products, real users</span></p>
            <h1 className="max-w-full text-[clamp(2.55rem,11.5vw,6.8rem)] font-extrabold leading-[0.98] tracking-tight ">
              {["Building", "Beyond"].map((w) => <span key={w} className="block overflow-hidden pb-2"><span className="hl block">{w}</span></span>)}
              <span className="block overflow-hidden pb-2"><span className="hl text-shine block">Possible.</span></span>
            </h1>
            <p className="hero-fade mt-6 flex min-h-8 w-fit max-w-full items-center rounded-full bg-brand/10 px-3 py-1.5 font-mono text-base font-bold text-ink md:bg-transparent md:px-0 md:py-0 md:text-xl"><span className="text-brand">&gt;&nbsp;</span><Scramble words={ROLES} /></p>
            <p className="hero-fade mt-4 max-w-[36ch] text-base font-medium leading-relaxed text-ink/85 md:max-w-sm md:font-normal md:text-ink/70">I'm Yash Mishra. I design, build and lead complete products — MyLAT, an assessment platform used by 1,000+ people, an enterprise HRMS running a real company, and Saarthi, a Hinglish voice AI companion. Database to interface to AI to deployment: I ship the whole thing, live.</p>
            <div className="hero-fade mt-8 flex flex-wrap gap-3">
              <Magnetic><Link href="/work" className="block rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition hover:bg-brand">See my work</Link></Magnetic>
              <Magnetic><Link href="/contact" className="block rounded-full border border-ink/20 bg-white/70 px-6 py-3 text-sm font-bold backdrop-blur">Get in touch</Link></Magnetic>
              {P.resume && <Magnetic><a href={P.resume} download className="block rounded-full border border-ink/20 bg-white/70 px-6 py-3 text-sm font-bold backdrop-blur">Resume ↓</a></Magnetic>}
            </div>
          </div>
        </section>

        <div className="bg-ink py-5 text-white"><Marquee items={TECH} /></div>
        <Stats />
        <FeaturedWork />
        <SaarthiHighlight />
        <ServicesGrid />

        {/* About preview */}
        <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
          <div className="rv relative aspect-[4/5] overflow-hidden rounded-3xl bg-slate-100 shadow-[0_20px_60px_rgba(12,17,29,.15)]">
            <img src={HERO.reveal} alt="Yash Mishra" className="h-full w-full origin-top scale-110 object-cover object-top" />
          </div>
          <div className="space-y-6">
            <div className="rv"><Pill>About me</Pill></div>
            <h2 className="rv text-4xl font-extrabold leading-tight md:text-5xl">Clean code on both sides of the <span className="text-shine">API</span>.</h2>
            <p className="rv leading-relaxed text-ink/70">I'm a B.Tech Computer Engineering student at IMS Engineering College, Ghaziabad (2023–2027), working as an AI + full-stack developer. While studying, I built and led two production platforms — MyLAT for 1,000+ users and an HRMS a real company runs on — and I'm building Saarthi, a Hinglish voice AI companion. I design the database, build the API and the interface, wire in the AI, deploy it, and support the real users on it.</p>
            <div className="rv grid grid-cols-2 gap-3">
              {FACTS.map(([k, v]) => (
                <div key={k} className="rounded-2xl border border-ink/10 bg-white p-4 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink/40">{k}</div>
                  <div className="mt-1 font-extrabold leading-snug">{v}</div>
                </div>
              ))}
            </div>
            <div className="rv flex flex-wrap gap-3">
              <Link href="/about" className="rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition hover:bg-brand">More about me →</Link>
              <Link href="/journey" className="rounded-full border border-ink/20 bg-white px-6 py-3 text-sm font-bold transition hover:border-brand hover:text-brand">My journey</Link>
            </div>
          </div>
        </section>

        <CtaBand />
      </main>
    </>
  );
}
