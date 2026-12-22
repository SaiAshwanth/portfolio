"use client"

import { useEffect, useMemo, useRef } from "react"
import * as THREE from "three"
import { Canvas, useFrame } from "@react-three/fiber"

// Rich sunlit natural walnut wood grain texture
function createWalnutTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas")
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext("2d")
  if (ctx) {
    ctx.fillStyle = "#6E523D"
    ctx.fillRect(0, 0, 512, 512)
    for (let y = 0; y < 512; y += 2) {
      const wave = Math.sin(y * 0.045) * 10 + Math.sin(y * 0.14) * 4
      const shade = 92 + Math.floor(Math.sin((y + wave) * 0.09) * 14)
      ctx.fillStyle = `rgb(${shade + 24}, ${shade - 4}, ${Math.max(40, shade - 28)})`
      ctx.fillRect(0, y, 512, 2)
    }
    ctx.fillStyle = "rgba(255, 248, 235, 0.04)"
    for (let i = 0; i < 60; i++) {
      ctx.fillRect(0, (i * 29) % 512, 512, 1)
    }
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(2, 1)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

// Clean light-mode architectural IDE display texture
function createMonitorScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas")
  canvas.width = 1024
  canvas.height = 576
  const ctx = canvas.getContext("2d")
  if (ctx) {
    ctx.fillStyle = "#FAF8F4"
    ctx.fillRect(0, 0, 1024, 576)

    // Subtle window chrome
    ctx.fillStyle = "#EFECE6"
    ctx.fillRect(0, 0, 1024, 38)
    ;["#9A7B4F", "#B8B2A6", "#D2CCC0"].forEach((col, i) => {
      ctx.beginPath()
      ctx.arc(28 + i * 20, 19, 5, 0, Math.PI * 2)
      ctx.fillStyle = col
      ctx.fill()
    })

    // Explorer sidebar
    ctx.fillStyle = "#F4F1EC"
    ctx.fillRect(0, 38, 190, 538)
    ctx.fillStyle = "rgba(23,23,26,0.08)"
    ctx.fillRect(189, 38, 1, 538)

    const sideWidths = [96, 118, 82, 108, 72, 92, 112, 84, 68]
    sideWidths.forEach((w, i) => {
      ctx.fillStyle = i === 1 ? "rgba(30,58,95,0.2)" : "rgba(23,23,26,0.1)"
      ctx.beginPath()
      ctx.roundRect(22, 68 + i * 28, w, 9, 4)
      ctx.fill()
    })

    // Refined code syntax bars (Slate Navy, Bronze, Charcoal)
    const codeRows = [
      { indent: 0, parts: [[80, "#1E3A5F"], [140, "#17171A"], [90, "#9A7B4F"]] },
      { indent: 0, parts: [[60, "#9A7B4F"], [180, "#3F3F46"]] },
      { indent: 26, parts: [[110, "#1E3A5F"], [150, "#78716C"]] },
      { indent: 26, parts: [[90, "#9A7B4F"], [210, "#17171A"], [70, "#1E3A5F"]] },
      { indent: 52, parts: [[160, "#57534E"], [120, "#1E3A5F"]] },
      { indent: 52, parts: [[130, "#9A7B4F"], [180, "#3F3F46"]] },
      { indent: 52, parts: [[190, "#17171A"]] },
      { indent: 26, parts: [[95, "#78716C"], [140, "#1E3A5F"]] },
      { indent: 0, parts: [[50, "#9A7B4F"]] },
      { indent: 0, parts: [[115, "#1E3A5F"], [165, "#17171A"]] },
      { indent: 26, parts: [[140, "#57534E"], [110, "#78716C"]] },
      { indent: 26, parts: [[80, "#9A7B4F"], [200, "#3F3F46"]] },
    ]
    codeRows.forEach((row, idx) => {
      let x = 230 + row.indent
      const y = 78 + idx * 32
      ctx.fillStyle = "rgba(87,83,78,0.22)"
      ctx.fillRect(204, y + 1, 14, 7)
      row.parts.forEach(([w, color]) => {
        ctx.fillStyle = color as string
        ctx.globalAlpha = 0.72
        ctx.beginPath()
        ctx.roundRect(x, y, w as number, 9, 4)
        ctx.fill()
        x += (w as number) + 12
      })
    })
    ctx.globalAlpha = 1

    // Right preview pane
    ctx.fillStyle = "#FFFFFF"
    ctx.beginPath()
    ctx.roundRect(695, 68, 292, 468, 12)
    ctx.fill()
    ctx.strokeStyle = "rgba(23,23,26,0.1)"
    ctx.lineWidth = 1.5
    ctx.stroke()

    const cardGrad = ctx.createLinearGradient(715, 92, 965, 235)
    cardGrad.addColorStop(0, "#E7EDF4")
    cardGrad.addColorStop(1, "#F3EFE8")
    ctx.fillStyle = cardGrad
    ctx.beginPath()
    ctx.roundRect(715, 92, 252, 138, 10)
    ctx.fill()

    const barHeights = [46, 72, 58, 92, 80, 110, 96]
    barHeights.forEach((h, i) => {
      ctx.fillStyle = i === 5 ? "#1E3A5F" : "rgba(154,123,79,0.55)"
      ctx.beginPath()
      ctx.roundRect(728 + i * 32, 480 - h, 18, h, 4)
      ctx.fill()
    })

    ctx.fillStyle = "rgba(23,23,26,0.75)"
    ctx.beginPath()
    ctx.roundRect(722, 260, 160, 11, 4)
    ctx.fill()
    ctx.fillStyle = "rgba(87,83,78,0.4)"
    ctx.beginPath()
    ctx.roundRect(722, 284, 210, 8, 4)
    ctx.fill()
    ctx.beginPath()
    ctx.roundRect(722, 302, 175, 8, 4)
    ctx.fill()
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.anisotropy = 4
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function createLaptopScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas")
  canvas.width = 512
  canvas.height = 320
  const ctx = canvas.getContext("2d")
  if (ctx) {
    ctx.fillStyle = "#F7F5F0"
    ctx.fillRect(0, 0, 512, 320)
    ctx.fillStyle = "#FFFFFF"
    ctx.beginPath()
    ctx.roundRect(24, 24, 464, 110, 10)
    ctx.fill()
    ctx.strokeStyle = "rgba(23,23,26,0.08)"
    ctx.stroke()

    ctx.fillStyle = "#1E3A5F"
    ctx.beginPath()
    ctx.roundRect(44, 52, 140, 12, 5)
    ctx.fill()
    ctx.fillStyle = "rgba(87,83,78,0.4)"
    ctx.beginPath()
    ctx.roundRect(44, 76, 220, 9, 4)
    ctx.fill()

    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = "#FFFFFF"
      ctx.beginPath()
      ctx.roundRect(24 + i * 160, 154, 144, 138, 10)
      ctx.fill()
      ctx.fillStyle = i === 1 ? "rgba(30,58,95,0.2)" : "rgba(154,123,79,0.22)"
      ctx.beginPath()
      ctx.roundRect(38 + i * 160, 174, 116, 60, 6)
      ctx.fill()
      ctx.fillStyle = "rgba(23,23,26,0.35)"
      ctx.beginPath()
      ctx.roundRect(38 + i * 160, 250, 88, 8, 4)
      ctx.fill()
    }
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.anisotropy = 4
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

const CAMERA_WAYPOINTS = [
  { t: 0.0, pos: new THREE.Vector3(2.9, 2.35, 6.2), target: new THREE.Vector3(-0.35, 0.85, 0.0) },
  { t: 0.25, pos: new THREE.Vector3(1.15, 1.85, 4.35), target: new THREE.Vector3(0.25, 1.12, -0.3) },
  { t: 0.5, pos: new THREE.Vector3(-2.35, 1.75, 4.55), target: new THREE.Vector3(0.15, 0.85, -0.1) },
  { t: 0.78, pos: new THREE.Vector3(-1.1, 3.65, 5.25), target: new THREE.Vector3(0.1, 0.55, -0.2) },
  { t: 1.0, pos: new THREE.Vector3(0.45, 2.15, 6.35), target: new THREE.Vector3(0.0, 0.9, -0.2) },
]

function sampleCamera(scroll: number) {
  const s = THREE.MathUtils.clamp(scroll, 0, 1)
  let a = CAMERA_WAYPOINTS[0]
  let b = CAMERA_WAYPOINTS[CAMERA_WAYPOINTS.length - 1]
  for (let i = 0; i < CAMERA_WAYPOINTS.length - 1; i++) {
    if (s >= CAMERA_WAYPOINTS[i].t && s <= CAMERA_WAYPOINTS[i + 1].t) {
      a = CAMERA_WAYPOINTS[i]
      b = CAMERA_WAYPOINTS[i + 1]
      break
    }
  }
  const span = Math.max(0.0001, b.t - a.t)
  const localT = (s - a.t) / span
  const eased = localT * localT * (3 - 2 * localT)
  return {
    pos: new THREE.Vector3().lerpVectors(a.pos, b.pos, eased),
    target: new THREE.Vector3().lerpVectors(a.target, b.target, eased),
  }
}

function DaylightDeveloperWorkspace({ reducedMotion }: { reducedMotion: boolean }) {
  const pointerRef = useRef({ x: 0, y: 0 })
  const smoothScrollRef = useRef(0)
  const currentTargetRef = useRef(new THREE.Vector3(-0.35, 0.85, 0.0))

  const walnutTex = useMemo(() => createWalnutTexture(), [])
  const monitorTex = useMemo(() => createMonitorScreenTexture(), [])
  const laptopTex = useMemo(() => createLaptopScreenTexture(), [])

  useEffect(() => {
    return () => {
      walnutTex.dispose()
      monitorTex.dispose()
      laptopTex.dispose()
    }
  }, [walnutTex, monitorTex, laptopTex])

  const keycaps = useMemo(() => {
    const items: { x: number; z: number; accent: boolean; w: number }[] = []
    for (let r = 0; r < 4; r++) {
      const cols = r === 3 ? 9 : 12
      for (let c = 0; c < cols; c++) {
        const isSpace = r === 3 && c === 4
        const w = isSpace ? 0.24 : 0.068
        const x = -0.44 + c * 0.08 + (r === 3 && c > 4 ? 0.17 : 0)
        const z = 0.72 + r * 0.08
        const accent = (r === 0 && c === 0) || (r === 2 && c === 11)
        items.push({ x, z, accent, w })
      }
    }
    return items
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const onMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener("mousemove", onMove, { passive: true })
    return () => window.removeEventListener("mousemove", onMove)
  }, [reducedMotion])

  useFrame((state) => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    const rawScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll))

    if (reducedMotion) {
      const sample = sampleCamera(rawScroll)
      state.camera.position.copy(sample.pos)
      state.camera.lookAt(sample.target)
      return
    }

    smoothScrollRef.current = THREE.MathUtils.lerp(smoothScrollRef.current, rawScroll, 0.055)
    const sample = sampleCamera(smoothScrollRef.current)
    const px = pointerRef.current.x * 0.25
    const py = pointerRef.current.y * 0.12

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, sample.pos.x + px, 0.05)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, sample.pos.y + py, 0.05)
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, sample.pos.z, 0.05)

    currentTargetRef.current.lerp(sample.target, 0.06)
    state.camera.lookAt(currentTargetRef.current)
  })

  return (
    <>
      <color attach="background" args={["#F3EFE8"]} />
      <fog attach="fog" args={["#F3EFE8", 9.5, 22]} />

      {/* Bright Soft Morning Architectural Daylight */}
      <ambientLight intensity={0.95} color="#FFFDF9" />
      <directionalLight position={[5, 8, 6]} intensity={1.45} color="#FFF7E8" />
      <directionalLight position={[-6, 4, 2]} intensity={0.7} color="#DCE7F3" />
      <pointLight position={[2.0, 1.85, -0.35]} intensity={6} distance={7} decay={2} color="#FFE4BE" />

      {/* Smooth Warm Alabaster Plaster Wall */}
      <mesh position={[0, 2.2, -2.55]}>
        <planeGeometry args={[30, 14]} />
        <meshStandardMaterial color="#EAE5DC" roughness={0.95} metalness={0.0} />
      </mesh>
      {/* Subtle Pale Oak Architectural Slat Wall Accent */}
      {[-3.4, -3.1, -2.8, -2.5, -2.2].map((sx, idx) => (
        <mesh key={idx} position={[sx, 2.1, -2.42]}>
          <boxGeometry args={[0.14, 9, 0.08]} />
          <meshStandardMaterial color="#D6CBB8" roughness={0.85} />
        </mesh>
      ))}

      {/* Light Limestone Studio Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.65, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#E2DDD3" roughness={0.92} />
      </mesh>

      {/* Main Sunlit Developer Workspace */}
      <group position={[0, 0, 0]}>
        {/* Rich Natural Walnut Desktop Slab */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[5.4, 0.14, 2.35]} />
          <meshStandardMaterial map={walnutTex} roughness={0.55} metalness={0.04} />
        </mesh>

        {/* Warm Brushed Charcoal Steel Legs */}
        {[
          [-2.35, -0.86, -0.85],
          [2.35, -0.86, -0.85],
          [-2.35, -0.86, 0.85],
          [2.35, -0.86, 0.85],
        ].map(([lx, ly, lz], idx) => (
          <mesh key={idx} position={[lx, ly, lz]}>
            <boxGeometry args={[0.09, 1.58, 0.09]} />
            <meshStandardMaterial color="#3A3834" metalness={0.65} roughness={0.4} />
          </mesh>
        ))}

        {/* Soft Dove-Grey Wool Desk Mat */}
        <mesh position={[0.05, 0.075, 0.35]}>
          <boxGeometry args={[2.55, 0.015, 1.05]} />
          <meshStandardMaterial color="#CFCAC0" roughness={0.96} />
        </mesh>

        {/* Brushed Silver Studio Display Monitor */}
        <group position={[0.25, 1.15, -0.58]}>
          <mesh>
            <boxGeometry args={[2.68, 1.52, 0.065]} />
            <meshStandardMaterial color="#D4D1CA" metalness={0.78} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0, 0.034]}>
            <planeGeometry args={[2.6, 1.44]} />
            <meshStandardMaterial color="#1C1C20" roughness={0.2} metalness={0.1} />
          </mesh>
          <mesh position={[0, 0, 0.037]}>
            <planeGeometry args={[2.48, 1.32]} />
            <meshBasicMaterial map={monitorTex} />
          </mesh>
          <mesh position={[0, -0.82, -0.09]} rotation={[0.18, 0, 0]}>
            <boxGeometry args={[0.24, 0.65, 0.05]} />
            <meshStandardMaterial color="#C8C4BC" metalness={0.82} roughness={0.24} />
          </mesh>
          <mesh position={[0, -1.07, -0.05]}>
            <boxGeometry args={[0.78, 0.028, 0.52]} />
            <meshStandardMaterial color="#C8C4BC" metalness={0.82} roughness={0.24} />
          </mesh>
        </group>

        {/* Open Silver Aluminum Laptop */}
        <group position={[-1.45, 0.09, 0.22]} rotation={[0, 0.42, 0]}>
          <mesh>
            <boxGeometry args={[1.18, 0.035, 0.82]} />
            <meshStandardMaterial color="#D2CFC8" metalness={0.8} roughness={0.26} />
          </mesh>
          <mesh position={[0, 0.019, -0.05]}>
            <boxGeometry args={[0.96, 0.008, 0.4]} />
            <meshStandardMaterial color="#27272A" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.019, 0.26]}>
            <boxGeometry args={[0.36, 0.005, 0.22]} />
            <meshStandardMaterial color="#B8B4AC" metalness={0.65} roughness={0.32} />
          </mesh>
          <group position={[0, 0.015, -0.39]} rotation={[-0.24, 0, 0]}>
            <mesh position={[0, 0.39, 0]}>
              <boxGeometry args={[1.18, 0.78, 0.028]} />
              <meshStandardMaterial color="#D2CFC8" metalness={0.8} roughness={0.26} />
            </mesh>
            <mesh position={[0, 0.39, 0.016]}>
              <planeGeometry args={[1.1, 0.7]} />
              <meshBasicMaterial map={laptopTex} />
            </mesh>
          </group>
        </group>

        {/* Sculpted Minimalist Mechanical Keyboard */}
        <group position={[0.02, 0.085, -0.25]}>
          <mesh position={[0, 0.03, 0.84]}>
            <boxGeometry args={[1.12, 0.05, 0.38]} />
            <meshStandardMaterial color="#403E3A" metalness={0.5} roughness={0.38} />
          </mesh>
          {keycaps.map((k, idx) => (
            <mesh key={idx} position={[k.x + 0.04, 0.068, k.z]}>
              <boxGeometry args={[k.w, 0.026, 0.06]} />
              <meshStandardMaterial
                color={k.accent ? "#1E3A5F" : "#EFECE6"}
                roughness={0.55}
                metalness={0.08}
              />
            </mesh>
          ))}
        </group>

        {/* Minimalist Mouse */}
        <mesh position={[0.96, 0.11, 0.52]} scale={[1, 0.48, 1.55]}>
          <sphereGeometry args={[0.11, 20, 14]} />
          <meshStandardMaterial color="#E5E1D9" roughness={0.32} metalness={0.25} />
        </mesh>

        {/* Cream Ceramic Coffee Cup & Saucer */}
        <group position={[1.48, 0.08, 0.16]}>
          <mesh position={[0, 0.01, 0]}>
            <cylinderGeometry args={[0.19, 0.16, 0.022, 28]} />
            <meshStandardMaterial color="#F2EEE6" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.105, 0]}>
            <cylinderGeometry args={[0.105, 0.085, 0.18, 28]} />
            <meshStandardMaterial color="#FAF7F2" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.192, 0]}>
            <cylinderGeometry args={[0.092, 0.092, 0.01, 24]} />
            <meshStandardMaterial color="#3A261A" roughness={0.22} />
          </mesh>
        </group>

        {/* Brushed Brass Architectural Desk Lamp */}
        <group position={[2.05, 0.07, -0.58]}>
          <mesh position={[0, 0.03, 0]}>
            <cylinderGeometry args={[0.24, 0.27, 0.06, 28]} />
            <meshStandardMaterial color="#B89866" metalness={0.82} roughness={0.28} />
          </mesh>
          <mesh position={[0.04, 0.58, 0]} rotation={[0, 0, -0.08]}>
            <cylinderGeometry args={[0.022, 0.024, 1.12, 16]} />
            <meshStandardMaterial color="#B89866" metalness={0.86} roughness={0.25} />
          </mesh>
          <mesh position={[-0.22, 1.15, 0.12]} rotation={[0.2, 0, 1.15]}>
            <cylinderGeometry args={[0.018, 0.018, 0.72, 16]} />
            <meshStandardMaterial color="#B89866" metalness={0.86} roughness={0.25} />
          </mesh>
          <mesh position={[-0.5, 1.24, 0.22]} rotation={[0.22, 0, -0.15]}>
            <coneGeometry args={[0.32, 0.24, 28, 1, true]} />
            <meshStandardMaterial color="#B89866" metalness={0.78} roughness={0.28} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[-0.49, 1.18, 0.22]}>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshBasicMaterial color="#FFF4E0" />
          </mesh>
        </group>

        {/* Ivory Ceramic Planter & Soft Sage Olive Foliage */}
        <group position={[-2.18, 0.07, -0.62]}>
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.22, 0.17, 0.4, 24]} />
            <meshStandardMaterial color="#EDE8DF" roughness={0.68} />
          </mesh>
          <mesh position={[0, 0.39, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.04, 20]} />
            <meshStandardMaterial color="#594637" roughness={0.95} />
          </mesh>
          {[
            { rot: [0.25, 0.2, 0.32], pos: [-0.08, 0.62, 0.04], s: [0.16, 0.36, 0.04] },
            { rot: [-0.22, 1.1, -0.26], pos: [0.09, 0.68, -0.05], s: [0.15, 0.4, 0.04] },
            { rot: [0.12, 2.2, 0.42], pos: [-0.04, 0.78, -0.06], s: [0.14, 0.38, 0.04] },
            { rot: [-0.3, 3.1, 0.2], pos: [0.05, 0.6, 0.1], s: [0.16, 0.32, 0.04] },
            { rot: [0.08, 0.7, -0.1], pos: [0, 0.86, 0], s: [0.13, 0.36, 0.04] },
          ].map((leaf, i) => (
            <mesh
              key={i}
              position={leaf.pos as [number, number, number]}
              rotation={leaf.rot as [number, number, number]}
              scale={leaf.s as [number, number, number]}
            >
              <sphereGeometry args={[1, 14, 12]} />
              <meshStandardMaterial color={i % 2 === 0 ? "#6A7B68" : "#556653"} roughness={0.78} />
            </mesh>
          ))}
        </group>

        {/* Stacked Linen & Navy Design Monographs */}
        <group position={[-1.98, 0.07, 0.62]}>
          <mesh position={[0, 0.03, 0]} rotation={[0, 0.12, 0]}>
            <boxGeometry args={[0.56, 0.06, 0.42]} />
            <meshStandardMaterial color="#E6DFD3" roughness={0.85} />
          </mesh>
          <mesh position={[0.02, 0.085, 0]} rotation={[0, -0.08, 0]}>
            <boxGeometry args={[0.48, 0.05, 0.36]} />
            <meshStandardMaterial color="#1E3A5F" roughness={0.78} />
          </mesh>
        </group>
      </group>
    </>
  )
}

export default function AmbientWorldScene({
  isMobile,
  reducedMotion,
}: {
  isMobile: boolean
  reducedMotion: boolean
}) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1] : [1, 1.5]}
      camera={{ position: [2.9, 2.35, 6.2], fov: isMobile ? 48 : 38 }}
      gl={{ antialias: !isMobile, alpha: false, powerPreference: "high-performance" }}
      className="w-full h-full"
    >
      <DaylightDeveloperWorkspace reducedMotion={reducedMotion} />
    </Canvas>
  )
}
