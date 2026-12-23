import React from "react";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/profile";
import { FadeIn } from "@/components/FadeIn";
import { HomelabSpotlight } from "@/components/HomelabSpotlight";

export default function Home() {
  const featuredRepos = profile.githubProjects.slice(0, 2);

  return (
    <div className="container-editorial">
      {/* Asymmetric Editorial Hero Spread */}
      <section className="py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start border-b border-rule">
        <div className="lg:col-span-7">
          <FadeIn direction="up">
            <p className="kicker mb-4">{profile.kicker}</p>
            <h1
              id="main-heading"
              tabIndex={-1}
              className="font-serif text-4xl sm:text-5xl lg:text-[64px] font-bold leading-[1.04] tracking-[-0.03em] text-ink mb-8"
            >
              {profile.headline.prefix}{" "}
              <em className="italic font-medium text-accent">
                {profile.headline.emphasis}
              </em>{" "}
              {profile.headline.suffix}
            </h1>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 mb-9">
              <p className="text-[15.5px] leading-relaxed text-ink">
                {profile.bio[0]}
              </p>
              <p className="text-[15.5px] leading-relaxed text-ink-soft">
                {profile.bio[1]}
              </p>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <div className="flex flex-wrap items-center gap-3.5">
              <Link href="/projects" className="btn-editorial-solid">
                Explore Homelab &amp; Builds
              </Link>
              <Link href="/resume" className="btn-editorial-outline">
                View Experience
              </Link>
              <a
                href="https://github.com/shelton-cloud"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial-outline"
              >
                GitHub ↗
              </a>
            </div>
          </FadeIn>
        </div>

        <div className="lg:col-span-5">
          <FadeIn direction="left" delay={0.15}>
            <figure className="m-0 bg-paper-elevated border border-rule-strong p-3.5 shadow-[10px_10px_0_var(--color-paper-tint)] max-w-[420px] mx-auto lg:ml-auto lg:mr-0">
              <div className="relative w-full aspect-[4/4.6] overflow-hidden bg-paper-tint">
                <Image
                  src="/bryan-photo.jpg"
                  alt="Bryan Shelton portrait"
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover"
                  priority
                />
              </div>
              <figcaption className="pt-3.5 flex justify-between items-center font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                <span>Fig. 01 — {profile.name}</span>
                <span>HTX → LAX</span>
              </figcaption>
            </figure>
          </FadeIn>
        </div>
      </section>

      {/* Editorial Quick-Stats Strip */}
      <section aria-label="Career and lab highlights" className="py-10 border-b border-rule">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {profile.highlights.map((stat) => (
            <div key={stat.label} className="border-l-2 border-ink pl-4">
              <div className="font-serif text-3xl sm:text-4xl font-bold text-ink tabular-nums leading-none">
                {stat.value}
              </div>
              <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Homelab Blueprint Preview */}
      <section className="py-16 border-b border-rule reveal-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-baseline">
          <div className="lg:col-span-3">
            <span className="kicker">Featured // Homelab</span>
          </div>
          <div className="lg:col-span-9 flex flex-wrap justify-between items-end gap-4">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-2">
                Production Ops at Home
              </h2>
              <p className="text-ink-soft max-w-2xl">
                Five Intel NUCs on Proxmox VE &amp; bare-metal K3s, webhook-driven Flux CD GitOps, my AI lab (Hermes agent, self-hosted &amp; API models, Honcho memory), and 1Password-backed observability running on my home network.
              </p>
            </div>
            <Link href="/projects" className="btn-editorial-outline">
              All {profile.githubProjects.length} GitHub Builds →
            </Link>
          </div>
        </div>

        <HomelabSpotlight />

        {/* Two Highlighted GitHub Builds */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredRepos.map((project) => (
            <article
              key={project.title}
              className="editorial-card-interactive p-6 flex flex-col gap-3"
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
                  <span className="px-2 py-0.5 border border-accent text-accent bg-accent/10 font-semibold">
                    {project.badgeLabel}
                  </span>
                )}
              </div>
              <h3 className="font-serif text-2xl font-bold text-ink">
                {project.title}
              </h3>
              <p className="text-sm text-ink-soft leading-relaxed flex-grow">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-3 pt-3 border-t border-rule font-mono text-[11px] text-ink-muted">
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
      </section>

      {/* Brief Track Record Teaser */}
      <section className="py-16 border-b border-rule reveal-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline">
          <div className="lg:col-span-3">
            <span className="kicker">Track Record // ITAV @ Riot</span>
          </div>
          <div className="lg:col-span-9">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
              Twelve Years at Riot Games
            </h2>
            <p className="text-ink-soft max-w-2xl mb-6">
              From enterprise Mac support at HQ to Tech Lead on Riot&apos;s ITAV team—bringing modern IT engineering, SaaS management, automated fleet sweeps, and practical AI enablement (including a bi-weekly IT Operations AI Show &amp; Tell) to ProAV and small broadcast systems.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Link href="/resume" className="btn-editorial-solid">
                Read Full Experience
              </Link>
              <Link href="/contact" className="btn-editorial-outline">
                Speaking &amp; Contact
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Human Side: Life & Music Teaser */}
      <section className="py-16 reveal-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline">
          <div className="lg:col-span-3">
            <span className="kicker">Off the Clock // Life &amp; Music</span>
          </div>
          <div className="lg:col-span-9">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
              The Person Behind the Rack
            </h2>
            <p className="text-ink-soft max-w-2xl mb-6">
              Before control rooms and Kubernetes clusters, I moved from Houston to LA to play guitar, bass, and drums in touring bands. Meet the family, our three-legged rescue dog Ripley, my sci-fi obsessions, and listen to studio demos tracked at home.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Link href="/life" className="btn-editorial-solid">
                Explore Life &amp; Music
              </Link>
              <Link href="/life#music" className="btn-editorial-outline">
                Listen to Studio Demos
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
