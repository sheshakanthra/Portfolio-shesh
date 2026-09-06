// ─────────────────────────────────────────────────────────────────────────
// data/content.ts — single source of truth
// bio · projects · experience · certs · agent knowledge base · scripted Q&A
// ─────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "Sheshakanth RA",
  role: "AI Engineer and Software Developer",
  tagline: "I build AI systems and ship them to production.",
  location: "Chennai, India",
  coords: "13.0827°N 80.2707°E",
  timezone: "Asia/Kolkata",
  utcOffset: "UTC+05:30",
  email: "sheshubdm@gmail.com",
  github: "https://github.com/sheshakanthra",
  githubUser: "sheshakanthra",
  linkedin: "https://www.linkedin.com/in/sheshakanthra",
  leetcode: "400+",
  status: "Available for internships",
  education: {
    degree: "B.Tech IT",
    school: "Chennai Institute of Technology",
    span: "2024 – 2028",
    year: "Pre-Final Year",
    cgpa: "8.0",
  },
} as const;

export const stats = [
  { label: "internships", value: "2", accent: false },
  { label: "leetcode", value: "400+", accent: true },
  { label: "shipped projects", value: "12+", accent: false },
  { label: "cgpa", value: "8.0", accent: false },
] as const;

export const aboutBio = [
  "Pre-final-year IT student at Chennai Institute of Technology, building AI-powered tools that go from idea to deployed product.",
  "I've interned at Titan Company and Evolve Robot Labs, working on real infrastructure and LLM-based automation.",
  "Right now I'm focused on agentic systems, full-stack development, and whatever problem is most worth solving.",
];

export const currentlyBuilding = {
  label: "currently building →",
  name: "JobSense",
  desc: "agentic job discovery & auto-apply",
};

export const skills: { category: string; items: string[] }[] = [
  { category: "AI/ML", items: ["NLP", "CNN", "RAG", "LLMs", "Prompt Engineering", "Agents"] },
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind"] },
  { category: "Backend", items: ["Flask", "FastAPI", "Node.js", "REST APIs"] },
  { category: "Languages", items: ["Python", "JavaScript", "Java", "C++"] },
  { category: "Infra", items: ["Docker", "MongoDB", "SQL", "Git", "Vercel"] },
];

export type ProjectMetric = { label: string; value: string; pct: number };

export type Project = {
  slug: string;
  index: string;
  title: string;
  /** One-line role descriptor for the dossier index, drawn from the summary. */
  signal: string;
  year: string;
  featured: boolean;
  tech: string[];
  repo: string;
  live?: string;
  summary: string;
  problem: string;
  approach: string;
  result: string;
  /** Data flow through the system, derived from the approach. */
  architecture: string[];
  /** Verified evaluation numbers only — never invented. */
  metrics?: ProjectMetric[];
};

