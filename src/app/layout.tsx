import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Cormorant_Garamond, Inter, IBM_Plex_Mono } from "next/font/google"
import "./globals.css"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000"

export const viewport: Viewport = {
  themeColor: "#F7F5F0",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Veerabathini Sai Ashwanth | Senior Software Engineer",
  description:
    "Engineering portfolio of Veerabathini Sai Ashwanth, a Senior Software Engineer building fast, reliable web, mobile, and interactive 3D applications.",
  keywords: [
    "Veerabathini Sai Ashwanth",
    "Senior Software Engineer",
    "Frontend Architect",
    "Next.js",
    "React Native",
    "Three.js",
    "Framer Motion",
  ],
  openGraph: {
    title: "Veerabathini Sai Ashwanth | Senior Software Engineer",
    description:
      "Building fast, refined web, mobile, and interactive 3D experiences where craftsmanship and performance meet.",
    type: "website",
    images: [
      {
        url: "/images/studio-workspace-light.jpg",
        width: 1280,
        height: 720,
        alt: "Veerabathini Sai Ashwanth engineering portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Veerabathini Sai Ashwanth | Senior Software Engineer",
    description:
      "2+ years shipping production Next.js platforms, React Native apps, and interactive 3D interfaces.",
    images: ["/images/studio-workspace-light.jpg"],
  },
  alternates: {
    canonical: "/",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F5F0] text-[#17171A] overflow-x-hidden">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
