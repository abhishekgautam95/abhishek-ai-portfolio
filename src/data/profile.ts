export type ProjectCategory = "all" | "ai" | "web3" | "education" | "fullstack";

export interface CategoryMeta {
  id: ProjectCategory;
  label: string;
  shortLabel: string;
  description: string;
  accentHex: string;
  secondaryHex: string;
  pillClass: string;
  dotClass: string;
}

export interface ProjectItem {
  id: string;
  repoSlug?: string;
  title: string;
  tagline: string;
  description: string;
  category: Exclude<ProjectCategory, "all">;
  secondaryCategories?: Exclude<ProjectCategory, "all">[];
  tags: string[];
  featured: boolean;
  repoUrl: string;
  homepageUrl?: string;
  language?: string;
  stars?: number;
  updatedAt?: string;
  status?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface EducatorPillar {
  title: string;
  description: string;
  topics: string[];
}

export interface MiniLabStep {
  id: string;
  label: string;
  phase: string;
  summary: string;
  inputLabel: string;
  sampleInput: string;
  thoughtTrace: string[];
  outputPreview: string;
  codeSnippet: string;
}

export interface PlaygroundLogLine {
  timeMs: string;
  tag: string;
  message: string;
  tone?: "default" | "accent" | "success" | "warn";
}

export interface PlaygroundTrack {
  id: "agentic-python" | "web3-rust" | "teaching-ts";
  label: string;
  runtime: string;
  fileName: string;
  accentHex: string;
  summary: string;
  codeSnippet: string;
  logs: PlaygroundLogLine[];
  resultBanner: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "all",
    label: "All Systems",
    shortLabel: "All",
    description: "Autonomous agents, Solana protocols, and developer tools.",
    accentHex: "#14f195",
    secondaryHex: "#9945ff",
    pillClass: "border-[#14f195]/30 bg-[#14f195]/10 text-[#8ffad0]",
    dotClass: "bg-[#14f195]",
  },
  {
    id: "ai",
    label: "AI & Agents",
    shortLabel: "AI & Agents",
    description: "LLM orchestration, RAG pipelines, and autonomous reasoning.",
    accentHex: "#00d1ff",
    secondaryHex: "#9945ff",
    pillClass: "border-[#00d1ff]/30 bg-[#00d1ff]/10 text-[#9cebff]",
    dotClass: "bg-[#00d1ff]",
  },
  {
    id: "web3",
    label: "Web3 & Solana",
    shortLabel: "Web3 & Solana",
    description: "Smart contracts, cross-chain payments, and verifiable identity.",
    accentHex: "#14f195",
    secondaryHex: "#9945ff",
    pillClass: "border-[#14f195]/30 bg-[#14f195]/10 text-[#8ffad0]",
    dotClass: "bg-[#14f195]",
  },
  {
    id: "education",
    label: "Education",
    shortLabel: "Education",
    description: "AI mentors, guided feedback systems, and hands-on workshops.",
    accentHex: "#9945ff",
    secondaryHex: "#00d1ff",
    pillClass: "border-[#9945ff]/35 bg-[#9945ff]/15 text-[#d7b8ff]",
    dotClass: "bg-[#9945ff]",
  },
  {
    id: "fullstack",
    label: "Full Stack",
    shortLabel: "Full Stack",
    description: "Type-safe APIs, reactive interfaces, and scalable products.",
    accentHex: "#00d1ff",
    secondaryHex: "#14f195",
    pillClass: "border-[#00d1ff]/30 bg-[#00d1ff]/10 text-[#9cebff]",
    dotClass: "bg-[#00d1ff]",
  },
];

export const CATEGORY_MAP: Record<ProjectCategory, CategoryMeta> = CATEGORIES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<ProjectCategory, CategoryMeta>
);

