"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Minus, Plus } from "lucide-react"
import {
  ENGINEERING_PILLARS,
  EXPERIENCES,
  SITE,
  WORKFLOW_PHASES,
} from "@/lib/constants"

export function PracticeSection() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section
      id="experience"
      className="relative z-10 py-12 sm:py-16 px-5 sm:px-10 max-w-[1360px] mx-auto border-t border-[#17171A]/10"
      aria-label="Engineering Practice and Experience"
    >
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 lg:sticky lg:top-24 space-y-6"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#9A7B4F] mb-2 font-medium">
              Practice &amp; Experience
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.015em] text-[#17171A] leading-[1.04]">
              Discipline{" "}
              <span className="italic text-[#1E3A5F]">beneath</span> the surface
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
              Great products combine clean visual polish with predictable state,
              reliable APIs, and disciplined performance tuning.
            </p>
          </div>

          <div className="pt-6 border-t border-[#17171A]/12 space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#57534E]">
              Career Timeline · {SITE.location}
            </p>
            {EXPERIENCES.map((exp) => (
              <div key={exp.role} className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-[#17171A]">{exp.role}</h3>
                  <span className="font-mono text-xs text-[#9A7B4F] font-medium">{exp.period}</span>
                </div>
                <p className="text-sm text-[#57534E] leading-relaxed">{exp.summary}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="lg:col-span-7 divide-y divide-[#17171A]/12 border-y border-[#17171A]/12">
          {ENGINEERING_PILLARS.map((pillar, idx) => {
            const isOpen = openIdx === idx
            return (
              <div key={pillar.id} className="py-4 sm:py-5">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left flex items-center justify-between gap-4 group cursor-pointer"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-xs text-[#9A7B4F] font-medium">{pillar.code}</span>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-normal text-[#17171A] group-hover:text-[#1E3A5F] transition-colors">
                      {pillar.title}
                    </h3>
                  </div>
                  <span className="text-[#1E3A5F] shrink-0">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 pl-9 space-y-4">
                        <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                          {pillar.summary}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {pillar.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 rounded-full bg-white border border-[#17171A]/12 text-xs text-[#17171A]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>

      <div className="pt-10 border-t border-[#17171A]/10">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#57534E] mb-6">
          Delivery Process
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {WORKFLOW_PHASES.map((phase) => (
            <div key={phase.step} className="border-l border-[#1E3A5F]/30 pl-4 space-y-1.5">
              <span className="font-mono text-xs text-[#9A7B4F] font-medium">{phase.step}</span>
              <h3 className="text-sm font-semibold text-[#17171A]">{phase.title}</h3>
              <p className="text-xs text-[#57534E] leading-relaxed">{phase.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
