import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-editorial py-24 md:py-32">
      <div className="max-w-xl">
        <span className="kicker block mb-3">Error 404 // Missing Page</span>
        <h1
          id="main-heading"
          tabIndex={-1}
          className="font-serif text-5xl sm:text-6xl font-bold tracking-tight text-ink mb-5"
        >
          Signal not found.
        </h1>
        <p className="text-ink-soft text-lg mb-8 leading-relaxed">
          The page you&apos;re looking for has moved, been renamed, or doesn&apos;t exist on this patch bay.
        </p>
        <Link href="/" className="btn-editorial-solid">
          Return to Overview
        </Link>
      </div>
    </div>
  );
}
