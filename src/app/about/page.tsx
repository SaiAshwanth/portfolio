import type { Metadata } from "next"
import Link from "next/link"
import { SubpageNav } from "@/components/SubpageNav"
import { Footer } from "@/components/Footer"
import { IconArrowUpRight } from "@/components/ui/Icons"
import {
  CASE_STUDIES,
  ENGINEERING_PILLARS,
  EXPERIENCES,
  SITE,
} from "@/lib/constants"

export const metadata: Metadata = {
  title: `About | ${SITE.name}`,
  description:
    "Background, career timeline, and engineering principles of Veerabathini Sai Ashwanth, Senior Software Engineer based in Hyderabad.",
  alternates: { canonical: "/about" },
}

const DOMAIN_SUMMARY = [
  {
    name: "Healthcare",
    detail: "Multi-role hospital management and patient scheduling portals built with Next.js and TypeScript.",
  },
  {
    name: "Real Estate",
    detail: "Web marketplace and React Native booking app with search, favorites, and owner pipelines.",
  },
  {
    name: "Architecture & 3D",
    detail: "Interactive WebGL studio showcases paired with a mobile companion app for project tracking.",
  },
  {
    name: "Workforce & EdTech",
    detail: "Enterprise attendance tools with token auth alongside accessible digital campus sites.",
  },
] as const

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#17171A] flex flex-col">
      <SubpageNav current="about" />

      <main className="flex-1 max-w-[1160px] w-full mx-auto px-5 sm:px-10 py-12 sm:py-16 space-y-14">
        {/* Intro Split */}
        <section className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end border-b border-[#17171A]/10 pb-12">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#9A7B4F] font-medium">
              About · {SITE.location}
            </p>
            <h1 className="font-editorial text-4xl sm:text-6xl font-normal tracking-[-0.02em] leading-[1.02]">
              An engineer focused on{" "}
              <span className="italic text-[#1E3A5F]">dependable</span> interfaces.
            </h1>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-2xl">
              I am Veerabathini Sai Ashwanth, a Senior Software Engineer with more than
              two years of experience building web platforms and cross-platform mobile
              applications. I care about readable TypeScript, predictable state, fast
              initial loads, and interfaces that stay calm even when the underlying
              workflow is complex.
            </p>
          </div>

          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#17171A]/10 bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/studio-workspace-light.jpg"
              alt="Minimalist daylight workspace"
              className="w-full aspect-[16/10] object-cover"
            />
          </div>
        </section>

        {/* Key Numbers Strip (Asymmetric) */}
        <section className="grid grid-cols-2 lg:grid-cols-12 gap-6 border-b border-[#17171A]/10 pb-12">
          <div className="col-span-2 lg:col-span-6 space-y-1">
            <p className="font-editorial text-5xl text-[#1E3A5F] leading-none">
              {CASE_STUDIES.length} featured case studies
            </p>
            <p className="text-sm text-[#57534E] pt-1">
              Selected from 15+ delivered web and mobile projects across operations,
              commerce, and brand storytelling.
            </p>
          </div>
          <div className="lg:col-span-3 space-y-1 border-l border-[#17171A]/10 pl-5">
            <p className="font-editorial text-3xl text-[#17171A]">{SITE.experience}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#57534E]">
              Production Experience
            </p>
          </div>
          <div className="lg:col-span-3 space-y-1 border-l border-[#17171A]/10 pl-5">
            <p className="font-editorial text-3xl text-[#9A7B4F]">Web + Mobile</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#57534E]">
              Next.js &amp; React Native
            </p>
          </div>
        </section>

        {/* Career Timeline & Domains */}
        <section className="grid lg:grid-cols-12 gap-10 lg:gap-12 border-b border-[#17171A]/10 pb-12">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#9A7B4F] font-medium">
              Career History
            </p>
            <div className="space-y-6">
              {EXPERIENCES.map((exp) => (
                <div key={exp.role} className="space-y-1.5 border-l-2 border-[#1E3A5F]/25 pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-base font-semibold text-[#17171A]">{exp.role}</h2>
                    <span className="font-mono text-[11px] text-[#9A7B4F]">{exp.period}</span>
                  </div>
                  <p className="text-sm text-[#57534E] leading-relaxed">{exp.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#9A7B4F] font-medium">
              Domains Shipped
            </p>
            <div className="divide-y divide-[#17171A]/10 border-y border-[#17171A]/10">
              {DOMAIN_SUMMARY.map((item) => (
                <div key={item.name} className="py-4 grid sm:grid-cols-12 gap-2">
                  <h3 className="sm:col-span-4 text-sm font-semibold text-[#17171A]">
                    {item.name}
                  </h3>
                  <p className="sm:col-span-8 text-sm text-[#57534E] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Capabilities */}
        <section className="space-y-6 border-b border-[#17171A]/10 pb-12">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#9A7B4F] font-medium">
            Technical Focus
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            {ENGINEERING_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="rounded-2xl p-5 bg-white border border-[#17171A]/10 space-y-3"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#9A7B4F]">{pillar.code}</span>
                  <h3 className="font-editorial text-2xl text-[#17171A]">{pillar.title}</h3>
                </div>
                <p className="text-sm text-[#57534E] leading-relaxed">{pillar.summary}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-[#F7F5F0] border border-[#17171A]/10 text-[11px] text-[#3F3F46]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Next Action */}
        <section className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="font-editorial text-3xl text-[#17171A]">
              Hiring for a web or mobile role?
            </h2>
            <p className="text-sm text-[#57534E] mt-1">
              Open to full-time roles in Hyderabad and remote teams worldwide.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1E3A5F] text-white text-sm font-medium hover:bg-[#172B47] transition-colors"
            >
              <span>Get in Touch</span>
              <IconArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#17171A]/15 bg-white text-sm font-medium text-[#17171A] hover:border-[#1E3A5F] transition-colors"
            >
              <span>View Work</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
