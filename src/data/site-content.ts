import {
  ClipboardCheck,
  Clock,
  Globe,
  Megaphone,
  Palette,
  Search,
  Server,
  Share2,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

export const BRAND = {
  name: "ProdWave",
  tagline: "Marketing & IT Solutions",
  logoUrl:
    "https://user51402.na.imgto.link/public/20261104/81c692018561d0d67ab47b64-whatsapp-image-2026-11-04-at-12-36-13-pm.avif",
  email: "queries.prodwave.lbpvtltd@gmail.com",
  whatsappUrl: "https://wa.me/",
  sisterBusinesses: [
    "ProdWave Marketing & IT Solutions",
    "LensBlaze Digital Creatives",
  ],
} as const

export interface NavLink {
  href: string
  label: string
}

export const NAV_LINKS: NavLink[] = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#work", label: "Our work" },
  { href: "#process", label: "Process" },
  { href: "#pricing", label: "Pricing" },
  { href: "#hr-services", label: "HR & Compliances" },
  { href: "#contact", label: "Contact" },
]

export interface LedgerTrack {
  id: string
  category: "marketing" | "web-it" | "hr"
  discipline: string
  scope: string
  cadence: string
  status: string
}

export interface ConsoleTabConfig {
  id: "all" | "marketing" | "web-it" | "hr"
  label: string
  metricLabel: string
  metricValue: string
  metricNote: string
  bars: { label: string; pct: number; active?: boolean }[]
}

export const HERO_CONSOLE_TABS: ConsoleTabConfig[] = [
  {
    id: "all",
    label: "All tracks",
    metricLabel: "Active delivery cadence",
    metricValue: "3 tracks",
    metricNote: "Marketing, web & IT, and in-house HR",
    bars: [
      { label: "W1", pct: 45 },
      { label: "W2", pct: 58 },
      { label: "W3", pct: 52 },
      { label: "W4", pct: 74 },
      { label: "W5", pct: 68 },
      { label: "W6", pct: 92, active: true },
    ],
  },
  {
    id: "marketing",
    label: "Marketing",
    metricLabel: "Monthly social & SEO output",
    metricValue: "12 posts/mo",
    metricNote: "Trial baseline · scalable to full ad campaigns",
    bars: [
      { label: "W1", pct: 50 },
      { label: "W2", pct: 62 },
      { label: "W3", pct: 70 },
      { label: "W4", pct: 66 },
      { label: "W5", pct: 80 },
      { label: "W6", pct: 96, active: true },
    ],
  },
  {
    id: "web-it",
    label: "Web & IT",
    metricLabel: "Proactive support coverage",
    metricValue: "24/7 SLA",
    metricNote: "Responsive web builds & troubleshooting",
    bars: [
      { label: "W1", pct: 78 },
      { label: "W2", pct: 82 },
      { label: "W3", pct: 80 },
      { label: "W4", pct: 88 },
      { label: "W5", pct: 90 },
      { label: "W6", pct: 100, active: true },
    ],
  },
  {
    id: "hr",
    label: "HR Ops",
    metricLabel: "Self-hosted statutory filings",
    metricValue: "100% in-house",
    metricNote: "Manual specialist audit on every milestone",
    bars: [
      { label: "W1", pct: 60 },
      { label: "W2", pct: 64 },
      { label: "W3", pct: 72 },
      { label: "W4", pct: 84 },
      { label: "W5", pct: 90 },
      { label: "W6", pct: 100, active: true },
    ],
  },
]

export const HERO_LEDGER_TRACKS: LedgerTrack[] = [
  {
    id: "01",
    category: "marketing",
    discipline: "Digital & Social Marketing",
    scope: "Campaign creatives, reels, and search visibility",
    cadence: "12 posts/mo",
    status: "Active",
  },
  {
    id: "02",
    category: "web-it",
    discipline: "Website & IT Operations",
    scope: "Responsive site build, hosting, and support",
    cadence: "24/7 SLA",
    status: "Monitored",
  },
  {
    id: "03",
    category: "hr",
    discipline: "In-House HR & Compliances",
    scope: "Self-hosted records, payroll, and statutory filings",
    cadence: "100% in-house",
    status: "On schedule",
  },
]

