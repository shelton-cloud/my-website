"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { href: "/", label: "Overview" },
  { href: "/projects", label: "Homelab & Projects" },
  { href: "/resume", label: "Experience" },
  { href: "/life", label: "Life & Music" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-md">
      <div className="container-editorial">
        <div className="py-5 border-b-2 border-ink flex flex-wrap items-baseline justify-between gap-4">
          <Link
            href="/"
            className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1 text-ink group"
          >
            <span className="font-serif text-2xl font-bold tracking-tight group-hover:text-accent transition-colors">
              {profile.name}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
              {profile.issueLabel}
            </span>
          </Link>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <nav aria-label="Primary">
              <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`inline-block py-1 font-mono text-xs uppercase tracking-[0.08em] border-b-2 transition-colors ${
                          isActive
                            ? "text-ink font-semibold border-accent"
                            : "text-ink-soft border-transparent hover:text-accent hover:border-accent/50"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
