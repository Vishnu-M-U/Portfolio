import { Reveal } from "@/components/motion"
import { cn } from "@/lib/utils"

type Props = {
  index: string
  label: string
  lines: readonly [string, string]
  sub?: string
  className?: string
}

/** "01 / LABEL" kicker + two-line heading (second line dimmed) + optional sub text on the right. */
export function SectionHeading({ index, label, lines, sub, className }: Props) {
  return (
    <Reveal
      className={cn(
        "mb-16 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10",
        className,
      )}
    >
      <div>
        <p className="kicker">
          {index} / {label}
        </p>
        <SectionTitle lines={lines} className="mt-[18px]" />
      </div>
      {sub && <p className="max-w-[380px] text-[15px] text-muted-foreground">{sub}</p>}
    </Reveal>
  )
}

export function SectionTitle({ lines, className }: { lines: readonly [string, string]; className?: string }) {
  return (
    <h2 className={cn("text-[clamp(38px,5.2vw,64px)] leading-[1.05] font-bold tracking-[-0.03em]", className)}>
      {lines[0]}
      <br />
      <span className="text-muted-foreground">{lines[1]}</span>
    </h2>
  )
}
