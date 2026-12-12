import { site } from "@/lib/site"

export function Logo() {
  return (
    <a href="#top" aria-label="Back to top" className="inline-flex items-center gap-3 font-mono text-sm font-medium tracking-[0.12em]">
      <span className="grid size-[34px] place-items-center rounded-[10px] bg-brand-gradient font-heading text-[17px] font-bold tracking-normal text-primary-foreground">
        {site.initial}
      </span>
      <span>
        {site.shortName}
        <span className="text-faint">{site.logoSuffix}</span>
      </span>
    </a>
  )
}

export function StatusDot() {
  return <span className="inline-block size-2 shrink-0 rounded-full bg-brand animate-pulse-ring" />
}
