import fs from "node:fs";
import path from "node:path";
import { Suspense } from "react";
import { FEATURED_PROJECTS } from "@/data/profile";
import { getPortfolioProjects } from "@/lib/github";
import { PortfolioShell } from "@/components/PortfolioShell";

function detectCustomAiLogo(): string | null {
  const publicDir = path.join(process.cwd(), "public");
  if (fs.existsSync(path.join(publicDir, "ai-logo.png"))) {
    return "/ai-logo.png";
  }
  if (fs.existsSync(path.join(publicDir, "ai-logo.svg"))) {
    return "/ai-logo.svg";
  }
  return null;
}

async function LivePortfolioContent({
  customAiLogoSrc,
}: {
  customAiLogoSrc: string | null;
}) {
  const { projects, dataSource, repoCount } = await getPortfolioProjects();
  return (
    <PortfolioShell
      projects={projects}
      dataSource={dataSource}
      repoCount={repoCount}
      customAiLogoSrc={customAiLogoSrc}
    />
  );
}

export default function HomePage() {
  const customAiLogoSrc = detectCustomAiLogo();

  return (
    <Suspense
      fallback={
        <PortfolioShell
          projects={FEATURED_PROJECTS}
          dataSource="static"
          customAiLogoSrc={customAiLogoSrc}
        />
      }
    >
      <LivePortfolioContent customAiLogoSrc={customAiLogoSrc} />
    </Suspense>
  );
}
