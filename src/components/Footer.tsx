"use client"

import Link from "next/link"
import { SITE } from "@/lib/constants"
import { IconArrowUp } from "./ui/Icons"

export function Footer() {
  return (
    <footer className="relative z-10 py-6 px-5 sm:px-10 max-w-[1360px] mx-auto border-t border-[#17171A]/10">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E]">
        <div className="flex flex-wrap items-center gap-4">
          <p className="text-[#17171A] font-medium">© 2026 {SITE.name}</p>
          <nav className="flex items-center gap-4" aria-label="Footer">
            <Link href="/about" className="hover:text-[#1E3A5F] transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-[#1E3A5F] transition-colors">
              Contact
            </Link>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1E3A5F] transition-colors"
            >
              GitHub
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1E3A5F] transition-colors"
            >
              LinkedIn
            </a>
          </nav>
        </div>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#17171A]/15 bg-white/75 text-[#17171A] hover:border-[#1E3A5F] hover:text-[#1E3A5F] transition-colors cursor-pointer"
        >
          <span>Back to top</span>
          <IconArrowUp className="w-3 h-3" />
        </button>
      </div>
    </footer>
  )
}
