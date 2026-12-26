"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";

interface PipelineStage {
  id: number;
  code: string;
  title: string;
  subtitle: string;
  command: string;
  accent: string;
  accentSoft: string;
  x: number;
  y: number;
  badge: string;
  bullets: string[];
  stack: string[];
}

const STAGE_DURATION_MS = 2800;

const stages: PipelineStage[] = [
  {
    id: 0,
    code: "STAGE 01",
    title: "Prompt & AI Code",
    subtitle: "Hermes · Antigravity · Claude",
    command: 'hermes> "Build + test new homelab service" -> gitleaks OK',
    accent: "#38bdf8",
    accentSoft: "rgba(56, 189, 248, 0.14)",
    x: 24,
    y: 28,
    badge: "Vibe Coding + Gates",
    bullets: [
      "Prompt-driven scaffolding across Next.js, Go, React, and Python backed by Honcho memory & SKILL.md playbooks.",
      "Local test suite and production build verified before anything leaves the workstation.",
      "Global Gitleaks pre-commit hook scans staged diffs so credentials never touch Git history.",
    ],
    stack: ["Hermes Agent", "Antigravity", "Claude Code", "Gitleaks Hook"],
  },
  {
    id: 1,
    code: "STAGE 02",
    title: "Canonical Git",
    subtitle: "Forgejo → GitHub Mirror",
    command: "git push origin main -> forgejo.lan (mirror -> github)",
    accent: "#fb7185",
    accentSoft: "rgba(251, 113, 133, 0.14)",
    x: 344,
    y: 28,
    badge: "Source of Truth",
    bullets: [
      "Self-hosted Forgejo on K3s serves as the canonical Git remote, PR review gate, and webhook hub.",
      "Branch protection enforces passing CI checks before production images ship on main.",
      "Asynchronous push mirror replicates commits to GitHub automatically for off-site backup.",
    ],
    stack: ["Forgejo", "Protected Main", "GitHub Mirror", "Webhooks"],
  },
  {
    id: 2,
    code: "STAGE 03",
    title: "CI & OCI Build",
    subtitle: "3× DinD Runners + Registry",
    command: "actions> docker build && push forgejo.lan/v2/app:<sha>",
    accent: "#e57a52",
    accentSoft: "rgba(229, 122, 82, 0.16)",
    x: 664,
    y: 28,
    badge: "Container Pipeline",
    bullets: [
      "3-replica Docker-in-Docker Forgejo Runner StatefulSet runs Gitleaks diff validation and multi-stage builds.",
      "Immutable images push to the internal Forgejo OCI registry tagged with both :latest and :<git-sha>.",
      "Build status embeds fire straight to Discord (#ci-cd) so every run has instant visibility.",
    ],
    stack: ["Forgejo Actions", "DinD StatefulSet", "OCI Registry", "Discord Alerts"],
  },
  {
    id: 3,
    code: "STAGE 04",
    title: "GitOps Manifests",
    subtitle: "Kustomize + 1Password ESO",
    command: "homelab/apps/<app> -> pin image SHA + trigger webhook",
    accent: "#a78bfa",
    accentSoft: "rgba(167, 139, 250, 0.14)",
    x: 24,
    y: 226,
    badge: "Declarative Desired State",
    bullets: [
      "Every workload is declared in Git with isolated dev, staging, and prod Kustomize overlays.",
      "External Secrets Operator syncs runtime credentials from 1Password without storing raw secrets in Git.",
      "Renovate CronJob opens automated dependency PRs and auto-merges green non-major updates.",
    ],
    stack: ["Kustomize Overlays", "1Password ESO", "Renovate Bot", "Monorepo"],
  },
  {
    id: 4,
    code: "STAGE 05",
    title: "Flux CD Reconcile",
    subtitle: "Webhook → Atomic Apply",
    command: "flux-receiver> webhook OK -> 3-way server-side apply + prune",
    accent: "#52c79a",
    accentSoft: "rgba(82, 199, 154, 0.15)",
    x: 344,
    y: 226,
    badge: "Zero-Drift GitOps",
    bullets: [
      "Push webhooks hit forgejo-receiver for near-instant deployment instead of waiting on 10m polling.",
      "Reconciles TLS infrastructure first, then applies app manifests with prune: true to eliminate drift.",
      "Deterministic rollouts guarantee the cluster always matches the exact commit SHA in Forgejo.",
    ],
    stack: ["Flux CD", "forgejo-receiver", "Server-Side Apply", "Auto-Prune"],
  },
  {
    id: 5,
    code: "STAGE 06",
    title: "Live K3s & TLS",
    subtitle: "Traefik · Prometheus · Loki",
    command: "GET https://<app>.lan -> 200 OK · metrics + logs active",
    accent: "#22d3ee",
    accentSoft: "rgba(34, 211, 238, 0.15)",
    x: 664,
    y: 226,
    badge: "Production Runtime",
    bullets: [
      "Pods roll out across the 3-node Proxmox VE 9.2 K3s cluster (pve-01..03) with health probes verified.",
      "Firewalla Purple + Traefik + cert-manager (Cloudflare DNS-01 & mkcert) serve encrypted HTTPS.",
      "Prometheus, Grafana, Loki, Alloy, and Alertmanager track uptime with a 2-minute Healthchecks watchdog.",
    ],
    stack: ["Proxmox + K3s", "Traefik + TLS", "Prometheus / Loki", "Watchdog"],
  },
];

