import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export function TagList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {items.map((item) => (
        <li key={item}>
          <Badge
            variant="outline"
            className="h-auto rounded-md border-border bg-surface px-2.5 py-1 font-mono text-xs font-normal text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
          >
            {item}
          </Badge>
        </li>
      ))}
    </ul>
  )
}
