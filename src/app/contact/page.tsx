import type { Metadata } from "next"
import { SubpageNav } from "@/components/SubpageNav"
import { ContactSection } from "@/components/ContactSection"
import { Footer } from "@/components/Footer"
import { ToastProvider } from "@/components/ui/ToastProvider"
import { SITE } from "@/lib/constants"

export const metadata: Metadata = {
  title: `Contact | ${SITE.name}`,
  description:
    "Contact Veerabathini Sai Ashwanth for Senior Frontend, Full-Stack Web, or React Native Mobile engineering roles and project inquiries.",
  alternates: { canonical: "/contact" },
}

const AVAILABILITY_DETAILS = [
  { label: "Location", value: "Hyderabad, Telangana (IST, UTC+5:30)" },
  { label: "Roles", value: "Senior Frontend, Full-Stack Web, React Native Mobile" },
  { label: "Work Style", value: "On-site (Hyderabad), Hybrid, or Remote worldwide" },
  { label: "Typical Reply", value: "Within 24 hours on business days" },
] as const

export default function ContactPage() {
  return (
    <ToastProvider>
      <div className="min-h-screen bg-[#F7F5F0] text-[#17171A] flex flex-col">
        <SubpageNav current="contact" />

        <main className="flex-1">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-10 pt-12 pb-2">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#9A7B4F] font-medium mb-2">
              Direct Desk
            </p>
            <h1 className="font-editorial text-4xl sm:text-6xl font-normal tracking-[-0.02em] leading-[1.02]">
              Start a <span className="italic text-[#1E3A5F]">conversation.</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#57534E] max-w-2xl leading-relaxed">
              Share a job description, product brief, or technical question. The form
              below opens a pre-filled email draft, or you can copy my address directly.
            </p>

            <div className="mt-8 divide-y divide-[#17171A]/10 border-y border-[#17171A]/10 sm:flex sm:divide-y-0 sm:divide-x">
              {AVAILABILITY_DETAILS.map((row) => (
                <div key={row.label} className="py-3.5 sm:py-4 sm:px-5 first:sm:pl-0 last:sm:pr-0 flex-1 space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9A7B4F]">
                    {row.label}
                  </p>
                  <p className="text-xs sm:text-sm text-[#17171A] font-medium">{row.value}</p>
                </div>
              ))}
            </div>
          </div>

          <ContactSection />
        </main>

        <Footer />
      </div>
    </ToastProvider>
  )
}
