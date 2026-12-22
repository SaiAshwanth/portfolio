export const SITE = {
  name: "Veerabathini Sai Ashwanth",
  monogram: "SA",
  title: "Senior Software Engineer",
  subtitle: "Frontend Architecture, Mobile Applications & Interactive Web",
  location: "Hyderabad, India",
  email: "veerayashwanth115@gmail.com",
  phone: "8886565094",
  phoneFormatted: "+91 88865 65094",
  linkedin: "https://linkedin.com/in/veerabathini-sai-ashwanth-b029a6214",
  github: "https://github.com/SaiAshwanth",
  experience: "2+ Years",
  projects: "15+ Projects",
  availability: "Available for senior roles & select projects",
} as const

export const NAV_ITEMS = [
  { href: "#work", label: "Work" },
  { href: "#workspace", label: "Approach" },
  { href: "#technologies", label: "Stack" },
  { href: "#experience", label: "Practice" },
  { href: "#contact", label: "Contact" },
] as const

export interface CaseStudy {
  id: string
  index: string
  year: string
  kind: "Web" | "Mobile"
  device: "desktop" | "mobile"
  domain: string
  title: string
  summary: string
  challenge: string
  architecture: string
  outcome: string
  stack: string[]
  capabilities: string[]
  photo: string
  statLabel: string
  statValue: string
  previewMeta: {
    brand: string
    headline: string
    subline: string
    accent: string
    metrics: { label: string; value: string }[]
    nav: string[]
    rows: { title: string; tag: string; status: string }[]
  }
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "healthcare",
    index: "01",
    year: "2026",
    kind: "Web",
    device: "desktop",
    domain: "Healthcare & Clinical Operations",
    title: "Hospital Management & Patient Portal",
    summary:
      "Enterprise clinical platform unifying doctor schedules, patient registration, appointment workflows, and role-based operational dashboards.",
    challenge:
      "Clinical staff and patients navigated fragmented workflows across scheduling, intake forms, and role-restricted records.",
    architecture:
      "Architected modular Next.js & TypeScript route boundaries with strict API validation, reusable clinical table primitives, and deterministic role-based views.",
    outcome:
      "Unified 4 distinct operational portals into a calm, responsive web interface engineered for accuracy during peak scheduling.",
    stack: ["Next.js", "React", "TypeScript", "REST APIs"],
    capabilities: [
      "Doctor, admin, reception, and patient role-based portals",
      "End-to-end appointment booking & patient registration",
      "API-driven clinical workflows with strict input validation",
      "Accessible, responsive layouts tailored for long shifts",
    ],
    photo: "/images/case-healthcare.jpg",
    statLabel: "Portals",
    statValue: "4 Role Views",
    previewMeta: {
      brand: "Aurelia Health",
      headline: "Clinical Operations",
      subline: "Today · 142 Appointments Scheduled",
      accent: "#C8B598",
      metrics: [
        { label: "Active Patients", value: "1,284" },
        { label: "Doctors On Shift", value: "38" },
        { label: "Avg Wait Time", value: "6m" },
      ],
      nav: ["Schedule", "Patients", "Wards", "Reports"],
      rows: [
        { title: "Dr. Rao — Cardiology", tag: "09:30 AM", status: "Confirmed" },
        { title: "Intake Verification #402", tag: "09:45 AM", status: "In Review" },
        { title: "Dr. Mehta — Diagnostics", tag: "10:15 AM", status: "Ready" },
      ],
    },
  },
  {
    id: "property-web",
    index: "02",
    year: "2025",
    kind: "Web",
    device: "desktop",
    domain: "PropTech & Rental Operations",
    title: "Property Discovery & Booking Platform",
    summary:
      "Multi-sided real estate marketplace connecting renters, property owners, and internal operations with faceted search and lead pipelines.",
    challenge:
      "Balancing rich faceted discovery for renters alongside streamlined listing and lead management dashboards for property owners.",
    architecture:
      "Designed a 12+ module Next.js architecture with authenticated user sessions, synchronized saved collections, and clean separation between UI and API layers.",
    outcome:
      "Fast, reliable discovery-to-booking journey backed by structured owner pipelines and responsive mobile-first layouts.",
    stack: ["Next.js", "React", "State Management", "Auth"],
    capabilities: [
      "Multi-facet property discovery, search & filtering",
      "Booking workflows & saved favorites synchronization",
      "Owner management dashboards & lead enquiry pipelines",
      "Authenticated user sessions & API-driven listings",
    ],
    photo: "/images/case-proptech.jpg",
    statLabel: "Architecture",
    statValue: "12+ Modules",
    previewMeta: {
      brand: "Veridian Estates",
      headline: "Curated Residences",
      subline: "Verified listings · Instant booking",
      accent: "#9BAEC5",
      metrics: [
        { label: "Verified Units", value: "840" },
        { label: "Cities", value: "6" },
        { label: "Booking Rate", value: "94%" },
      ],
      nav: ["Explore", "Shortlist", "Owners", "Visits"],
      rows: [
        { title: "Skyline Penthouse · Jubilee Hills", tag: "3 BHK", status: "Available" },
        { title: "Courtyard Villa · Gachibowli", tag: "4 BHK", status: "Viewing" },
        { title: "Garden Loft · Banjara Hills", tag: "2 BHK", status: "Reserved" },
      ],
    },
  },
  {
    id: "property-mobile",
    index: "03",
    year: "2025",
    kind: "Mobile",
    device: "mobile",
    domain: "Mobile Commerce · iOS & Android",
    title: "Property Discovery Mobile App",
    summary:
      "Cross-platform mobile application built for smooth native-feel property browsing, instant filtering, saved collections, and payment integration.",
    challenge:
      "Renters needed fast, thumb-friendly discovery with real-time availability sync and dependable payment handoffs across iOS and Android devices.",
    architecture:
      "Built React Native navigation flows with virtualized lists, resilient REST API state caching, and integrated payment verification hooks.",
    outcome:
      "Delivered 12+ polished production screens with full iOS and Android parity and fluid gesture-driven transitions.",
    stack: ["React Native", "API & Payments", "iOS / Android"],
    capabilities: [
      "Native-feel gesture navigation & smooth list rendering",
      "Real-time search, saved properties & booking management",
      "Integrated payment & REST API synchronization",
      "Consistent parity across iOS and Android",
    ],
    photo: "/images/case-proptech.jpg",
    statLabel: "Scope",
    statValue: "12+ Screens",
    previewMeta: {
      brand: "Veridian App",
      headline: "Find Your Space",
      subline: "Hyderabad · Ready to move",
      accent: "#C8B598",
      metrics: [
        { label: "Saved", value: "14" },
        { label: "Tours", value: "3" },
      ],
      nav: ["Home", "Map", "Saved", "Profile"],
      rows: [
        { title: "Terrace Suite · 2,100 sq ft", tag: "₹72k/mo", status: "Featured" },
        { title: "Modern Duplex · 2,850 sq ft", tag: "₹95k/mo", status: "New" },
      ],
    },
  },
  {
    id: "interior-3d",
    index: "04",
    year: "2026",
    kind: "Web",
    device: "desktop",
    domain: "Architecture & Spatial Web",
    title: "Interior Design & 3D Web Experience",
    summary:
      "Immersive architectural studio showcase blending interactive 3D scenes, scroll-choreographed transitions, and high-resolution editorial photography.",
    challenge:
      "Conventional photo galleries failed to convey spatial depth, material lighting, and architectural craftsmanship to studio clients.",
    architecture:
      "Combined hardware-accelerated Three.js scenes with smooth scroll choreography, progressive asset delivery, and editorial typography.",
    outcome:
      "Smooth 60 FPS storytelling that elevated perceived brand stature and guided prospective clients directly into consultation bookings.",
    stack: ["React", "Three.js", "GSAP", "CSS3"],
    capabilities: [
      "Interactive 3D spatial storytelling & scroll choreography",
      "Curated portfolio & architectural service presentation",
      "Optimized media delivery & refined editorial typography",
      "Conversion-focused customer enquiry workflows",
    ],
    photo: "/images/case-interior.jpg",
    statLabel: "Performance",
    statValue: "60 FPS WebGL",
    previewMeta: {
      brand: "Maison Forma",
      headline: "Interior Architecture",
      subline: "Spatial Visualization Studio",
      accent: "#C8B598",
      metrics: [
        { label: "Completed", value: "46" },
        { label: "Awards", value: "8" },
        { label: "Frame Rate", value: "60 FPS" },
      ],
      nav: ["Projects", "Materials", "3D Tour", "Inquire"],
      rows: [
        { title: "Monolith Residence", tag: "2026", status: "Live 3D" },
        { title: "Atelier Lounge · Stone & Oak", tag: "2025", status: "Published" },
        { title: "Pavilion Glass Villa", tag: "2025", status: "Featured" },
      ],
    },
  },
  {
    id: "interior-mobile",
    index: "05",
    year: "2025",
    kind: "Mobile",
    device: "mobile",
    domain: "Mobile Operations · iOS & Android",
    title: "Interior Design Order & Client App",
    summary:
      "Mobile companion enabling clients and teams to track design orders, review project milestones, and approve material finishes on the go.",
    challenge:
      "Milestone approvals and material selections were fragmented across chat threads, slowing site execution and client visibility.",
    architecture:
      "Engineered with React Native and Expo leveraging native device capabilities, offline-tolerant state flows, and clean milestone timelines.",
    outcome:
      "Centralized client visibility from order placement through installation delivery with far fewer support check-ins.",
    stack: ["React Native", "Expo", "Native Modules"],
    capabilities: [
      "Design order tracking & milestone status updates",
      "Customer service & direct project communication flows",
      "Native device capabilities & responsive UI",
      "Reliable offline-tolerant state management",
    ],
    photo: "/images/case-interior-mobile.jpg",
    statLabel: "Platform",
    statValue: "Expo Native",
    previewMeta: {
      brand: "Forma Client",
      headline: "Active Project",
      subline: "Phase 03 · Material Sign-off",
      accent: "#B8C4D4",
      metrics: [
        { label: "Progress", value: "74%" },
        { label: "Days Left", value: "18" },
      ],
      nav: ["Status", "Swatches", "Chat", "Docs"],
      rows: [
        { title: "Travertine Slab Sample", tag: "Approved", status: "Done" },
        { title: "Brushed Bronze Fixtures", tag: "Pending", status: "Action" },
      ],
    },
  },
  {
    id: "consumer-brand",
    index: "06",
    year: "2025",
    kind: "Web",
    device: "desktop",
    domain: "Consumer Brand",
    title: "Packaged Water Brand & Product Showcase",
    summary:
      "High-clarity brand storytelling and product visualization site crafted for wholesale conversion journeys and strong technical SEO.",
    challenge:
      "Translating physical purity and luxury packaging into a fast digital storefront without sacrificing load speed or Core Web Vitals.",
    architecture:
      "Built semantic Next.js pages styled with Tailwind CSS, tuned responsive imagery, and structured metadata for technical SEO.",
    outcome:
      "Ultra-crisp storytelling across mobile and desktop with rapid first paint and streamlined wholesale enquiry flows.",
    stack: ["Next.js", "Tailwind CSS", "SEO", "Responsive UI"],
    capabilities: [
      "Product-focused storytelling & calm visual hierarchy",
      "Conversion-oriented user journeys & enquiry capture",
      "Technical SEO structure & strong Core Web Vitals",
      "Responsive layout precision across every screen size",
    ],
    photo: "/images/case-water-brand.jpg",
    statLabel: "Focus",
    statValue: "SEO & Speed",
    previewMeta: {
      brand: "Solis Springs",
      headline: "Mineral Purity",
      subline: "Glass-bottled spring water",
      accent: "#9BAEC5",
      metrics: [
        { label: "Lighthouse", value: "99" },
        { label: "LCP", value: "1.1s" },
        { label: "Distributors", value: "120+" },
      ],
      nav: ["Origin", "Collection", "Hospitality", "Order"],
      rows: [
        { title: "Still 750ml · Reserve Glass", tag: "Series I", status: "In Stock" },
        { title: "Sparkling 500ml · Fine Perlage", tag: "Series II", status: "In Stock" },
        { title: "Hospitality Crate · 12 Units", tag: "Trade", status: "Wholesale" },
      ],
    },
  },
  {
    id: "education",
    index: "07",
    year: "2024",
    kind: "Web",
    device: "desktop",
    domain: "EdTech & Institutional",
    title: "Educational Institution Digital Campus",
    summary:
      "Structured institutional platform organizing academic programmes, accessible navigation, student resources, and admission enquiries.",
    challenge:
      "Presenting extensive academic departments and admission steps clearly without overwhelming prospective students or families.",
    architecture:
      "Structured semantic React.js architecture focused on keyboard accessibility, intuitive navigation taxonomy, and validated admission forms.",
    outcome:
      "Accessible, trustworthy institutional web presence that improved discoverability across every academic department.",
    stack: ["React.js", "HTML5", "CSS3", "Accessibility"],
    capabilities: [
      "Clear institutional information architecture",
      "Academic programme explorer & student-facing pages",
      "Accessible navigation & admission enquiry forms",
      "SEO-friendly semantic document structure",
    ],
    photo: "/images/case-edtech.jpg",
    statLabel: "Standards",
    statValue: "Accessible UI",
    previewMeta: {
      brand: "Meridian Campus",
      headline: "Academic Programmes",
      subline: "Admissions Open · 2026 Cohort",
      accent: "#C8B598",
      metrics: [
        { label: "Programmes", value: "28" },
        { label: "Faculty", value: "140" },
        { label: "WCAG", value: "AA" },
      ],
      nav: ["Faculties", "Admissions", "Campus", "Portal"],
      rows: [
        { title: "B.Tech Computer Science", tag: "4 Years", status: "Open" },
        { title: "M.Des Interaction Design", tag: "2 Years", status: "Open" },
        { title: "Data Systems Fellowship", tag: "1 Year", status: "Applying" },
      ],
    },
  },
  {
    id: "employee-mobile",
    index: "08",
    year: "2024",
    kind: "Mobile",
    device: "mobile",
    domain: "Enterprise Workforce · Mobile",
    title: "Employee Management & Attendance App",
    summary:
      "Focused enterprise mobile tool for employee dashboards, profile management, daily attendance check-ins, and secure session control.",
    challenge:
      "Providing reliable, tamper-safe daily attendance check-ins and profile actions with dependable token handling across diverse mobile devices.",
    architecture:
      "Implemented using React Native CLI with secure token authentication, resilient session refresh patterns, and role-aware views.",
    outcome:
      "Fast, consistent daily operational companion trusted across distributed teams and mobile hardware tiers.",
    stack: ["React Native CLI", "Token Auth", "REST API"],
    capabilities: [
      "Role-aware employee dashboards & profile editing",
      "Daily attendance tracking & status workflows",
      "Secure token authentication & session persistence",
      "Consistent cross-device layout behavior",
    ],
    photo: "/images/case-workforce.jpg",
    statLabel: "Security",
    statValue: "Auth Synced",
    previewMeta: {
      brand: "PulseWork",
      headline: "Daily Overview",
      subline: "Shift active · 09:02 AM",
      accent: "#C8B598",
      metrics: [
        { label: "On Time", value: "98%" },
        { label: "Leave Bal.", value: "12d" },
      ],
      nav: ["Today", "Team", "Leaves", "Account"],
      rows: [
        { title: "Check-in Verified", tag: "09:02 AM", status: "Active" },
        { title: "Timesheet Week 48", tag: "Submitted", status: "Approved" },
      ],
    },
  },
]

