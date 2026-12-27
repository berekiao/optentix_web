import Link from "next/link";
import type { Project } from "@/lib/content";
import { ProjectVisual } from "./project-visual";
import { Arrow } from "./ui";

export function ProjectCard({ project, tall = false }: { project: Project; tall?: boolean }) {
  return (
    <Link href={`/realisations/${project.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] bg-white">
      <ProjectVisual project={project} className={tall ? "aspect-[4/3]" : "aspect-[16/11]"} />
      <div className="flex flex-1 flex-col-reverse items-start justify-between gap-4 p-6 sm:flex-row sm:gap-6">
        <div>
          <p className="font-mono text-[11px] tracking-wider text-muted uppercase">
            {project.sector} · {project.year}
          </p>
          <h3 className="mt-2 flex items-center gap-2 text-2xl font-bold tracking-tight">
            {project.client}
            <Arrow className="-rotate-45 opacity-0 transition-opacity group-hover:opacity-100" />
          </h3>
          <p className="mt-1 text-muted">{project.summary}</p>
        </div>
        <div className="shrink-0 sm:text-right">
          <p className="display text-4xl whitespace-nowrap">{project.headline.value}</p>
          <p className="text-xs text-muted sm:max-w-28">{project.headline.label}</p>
        </div>
      </div>
    </Link>
  );
}
