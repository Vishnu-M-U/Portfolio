import { ArrowUpRight } from "lucide-react"

import { Reveal } from "@/components/motion"
import { SectionHeading } from "@/components/section-heading"
import { site } from "@/lib/site"

const linkClass =
  "group inline-flex items-center gap-1.5 border-b border-border-strong pb-0.5 transition-colors hover:border-brand hover:text-brand"

export function About() {
  const { about } = site
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="page-container">
        <SectionHeading index="01" label="A little about me" lines={about.heading} />
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="font-heading text-[clamp(22px,2.4vw,30px)] leading-[1.35] font-medium tracking-[-0.015em]">
              {about.lead.before}
              <span className="text-brand">{about.lead.highlight}</span>
              {about.lead.after}
            </p>
          </Reveal>
          <Reveal delay={100} className="grid content-start gap-[18px] text-muted-foreground">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <div className="mt-2.5 flex flex-wrap gap-6 text-sm text-foreground">
              {site.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {s.label}
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
              <a
                href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${site.resumeUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Resume
                <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
