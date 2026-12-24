import Link from "next/link"
import { SITE } from "@/lib/constants"
import { IconArrowLeft } from "./ui/Icons"

interface SubpageNavProps {
  current: "about" | "contact"
}

export function SubpageNav({ current }: SubpageNavProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#F7F5F0]/92 backdrop-blur-md border-b border-[#17171A]/10">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-10 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-sm font-medium text-[#17171A] hover:text-[#1E3A5F] transition-colors"
        >
          <span className="w-7 h-7 rounded-full border border-[#1E3A5F]/40 flex items-center justify-center font-editorial italic text-sm text-[#1E3A5F]">
            {SITE.monogram}
          </span>
          <span className="hidden sm:inline">{SITE.name}</span>
          <span className="sm:hidden">Home</span>
        </Link>

        <nav className="flex items-center gap-5 sm:gap-7 text-xs" aria-label="Secondary">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[#57534E] hover:text-[#17171A] transition-colors"
          >
            <IconArrowLeft className="w-3.5 h-3.5" />
            <span>Portfolio</span>
          </Link>
          <Link
            href="/about"
            className={`transition-colors ${
              current === "about"
                ? "text-[#1E3A5F] font-medium border-b border-[#1E3A5F] pb-0.5"
                : "text-[#57534E] hover:text-[#17171A]"
            }`}
          >
            About
          </Link>
          <Link
            href="/contact"
            className={`transition-colors ${
              current === "contact"
                ? "text-[#1E3A5F] font-medium border-b border-[#1E3A5F] pb-0.5"
                : "text-[#57534E] hover:text-[#17171A]"
            }`}
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  )
}
