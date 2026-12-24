"use client"

import { useState } from "react"
import { motion } from "framer-motion"

interface TechItem {
  name: string
  category: string
  detail: string
  svg: React.ReactNode
}

const TECHNOLOGIES: TechItem[] = [
  {
    name: "React",
    category: "UI Library",
    detail: "Modular component architectures, custom hooks & concurrent rendering.",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="16" cy="16" r="2.6" fill="currentColor" stroke="none" />
        <ellipse cx="16" cy="16" rx="13" ry="5" />
        <ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(60 16 16)" />
        <ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(120 16 16)" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    category: "Full-Stack Web",
    detail: "App Router, Server Components, SEO precision & static edge performance.",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="16" cy="16" r="12.5" />
        <path d="M11.5 21.5V11L22.5 25" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20.5 11V18" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    category: "Type Safety",
    detail: "Strict domain contracts, resilient refactoring & zero-surprise APIs.",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="4" y="4" width="24" height="24" rx="4" />
        <path d="M10 14h6M13 14v9" strokeLinecap="round" />
        <path d="M22.5 15.5c-.6-.9-1.5-1.3-2.5-1.3-1.4 0-2.4.8-2.4 1.9 0 2.6 5.1 1.6 5.1 4.4 0 1.4-1.2 2.4-2.8 2.4-1.3 0-2.3-.5-3-1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "React Native",
    category: "iOS & Android",
    detail: "Native-feel mobile apps with gesture navigation & payment workflows.",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="9.5" y="3.5" width="13" height="25" rx="3" />
        <circle cx="16" cy="16" r="1.4" fill="currentColor" stroke="none" />
        <ellipse cx="16" cy="16" rx="5.5" ry="2.2" transform="rotate(35 16 16)" />
        <ellipse cx="16" cy="16" rx="5.5" ry="2.2" transform="rotate(-35 16 16)" />
      </svg>
    ),
  },
  {
    name: "Three.js",
    category: "3D & WebGL",
    detail: "Interactive spatial workspaces, custom materials & smooth 60 FPS scenes.",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M6 25L16 5l10 20H6z" />
        <path d="M11 15l5 10 5-10H11z" />
      </svg>
    ),
  },
  {
    name: "Framer Motion",
    category: "Choreography",
    detail: "Physics-based springs, shared layout transitions & reduced-motion support.",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M8 5h16v7H16L8 5z" />
        <path d="M8 12h8l8 7H8v-7z" />
        <path d="M8 19h8v8l-8-8z" />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    category: "Design Systems",
    detail: "Scalable design tokens, responsive grids & hairline editorial polish.",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13.5c1.3-3.2 3.4-4.8 6.4-4.8 4.4 0 4.9 3.2 7.1 3.7 1.4.4 2.7-.2 3.9-1.7-1.3 3.2-3.4 4.8-6.4 4.8-4.4 0-4.9-3.2-7.1-3.7-1.4-.4-2.7.2-3.9 1.7z" />
        <path d="M4.5 21.5c1.3-3.2 3.4-4.8 6.4-4.8 4.4 0 4.9 3.2 7.1 3.7 1.4.4 2.7-.2 3.9-1.7-1.3 3.2-3.4 4.8-6.4 4.8-4.4 0-4.9-3.2-7.1-3.7-1.4-.4-2.7.2-3.9 1.7z" />
      </svg>
    ),
  },
  {
    name: "GSAP",
    category: "Scroll Motion",
    detail: "Timeline sequencing & precision scroll-triggered editorial transitions.",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M5 22c4-12 10-12 12-4s7 8 10-8" />
        <circle cx="5" cy="22" r="2" fill="currentColor" stroke="none" />
        <circle cx="27" cy="10" r="2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    category: "Runtime",
    detail: "RESTful services, build tooling & reliable server-side orchestration.",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M16 3.5l11 6.3v12.4L16 28.5 5 22.2V9.8L16 3.5z" />
        <path d="M12.5 20.5v-9l7 9v-9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "PostgreSQL",
    category: "Database",
    detail: "Normalized relational schemas, reliable queries & structured integrity.",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <ellipse cx="16" cy="8.5" rx="9.5" ry="3.8" />
        <path d="M6.5 8.5v7.5c0 2.1 4.2 3.8 9.5 3.8s9.5-1.7 9.5-3.8V8.5" />
        <path d="M6.5 16v7.5c0 2.1 4.2 3.8 9.5 3.8s9.5-1.7 9.5-3.8V16" />
      </svg>
    ),
  },
  {
    name: "Supabase",
    category: "Cloud Backend",
    detail: "Authentication sessions, Postgres storage & instant API scaffolding.",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M17.5 4L6.5 18h9.5l-1.5 10 11-14h-9.5l1.5-10z" />
      </svg>
    ),
  },
  {
    name: "Git",
    category: "Delivery",
    detail: "Clean commit history, reviewable branches & repeatable production releases.",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="10" cy="8" r="2.6" />
        <circle cx="22" cy="16" r="2.6" />
        <circle cx="10" cy="24" r="2.6" />
        <path d="M10 10.6v10.8M12.6 9.5c4.5 1 6.5 2.8 7.6 4.6" strokeLinecap="round" />
      </svg>
    ),
  },
]

