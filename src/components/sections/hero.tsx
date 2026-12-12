import type { ComponentProps } from "react"
import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react"

import { CodeWindow } from "@/components/code-window"
import { StatusDot } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

const chipPositions = [
  "top-[12%] left-[2%] max-sm:top-[4%] max-sm:left-0",
  "top-[26%] right-0 [animation-delay:-2s] max-sm:top-auto max-sm:bottom-[10%] max-sm:left-0 max-sm:right-auto",
  "bottom-[18%] right-[6%] [animation-delay:-4s] max-sm:hidden",
]

export function Hero() {
  const { hero } = site
  return (
    <section className="page-container relative grid items-center overflow-x-clip gap-12 pt-8 pb-28 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1.05fr_1fr] lg:pt-12">
      <div>
        <Rise>
          {site.available && (
            <p className="kicker flex items-center gap-3">
              <StatusDot />
              Available for opportunities
              <span className="h-px w-10 bg-border-strong" />
            </p>
          )}
        </Rise>
        <Rise delay={80}>
          <p className="mt-9 text-lg text-muted-foreground">Hello, I&apos;m {site.name}</p>
        </Rise>
        <Rise delay={160}>
          <h1 className="mt-3.5 text-[clamp(48px,7vw,92px)] leading-none font-bold tracking-[-0.03em]">
            {hero.titleLines.map((line, i) => (
              <span key={line} className={i === hero.highlightLine ? "text-gradient block" : "block"}>
                {line}
              </span>
            ))}
          </h1>
        </Rise>
        <Rise delay={240}>
          <p className="mt-7 max-w-[520px] text-[17px] text-muted-foreground">
            {site.role} with <strong className="font-semibold text-foreground">{site.yearsOfExperience} years of experience</strong>{" "}
            {hero.lede}
          </p>
        </Rise>
        <Rise delay={320} className="mt-9 flex flex-wrap gap-3.5">
          <Button asChild variant="brand" size="xl">
            <a href="#work">
              Explore my work <ArrowUpRight />
            </a>
          </Button>
          <Button asChild variant="soft" size="xl">
            <a href="#contact">
              Get in touch <ArrowDownRight />
            </a>
          </Button>
        </Rise>
        <Rise delay={400} className="mt-12 flex flex-wrap items-center gap-5 text-[13px] text-muted-foreground">
          {hero.stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center gap-5">
              {i > 0 && <span className="hidden h-7 w-px bg-border-strong sm:block" />}
              <div>
                <strong className="font-semibold text-foreground">{stat.value}</strong> {stat.label}
              </div>
            </div>
          ))}
        </Rise>
      </div>

      <Rise delay={200} aria-hidden className="relative grid h-[400px] place-items-center perspective-[1200px] sm:h-[460px] lg:h-[520px]">
        <Orbit className="size-80 animate-spin-slow sm:size-[420px]" dot="bg-brand shadow-[0_0_16px_var(--brand)]" />
        <Orbit className="h-[220px] w-[330px] animate-spin-slower sm:h-[300px] sm:w-[520px]" dot="bg-brand-2 shadow-[0_0_16px_var(--brand-2)]" />

        <CodeWindow />

        {hero.floatingChips.map((chip, i) => (
          <div
            key={chip}
            className={`absolute z-[3] animate-float rounded-xl border border-border-strong bg-surface-alt/80 px-3.5 py-2 text-[13px] font-medium shadow-float backdrop-blur-md ${chipPositions[i] ?? ""}`}
          >
            {chip}
          </div>
        ))}

        <p className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-3 font-mono text-xs whitespace-nowrap text-faint">
          <span className="h-px w-7 bg-brand" />
          {hero.caption}
        </p>
      </Rise>

      <a
        href="#about"
        className="kicker absolute bottom-7 left-0 hidden items-center gap-3 text-[11px] text-faint lg:flex"
      >
        <span className="grid size-[30px] animate-bob place-items-center rounded-full border border-border-strong text-muted-foreground">
          <ArrowDown className="size-3.5" />
        </span>
        Scroll to explore
      </a>
    </section>
  )
}

function Orbit({ className, dot }: { className: string; dot: string }) {
  return (
    <div className={`absolute rounded-full border ${className}`}>
      <span className={`absolute -top-1 left-1/2 size-2 rounded-full ${dot}`} />
    </div>
  )
}

/** CSS-only entrance animation: plays on first paint, no JavaScript needed (keeps the hero visible before hydration). */
function Rise({ delay = 0, className, style, ...props }: ComponentProps<"div"> & { delay?: number }) {
  return <div className={cn("animate-rise", className)} style={{ animationDelay: `${delay}ms`, ...style }} {...props} />
}