export const ENGINEERING_PILLARS = [
  {
    code: "01",
    id: "interface",
    title: "Interface & Motion Systems",
    summary:
      "Modular React, Next.js, and React Native architectures paired with calm typographic hierarchy, tactile Framer Motion transitions, and Three.js spatial storytelling.",
    tags: ["React.js", "Next.js", "React Native", "Framer Motion", "Three.js", "GSAP"],
  },
  {
    code: "02",
    id: "state",
    title: "State, Logic & Type Safety",
    summary:
      "Predictable state boundaries, strict TypeScript contracts, reusable hooks, and crisp separation between visual presentation and domain logic.",
    tags: ["TypeScript", "JavaScript", "State Architecture", "Custom Hooks"],
  },
  {
    code: "03",
    id: "data",
    title: "API & Data Integration",
    summary:
      "Resilient RESTful API integration, thoughtful loading and recovery states, and relational/cloud persistence across web and mobile applications.",
    tags: ["REST APIs", "Node.js", "PostgreSQL", "Supabase", "Cross-Platform"],
  },
  {
    code: "04",
    id: "production",
    title: "Security & Production Readiness",
    summary:
      "Token and session lifecycle control, rigorous validation, bundle splitting, reduced-motion accessibility, and reliable release workflows.",
    tags: ["Auth & Sessions", "Validation", "Code Splitting", "Git", "Deployment"],
  },
] as const

export const WORKFLOW_PHASES = [
  { step: "01", title: "Discovery", detail: "Align on user needs, scope, and technical constraints." },
  { step: "02", title: "Architecture", detail: "Define modular routes, components, and state boundaries." },
  { step: "03", title: "Craft", detail: "Build accessible, responsive UI with refined motion." },
  { step: "04", title: "Integration", detail: "Connect APIs, authentication, and cloud storage." },
  { step: "05", title: "Refinement", detail: "Audit performance, security, and edge-case flows." },
  { step: "06", title: "Release", detail: "Verify across devices, ship cleanly, and iterate." },
] as const

export const EXPERIENCES = [
  {
    role: "Senior Software Engineer",
    period: "Nov 2025 — Present",
    summary:
      "Leading frontend architecture and cross-platform mobile delivery for enterprise products across web and React Native stacks, guiding UI craft and reliability.",
  },
  {
    role: "Associate Software Engineer",
    period: "Jul 2025 — Nov 2025",
    summary:
      "Delivered cross-platform React Native applications, responsive Next.js interfaces, and resilient REST API integrations across diverse business domains.",
  },
] as const