export const CONTACT_SCOPES = [
  "Digital Marketing & SEO",
  "Website & IT Support",
  "HR & Compliances",
  "Full Retainer",
] as const

export interface ServiceItem {
  code: string
  title: string
  description: string
  icon: LucideIcon
}

export const SERVICES: ServiceItem[] = [
  {
    code: "01",
    title: "Digital Marketing",
    description:
      "Promote your business online and connect with the audience that matters.",
    icon: Megaphone,
  },
  {
    code: "02",
    title: "Social Media Marketing",
    description:
      "Creative social media content and promotions to showcase your brand.",
    icon: Share2,
  },
  {
    code: "03",
    title: "SEO Services",
    description:
      "Improve your website's visibility and help people discover your business.",
    icon: Search,
  },
  {
    code: "04",
    title: "Website Design",
    description:
      "Modern, responsive websites that present your business clearly.",
    icon: Globe,
  },
  {
    code: "05",
    title: "Graphic Design",
    description:
      "Eye-catching creatives for social media, promotions, and business branding.",
    icon: Palette,
  },
  {
    code: "06",
    title: "IT Solutions",
    description:
      "Practical digital and technology solutions to support your business needs.",
    icon: Server,
  },
]

export interface AboutPillar {
  code: string
  title: string
  summary: string
}

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    code: "01",
    title: "Marketing",
    summary: "Promote your business and services",
  },
  {
    code: "02",
    title: "Creative",
    summary: "Build a consistent brand identity",
  },
  {
    code: "03",
    title: "Web & IT",
    summary: "Showcase & support your business",
  },
  {
    code: "04",
    title: "HR & Ops",
    summary: "Self-hosted & manually tracked",
  },
]

export interface ClientCollaboration {
  id: string
  name: string
  category: string
  overview: string
  tags: string[]
  logoSrc?: string
  logoAlt?: string
}

export const CLIENTS: ClientCollaboration[] = [
  {
    id: "01",
    name: "Torque Cafe",
    category: "DIGITAL MARKETING",
    overview:
      "Helping a modern cafe brand strengthen its digital presence through creative marketing strategies and engaging online experiences.",
    tags: [
      "Digital Marketing",
      "Social Media Marketing",
      "Brand Visibility",
    ],
  },
  {
    id: "02",
    name: "Propconnect",
    category: "SOFTWARE DEVELOPMENT",
    overview:
      "Building digital solutions designed to simplify property-related experiences through modern software and intuitive technology.",
    tags: [
      "Software Development",
      "Web Applications",
      "Digital Solutions",
    ],
  },
  {
    id: "03",
    name: "Pharmaconnect",
    category: "SOFTWARE DEVELOPMENT",
    overview:
      "Developing digital solutions focused on creating seamless, accessible, and efficient healthcare-related experiences.",
    tags: ["Software Development", "Web Development", "Digital Solutions"],
  },
]

export interface ProcessStep {
  num: string
  title: string
  description: string
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: "01",
    title: "Creative approach",
    description:
      "Fresh ideas and clean visuals that help your business make a strong impression.",
  },
  {
    num: "02",
    title: "Services in one place",
    description:
      "Marketing, design, website creation, HR compliances, and IT solutions under one roof.",
  },
  {
    num: "03",
    title: "Made for your brand",
    description:
      "Content and digital solutions shaped around your business identity.",
  },
  {
    num: "04",
    title: "Total digital dominance",
    description:
      "A unified approach to your online presence, combining high-converting websites with targeted digital marketing.",
  },
  {
    num: "05",
    title: "Always-on tech support",
    description:
      "24/7 service requests and proactive IT support so your business stays secure, fast, and online without interruption.",
  },
  {
    num: "06",
    title: "Scalable solutions",
    description:
      "Future-ready technology and agile marketing strategies built to grow alongside your business.",
  },
]

