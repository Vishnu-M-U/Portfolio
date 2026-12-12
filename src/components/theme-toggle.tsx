"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"

/**
 * Single light/dark switch.
 * First-time visitors get their OS theme; clicking flips it and remembers the choice.
 * Both icons are rendered and swapped with CSS (`dark:`), so there's no flicker on load.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <Button
      variant="outline"
      size="icon-lg"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
      className="relative size-10 overflow-hidden rounded-xl bg-card hover:text-brand"
    >
      <Sun className="size-[18px] scale-100 rotate-0 transition-transform duration-500 ease-out-expo dark:scale-0 dark:-rotate-90" />
      <Moon className="absolute size-[18px] scale-0 rotate-90 transition-transform duration-500 ease-out-expo dark:scale-100 dark:rotate-0" />
    </Button>
  )
}
