"use client";

import React, { useState, useRef, useEffect, useId } from "react";
import { profile, type TopologyNode } from "@/data/profile";

type BlueprintTab = "topology" | "ai" | "nodes" | "gitops" | "reliability" | "services";

const tabItems: { id: BlueprintTab; label: string }[] = [
  { id: "topology", label: "Interactive Topology" },
  { id: "ai", label: "AI Stack & Agents" },
  { id: "nodes", label: "Nodes & Hardware" },
  { id: "gitops", label: "GitOps & CI/CD" },
  { id: "reliability", label: "Observability & Secrets" },
  { id: "services", label: "Live *.lan Services" },
];

export function HomelabSpotlight() {
  const [activeTab, setActiveTab] = useState<BlueprintTab>("topology");
  const [selectedNodeId, setSelectedNodeId] = useState<string>("pve-01");
  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<Record<BlueprintTab, HTMLDivElement | null>>({
    topology: null,
    ai: null,
    nodes: null,
    gitops: null,
    reliability: null,
    services: null,
  });

  // Sync tab selection if browser find-in-page reveals a hidden="until-found" panel
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    for (const item of tabItems) {
      const panel = panelRefs.current[item.id];
      if (!panel) continue;
      const handler = () => setActiveTab(item.id);
      panel.addEventListener("beforematch", handler);
      cleanups.push(() => panel.removeEventListener("beforematch", handler));
    }
    return () => cleanups.forEach((fn) => fn());
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabItems.length;
    if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabItems.length) % tabItems.length;
    if (e.key === "Home") nextIdx = 0;
    if (e.key === "End") nextIdx = tabItems.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveTab(tabItems[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const { homelab } = profile;
  const topologyById = Object.fromEntries(
    homelab.topology.map((node) => [node.id, node])
  ) as Record<string, TopologyNode>;
  const selectedNode = topologyById[selectedNodeId] ?? homelab.topology[0];

  const k3sNodes = homelab.topology.filter((n) => n.tier === "k3s");
  const expansionNodes = homelab.topology.filter((n) => n.tier === "expansion");
  const edgeNode = topologyById["edge"];
  const storageNode = topologyById["ds920"];

  const nodeGroups = Array.from(new Set(homelab.nodes.map((n) => n.group)));

  const renderNodeButton = (
    node: TopologyNode,
    variant: "wide" | "compact" = "compact"
  ) => {
    const isSelected = selectedNode.id === node.id;
    return (
      <button
        key={node.id}
        type="button"
        aria-pressed={isSelected}
        onClick={() => setSelectedNodeId(node.id)}
        className={`group text-left w-full border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bp-accent ${
          variant === "wide" ? "px-4 py-3" : "p-3"
        } ${
          isSelected
            ? "bg-bp-panel border-bp-accent shadow-[0_0_0_1px_var(--color-bp-accent)]"
            : "bg-bp-panel/65 border-bp-rule hover:border-bp-muted hover:bg-bp-panel"
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-bp-ink">
            <span
              aria-hidden="true"
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                isSelected ? "bg-bp-accent" : "bg-bp-mint"
              }`}
            />
            {node.name}
          </span>
          <span
            className={`font-mono text-[10px] uppercase tracking-[0.06em] ${
              isSelected ? "text-bp-accent" : "text-bp-mint"
            }`}
          >
            {node.status}
          </span>
        </div>
        <div className="font-mono text-[11px] text-bp-muted leading-snug">
          {node.shortLabel}
        </div>
      </button>
    );
  };

  return (
    <article
      id="homelab"
      aria-label="Highlighted Homelab Infrastructure Project"
      className="blueprint-surface border border-bp-rule p-6 sm:p-10 text-bp-ink scroll-mt-28"
    >
      {/* Blueprint Drafting Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-7 border-b border-bp-rule font-mono text-xs uppercase tracking-[0.1em]">
        <span className="inline-flex items-center gap-2 px-2.5 py-1 border border-bp-mint/50 bg-bp-mint/10 text-bp-mint font-medium">
          <span aria-hidden="true">◆</span>
          {homelab.badge}
        </span>
        <span className="text-bp-muted">{homelab.hardwareLine}</span>
      </div>

      {/* Overview + 2x2 Architectural Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
        <div className="lg:col-span-7">
          <h3 className="font-serif text-3xl sm:text-4xl font-bold leading-tight text-bp-ink mb-4">
            {homelab.title}
          </h3>
          <p className="text-bp-muted text-[15px] leading-relaxed">
            {homelab.summary}
          </p>
        </div>

        <dl className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {homelab.specs.map((spec) => (
            <div
              key={spec.label}
              className="bg-bp-panel border border-bp-rule px-4 py-3.5"
            >
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.09em] text-bp-accent">
                {spec.label}
              </dt>
              <dd className="mt-1 font-medium text-[13.5px] text-bp-ink leading-snug">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Interactive Blueprint Workbench */}
      <figure className="m-0 bg-[#0f1418]/90 border border-bp-rule p-4 sm:p-6">
        <div
          role="tablist"
          aria-label="Homelab architecture views"
          className="flex overflow-x-auto gap-1 border-b border-bp-rule mb-6"
          {...({
            focusgroup: "tablist nomemory",
          } as React.HTMLAttributes<HTMLDivElement>)}
        >
          {tabItems.map((tab, idx) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`${uid}-tab-${tab.id}`}
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className="blueprint-tab"
                {...(isSelected
                  ? ({
                      focusgroupstart: "",
                    } as React.ButtonHTMLAttributes<HTMLButtonElement>)
                  : {})}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: Interactive Topology Diagram + Live Node Inspector */}
        <div
          ref={(el) => {
            panelRefs.current.topology = el;
          }}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-topology`}
          {...(activeTab !== "topology"
            ? ({
                hidden: "until-found",
              } as unknown as React.HTMLAttributes<HTMLDivElement>)
            : {})}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Layered Interactive Block Schematic */}
            <div className="lg:col-span-7 space-y-2">
              <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.1em] text-bp-muted mb-2">
                <span>Signal &amp; Traffic Flow</span>
                <span>Select any block to inspect</span>
              </div>

              {/* Layer 01: Edge & Ingress */}
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-bp-muted mb-1">
                  01 // Edge &amp; TLS Ingress
                </div>
                {edgeNode && renderNodeButton(edgeNode, "wide")}
              </div>

              {/* Signal Bus Connector */}
              <div
                aria-hidden="true"
                className="flex items-center justify-center gap-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-bp-muted"
              >
                <span className="h-4 w-px bg-bp-rule" />
                <span>Traefik LB (:80/:443) · DNS-01 + *.lan</span>
                <span className="h-4 w-px bg-bp-rule" />
              </div>

              {/* Layer 02: K3s Cluster Frame */}
              <div className="border border-bp-mint/35 bg-bp-bg/70 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 font-mono text-[10px] uppercase tracking-[0.1em]">
                  <span className="text-bp-mint font-semibold">
                    02 // K3s Cluster · HomeLabNucs (Proxmox VE 9.2)
                  </span>
                  <span className="text-bp-muted">3-Vote Quorum · v1.36.4</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {k3sNodes.map((node) => renderNodeButton(node, "compact"))}
                </div>

                {/* Platform Control Plane Bus */}
                <div className="mt-3 pt-2.5 border-t border-dashed border-bp-rule flex flex-wrap gap-1.5 font-mono text-[10px] text-bp-muted">
                  {[
                    "Flux CD (Webhook)",
                    "Forgejo + 3× DinD CI",
                    "Hermes · Honcho AI",
                    "ESO (1Password SDK)",
                    "Prometheus · Loki · Alloy",
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="px-2 py-0.5 bg-bp-panel/80 border border-bp-rule text-bp-ink/90"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dual Bus Connector */}
              <div
                aria-hidden="true"
                className="grid grid-cols-2 gap-2 py-0.5 text-center font-mono text-[10px] uppercase tracking-[0.08em] text-bp-muted"
              >
                <div className="flex items-center justify-center gap-2">
                  <span className="h-4 w-px border-l border-dashed border-bp-accent/70" />
                  <span>K8s Service Proxy</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <span className="h-4 w-px border-l border-dashed border-bp-mint/70" />
                  <span>NFS · DVR · Backups</span>
                </div>
              </div>

              {/* Layer 03: Proxmox VM Expansion & Appliances */}
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-bp-muted mb-1">
                  03 // VM Expansion &amp; Proxied Appliances
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {expansionNodes.map((node) => renderNodeButton(node, "compact"))}
                </div>
              </div>

              {/* Storage Bus Connector */}
              <div
                aria-hidden="true"
                className="flex items-center justify-center gap-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-bp-muted"
              >
                <span className="h-3.5 w-px bg-bp-rule" />
                <span>Shared Storage &amp; Media Core</span>
                <span className="h-3.5 w-px bg-bp-rule" />
              </div>

              {/* Layer 04: Synology Storage */}
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-bp-muted mb-1">
                  04 // NAS, Plex &amp; Home Automation
                </div>
                {storageNode && renderNodeButton(storageNode, "wide")}
              </div>
            </div>

            {/* Live Selected Node Inspector */}
            <aside
              aria-live="polite"
              aria-label="Selected topology node details"
              className="lg:col-span-5 bg-bp-panel border border-bp-rule border-t-2 border-t-bp-accent p-5 space-y-4"
            >
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-bp-rule font-mono text-[10.5px] uppercase tracking-[0.09em]">
                <span className="text-bp-accent font-semibold">
                  Inspector // Active Node
                </span>
                <span className="text-bp-mint">{selectedNode.status}</span>
              </div>

              <div>
                <h4 className="font-serif text-2xl font-bold text-bp-ink leading-tight">
                  {selectedNode.name}
                </h4>
                <p className="mt-1 font-mono text-xs text-bp-muted">
                  {selectedNode.hardware}
                </p>
              </div>

              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-bp-muted mb-1">
                  Primary Role
                </div>
                <p className="text-sm text-bp-ink leading-relaxed">
                  {selectedNode.role}
                </p>
              </div>

              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-bp-muted mb-2">
                  Key Workloads
                </div>
                <ul className="space-y-1.5 text-[13px] text-bp-ink/90">
                  {selectedNode.workloads.map((workload) => (
                    <li key={workload} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 w-1.5 h-1.5 bg-bp-mint shrink-0"
                      />
                      <span>{workload}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-bp-bg/80 border border-bp-rule border-l-2 border-l-bp-accent p-3.5">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-bp-accent mb-1">
                  Operational Note
                </div>
                <p className="text-xs text-bp-muted leading-relaxed">
                  {selectedNode.opsNote}
                </p>
              </div>
            </aside>
          </div>
        </div>

        {/* TAB 2: AI Stack, Agents & Lab-to-Work Flywheel */}
        <div
          ref={(el) => {
            panelRefs.current.ai = el;
          }}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-ai`}
          {...(activeTab !== "ai"
            ? ({
                hidden: "until-found",
              } as unknown as React.HTMLAttributes<HTMLDivElement>)
            : {})}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {homelab.aiStack.map((item, idx) => (
              <div
                key={item.title}
                className={`bg-bp-panel border border-bp-rule border-l-[3px] p-4 ${
                  idx === homelab.aiStack.length - 1
                    ? "border-l-bp-mint"
                    : "border-l-bp-accent"
                }`}
              >
                <span
                  className={`block font-mono text-[10.5px] uppercase tracking-[0.09em] mb-1 ${
                    idx === homelab.aiStack.length - 1
                      ? "text-bp-mint"
                      : "text-bp-accent"
                  }`}
                >
                  {item.category}
                </span>
                <strong className="block font-serif text-lg font-bold text-bp-ink mb-1.5">
                  {item.title}
                </strong>
                <p className="text-sm text-bp-muted leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* TAB 3: Grouped Nodes & Hardware */}
        <div
          ref={(el) => {
            panelRefs.current.nodes = el;
          }}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-nodes`}
          {...(activeTab !== "nodes"
            ? ({
                hidden: "until-found",
              } as unknown as React.HTMLAttributes<HTMLDivElement>)
            : {})}
        >
          <div className="space-y-5">
            {nodeGroups.map((group) => (
              <div key={group}>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-bp-accent mb-2.5">
                  {group}
                </div>
                <div className="flex flex-col gap-2">
                  {homelab.nodes
                    .filter((node) => node.group === group)
                    .map((node) => (
                      <div
                        key={node.name}
                        className="flex flex-wrap justify-between items-baseline gap-3 px-4 py-3 bg-bp-panel border border-bp-rule font-mono text-xs"
                      >
                        <span className="text-bp-ink">
                          <strong className="font-semibold">{node.name}</strong>{" "}
                          · <span className="text-bp-muted">{node.detail}</span>
                        </span>
                        <span className="text-bp-mint text-[11px]">
                          {node.status}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* TAB 3: GitOps & CI/CD Pipeline */}
        <div
          ref={(el) => {
            panelRefs.current.gitops = el;
          }}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-gitops`}
          {...(activeTab !== "gitops"
            ? ({
                hidden: "until-found",
              } as unknown as React.HTMLAttributes<HTMLDivElement>)
            : {})}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {homelab.gitopsFlow.map((stage) => (
              <div
                key={stage.step}
                className="bg-bp-panel border border-bp-rule border-l-[3px] border-l-bp-accent p-4 text-sm text-bp-muted"
              >
                <strong className="block font-mono text-xs text-bp-ink mb-1.5">
                  {stage.step}
                </strong>
                <p className="leading-relaxed">{stage.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* TAB 4: Observability, Alerting & Secrets */}
        <div
          ref={(el) => {
            panelRefs.current.reliability = el;
          }}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-reliability`}
          {...(activeTab !== "reliability"
            ? ({
                hidden: "until-found",
              } as unknown as React.HTMLAttributes<HTMLDivElement>)
            : {})}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {homelab.reliability.map((item) => (
              <div
                key={item.title}
                className="bg-bp-panel border border-bp-rule border-l-[3px] border-l-bp-mint p-4"
              >
                <span className="block font-mono text-[10.5px] uppercase tracking-[0.09em] text-bp-mint mb-1">
                  {item.category}
                </span>
                <strong className="block font-serif text-lg font-bold text-bp-ink mb-1.5">
                  {item.title}
                </strong>
                <p className="text-sm text-bp-muted leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* TAB 5: Live *.lan Services */}
        <div
          ref={(el) => {
            panelRefs.current.services = el;
          }}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-services`}
          {...(activeTab !== "services"
            ? ({
                hidden: "until-found",
              } as unknown as React.HTMLAttributes<HTMLDivElement>)
            : {})}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {homelab.services.map((svc) => (
              <div
                key={svc.host}
                className="flex flex-col justify-between gap-2 px-4 py-3 bg-bp-panel border border-bp-rule font-mono text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <strong className="font-semibold text-bp-ink">
                    {svc.host}
                  </strong>
                  <span className="text-[10.5px] uppercase tracking-[0.06em] text-bp-mint">
                    ns/{svc.namespace}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-bp-muted">
                  <span className="font-sans text-[13px] text-bp-muted">
                    {svc.description}
                  </span>
                  <span className="shrink-0 px-1.5 py-0.5 border border-bp-rule text-[10px] uppercase text-bp-accent">
                    {svc.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <figcaption className="visually-hidden">
          Interactive architecture diagram and technical reference of Bryan
          Shelton&apos;s Proxmox VE and K3s homelab topology, hardware nodes,
          webhook-driven GitOps pipeline, observability and secrets stack, and
          self-hosted .lan services.
        </figcaption>
      </figure>
    </article>
  );
}
