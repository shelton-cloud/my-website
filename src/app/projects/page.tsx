import React from "react";
import { Metadata } from "next";
import { ProjectsSection } from "@/components/ProjectsSection";
import { FadeIn } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Homelab & Projects",
  description:
    "Bryan Shelton's five-NUC Proxmox & K3s homelab, GitOps pipeline, and active GitHub builds.",
};

export default function ProjectsPage() {
  return (
    <div className="container-editorial py-14 md:py-20">
      <FadeIn direction="up">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 mb-12 border-b border-rule items-baseline">
          <div className="lg:col-span-3">
            <span className="kicker">Section 01 // Projects</span>
          </div>
          <div className="lg:col-span-9">
            <h1
              id="main-heading"
              tabIndex={-1}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-ink mb-4"
            >
              Homelab &amp; GitHub Builds
            </h1>
            <p className="text-lg text-ink-soft max-w-2xl leading-relaxed">
              A real-world look at what I build after hours—anchored by my Proxmox &amp; bare-metal K3s homelab and synced directly to the active repositories on my GitHub.
            </p>
          </div>
        </div>
      </FadeIn>

      <ProjectsSection />
    </div>
  );
}
