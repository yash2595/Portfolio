import type { Metadata } from "next";
import { PageHero } from "@/components/site";
import { Contact } from "@/components/contact";

export const metadata: Metadata = { title: "Contact — Yash Mishra", description: "Contact Yash Mishra for AI + full-stack roles, product collaborations and freelance projects." };

export default function ContactPage() {
  return (
    <main>
      <PageHero kicker="Contact" title="Let's build something" accent="great." sub="Hiring for an AI or full-stack role, or have a product idea? Send a message below — it lands straight in my inbox, and I reply myself." />
      <Contact />
    </main>
  );
}