export interface WorkDeliverable {
  category: string
  title: string
  description: string
  deliverables: string[]
}

export const WORK_ITEMS: WorkDeliverable[] = [
  {
    category: "Marketing",
    title: "Social media creatives",
    description:
      "Promotional designs and content to present your business across social platforms.",
    deliverables: ["Campaign calendars", "Carousel & reel kits", "Ad creatives"],
  },
  {
    category: "Technology",
    title: "Website design",
    description:
      "Clean and responsive website layouts to introduce your brand and services.",
    deliverables: ["Responsive UI", "On-page SEO", "Production deployment"],
  },
  {
    category: "Business enablement",
    title: "Branding and promotional design",
    description:
      "Visual identity and marketing materials that help your business look consistent across every client touchpoint.",
    deliverables: ["Brand guidelines", "Brochures & decks", "Launch assets"],
  },
]

export interface PricingTier {
  id: string
  tier: string
  price: string
  period: string
  description: string
  features: string[]
  ctaLabel: string
  featured?: boolean
  badge?: string
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "classic",
    tier: "Classic Plan — Trial",
    price: "₹2,999",
    period: "all inc / 1 month",
    description:
      "Ideal for emerging businesses establishing a clean, credible online presence.",
    features: [
      "Social Media Management (Up to 12 posts/mo)",
      "Custom Brand & Promotional Creatives",
      "Foundational On-Page SEO Setup",
      "Dedicated Direct Team Support",
      "Monthly Performance Summary",
    ],
    ctaLabel: "Grab the best quote",
  },
  {
    id: "premium",
    tier: "Premium — Quarterly Plans",
    price: "₹4,999*",
    period: "onwards / quarterly",
    description:
      "Complete marketing, web presence, and priority IT support under one roof.",
    features: [
      "Full-Scale Social Media & Ad Campaigns",
      "Responsive Business Website Design & Maintenance",
      "Ongoing Local & Technical SEO",
      "24/7 Proactive IT Support & Troubleshooting",
      "Bi-Weekly Strategy & Milestone Check-ins",
    ],
    ctaLabel: "Get started",
    featured: true,
    badge: "Most popular",
  },
  {
    id: "elite",
    tier: "Elite — Yearly Plans",
    price: "Custom quote",
    period: "tailored / 12 months",
    description:
      "End-to-end digital marketing, custom IT infrastructure, and in-house HR compliances.",
    features: [
      "Bespoke Web Applications & IT Solutions",
      "Dedicated Self-Hosted HR & Compliance Management",
      "Manual Project & Statutory Milestone Tracking",
      "Multi-Channel Performance Marketing",
      "Priority SLA & Direct Leadership Access",
    ],
    ctaLabel: "Book a consultation",
  },
]

export const HR_BADGES = [
  "Self-Hosted Infrastructure",
  "100% In-House Team",
  "Manual Project Tracking",
  "On-Time Guarantee",
] as const

export interface HrCardItem {
  code: string
  title: string
  description: string
  icon: LucideIcon
}

export const HR_CARDS: HrCardItem[] = [
  {
    code: "01",
    title: "Self-Hosted & In-House HR",
    description:
      "All HR workflows, employee records, and operational tools are hosted and maintained internally by our team—ensuring strict data privacy, zero third-party leakage, and direct control.",
    icon: ShieldCheck,
  },
  {
    code: "02",
    title: "Manual Project & Milestone Tracking",
    description:
      "Instead of relying on blind automated alerts, our specialists manually log, audit, and track every HR project and filing stage by hand for complete accuracy.",
    icon: ClipboardCheck,
  },
  {
    code: "03",
    title: "On-Time Statutory Compliances",
    description:
      "From payroll registers and onboarding documentation to statutory filings and labor law compliances, our disciplined manual oversight ensures every deadline is met on schedule.",
    icon: Clock,
  },
]
