"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import {
  IconArrowUpRight,
  IconEye,
  IconLayers,
  IconShield,
  IconSpeed,
} from "./ui/Icons"

const SUPPORTING_STANDARDS = [
  {
    icon: IconLayers,
    title: "Clean Architecture",
    detail:
      "Modular React, Next.js, and TypeScript components structured so teams can add features without refactoring core flows.",
  },
  {
    icon: IconEye,
    title: "Responsive & Accessible",
    detail:
      "Semantic HTML, strong contrast, keyboard navigation, and reduced-motion support verified from phone screens to wide monitors.",
  },
  {
    icon: IconShield,
    title: "Reliable Production Delivery",
    detail:
      "Validated API contracts, secure token sessions, explicit error states, and careful cross-device QA before release.",
  },
] as const

export function WorkspaceSection() {
  return (
    <section
      id="workspace"
      className="relative z-10 py-12 sm:py-16 px-5 sm:px-10 max-w-[1360px] mx-auto border-t border-[#17171A]/10"
      aria-label="Engineering Standards"
    >
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-4"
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
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#17171A] px-3 py-1 rounded-full bg-white/92">
                Hyderabad
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 px-1 text-xs text-[#57534E]">
            <span>Want the full background on roles and skills?</span>
            <Link
              href="/about"
              className="inline-flex items-center gap-1 font-medium text-[#1E3A5F] hover:text-[#9A7B4F] transition-colors whitespace-nowrap"
            >
              <span>Read about me</span>
              <IconArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </motion.div>

        {/* Lead standard spotlight + 3 supporting hairline rows */}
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

          {/* Featured Priority #1 */}
          <div className="rounded-2xl p-5 bg-[#1E3A5F] text-white space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E6DFD3]">
                <IconSpeed className="w-4 h-4 text-[#C8B598]" />
                Priority 01 · Performance First
              </span>
              <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-white/12 text-white">
                60 FPS target
              </span>
            </div>
            <p className="font-editorial text-2xl leading-snug">
              Fast loads and steady motion come before decoration.
            </p>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Every build optimizes fonts, media sizing, bundle splits, and animation
              transforms so pages stay responsive on mid-range phones as well as
              desktop hardware.
            </p>
          </div>

          <div className="divide-y divide-[#17171A]/10 border-y border-[#17171A]/10">
            {SUPPORTING_STANDARDS.map((item, idx) => {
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
                  <span className="w-8 h-8 rounded-full border border-[#1E3A5F]/20 bg-[#1E3A5F]/6 flex items-center justify-center shrink-0 mt-0.5 text-[#1E3A5F]">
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
