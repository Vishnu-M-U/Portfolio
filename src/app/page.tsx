import { Backdrop } from "@/components/motion"
import { About } from "@/components/sections/about"
import { Contact, SiteFooter } from "@/components/sections/contact"
import { Experience } from "@/components/sections/experience"
import { Hero } from "@/components/sections/hero"
import { Learning } from "@/components/sections/learning"
import { Projects } from "@/components/sections/projects"
import { Skills } from "@/components/sections/skills"
import { SiteHeader } from "@/components/site-header"

export default function Home() {
  return (
    <>
      <span id="top" className="absolute top-0" aria-hidden />
      <Backdrop />
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Learning />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
