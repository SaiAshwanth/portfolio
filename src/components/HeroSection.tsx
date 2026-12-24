"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  IconArrowDownRight,
  IconArrowUpRight,
  IconLayers,
  IconMonitor,
  IconSmartphone,
} from "./ui/Icons"
import { SITE } from "@/lib/constants"

const FOCUS_MODES = [
  {
    id: "web",
    label: "Web",
    icon: IconMonitor,
    metric: "Next.js & React",
    headline: "Multi-role enterprise platforms",
    detail:
      "Fast, SEO-ready web systems with clean architecture, strict TypeScript, and smooth state synchronization.",
    stat: "4+ Domains",
  },
  {
    id: "mobile",
    label: "Mobile",
    icon: IconSmartphone,
    metric: "React Native",
    headline: "iOS & Android production apps",
    detail:
      "Native-feel gesture navigation, payment workflows, offline-tolerant lists, and secure token sessions.",
    stat: "12+ Screens",
  },
  {
    id: "spatial",
    label: "3D & UI",
    icon: IconLayers,
    metric: "Three.js & Motion",
    headline: "Interactive product storytelling",
    detail:
      "60 FPS WebGL scenes, spring micro-interactions, responsive layouts, and full reduced-motion support.",
    stat: "60 FPS",
  },
] as const

