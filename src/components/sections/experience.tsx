import { Reveal } from "@/components/motion"
import { SectionHeading } from "@/components/section-heading"
import { TagList } from "@/components/tag-list"
import { site } from "@/lib/site"

export function Experience() {
  const { experience } = site
  return (
    <section id="experience" className="border-y bg-surface-alt/70 py-24 md:py-32">
      <div className="page-container">
        <SectionHeading index="02" label="The journey" lines={experience.heading} sub={experience.sub} />
        <ol className="border-t">
          {experience.roles.map((role, i) => (
            <li key={`${role.title}-${role.period}`} className="border-b">
              <Reveal className="grid gap-2.5 py-10 md:grid-cols-[120px_1fr] md:gap-6">
                <span className="pt-1.5 font-mono text-sm text-brand">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-[26px] font-semibold">{role.title}</h3>
                  <p className="mt-2 mb-4 font-mono text-[13px] text-faint">
                    {role.company} · {role.period}
                  </p>
                  <p className="max-w-[720px] text-muted-foreground">{role.summary}</p>
                  {role.highlights && (
                    <ul className="mt-5 grid max-w-[820px] gap-2.5 text-[15px] text-muted-foreground">
                      {role.highlights.map((h) => (
                        <li key={h} className="flex gap-3">
                          <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-brand" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                  {role.tags && <TagList items={role.tags} className="mt-6" />}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
