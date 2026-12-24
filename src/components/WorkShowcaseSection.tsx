"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  IconArrowLeft,
  IconArrowRight,
  IconArrowUpRight,
  IconMonitor,
  IconSmartphone,
} from "./ui/Icons"
import { CASE_STUDIES, type CaseStudy } from "@/lib/constants"
import { DevicePreview } from "./DevicePreview"

type FilterKind = "All" | "Web" | "Mobile"

interface WorkShowcaseSectionProps {
  onSelectProject: (study: CaseStudy) => void
}

export function WorkShowcaseSection({ onSelectProject }: WorkShowcaseSectionProps) {
  const [filter, setFilter] = useState<FilterKind>("All")
  const [activeId, setActiveId] = useState<string>(CASE_STUDIES[0].id)

  const filtered =
    filter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.kind === filter)

  const activeIdx = Math.max(
    0,
    filtered.findIndex((item) => item.id === activeId)
  )
  const active = filtered[activeIdx] ?? filtered[0] ?? CASE_STUDIES[0]

  const counts = {
    All: CASE_STUDIES.length,
    Web: CASE_STUDIES.filter((c) => c.kind === "Web").length,
    Mobile: CASE_STUDIES.filter((c) => c.kind === "Mobile").length,
  }

  const goStep = (dir: -1 | 1) => {
    const nextIdx = (activeIdx + dir + filtered.length) % filtered.length
    setActiveId(filtered[nextIdx].id)
  }

  const progressPct = ((activeIdx + 1) / Math.max(1, filtered.length)) * 100

  return (
    <section
      id="work"
      className="relative z-10 py-12 sm:py-16 px-5 sm:px-10 max-w-[1360px] mx-auto border-t border-[#17171A]/10"
      aria-label="Selected Work"
    >
      {/* Editorial Section Header + Filter Pills */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#9A7B4F] mb-2 font-medium">
            Selected Work · {String(filtered.length).padStart(2, "0")} Projects
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.018em] text-[#17171A] leading-[1.03]">
            Products built to{" "}
            <span className="italic text-[#1E3A5F]">scale</span>
          </h2>
          <p className="mt-2 max-w-lg text-sm text-[#57534E] leading-relaxed">
            Production web platforms and cross-platform mobile apps. Select a project
            to preview or open the full case study.
          </p>
        </motion.div>

        <div className="atelier-surface rounded-full p-1 inline-flex items-center gap-1 self-start">
          {(["All", "Web", "Mobile"] as FilterKind[]).map((kind) => {
            const isCurrent = filter === kind
            return (
              <button
                key={kind}
                type="button"
                onClick={() => {
                  setFilter(kind)
                  const nextList =
                    kind === "All"
                      ? CASE_STUDIES
                      : CASE_STUDIES.filter((item) => item.kind === kind)
                  if (nextList.length && !nextList.some((c) => c.id === activeId)) {
                    setActiveId(nextList[0].id)
                  }
                }}
                className={`relative px-4 py-1.5 rounded-full text-xs tracking-wide transition-colors cursor-pointer flex items-center gap-1.5 ${
                  isCurrent ? "text-white font-medium" : "text-[#57534E] hover:text-[#17171A]"
                }`}
              >
                {isCurrent && (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#1E3A5F]"
                  />
                )}
                <span className="relative z-10">{kind}</span>
                <span
                  className={`relative z-10 font-mono text-[10px] ${
                    isCurrent ? "text-white/75" : "text-[#78716C]"
                  }`}
                >
                  {counts[kind]}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Unique Split Layout: Live Sticky 3D Exhibition Stage + Interactive Editorial Index */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Live Exhibition Stage (shows FIRST on mobile, sticky RIGHT on desktop) */}
        <div className="order-1 lg:order-2 lg:col-span-5 lg:sticky lg:top-24">
          <div className="atelier-surface-strong rounded-3xl overflow-hidden">
            {/* Stage Visual Arena with Soft Cross-Fading Domain Backdrop */}
            <div className="relative overflow-hidden bg-gradient-to-b from-[#EDEAE2] to-[#E2DCD1] min-h-[270px] sm:min-h-[310px] px-5 pt-4 pb-6 flex flex-col justify-between">
              {/* Atmospheric Domain Photo Layer */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`bg-${active.id}`}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 0.14, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-0"
                  aria-hidden="true"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={active.photo}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Soft Porcelain Gradient Wash over backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#EDEAE2]/92 via-[#F2EFE8]/68 to-[#F5F2EC]/82"
              />

              {/* Top Stage Meta Row (Zero Overlap) */}
              <div className="relative z-10 flex items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-[#17171A]/10 font-mono text-[10px] uppercase tracking-[0.16em] text-[#17171A]">
                  {active.kind === "Web" ? (
                    <IconMonitor className="w-3 h-3 text-[#1E3A5F]" />
                  ) : (
                    <IconSmartphone className="w-3 h-3 text-[#9A7B4F]" />
                  )}
                  <span>
                    {active.index} · {active.kind}
                  </span>
                </span>

                <span className="px-2.5 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-[#9A7B4F]/25 font-mono text-[10px] text-[#9A7B4F] font-medium">
                  {active.statValue}
                </span>
              </div>

              {/* Animated Levitating 3D Device Showcase */}
              <div className="relative z-10 flex-1 flex items-center justify-center my-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 18, scale: 0.94, rotate: -1 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, y: -14, scale: 0.95, rotate: 1 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full flex justify-center"
                  >
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="w-full flex justify-center"
                    >
                      <DevicePreview study={active} size="card" />
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Progress Hairline Bar */}
            <div className="h-[2px] w-full bg-[#17171A]/8 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#1E3A5F] to-[#9A7B4F]"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            {/* Stage Editorial Caption & Controls */}
            <div className="p-5 sm:p-6 bg-white/95 space-y-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`copy-${active.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9A7B4F] font-medium truncate">
                      {active.domain}
                    </p>
                    <span className="font-mono text-[10px] text-[#78716C] shrink-0">
                      {active.year}
                    </span>
                  </div>

                  <h3 className="font-editorial text-2xl sm:text-[1.75rem] font-normal text-[#17171A] leading-tight">
                    {active.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed line-clamp-2">
                    {active.summary}
                  </p>

                  <div className="pt-1 flex flex-wrap gap-1.5">
                    {active.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full bg-[#F7F5F0] border border-[#17171A]/10 text-[10.5px] text-[#3F3F46]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Action Row: Open Case Study + Prev/Next Stepper */}
              <div className="pt-3.5 border-t border-[#17171A]/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onSelectProject(active)}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1E3A5F] text-white text-xs font-medium hover:bg-[#172B47] transition-colors cursor-pointer"
                >
                  <span>Open Case Study</span>
                  <IconArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => goStep(-1)}
                    aria-label="Previous project"
                    className="w-8 h-8 rounded-full border border-[#17171A]/14 flex items-center justify-center text-[#17171A] hover:border-[#1E3A5F] hover:text-[#1E3A5F] transition-colors cursor-pointer"
                  >
                    <IconArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-mono text-[10px] text-[#57534E] min-w-[36px] text-center">
                    {String(activeIdx + 1).padStart(2, "0")}/
                    {String(filtered.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => goStep(1)}
                    aria-label="Next project"
                    className="w-8 h-8 rounded-full border border-[#17171A]/14 flex items-center justify-center text-[#17171A] hover:border-[#1E3A5F] hover:text-[#1E3A5F] transition-colors cursor-pointer"
                  >
                    <IconArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Typographic Project Index (Left on desktop, below stage on mobile) */}
        <div className="order-2 lg:order-1 lg:col-span-7 divide-y divide-[#17171A]/12 border-y border-[#17171A]/12">
          <AnimatePresence mode="popLayout">
            {filtered.map((study, idx) => {
              const isActive = study.id === active.id
              return (
                <motion.div
                  layout
                  key={study.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.42,
                    delay: Math.min(idx * 0.04, 0.22),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => setActiveId(study.id)}
                  className={`group relative py-4 sm:py-[18px] px-3 sm:px-5 flex items-center justify-between gap-4 transition-colors ${
                    isActive ? "bg-white/75" : "hover:bg-white/45"
                  }`}
                >
                  {/* Animated Active Left Indicator Bar */}
                  {isActive && (
                    <motion.span
                      layoutId="active-work-rail"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#1E3A5F] to-[#9A7B4F]"
                    />
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      if (isActive) {
                        onSelectProject(study)
                      } else {
                        setActiveId(study.id)
                      }
                    }}
                    className="flex-1 text-left flex items-start sm:items-center gap-4 sm:gap-6 min-w-0 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F]/40 rounded-lg"
                  >
                    {/* Number Index */}
                    <span
                      className={`font-mono text-xs pt-1 sm:pt-0 transition-colors shrink-0 ${
                        isActive ? "text-[#1E3A5F] font-semibold" : "text-[#9A7B4F]/80"
                      }`}
                    >
                      {study.index}
                    </span>

                    {/* Title Slides Gently Right When Active */}
                    <motion.div
                      animate={{ x: isActive ? 6 : 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="min-w-0"
                    >
                      <h3
                        className={`font-editorial text-2xl sm:text-[2rem] leading-[1.1] transition-colors ${
                          isActive
                            ? "text-[#17171A] italic"
                            : "text-[#3F3F46] group-hover:text-[#17171A]"
                        }`}
                      >
                        {study.title}
                      </h3>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-[#57534E]">
                        <span>{study.domain}</span>
                        <span className="text-[#17171A]/20">·</span>
                        <span>{study.year}</span>
                        {isActive && (
                          <span className="hidden sm:inline text-[#1E3A5F] font-medium">
                            · {study.statValue}
                          </span>
                        )}
                      </div>
                    </motion.div>
                  </button>

                  {/* Right Pill & Open Button */}
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span
                      className={`hidden sm:inline-block px-2.5 py-0.5 rounded-full font-mono text-[10px] uppercase tracking-wider border transition-colors ${
                        isActive
                          ? "border-[#1E3A5F]/35 bg-[#1E3A5F]/8 text-[#1E3A5F]"
                          : "border-[#17171A]/12 text-[#78716C]"
                      }`}
                    >
                      {study.kind}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setActiveId(study.id)
                        onSelectProject(study)
                      }}
                      aria-label={`Open case study for ${study.title}`}
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#1E3A5F] border-[#1E3A5F] text-white scale-105"
                          : "border-[#17171A]/15 text-[#57534E] group-hover:border-[#1E3A5F] group-hover:text-[#1E3A5F]"
                      }`}
                    >
                      <IconArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
