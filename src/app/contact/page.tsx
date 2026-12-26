import React from "react";
import { Metadata } from "next";
import { profile } from "@/data/profile";
import { FadeIn } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Bryan Shelton about IT/AV systems engineering, ProAV automation, AV conference speaking, homelab builds, or collaboration.",
};

export default function ContactPage() {
  return (
    <div className="container-editorial py-14 md:py-20">
      <FadeIn direction="up">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 mb-12 border-b border-rule items-baseline">
          <div className="lg:col-span-3">
            <span className="kicker">Section 04 // Contact</span>
          </div>
          <div className="lg:col-span-9">
            <h1
              id="main-heading"
              tabIndex={-1}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-ink mb-4"
            >
              Say Hello
            </h1>
            <p className="text-lg text-ink-soft max-w-2xl leading-relaxed">
              Always happy to talk shop about enterprise IT, ProAV &amp; small broadcast systems, fleet automation, bare-metal homelabs, or music—and I&apos;d love to connect around AV conference speaking opportunities.
            </p>
          </div>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <FadeIn delay={0.05}>
            <div className="editorial-card p-7 sm:p-8 border-l-4 border-l-accent">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-accent font-semibold block mb-2">
                Speaking &amp; Industry Advocacy
              </span>
              <h2 className="font-serif text-2xl font-bold text-ink mb-2.5">
                Pushing the AV Industry Forward with Modern IT
              </h2>
              <p className="text-[15px] text-ink-soft leading-relaxed">
                I&apos;m an IT engineer through and through who genuinely wants ProAV to flourish. A big goal of mine is sharing what our ITAV team is building on an AV conference stage—covering automated room-fleet sweeps, SaaS-managed spaces, practical AI tooling &amp; team enablement, and treating AV racks like production IT infrastructure.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="editorial-card p-7 sm:p-8">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-accent font-semibold block mb-2">
                Direct Email
              </span>
              <a
                href={`mailto:${profile.contact.email}`}
                className="font-serif text-2xl sm:text-3xl font-bold text-ink hover:text-accent transition-colors break-all"
              >
                {profile.contact.email}
              </a>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <FadeIn delay={0.1}>
              <div className="editorial-card p-7 h-full">
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-ink-muted block mb-2">
                  Direct Line
                </span>
                <a
                  href={`tel:${profile.contact.phone.replace(/[^\d+]/g, "")}`}
                  className="font-serif text-2xl font-bold text-ink hover:text-accent transition-colors tabular-nums"
                >
                  {profile.contact.phone}
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="editorial-card p-7 h-full">
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-ink-muted block mb-2">
                  Based In
                </span>
                <div className="font-serif text-2xl font-bold text-ink">
                  {profile.contact.location}
                </div>
                <div className="font-mono text-xs text-ink-muted mt-1">
                  Pacific Time · UTC-08:00
                </div>
              </div>
            </FadeIn>
          </div>
        </div>

        <div className="lg:col-span-4">
          <FadeIn delay={0.2}>
            <div className="editorial-card p-7 h-full">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-accent font-semibold block mb-5">
                Profiles &amp; Links
              </span>
              <ul className="divide-y divide-rule">
                {profile.social.map((link) => (
                  <li key={link.name} className="py-3.5 first:pt-0 last:pb-0">
                    <a
                      href={link.url}
                      target={link.name === "Email" ? undefined : "_blank"}
                      rel={link.name === "Email" ? undefined : "noopener noreferrer"}
                      className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.08em] text-ink hover:text-accent transition-colors"
                    >
                      <span>{link.name}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