export function TechLogosSection() {
  const [active, setActive] = useState<TechItem>(TECHNOLOGIES[0])
  const marqueeList = [...TECHNOLOGIES, ...TECHNOLOGIES]

  return (
    <section
      id="technologies"
      className="relative z-10 py-12 sm:py-16 px-5 sm:px-10 max-w-[1360px] mx-auto border-t border-[#17171A]/10"
      aria-label="Technologies and Core Stack"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#9A7B4F] mb-2 font-medium">
            Tech Stack
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.015em] text-[#17171A] leading-[1.03]">
            Core <span className="italic text-[#1E3A5F]">technologies</span>
          </h2>
        </div>
        <p className="text-sm text-[#57534E] max-w-md leading-relaxed">
          <span className="font-medium text-[#17171A]">{active.name}:</span> {active.detail}
        </p>
      </motion.div>

      {/* Interactive Animated Logo Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 mb-8">
        {TECHNOLOGIES.map((tech, idx) => {
          const isSelected = active.name === tech.name
          return (
            <motion.button
              key={tech.name}
              type="button"
              onMouseEnter={() => setActive(tech)}
              onFocus={() => setActive(tech)}
              onClick={() => setActive(tech)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.5,
                delay: idx * 0.035,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className={`group rounded-2xl p-4 flex flex-col items-start gap-3 text-left transition-colors border cursor-pointer ${
                isSelected
                  ? "atelier-surface-strong text-[#1E3A5F]"
                  : "atelier-surface text-[#57534E] hover:text-[#17171A] hover:border-[#1E3A5F]/35"
              }`}
            >
              <motion.span
                animate={isSelected ? { scale: 1.08, rotate: [0, -3, 3, 0] } : { scale: 1, rotate: 0 }}
                transition={{ duration: 0.55 }}
                className={isSelected ? "text-[#1E3A5F]" : "text-[#17171A]/75 group-hover:text-[#1E3A5F] transition-colors"}
              >
                {tech.svg}
              </motion.span>
              <div>
                <p className="text-sm font-medium text-[#17171A]">{tech.name}</p>
                <p className="font-mono text-[10px] tracking-wider text-[#57534E] mt-0.5">
                  {tech.category}
                </p>
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Subtle Continuous Ambient Logo Ribbon */}
      <div className="relative overflow-hidden py-3.5 border-y border-[#17171A]/10 select-none">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#F7F5F0] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#F7F5F0] to-transparent z-10" />

        <div className="flex w-max animate-tech-marquee items-center gap-12 pr-12">
          {marqueeList.map((tech, idx) => (
            <div
              key={`${tech.name}-${idx}`}
              className="flex items-center gap-2.5 text-[#57534E] whitespace-nowrap"
            >
              <span className="scale-75 text-[#1E3A5F]/80">{tech.svg}</span>
              <span className="text-sm font-medium tracking-wide">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
