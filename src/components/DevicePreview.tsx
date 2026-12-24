"use client"

import { useRef, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import type { CaseStudy } from "@/lib/constants"

interface DevicePreviewProps {
  study: CaseStudy
  interactive?: boolean
  size?: "card" | "modal"
}

export function DevicePreview({
  study,
  interactive = true,
  size = "card",
}: DevicePreviewProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)

  const defaultX = study.device === "mobile" ? 3 : 4
  const defaultY = study.device === "mobile" ? -9 : -5
  const rotX = useMotionValue(defaultX)
  const rotY = useMotionValue(defaultY)
  const springX = useSpring(rotX, { stiffness: 180, damping: 22 })
  const springY = useSpring(rotY, { stiffness: 180, damping: 22 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !wrapRef.current) return
    const rect = wrapRef.current.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    rotX.set(-ny * 8)
    rotY.set(nx * 11)
  }

  const handleLeave = () => {
    setHovered(false)
    rotX.set(defaultX)
    rotY.set(defaultY)
  }

  const m = study.previewMeta
  const isModal = size === "modal"

  if (study.device === "mobile") {
    return (
      <div
        ref={wrapRef}
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleLeave}
        style={{ perspective: 1100 }}
        className={`relative flex items-center justify-center w-full select-none ${
          isModal ? "py-2 sm:py-3" : "py-2"
        }`}
      >
        {/* Grounded studio surface shadow (no blurred glow blob) */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 w-24 h-2 rounded-full bg-[#17171A]/15 transition-transform duration-500"
          style={{
            transform: hovered ? "scaleX(1.08)" : "scaleX(1)",
          }}
        />

        {/* Compact Natural Titanium iPhone Pro */}
        <motion.div
          style={{
            rotateX: springX,
            rotateY: springY,
            transformStyle: "preserve-3d",
          }}
          className={`relative rounded-[1.65rem] p-[5px] bg-gradient-to-br from-[#B5B0A8] via-[#4D4B47] to-[#8C877F] shadow-[0_20px_40px_-12px_rgba(23,23,26,0.32),inset_0_1px_1px_rgba(255,255,255,0.65)] ${
            isModal ? "w-[138px] sm:w-[162px]" : "w-[122px] sm:w-[134px]"
          }`}
        >
          <div className="absolute -left-[2px] top-10 w-[2px] h-5 rounded-l bg-[#9C978E]" />
          <div className="absolute -left-[2px] top-18 w-[2px] h-8 rounded-l bg-[#9C978E]" />
          <div className="absolute -right-[2px] top-16 w-[2px] h-10 rounded-r bg-[#9C978E]" />

          <div className="relative rounded-[1.38rem] overflow-hidden bg-[#FAF8F4] aspect-[9/19] flex flex-col">
            <div className="pt-1.5 pb-0.5 flex justify-center shrink-0">
              <div className="w-10 h-2.5 rounded-full bg-[#17171A]" />
            </div>

            <div className="flex-1 px-2 pb-1.5 flex flex-col justify-between gap-1 text-left overflow-hidden">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[6.5px] font-semibold tracking-wide text-[#17171A] truncate">
                    {m.brand}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                </div>

                <div className="relative h-14 sm:h-16 rounded-lg overflow-hidden bg-[#E5E0D7]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={study.photo}
                    alt={`${study.title} mobile interface preview`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute bottom-1 left-1.5 right-1.5">
                    <p className="text-[7px] font-semibold text-white leading-tight truncate">
                      {m.headline}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1">
                  {m.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded bg-white border border-[#17171A]/8 px-1.5 py-1"
                    >
                      <p className="text-[5px] text-[#78716C] uppercase truncate">
                        {metric.label}
                      </p>
                      <p className="text-[8px] font-semibold text-[#17171A]">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-1">
                  {m.rows.map((row) => (
                    <div
                      key={row.title}
                      className="rounded bg-white border border-[#17171A]/8 px-1.5 py-1 flex items-center justify-between gap-1"
                    >
                      <p className="text-[5.5px] text-[#17171A] font-medium truncate">
                        {row.title}
                      </p>
                      <span className="text-[5px] px-1 py-0.5 rounded-full bg-[#1E3A5F]/10 text-[#1E3A5F] shrink-0">
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-1 border-t border-[#17171A]/8 flex items-center justify-between px-0.5">
                {m.nav.map((label, i) => (
                  <span
                    key={label}
                    className={`text-[5px] ${
                      i === 0 ? "text-[#1E3A5F] font-semibold" : "text-[#78716C]"
                    }`}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      style={{ perspective: 1200 }}
      className={`relative flex flex-col items-center justify-center w-full select-none ${
        isModal ? "py-2 px-1" : "py-2 px-2"
      }`}
    >
      {/* Grounded contact shadow bar beneath laptop hinge */}
      <div
        aria-hidden="true"
        className="absolute bottom-1 w-48 sm:w-56 h-2 rounded-full bg-[#17171A]/12 transition-transform duration-500"
        style={{
          transform: hovered ? "scaleX(1.05)" : "scaleX(1)",
        }}
      />

      <motion.div
        style={{
          rotateX: springX,
          rotateY: springY,
          transformStyle: "preserve-3d",
        }}
        className={`relative w-full ${
          isModal ? "max-w-[270px] sm:max-w-[330px]" : "max-w-[290px] sm:max-w-[340px]"
        }`}
      >
        {/* Slim Brushed Aluminum MacBook Frame */}
        <div className="rounded-t-xl p-[4px] bg-gradient-to-b from-[#4B4A48] via-[#242427] to-[#1A1A1D] border border-black/20 shadow-[0_18px_36px_-12px_rgba(23,23,26,0.3)]">
          <div className="flex justify-center pb-[3px]">
            <span className="w-1 h-1 rounded-full bg-[#0A0A0D] ring-1 ring-white/15" />
          </div>

          <div className="rounded-[5px] overflow-hidden bg-[#FAF8F4] text-left">
            <div className="px-2.5 py-1.5 bg-white border-b border-[#17171A]/8 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9A7B4F]/80" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#D6D3CD]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#D6D3CD]" />
                <span className="ml-1.5 text-[7px] font-semibold text-[#17171A] truncate">
                  {m.brand}
                </span>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                {m.nav.map((item, i) => (
                  <span
                    key={item}
                    className={`text-[6px] ${
                      i === 0 ? "text-[#1E3A5F] font-semibold" : "text-[#78716C]"
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-2.5 space-y-2">
              <div className="grid grid-cols-12 gap-2 items-center">
                <div className="col-span-6 space-y-0.5">
                  <p className="text-[5.5px] uppercase tracking-[0.14em] text-[#9A7B4F] font-medium truncate">
                    {study.domain.split("&")[0]}
                  </p>
                  <p className="text-[9.5px] sm:text-[10.5px] font-semibold text-[#17171A] leading-tight">
                    {m.headline}
                  </p>
                  <p className="text-[6px] text-[#57534E] leading-snug line-clamp-1">
                    {m.subline}
                  </p>
                </div>

                <div className="col-span-6 h-12 sm:h-14 rounded-md overflow-hidden bg-[#E5E0D7]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={study.photo}
                    alt={`${study.title} desktop interface preview`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Lead metric + two compact supporting figures */}
              <div className="grid grid-cols-12 gap-1.5">
                {m.metrics.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`rounded border px-1.5 py-1 ${
                      idx === 0
                        ? "col-span-6 bg-[#1E3A5F]/[0.05] border-[#1E3A5F]/18"
                        : "col-span-3 bg-white border-[#17171A]/8"
                    }`}
                  >
                    <p className="text-[5px] text-[#78716C] uppercase truncate">
                      {metric.label}
                    </p>
                    <p
                      className={`font-semibold truncate ${
                        idx === 0 ? "text-[9px] text-[#1E3A5F]" : "text-[8px] text-[#17171A]"
                      }`}
                    >
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-1">
                {m.rows.slice(0, 2).map((row) => (
                  <div
                    key={row.title}
                    className="rounded bg-white border border-[#17171A]/7 px-2 py-0.5 flex items-center justify-between gap-1.5"
                  >
                    <span className="text-[6.5px] text-[#17171A] truncate">{row.title}</span>
                    <span className="text-[5.5px] px-1.5 py-0.5 rounded-full bg-[#1E3A5F]/10 text-[#1E3A5F] font-medium shrink-0">
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Slim Aluminum Base Lip */}
        <div className="relative h-2 mx-[-3.5%] rounded-b-lg bg-gradient-to-b from-[#D2CEC6] via-[#ABA69E] to-[#7D7972] shadow-[0_10px_20px_rgba(23,23,26,0.2)] flex justify-center">
          <div className="w-12 h-[3px] rounded-b bg-[#6E6A63]" />
        </div>
      </motion.div>
    </div>
  )
}
