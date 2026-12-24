"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { IconArrowLeft, IconArrowRight, IconCheck, IconClose } from "./ui/Icons"
import { CASE_STUDIES, type CaseStudy } from "@/lib/constants"
import { DevicePreview } from "./DevicePreview"

interface CaseStudyModalProps {
  study: CaseStudy | null
  onClose: () => void
  onSelect: (study: CaseStudy) => void
}

type TabKey = "overview" | "architecture" | "outcome"

export function CaseStudyModal({ study, onClose, onSelect }: CaseStudyModalProps) {
  const [tabState, setTabState] = useState<{ studyId: string | undefined; tab: TabKey }>({
    studyId: study?.id,
    tab: "overview",
  })
  const tab: TabKey = tabState.studyId === study?.id ? tabState.tab : "overview"
  const setTab = (next: TabKey) => setTabState({ studyId: study?.id, tab: next })

  useEffect(() => {
    if (!study) return
    const original = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowRight") {
        const idx = CASE_STUDIES.findIndex((c) => c.id === study.id)
        onSelect(CASE_STUDIES[(idx + 1) % CASE_STUDIES.length])
      }
      if (e.key === "ArrowLeft") {
        const idx = CASE_STUDIES.findIndex((c) => c.id === study.id)
        onSelect(CASE_STUDIES[(idx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length])
      }
    }

    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = original
      window.removeEventListener("keydown", onKey)
    }
  }, [study, onClose, onSelect])

  const currentIdx = study ? CASE_STUDIES.findIndex((c) => c.id === study.id) : -1
  const prevStudy =
    currentIdx >= 0 ? CASE_STUDIES[(currentIdx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length] : null
  const nextStudy =
    currentIdx >= 0 ? CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length] : null

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] bg-[#17171A]/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={study.title}
        >
          <motion.div
            key={study.id}
            initial={{ opacity: 0, scale: 0.97, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 20 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-[880px] atelier-surface-strong rounded-t-3xl sm:rounded-2xl overflow-hidden max-h-[90svh] flex flex-col"
          >
            {/* Slim Header */}
            <div className="px-4 sm:px-6 py-3 border-b border-[#17171A]/10 flex items-center justify-between gap-3 shrink-0 bg-white/90">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono text-[10px] sm:text-[11px] text-[#9A7B4F] font-medium shrink-0">
                  {study.index} · {study.year}
                </span>
                <span className="text-[#17171A]/20 shrink-0">|</span>
                <span className="text-[11px] sm:text-xs text-[#57534E] truncate">
                  {study.domain}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="w-7 h-7 rounded-full border border-[#17171A]/15 flex items-center justify-center text-[#17171A] hover:border-[#1E3A5F] hover:text-[#1E3A5F] transition-colors cursor-pointer shrink-0"
              >
                <IconClose className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Compact Split Body on Desktop, Stacked Scroll on Mobile */}
            <div className="overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-12 bg-[#FAF8F4]">
              {/* Left / Top: Compact Device Preview */}
              <div className="lg:col-span-5 bg-gradient-to-b from-[#EFECE6] to-[#E5E0D7] border-b lg:border-b-0 lg:border-r border-[#17171A]/8 px-4 py-5 sm:py-6 flex flex-col items-center justify-center gap-3">
                <DevicePreview study={study} size="modal" />
                <span className="px-2.5 py-1 rounded-full border border-[#1E3A5F]/20 bg-white/80 font-mono text-[10px] text-[#1E3A5F] font-medium">
                  {study.statLabel}: {study.statValue}
                </span>
              </div>

              {/* Right / Bottom: Concise Details */}
              <div className="lg:col-span-7 p-4 sm:p-6 space-y-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9A7B4F] mb-1 font-medium">
                    {study.kind} Case Study
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-[1.9rem] font-normal text-[#17171A] leading-tight">
                    {study.title}
                  </h3>
                </div>

                {/* Compact Segmented Tabs */}
                <div className="inline-flex p-0.5 rounded-full bg-white border border-[#17171A]/10">
                  {(
                    [
                      { id: "overview", label: "Overview" },
                      { id: "architecture", label: "Architecture" },
                      { id: "outcome", label: "Outcome" },
                    ] as const
                  ).map((item) => {
                    const active = tab === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setTab(item.id)}
                        className={`relative px-3.5 py-1 rounded-full text-[11px] transition-colors cursor-pointer ${
                          active ? "text-white font-medium" : "text-[#57534E] hover:text-[#17171A]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="modal-active-tab"
                            transition={{ type: "spring", stiffness: 420, damping: 34 }}
                            className="absolute inset-0 rounded-full bg-[#1E3A5F]"
                          />
                        )}
                        <span className="relative z-10">{item.label}</span>
                      </button>
                    )
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={tab}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-3 min-h-[140px]"
                  >
                    {tab === "overview" && (
                      <>
                        <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                          {study.summary}
                        </p>
                        <ul className="grid sm:grid-cols-2 gap-2">
                          {study.capabilities.map((cap) => (
                            <li
                              key={cap}
                              className="rounded-lg p-2.5 bg-white border border-[#17171A]/8 flex items-start gap-2 text-xs text-[#17171A] leading-snug"
                            >
                              <IconCheck className="w-3.5 h-3.5 text-[#1E3A5F] shrink-0 mt-0.5" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}

                    {tab === "architecture" && (
                      <div className="space-y-2.5">
                        <div className="rounded-xl p-3.5 bg-white border border-[#17171A]/8 space-y-1">
                          <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#57534E]">
                            Challenge
                          </p>
                          <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                            {study.challenge}
                          </p>
                        </div>
                        <div className="rounded-xl p-3.5 bg-[#1E3A5F]/[0.05] border border-[#1E3A5F]/20 space-y-1">
                          <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#1E3A5F] font-medium">
                            Approach
                          </p>
                          <p className="text-xs sm:text-sm text-[#17171A] leading-relaxed">
                            {study.architecture}
                          </p>
                        </div>
                      </div>
                    )}

                    {tab === "outcome" && (
                      <div className="rounded-xl p-4 sm:p-5 bg-[#1E3A5F]/[0.05] border border-[#1E3A5F]/20 space-y-1.5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F] font-medium">
                          Result
                        </p>
                        <p className="font-editorial text-xl sm:text-2xl text-[#17171A] leading-snug">
                          {study.outcome}
                        </p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="pt-3 border-t border-[#17171A]/10 flex flex-wrap gap-1.5">
                  {study.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full bg-white border border-[#17171A]/12 text-[11px] text-[#3F3F46]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Compact Footer Prev/Next */}
            <div className="px-4 sm:px-6 py-3 border-t border-[#17171A]/10 bg-white/95 flex items-center justify-between gap-3 shrink-0">
              {prevStudy && (
                <button
                  type="button"
                  onClick={() => onSelect(prevStudy)}
                  className="flex items-center gap-1.5 text-[11px] sm:text-xs text-[#57534E] hover:text-[#1E3A5F] font-medium transition-colors cursor-pointer truncate max-w-[40%]"
                >
                  <IconArrowLeft className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate hidden sm:inline">{prevStudy.title}</span>
                  <span className="sm:hidden">Prev</span>
                </button>
              )}

              <span className="font-mono text-[10px] sm:text-[11px] text-[#78716C] shrink-0">
                {study.index} / {String(CASE_STUDIES.length).padStart(2, "0")}
              </span>

              {nextStudy && (
                <button
                  type="button"
                  onClick={() => onSelect(nextStudy)}
                  className="flex items-center gap-1.5 text-[11px] sm:text-xs text-[#57534E] hover:text-[#1E3A5F] font-medium transition-colors cursor-pointer truncate max-w-[40%]"
                >
                  <span className="truncate hidden sm:inline">{nextStudy.title}</span>
                  <span className="sm:hidden">Next</span>
                  <IconArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
