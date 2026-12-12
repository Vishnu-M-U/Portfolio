import { Reveal } from "@/components/motion"
import { SectionTitle } from "@/components/section-heading"
import { site } from "@/lib/site"

export function Learning() {
  const { learning } = site
  return (
    <section id="learning" className="py-24 md:py-32">
      <div className="page-container">
        <Reveal className="grid gap-10 rounded-[28px] border bg-card px-6 py-8 md:p-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="kicker">05 / Always learning</p>
            <SectionTitle lines={learning.heading} className="mt-[18px] mb-6" />
            <p className="max-w-[380px] text-[15px] text-muted-foreground">{learning.sub}</p>
          </div>
          <ol className="self-center">
            {learning.items.map((item, i) => (
              <li key={item.title} className="grid grid-cols-[48px_1fr] border-b py-5 first:border-t">
                <span className="pt-0.5 font-mono text-xs text-brand">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <strong className="block text-[15px] font-semibold">{item.title}</strong>
                  <small className="text-[13px] text-faint">{item.source}</small>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
