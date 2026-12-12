import { CodeXml, Database, FlaskConical, Palette, ShieldCheck, Wrench, type LucideIcon } from "lucide-react"

import { Reveal, SpotlightCard } from "@/components/motion"
import { SectionHeading } from "@/components/section-heading"
import { TagList } from "@/components/tag-list"
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { site, type SkillGroup } from "@/lib/site"

const icons: Record<SkillGroup["icon"], LucideIcon> = {
  code: CodeXml,
  palette: Palette,
  database: Database,
  shield: ShieldCheck,
  flask: FlaskConical,
  wrench: Wrench,
}

export function Skills() {
  const { skills } = site
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="page-container">
        <SectionHeading index="03" label="My toolkit" lines={skills.heading} sub={skills.sub} />
        <div className="grid gap-5 md:grid-cols-2">
          {skills.groups.map((group, i) => {
            const Icon = icons[group.icon]
            return (
              <Reveal key={group.title} delay={(i % 2) * 80} className="h-full">
                <SpotlightCard className="h-full gap-0 rounded-2xl border bg-card py-7 ring-0 transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-border-strong">
                  <CardHeader className="px-7">
                    <div className="mb-7 flex items-center justify-between">
                      <span className="grid size-10 place-items-center rounded-[10px] border border-border-strong text-brand">
                        <Icon className="size-[18px]" />
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.16em] text-faint uppercase">
                        {String(group.items.length).padStart(2, "0")} skills
                      </span>
                    </div>
                    <CardTitle className="mb-[18px] font-heading text-[22px] font-semibold">{group.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="px-7">
                    <TagList items={group.items} />
                  </CardContent>
                </SpotlightCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
