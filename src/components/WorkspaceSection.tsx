"use client"

import { motion } from "framer-motion"
import { Eye, Gauge, Layers, ShieldCheck } from "lucide-react"

const CRAFT_PILLARS = [
  {
    icon: Gauge,
    title: "Performance First",
    detail:
      "Fast initial loads, optimized media pipelines, and smooth 60 FPS interactions across desktop and mobile devices.",
  },
  {
    icon: Eye,
    title: "Responsive & Accessible",
    detail:
      "Semantic markup, clear contrast, keyboard navigation, and reduced-motion support so every interface stays comfortable.",
  },
  {
    icon: Layers,
    title: "Clean Architecture",
    detail:
      "Modular React, Next.js, and TypeScript components structured for long-term readability and team collaboration.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Delivery",
    detail:
      "Validated API contracts, secure session flows, graceful error boundaries, and dependable cross-device QA.",
  },
] as const

export function WorkspaceSection() {
  return (
    <section
      id="workspace"
      className="relative z-10 py-12 sm:py-16 px-5 sm:px-10 max-w-[1360px] mx-auto border-t border-[#17171A]/10"
      aria-label="Engineering Standards"
    >
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative rounded-2xl overflow-hidden atelier-surface-strong aspect-[16/10]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/studio-workspace-light.jpg"
              alt="Sunlit minimalist developer workspace with walnut desk, brass lamp, and aluminum displays"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#17171A]/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E6DFD3]">
                  Engineering Standards
                </p>
                <p className="font-editorial text-xl sm:text-2xl text-white">
                  Focused craft, maintainable code.
                </p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#17171A] px-3 py-1 rounded-full bg-white/90">
                Hyderabad
              </span>
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-6 space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#9A7B4F] mb-2 font-medium">
              Approach
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.015em] text-[#17171A] leading-[1.04]">
              Designed for{" "}
              <span className="italic text-[#1E3A5F]">clarity</span> on every screen
            </h2>
          </motion.div>

          <div className="divide-y divide-[#17171A]/10 border-y border-[#17171A]/10">
            {CRAFT_PILLARS.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="py-3 flex items-start gap-3.5"
                >
                  <span className="w-8 h-8 rounded-full border border-[#1E3A5F]/20 bg-[#1E3A5F]/8 flex items-center justify-center shrink-0 mt-0.5 text-[#1E3A5F]">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#17171A]">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
