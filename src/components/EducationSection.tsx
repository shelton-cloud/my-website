import React from "react";
import { profile } from "@/data/profile";
import { FadeIn } from "./FadeIn";

export function EducationSection() {
  return (
    <section id="education" className="scroll-mt-28">
      <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-ink pb-3">
        <h2 className="font-serif text-3xl font-bold tracking-tight text-ink">
          Education &amp; Certifications
        </h2>
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
          Credentials
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <FadeIn delay={0.05}>
          <div className="space-y-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-accent">
              Certifications
            </h3>
            <ul className="space-y-3">
              {profile.certifications.map((cert) => (
                <li
                  key={cert}
                  className="editorial-card px-5 py-4 text-[15px] text-ink flex items-center gap-3"
                >
                  <span aria-hidden="true" className="w-1.5 h-1.5 bg-forest shrink-0" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="space-y-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-accent">
              Education
            </h3>
            <ul className="space-y-3">
              {profile.education.map((edu) => (
                <li key={edu.school} className="editorial-card px-5 py-4">
                  <div className="font-serif text-xl font-bold text-ink">
                    {edu.school}
                  </div>
                  <div className="font-mono text-xs text-ink-muted mt-1 tabular-nums">
                    {edu.period}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
