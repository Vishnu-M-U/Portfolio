"use client"

import { useEffect, useRef, useState, type ComponentProps, type CSSProperties, type PointerEvent } from "react"

import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

/** Fades + slides its children in the first time they scroll into view. */
export function Reveal({
  delay = 0,
  className,
  style,
  ...props
}: ComponentProps<"div"> & { delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-shown={shown}
      className={cn("reveal", className)}
      style={{ "--reveal-delay": `${delay}ms`, ...style } as CSSProperties}
      {...props}
    />
  )
}

/** shadcn Card with a soft light that follows the cursor. */
export function SpotlightCard({ className, onPointerMove, ...props }: ComponentProps<typeof Card>) {
  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
    onPointerMove?.(e)
  }
  return <Card className={cn("spotlight", className)} onPointerMove={handleMove} {...props} />
}

/** Fixed grid + a glow that drifts toward the pointer. */
export function Backdrop() {
  const glow = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!fine || reduce) return
    const onMove = (e: globalThis.PointerEvent) => {
      glow.current?.style.setProperty("left", `${(e.clientX / window.innerWidth) * 100}%`)
      glow.current?.style.setProperty("top", `${(e.clientY / window.innerHeight) * 100}%`)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0" />
      <div
        ref={glow}
        className="absolute top-[20%] left-[70%] size-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[left,top] duration-700 ease-out-expo"
        style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--brand-2) 14%, transparent), transparent 60%)" }}
      />
    </div>
  )
}
