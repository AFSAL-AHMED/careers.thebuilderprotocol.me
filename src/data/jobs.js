export const PILLARS = ['All', 'TBP Labs', 'TBP Research', 'TBP Community', 'TBP Venture'];

export const JOBS = [
  {
    id: 'founding-ai-agentic-systems-engineer',
    title: 'Founding AI & Agentic Systems Engineer',
    pillar: 'TBP Labs',
    location: 'Remote',
    type: 'Full-time / Equity',
    employmentType: 'FULL_TIME',
    stack: ['Python', 'TypeScript', 'LangGraph', 'MCP', 'Eval Harnesses'],
    compensation: '$140k – $185k + Equity',
    datePosted: '2026-12-01',
    summary:
      'Architect open-source multi-agent orchestration runtimes, deterministic evaluation harnesses, and tool-use protocols shipped under TBP Labs.',
    overview:
      'You will own the core execution engine behind TBP Labs’ open-source agentic infrastructure. Rather than building thin prompt wrappers, you will design reproducible evaluation pipelines, sandboxed tool-execution runtimes, and structured memory layers that other developers can fork and run locally.',
    deliverables90Days: [
      'Ship v0.2 of our open-source agent evaluation & trace-replay CLI with reproducible benchmark suites.',
      'Design and harden sandboxed MCP tool-calling primitives with sub-200ms dispatch overhead.',
      'Publish two deep-dive technical RFCs and reference architectures on failure modes in long-horizon agent loops.',
      'Collaborate with TBP Research to turn benchmark findings into public datasets and reproducible repos.',
    ],
    whatWeLookFor: [
      'Production experience building LLM/agent systems, tool-use routers, or compiler/runtime infrastructure.',
      'Strong command of Python and TypeScript, plus comfort reading papers and translating them into clean code.',
      'A public track record of shipped repos, benchmarks, or technical postmortems (negative results included).',
      'Bias toward async written specs, deterministic testing, and minimal dependencies.',
    ],
  },
  {
    id: 'technical-curriculum-research-editor',
    title: 'Technical Curriculum & Research Editor',
    pillar: 'TBP Research',
    location: 'Remote',
    type: 'Fellowship / Part-time',
    employmentType: 'CONTRACTOR',
    stack: ['Technical Writing', 'Systems Architecture', 'MDX', 'LaTeX', 'Git'],
    compensation: '$4,500 – $6,500 / mo (Fellowship)',
    datePosted: '2026-12-03',
    summary:
      'Turn raw engineering breakthroughs, failed experiments, and systems papers into rigorous open-access guides on learn.thebuilderprotocol.me.',
    overview:
      'TBP Research exists to bridge the gap between academic preprints and production systems. You will work directly with labs engineers and external fellows to edit, structure, and co-author deep technical monographs, interactive walkthroughs, and reproducible reference labs.',
    deliverables90Days: [
      'Publish 4 flagship technical deep dives (e.g., inference-time compute, distributed consensus, edge runtimes) with runnable code companions.',
      'Establish the TBP Editorial Style Guide and peer-review RFC workflow for community-contributed papers.',
      'Launch a recurring "Negative Results" series documenting real engineering dead ends and benchmark regressions.',
      'Partner with TBP Labs to keep documentation.thebuilderprotocol.me synchronized with every major release.',
    ],
    whatWeLookFor: [
      'Exceptional technical writing portfolio—blog posts, RFCs, documentation, or open-source handbooks.',
      'Ability to read complex codebases (Rust, Go, Python, or TypeScript) and verify claims against benchmarks.',
      'Experience designing hands-on developer curricula or interactive technical tutorials.',
      'Comfort working asynchronously in Git-based editorial workflows (Markdown/MDX, PR reviews).',
    ],
  },
  {
    id: 'full-stack-platform-edge-engineer',
    title: 'Full-Stack Platform & Edge Engineer',
    pillar: 'TBP Labs',
    location: 'Remote',
    type: 'Full-time',
    employmentType: 'FULL_TIME',
    stack: ['TypeScript', 'React', 'Next.js', 'Postgres', 'Cloudflare Workers'],
    compensation: '$135k – $175k + Equity',
    datePosted: '2026-12-05',
    summary:
      'Build high-craft developer portals, real-time telemetry dashboards, and edge-native APIs powering the TBP ecosystem.',
    overview:
      'You will lead the web platform, developer console, and edge infrastructure across thebuilderprotocol.me. We care deeply about sub-50ms interactions, crisp developer UX, clean Postgres schemas, and resilient edge deployments.',
    deliverables90Days: [
      'Architect and ship the unified TBP Developer Portal with GitHub OAuth, API key management, and usage telemetry.',
      'Optimize edge caching and worker pipelines across documentation and learning properties for global sub-100ms TTFB.',
      'Build open-source UI primitives and CLI-to-web inspection tools for TBP Labs projects.',
      'Implement end-to-end observability, structured logging, and automated preview environments.',
    ],
    whatWeLookFor: [
      'Deep fluency in TypeScript, React, modern CSS, and edge/serverless runtimes (Cloudflare Workers, Vercel, or Fly.io).',
      'Strong relational database instincts (Postgres, indexing, migrations, row-level security).',
      'Obsessive attention to UI craft, keyboard navigation, accessibility, and developer ergonomics.',
      'Track record of shipping polished web products solo or in small, high-autonomy teams.',
    ],
  },
  {
    id: 'developer-advocate-ecosystem-lead',
    title: 'Developer Advocate & Ecosystem Lead',
    pillar: 'TBP Community',
    location: 'Remote',
    type: 'Full-time / Contract',
    employmentType: 'FULL_TIME',
    stack: ['Open Source', 'Demos', 'CLI Tooling', 'Community', 'Video / Docs'],
    compensation: '$120k – $155k + Equity',
    datePosted: '2026-12-08',
    summary:
      'Grow our open-source contributor base, ship compelling starter templates, and represent TBP Labs in builder communities worldwide.',
    overview:
      'Developer advocacy at TBP is engineering-first. You will spend your time building real reference applications, triaging early-adopter friction, running async buildathons, and making sure every TBP repo has a 60-second time-to-first-hello-world.',
    deliverables90Days: [
      'Ship 6 production-grade starter templates and live interactive demos for TBP Labs tools.',
      'Design and run our first global async "Build in Public" sprint with 200+ participating builders.',
      'Audit onboarding friction across all public repositories and cut setup time by 50% via better CLI defaults and docs.',
      'Establish a transparent contributor recognition and micro-grant pipeline with TBP Venture.',
    ],
    whatWeLookFor: [
      'You build things first and talk about them second—proven by GitHub repos, demos, or OSS maintainership.',
      'Clear, hype-free communication style across technical threads, short demos, and written guides.',
      'Empathy for builders debugging at 2 AM and the instinct to turn every support question into a doc or code fix.',
      'Self-directed async operator who thrives without daily standups.',
    ],
  },
];

export const OPEN_PITCH_ROLE = {
  id: 'open-builder-pitch',
  title: 'Open Builder Pitch',
  pillar: 'TBP Venture / Labs',
  location: 'Remote',
  type: 'Custom Track',
  employmentType: 'OTHER',
  stack: ['Proof-of-Work', 'Open Source', 'Research', 'Venture'],
  compensation: 'Scoped to Proposal',
  summary:
    'Don’t see your exact role? Pitch a vertical, research track, or open-source tool you want to lead inside The Builder Protocol.',
  overview:
    'Some of our strongest contributors created their own seat. If you have a clear thesis, a working prototype, or a research agenda that belongs in TBP Labs, Research, Community, or Venture, pitch it directly.',
  deliverables90Days: [
    'Define your own 90-day milestone spec and public shippable artifacts.',
    'Align on an async paid trial sprint to validate the collaboration.',
    'Integrate your tooling or research into the broader TBP open-source ecosystem.',
  ],
  whatWeLookFor: [
    'A concrete problem statement and why you are uniquely suited to solve it.',
    'Existing proof-of-work: a working repo, paper, benchmark, or shipped product.',
    'High ownership and clarity of thought in written communication.',
  ],
  isPitch: true,
};