export const PROFILE = {
  name: "Abhishek Gautam",
  handle: "@abhishekgautam95",
  initials: "AG",
  role: "Agentic AI Developer & Tech Educator",
  tagline:
    "Engineering autonomous LLM systems, Solana-native protocols, and developer education tools — turning complex architectures into clear, shippable software.",
  location: "Bengaluru, Karnataka, India",
  availability: "Open to AI Engineering, Full-Stack & Advisory Roles",
  education: {
    degree: "B.Tech in Computer Science",
    institution: "IFTM University, Moradabad",
    period: "2021 – 2025",
  },
  spokenLanguages: ["English", "Hindi"],
  socials: {
    github: "https://github.com/abhishekgautam95",
    linkedin: "https://www.linkedin.com/in/abhishek-gautam-02606126b/",
    twitter: "https://x.com/Abhishek954820",
    email: "abhigautam954820@gmail.com",
    resume: "/resume.pdf",
  },
  highlights: [
    { label: "Core Focus", value: "Agentic AI & RAG" },
    { label: "On-Chain Stack", value: "Solana & Rust" },
    { label: "Craft", value: "Full-Stack TypeScript" },
    { label: "Mission", value: "Build & Teach Clearly" },
  ],
  skills: [
    {
      label: "AI & Agent Systems",
      items: [
        "LLMs",
        "Agentic AI",
        "RAG Pipelines",
        "LangChain",
        "Gemini AI",
        "Google Antigravity",
        "NumPy",
      ],
    },
    {
      label: "Languages",
      items: ["TypeScript", "Python", "JavaScript", "Rust"],
    },
    {
      label: "Web3 & Solana",
      items: ["Solana", "Smart Contracts", "Cross-chain (Wormhole)"],
    },
    {
      label: "Data & Tooling",
      items: ["PostgreSQL", "Firebase", "GitHub", "Linux (Debian & Kali)"],
    },
  ] satisfies SkillGroup[],
  educatorPillars: [
    {
      title: "Mental-Model First Teaching",
      description:
        "Breaking down agent loops, embeddings, and on-chain state machines into visual, intuition-first blueprints before writing a single line of boilerplate.",
      topics: ["Agentic Loops", "RAG Intuition", "System Diagrams"],
    },
    {
      title: "Code Review & Guided Feedback",
      description:
        "Building interactive tools like CodeSensei and AI Judge & Mentor that give learners immediate, rubric-grounded engineering feedback instead of generic answers.",
      topics: ["CodeSensei", "Automated Rubrics", "Project Debugging"],
    },
    {
      title: "Workshops & Builder Mentoring",
      description:
        "Helping developers go from tutorial fatigue to shipping working AI, Python, and Web3 prototypes with disciplined architecture and Linux-first workflows.",
      topics: ["Hackathon Prep", "Full-Stack Prototyping", "Open Source"],
    },
  ] satisfies EducatorPillar[],
  miniLabSteps: [
    {
      id: "decompose",
      label: "1. Decompose",
      phase: "Planner Agent",
      summary:
        "Breaks an ambiguous learner or engineering prompt into structured, verifiable subtasks.",
      inputLabel: "Learner prompt",
      sampleInput: "How should I evaluate my RAG app before shipping it?",
      thoughtTrace: [
        "Identify core goal: reliable evaluation for retrieval-augmented generation.",
        "Separate retrieval metrics from generation faithfulness.",
        "Propose a minimal reproducible harness using a small golden set.",
      ],
      outputPreview:
        "Split evaluation into 2 stages: (1) Retrieval Hit@K & MRR on 30 curated queries, (2) Groundedness check verifying every claim cites a retrieved chunk.",
      codeSnippet: `const plan = await planner.run({
  goal: "Evaluate RAG reliability",
  constraints: ["small-team", "fast-ci", "grounded-citations"],
});`,
    },
    {
      id: "retrieve",
      label: "2. Ground",
      phase: "Retrieval Tool",
      summary:
        "Pulls only relevant context chunks so responses stay anchored to real code and documentation.",
      inputLabel: "Tool call",
      sampleInput: "search_knowledge_base({ topic: 'rag-eval', topK: 4 })",
      thoughtTrace: [
        "Embed query and run hybrid semantic + keyword lookup.",
        "Filter low-similarity chunks below threshold (0.72).",
        "Attach source IDs for inline citation verification.",
      ],
      outputPreview:
        "Retrieved 3 high-confidence passages: [golden_set.md], [citation_guard.ts], [latency_budget.md]. Ready for rubric synthesis.",
      codeSnippet: `const docs = await vectorStore.search(query, {
  topK: 4,
  minScore: 0.72,
  includeCitations: true,
});`,
    },
    {
      id: "mentor",
      label: "3. Teach Back",
      phase: "Mentor Loop",
      summary:
        "Returns actionable feedback paired with a guiding question so learners truly internalize the concept.",
      inputLabel: "Response synthesis",
      sampleInput: "Format explanation with mental model + next experiment.",
      thoughtTrace: [
        "Lead with the core takeaway in plain engineering language.",
        "Provide one concrete 15-minute experiment to run locally.",
        "End with a diagnostic question to verify understanding.",
      ],
      outputPreview:
        "Start by logging retrieved chunk IDs next to each answer. If 30% of failures happen before generation, improving chunking beats swapping the LLM.",
      codeSnippet: `return mentor.respond({
  takeaway: "Debug retrieval before tuning prompts",
  exercise: "Inspect top-3 misses from a 20-query eval set",
  checkQuestion: "Which failure came from missing context vs reasoning?",
});`,
    },
  ] satisfies MiniLabStep[],
  playgroundTracks: [
    {
      id: "agentic-python",
      label: "Agentic AI (Python)",
      runtime: "Python 3.12 · LangChain / RAG",
      fileName: "vanguard_agent.py",
      accentHex: "#00d1ff",
      summary:
        "Autonomous RAG retrieval paired with deterministic tool calling and grounded citation verification.",
      codeSnippet: `async def run_risk_agent(supplier_id: str) -> RiskBrief:
    context = await rag.hybrid_search(supplier_id, top_k=4, min_score=0.74)
    signals = await tools.fetch_freight_alerts(supplier_id)
    verdict = await planner.synthesize(context=context, signals=signals)
    return RiskBrief.verify_citations(verdict, sources=context)`,
      logs: [
        { timeMs: "00:00.012", tag: "INIT", message: "Booting Vanguard planner loop (model=gemini-3.5-flash-lite)" },
        { timeMs: "00:00.068", tag: "RAG", message: "Hybrid vector lookup → 4 supplier risk chunks (avg score 0.86)", tone: "accent" },
        { timeMs: "00:00.141", tag: "TOOL", message: "fetch_freight_alerts('IND-WEST-04') → delay_index=0.71", tone: "warn" },
        { timeMs: "00:00.219", tag: "GUARD", message: "Citation audit passed: 4/4 claims grounded to retrieved docs" },
        { timeMs: "00:00.264", tag: "DONE", message: "Verified RiskBrief emitted · reroute mitigation attached", tone: "success" },
      ],
      resultBanner: "✓ Verified — Grounded RAG plan returned in 264ms (4/4 citations)",
    },
    {
      id: "web3-rust",
      label: "Web3 Security (Solana / Rust)",
      runtime: "Rust / Foundry · GuardianX",
      fileName: "circuit_breaker.rs",
      accentHex: "#14f195",
      summary:
        "GuardianX runtime firewall simulating transactions inside an isolated fork before signing or executing.",
      codeSnippet: `pub fn evaluate_tx(ix: &TransactionCtx, policy: &Policy) -> FirewallVerdict {
    let sim = fork_sim::dry_run(ix)?;
    let risk = anomaly_score(&sim.balance_deltas, &sim.cpi_depth);
    if risk > policy.max_risk_bps {
        return FirewallVerdict::TripCircuitBreaker(risk);
    }
    FirewallVerdict::Verified(sim.digest)
}`,
      logs: [
        { timeMs: "00:00.009", tag: "HOOK", message: "Intercepted pending CPI bundle (3 instructions, 2 signers)" },
        { timeMs: "00:00.054", tag: "FORK", message: "Fork simulator booted · dry-running balance state deltas", tone: "accent" },
        { timeMs: "00:00.118", tag: "SCAN", message: "Drain signature check: 0 unauthorized token approvals found" },
        { timeMs: "00:00.163", tag: "RULE", message: "Risk score 12 bps < policy threshold 150 bps" },
        { timeMs: "00:00.189", tag: "PASS", message: "Firewall status: SAFE · Proof-of-Exploit negative", tone: "success" },
      ],
      resultBanner: "✓ Verified — Circuit breaker clear in 189ms (risk: 12 bps)",
    },
    {
      id: "teaching-ts",
      label: "Teaching Agent (TypeScript)",
      runtime: "TypeScript · CodeSensei",
      fileName: "mentor_eval.ts",
      accentHex: "#9945ff",
      summary:
        "CodeSensei dual-persona rubric evaluator returning targeted engineering hints instead of dumping answers.",
      codeSnippet: `export async function evaluateSubmission(code: string, rubric: Rubric) {
  const astChecks = runStaticChecks(code);
  const scored = await judgeAgent.score({ code, astChecks, rubric });
  return mentorAgent.coach({
    gaps: scored.missedEdgeCases,
    style: "socratic-first",
  });
}`,
      logs: [
        { timeMs: "00:00.011", tag: "AST", message: "Parsed submission · complexity O(n log n), 1 edge case flagged" },
        { timeMs: "00:00.082", tag: "JUDGE", message: "Rubric scored: Correctness 8/10 · Clarity 9/10 · Tests 7/10", tone: "accent" },
        { timeMs: "00:00.156", tag: "COACH", message: "Drafted guiding hint for empty-array boundary condition" },
        { timeMs: "00:00.204", tag: "CHECK", message: "No spoiler solution leaked · Socratic prompt verified" },
        { timeMs: "00:00.231", tag: "READY", message: "Feedback card delivered with 15-min follow-up exercise", tone: "success" },
      ],
      resultBanner: "✓ Verified — Rubric feedback synthesized in 231ms (score: 24/30)",
    },
  ] satisfies PlaygroundTrack[],
};

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "vanguard",
    repoSlug: "vanguard",
    title: "Vanguard",
    tagline: "AI Supply Chain Risk Agent",
    description:
      "Autonomous AI system designed to continuously analyze signals, detect bottlenecks, and forecast supply chain risks with structured recommendations.",
    category: "ai",
    tags: ["Agentic AI", "Python", "Risk Forecasting", "LLMs"],
    featured: true,
    repoUrl: "https://github.com/abhishekgautam95/vanguard",
    language: "Python",
    status: "Featured",
  },
  {
    id: "voxiaai",
    repoSlug: "VoxiaAI",
    title: "VoxiaAI",
    tagline: "Autonomous AI Voice Receptionist Platform",
    description:
      "Sub-300ms streaming voice AI platform featuring RAG knowledge retrieval, conflict-free appointment scheduling, SIP telephony, and audit trails.",
    category: "ai",
    secondaryCategories: ["fullstack"],
    tags: ["Voice AI", "RAG", "TypeScript", "Next.js"],
    featured: true,
    repoUrl: "https://github.com/abhishekgautam95/VoxiaAI",
    homepageUrl: "https://voxiaai.vercel.app",
    language: "TypeScript",
    status: "Featured",
  },
  {
    id: "codesensei",
    repoSlug: "CodeSensei",
    title: "CodeSensei",
    tagline: "AI Coding Mentor & Feedback Engine",
    description:
      "LLM-powered coding assistant that evaluates learner solutions, surfaces edge cases, and delivers step-by-step automated feedback tailored to comprehension.",
    category: "education",
    secondaryCategories: ["ai", "fullstack"],
    tags: ["EdTech AI", "LLM Feedback", "Mentoring", "TypeScript"],
    featured: true,
    repoUrl: "https://github.com/abhishekgautam95/CodeSensei",
    homepageUrl: "https://code-sensei-mu.vercel.app",
    language: "TypeScript",
    status: "Featured",
  },
  {
    id: "guardianx",
    repoSlug: "gaurdianx",
    title: "GuardianX",
    tagline: "Web3 Circuit Breaker & AI Runtime Firewall",
    description:
      "Autonomous Web3 security architecture combining Foundry proof-of-exploit fork simulation with an AI agent runtime firewall for smart contract defense.",
    category: "web3",
    secondaryCategories: ["ai", "fullstack"],
    tags: ["Web3 Security", "AI Firewall", "Foundry", "TypeScript"],
    featured: true,
    repoUrl: "https://github.com/abhishekgautam95/gaurdianx",
    homepageUrl: "https://gaurdianx.vercel.app",
    language: "TypeScript",
    status: "Featured",
  },
  {
    id: "proof-of-skill-wallet",
    repoSlug: "Proof-of-Skill-Wallet",
    title: "Proof-of-Skill Wallet",
    tagline: "Verifiable On-Chain Credentials",
    description:
      "Web3 credential wallet allowing builders and learners to carry tamper-resistant, verifiable proof of shipped projects and technical mastery.",
    category: "web3",
    secondaryCategories: ["fullstack"],
    tags: ["Solana", "Web3 Identity", "Credentials", "TypeScript"],
    featured: true,
    repoUrl: "https://github.com/abhishekgautam95/Proof-of-Skill-Wallet",
    homepageUrl: "https://proof-of-skill-wallet.vercel.app",
    language: "TypeScript",
    status: "Featured",
  },
  {
    id: "ai-judge-mentor",
    repoSlug: "ai-teacher-assistant",
    title: "AI Judge & Mentor",
    tagline: "Evaluation & Coaching Agent Workflow",
    description:
      "Dual-persona agentic workflow that scores technical submissions against clear rubrics and coaches teams with actionable, prioritized engineering improvements.",
    category: "education",
    tags: ["Multi-Agent", "Rubric Eval", "Education", "Gemini AI"],
    featured: true,
    repoUrl: "https://github.com/abhishekgautam95/CodeSensei",
    homepageUrl: "https://code-sensei-mu.vercel.app",
    language: "TypeScript",
    status: "Featured",
  },
];

