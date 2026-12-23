import React from "react";
import { profile } from "@/data/profile";
import { FadeIn } from "./FadeIn";

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-28">
      <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-ink pb-3">
        <h2 className="font-serif text-3xl font-bold tracking-tight text-ink">
          Technical Stack
        </h2>
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
          IT · Software · ProAV
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {Object.entries(profile.skills).map(([category, skills], idx) => (
          <FadeIn key={category} delay={idx * 0.05}>
            <div className="editorial-card p-6 h-full">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-accent mb-4">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-paper border border-rule-strong font-mono text-xs text-ink"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
