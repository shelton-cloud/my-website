import React from "react";
import { Metadata } from "next";
import { profile } from "@/data/profile";
import { PersonalSection } from "@/components/PersonalSection";
import { FadeIn } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Life & Music",
  description:
    "Beyond the servers and AV racks—Bryan Shelton's story from Houston touring bands to Los Angeles family life, Ripley the three-legged dog, studio demos, sci-fi, and hobbies.",
};

export default function LifePage() {
  return (
    <div className="container-editorial py-14 md:py-20">
      <FadeIn direction="up">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 mb-14 border-b border-rule items-baseline">
          <div className="lg:col-span-3">
            <span className="kicker">Section 03 // Life &amp; Music</span>
          </div>
          <div className="lg:col-span-9">
            <h1
              id="main-heading"
              tabIndex={-1}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-ink mb-4"
            >
              The Person Behind the Rack
            </h1>
            <p className="text-lg text-ink-soft max-w-2xl leading-relaxed">
              {profile.personal.intro}
            </p>
          </div>
        </div>
      </FadeIn>

      <PersonalSection />
    </div>
  );
}