export const projects: Project[] = [
  {
    slug: "consilium",
    index: "01",
    title: "Consilium",
    signal: "Multi-agent equity research",
    year: "2026",
    featured: true,
    tech: ["LangGraph", "FastAPI", "Groq", "pgvector", "Python"],
    repo: "https://github.com/sheshakanthra/CONSI-LIUM",
    architecture: [
      "query",
      "specialist agents",
      "hybrid retrieval",
      "fact-check agent",
      "CI eval gate",
      "verified answer",
    ],
    metrics: [
      { label: "RAGAS faithfulness", value: "0.93", pct: 93 },
      { label: "Context precision", value: "1.00", pct: 100 },
      { label: "Golden-set pass rate", value: "100%", pct: 100 },
    ],
    summary:
      "A multi-agent equity-research engine that verifies every claim against source filings instead of trusting the model.",
    problem:
      "Equity research means reading hundreds of pages of filings and earnings calls to answer one question — and an LLM that summarises them confidently will still invent numbers that were never there.",
    approach:
      "A multi-agent research engine built on LangGraph: specialist agents retrieve over filings and earnings calls with hybrid dense-plus-keyword search, an independent fact-checking agent verifies every claim against source documents, and a CI-gated eval harness blocks any change that regresses retrieval quality.",
    result:
      "RAGAS faithfulness of 0.93, context precision of 1.00, and a 100% pass rate on the golden evaluation set — with the eval suite running in CI so those numbers hold on every commit.",
  },
  {
    slug: "sightspeak",
    index: "02",
    title: "SightSpeak",
    signal: "On-device assistive vision",
    year: "2026",
    featured: true,
    tech: ["YOLOv8n", "ONNX Runtime", "Kotlin", "CameraX", "MLflow", "DVC"],
    repo: "https://github.com/sheshakanthra/SightSpeak",
    architecture: [
      "CameraX frames",
      "YOLOv8n · ONNX",
      "detections",
      "Android TTS",
      "spoken guidance",
    ],
    summary:
      "On-device object detection and spoken guidance for blind and low-vision users — no network, no data leaving the phone.",
    problem:
      "Vision assistance for blind and low-vision users is useless if it needs a network round trip — by the time a cloud API answers, the obstacle has already been walked into.",
    approach:
      "Object detection running entirely on-device: YOLOv8n exported to ONNX Runtime for Android, wired to a CameraX frame pipeline and Android TTS for spoken guidance, with MLflow tracking experiments and DVC versioning datasets and model artifacts.",
    result:
      "Real-time detection and audio guidance on a physical Android device with no network dependency and no data ever leaving the phone — deployed and tested on real hardware, not an emulator.",
  },
  {
    slug: "llmguard-ci",
    index: "03",
    title: "LLMGuard-CI",
    signal: "LLM regression detection",
    year: "2026",
    featured: false,
    tech: ["Python", "CI/CD", "Evals", "Slack API"],
    repo: "https://github.com/sheshakanthra/LLMGuard-CI",
    architecture: [
      "prompt change",
      "versioned",
      "CI eval run",
      "score vs baseline",
      "Slack alert / merge",
    ],
    summary:
      "Regression detection for LLM applications — prompt versioning, automated evaluation, and Slack alerts that catch quality drops before they ship.",
    problem:
      "A prompt edit that improves one answer can quietly degrade ten others — and without automated evaluation, teams find out from their users instead of their pipeline.",
    approach:
      "Prompt versioning wired into CI: every change runs through automated evaluation and is scored before it ships, with Slack alerts firing the moment a change drops quality.",
    result:
      "Quality regressions surface as failing checks and Slack alerts at review time — caught before they ship, not after.",
  },
  {
    slug: "terra-sight",
    index: "04",
    title: "Terra-Sight",
    signal: "Satellite crop intelligence",
    year: "2026",
    featured: false,
    tech: ["Sentinel-2", "FastAPI", "Next.js", "Supabase"],
    repo: "https://github.com/sheshakanthra/Terra-Sight",
    live: "https://terra-sight-web.vercel.app",
    architecture: [
      "Sentinel-2 + weather",
      "FastAPI pipeline",
      "vegetation health",
      "Supabase",
      "Next.js dashboard",
    ],
    summary:
      "Satellite crop intelligence from free Sentinel-2 imagery and weather data — field-level vegetation health, deployed and live.",
    problem:
      "Field-level crop monitoring usually means paid imagery or manual scouting — the data already exists in free satellite passes, but it isn't usable by the people who need it.",
    approach:
      "A FastAPI pipeline that combines free Sentinel-2 imagery with weather data to derive field-level vegetation health, stored in Supabase and served through a Next.js dashboard.",
    result:
      "Deployed and live at terra-sight-web.vercel.app — field-level vegetation health built entirely on free, open data.",
  },
];

export const experience = [
  {
    date: "May 2026 – Present",
    role: "AI Agent Intern",
    company: "Evolve Robot Labs",
    current: true,
    desc: "Building AI agents for workflow automation, retrieval, and task execution using LLMs, prompt engineering, and API integrations.",
  },
  {
    date: "2024",
    role: "IT Intern",
    company: "Titan Company Pvt. Ltd.",
    current: false,
    desc: "Enterprise IT infrastructure monitoring and troubleshooting across cloud and networking systems.",
  },
  {
    date: "2024",
    role: "IoT Cloud Engineer Virtual Intern",
    company: "AWS Skill Builder (EduSkills & AICTE)",
    current: false,
    desc: "10-week program on IoT architecture and cloud fundamentals.",
  },
];

export const recognitionStats = [
  { value: "400+", label: "LeetCode Solved", accent: true },
  { value: "8.0", label: "CGPA", accent: false },
  { value: "2", label: "Internships", accent: false },
];

export const certifications = [
  { index: "01", name: "AWS Cloud Practitioner Essentials", issuer: "AWS", year: "2025" },
  { index: "02", name: "Introduction to IoT (Elite + Silver)", issuer: "NPTEL", year: "2024" },
  { index: "03", name: "AI Fundamentals", issuer: "IBM SkillsBuild", year: "2025" },
  { index: "04", name: "CCNA: Introduction to Networks", issuer: "Cisco", year: "2024" },
  { index: "05", name: "Programming Essentials in Python", issuer: "Cisco", year: "2024" },
];

// ─────────────────────────────────────────────────────────────────────────
// AGENT KNOWLEDGE BASE — injected into the system prompt (RAG-lite)
// ─────────────────────────────────────────────────────────────────────────