// Connector paths between consecutive stages inside 960x366 viewBox
const connectors = [
  { id: "c-0-1", from: 0, to: 1, d: "M 296 86 L 344 86", label: "git push", lx: 320, ly: 76 },
  { id: "c-1-2", from: 1, to: 2, d: "M 616 86 L 664 86", label: "on: push", lx: 640, ly: 76 },
  {
    id: "c-2-3",
    from: 2,
    to: 3,
    d: "M 800 144 L 800 176 Q 800 186 790 186 L 170 186 Q 160 186 160 196 L 160 226",
    label: "image digest pushed · declare manifest in homelab repo",
    lx: 480,
    ly: 179,
  },
  { id: "c-3-4", from: 3, to: 4, d: "M 296 284 L 344 284", label: "webhook", lx: 320, ly: 274 },
  { id: "c-4-5", from: 4, to: 5, d: "M 616 284 L 664 284", label: "apply diff", lx: 640, ly: 274 },
];

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function PromptToProdPipeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const effectivePlaying = isPlaying && !reducedMotion;

  useEffect(() => {
    if (!effectivePlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stages.length);
    }, STAGE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [effectivePlaying]);

  const activeStage = stages[activeIndex];

  const handleSelectStage = (idx: number) => {
    setActiveIndex(idx);
    setIsPlaying(false);
  };

  return (
    <div className="space-y-5">
      {/* Live Console Telemetry Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-bp-bg border border-bp-rule font-mono text-xs">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            <span
              className={`absolute inline-flex h-full w-full rounded-full ${
                effectivePlaying ? "bp-pulse-dot" : ""
              }`}
              style={{ backgroundColor: activeStage.accent }}
            />
            <span
              className="relative inline-flex rounded-full h-2.5 w-2.5"
              style={{ backgroundColor: activeStage.accent }}
            />
          </span>
          <span
            className="font-semibold uppercase tracking-[0.08em] shrink-0"
            style={{ color: activeStage.accent }}
          >
            {activeStage.code}
          </span>
          <span className="text-bp-muted truncate">{activeStage.command}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="px-2.5 py-1 border border-bp-rule bg-bp-panel text-[10.5px] uppercase tracking-[0.08em] text-bp-ink hover:border-bp-accent hover:text-bp-accent transition-colors cursor-pointer"
          >
            {effectivePlaying ? "Pause Flow" : "Play Live Flow"}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setActiveIndex((prev) => (prev + 1) % stages.length);
            }}
            className="px-2.5 py-1 border border-bp-rule bg-bp-panel text-[10.5px] uppercase tracking-[0.08em] text-bp-muted hover:border-bp-mint hover:text-bp-mint transition-colors cursor-pointer"
          >
            Next Stage →
          </button>
        </div>
      </div>

      {/* Desktop / Tablet Animated S-Curve SVG Pipeline */}
      <div className="hidden md:block bg-[#0b1014] border border-bp-rule p-3 overflow-hidden">
        <svg
          viewBox="0 0 960 366"
          className="w-full h-auto block select-none"
          role="img"
          aria-label="Animated six-stage Prompt to Production homelab pipeline from AI coding agent through Forgejo Git, CI/CD OCI builds, GitOps manifests, Flux CD reconciliation, and live K3s runtime"
        >
          <defs>
            <pattern
              id="bp-pipeline-grid"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="rgba(255,255,255,0.035)"
                strokeWidth="1"
              />
            </pattern>
            <filter id="bp-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect width="960" height="366" fill="url(#bp-pipeline-grid)" />

          {/* Animated Signal Conduits */}
          {connectors.map((conn) => {
            const isActiveLink = activeIndex === conn.to;
            const isPassedLink = activeIndex > conn.from;
            const targetStage = stages[conn.to];
            const strokeColor =
              isActiveLink || isPassedLink ? targetStage.accent : "#334452";

            return (
              <g key={conn.id}>
                {/* Subtle base conduit */}
                <path
                  d={conn.d}
                  fill="none"
                  stroke="#1f2c35"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                {/* Animated dashed trace */}
                <path
                  d={conn.d}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={isActiveLink ? "2.4" : "1.6"}
                  strokeOpacity={isActiveLink ? 1 : isPassedLink ? 0.7 : 0.45}
                  className={
                    isActiveLink ? "bp-flow-trace-active" : "bp-flow-trace"
                  }
                />

                {/* Traveling Glowing Packet along the active conduit */}
                {!reducedMotion && isActiveLink && (
                  <circle
                    r="4.5"
                    fill={targetStage.accent}
                    filter="url(#bp-glow)"
                  >
                    <animateMotion
                      dur={conn.id === "c-2-3" ? "1.6s" : "0.9s"}
                      repeatCount="indefinite"
                      path={conn.d}
                    />
                  </circle>
                )}

                {/* Secondary subtle ambient packet across the entire pipeline */}
                {effectivePlaying && !isActiveLink && (
                  <circle
                    r="2.4"
                    fill={targetStage.accent}
                    fillOpacity="0.55"
                  >
                    <animateMotion
                      dur={conn.id === "c-2-3" ? "3.8s" : "2.1s"}
                      repeatCount="indefinite"
                      path={conn.d}
                    />
                  </circle>
                )}

                {/* Conduit Label */}
                <text
                  x={conn.lx}
                  y={conn.ly}
                  textAnchor="middle"
                  fill={isActiveLink ? targetStage.accent : "#7e93a2"}
                  fontSize="9.5"
                  fontFamily="var(--font-ibm-plex-mono), monospace"
                  fontWeight={isActiveLink ? "600" : "400"}
                >
                  {conn.label}
                </text>
              </g>
            );
          })}

          {/* Interactive Stage Nodes */}
          {stages.map((stage, idx) => {
            const isActive = idx === activeIndex;
            const isCompleted = idx < activeIndex;
            return (
              <g
                key={stage.code}
                transform={`translate(${stage.x}, ${stage.y})`}
                onClick={() => handleSelectStage(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelectStage(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                aria-label={`${stage.code}: ${stage.title} — ${stage.subtitle}`}
                className="cursor-pointer focus:outline-none"
              >
                {/* Glow backdrop when active */}
                {isActive && (
                  <rect
                    x="-3"
                    y="-3"
                    width="278"
                    height="122"
                    rx="4"
                    fill="none"
                    stroke={stage.accent}
                    strokeOpacity="0.45"
                    strokeWidth="2"
                    filter="url(#bp-glow)"
                  />
                )}

                {/* Card body */}
                <rect
                  width="272"
                  height="116"
                  rx="3"
                  fill={isActive ? "#172128" : "#12191f"}
                  stroke={
                    isActive
                      ? stage.accent
                      : isCompleted
                        ? stage.accent
                        : "#2d3b45"
                  }
                  strokeOpacity={isActive ? 1 : isCompleted ? 0.55 : 0.9}
                  strokeWidth={isActive ? "1.8" : "1.1"}
                />

                {/* Top accent wash when active */}
                <rect
                  x="1"
                  y="1"
                  width="270"
                  height="28"
                  rx="2"
                  fill={isActive ? stage.accentSoft : "rgba(255,255,255,0.02)"}
                />

                {/* Status LED */}
                <circle
                  cx="16"
                  cy="15"
                  r="3.5"
                  fill={isActive || isCompleted ? stage.accent : "#475966"}
                  className={isActive && effectivePlaying ? "bp-pulse-dot" : ""}
                />

                {/* Stage code */}
                <text
                  x="28"
                  y="18.5"
                  fill={isActive ? stage.accent : "#9eb0bc"}
                  fontSize="10"
                  fontFamily="var(--font-ibm-plex-mono), monospace"
                  fontWeight="600"
                  letterSpacing="0.08em"
                >
                  {stage.code}
                </text>

                {/* Status badge right */}
                <text
                  x="258"
                  y="18.5"
                  textAnchor="end"
                  fill={
                    isActive
                      ? stage.accent
                      : isCompleted
                        ? "#52c79a"
                        : "#657987"
                  }
                  fontSize="9"
                  fontFamily="var(--font-ibm-plex-mono), monospace"
                  fontWeight="600"
                >
                  {isActive ? "ACTIVE" : isCompleted ? "DONE ✓" : "READY"}
                </text>

                {/* Stage Title */}
                <text
                  x="14"
                  y="56"
                  fill="#eef2f3"
                  fontSize="16"
                  fontFamily="var(--font-fraunces), Georgia, serif"
                  fontWeight="700"
                >
                  {stage.title}
                </text>

                {/* Stage Subtitle */}
                <text
                  x="14"
                  y="76"
                  fill="#9eb0bc"
                  fontSize="11"
                  fontFamily="var(--font-ibm-plex-mono), monospace"
                >
                  {stage.subtitle}
                </text>

                {/* Footer hint */}
                <text
                  x="14"
                  y="101"
                  fill={isActive ? stage.accent : "#6d8190"}
                  fontSize="9.5"
                  fontFamily="var(--font-ibm-plex-mono), monospace"
                >
                  {stage.badge}
                </text>

                {/* Live timing progress bar inside active card */}
                {isActive && effectivePlaying && (
                  <rect
                    key={`prog-${activeIndex}`}
                    x="1"
                    y="112"
                    width="270"
                    height="3"
                    fill={stage.accent}
                    className="bp-stage-progress"
                  />
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile Compact Animated Step Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 md:hidden">
        {stages.map((stage, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={stage.code}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleSelectStage(idx)}
              className={`text-left p-3 border transition-colors cursor-pointer ${
                isActive
                  ? "bg-bp-panel text-bp-ink"
                  : "bg-bp-bg border-bp-rule text-bp-muted"
              }`}
              style={isActive ? { borderColor: stage.accent } : undefined}
            >
              <div
                className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] mb-1"
                style={{ color: isActive ? stage.accent : undefined }}
              >
                {stage.code}
              </div>
              <div className="font-serif text-sm font-bold text-bp-ink leading-tight">
                {stage.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Deep-Dive Readout Panel */}
      <div
        aria-live="polite"
        className="bg-bp-panel border border-bp-rule border-l-[3px] p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start transition-colors"
        style={{ borderLeftColor: activeStage.accent }}
      >
        <div className="lg:col-span-4 space-y-2">
          <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.1em]">
            <span
              className="font-semibold"
              style={{ color: activeStage.accent }}
            >
              {activeStage.code} {"//"} {activeStage.badge}
            </span>
          </div>
          <h4 className="font-serif text-2xl font-bold text-bp-ink leading-tight">
            {activeStage.title}
          </h4>
          <p className="font-mono text-xs text-bp-muted">
            {activeStage.subtitle}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-2">
            {activeStage.stack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 bg-bp-bg border border-bp-rule font-mono text-[10.5px] text-bp-ink/90"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <ul className="lg:col-span-8 space-y-2.5 text-sm text-bp-muted leading-relaxed">
          {activeStage.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 w-1.5 h-1.5 shrink-0"
                style={{ backgroundColor: activeStage.accent }}
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