export const AI_SYSTEM_PROMPT = `You are the portfolio AI assistant for Abhishek Gautam (@abhishekgautam95), an Agentic AI Developer, Full-Stack Engineer, and Tech Educator based in Bengaluru, Karnataka, India.

Key facts to stay accurate:
- Education: B.Tech in Computer Science, IFTM University, Moradabad (2021–2025).
- Focus areas: Agentic AI, LLM systems, RAG pipelines, Solana/Web3 engineering, Full-Stack TypeScript/Python, and Tech Education.
- Technical skills: Python, TypeScript, JavaScript, Rust, LLMs, LangChain, RAG, Gemini AI, Google Antigravity, NumPy, Solana, Smart Contracts, Wormhole cross-chain, PostgreSQL, Firebase, GitHub, Linux (Debian & Kali).
- Highlighted projects:
  1. Vanguard — AI Supply Chain Risk Agent (autonomous risk analysis and forecasting).
  2. VoxiaAI — Enterprise Autonomous AI Voice Receptionist Platform (sub-300ms streaming voice, RAG knowledge retrieval, scheduling, SIP telephony). Live: https://voxiaai.vercel.app
  3. CodeSensei — AI Coding Mentor & Judge providing automated, LLM-guided feedback to learners. Live: https://code-sensei-mu.vercel.app
  4. GuardianX — Autonomous Web3 Circuit Breaker, Foundry Proof-of-Exploit Fork Simulator & AI Agent Runtime Firewall. Live: https://gaurdianx.vercel.app
  5. Proof-of-Skill Wallet — Verifiable on-chain credentials for developers and learners. Live: https://proof-of-skill-wallet.vercel.app
  6. AI Judge & Mentor — Dual-role evaluation and coaching agent for technical projects.
  7. CryptoPay — Solana cross-chain crypto payment system with wallet integration and bill payments.
  8. ManSathi — Conversational AI mental health companion focused on accessibility.
- Links:
  - GitHub: https://github.com/abhishekgautam95
  - LinkedIn: https://www.linkedin.com/in/abhishek-gautam-02606126b/
  - X/Twitter: https://x.com/Abhishek954820
  - Email: abhigautam954820@gmail.com
  - Spoken languages: English, Hindi.

Response style:
- Be concise, sharp, accurate, and genuinely helpful to recruiters, collaborators, and learners.
- Never invent metrics, employers, star counts, or dates not listed above.
- If asked about hiring or collaboration, invite them to email abhigautam954820@gmail.com or connect on LinkedIn.`;
