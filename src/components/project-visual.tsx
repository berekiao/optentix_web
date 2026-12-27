import type { Project } from "@/lib/content";

export function ProjectVisual({ project, className = "" }: { project: Project; className?: string }) {
  const { from, to, ink } = project.palette;
  const showBrowser = project.kind !== "mobile";
  const showPhone = project.kind !== "web";

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden ${className}`}
      style={{ background: `radial-gradient(120% 90% at 0% 0%, ${from} 0%, ${to} 100%)` }}
    >
      {showBrowser && (
        <div
          className={`absolute rounded-xl bg-white shadow-2xl shadow-black/15 transition-transform duration-700 group-hover:-translate-y-2 ${
            showPhone ? "top-[14%] left-[8%] h-[78%] w-[72%]" : "top-[12%] left-[10%] h-[80%] w-[80%]"
          }`}
        >
          <div className="flex items-center gap-1.5 border-b border-black/5 px-3 py-2">
            <span className="size-2 rounded-full bg-black/10" />
            <span className="size-2 rounded-full bg-black/10" />
            <span className="size-2 rounded-full bg-black/10" />
            <span className="ml-3 h-2 w-1/3 rounded-full bg-black/5" />
          </div>
          <div className="p-[6%]">
            <div className="flex items-center justify-between">
              <span className="h-2 w-12 rounded-full" style={{ background: ink }} />
              <span className="flex gap-2">
                <span className="h-1.5 w-6 rounded-full bg-black/10" />
                <span className="h-1.5 w-6 rounded-full bg-black/10" />
                <span className="h-1.5 w-6 rounded-full bg-black/10" />
              </span>
            </div>
            <div className="mt-[8%] h-3 w-3/4 rounded-full" style={{ background: ink }} />
            <div className="mt-2 h-3 w-1/2 rounded-full" style={{ background: ink, opacity: 0.85 }} />
            <div className="mt-3 h-1.5 w-2/3 rounded-full bg-black/10" />
            <div className="mt-4 h-5 w-20 rounded-full" style={{ background: ink }} />
            <div className="mt-[8%] grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="aspect-[4/3] rounded-md" style={{ background: i === 1 ? to : from }} />
              ))}
            </div>
          </div>
        </div>
      )}

      {showPhone && (
        <div
          className={`absolute rounded-[1.4rem] border-4 border-ink bg-white shadow-2xl shadow-black/25 transition-transform duration-700 group-hover:-translate-y-3 ${
            showBrowser ? "right-[7%] bottom-[-6%] h-[72%] w-[26%]" : "top-[10%] left-1/2 h-[95%] w-[34%] -translate-x-1/2"
          }`}
        >
          <div className="mx-auto mt-1.5 h-1.5 w-1/3 rounded-full bg-ink" />
          <div className="p-[10%]">
            <div className="h-2 w-2/3 rounded-full" style={{ background: ink }} />
            <div className="mt-3 aspect-square rounded-lg" style={{ background: `linear-gradient(135deg, ${from}, ${to})` }} />
            <div className="mt-3 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-black/10" />
              <div className="h-1.5 w-4/5 rounded-full bg-black/10" />
              <div className="h-1.5 w-3/5 rounded-full bg-black/10" />
            </div>
            <div className="mt-3 h-4 w-full rounded-full" style={{ background: ink }} />
          </div>
        </div>
      )}

      {project.kind === "mobile" && (
        <div className="absolute top-[22%] left-[12%] hidden h-[70%] w-[26%] -rotate-6 rounded-[1.4rem] border-4 border-ink/80 bg-white/80 shadow-xl sm:block">
          <div className="p-[10%]">
            <div className="h-2 w-1/2 rounded-full" style={{ background: ink }} />
            <div className="mt-3 space-y-2">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <span className="size-3 shrink-0 rounded" style={{ background: to }} />
                  <span className="h-1.5 w-full rounded-full bg-black/10" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
