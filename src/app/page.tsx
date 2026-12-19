import { Suspense } from "react";
import { FEATURED_PROJECTS } from "@/data/profile";
import { getPortfolioProjects } from "@/lib/github";
import { PortfolioShell } from "@/components/PortfolioShell";

async function LivePortfolioContent() {
  const { projects, dataSource, repoCount } = await getPortfolioProjects();
  return (
    <PortfolioShell
      projects={projects}
      dataSource={dataSource}
      repoCount={repoCount}
    />
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <PortfolioShell projects={FEATURED_PROJECTS} dataSource="static" />
      }
    >
      <LivePortfolioContent />
    </Suspense>
  );
}
