"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  IconArrowUpRight,
  IconClose,
  IconCompass,
  IconCopy,
  IconDocument,
  IconLayers,
  IconMail,
  IconPhone,
  IconSearch,
} from "./Icons"
import { CASE_STUDIES, NAV_ITEMS, SITE, type CaseStudy } from "@/lib/constants"
import { useToast } from "./ToastProvider"

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  onSelectProject: (study: CaseStudy) => void
}

interface PaletteAction {
  id: string
  group: string
  title: string
  subtitle: string
  icon: typeof IconCompass
  run: () => void
}

export function CommandPalette({ open, onClose, onSelectProject }: CommandPaletteProps) {
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const { notify } = useToast()

  const actions = useMemo<PaletteAction[]>(() => {
    const navItems: PaletteAction[] = NAV_ITEMS.map((item) => ({
      id: `nav-${item.href}`,
      group: "Sections",
      title: `Go to ${item.label}`,
      subtitle: item.href.replace("#", ""),
      icon: IconCompass,
      run: () => {
        document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" })
        onClose()
      },
    }))

    const projectItems: PaletteAction[] = CASE_STUDIES.map((study) => ({
      id: `proj-${study.id}`,
      group: "Selected Work",
      title: study.title,
      subtitle: `${study.kind} · ${study.domain}`,
      icon: IconLayers,
      run: () => {
        onClose()
        document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" })
        setTimeout(() => onSelectProject(study), 240)
      },
    }))

    const quickItems: PaletteAction[] = [
      {
        id: "copy-email",
        group: "Contact",
        title: "Copy email address",
        subtitle: SITE.email,
        icon: IconCopy,
        run: () => {
          navigator.clipboard
            ?.writeText(SITE.email)
            .then(() => notify("Email copied to clipboard"))
            .catch(() => notify(`Email: ${SITE.email}`))
          onClose()
        },
      },
      {
        id: "copy-phone",
        group: "Contact",
        title: "Copy phone number",
        subtitle: SITE.phoneFormatted,
        icon: IconPhone,
        run: () => {
          navigator.clipboard
            ?.writeText(SITE.phoneFormatted)
            .then(() => notify("Phone number copied"))
            .catch(() => notify(`Phone: ${SITE.phoneFormatted}`))
          onClose()
        },
      },
      {
        id: "mail",
        group: "Contact",
        title: "Compose email",
        subtitle: "Open mail application",
        icon: IconMail,
        run: () => {
          window.location.href = `mailto:${SITE.email}`
          onClose()
        },
      },
      {
        id: "resume",
        group: "Contact",
        title: "Request resume PDF",
        subtitle: "Pre-filled email subject",
        icon: IconDocument,
        run: () => {
          window.location.href = `mailto:${SITE.email}?subject=Resume%20Request`
          onClose()
        },
      },
    ]

    return [...quickItems, ...navItems, ...projectItems]
  }, [notify, onClose, onSelectProject])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    )
  }, [actions, query])

  useEffect(() => {
    if (!open) return
    const timer = setTimeout(() => {
      setQuery("")
      setActiveIndex(0)
      inputRef.current?.focus()
    }, 30)
    return () => clearTimeout(timer)
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        onClose()
      } else if (e.key === "ArrowDown") {
        e.preventDefault()
        setActiveIndex((prev) => (prev + 1) % Math.max(1, filtered.length))
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        setActiveIndex((prev) => (prev - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length))
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault()
        filtered[activeIndex].run()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, filtered, activeIndex, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-[#17171A]/45 backdrop-blur-md flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Quick index"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl atelier-surface-strong rounded-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#17171A]/10 bg-white/80">
              <IconSearch className="w-4 h-4 text-[#1E3A5F] shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setActiveIndex(0)
                }}
                placeholder="Search case studies, sections, or actions..."
                className="flex-1 bg-transparent text-sm text-[#17171A] placeholder-[#8C877F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F]/25 rounded-lg"
              />
              <button
                type="button"
                onClick={onClose}
                className="w-7 h-7 rounded-full border border-[#17171A]/15 flex items-center justify-center text-[#57534E] hover:text-[#17171A] transition-colors cursor-pointer"
                aria-label="Close index"
              >
                <IconClose className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-0.5">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs text-[#57534E]">
                  No matching entries found.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon
                  const isActive = idx === activeIndex
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.run}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#1E3A5F]/10 border border-[#1E3A5F]/25 text-[#17171A]"
                          : "border border-transparent text-[#3F3F46] hover:bg-[#17171A]/[0.04]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? "text-[#1E3A5F]" : "text-[#78716C]"
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{item.title}</p>
                          <p className="text-[11px] text-[#57534E] truncate">
                            {item.group} · {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <IconArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#57534E]" />
                    </button>
                  )
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-[#17171A]/10 bg-[#F7F5F0]/90 flex items-center justify-between text-[11px] text-[#57534E]">
              <span>↑↓ Navigate · Enter to select · Esc to close</span>
              <span className="font-mono text-[#1E3A5F] font-medium">Index</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
