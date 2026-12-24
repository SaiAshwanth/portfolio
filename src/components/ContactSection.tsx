"use client"

import { useRef, useState } from "react"
import { motion } from "framer-motion"
import {
  IconArrowUpRight,
  IconCheck,
  IconCopy,
  IconMail,
  IconPhone,
  IconPin,
} from "./ui/Icons"
import { SITE } from "@/lib/constants"
import { useToast } from "./ui/ToastProvider"

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [copiedField, setCopiedField] = useState<string | null>(null)
  const { notify } = useToast()

  const copyValue = async (label: string, value: string) => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable")
      }
      await navigator.clipboard.writeText(value)
      setCopiedField(label)
      notify(`${label} copied to clipboard`)
      setTimeout(() => setCopiedField(null), 1800)
    } catch {
      notify(`Please copy manually: ${value}`)
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get("name") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const message = String(data.get("message") ?? "").trim()

    if (!name || !email || !message) return

    const subject = encodeURIComponent(`Portfolio Enquiry from ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`

    setSubmitted(true)
    notify("Opening your email app with your message pre-filled.")
    formRef.current?.reset()
  }

  return (
    <section
      id="contact"
      className="relative z-10 py-12 sm:py-16 px-5 sm:px-10 max-w-[1360px] mx-auto border-t border-[#17171A]/10"
      aria-label="Contact"
    >
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-5"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#9A7B4F] mb-2 font-medium">
              Contact
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.015em] leading-[1.03] text-[#17171A]">
              Let&apos;s work{" "}
              <span className="italic text-[#1E3A5F]">together.</span>
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#57534E] max-w-lg leading-relaxed">
              Open to Senior Frontend, Full-Stack Web, and React Native opportunities.
              Based in {SITE.location}, available for remote teams worldwide.
            </p>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => copyValue("Email", SITE.email)}
              className="w-full atelier-surface rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 hover:border-[#1E3A5F]/40 transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <IconMail className="w-4 h-4 text-[#1E3A5F] shrink-0" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#57534E]">
                    Email
                  </p>
                  <p className="text-sm font-medium text-[#17171A] truncate">{SITE.email}</p>
                </div>
              </div>
              {copiedField === "Email" ? (
                <IconCheck className="w-4 h-4 text-[#2E6F4E] shrink-0" />
              ) : (
                <IconCopy className="w-4 h-4 text-[#57534E] shrink-0" />
              )}
            </button>

            <button
              type="button"
              onClick={() => copyValue("Phone", SITE.phoneFormatted)}
              className="w-full atelier-surface rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 hover:border-[#1E3A5F]/40 transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <IconPhone className="w-4 h-4 text-[#1E3A5F] shrink-0" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#57534E]">
                    Phone
                  </p>
                  <p className="text-sm font-medium text-[#17171A]">{SITE.phoneFormatted}</p>
                </div>
              </div>
              {copiedField === "Phone" ? (
                <IconCheck className="w-4 h-4 text-[#2E6F4E] shrink-0" />
              ) : (
                <IconCopy className="w-4 h-4 text-[#57534E] shrink-0" />
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-[#57534E]">
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#1E3A5F] font-medium transition-colors"
            >
              <span>LinkedIn</span>
              <IconArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#1E3A5F] font-medium transition-colors"
            >
              <span>GitHub</span>
              <IconArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <span className="inline-flex items-center gap-1.5">
              <IconPin className="w-3.5 h-3.5 text-[#9A7B4F]" />
              {SITE.location}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="atelier-surface-strong rounded-2xl p-5 sm:p-7 space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-editorial text-2xl text-[#17171A]">Send a note</h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#57534E]">
                Reply within 24h
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block text-xs font-medium text-[#57534E]">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#17171A]/12 text-sm text-[#17171A] placeholder-[#8C877F] focus:border-[#1E3A5F] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F]/25 transition-colors"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="block text-xs font-medium text-[#57534E]">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#17171A]/12 text-sm text-[#17171A] placeholder-[#8C877F] focus:border-[#1E3A5F] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F]/25 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="block text-xs font-medium text-[#57534E]">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                placeholder="Tell me about your role, project, or timeline..."
                className="w-full px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#17171A]/12 text-sm text-[#17171A] placeholder-[#8C877F] focus:border-[#1E3A5F] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F]/25 transition-colors resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                className="px-7 py-3 rounded-full bg-[#1E3A5F] text-white text-sm font-medium hover:bg-[#172B47] shadow-[0_10px_24px_rgba(30,58,95,0.2)] transition-colors cursor-pointer"
              >
                Send Message
              </button>

              {submitted && (
                <p role="status" className="text-xs text-[#2E6F4E]">
                  Email draft opened. You can also{" "}
                  <a href={`mailto:${SITE.email}`} className="underline font-medium">
                    email directly
                  </a>
                  .
                </p>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
