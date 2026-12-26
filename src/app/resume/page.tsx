import React from "react";
import { Metadata } from "next";
import { ExperienceSection } from "@/components/ExperienceSection";
import { EducationSection } from "@/components/EducationSection";
import { SkillsSection } from "@/components/SkillsSection";
import { FadeIn } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Resume and career track record of Bryan Shelton—IT Systems Engineer & AV Engineer III (Tech Lead) at Riot Games specializing in enterprise ITAV infrastructure, Intune/JAMF endpoint management, Python automation, AI operations, SaaS, and ProAV systems.",
};

const recruiterHighlights = [
  { label: "Tenure & Scope", value: "12+ Years · Global Enterprise IT & ITAV" },
  { label: "Managed Fleet", value: "~900 Spaces · 2,000+ Endpoints" },
  { label: "Core Stack", value: "Intune · JAMF · Python · C#/.NET · SaaS" },
  { label: "Leadership", value: "Tech Lead · IT Operations AI Enablement" },
];

export default function ResumePage() {
  return (
    <div className="container-editorial py-14 md:py-20">
      <FadeIn direction="up">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 mb-10 border-b border-rule items-baseline">
          <div className="lg:col-span-3">
            <span className="kicker">Section 02 // Track Record</span>
          </div>
          <div className="lg:col-span-9">
            <h1
              id="main-heading"
              tabIndex={-1}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-ink mb-4"
            >
              Twelve Years at Riot Games
            </h1>
            <p className="text-lg text-ink-soft max-w-2xl leading-relaxed">
              Enterprise IT engineer and AV Engineer III (Tech Lead) on Riot Games&apos; ITAV team—operating at the intersection of enterprise IT infrastructure, SaaS fleet management, software automation, AI enablement, ProAV, and small broadcast systems.
            </p>
          </div>
        </div>

        {/* Scannable Recruiter & ATS Summary Strip */}
        <dl
          aria-label="Career summary highlights"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-12 mb-14 border-b border-rule"
        >
          {recruiterHighlights.map((item) => (
            <div key={item.label} className="border-l-2 border-ink pl-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent font-semibold">
                {item.label}
              </dt>
              <dd className="mt-1 text-sm font-medium text-ink leading-snug">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </FadeIn>

      <div className="space-y-20">
        <ExperienceSection />
        <SkillsSection />
        <EducationSection />
      </div>
    </div>
  );
}
