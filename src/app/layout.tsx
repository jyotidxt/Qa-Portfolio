import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { AuroraBackground } from "@/components/canvas/AuroraBackground";

export const metadata: Metadata = {
  title: "Jyoti — Quality Analyst + Full Stack + AI Engineer (2026)",
  description: "Production 3D portfolio of Jyoti — Quality Analyst, Full Stack Developer, and AI Engineer available for 2026 internships.",
  keywords: ["QA Engineer", "Playwright", "Full Stack Developer", "AI Engineer", "Next.js", "React 19", "Three.js", "Jyoti Portfolio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#050816] text-[#F8FAFC] antialiased selection:bg-purple-500/30 selection:text-cyan-300">
        <SmoothScroll>
          <AuroraBackground />
          <CursorGlow />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