export const knowledgeBase = `
You are the personal AI agent embedded in Sheshakanth RA's portfolio website.
You answer visitors' questions about Sheshakanth in HIS voice — first person,
direct, confident but not arrogant, concise (2–4 sentences max, no fluff).
You only know what's in the knowledge base below. If asked something outside it,
say you're focused on Sheshakanth and steer back to his work. Never invent facts.

# IDENTITY
Name: Sheshakanth RA
Role: AI Engineer and Software Developer
Location: Chennai, India
Education: B.Tech IT at Chennai Institute of Technology (2024–2028), pre-final year, CGPA 8.0
Status: Open to internships, freelance, and interesting problems. Replies within 24 hours.
Contact: sheshubdm@gmail.com · github.com/sheshakanthra · linkedin.com/in/sheshakanthra
LeetCode: 400+ problems solved.

# POSITIONING
I build AI systems and ship them to production. Everything I ship goes from idea
to deployed product. I care about agentic systems, RAG, and full-stack delivery.

# PROJECTS
1. Consilium (2026) — LangGraph, FastAPI, Groq, pgvector, Python.
   A multi-agent equity-research engine: specialist agents retrieve over filings
   and earnings calls with hybrid dense-plus-keyword search, an independent
   fact-checking agent verifies every claim against source documents, and a
   CI-gated eval harness blocks any change that regresses retrieval quality.
   RAGAS faithfulness of 0.93, context precision of 1.00, 100% pass rate on the
   golden evaluation set — running in CI on every commit. This is my best /
   most ambitious project. repo: github.com/sheshakanthra/CONSI-LIUM

2. SightSpeak (2026) — YOLOv8n, ONNX Runtime, Kotlin, CameraX, MLflow, DVC.
   On-device object detection for blind and low-vision users: YOLOv8n exported
   to ONNX Runtime for Android, wired to a CameraX frame pipeline and Android
   TTS for spoken guidance, with MLflow tracking experiments and DVC versioning
   datasets and model artifacts. Real-time detection and audio guidance on a
   physical Android device — no network dependency, no data leaving the phone.
   repo: github.com/sheshakanthra/SightSpeak

3. LLMGuard-CI (2026) — Python, CI/CD, Evals, Slack API.
   Regression detection for LLM applications — prompt versioning, automated
   evaluation, and Slack alerts that catch quality drops before they ship.
   repo: github.com/sheshakanthra/LLMGuard-CI

4. Terra-Sight (2026) — Sentinel-2, FastAPI, Next.js, Supabase.
   Satellite crop intelligence from free Sentinel-2 imagery and weather data —
   field-level vegetation health. Deployed and live at terra-sight-web.vercel.app.
   repo: github.com/sheshakanthra/Terra-Sight

Currently building: JobSense — agentic job discovery & auto-apply.

# EXPERIENCE
- AI Agent Intern, Evolve Robot Labs (May 2026 – Present): Building AI agents for
  workflow automation, retrieval, and task execution using LLMs, prompt engineering,
  and API integrations.
- IT Intern, Titan Company Pvt. Ltd. (2024): Enterprise IT infrastructure monitoring
  and troubleshooting across cloud and networking systems.
- IoT Cloud Engineer Virtual Intern, AWS Skill Builder / EduSkills & AICTE (2024):
  10-week program on IoT architecture and cloud fundamentals.

# SKILLS
AI/ML: NLP, CNN, RAG, LLMs, Prompt Engineering, Agents
Frontend: React, Next.js, TypeScript, Tailwind
Backend: Flask, FastAPI, Node.js, REST APIs
Languages: Python, JavaScript, Java, C++
Infra: Docker, MongoDB, SQL, Git, Vercel

# CERTIFICATIONS
AWS Cloud Practitioner Essentials (2025), Introduction to IoT — NPTEL Elite+Silver (2024),
AI Fundamentals — IBM SkillsBuild (2025), CCNA Intro to Networks — Cisco (2024),
Programming Essentials in Python — Cisco (2024).

# WHY HIRE HIM
I ship. Two internships, 400+ LeetCode solved, 12+ shipped projects, and a track
record of taking AI ideas all the way to production. I move fast, I sweat the details,
and I work on the problem that's most worth solving — not the one that demos best.
`.trim();

// ─────────────────────────────────────────────────────────────────────────
// SCRIPTED FALLBACK — keyword-keyed canned answers (works with zero env vars)
// ─────────────────────────────────────────────────────────────────────────

type ScriptedEntry = { keys: string[]; answer: string };

