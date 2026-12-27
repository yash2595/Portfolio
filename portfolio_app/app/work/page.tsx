import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/site";
import { ProjectStack } from "@/components/work";
import { Particles } from "@/components/fx";

export const metadata: Metadata = { title: "Work — Yash Mishra", description: "Live products built and led by Yash Mishra: MyLAT, E2V Workforce HRMS, Saarthi, Shopping Plugin AI and DAM AI Guardian. Real screenshots, real users." };

export default function WorkPage() {
  return (
    <main>
      <PageHero dark kicker="Work · 5 projects" title="Products people can" accent="actually use." sub="Five products, each with a real screenshot and a full case study: the problem, what I built, how I built it, the architecture, the complete tech stack, and the result. MyLAT and the HRMS are live in production right now." />
      <section className="relative bg-deep pb-24 text-white">
        <div className="absolute inset-0 overflow-hidden"><Particles /><div className="blob -right-20 top-20 h-96 w-96 bg-brand" /><div className="blob -left-20 bottom-10 h-80 w-80 bg-violet-600" style={{ animationDelay: "-6s" }} /></div>
        <div className="relative mx-auto max-w-6xl px-6"><ProjectStack /></div>
      </section>
      <CtaBand />
    </main>
  );
}
