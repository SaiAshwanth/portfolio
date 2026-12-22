"use client"

import { useEffect, useState } from "react"
import { MotionConfig } from "framer-motion"
import type { CaseStudy } from "@/lib/constants"
import { AmbientWorldCanvas } from "./three/AmbientWorldCanvas"
import { ToastProvider } from "./ui/ToastProvider"
import { CommandPalette } from "./ui/CommandPalette"
import { Navigation } from "./Navigation"
import { HeroSection } from "./HeroSection"
import { WorkShowcaseSection } from "./WorkShowcaseSection"
import { WorkspaceSection } from "./WorkspaceSection"
import { TechLogosSection } from "./TechLogosSection"
import { PracticeSection } from "./PracticeSection"
import { ContactSection } from "./ContactSection"
import { Footer } from "./Footer"
import { CaseStudyModal } from "./CaseStudyModal"

export function PortfolioApp() {
  const [commandOpen, setCommandOpen] = useState(false)
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setCommandOpen((prev) => !prev)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <AmbientWorldCanvas />

        <Navigation onOpenCommand={() => setCommandOpen(true)} />

        <main className="relative z-10 flex-1">
          <HeroSection />
          <WorkShowcaseSection onSelectProject={setSelectedStudy} />
          <WorkspaceSection />
          <TechLogosSection />
          <PracticeSection />
          <ContactSection />
        </main>

        <Footer />

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onSelectProject={setSelectedStudy}
        />

        <CaseStudyModal
          study={selectedStudy}
          onClose={() => setSelectedStudy(null)}
          onSelect={setSelectedStudy}
        />
      </ToastProvider>
    </MotionConfig>
  )
}
