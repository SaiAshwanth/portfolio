"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { IconClose, IconMenu, IconSearch } from "./ui/Icons"
import { NAV_ITEMS, SITE } from "@/lib/constants"

interface NavigationProps {
  onOpenCommand: () => void
}

export function Navigation({ onOpenCommand }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState("#work")
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32)
      const mid = window.scrollY + window.innerHeight * 0.36
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.querySelector(NAV_ITEMS[i].href) as HTMLElement | null
        if (el && el.offsetTop <= mid) {
          setActiveId(NAV_ITEMS[i].href)
          break
        }
      }
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const scrollTo = (href: string) => {
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled
          ? "bg-[#F7F5F0]/86 backdrop-blur-xl border-b border-[#17171A]/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 h-18 flex items-center justify-between gap-6">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault()
            scrollTo("#hero")
          }}
          className="flex items-center gap-3 text-[#17171A] group"
        >
          <span className="w-7 h-7 rounded-full border border-[#1E3A5F]/40 flex items-center justify-center font-editorial italic text-sm text-[#1E3A5F] transition-colors group-hover:bg-[#1E3A5F] group-hover:text-white">
            {SITE.monogram}
          </span>
          <span className="text-sm font-medium tracking-[-0.01em] whitespace-nowrap">
            {SITE.name}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.href && scrolled
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo(item.href)
                }}
                className={`relative text-xs tracking-[0.04em] transition-colors py-1 ${
                  active ? "text-[#1E3A5F] font-medium" : "text-[#57534E] hover:text-[#17171A]"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#1E3A5F]"
                  />
                )}
              </a>
            )
          })}
          <Link
            href="/about"
            className="text-xs tracking-[0.04em] text-[#57534E] hover:text-[#17171A] transition-colors py-1"
          >
            About
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Quick search"
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#17171A]/12 bg-white/75 text-xs text-[#57534E] hover:text-[#17171A] hover:border-[#1E3A5F]/35 transition-colors cursor-pointer"
          >
            <IconSearch className="w-3.5 h-3.5" />
            <span>Index</span>
            <kbd className="font-mono text-[10px] text-[#78716C]">⌘K</kbd>
          </button>

          <Link
            href="/contact"
            className="hidden lg:inline-flex items-center gap-2 text-xs font-medium text-[#1E3A5F] hover:text-[#9A7B4F] transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#2E6F4E]" aria-hidden="true" />
            <span>Available</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 rounded-full border border-[#17171A]/15 bg-white/70 flex items-center justify-center text-[#17171A]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <IconClose className="w-4 h-4" /> : <IconMenu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-[#F7F5F0]/98 backdrop-blur-xl border-b border-[#17171A]/10"
          >
            <div className="px-6 py-5 space-y-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollTo(item.href)
                  }}
                  className="block py-3 border-b border-[#17171A]/8 text-base font-editorial text-[#17171A] hover:text-[#1E3A5F] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="block py-3 border-b border-[#17171A]/8 text-base font-editorial text-[#17171A] hover:text-[#1E3A5F] transition-colors"
              >
                About
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block py-3 border-b border-[#17171A]/8 text-base font-editorial text-[#17171A] hover:text-[#1E3A5F] transition-colors"
              >
                Contact
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenCommand()
                }}
                className="w-full mt-3 py-2.5 rounded-full border border-[#1E3A5F]/35 text-xs font-medium text-[#1E3A5F] flex items-center justify-center gap-2"
              >
                <IconSearch className="w-3.5 h-3.5" />
                Open Quick Index
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