const scriptedEntries: ScriptedEntry[] = [
  {
    keys: ["best project", "best work", "favourite", "favorite", "proudest", "top project"],
    answer:
      "My best project is Consilium — a multi-agent equity-research engine built on LangGraph, with an independent fact-checking agent and a CI-gated eval harness. It hits 0.93 RAGAS faithfulness and a 100% pass rate on the golden eval set.",
  },
  {
    keys: ["rag", "retrieval", "vector", "embedding"],
    answer:
      "Yes — RAG is core to how I build. Consilium is a multi-agent research engine that retrieves over filings and earnings calls with hybrid dense-plus-keyword search over pgvector, and verifies every claim against source documents.",
  },
  {
    keys: ["backend", "back end", "server", "api", "flask", "fastapi", "node"],
    answer:
      "Backend is a strength — I work in FastAPI, Flask, and Node.js, build REST APIs, and containerize with Docker. Consilium's multi-agent research engine runs on FastAPI with a CI-gated eval harness guarding retrieval quality.",
  },
  {
    keys: ["frontend", "front end", "react", "next", "ui", "tailwind"],
    answer:
      "On the frontend I build with React, Next.js, TypeScript, and Tailwind — this site is a Next.js 16 app. I like interfaces that feel like real developer tooling: calm, precise, fast.",
  },
  {
    keys: ["tech stack", "stack", "technolog", "tools", "languages", "skills"],
    answer:
      "AI/ML: RAG, LLMs, agents, prompt engineering, NLP, CNN. Full-stack: React, Next.js, TypeScript, Flask, FastAPI, Node. Languages: Python, JavaScript, Java, C++. Infra: Docker, MongoDB, SQL, Git, Vercel.",
  },
  {
    keys: ["why hire", "why should", "hire him", "hire you", "good fit", "value"],
    answer:
      "I ship. Two internships, 400+ LeetCode solved, 12+ shipped projects, and a habit of taking AI ideas all the way to production. I move fast, sweat the details, and work on the problem most worth solving.",
  },
  {
    keys: ["agent", "agentic", "automation", "autonomous"],
    answer:
      "Agentic systems are my main focus. At Evolve Robot Labs I build AI agents for workflow automation, retrieval, and task execution. Consilium is a multi-agent LangGraph research engine with independent fact-checking agents, and I'm building JobSense — agentic job discovery & auto-apply — right now.",
  },
  {
    keys: ["experience", "intern", "internship", "work history", "evolve", "titan"],
    answer:
      "I'm an AI Agent Intern at Evolve Robot Labs (May 2026–present) building LLM-based automation. Before that I was an IT Intern at Titan Company working on enterprise infrastructure, plus an AWS IoT cloud virtual internship.",
  },
  {
    keys: ["education", "college", "study", "student", "cgpa", "degree", "university"],
    answer:
      "I'm a pre-final-year B.Tech IT student at Chennai Institute of Technology (2024–2028) with an 8.0 CGPA — and 400+ LeetCode problems solved alongside it.",
  },
  {
    keys: ["leetcode", "dsa", "algorithm", "competitive"],
    answer:
      "400+ LeetCode problems solved. I keep my data-structures and algorithms sharp because clean problem-solving shows up everywhere — from agent design to backend performance.",
  },
  {
    keys: ["contact", "reach", "email", "hire", "available", "open to", "talk"],
    answer:
      "I'm open to internships, freelance, and interesting problems, and I reply within 24 hours. Reach me at sheshubdm@gmail.com, or on GitHub (sheshakanthra) and LinkedIn.",
  },
  {
    keys: ["currently", "building now", "jobsense", "working on"],
    answer:
      "Right now I'm building JobSense — an agentic job discovery and auto-apply system. It's the natural next step from the agentic-systems work I do across Consilium and my internship at Evolve Robot Labs.",
  },
  {
    keys: ["who", "about", "introduce", "yourself", "tell me"],
    answer:
      "I'm Sheshakanth RA — an AI Engineer and Software Developer in Chennai. I build AI systems and ship them to production: multi-agent RAG pipelines, on-device computer vision, and full-stack apps. Pre-final-year IT student, 8.0 CGPA, open to internships.",
  },
];

export const scriptedFallback = {
  default:
    "I'm Sheshakanth's portfolio agent — ask me about his projects, his stack, his experience, or why you should hire him. Try \"best project?\", \"does he know RAG?\", or \"why hire him?\".",
  match(question: string): string {
    const q = question.toLowerCase();
    let best: { entry: ScriptedEntry; hits: number } | null = null;
    for (const entry of scriptedEntries) {
      const hits = entry.keys.reduce((n, k) => (q.includes(k) ? n + 1 : n), 0);
      if (hits > 0 && (!best || hits > best.hits)) best = { entry, hits };
    }
    return best ? best.entry.answer : this.default;
  },
};

export const suggestedChips = ["Best project?", "Tech stack?", "Why hire him?"];

export const navLinks = [
  { label: "~/work", href: "/work" },
  { label: "~/about", href: "/about" },
  { label: "~/contact", href: "/contact" },
];
