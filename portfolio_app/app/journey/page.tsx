import type { Metadata } from "next";
import { PageHero, Pill, CtaBand } from "@/components/site";
import { Journey } from "@/components/work";
import { ProcessTrack } from "@/components/more";

export const metadata: Metadata = { title: "Journey — Yash Mishra", description: "From internships to leading live platforms: Yash Mishra's journey building MyLAT, HRMS and Vaani AI." };

export default function JourneyPage() {
  return (
    <main>
      <PageHero kicker="Journey" title="Internships to" accent="live platforms." sub="From my first web development internship to leading live platforms with real users. Each stop shows what I actually built there, the stack I used, and what it taught me. Newest first." />
      <section className="mx-auto max-w-5xl px-6 pb-24"><Journey /></section>
      <section className="relative overflow-hidden bg-deep px-6 py-20 text-white">
        <div className="blob -right-20 top-10 h-96 w-96 bg-brand" style={{ opacity: 0.3 }} />
        <div className="relative mx-auto max-w-6xl">
          <div className="rv mb-4"><Pill dark>How I work</Pill></div>
          <h2 className="rv mb-12 max-w-2xl text-4xl font-extrabold leading-tight md:text-5xl">From idea to <span className="text-shine">live product.</span></h2>
          <div className="overflow-x-auto pb-4"><ProcessTrack /></div>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
