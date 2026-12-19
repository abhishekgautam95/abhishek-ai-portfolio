# Abhishek Gautam — 3D Agentic AI Portfolio

Personal engineering portfolio for **Abhishek Gautam** (`@abhishekgautam95`) — Agentic AI Developer, Full-Stack Engineer, and Tech Educator.

Built with **Next.js 16 (App Router + Cache Components)**, **TypeScript**, **Tailwind CSS v4**, **React Three Fiber**, and **Google Gemini (`@google/genai`)**.

## Highlights

- **100% Procedural 3D Agentic AI Core** — custom GLSL Fresnel & breathing displacement shader, 120-node neural particle network with zero-allocation `LineSegments`, selective Bloom (`intensity={0.4}`), and `dpr={[1, 1.5]}` cap.
- **Interactive Morphing & Accessibility** — category pills morph the 3D color palette (`AI & Agents`, `Web3 & Solana`, `Education`, `Full Stack`), scrolling into **Builder & Educator** organizes the cloud into a geometric `6×5×4` lattice, and a **3D / 2D Mode** toggle cleanly unmounts WebGL (also respecting `prefers-reduced-motion`).
- **Live GitHub API Sync** — server-side cached fetch (`"use cache"` + `cacheLife("hours")`) merges live stars, languages, descriptions, and demo links from `abhishekgautam95` with curated featured projects (`Vanguard`, `VoxiaAI`, `CodeSensei`, `GuardianX`, `Proof-of-Skill Wallet`, `AI Judge & Mentor`) and graceful static fallback.
- **Interactive Teaching Mini-Lab** — step-by-step walkthrough (`Decompose` → `Ground` → `Teach Back`) showing how rubric-grounded AI mentors are architected.
- **Live Gemini AI Assistant** — floating `"Ask AI about Abhishek"` chat widget powered by `gemini-3.5-flash-lite` via `/api/chat`, synced with the 3D AI Core pulse (`isAIThinking`).
- **SEO & Social Assets** — dynamic `opengraph-image.tsx`, `icon.tsx`, `sitemap.ts`, `robots.ts`, and OpenGraph / Twitter Card metadata.

## Tech Stack

- **Framework:** Next.js 16, React 19, TypeScript
- **Styling & Motion:** Tailwind CSS v4, Framer Motion, Lucide React
- **3D Engine:** Three.js, React Three Fiber, Drei, Postprocessing
- **AI Backend:** `@google/genai` (`gemini-3.5-flash-lite`)

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env.local` from the example template:
   ```bash
   cp .env.local.example .env.local
   ```
   Add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key
   ```
   *(Optional)* Set `GEMINI_MODEL` to override the default `gemini-3.5-flash-lite`, `GITHUB_TOKEN` to raise GitHub API rate limits, or `NEXT_PUBLIC_SITE_URL` for your production domain.

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deploying to Vercel

1. Push this repository to GitHub (`.env.local` is gitignored).
2. Import the project in **Vercel**.
3. Add **`GEMINI_API_KEY`** under **Settings → Environment Variables** *(plus optional `NEXT_PUBLIC_SITE_URL` and `GITHUB_TOKEN`)*.
4. Deploy. The `/` route caches GitHub data for 1 hour (`Revalidate: 1h`) and `/api/chat` runs dynamically on demand.
