import React from "react";
import Image from "next/image";
import { profile } from "@/data/profile";
import { FadeIn } from "./FadeIn";
import MusicPlayerWrapper from "./MusicPlayerWrapper";

export function PersonalSection() {
  const { personal } = profile;
  const soundcloud = profile.social.find((s) => s.name === "SoundCloud");
  const homeSnapshots = personal.snapshots.filter((s) => s.placement === "home");
  const musicSnapshots = personal.snapshots.filter((s) => s.placement === "music");

  return (
    <div className="space-y-20">
      {/* Chapter 01: The Crew & Home Life */}
      <section id="crew" className="scroll-mt-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-baseline">
          <div className="lg:col-span-3">
            <span className="kicker">Chapter 01 // Home</span>
          </div>
          <div className="lg:col-span-9">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-4">
              Life Outside the Rack
            </h2>
            <blockquote className="font-serif italic text-xl sm:text-2xl text-ink-soft border-l-2 border-accent pl-5 py-1 max-w-2xl leading-snug">
              &ldquo;{personal.journey}&rdquo;
            </blockquote>
          </div>
        </div>

        {/* Life Trio */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <FadeIn delay={0.05}>
            <div className="bg-paper-elevated border border-rule-strong border-t-2 border-t-ink p-6 h-full">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-accent mb-2.5">
                Family
              </h3>
              <p className="text-[15px] text-ink-soft leading-relaxed">
                {personal.family}
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="bg-paper-elevated border border-rule-strong border-t-2 border-t-ink p-6 h-full">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-accent mb-2.5">
                Ripley
              </h3>
              <p className="text-[15px] text-ink-soft leading-relaxed">
                {personal.pets}
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="bg-paper-elevated border border-rule-strong border-t-2 border-t-ink p-6 h-full">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-accent mb-2.5">
                Why I Build
              </h3>
              <p className="text-[15px] text-ink-soft leading-relaxed">
                {personal.whyIBuild}
              </p>
            </div>
          </FadeIn>
        </div>

        {/* Editorial Portrait Spread: Ripley, Home Rig & Golf (3:4 native aspect) */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="kicker">Snapshots // Off the Clock</span>
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
              35mm Contact Sheet · 3:4 Frames
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {homeSnapshots.map((snap, idx) => (
              <FadeIn key={snap.fig} delay={0.05 * (idx + 1)}>
                <figure className="m-0 bg-paper-elevated border border-rule-strong p-3.5 shadow-[8px_8px_0_var(--color-paper-tint)] h-full flex flex-col">
                  <div className="relative w-full aspect-[3/4] overflow-hidden bg-paper-tint border border-rule">
                    {snap.src && (
                      <Image
                        src={snap.src}
                        alt={snap.alt ?? snap.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 350px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <figcaption className="pt-3.5 flex-grow flex flex-col justify-between gap-2">
                    <div className="flex items-baseline justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-ink">
                      <span className="font-semibold">
                        {snap.fig} — {snap.title}
                      </span>
                      <span className="text-ink-muted">{snap.location}</span>
                    </div>
                    <p className="text-sm text-ink-soft leading-relaxed">
                      {snap.caption}
                    </p>
                  </figcaption>
                </figure>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 02: Music & Studio Demos */}
      <section id="music" className="scroll-mt-28 pt-14 border-t border-rule">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-baseline">
          <div className="lg:col-span-3">
            <span className="kicker">Chapter 02 // Liner Notes</span>
          </div>
          <div className="lg:col-span-9 flex flex-wrap justify-between items-end gap-4">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
                Before the Control Rooms
              </h2>
              <p className="text-[15.5px] text-ink-soft max-w-2xl leading-relaxed">
                {personal.musicStory}
              </p>
            </div>
            {soundcloud && (
              <a
                href={soundcloud.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial-outline"
              >
                SoundCloud Archive ↗
              </a>
            )}
          </div>
        </div>

        {/* Widescreen Live Stage Print (3:2 native aspect) */}
        {musicSnapshots.map((snap) => (
          <FadeIn key={snap.fig} delay={0.05}>
            <figure className="m-0 mb-10 bg-paper-elevated border border-rule-strong p-3.5 sm:p-4 shadow-[10px_10px_0_var(--color-paper-tint)] max-w-4xl mx-auto">
              <div className="relative w-full aspect-[3/2] overflow-hidden bg-ink border border-rule">
                {snap.src && (
                  <Image
                    src={snap.src}
                    alt={snap.alt ?? snap.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 896px"
                    className="object-cover"
                  />
                )}
              </div>
              <figcaption className="pt-3.5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink">
                  <span className="font-semibold">
                    {snap.fig} — {snap.title}
                  </span>{" "}
                  <span className="text-ink-muted">· {snap.location}</span>
                </div>
                <p className="text-sm text-ink-soft leading-relaxed max-w-xl">
                  {snap.caption}
                </p>
              </figcaption>
            </figure>
          </FadeIn>
        ))}

        <MusicPlayerWrapper />

        {/* Instruments Strip */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-px bg-rule border border-rule-strong">
          {personal.instruments.map((inst) => (
            <div key={inst.name} className="bg-paper-elevated p-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent font-semibold block mb-1.5">
                {inst.type}
              </span>
              <h3 className="font-serif text-2xl font-bold text-ink mb-1.5">
                {inst.name}
              </h3>
              <p className="text-sm text-ink-soft leading-relaxed">
                {inst.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Chapter 03: Culture, Obsessions & Field Notes */}
      <section id="off-the-clock" className="scroll-mt-28 pt-14 border-t border-rule">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-baseline">
          <div className="lg:col-span-3">
            <span className="kicker">Chapter 03 // Interests</span>
          </div>
          <div className="lg:col-span-9">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-2">
              What Keeps Me Curious
            </h2>
            <p className="text-[15.5px] text-ink-soft max-w-2xl leading-relaxed">
              When I step away from production fleets and terminal windows, here&apos;s what I&apos;m usually watching, playing, or tinkering with.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {personal.obsessions.map((item, idx) => (
            <FadeIn key={item.title} delay={0.05 * idx}>
              <article className="editorial-card p-6 sm:p-7 h-full">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent font-semibold block mb-2">
                  {item.tag}
                </span>
                <h3 className="font-serif text-2xl font-bold text-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-[15px] text-ink-soft leading-relaxed">
                  {item.detail}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>

        {/* Currently / Field Notes Bar */}
        <div className="pt-10 border-t border-rule">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted block mb-6">
            Field Notes // Snapshot
          </span>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {personal.currently.map((note) => (
              <div key={note.label} className="border-l-2 border-ink pl-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent font-semibold">
                  {note.label}
                </dt>
                <dd className="mt-1.5 text-sm text-ink leading-snug">
                  {note.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
