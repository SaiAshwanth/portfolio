"use client"

import { useEffect, useState, useSyncExternalStore } from "react"
import dynamic from "next/dynamic"
import { WebGLGuard, isWebGLSupported } from "./WebGLGuard"

const AmbientWorldScene = dynamic(() => import("./AmbientWorldScene"), { ssr: false })
const emptySubscribe = () => () => {}

function StudioImageFallback() {
  return (
    <div className="w-full h-full relative bg-[#F7F5F0]" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/studio-workspace-light.jpg"
        alt=""
        className="w-full h-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#F7F5F0] via-[#F7F5F0]/75 to-[#F7F5F0]/25" />
    </div>
  )
}

export function AmbientWorldCanvas() {
  const canRenderWebGL = useSyncExternalStore(
    emptySubscribe,
    () => isWebGLSupported(),
    () => false
  )

  const [prefs, setPrefs] = useState({ isMobile: false, reducedMotion: false, ready: false })

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => {
      setPrefs({
        isMobile: window.innerWidth < 768,
        reducedMotion: mqReduced.matches,
        ready: true,
      })
    }
    const raf = requestAnimationFrame(update)
    window.addEventListener("resize", update, { passive: true })
    mqReduced.addEventListener?.("change", update)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", update)
      mqReduced.removeEventListener?.("change", update)
    }
  }, [])

  const showInteractive3D = prefs.ready && canRenderWebGL && !prefs.reducedMotion

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <WebGLGuard fallback={<StudioImageFallback />}>
        {showInteractive3D ? (
          <AmbientWorldScene isMobile={prefs.isMobile} reducedMotion={prefs.reducedMotion} />
        ) : (
          <StudioImageFallback />
        )}
      </WebGLGuard>

      {/* Bright porcelain reading veil ensuring effortless text contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#F7F5F0]/94 via-[#F7F5F0]/72 to-[#F7F5F0]/22" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#F7F5F0]/70 via-transparent to-[#F7F5F0]/90" />
    </div>
  )
}
