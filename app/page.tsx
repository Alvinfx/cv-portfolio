"use client";

import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { ProcessSection } from "./components/ProcessSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { ServicesSection } from "./components/ServicesSection";
import { ToolsSection } from "./components/ToolsSection";

export default function Home() {
  return (
    <div className="blueprint-grid min-h-screen text-[var(--color-ink)]">
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <ToolsSection />
        <ContactSection />
      </main>
    </div>
  );
}
