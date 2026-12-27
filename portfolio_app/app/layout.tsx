import type { Metadata } from "next";
import "./globals.css";
import { Shell } from "@/components/site";

export const metadata: Metadata = {
  title: "Yash Mishra — AI + Full-Stack Developer",
  description: "Portfolio of Yash Mishra, AI + full-stack developer. Built and led MyLAT (1,000+ users) and the E2V Workforce HRMS; now building Vaani AI, a Hinglish voice companion. Laravel, React, PHP, MySQL, Electron, LLMs and RAG.",
  openGraph: { title: "Yash Mishra — AI + Full-Stack Developer", description: "Live platforms with real users: MyLAT and HRMS. Now building Vaani AI, a Hinglish voice companion. Laravel · React · PHP · MySQL · LLMs.", type: "website" },
  twitter: { card: "summary", title: "Yash Mishra — AI + Full-Stack Developer", description: "Live platforms with real users: MyLAT and HRMS. Now building Vaani AI, a Hinglish voice companion. Laravel · React · PHP · MySQL · LLMs." },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body><Shell>{children}</Shell></body>
    </html>
  );
}
