import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"
import { ogImage } from "@/lib/og"
import { site } from "@/lib/site"
import "./globals.css"

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] })
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
})
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
})

const title = `${site.name} | ${site.role}`
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  keywords: ["Frontend Engineer", "React", "Next.js", "TypeScript", site.name, site.location],
  alternates: { canonical: `${basePath}/` },
  openGraph: {
    title,
    description: site.description,
    url: `${basePath}/`,
    siteName: site.name,
    locale: "en_IN",
    type: "profile",
    images: [{ url: `${basePath}/og.png`, ...ogImage }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: [{ url: `${basePath}/og.png`, alt: ogImage.alt }],
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fb" },
    { media: "(prefers-color-scheme: dark)", color: "#07090f" },
  ],
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-svh">
        <noscript>
          <style>{".reveal{opacity:1!important;translate:none!important}"}</style>
        </noscript>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
