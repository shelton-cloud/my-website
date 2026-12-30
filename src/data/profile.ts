export type ProjectCategory = 'media' | 'family' | 'cli';

export interface GitHubProject {
    title: string;
    categoryLabel: string;
    categories: ProjectCategory[];
    description: string;
    tech: string[];
    badgeLabel: string;
    badgeTone: 'public' | 'homelab' | 'private';
    repoUrl?: string;
}

export interface MusicTrack {
    title: string;
    artist: string;
    src: string;
    image: string;
    description: string;
}

export interface PersonalSnapshot {
    fig: string;
    title: string;
    location: string;
    caption: string;
    src?: string;
    alt?: string;
    placement: 'home' | 'music';
}

export interface TopologyNode {
    id: string;
    tier: 'edge' | 'k3s' | 'expansion' | 'storage';
    name: string;
    shortLabel: string;
    hardware: string;
    role: string;
    status: string;
    workloads: string[];
    opsNote: string;
}

export const profile = {
    name: "Bryan Shelton",
    title: "AV Engineer III – Tech Lead (ITAV) at Riot Games",
    issueLabel: "Los Angeles · Vol. 2026",
    kicker: "IT Systems Engineer · ITAV Tech Lead @ Riot Games · Homelab Architect",
    headline: {
        prefix: "I bring",
        emphasis: "IT engineering",
        suffix: "to ProAV, racks, and the software that runs them."
    },
    contact: {
        phone: "(323) 714-2737",
        email: "bryan.shelton@gmail.com",
        location: "Los Angeles, CA 90064"
    },
    bio: [
        "Over twelve years at Riot Games, I've grown from enterprise Mac support into Tech Lead on our ITAV team—a tip-of-the-spear group operating at the forefront of SaaS, IT/AV, ProAV, and small broadcast systems. I'm an IT engineer through and through who loves AV: keeping ~900 spaces and 2,000+ endpoints running means backing the hardware with Python automation, Crestron SIMPL# Pro control, fleet telemetry, and AI-assisted diagnostics—while leading a bi-weekly AI Show & Tell across IT Operations.",
        "I want to see the AV industry flourish by embracing modern IT practices, real software engineering, and practical AI tooling—and a core goal of mine is taking what we're building onto an AV conference stage to share that playbook. Before LA, I moved from Houston to play guitar, bass, and drums in touring bands. Off the clock, that curiosity lives in my five-NUC Proxmox & K3s homelab (my testing ground for Hermes agents, self-hosted & API models, and family web apps), terminal tools, and home-recorded demos—shared with my wife, our kid, and our three-legged rescue dog Ripley."
    ],
    highlights: [
        { value: "~900", label: "Global Spaces Supported" },
        { value: "2,000+", label: "ITAV Endpoints & Nodes" },
        { value: "5× NUC", label: "Proxmox & K3s Homelab" },
        { value: "12+ Yrs", label: "Enterprise IT & AV Ops" }
    ],
    homelab: {
        badge: "Featured Architecture · Self-Hosted Homelab",
        hardwareLine: "5× Intel NUC (PVE 9.2) · K3s v1.36.4 · Flux CD · DS920+",
        title: "Proxmox VE, Bare-Metal K3s & GitOps Platform",
        summary:
            "My homelab is where I run family apps, AI agents, and AV×IT experiments like real production infrastructure—and it directly fuels my day-job output. Three Intel NUC i7 nodes run bare-metal K3s on Proxmox VE 9.2 alongside two NUC i5 VM expansion hosts, Firewalla Purple, and a Synology DS920+ NAS. Secured with passkey-only OIDC/ForwardAuth SSO (Pocket ID + Tinyauth), Pod Security Admission across 41 namespaces, default-deny NetworkPolicies, 1Password ESO, and an HA Cloudflare Tunnel with split-horizon local DNS—plus it's my active AI proving ground for the Hermes agent, Honcho memory, and agentic coding workflows.",
        specs: [
            { label: "Compute & Virtualization", value: "3× NUC i7 (K3s) + 2× NUC i5 (PVE VMs)" },
            { label: "AI Lab & Agents", value: "Hermes · Honcho (pgvector) · Self-Hosted & API LLMs" },
            { label: "GitOps, Auth & Security", value: "Forgejo → Flux · Pocket ID / Tinyauth · PSA + NetPol · 1Password ESO" },
            { label: "Edge & Observability", value: "Cloudflare Tunnel · Firewalla Split-DNS · Prometheus · Grafana · Loki" }
        ],
        topology: [
            {
                id: "edge",
                tier: "edge",
                name: "Firewalla Purple · Cloudflare Tunnel · Traefik",
                shortLabel: "Zero-Trust Edge & Ingress",
                hardware: "Firewalla Purple Gateway + HA cloudflared + K3s Traefik LB",
                role: "Split-Horizon DNS, Outbound WAN Tunnel, VPN & TLS Termination",
                status: "ZERO-TRUST · SPLIT-DNS",
                workloads: ["Firewalla Split-Horizon dnsmasq & WireGuard", "HA Cloudflare Tunnel (QUIC, Zero Open Ports)", "Traefik Ingress + Tinyauth ForwardAuth", "cert-manager (DNS-01) + CAA & US Geo-WAF"],
                opsNote: "Zero open router ports. LAN and WireGuard traffic resolves locally via Firewalla split-horizon DNS, while an outbound HA Cloudflare Tunnel exposes only selected family apps behind passkey SSO."
            },
            {
                id: "pve-01",
                tier: "k3s",
                name: "pve-01",
                shortLabel: "K3s Control Plane",
                hardware: "Intel NUC 11th Gen i7 · Proxmox VE 9.2 / Debian 13",
                role: "K3s Server Node (v1.36.4+k3s1)",
                status: "SERVER · ONLINE",
                workloads: ["Kubernetes API & Flux CD Controllers", "Pocket ID (Passkey OIDC) & Tinyauth SSO", "41 PSA Namespaces & 73 NetworkPolicies", "cert-manager & 1Password ESO"],
                opsNote: "Primary K3s control plane in the 3-vote HomeLabNucs Proxmox cluster—always drained and upgraded last during rolling maintenance."
            },
            {
                id: "pve-02",
                tier: "k3s",
                name: "pve-02",
                shortLabel: "K3s Worker",
                hardware: "Intel NUC 11th Gen i7 · Proxmox VE 9.2 / Debian 13",
                role: "K3s Agent / Application & Observability Worker",
                status: "AGENT · APPS + METRICS",
                workloads: ["Prometheus, Grafana, Loki & Alloy", "SignalLab & Honcho (pgvector)", "Hermes Agent Workflows", "HomeFood, PlantWeb & Movie Night"],
                opsNote: "First node targeted during rolling PVE and K3s upgrades; runs production web apps, monitoring workloads, and multi-env overlays."
            },
            {
                id: "pve-03",
                tier: "k3s",
                name: "pve-03",
                shortLabel: "K3s Worker + Forgejo",
                hardware: "Intel NUC 11th Gen i7 · Proxmox VE 9.2 / Debian 13",
                role: "K3s Agent / Canonical Git, OCI Registry & CI",
                status: "AGENT · GIT + CI",
                workloads: ["Forgejo Git + OCI Registry", "3× DinD Forgejo Action Runners", "Renovate Bot CronJob", "Joplin & Threadfin IPTV Proxy"],
                opsNote: "Hosts the node-pinned local-path PV for canonical Forgejo repositories and container builds, mirrored automatically to GitHub."
            },
            {
                id: "vm-hosts",
                tier: "expansion",
                name: "pve-vm-01 / pve-vm-02",
                shortLabel: "Proxmox VM Hosts",
                hardware: "2× Intel NUC 10th Gen i5 · 512 GB Local NVMe Each",
                role: "Dedicated Hypervisor Pool & Terraform IaC Target",
                status: "PVE 9.2 · TERRAFORM",
                workloads: ["Immich Photo Server VM (K8s-proxied)", "Terraform bpg/proxmox Cloud-Init Scaffold", "Isolated Lab & Test VMs"],
                opsNote: "Kept intentionally separate from the K3s worker pool; VMs run on fast local NVMe rather than NFS for predictable database and media I/O."
            },
            {
                id: "retrobox",
                tier: "expansion",
                name: "Gigabyte BRIX (RetroBox)",
                shortLabel: "21-Ch Cable Appliance",
                hardware: "Gigabyte BRIX · Minimal Debian 13 + Cage Wayland Kiosk",
                role: "Dedicated Living-Room Cable TV & Music Radio Appliance",
                status: "21 CH · PLEX DVR BRIDGE",
                workloads: ["21 Local 24/7 Channels + WeatherSTAR 4000", "90s Commercial & Bumper Engine", "K8s Service/Endpoints Reverse Proxy", "Threadfin → Plex Live TV/DVR"],
                opsNote: "Deployed via SSH from Forgejo CI and surfaced cleanly inside cluster ingress via K8s Service/Endpoints alongside Threadfin XMLTV guide sync."
            },
            {
                id: "ds920",
                tier: "storage",
                name: "Synology DS920+",
                shortLabel: "4-Bay RAID NAS",
                hardware: "Synology DS920+ 4-Bay RAID NAS",
                role: "Shared Storage, Media Core & Home Automation",
                status: "NAS · PLEX · HA",
                workloads: ["Plex Media Server", "Home Assistant", "NFS Backup Exports", "Synology Drive & Office"],
                opsNote: "Offloads heavy media storage, Plex, and Home Assistant from the NUCs while backing cluster exports and household archives."
            }
        ] as TopologyNode[],
        nodes: [
            { group: "K3s Cluster · HomeLabNucs", name: "pve-01", detail: "NUC 11th-Gen i7 · PVE 9.2 · K3s Control Plane", status: "v1.36.4 · SERVER" },
            { group: "K3s Cluster · HomeLabNucs", name: "pve-02", detail: "NUC 11th-Gen i7 · PVE 9.2 · K3s Worker Agent", status: "APPS + PLG STACK" },
            { group: "K3s Cluster · HomeLabNucs", name: "pve-03", detail: "NUC 11th-Gen i7 · PVE 9.2 · Forgejo + DinD Runners", status: "GIT + OCI + CI" },
            { group: "Proxmox VM Expansion", name: "pve-vm-01 / 02", detail: "2× NUC 10th-Gen i5 · 512 GB Local NVMe · Terraform Scaffold", status: "VM HOSTS · IMMICH" },
            { group: "Edge, Storage & Appliances", name: "Firewalla Purple", detail: "LAN Gateway · Local DNS · Firewall · VPN", status: "EDGE ROUTER" },
            { group: "Edge, Storage & Appliances", name: "Synology DS920+", detail: "4-Bay RAID NAS · Plex · Home Assistant · NFS", status: "STORAGE + MEDIA" },
            { group: "Edge, Storage & Appliances", name: "Gigabyte BRIX", detail: "Debian 13 Cage Kiosk · RetroBox 21-Ch Appliance", status: "K8S PROXIED" }
        ],
        gitopsFlow: [
            {
                step: "1. Commit + Gitleaks",
                detail: "Local pre-commit hooks and Forgejo Actions PR gates block leaked secrets and validate Kustomize builds before merge."
            },
            {
                step: "2. Forgejo CI + OCI",
                detail: "3-replica DinD runners build container images, push to the private Forgejo OCI registry, and mirror commits to GitHub."
            },
            {
                step: "3. Webhook → Flux CD",
                detail: "Push webhooks hit forgejo-receiver to trigger immediate Flux reconciliation (TLS infra first, apps second) with 10m fallback."
            },
            {
                step: "4. Overlays + Renovate",
                detail: "Kustomize isolates dev, staging, and prod namespaces while a scheduled Renovate CronJob auto-merges green non-major PRs."
            }
        ],
        aiStack: [
            {
                category: "Autonomous Agent & Memory",
                title: "Hermes Agent + Honcho (pgvector)",
                detail: "Running the Hermes agent alongside self-hosted Honcho memory (API, async Python deriver, and pgvector PostgreSQL) to keep persistent cross-session context across homelab ops, builds, and Discord alerts."
            },
            {
                category: "Hybrid Model Strategy",
                title: "Self-Hosted & Frontier API Models",
                detail: "Evaluating and routing workloads across both self-hosted open-weight models and cloud API models (Gemini, Claude, and embedding pipelines) to test privacy, latency, cost, and real-world engineering reliability."
            },
            {
                category: "Agentic Coding & Tooling",
                title: "Coding Agents, MCP & Custom Skills",
                detail: "Hands-on daily workflow with modern agentic coding tools (Hermes, Antigravity, Claude Code), custom MCP integrations, reusable SKILL.md playbooks, and LLM-curated Obsidian vaults."
            },
            {
                category: "Lab → Work Multiplier",
                title: "IT Operations AI Leadership & Show & Tell",
                detail: "What I test at home ships directly into work output—powering multi-agent IT/AV diagnostics and fueling the bi-weekly IT Operations Google Meet Show & Tell I run covering the how, what, and why of AI from basics to advanced coding agents."
            }
        ],
        reliability: [
            {
                category: "Observability Stack",
                title: "Prometheus · Grafana · Loki · Alloy",
                detail: "kube-prometheus-stack scrapes cluster and Forgejo metrics while Grafana Alloy ships pod logs to Loki, backed by custom cert-manager, Renovate, and Forgejo PrometheusRules."
            },
            {
                category: "Alerting & Watchdog",
                title: "Alertmanager → Discord + Healthchecks",
                detail: "Alertmanager routes critical and warning severities to dedicated Discord webhooks and sends a 2-minute Watchdog dead-man's ping to Healthchecks so silent failures get caught."
            },
            {
                category: "Secrets Management",
                title: "External Secrets + 1Password SDK",
                detail: "External Secrets Operator syncs credentials from 1Password via a namespace-allowlisted ClusterSecretStore—keeping raw secrets out of Git while enabling declarative rollouts."
            },
            {
                category: "Zero-Trust Auth & Hardening",
                title: "Pocket ID · Tinyauth · PSA · NetworkPolicies · Cloudflare Tunnel",
                detail: "Passkey-only OIDC (Pocket ID) and Traefik ForwardAuth (Tinyauth) guard admin, pre-prod, and native OIDC apps (Grafana, Forgejo, Vikunja, Immich). All 41 app namespaces enforce Pod Security Admission with 73 default-deny ingress NetworkPolicies, zero open router ports, Gitleaks gates, and an HA Cloudflare Tunnel."
            }
        ],
        services: [
            { host: "id.lan", description: "Passkey-only OIDC identity provider (Pocket ID)", namespace: "pocket-id", category: "Auth & Edge" },
            { host: "auth.lan", description: "Traefik ForwardAuth SSO gateway (Tinyauth)", namespace: "pocket-id", category: "Auth & Edge" },
            { host: "forgejo.lan", description: "Canonical Git server, OCI registry & Actions CI (Native OIDC)", namespace: "forgejo", category: "Platform" },
            { host: "monitor.lan", description: "Grafana (Native OIDC), Prometheus, Loki & Alertmanager", namespace: "monitoring", category: "Platform" },
            { host: "signallab.lan", description: "AV × IT interactive training academy (34 labs)", namespace: "signallab", category: "Custom App" },
            { host: "honcho.lan", description: "Self-hosted AI agent memory service (pgvector)", namespace: "honcho", category: "AI & Data" },
            { host: "retrobox.lan", description: "21-ch 90s Cable TV appliance + Threadfin DVR", namespace: "retrobox", category: "Media" },
            { host: "immich.lan", description: "VM-backed self-hosted photo & video library (Native OIDC)", namespace: "immich", category: "Media" },
            { host: "homefood.lan", description: "Costco Meal Planner (WAN via Cloudflare Tunnel + Passkey SSO)", namespace: "homefood", category: "Family App" },
            { host: "movienight.lan", description: "Plex/TMDB family movie picker & rating archive", namespace: "movienight", category: "Family App" },
            { host: "plantweb.lan", description: "Local-first plant care tracker (React 19 + Vite)", namespace: "plantweb", category: "Family App" },
            { host: "docs.lan", description: "Private MkDocs family & homelab knowledge hub", namespace: "docs", category: "Docs & Ops" },
            { host: "vikunja.lan", description: "Self-hosted shared task & project tracker", namespace: "vikunja", category: "Utilities" },
            { host: "joplin.lan", description: "PostgreSQL-backed encrypted note sync server", namespace: "joplin", category: "Utilities" }
        ]
    },
    githubProjects: [
        {
            title: "SignalLab",
            categoryLabel: "AV × IT Academy · K3s",
            categories: ["cli", "media"],
            description:
                "An interactive engineering academy built for IT, DevOps, and AV pros—packing 8 channel tracks, 34 hands-on labs, a split-pane terminal simulator, Mermaid signal topologies, and an AV × IT Signal Translation Matrix.",
            tech: ["React", "TypeScript", "Mermaid", "Vitest", "K3s"],
            badgeLabel: "signallab.lan",
            badgeTone: "homelab"
        },
        {
            title: "TUI Music",
            categoryLabel: "Terminal Audio",
            categories: ["media", "cli"],
            description:
                "A retro terminal music player built to sit neatly inside a tmux pane. Streams from my Synology NAS or YouTube Music through mpv & yt-dlp with a cassette tape animation—available in both Python and a zero-CGO static Go binary.",
            tech: ["Go", "Python", "mpv", "yt-dlp"],
            badgeLabel: "Public on GitHub ↗",
            badgeTone: "public",
            repoUrl: "https://github.com/shelton-cloud/tui-music"
        },
        {
            title: "RetroBox (BRIX Cable Box)",
            categoryLabel: "21-Ch Living Room Appliance",
            categories: ["media"],
            description:
                "My 90s living-room cable box appliance running Debian 13 + Cage Wayland kiosk on a Gigabyte BRIX. Streams 21 local 24/7 channels (WeatherSTAR 4000, NAS-FM radio, movies & TV) with context-aware 90s mid-roll commercials, TMDB metadata, Griffin PowerMate knob control, and a Threadfin → Plex Live TV/DVR bridge.",
            tech: ["Node.js", "React", "FFmpeg", "Debian Kiosk", "Threadfin"],
            badgeLabel: "retrobox.lan",
            badgeTone: "homelab"
        },
        {
            title: "Honcho Memory Stack",
            categoryLabel: "Self-Hosted AI · K3s",
            categories: ["cli"],
            description:
                "Self-hosted agent memory platform running in K3s with an API service, asynchronous Python derivation worker, Gemini embeddings, and pgvector-backed PostgreSQL for persistent cross-session AI context.",
            tech: ["Python", "pgvector", "PostgreSQL", "Gemini", "K3s"],
            badgeLabel: "honcho.lan",
            badgeTone: "homelab"
        },
        {
            title: "Costco Meal Planner (HomeFood)",
            categoryLabel: "Deployed on K3s",
            categories: ["family"],
            description:
                "A family web app built to make bulk Costco runs actually work for weekly dinners. Tracks pantry stock, plans meals around what we bought in bulk, and outputs smart shopping lists—continuously deployed via Flux CD.",
            tech: ["Next.js 16", "FastAPI", "SQLModel", "SQLite"],
            badgeLabel: "homefood.lan",
            badgeTone: "homelab"
        },
        {
            title: "Family Movie Night",
            categoryLabel: "Deployed on K3s",
            categories: ["family", "media"],
            description:
                "A Plex & TMDB-integrated Saturday night movie picker with a slot-machine selector and family rating archive—turning couch indecision into a running household log deployed across dev, staging, and prod overlays.",
            tech: ["Next.js", "TypeScript", "Plex API", "TMDB"],
            badgeLabel: "movienight.lan",
            badgeTone: "homelab"
        },
        {
            title: "PlantWeb",
            categoryLabel: "Deployed on K3s",
            categories: ["family"],
            description:
                "A local-first plant care tracker I built for my wife to manage our indoor jungle. Includes watering schedules, species lighting notes, and a photo growth timeline backed by IndexedDB, paired with an iOS companion app.",
            tech: ["React 19", "Vite", "Zustand", "IndexedDB"],
            badgeLabel: "plantweb.lan",
            badgeTone: "homelab"
        },
        {
            title: "Family Finance Dashboard",
            categoryLabel: "Privacy-First Finance",
            categories: ["family"],
            description:
                "A personal budgeting and net-worth tracker powered directly by a private Google Sheet—combining clean Recharts visuals with full ownership of our household numbers and zero third-party finance SaaS.",
            tech: ["Next.js 16", "TypeScript", "Recharts", "Google Sheets"],
            badgeLabel: "Private Repo",
            badgeTone: "private"
        },
        {
            title: "Tournament Scoreboard",
            categoryLabel: "Live Stream Overlay UI",
            categories: ["media"],
            description:
                "A fast, broadcast-styled scoreboard that turns live Google Sheets CSV rows into themed match overlays for League of Legends, VALORANT, and 2XKO—built for quick event setup without spinning up a backend.",
            tech: ["React 19", "Vite", "Tailwind CSS", "Vercel"],
            badgeLabel: "Private Repo",
            badgeTone: "private"
        },
        {
            title: "Human (LLM Wiki Vault)",
            categoryLabel: "Personal Knowledge",
            categories: ["cli"],
            description:
                "An Obsidian vault modeled on Karpathy's LLM Wiki architecture—ingesting articles, homelab docs, and technical notes into an agent-curated personal encyclopedia.",
            tech: ["Obsidian", "LLM Wiki", "Markdown"],
            badgeLabel: "Private Repo",
            badgeTone: "private"
        }
    ] as GitHubProject[],
    tracks: [
        {
            title: "Goode Co",
            src: "/goodeco.mp3",
            artist: "Life as Lions",
            description: "Driving guitars and loud drums tracked in a garage studio back in 2012—captures the raw live energy of our touring days.",
            image: "/album-goodeco.png"
        },
        {
            title: "Rock Shock and Load",
            src: "/rockshockload.mp3",
            artist: "Thee Armada",
            description: "Funk grooves colliding with heavy fuzz. Born out of a late-night rehearsal jam that accidentally stretched into a 10-minute epic.",
            image: "/album-rockshock.png"
        },
        {
            title: "Three Shades of Me",
            src: "/threeshades.mp3",
            artist: "Ignite the Morning",
            description: "Layered guitars and a slow-burn melodic build—written and recorded solo across guitar, bass, and drums.",
            image: "/album-threeshades.png"
        }
    ] as MusicTrack[],
    personal: {
        journey: "From Houston stages to Los Angeles server racks and control rooms—engineering the signal chain turned out to be just as rewarding as playing through it.",
        intro: "Tech is what I do, and I genuinely love it—but it's not the whole picture. Before enterprise IT and ProAV systems, I moved from Houston to Los Angeles to play guitar, bass, and drums in touring bands. Today I'm a husband, a dad, a sci-fi lifer, and someone who still writes song demos at home once the house quiets down.",
        family: "Happily married for 4 years (together for 10) and proud dad to a 3.5-year-old who keeps life loud, funny, and grounded in the best possible way.",
        pets: "Ripley: our three-legged rescue dog, named after Ellen Ripley from Alien(s)—because tough is an understatement.",
        whyIBuild: "Most of my weekend apps start at the kitchen table—figuring out Costco dinners, picking a Saturday movie, or tracking houseplants for my wife. Good tech should serve real life, not compete with it.",
        music: "Former touring musician. I still play guitar, bass, and drums, and writing song demos at home remains my primary creative outlet.",
        musicStory: "Playing in touring bands taught me how to troubleshoot under pressure, listen to the whole room, and care about every link in a signal chain. Even though my day job is IT and AV systems, recording guitar, bass, and drum demos at home is still where I reset.",
        instruments: [
            { type: "Stringed", name: "Guitar", detail: "Primary instrument, riff factory, and songwriting anchor." },
            { type: "Low-End", name: "Bass", detail: "Holding down the pocket and gluing rhythm to melody." },
            { type: "Percussive", name: "Drums", detail: "Timing, dynamics, and the raw live energy of a room." }
        ],
        snapshots: [
            {
                fig: "Fig. 02",
                title: "Ripley",
                location: "Los Angeles, CA",
                caption: "Our three-legged rescue dog and household mascot—one blue eye, one brown eye, and named after Ellen Ripley for obvious reasons.",
                src: "/photo-ripley.jpg",
                alt: "Ripley, a three-legged rescue dog with one blue eye and one brown eye wearing a bandana on the couch",
                placement: "home"
            },
            {
                fig: "Fig. 03",
                title: "The Home Rig",
                location: "Home Studio",
                caption: "Six-slot touring vault, wall-mounted pedals, Orange + Egnater cabs, and an indoor jungle right beside it.",
                src: "/photo-home-rig.jpg",
                alt: "Bryan Shelton's home guitar rig with an Orange and Egnater amp stack, multi-guitar rack, wall-mounted pedal shelves, and houseplant",
                placement: "home"
            },
            {
                fig: "Fig. 04",
                title: "On the Course",
                location: "Golf",
                caption: "Zero screens, fresh grass, carry bag, and a Mario tee—getting out for a round whenever the calendar opens up.",
                src: "/photo-golf.jpg",
                alt: "Bryan Shelton standing on a sunlit golf fairway in a Mario t-shirt, hat, sunglasses, and golf glove with a wedge and carry bag",
                placement: "home"
            },
            {
                fig: "Fig. 05",
                title: "House of Blues (~2015)",
                location: "Live on Stage",
                caption: "Last time playing live under the House of Blues lights—loud amps, tight pockets, and the energy that pulled me into audio and systems in the first place.",
                src: "/photo-house-of-blues.jpg",
                alt: "Black-and-white live concert photograph performing on stage under the House of Blues sign around 2015",
                placement: "music"
            }
        ] as PersonalSnapshot[],
        obsessions: [
            {
                tag: "Cinema & Sci-Fi",
                title: "Alien(s) & Late-90s Nostalgia",
                detail: "Massive Alien franchise fan (hence Ripley) with a soft spot for practical effects, dark sci-fi, and Saturday family movie nights."
            },
            {
                tag: "Outdoors",
                title: "Golf (Mario Tee Optional)",
                detail: "I love getting out on the course whenever I get the chance—nothing beats a few screen-free hours chasing a good round in the sun."
            },
            {
                tag: "Gaming",
                title: "League of Legends & Call of Duty",
                detail: "Longtime gamer—whether queuing up with friends or admiring how live games and tech communities bring people together."
            },
            {
                tag: "Combat Sports",
                title: "Strategy, Grit & Live Events",
                detail: "Big fan of combat sports—drawn to the chess-match preparation, discipline, and electricity of a big fight card."
            }
        ],
        currently: [
            { label: "Home Base", value: "Westside Los Angeles (Houston roots)" },
            { label: "On Repeat", value: "Heavy guitars, 90s alt-rock & funk grooves" },
            { label: "Weekend Ritual", value: "Family movie nights, Ripley walks & the occasional round of golf" },
            { label: "Long-Term Goal", value: "Speaking on stage at an AV industry conference" }
        ],
        hobbies: [
            "Golf",
            "Bare-Metal Homelab",
            "Sci-Fi & Movies (Huge Alien Fan)",
            "Gaming (League & CoD)",
            "Combat Sports",
            "Home Studio Recording"
        ]
    },
    experience: [
        {
            company: "Riot Games",
            team: "ITAV Engineering",
            role: "AV Engineer III – Tech Lead",
            period: "2026 – Present",
            responsibilities: [
                "Technical Leadership & Systems Architecture: Tech Lead on Riot Games' Enterprise ITAV team spanning SaaS collaboration platforms, enterprise IT infrastructure, ProAV, and small broadcast systems—owning the team's software monorepo across C#/.NET (Crestron SIMPL# Pro), BPMN workflow orchestration, React/Node.js operational dashboards, and Python automation.",
                "Fleet Automation & Proactive Monitoring: Designed and shipped an automated daily conference-room health-sweep platform across 196 spaces using headless monitoring agents to verify network connectivity, USB peripherals, audio, and video—delivering real-time fleet observability, configuration drift detection, and Slack alerting.",
                "AI Engineering & Telemetry Tooling: Engineered an internal multi-agent AI operations orchestrator (Google ADK) for IT/AV diagnostics and small-broadcast workflows, alongside a real-time endpoint telemetry dashboard for managed media systems.",
                "AI Enablement & IT Operations Leadership: Recognized AI champion across IT Operations; founded and host a bi-weekly IT AI Show & Tell (Google Meet) teaching engineers and analysts practical AI workflows from everyday productivity basics to advanced agentic coding tools.",
                "Global Architecture & Efficiency Roadmap: Architecting global automated room-sweep diagnostics and IT asset lifecycle management across ~900 spaces and 2,000+ endpoints worldwide—projected to save 312 engineering hours annually."
            ],
            current: true
        },
        {
            company: "Riot Games",
            team: "ITAV Engineering",
            role: "AV Engineer II",
            period: "2024 – 2025",
            responsibilities: [
                "Enterprise Endpoint Management (MDM Migration): Spearheaded the zero-touch migration of 150+ AV and room-compute endpoints from SCCM to Microsoft Intune, modernizing device provisioning, OS patching, security compliance, and remote fleet administration.",
                "Large-Scale Campus Infrastructure Delivery: Directed end-to-end IT/AV technology deployments across two flagship 10-floor Los Angeles campus buildings, delivering 148+ cloud-managed Google Meet conference rooms and networked digital signage.",
                "Networked AV-over-IP (AVoIP) Engineering: Architected a dedicated Crestron NVX AV-over-IP matrix for the Global Game Capture lab, providing deterministic, ultra-low-latency signal routing across multi-platform gaming and workstation environments.",
                "Global Event IT & Infrastructure Lead: Served as on-site IT/AV Tech Lead in Seoul, South Korea for a 50+ creator international marketing event—engineering local networking, capture rigs, and production workstations to maintain 100% uptime for unreleased game demos."
            ],
            current: false
        },
        {
            company: "Riot Games",
            team: "ITAV Engineering",
            role: "AV Engineer I",
            period: "2022 – 2023",
            responsibilities: [
                "Global SaaS Collaboration Standardization: Standardized cloud-managed Google Meet hardware, room policies, and remote administration across 600+ conference rooms globally, improving fleet reliability and support scalability.",
                "Studio & Small Broadcast Systems Integration: Engineered and launched Riot's Phase 1 internal broadcast studio and a high-fidelity audio mixing, screening, and post-production room, integrating enterprise IP networking with ProAV and live-production workflows.",
                "Hardware Lifecycle & Multi-Site Rollouts: Led a 200-unit room-compute hardware refresh (Gigabyte BRIX to Intel NUC) and delivered turnkey IT/AV infrastructure for regional office openings in Seattle and St. Louis."
            ],
            current: false
        },
        {
            company: "Riot Games",
            team: "Enterprise IT & Media Systems",
            role: "Media Systems Support Analyst",
            period: "2015 – 2021",
            responsibilities: [
                "Incident Reduction & Operational Standards: Authored repeatable IT/AV build, cabling, and preventive maintenance standards that drove a 65% reduction in support ticket volume across the Los Angeles campus.",
                "Automated QA & Health Dashboards: Developed a custom software QA application to automate endpoint health checks and report real-time room status to a centralized operational dashboard.",
                "Enterprise Tier 2/3 Support: Delivered escalated IT, networking, and AV systems troubleshooting across an enterprise environment of 1,500+ employees using ServiceNow and Jira."
            ],
            current: false
        },
        {
            company: "Riot Games",
            team: "Enterprise IT Operations",
            role: "IT Specialist",
            period: "2013 – 2015",
            responsibilities: [
                "macOS Fleet Management & Endpoint Support: Served as primary macOS systems specialist at Riot Games HQ—managing Apple enterprise device deployment with JAMF (Casper), hardware diagnostics, account troubleshooting, and Tier 1/2 IT operations."
            ],
            current: false
        }
    ],
    skills: {
        "Enterprise IT, Endpoint & SaaS": [
            "Microsoft Intune", "SCCM", "JAMF (macOS MDM)", "Google Workspace", "Networking & VLANs", "Zero-Touch Provisioning", "ServiceNow", "Jira", "IT Asset Lifecycle", "Traefik & TLS"
        ],
        "Software, Automation & Infrastructure": [
            "Python", "TypeScript", "JavaScript", "C# / .NET", "Go", "React", "Next.js", "Node.js", "FastAPI", "Docker", "Kubernetes (K3s)", "GitOps (Flux CD)", "CI/CD Pipelines", "Prometheus & Grafana", "Loki & Alerting"
        ],
        "ProAV, Control & Small Broadcast": [
            "Crestron NVX (AVoIP)", "Crestron SIMPL# Pro", "NDI", "TriCaster", "Biamp DSP", "Midas M32 / Yamaha Consoles", "Small-Studio Broadcast Systems", "Digital Signage (MagicInfo)"
        ],
        "Cloud AV Platforms & AI Operations": [
            "Google Meet Hardware", "Crestron XiO Cloud", "Logitech Sync", "Robin & Symphony", "Google ADK (Multi-Agent)", "Hermes Agent & Honcho", "Self-Hosted & API LLMs", "Agentic Coding & MCP", "AI Enablement & Training"
        ]
    },
    education: [
        {
            school: "University of Houston-Downtown",
            period: "2010 – 2012"
        },
        {
            school: "Lone Star University",
            period: "2004 – 2006"
        }
    ],
    certifications: [
        "JAMF: Certified Casper Technician (CCT)",
        "Apple: Certified Mac Technician"
    ],
    social: [
        { name: "GitHub", url: "https://github.com/shelton-cloud" },
        { name: "LinkedIn", url: "https://www.linkedin.com/in/bryan-shelton-b3a9241b/" },
        { name: "SoundCloud", url: "https://soundcloud.com/bryanshelton" },
        { name: "Email", url: "mailto:bryan.shelton@gmail.com" }
    ]
};
