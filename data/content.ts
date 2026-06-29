// ─────────────────────────────────────────────────────────────────────────
// data/content.ts — single source of truth
// bio · projects · experience · certs · agent knowledge base · scripted Q&A
// ─────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "Sheshakanth RA",
  role: "AI Developer & Software Engineer",
  tagline: "I build AI tools that solve real problems — not demo projects.",
  location: "Chennai, India",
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
  { label: "shipped projects", value: "4", accent: false },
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

export type Project = {
  slug: string;
  index: string;
  title: string;
  year: string;
  featured: boolean;
  tech: string[];
  repo: string;
  live?: string;
  summary: string;
  problem: string;
  approach: string;
  result: string;
};

export const projects: Project[] = [
  {
    slug: "hireflow-ai",
    index: "01",
    title: "HireFlow AI",
    year: "2026",
    featured: true,
    tech: ["Python", "Flask", "RAG", "AI Agents"],
    repo: "https://github.com/sheshakanthra/HireFlow-AI",
    summary:
      "An end-to-end AI recruitment pipeline — from resume upload to submitted application, with zero manual steps.",
    problem:
      "Resume screening and job applications are manual, slow, and inconsistent — hours spent on work that should be automated.",
    approach:
      "An AI agent parses resumes, semantically matches them to job descriptions with RAG, then autonomously searches and applies to relevant roles.",
    result:
      "An end-to-end recruitment pipeline — upload to submitted application — with zero manual steps.",
  },
  {
    slug: "rag-emotional-support",
    index: "02",
    title: "RAG Emotional Support",
    year: "2026",
    featured: true,
    tech: ["Python", "Flask", "RAG", "SQLite"],
    repo: "https://github.com/sheshakanthra/RAG-EMOTIONAL-SUPPORT",
    summary:
      "A private, context-aware journaling tool that grounds every response in your own past entries — on-device.",
    problem:
      "Generic support tools don't remember your history or adapt to your patterns over time.",
    approach:
      "A journaling platform using Retrieval-Augmented Generation that indexes past entries and grounds every new response in them.",
    result:
      "A private, context-aware reflection tool that gets more personal the more it's used — data stays on-device.",
  },
  {
    slug: "dept-collection-agency",
    index: "03",
    title: "Dept-Collection-Agency",
    year: "2025",
    featured: false,
    tech: ["TypeScript", "Python", "Docker", "REST APIs"],
    repo: "https://github.com/sheshakanthra/DEPT-COLLECTION-AGENCY",
    summary:
      "Secure full-stack debt-collection platform with role-based access and enterprise-grade audit logging.",
    problem:
      "Debt-collection workflows handle sensitive financial data and need strict access control plus a verifiable trail of every action.",
    approach:
      "A full-stack platform with role-based access control, containerized services, and an audit-logging layer over every mutation.",
    result:
      "A secure, enterprise-ready system where every action is authorized, traceable, and recoverable.",
  },
  {
    slug: "expense-tracker",
    index: "04",
    title: "Expense Tracker",
    year: "2025",
    featured: false,
    tech: ["Python", "Flask"],
    repo: "https://github.com/sheshakanthra/expense_tracker",
    summary:
      "Clean expense tracking and analysis with category breakdowns and spending trends.",
    problem:
      "Personal spending is hard to reason about without clear categorization and trend visibility.",
    approach:
      "A lightweight Flask app that records transactions, groups them by category, and surfaces spending trends over time.",
    result:
      "A clean, no-friction way to track expenses and actually understand where the money goes.",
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
Role: AI Developer & Software Engineer
Location: Chennai, India
Education: B.Tech IT at Chennai Institute of Technology (2024–2028), pre-final year, CGPA 8.0
Status: Open to internships, freelance, and interesting problems. Replies within 24 hours.
Contact: sheshubdm@gmail.com · github.com/sheshakanthra · linkedin.com/in/sheshakanthra
LeetCode: 400+ problems solved.

# POSITIONING
I build AI tools that solve real problems — not demo projects. Everything I ship
goes from idea to deployed product. I care about agentic systems, RAG, and
full-stack delivery.

# PROJECTS
1. HireFlow AI (2026) — Python, Flask, RAG, AI Agents.
   An AI agent that parses resumes, semantically matches them to job descriptions
   with RAG, then autonomously searches and applies to relevant roles. End-to-end
   recruitment pipeline from resume upload to submitted application, zero manual steps.
   This is my best / most ambitious project. repo: github.com/sheshakanthra/HireFlow-AI

2. RAG Emotional Support (2026) — Python, Flask, RAG, SQLite.
   A journaling platform using Retrieval-Augmented Generation that indexes past
   entries and grounds every new response in them. Private and on-device; it gets
   more personal the more it's used. repo: github.com/sheshakanthra/RAG-EMOTIONAL-SUPPORT

3. Dept-Collection-Agency (2025) — TypeScript, Python, Docker, REST APIs.
   Secure full-stack debt-collection platform with role-based access control and
   enterprise-grade audit logging. repo: github.com/sheshakanthra/DEPT-COLLECTION-AGENCY

4. Expense Tracker (2025) — Python, Flask.
   Clean expense tracking with category breakdowns and spending trends.
   repo: github.com/sheshakanthra/expense_tracker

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
I ship. Two internships, 400+ LeetCode solved, four deployed projects, and a track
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
      "My best project is HireFlow AI — an AI agent that parses a resume, matches it to job descriptions with RAG, then autonomously searches and applies to roles. It's a full end-to-end recruitment pipeline with zero manual steps.",
  },
  {
    keys: ["rag", "retrieval", "vector", "embedding"],
    answer:
      "Yes — RAG is core to how I build. HireFlow AI uses it to semantically match resumes to jobs, and my RAG Emotional Support tool indexes past journal entries to ground every response in your own history.",
  },
  {
    keys: ["backend", "back end", "server", "api", "flask", "fastapi", "node"],
    answer:
      "Backend is a strength — I work in Flask, FastAPI, and Node.js, build REST APIs, and containerize with Docker. My Dept-Collection-Agency platform has role-based access control and enterprise-grade audit logging.",
  },
  {
    keys: ["frontend", "front end", "react", "next", "ui", "tailwind"],
    answer:
      "On the frontend I build with React, Next.js, TypeScript, and Tailwind — this site is a Next.js 15 app. I like interfaces that feel like real developer tooling: calm, precise, fast.",
  },
  {
    keys: ["tech stack", "stack", "technolog", "tools", "languages", "skills"],
    answer:
      "AI/ML: RAG, LLMs, agents, prompt engineering, NLP, CNN. Full-stack: React, Next.js, TypeScript, Flask, FastAPI, Node. Languages: Python, JavaScript, Java, C++. Infra: Docker, MongoDB, SQL, Git, Vercel.",
  },
  {
    keys: ["why hire", "why should", "hire him", "hire you", "good fit", "value"],
    answer:
      "I ship. Two internships, 400+ LeetCode solved, four deployed projects, and a habit of taking AI ideas all the way to production. I move fast, sweat the details, and work on the problem most worth solving.",
  },
  {
    keys: ["agent", "agentic", "automation", "autonomous"],
    answer:
      "Agentic systems are my main focus. At Evolve Robot Labs I build AI agents for workflow automation, retrieval, and task execution. HireFlow AI is an autonomous apply-to-jobs agent, and I'm building JobSense — agentic job discovery & auto-apply — right now.",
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
      "Right now I'm building JobSense — an agentic job discovery and auto-apply system. It's the natural next step from HireFlow AI: less manual job hunting, more autonomous matching and applying.",
  },
  {
    keys: ["who", "about", "introduce", "yourself", "tell me"],
    answer:
      "I'm Sheshakanth RA — an AI Developer & Software Engineer in Chennai. I build AI tools that solve real problems and ship them to production: RAG systems, agents, and full-stack apps. Pre-final-year IT student, 8.0 CGPA, open to internships.",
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