export function HeroSection() {
  const [focusIdx, setFocusIdx] = useState(0)
  const [istClock, setIstClock] = useState("")
  const activeFocus = FOCUS_MODES[focusIdx]
  const FocusIcon = activeFocus.icon

  useEffect(() => {
    const update = () => {
      try {
        const time = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date())
        setIstClock(`${time.toUpperCase()} IST`)
      } catch {
        setIstClock("HYD, IN")
      }
    }
    update()
    const timer = setInterval(update, 30000)
    return () => clearInterval(timer)
  }, [])

  // Gentle auto-cycle on the unique hero focus card
  useEffect(() => {
    const timer = setInterval(() => {
      setFocusIdx((prev) => (prev + 1) % FOCUS_MODES.length)
    }, 4800)
    return () => clearInterval(timer)
  }, [])

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="hero"
      className="relative z-10 min-h-[88svh] sm:min-h-[90svh] flex flex-col justify-between pt-22 sm:pt-24 pb-8 sm:pb-10 px-5 sm:px-10 max-w-[1360px] mx-auto"
      aria-label="Introduction"
    >
      {/* Clean Top Metadata Line */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#17171A]/12 text-xs text-[#57534E]"
      >
        <span className="tracking-[0.02em]">
          {SITE.title} · Web, Mobile &amp; Interactive UI
        </span>
        <span className="font-mono text-[11px] text-[#9A7B4F] font-medium">
          {SITE.location}
          {istClock ? ` · ${istClock}` : ""}
        </span>
      </motion.div>

      {/* Main Split Hero: Editorial Statement Left + Interactive Focus Deck Right */}
      <div className="my-auto py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-7">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial font-normal text-[2.95rem] sm:text-6xl lg:text-[4.8rem] xl:text-[5.25rem] leading-[0.98] tracking-[-0.02em] text-[#17171A]"
          >
            Building fast,{" "}
            <span className="italic text-[#1E3A5F]">refined</span> web &amp; mobile
            products.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-lg text-sm sm:text-base lg:text-[17px] text-[#57534E] leading-relaxed"
          >
            2+ years shipping production Next.js platforms, React Native apps, and
            interactive 3D interfaces across healthcare, real estate, commerce, and
            enterprise teams.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => scrollTo("#work")}
              className="group px-6 py-3 rounded-full bg-[#1E3A5F] text-white text-sm font-medium inline-flex items-center gap-2 hover:bg-[#172B47] shadow-[0_10px_26px_rgba(30,58,95,0.2)] transition-colors cursor-pointer"
            >
              <span>View Projects</span>
              <IconArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <a
              href={`mailto:${SITE.email}?subject=Resume%20Request`}
              className="px-5 py-3 rounded-full border border-[#17171A]/18 bg-white/80 backdrop-blur-md text-sm font-medium text-[#17171A] inline-flex items-center gap-2 hover:border-[#1E3A5F] hover:text-[#1E3A5F] transition-colors"
            >
              <span>Request Resume</span>
              <IconArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* Unique Interactive Hero Piece: Architectural Craft Switcher Card */}
        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 lg:justify-self-end w-full max-w-md"
        >
          <div className="atelier-surface-strong rounded-2xl p-4 sm:p-5 space-y-4">
            {/* Switchable Specialty Tabs */}
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#17171A]/8">
              <div className="inline-flex items-center p-0.5 rounded-full bg-[#F7F5F0] border border-[#17171A]/8">
                {FOCUS_MODES.map((mode, idx) => {
                  const selected = idx === focusIdx
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setFocusIdx(idx)}
                      className={`relative px-3 py-1 rounded-full text-[11px] transition-colors cursor-pointer ${
                        selected ? "text-white font-medium" : "text-[#57534E] hover:text-[#17171A]"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="hero-focus-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#1E3A5F]"
                        />
                      )}
                      <span className="relative z-10">{mode.label}</span>
                    </button>
                  )
                })}
              </div>

              {/* Minimal Rotating Engineering Dial */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                className="w-7 h-7 rounded-full border border-dashed border-[#9A7B4F]/55 flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#1E3A5F]" />
              </motion.div>
            </div>

            {/* Animated Focus Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFocus.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-2.5 min-h-[108px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A7B4F] font-medium">
                    <FocusIcon className="w-3.5 h-3.5 text-[#1E3A5F]" />
                    {activeFocus.metric}
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#1E3A5F]/8 text-[#1E3A5F] font-medium">
                    {activeFocus.stat}
                  </span>
                </div>

                <h2 className="font-editorial text-2xl text-[#17171A] leading-snug">
                  {activeFocus.headline}
                </h2>
                <p className="text-xs sm:text-[13px] text-[#57534E] leading-relaxed">
                  {activeFocus.detail}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Interactive Auto-Advance Bar */}
            <div className="pt-2 flex items-center justify-between gap-3">
              <div className="flex-1 flex gap-1.5">
                {FOCUS_MODES.map((m, idx) => (
                  <div
                    key={m.id}
                    className="h-[2px] flex-1 bg-[#17171A]/10 rounded-full overflow-hidden"
                  >
                    {idx === focusIdx && (
                      <motion.div
                        key={`prog-${focusIdx}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 4.8, ease: "linear" }}
                        style={{ transformOrigin: "left" }}
                        className="h-full bg-[#1E3A5F]"
                      />
                    )}
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => scrollTo("#work")}
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#1E3A5F] hover:text-[#9A7B4F] transition-colors cursor-pointer shrink-0"
              >
                Explore →
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Compact Proof Strip */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className="pt-4 border-t border-[#17171A]/12 flex flex-wrap items-end justify-between gap-6"
      >
        <div className="flex flex-wrap items-center gap-8 sm:gap-12">
          <div>
            <p className="font-editorial text-2xl sm:text-3xl text-[#17171A] leading-none">
              {SITE.experience}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#57534E] mt-1">
              Experience
            </p>
          </div>
          <div>
            <p className="font-editorial text-2xl sm:text-3xl text-[#1E3A5F] leading-none">
              {SITE.projects}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#57534E] mt-1">
              Shipped
            </p>
          </div>
          <div className="hidden sm:block">
            <p className="font-editorial text-2xl sm:text-3xl text-[#9A7B4F] leading-none">
              Web &amp; Mobile
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#57534E] mt-1">
              Full Delivery
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => scrollTo("#work")}
          className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#57534E] hover:text-[#1E3A5F] transition-colors cursor-pointer"
        >
          Scroll ↓
        </button>
      </motion.div>
    </section>
  )
}
