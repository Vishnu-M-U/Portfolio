"use client"

import { ArrowUpRight, Menu } from "lucide-react"
import { useEffect, useState } from "react"

import { Logo } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string>("")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`)
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    site.nav.forEach(({ href }) => {
      const el = document.querySelector(href)
      if (el) io.observe(el)
    })

    return () => {
      window.removeEventListener("scroll", onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-transparent transition-colors duration-300",
        scrolled && "border-border bg-background/75 backdrop-blur-xl backdrop-saturate-150",
      )}
    >
      <div className="page-container flex h-[72px] items-center justify-between gap-5">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm text-muted-foreground lg:flex">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-active={active === item.href}
              className="relative transition-colors after:absolute after:inset-x-0 after:-bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 hover:text-foreground data-[active=true]:text-foreground data-[active=true]:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button asChild variant="soft" size="lg" className="hidden h-10 rounded-xl px-4 lg:inline-flex">
            <a href="#contact">
              Let&apos;s talk <ArrowUpRight />
            </a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon-lg" className="rounded-xl lg:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="top" className="bg-background/95 px-6 pt-16 pb-8 backdrop-blur-xl">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <nav className="flex flex-col">
                {site.nav.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <a href={item.href} className="border-b py-4 font-heading text-2xl">
                      {item.label}
                    </a>
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
