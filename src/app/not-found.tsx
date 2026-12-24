import Link from "next/link"
import { IconArrowLeft } from "@/components/ui/Icons"

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#F7F5F0] text-[#17171A] flex flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#9A7B4F] mb-3 font-medium">
        Error 404
      </p>
      <h1 className="font-editorial text-5xl sm:text-6xl font-normal tracking-[-0.02em] mb-4">
        Page not <span className="italic text-[#1E3A5F]">found.</span>
      </h1>
      <p className="text-sm sm:text-base text-[#57534E] max-w-md mb-8 leading-relaxed">
        The page you requested doesn&apos;t exist or may have moved. Head back to
        the portfolio to explore selected projects and contact details.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1E3A5F] text-white text-sm font-medium hover:bg-[#172B47] transition-colors"
      >
        <IconArrowLeft className="w-4 h-4" />
        <span>Return Home</span>
      </Link>
    </main>
  )
}
