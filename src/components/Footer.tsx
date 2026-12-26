import React from "react";
import Link from "next/link";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="mt-16 pb-12">
      <div className="container-editorial">
        <div className="border-t-2 border-ink pt-10 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-6 space-y-3">
            <Link
              href="/"
              className="font-serif text-xl font-bold tracking-tight text-ink hover:text-accent transition-colors inline-block"
            >
              {profile.name}
            </Link>
            <p className="text-sm text-ink-soft max-w-md leading-relaxed">
              {profile.personal.journey}
            </p>
            <p className="font-mono text-xs text-ink-muted">
              {profile.contact.location} ·{" "}
              <a
                href={`mailto:${profile.contact.email}`}
                className="text-ink border-b border-rule-strong hover:text-accent hover:border-accent transition-colors"
              >
                {profile.contact.email}
              </a>
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-accent mb-4">
              Index
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-ink-soft hover:text-accent transition-colors">
                  Overview
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-ink-soft hover:text-accent transition-colors">
                  Homelab &amp; Projects
                </Link>
              </li>
              <li>
                <Link href="/resume" className="text-ink-soft hover:text-accent transition-colors">
                  Experience &amp; Skills
                </Link>
              </li>
              <li>
                <Link href="/life" className="text-ink-soft hover:text-accent transition-colors">
                  Life &amp; Music
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-ink-soft hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-accent mb-4">
              Elsewhere
            </h2>
            <ul className="space-y-2.5 text-sm">
              {profile.social.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.url}
                    target={link.name === "Email" ? undefined : "_blank"}
                    rel={link.name === "Email" ? undefined : "noopener noreferrer"}
                    className="text-ink-soft hover:text-accent transition-colors"
                  >
                    {link.name} {link.name === "Email" ? "" : "↗"}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-rule flex flex-wrap justify-between items-center gap-4 font-mono text-xs text-ink-muted">
          <span className="tabular-nums">
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>Built with Next.js 16 · Hosted on Vercel</span>
        </div>
      </div>
    </footer>
  );
}
