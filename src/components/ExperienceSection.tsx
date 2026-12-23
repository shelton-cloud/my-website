import React from "react";
import { profile } from "@/data/profile";
import { FadeIn } from "./FadeIn";

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-28">
      <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-ink pb-3">
        <h2 className="font-serif text-3xl font-bold tracking-tight text-ink">
          Experience
        </h2>
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
          2013 – Present
        </span>
      </div>

      <div className="divide-y divide-rule">
        {profile.experience.map((job, index) => (
          <FadeIn key={`${job.role}-${job.period}`} delay={index * 0.05}>
            <article className="py-8 first:pt-2 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
              <div className="lg:col-span-3 flex flex-col gap-1.5">
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {job.period}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink font-semibold">
                  {job.company}
                </span>
                {job.team && (
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                    {job.team}
                  </span>
                )}
                {job.current && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-forest mt-1">
                    <span aria-hidden="true">●</span>
                    Current Role
                  </span>
                )}
              </div>

              <div className="lg:col-span-9">
                <h3 className="font-serif text-2xl font-bold text-ink mb-4">
                  {job.role}
                </h3>
                <ul className="space-y-3 text-[15px] text-ink-soft leading-relaxed">
                  {job.responsibilities.map((resp, i) => {
                    const colonIdx = resp.indexOf(":");
                    const hasLead = colonIdx > 0 && colonIdx < 60;
                    const lead = hasLead ? resp.slice(0, colonIdx + 1) : null;
                    const body = hasLead ? resp.slice(colonIdx + 1).trim() : resp;

                    return (
                      <li key={i} className="flex gap-3 items-start">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 w-1.5 h-1.5 bg-accent shrink-0"
                        />
                        <span>
                          {lead && (
                            <strong className="font-semibold text-ink">
                              {lead}{" "}
                            </strong>
                          )}
                          {body}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
