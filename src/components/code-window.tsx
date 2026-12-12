"use client"

import { useEffect, useRef } from "react"

import { site } from "@/lib/site"

type Token = { text: string; kind?: "key" | "str" | "bool" }
const t = (text: string, kind?: Token["kind"]): Token => ({ text, kind })
const s = (v: string) => t(`'${v}'`, "str")

/** Builds the "developer as an object" snippet from site data. */
function buildLines(): Token[][] {
  const { hero, name, role, company } = site
  const stackLines: Token[][] = []
  for (let i = 0; i < hero.codeStack.length; i += 2) {
    const pair = hero.codeStack.slice(i, i + 2)
    const last = i + 2 >= hero.codeStack.length
    stackLines.push([
      t("    "),
      ...pair.flatMap((item, j) => [s(item), t(j < pair.length - 1 ? ", " : last ? "" : ",")]),
    ])
  }
  return [
    [t("const", "key"), t(" engineer = {")],
    [t("  name: "), s(name), t(",")],
    [t("  role: "), s(role), t(",")],
    [t("  company: "), s(company), t(",")],
    [t("  stack: [")],
    ...stackLines,
    [t("  ],")],
    [t("  loves: "), s(hero.codeLoves), t(",")],
    [t("  openToWork: "), t(String(site.available), "bool")],
    [t("}")],
  ]
}

const kindClass = { key: "text-code-key", str: "text-code-str", bool: "text-code-bool" } as const

export function CodeWindow() {
  const card = useRef<HTMLDivElement>(null)
  const lines = buildLines()

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!fine || reduce) return
    const onMove = (e: PointerEvent) => {
      const x = e.clientX / window.innerWidth - 0.5
      const y = e.clientY / window.innerHeight - 0.5
      if (card.current) card.current.style.transform = `rotateY(${x * 14 - 4}deg) rotateX(${-y * 10 + 3}deg)`
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [])

  return (
    <div
      ref={card}
      className="relative z-[2] w-full max-w-[440px] rounded-2xl border border-border-strong bg-surface-alt/85 shadow-float backdrop-blur-md transition-transform duration-500 ease-out-expo [transform:rotateY(-8deg)_rotateX(6deg)]"
    >
      <div className="flex items-center justify-between border-b px-[18px] py-3.5">
        <span className="flex gap-[7px]">
          <i className="size-2.5 rounded-full bg-[#ff5f57]" />
          <i className="size-2.5 rounded-full bg-[#febc2e]" />
          <i className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="font-mono text-xs text-faint">{site.hero.codeFile}</span>
      </div>
      <pre className="overflow-hidden px-4 pt-4 pb-5 font-mono text-xs leading-[1.85] sm:px-[22px] sm:pt-5 sm:pb-6 sm:text-[13.5px]">
        <code>
          {lines.map((line, i) => (
            <span key={i} className="block animate-line-in" style={{ animationDelay: `${500 + i * 120}ms` }}>
              <span className="mr-3 text-faint select-none sm:mr-[18px]">{String(i + 1).padStart(2, "0")}</span>
              {line.map((tok, j) => (
                <span key={j} className={tok.kind ? kindClass[tok.kind] : undefined}>
                  {tok.text}
                </span>
              ))}
              {i === lines.length - 1 && (
                <span className="ml-1 inline-block h-4 w-2 animate-blink bg-brand align-[-3px]" />
              )}
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}
