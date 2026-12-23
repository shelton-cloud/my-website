"use client";

import React, { useState, useRef, useId } from "react";
import { profile, type ProjectCategory } from "@/data/profile";
import { HomelabSpotlight } from "./HomelabSpotlight";

type FilterCategory = "all" | ProjectCategory;

const categories: { id: FilterCategory; label: string }[] = [
  { id: "all", label: `All Repositories (${profile.githubProjects.length})` },
  { id: "media", label: "Media & Hardware" },
  { id: "family", label: "Home & Family" },
  { id: "cli", label: "Terminal & AI" },
];

export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<FilterCategory>("all");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();

  const filteredProjects =
    activeTab === "all"
      ? profile.githubProjects
      : profile.githubProjects.filter((p) => p.categories.includes(activeTab));

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % categories.length;
    if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + categories.length) % categories.length;
    if (e.key === "Home") nextIdx = 0;
    if (e.key === "End") nextIdx = categories.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const next = categories[nextIdx];
      setActiveTab(next.id);
      tabRefs.current[nextIdx]?.focus();
      tabRefs.current[nextIdx]?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      });
    }
  };

  return (
    <div className="space-y-20">
      {/* Flagship Homelab Blueprint Fold-Out */}
      <HomelabSpotlight />

      {/* GitHub Repositories Section */}
      <section id="github-builds" className="scroll-mt-28">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="kicker block mb-2">GitHub // shelton-cloud</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              Selected Repositories
            </h2>
          </div>
          <a
            href="https://github.com/shelton-cloud"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial-outline"
          >
            github.com/shelton-cloud ↗
          </a>
        </div>

        {/* Accessible Single-Row Filter Tablist */}
        <div
          role="tablist"
          aria-label="Filter GitHub projects by category"
          className="flex overflow-x-auto gap-2 border-b border-rule mb-8"
          {...({ focusgroup: "tablist nomemory" } as React.HTMLAttributes<HTMLDivElement>)}
        >
          {categories.map((cat, idx) => {
            const isSelected = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`${uid}-tab-${cat.id}`}
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(cat.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className="editorial-tab"
                {...(isSelected
                  ? ({ focusgroupstart: "" } as React.ButtonHTMLAttributes<HTMLButtonElement>)
                  : {})}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div role="tabpanel" aria-labelledby={`${uid}-tab-${activeTab}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <article
                key={project.title}
                className="editorial-card-interactive p-6 sm:p-7 flex flex-col gap-3"
              >
                <div className="flex justify-between items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  <span>{project.categoryLabel}</span>
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2 py-0.5 border border-forest text-forest bg-forest/10 font-semibold hover:bg-forest hover:text-paper transition-colors"
                    >
                      {project.badgeLabel}
                    </a>
                  ) : (
                    <span
                      className={`px-2 py-0.5 border font-semibold ${
                        project.badgeTone === "homelab"
                          ? "border-accent text-accent bg-accent/10"
                          : "border-rule-strong text-ink-soft"
                      }`}
                    >
                      {project.badgeLabel}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-2xl font-bold text-ink leading-snug">
                  {project.title}
                </h3>

                <p className="text-[15px] text-ink-soft leading-relaxed flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-x-3 gap-y-1.5 pt-3.5 border-t border-rule font-mono text-[11px] text-ink-muted">
                  {project.tech.map((t) => (
                    <span key={t}>
                      <span className="text-accent">#</span>
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
