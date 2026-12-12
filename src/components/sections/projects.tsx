import { ArrowUpRight } from "lucide-react"
import type { CSSProperties } from "react"

import { Reveal, SpotlightCard } from "@/components/motion"
import { SectionHeading } from "@/components/section-heading"
import { TagList } from "@/components/tag-list"
import { Badge } from "@/components/ui/badge"
import { site, type Project } from "@/lib/site"
import { cn } from "@/lib/utils"

export function Projects() {
  const { projects } = site
  return (
    <section id="work" className="border-y bg-surface-alt/70 py-24 md:py-32">
      <div className="page-container">
        <SectionHeading index="04" label="Selected work" lines={projects.heading} sub={projects.sub} />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.items.map((project, i) => {
            const isLastOdd = i === projects.items.length - 1 && projects.items.length % 2 === 1
            return (
              <Reveal key={project.title} delay={(i % 2) * 80} className={cn(isLastOdd && "md:col-span-2")}>
                <ProjectCard project={project} index={i} />
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <SpotlightCard className="group h-full gap-0 rounded-2xl border bg-card py-0 ring-0 transition-[border-color,translate] duration-300 hover:-translate-y-1.5 hover:border-border-strong">
      <ProjectPreview project={project} index={index} />
      <div className="px-7 pt-6 pb-8">
        <p className="font-mono text-xs text-faint">{project.category}</p>
        <div className="mt-2.5 mb-3 flex items-center justify-between gap-4">
          <h3 className="text-[26px] font-semibold">{project.title}</h3>
          {project.href && (
            <a
              href={project.href}
              aria-label={`Open ${project.title}`}
              target={project.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="grid size-[38px] shrink-0 place-items-center rounded-full border border-border-strong transition-all duration-300 hover:rotate-45 hover:bg-brand hover:text-primary-foreground"
            >
              <ArrowUpRight className="size-4" />
            </a>
          )}
        </div>
        <p className="mb-5 text-[15px] text-muted-foreground">{project.description}</p>
        <TagList items={project.tags} />
      </div>
    </SpotlightCard>
  )
}

/** Drawn UI mock-up tinted by the project's hue — swap for a real screenshot with next/image if you prefer. */
function ProjectPreview({ project, index }: { project: Project; index: number }) {
  const { hue, preview, status } = project
  const c = (l: number, a: number, s = 60) => `hsl(${hue} ${s}% ${l}% / ${a})`
  const bar = (width = "100%") => <span className="block h-[9px] rounded" style={{ width, background: c(60, 0.35) }} />

  return (
    <div
      className="relative grid h-[220px] place-items-center overflow-hidden border-b sm:h-[280px]"
      style={{
        background: `radial-gradient(ellipse at 50% 120%, ${c(50, 0.28, 70)}, transparent 65%), linear-gradient(180deg, ${c(40, 0.1)}, transparent)`,
      }}
    >
      <span
        aria-hidden
        className="absolute h-[200px] w-[520px] -rotate-12 rounded-[50%] border"
        style={{ borderColor: c(60, 0.25, 70) } as CSSProperties}
      />
      <span className="absolute top-[18px] left-5 font-mono text-[13px] text-muted-foreground">
        /{String(index + 1).padStart(2, "0")}
      </span>
      <Badge
        variant="outline"
        className={cn(
          "absolute right-[18px] bottom-[18px] z-[2] h-auto border-border-strong bg-background/70 px-3 py-1 font-mono text-[11px] font-normal text-muted-foreground backdrop-blur",
          status === "Live" && "border-brand/50 text-brand",
          status === "Enterprise" && "border-brand-2/50 text-brand-2",
        )}
      >
        {status === "Live" && <span className="size-1.5 rounded-full bg-brand" />}
        {status === "Enterprise" && <span className="size-1.5 rounded-full bg-brand-2" />}
        {status}
      </Badge>

      <div
        aria-hidden
        className="relative z-[1] w-[76%] max-w-[360px] translate-y-2.5 -rotate-4 rounded-xl border border-border-strong bg-surface-alt/90 shadow-float transition-transform duration-500 ease-out-expo group-hover:translate-y-0 group-hover:scale-[1.03] group-hover:rotate-0 sm:w-[62%]"
      >
        <div className="flex gap-[5px] border-b px-3 py-2.5">
          {[0, 1, 2].map((d) => (
            <i key={d} className="size-[7px] rounded-full bg-border-strong" />
          ))}
        </div>
        <div className="flex h-[140px] gap-2.5 p-3">
          {preview === "dashboard" && (
            <>
              <div className="w-[26%] rounded-md" style={{ background: c(55, 0.15) }} />
              <div className="flex flex-1 flex-col gap-2">
                {bar()}
                {bar()}
                {bar("60%")}
                <div className="flex flex-1 items-end gap-1.5">
                  {[40, 65, 50, 85, 70, 95].map((h) => (
                    <b key={h} className="flex-1 rounded-t-[3px]" style={{ height: `${h}%`, background: c(55, 0.6, 70) }} />
                  ))}
                </div>
              </div>
            </>
          )}
          {preview === "cards" && (
            <div className="flex flex-1 flex-col gap-2">
              {bar("60%")}
              <div className="grid flex-1 grid-cols-3 gap-1.5">
                {[0, 1, 2].map((k) => (
                  <b key={k} className="rounded-md border" style={{ background: c(55, 0.22), borderColor: c(60, 0.25) }} />
                ))}
              </div>
              {bar()}
              {bar("40%")}
            </div>
          )}
          {preview === "form" && (
            <div className="grid flex-1 grid-cols-2 content-start gap-x-2.5 gap-y-2">
              {[0, 1, 2, 3].map((k) => (
                <div key={k} className="flex flex-col gap-1">
                  <span className="block h-1.5 w-1/2 rounded" style={{ background: c(60, 0.3) }} />
                  <span className="block h-[18px] rounded-md border" style={{ background: c(55, 0.1), borderColor: c(60, 0.3) }} />
                </div>
              ))}
              <span className="col-span-2 block h-[18px] rounded-md border" style={{ background: c(55, 0.1), borderColor: c(60, 0.3) }} />
              <span className="col-start-2 block h-[18px] w-2/3 justify-self-end rounded-md" style={{ background: c(60, 0.65, 70) }} />
            </div>
          )}
          {preview === "chat" && (
            <div className="flex flex-1 flex-col gap-2">
              {["60%", "40%", "60%", "40%"].map((w, k) => (
                <span
                  key={k}
                  className={cn("block h-[18px] rounded-lg", k % 2 === 1 && "self-end")}
                  style={{ width: w, background: k % 2 ? c(65, 0.55, 70) : c(60, 0.35) }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
