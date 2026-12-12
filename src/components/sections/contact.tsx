import { ArrowUpRight } from "lucide-react"

import { Logo, StatusDot } from "@/components/logo"
import { Reveal } from "@/components/motion"
import { Button } from "@/components/ui/button"
import { site } from "@/lib/site"

export function Contact() {
  const { contact } = site
  return (
    <section id="contact" className="py-24 md:py-32">
      <Reveal className="page-container flex flex-col items-center text-center">
        <p className="kicker">06 / What&apos;s next?</p>
        <h2 className="mt-[22px] mb-[26px] text-[clamp(46px,8vw,104px)] leading-[0.98] font-bold tracking-[-0.03em]">
          {contact.heading[0]}
          <br />
          <span className="text-gradient">{contact.heading[1]}</span>
        </h2>
        <p className="mb-10 max-w-[520px] text-[17px] text-muted-foreground">{contact.sub}</p>
        <Button asChild variant="brand" size="2xl">
          <a href={`mailto:${site.email}`}>
            Say hello <ArrowUpRight />
          </a>
        </Button>
        <p className="mt-8 flex items-center gap-2.5 text-sm text-muted-foreground">
          <StatusDot />
          {site.location} · Open to opportunities
        </p>
      </Reveal>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t py-8">
      <div className="page-container flex flex-wrap items-center justify-between gap-5 text-[13px] text-faint">
        <Logo />
        <p>
          © {new Date().getFullYear()} {site.name} · {site.footerNote}
        </p>
        <a href="#top" className="font-mono text-xs tracking-[0.14em] uppercase transition-colors hover:text-brand">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
