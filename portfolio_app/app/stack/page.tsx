import type { Metadata } from "next";
import { PageHero, ServicesGrid, CtaBand } from "@/components/site";
import { TechStack } from "@/components/stack";

export const metadata: Metadata = { title: "Stack — Yash Mishra", description: "Yash Mishra's tech stack: Laravel, React, PHP, MySQL, Electron, Python, LLMs, RAG and voice AI." };

export default function StackPage() {
  return (
    <main>
      <PageHero dark kicker="Tech stack" title="Everything I" accent="build with." sub="One stack, end to end: full-stack platforms on web and desktop, with AI engineering on top. Every skill here is used in a real project on the Work page — Laravel and React in the HRMS, PHP and MySQL in MyLAT, LLMs and RAG in Saarthi." />
      <section className="relative overflow-hidden bg-deep pb-24 text-white">
        <div className="blob -left-24 top-10 h-96 w-96 bg-brand" style={{ opacity: 0.3 }} />
        <div className="relative mx-auto max-w-6xl px-6"><TechStack /></div>
      </section>
      <ServicesGrid />
      <CtaBand />
    </main>
  );
}
