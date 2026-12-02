import type { ProfileData, Project, Position, SkillCategory } from '../types/portfolio';
import flumenxLogo from '../assets/flumenx-logo.png';
import trackpiLogo from '../assets/trackpi-logo.png';

export const profileData: ProfileData = {
  name: "Najil Rahman P M",
  title: "IT Team Lead & Senior Full-Stack Developer",
  company: "FlumenX",
  location: "Kozhikode (Calicut) & Thiruvananthapuram, Kerala, India",
  availability: "Senior Full-Stack Web Developer in Kozhikode, Kerala • IT Team Lead @ FlumenX",
  email: "najilrahmanpm@gmail.com",
  phone: "+91 9048649412",
  github: "https://github.com/NajilRahman",
  linkedin: "https://linkedin.com/in/najilrahmanpm",
  whatsapp: "https://wa.me/919048649412",
  bio: [
    "I am Najil Rahman P M, a Senior Full-Stack Web Developer from Kozhikode (Calicut), Kerala, India, and IT Team Lead at FlumenX in Thiruvananthapuram—leading a 3–5 member engineering team across Next.js, React Native, MERN stack, AI systems, and Linux VPS infrastructure.",
    "At FlumenX, I direct architecture, task allocation, hosting, and production launches across 7+ live platforms—including the Masters & Solar Expo Event System (20,000+ attendees scanned on-site across 3 days with 15+ entry staff), FlumenX Employee Portal (ERP & Double-Entry Accounting), FLOXA Universe, Susrutha Healthcare CMS, and Devi Motors.",
    "Across Kozhikode, Thiruvananthapuram, and pan-India projects at FlumenX, Luvid Technologies, Track Pi, and Luminar Technolab, I have scaled statutory payroll for 150,000+ employees, engineered WebAuthn zero-trust security, and driven Technical SEO, AEO, and GEO visibility."
  ],
  metrics: [
    { label: "Employees Payroll Scale", value: "150K+", detail: "Monthly statutory PF/ESI/OT computation engine at Luvid Technologies" },
    { label: "Solar Expo Live Scans", value: "20K+", detail: "3-day on-site QR entry & 15+ staff coordination at FlumenX" },
    { label: "Live FlumenX Platforms", value: "7+", detail: "Enterprise ERP, SaaS, healthcare & client systems hosted on Linux VPS" },
    { label: "Throughput & Code Reuse", value: "+65%", detail: "Worker-cluster throughput gain & 40% less duplicate logic" }
  ],
  education: {
    degree: "Bachelor of Science (B.Sc.)",
    field: "Computer Science",
    institution: "University of Calicut",
    location: "Calicut, Kerala, India",
    period: "2021 – 2024"
  }
};

export const projectsData: Project[] = [
  {
    id: "masters-expo",
    name: "Masters Expo & Solar Expo — Live Event Management System",
    company: "FlumenX",
    category: "enterprise",
    tagline: "20,000+ Attendees Scanned Across 3 Days · 15+ Entry Staff Coordinated On-Site",
    description: "End-to-end event registration, QR badge generation, and real-time Campaign Command Center powering FlumenX's Masters Expo and the 3-day Solar Expo. Built with the MERN + Next.js stack (Next.js 14, React, Express.js, Node.js, MongoDB, TypeScript, Socket.IO, QR Code & PDF pipelines). Stayed on-site throughout all 3 days of the Solar Expo to run live entry software operations and coordinate 15+ event staff.",
    technologies: ["Next.js 14", "React", "Express.js", "Node.js", "MongoDB", "TypeScript", "Socket.IO", "QR Code", "PDFKit", "Linux VPS"],
    impact: "Scanned and managed 20,000+ live expo attendees across 3 days with instant QR badge generation while coordinating software reliability and 15+ entry gate staff.",
    architecturePoints: [
      "3-day on-site software command and coordination of 15+ entry checkpoint staff scanning 20,000+ visitors",
      "MERN + Next.js visitor/exhibitor registration and instant QR badge & PDF generation pipeline",
      "Real-time Socket.IO Campaign Command Center with RBAC guards, Zustand state, and KPI tracking"
    ],
    iconName: "LayoutDashboard",
    imageUrl: "/images/masters_expo.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: true,
    stats: [
      { label: "Attendees Scanned", value: "20,000+" },
      { label: "On-Site Ops", value: "3 Days · 15+ Staff" }
    ]
  },
  {
    id: "flumenx-employee-portal",
    name: "FlumenX Employee Portal (ERP, HRMS & Double-Entry Accounting)",
    company: "FlumenX",
    category: "enterprise",
    tagline: "Unified ERP, Formula Payroll, Double-Entry Accounting & Live Field Tracking",
    description: "Production internal operating platform engineered at FlumenX combining a full double-entry accounting engine (chart of accounts, journal entries, AP/AR, vendor payments, payroll accounting), formula-driven payroll and attendance computation, geofenced GPS field tracking with MapLibre GL and Turf.js, and real-time Socket.IO chat and WebRTC meetings.",
    technologies: ["Next.js", "TypeScript", "Express.js", "MongoDB", "Socket.IO", "MapLibre GL", "Turf.js", "PDFKit", "XLSX"],
    impact: "Unified FlumenX's internal HR, payroll, attendance, GPS field tracking, client deliverables, and double-entry financial accounting into a single RBAC-secured production portal.",
    architecturePoints: [
      "Double-entry accounting engine with automated journal posting, AP/AR ledgers, and payroll accounting sync",
      "Real-time Socket.IO services for WebRTC meetings, chat, and geofenced GPS field tracking via Turf.js & MapLibre GL",
      "Granular role- and scope-based permission resolvers, CSRF middleware, and automated PDF/Excel reporting"
    ],
    iconName: "LayoutDashboard",
    imageUrl: "/images/worksphere.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: true,
    stats: [
      { label: "Company", value: "FlumenX" },
      { label: "Scope", value: "ERP + Accounting" }
    ]
  },
  {
    id: "floxa-universe",
    name: "FLOXA Universe (Web, Mobile App & Gemini AI Platform)",
    company: "FlumenX",
    category: "saas",
    tagline: "Multi-Tenant Brand SaaS across Next.js, React Native Expo & Gemini AI",
    description: "Multi-platform brand identity and client collaboration suite engineered at FlumenX spanning a Next.js 16 / React 19 web portal, a Superadmin console, and a React Native (Expo) mobile application backed by Express.js, TypeScript, and MongoDB Replica Sets. Integrates Google Gemini AI workflows, WebSocket/WebRTC voice/video signaling, Razorpay payments, and automated PDFKit agreements.",
    technologies: ["Next.js 16", "React 19", "React Native (Expo)", "Express.js", "TypeScript", "MongoDB Replica Set", "Google Gemini AI", "WebRTC", "Razorpay", "PDFKit"],
    impact: "Delivered a unified cross-platform SaaS experience connecting clients, consultants, and superadmins with AI-assisted discovery, real-time support calls, and ACID-safe billing.",
    architecturePoints: [
      "Multi-model Google Gemini AI service with encrypted API key storage and timeout fallback resilience",
      "Cross-platform React Native (Expo) mobile app with secure token storage, push notifications, and WebRTC calls",
      "MongoDB Replica Set multi-document ACID transactions, Razorpay webhook verification, and portal CSRF guards"
    ],
    iconName: "Layers",
    imageUrl: "/images/sso_gateway.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: true,
    stats: [
      { label: "Company", value: "FlumenX" },
      { label: "Platforms", value: "Web + Expo Mobile" }
    ]
  },
  {
    id: "devi-motors",
    name: "Devi Motors — Automated GST Invoicing & Quotation Monorepo",
    company: "FlumenX",
    category: "fintech",
    tagline: "Monorepo Financial Billing, CGST/SGST/IGST Engine & Puppeteer PDF Suite",
    description: "Production invoice, quotation, and customer management monorepo built at FlumenX with Next.js 14, Express.js, TypeScript, MongoDB, and a shared calculation workspace. Automates pre-GST billing, intra-state CGST/SGST and inter-state IGST splits, concurrency-safe atomic $inc document numbering, and Puppeteer-rendered branded PDF generation.",
    technologies: ["Next.js 14", "Express.js", "TypeScript", "MongoDB", "Puppeteer", "Recharts", "Zod", "Tailwind CSS"],
    impact: "Replaced manual invoice and quotation preparation with a live, concurrency-safe GST billing workflow featuring real-time payment dashboards.",
    architecturePoints: [
      "Shared TypeScript workspace enforcing consistent CGST/SGST/IGST math and Indian currency word formatting",
      "Concurrency-safe MongoDB atomic $inc sequence counters for sequential financial-year invoice & quotation IDs",
      "Headless Puppeteer PDF rendering pipeline producing branded tax invoices and proposal quotations"
    ],
    iconName: "ShieldCheck",
    imageUrl: "/images/masters_expo.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: true,
    stats: [
      { label: "Company", value: "FlumenX" },
      { label: "Domain", value: "GST FinTech" }
    ]
  },
  {
    id: "welgate-lifestyle",
    name: "Welgate Lifestyle — Multi-Category E-Commerce & Grocery Platform",
    company: "FlumenX",
    category: "ecommerce",
    tagline: "Next.js Storefront, Express/TypeScript & Django Architecture with Live Tracking",
    description: "Full-stack e-commerce and grocery delivery platform engineered at FlumenX combining a Next.js storefront, Express.js/TypeScript APIs alongside Django 4.2 services, Firebase Admin auth sync, Razorpay checkout, Socket.IO real-time order tracking, pincode/distance delivery fee calculation, and PDFMake/ExcelJS reporting.",
    technologies: ["Next.js", "Express.js", "TypeScript", "Django", "MongoDB", "Razorpay", "Firebase Admin", "Socket.IO"],
    impact: "Powered live product, grocery, coupon, pincode serviceability, distance-based delivery pricing, and real-time order tracking workflows in production.",
    architecturePoints: [
      "Real-time Socket.IO order status tracking and dynamic serviceable-pincode / distance delivery fee calculation",
      "Razorpay payment workflows, coupon validation, cancellation requests, and automated PDF/Excel billing",
      "Firebase Admin user synchronization bridged across Node.js/TypeScript and Django service layers"
    ],
    iconName: "ShoppingBag",
    imageUrl: "/images/susrutha.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: true,
    stats: [
      { label: "Company", value: "FlumenX" },
      { label: "Domain", value: "E-Commerce" }
    ]
  },
  {
    id: "flumenx-helm",
    name: "FlumenX Helm — Executive Cockpit & Dynamic Team Portals",
    company: "FlumenX",
    category: "enterprise",
    tagline: "Executive Command Center with OAuth Integrations & AI Morning Briefs",
    description: "Private full-stack executive operating system built with Next.js 14 App Router, TypeScript, MongoDB, and Tailwind CSS. Features zero-login `/portal/[slug]` team portals, real-time approval queues, AES-256 encrypted browser-configured Google Workspace & Microsoft 365 OAuth integrations, and Gemini/Claude AI executive briefs.",
    technologies: ["Next.js 14", "TypeScript", "MongoDB", "JWT", "AES-256 Encryption", "Google/Microsoft OAuth", "Gemini / Claude AI", "PM2", "Nginx"],
    impact: "Centralized executive approvals, team tasks, financial alerts, and multi-provider mail/calendar OAuth integrations into a unified command cockpit.",
    architecturePoints: [
      "AES-256 encrypted storage in MongoDB for Google Workspace, Microsoft 365 OAuth, and AI provider keys",
      "Dynamic slug-based team micro-portals with granular permissions and real-time approval triage",
      "Configured for Ubuntu Linux VPS deployment with PM2 cluster mode, Nginx reverse proxy, and Let's Encrypt SSL"
    ],
    iconName: "Server",
    imageUrl: "/images/masters_expo.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: false,
    stats: [
      { label: "Company", value: "FlumenX" },
      { label: "Security", value: "AES-256 + OAuth" }
    ]
  },
  {
    id: "flumenx-vibe-world",
    name: "FlumenX Vibe World — 3D Multiplayer Virtual Office",
    company: "FlumenX",
    category: "saas",
    tagline: "Real-Time 3D Collaboration Space with Colyseus, Rapier Physics & LiveKit",
    description: "Interactive 3D virtual office engineered with React Three Fiber, Three.js, and Rapier 3D physics on the client, paired with a Fastify + Colyseus WebSocket multiplayer state server, MongoDB, and LiveKit WebRTC spatial audio/video rooms.",
    technologies: ["React", "Three.js", "React Three Fiber", "Rapier Physics", "Fastify", "Colyseus", "LiveKit WebRTC", "Zustand", "MongoDB"],
    impact: "Built a low-latency multiplayer 3D office prototype enabling real-time avatar movement, physics collisions, and LiveKit voice/video collaboration.",
    architecturePoints: [
      "Fastify + Colyseus room state synchronization with shared TypeScript schema contracts",
      "React Three Fiber 3D scene rendering with Rapier physics engine and Meshoptimizer asset compression",
      "LiveKit Server & Client SDK integration for real-time WebRTC audio/video rooms"
    ],
    iconName: "Users",
    imageUrl: "/images/sso_gateway.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: false,
    stats: [
      { label: "Company", value: "FlumenX" },
      { label: "Engine", value: "R3F + Colyseus" }
    ]
  },
  {
    id: "sass-ecommerce",
    name: "Multi-Tenant SaaS E-Commerce Platform",
    company: "Personal SaaS Project",
    category: "ecommerce",
    tagline: "Multi-Tenant Storefront Engine & MongoDB Replica Set Pipeline",
    description: "Self-engineered multi-tenant SaaS e-commerce platform (`D:\\project ideas\\SaSS ECOMERCE`). Built with Next.js 14 App Router, Express, TypeScript, and MongoDB replica sets. Features dynamic tenant storefront routing, background image optimization pipelines (Sharp & Cloudinary), Zustand store state management, and Zod payload validation.",
    technologies: ["Next.js 14", "Express.js", "TypeScript", "MongoDB Replica Set", "Zustand", "Sharp", "Cloudinary", "Zod", "Tailwind CSS"],
    impact: "Constructed an end-to-end multi-tenant e-commerce platform supporting dynamic subdomains, custom tenant themes, and atomic transactional orders.",
    architecturePoints: [
      "MongoDB replica set transaction engine ensuring zero inventory oversell during high-volume checkout",
      "Sharp & Cloudinary background worker for instant image compression & CDN delivery",
      "Zustand lightweight state store managing dynamic cart, multi-step checkout & tenant session states"
    ],
    iconName: "ShoppingBag",
    imageUrl: "/images/crm.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: true,
    stats: [
      { label: "Owner", value: "Self-Engineered SaaS" },
      { label: "Stack", value: "Next.js 14 + Monorepo" }
    ]
  },
  {
    id: "worksphere-payroll",
    name: "WorkSphere Statutory Payroll & HRMS Engine",
    company: "Luvid Technologies",
    category: "enterprise",
    tagline: "Multi-Tenant Statutory Payroll Processor & Go Microservice (150K+ Employees)",
    description: "High-volume statutory payroll calculation engine, shift management, and workforce compliance processing platform built at Luvid Technologies (`D:\\luvidtechnologies\\projects\\worksphere-*`). Powered by a multi-threaded Go calculation microservice (`salary-processor-go`), CPU-aware Node.js worker clusters, and AG-Grid data tables for instant calculation of PF, ESI, overtime, vouchers, and statutory tax rules.",
    technologies: ["Node.js", "Go", "Express.js", "TypeScript", "React", "Redux Toolkit", "AG-Grid", "MongoDB", "Redis"],
    impact: "Processed compliant monthly statutory payroll for 150,000+ employees with zero calculation failures. Boosted request throughput by 65%.",
    architecturePoints: [
      "Dedicated multi-threaded Go statutory calculation microservice (`salary-processor-go`) integration",
      "Node.js cluster worker distribution across multi-core CPU server instances",
      "AG-Grid Enterprise integration handling 100,000+ employee records with real-time editing"
    ],
    iconName: "Server",
    imageUrl: "/images/worksphere.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: true,
    stats: [
      { label: "Company", value: "Luvid Technologies" },
      { label: "Scale", value: "150,000+ Employees" },
      { label: "Throughput", value: "+65% Efficiency" }
    ]
  },
  {
    id: "ecosystem-suite",
    name: "Ecosystem Suite (Auth, CRM & Flow E-Commerce)",
    company: "Luvid Technologies",
    category: "saas",
    tagline: "Orchestrated Multi-Service Suite (Auth Gateway, CRM & Flow E-Commerce)",
    description: "Unified enterprise microservice platform engineered at Luvid Technologies (`D:\\luvidtechnologies\\projects\\ecosystem-suite`). Integrates centralized OAuth2/SSO identity provider (`auth-api`/`auth-ui`), omnichannel CRM (`crm-api`/`crm-ui`), and the Flow E-Commerce & PDF reporting engine (`flow-api`/`flow-ui`) running concurrently with zero-trust session handoffs.",
    technologies: ["Node.js", "Express.js 5", "TypeScript", "React", "Next.js", "PDFKit", "Zod", "MongoDB", "Redis", "Concurrently"],
    impact: "Unified multi-domain corporate workflows into a single orchestrated ecosystem powered by shared zero-trust auth and automated PDF/XLSX export pipelines.",
    architecturePoints: [
      "Concurrently-orchestrated microservices stack spanning Auth, CRM, and Flow E-Commerce",
      "Automated PDFKit invoice generation and Excel (XLSX) financial reporting pipelines",
      "Shared zero-trust authentication handoffs across subdomains with HTTP-only tokens"
    ],
    iconName: "LayoutDashboard",
    imageUrl: "/images/erp.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: true,
    stats: [
      { label: "Company", value: "Luvid Technologies" },
      { label: "Architecture", value: "Microservices Suite" }
    ]
  },
  {
    id: "samay-scheduling",
    name: "Samay Smart Shift Scheduling & Timekeeping PWA",
    company: "Luvid Technologies",
    category: "enterprise",
    tagline: "Next.js 15 PWA Shift Roster & Automated Timecard Export Engine",
    description: "Enterprise workforce shift allocation, leave approval, and attendance calculation PWA built at Luvid Technologies (`D:\\luvidtechnologies\\projects\\samay-*`). Engineered with Next.js 15, React 19, Radix UI, and AG-Grid Enterprise. Features client-side html2canvas & jsPDF pipelines for dynamic payslip and timecard generation.",
    technologies: ["Next.js 15", "React 19", "Express.js 5", "TypeScript", "PWA", "Radix UI", "AG-Grid", "jsPDF", "MongoDB"],
    impact: "Automated daily time tracking, rotational shift roster allocations, and instant PDF report exports for enterprise operations teams.",
    architecturePoints: [
      "Next.js 15 Progressive Web App (PWA) with offline caching & installable mobile shell",
      "jsPDF & html2canvas client-side reporting pipeline for dynamic timecard generation",
      "AG-Grid Enterprise & Radix UI data tables handling thousands of timekeeping logs"
    ],
    iconName: "Clock",
    imageUrl: "/images/attendance.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: true,
    stats: [
      { label: "Company", value: "Luvid Technologies" },
      { label: "Stack", value: "Next.js 15 + PWA" }
    ]
  },
  {
    id: "sso-identity-gateway",
    name: "Centralized Zero-Trust SSO & Identity Gateway",
    company: "Luvid Technologies",
    category: "security",
    tagline: "OAuth2 / FIDO2 WebAuthn Passwordless Identity Provider & Token Handoff Gateway",
    description: "Centralized single sign-on (SSO) authentication gateway and zero-trust identity provider engineered at Luvid Technologies (`D:\\luvidtechnologies\\projects\\SSO`). Manages secure cross-domain JWT code exchanges, FIDO2 WebAuthn passkey authentication, SameSite HttpOnly cookie protection, and sliding-window rate limiting.",
    technologies: ["Node.js", "Express.js", "TypeScript", "WebAuthn", "MongoDB", "JWT", "Redis", "Helmet"],
    impact: "Secured enterprise microservices against session hijacking, credential sniffing, and brute-force vectors with token hand-offs.",
    architecturePoints: [
      "FIDO2 WebAuthn passkey biometric authentication flow",
      "Encrypted HTTP-only SameSite cookie token exchange flow across domain boundaries",
      "Leaky-bucket rate limiter defending against high-frequency brute-force attempts"
    ],
    iconName: "ShieldCheck",
    imageUrl: "/images/sso_gateway.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: true,
    stats: [
      { label: "Company", value: "Luvid Technologies" },
      { label: "Security Level", value: "Zero-Trust" }
    ]
  },
  {
    id: "enterprise-erp",
    name: "Arnoc Multi-Tenant ERP & Shared Controller Engine",
    company: "Luvid Technologies",
    category: "enterprise",
    tagline: "Multi-Tenant Core Operations, Procurement & Financial Accounting System",
    description: "Comprehensive multi-tenant ERP platform managing enterprise procurement, vendor invoicing, financial ledgers, and multi-department approval workflows engineered at Luvid Technologies (`D:\\luvidtechnologies\\projects\\ERP`). Features modular controller factories that eliminate duplicate business logic.",
    technologies: ["Node.js", "Express.js", "TypeScript", "MongoDB", "React", "Tailwind CSS", "Mongoose"],
    impact: "Unified company-wide operational accounting, procurement tracking, and inventory ledgers while cutting duplicate backend logic by 40%.",
    architecturePoints: [
      "Modular controller factory architecture reducing duplicate business logic by 40%",
      "Multi-tenant tenant isolation layer with DB connection pooling",
      "Real-time ledger audit trails with compound Mongoose indexes"
    ],
    iconName: "LayoutDashboard",
    imageUrl: "/images/erp.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: true,
    stats: [
      { label: "Company", value: "Luvid Technologies" },
      { label: "Code Reuse", value: "+40%" }
    ]
  },
  {
    id: "labourjet-fleet",
    name: "LabourJet On-Demand Field Worker Fleet System",
    company: "Luvid Technologies",
    category: "enterprise",
    tagline: "Real-Time Field Labor Dispatch & Duty Verification Platform",
    description: "On-demand labor deployment and field worker management system engineered at Luvid Technologies (`D:\\luvidtechnologies\\projects\\labourjet`). Features live Socket.IO push alerts for job allocation, Cloudinary image upload workflows, and Docker/Nginx production deployment.",
    technologies: ["Node.js", "Express.js", "MongoDB", "Socket.IO", "Cloudinary", "Docker", "Nginx", "React"],
    impact: "Digitized field labor dispatching and duty verification with real-time push alerts and automated worker allocation pipelines.",
    architecturePoints: [
      "Socket.IO real-time WebSocket dispatcher for sub-seconds job alerts",
      "Dockerized microservice containers behind Nginx reverse proxy",
      "Cloudinary automated image media optimization pipeline for ID verification"
    ],
    iconName: "Users",
    imageUrl: "/images/ats.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: true,
    stats: [
      { label: "Company", value: "Luvid Technologies" },
      { label: "Platform", value: "Real-Time Dispatch" }
    ]
  },
  {
    id: "superwell-healthcare",
    name: "SuperWell Enterprise Healthcare Platform",
    company: "Luvid Technologies",
    category: "healthcare",
    tagline: "Clinical Operations, FullCalendar Scheduler & Patient Portal",
    description: "Comprehensive healthcare and clinical administration platform built at Luvid Technologies (`D:\\luvidtechnologies\\projects\\superwell-*`). Features FullCalendar appointment scheduling, patient EMR history, AG-Grid patient records, and multi-department consultation management.",
    technologies: ["React 18", "Express.js", "TypeScript", "FullCalendar", "AG-Grid", "Redux Toolkit", "MongoDB"],
    impact: "Centralized patient appointment schedules, clinical history ledgers, and doctor consultation workflows into a unified hospital system.",
    architecturePoints: [
      "FullCalendar interactive appointment scheduler with concurrency lock middleware",
      "AG-Grid high-performance patient record tables handling complex medical data",
      "Redux Toolkit centralized state management for multi-department workflows"
    ],
    iconName: "Stethoscope",
    imageUrl: "/images/susrutha.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: false,
    stats: [
      { label: "Company", value: "Luvid Technologies" },
      { label: "Domain", value: "Clinical CMS" }
    ]
  },
  {
    id: "fintech-lendit",
    name: "LendIt FinTech Microfinance & Credit Engine",
    company: "Luvid Technologies",
    category: "fintech",
    tagline: "Automated Credit Scoring, EMI Disbursement & Micro-Lending Portal",
    description: "FinTech lending operations platform engineered at Luvid Technologies (`D:\\luvidtechnologies\\projects\\lendit-api`). Manages applicant credit scoring, automated loan approval matrices, EMI repayment schedules, and interest calculation pipelines.",
    technologies: ["Node.js", "Express.js", "TypeScript", "MongoDB", "Redis", "Zod"],
    impact: "Automated micro-loan verification, interest processing, and disbursement schedules with zero calculation discrepancies.",
    architecturePoints: [
      "Compound interest & EMI calculation engine with transactional database locks",
      "Automated loan repayment schedule generator with Redis job queues",
      "Strict Zod schema validation for all financial payloads"
    ],
    iconName: "ShieldCheck",
    imageUrl: "/images/fintech.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: false,
    stats: [
      { label: "Company", value: "Luvid Technologies" },
      { label: "Disbursement", value: "Automated EMI" }
    ]
  },
  {
    id: "stocksigo-inventory",
    name: "StocksIgo Multi-Warehouse Stock & Expiry Control",
    company: "Luvid Technologies",
    category: "enterprise",
    tagline: "Multi-Location Stock Movement Tracking & Batch Expiry Auditing Engine",
    description: "High-concurrency stock tracking and warehouse inventory management system built at Luvid Technologies (`D:\\luvidtechnologies\\projects\\stocksigo-api`). Handles SKU barcode scanning, inter-warehouse stock transfers, minimum stock alert triggers, and batch expiry tracking.",
    technologies: ["Node.js", "Express.js", "TypeScript", "MongoDB", "Redis", "BullMQ"],
    impact: "Eliminated inventory stock-out incidents and automated batch expiry notifications across multiple regional fulfillment centers.",
    architecturePoints: [
      "Atomic stock increment/decrement operations preventing race conditions",
      "Real-time stock threshold alert dispatcher via Redis BullMQ queues",
      "High-speed SKU lookup indexes for instant barcode scanning"
    ],
    iconName: "Server",
    imageUrl: "/images/inventory.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: false,
    stats: [
      { label: "Company", value: "Luvid Technologies" },
      { label: "Tracking", value: "Real-Time Barcode" }
    ]
  },
  {
    id: "omnichannel-crm",
    name: "Arnoc Omnichannel Lead CRM & Marketing Engine",
    company: "Luvid Technologies",
    category: "crm",
    tagline: "Automated Campaign Nurturing, Lead Scoring & Sales Funnel Analytics",
    description: "Customer Relationship Management (CRM) & marketing automation platform built at Luvid Technologies (`D:\\luvidtechnologies\\projects\\arnoc marketing`). Features automated lead capturing, pipeline staging, campaign tracking, and multi-channel notification dispatchers.",
    technologies: ["Node.js", "TypeScript", "React", "Express.js", "MongoDB", "Socket.IO"],
    impact: "Accelerated lead conversion rates and sales pipeline visibility with real-time lead score calculation engines.",
    architecturePoints: [
      "Automated lead scoring pipeline trigger based on customer interactions",
      "Socket.IO live push notifications for sales team assignment alerts",
      "Dynamic lead filter builder with MongoDB aggregation pipelines"
    ],
    iconName: "Users",
    imageUrl: "/images/crm.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: false,
    stats: [
      { label: "Company", value: "Luvid Technologies" },
      { label: "Pipeline", value: "Real-Time CRM" }
    ]
  },
  {
    id: "rentalflow-property",
    name: "RentalFlow Property & Lease Management System",
    company: "Luvid Technologies",
    category: "enterprise",
    tagline: "Smart Property Rental Management & Tenant Ledger System",
    description: "Real estate property rental & asset management engine built at Luvid Technologies (`D:\\luvidtechnologies\\projects\\rentalflow-app`). Manages tenant lease contracts, automated rent payment reminders, maintenance requests, and unit availability analytics.",
    technologies: ["Node.js", "Express.js", "React", "TypeScript", "MongoDB", "Tailwind CSS"],
    impact: "Automated tenant billing, lease expiry tracking, and property maintenance dispatches across residential and commercial units.",
    architecturePoints: [
      "Lease agreement ledger with automated payment due calculations",
      "Unit availability state machine with instant booking locks",
      "Maintenance ticket dispatch system with photo attachments"
    ],
    iconName: "LayoutDashboard",
    imageUrl: "/images/erp.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: false,
    stats: [
      { label: "Company", value: "Luvid Technologies" },
      { label: "Domain", value: "PropTech" }
    ]
  },
  {
    id: "susrutha",
    name: "Susrutha Hospital Platform — Healthcare CMS & Patient Portal",
    company: "FlumenX",
    category: "healthcare",
    tagline: "Multi-Branch Hospital Web Engine, NextAuth CMS & Production VPS Stack",
    description: "Enterprise hospital management platform and patient web portal engineered at FlumenX with Next.js 14, NextAuth, React Query, Express.js, TypeScript, and MongoDB. Features multi-branch OPD slot booking, doctor schedules, Swagger/OpenAPI docs, Winston logging, Sharp/FFmpeg media compression, and technical SEO/AEO/GEO.",
    technologies: ["Next.js 14", "NextAuth", "React Query", "Express.js", "TypeScript", "MongoDB", "Swagger", "Winston", "FFmpeg", "Sharp", "Linux VPS", "Nginx", "PM2"],
    impact: "Digitized multi-branch OPD appointments, Panchakarma therapy catalogs, and rich media CMS workflows with automated image/video compression hosted on Linux VPS.",
    architecturePoints: [
      "Hardened Express/TypeScript API with Swagger/OpenAPI docs, Winston logging, Helmet, and rate-limiting",
      "Automated Sharp image and FFmpeg video optimization pipelines alongside NextAuth & React Query CMS",
      "Hosted on Linux VPS with Nginx reverse proxy, PM2 process management, SSL/TLS, and SEO/AEO/GEO markup"
    ],
    iconName: "Stethoscope",
    imageUrl: "/images/susrutha.png",
    demoUrl: "#",
    sourceUrl: "https://github.com/NajilRahman",
    isPrivate: true,
    featured: true,
    stats: [
      { label: "Company", value: "FlumenX" },
      { label: "Status", value: "Live Production" }
    ]
  }
];

export const experienceData: Position[] = [
  {
    company: "FlumenX",
    role: "IT Team Lead & Senior Web Developer",
    location: "Thiruvananthapuram, Kerala, India",
    period: "Jul. 2026 – Present",
    isCurrent: true,
    logoBadge: "FLUMENX",
    logoUrl: flumenxLogo,
    summary: "Serving as IT Team Lead & Senior Web Developer, leading a 3–5 member engineering team across system architecture, task allocation, full-stack web & mobile development, SEO/AEO/GEO, and complete production Linux VPS hosting infrastructure.",
    highlights: [
      "Lead a 3–5 member engineering team across system architecture, sprint task allocation, code reviews, and end-to-end delivery of 7+ live production platforms including FlumenX Employee Portal, FLOXA Universe, Susrutha Healthcare CMS, Devi Motors, and Welgate Lifestyle.",
      "Built and operated the Masters Expo / Solar Expo event registration, QR badge, and command platform (Next.js, Express.js, MongoDB, TypeScript, Socket.IO), scanning and managing 20,000+ attendees live across 3 days while directing software operations and coordinating 15+ entry staff.",
      "Architected full-stack web, mobile, and AI-enabled applications using Next.js (14–16 App Router), React 19, React Native (Expo), Express.js, TypeScript, and MongoDB Replica Sets with Google Gemini AI, Razorpay, and WebRTC/Socket.IO integrations.",
      "Engineered core enterprise modules featuring double-entry accounting engines, formula-driven payroll processing, geofenced GPS field tracking, NextAuth/RBAC security guards, and automated Puppeteer/PDFKit document pipelines.",
      "Manage entire production Linux VPS hosting and deployments across Ubuntu servers, configuring Nginx reverse proxies, PM2 cluster process management, SSL/TLS certificates, Cloudflare DNS routing, and production MongoDB instances.",
      "Implemented technical SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) using JSON-LD structured data, dynamic sitemaps, robots.txt, llms.txt, Google Search Console, and Search Analytics while standardizing Swagger/OpenAPI, Winston, and Zod."
    ],
    skillsUsed: ["IT Team Leadership", "Next.js 14–16", "React Native (Expo)", "MERN Stack", "Express.js", "TypeScript", "MongoDB Replica Sets", "Google Gemini AI", "Socket.IO / WebRTC", "Linux VPS", "Nginx", "PM2", "SEO / AEO / GEO"]
  },
  {
    company: "Luvid Technologies",
    role: "Junior Software Engineer",
    location: "Kozhikode, Kerala, India",
    period: "Jan. 2025 – Jun. 2026",
    isCurrent: false,
    logoBadge: "LUVID",
    logoUrl: "https://www.luvid.in/assets/LUVID-LOGO-DoqVVSWo.png",
    summary: "Architected high-volume backend microservices, statutory compliance calculation engines for 150,000+ employees, zero-trust auth layers, and multi-tenant platforms.",
    highlights: [
      "Developed secure, modular RESTful APIs for a multi-tenant ERP and CRM platform using Express.js and TypeScript, reducing duplicate business logic by 40% through shared core engines.",
      "Implemented secure passkey (WebAuthn) passwordless authentication, attribute-based permissions (RBAC/ABAC guards), and an SSO Handoff gateway using JWT code exchange protocols to block session hijacking.",
      "Optimized backend process scalability for a core HRMS platform processing salaries for 150,000+ employees, implementing CPU-aware worker clustering to increase concurrent request throughput by 65%.",
      "Programmed statutory payroll calculations for PF, ESI, overtime, vouchers, and reimbursement heads while ensuring compliance with business rules and government regulations.",
      "Designed and optimized TypeScript-based backend services, MongoDB data models, aggregation pipelines, and Redis caching layers for payroll and employee management modules, reducing database load and improving response performance."
    ],
    skillsUsed: ["Node.js", "Express.js", "TypeScript", "MongoDB", "Redis", "WebAuthn", "RBAC/ABAC", "Socket.IO", "System Architecture"]
  },
  {
    company: "Track Pi",
    role: "MERN Stack Intern (3-Month Internship)",
    location: "Kozhikode, Kerala, India",
    period: "Oct. 2024 – Dec. 2024",
    isCurrent: false,
    logoBadge: "TRACK PI",
    logoUrl: trackpiLogo,
    summary: "Engineered Track Pi's in-house company website, administrative control panel, and core operational software systems using full-stack MERN architecture.",
    highlights: [
      "Built Track Pi's primary in-house website and administrative control panel featuring role-based access control and live data management tools.",
      "Constructed custom MERN (MongoDB, Express.js, React.js, Node.js) software systems with secure JWT authentication and real-time operational dashboards.",
      "Engineered responsive frontend interfaces and state management flows connected to modular Express RESTful backend microservices."
    ],
    skillsUsed: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs", "JavaScript", "Admin Panels", "Git"]
  },
  {
    company: "Luminar Technolab",
    role: "MERN Stack Intern",
    location: "Kozhikode, Kerala, India",
    period: "May 2024 – Dec. 2024",
    isCurrent: false,
    logoBadge: "LUMINAR",
    logoUrl: "https://www.luminartechnolab.com/static/assets/img/favicon.png",
    summary: "Developed and deployed full-stack MERN applications with secure authentication and custom REST APIs.",
    highlights: [
      "Developed and deployed full-stack MERN applications with secure authentication and custom REST APIs.",
      "Optimized MongoDB/MySQL queries and collaborated in Agile teams to deliver production-ready features."
    ],
    skillsUsed: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs", "MySQL", "Git"]
  }
];

export const skillCategoriesData: SkillCategory[] = [
  {
    id: "backend",
    title: "Backend Engineering & Core Systems",
    description: "Building scalable, high-throughput microservices and data pipelines",
    iconName: "Cpu",
    items: [
      { name: "Node.js", level: "Expert", usage: "Engineered multi-core worker clusters processing 150k+ payroll records", logoSlug: "nodedotjs" },
      { name: "Express.js", level: "Expert", usage: "Constructed modular REST APIs with shared controller factories", logoSlug: "express" },
      { name: "TypeScript", level: "Expert", usage: "Strict type safety across backend services & Zod runtime validation", logoSlug: "typescript" },
      { name: "JavaScript (ESNext)", level: "Expert", usage: "Asynchronous I/O, event loops, stream processing & buffers", logoSlug: "javascript" },
      { name: "REST APIs", level: "Expert", usage: "Clean API contract design with Swagger/OpenAPI documentation", logoSlug: "postman" },
      { name: "Socket.IO & WebRTC", level: "Advanced", usage: "Real-time chat, WebRTC video/voice signaling, and live GPS tracking", logoSlug: "socketdotio" },
      { name: "Fastify & node-cron", level: "Advanced", usage: "Low-overhead real-time servers & scheduled background automation jobs", logoSlug: "fastify" },
      { name: "Mongoose & Aggregation", level: "Expert", usage: "Complex multi-stage aggregation pipelines, Replica Sets & double-entry ledgers", logoSlug: "mongodb" },
      { name: "Swagger, Winston & Zod", level: "Expert", usage: "OpenAPI contract docs, structured logging, and strict runtime schema validation", logoSlug: "swagger" }
    ]
  },
  {
    id: "infrastructure",
    title: "Linux VPS Hosting & Cloud Infrastructure",
    description: "Production Linux server administration, Nginx, and cloud hosting",
    iconName: "Wrench",
    items: [
      { name: "Linux VPS Hosting", level: "Expert", usage: "Configuring Ubuntu server instances, firewall UFW rules & SSH hardening", logoSlug: "linux" },
      { name: "Nginx Reverse Proxy", level: "Expert", usage: "Setting up virtual hosts, SSL/TLS termination & load balancing", logoSlug: "nginx" },
      { name: "PM2 Cluster Manager", level: "Expert", usage: "Zero-downtime process reloads, cluster mode & log rotation", logoSlug: "pm2" },
      { name: "Domain & DNS Routing", level: "Expert", usage: "DNS A/CNAME record management, Cloudflare & SSL certificate renewals", logoSlug: "cloudflare" },
      { name: "Docker (Basic)", level: "Proficient", usage: "Containerized microservice environments & Compose scripts", logoSlug: "docker" },
      { name: "Swagger / Postman", level: "Expert", usage: "Interactive API testing suites & OpenAPI specification", logoSlug: "swagger" }
    ]
  },
  {
    id: "security",
    title: "Security, Auth & Identity Protocols",
    description: "Zero-trust session protection and authentication gateways",
    iconName: "Shield",
    items: [
      { name: "WebAuthn (Passkeys)", level: "Advanced", usage: "FIDO2 biometric passwordless authentication flows", logoSlug: "auth0" },
      { name: "JWT & NextAuth", level: "Expert", usage: "Encrypted token hand-offs, NextAuth sessions & HttpOnly cookie shields", logoSlug: "jsonwebtokens" },
      { name: "RBAC & ABAC Guards", level: "Expert", usage: "Attribute & role-based middleware guards for enterprise menus", logoSlug: "letsencrypt" },
      { name: "API Rate Limiting & CSRF", level: "Advanced", usage: "Sliding window rate limits, Helmet headers & CSRF verification middleware", logoSlug: "fastapi" },
      { name: "SSO Handoff Protocol", level: "Advanced", usage: "Cross-domain session delegation defeating session hijacking", logoSlug: "auth0" }
    ]
  },
  {
    id: "database",
    title: "Databases, Caching & Performance",
    description: "High-performance data storage, indexing, and memory optimization",
    iconName: "Terminal",
    items: [
      { name: "MongoDB", level: "Expert", usage: "Schema design, compound indexing, ACID Replica Set transactions", logoSlug: "mongodb" },
      { name: "Redis Cache & BullMQ", level: "Advanced", usage: "In-memory caching layer & async background queue processing", logoSlug: "redis" },
      { name: "PostgreSQL", level: "Proficient", usage: "Relational table schemas, foreign key constraints & SQL queries", logoSlug: "postgresql" },
      { name: "MySQL", level: "Proficient", usage: "Multi-table query optimization and index tuning", logoSlug: "mysql" },
      { name: "Database Indexing", level: "Advanced", usage: "Query plan analysis & compound index optimizations", logoSlug: "dbeaver" }
    ]
  },
  {
    id: "frontend",
    title: "Frontend, Mobile, AI & 3D Systems",
    description: "Cross-platform Next.js & React Native apps, AI integrations, and motion UI",
    iconName: "Layers",
    items: [
      { name: "React.js (18–19)", level: "Expert", usage: "Modern component architecture, React Query, Zustand & custom hooks", logoSlug: "react" },
      { name: "Next.js (14–16)", level: "Expert", usage: "App Router, Server Components, API proxies & production client portals", logoSlug: "nextdotjs" },
      { name: "React Native (Expo)", level: "Advanced", usage: "Cross-platform mobile apps with SecureStore, notifications & WebRTC calls", logoSlug: "expo" },
      { name: "Tailwind CSS v4", level: "Expert", usage: "Custom design token systems, glassmorphic utilities & responsive grids", logoSlug: "tailwindcss" },
      { name: "Three.js / R3F & GSAP", level: "Advanced", usage: "3D multiplayer scenes, kinetic scroll reveals & Framer Motion transitions", logoSlug: "threedotjs" },
      { name: "Google Gemini AI & Razorpay", level: "Advanced", usage: "Multi-model @google/genai pipelines, OpenRouter/Ollama & Razorpay webhooks", logoSlug: "googlegemini" }
    ]
  },
  {
    id: "seo",
    title: "SEO, AEO, GEO & Search Analytics",
    description: "Search visibility across Google Search, AI Answer Engines, and Generative Search",
    iconName: "Globe",
    items: [
      { name: "Technical SEO & Sitemaps", level: "Expert", usage: "Dynamic sitemap.xml, robots.txt, canonical metadata & Open Graph graphs", logoSlug: "googlesearchconsole" },
      { name: "AEO & GEO (llms.txt)", level: "Expert", usage: "JSON-LD Schema.org entities, llms.txt & AI crawler indexing for Gemini/ChatGPT", logoSlug: "openai" },
      { name: "Google Search Console & Analytics", level: "Expert", usage: "Indexing audits, search performance telemetry, CTR tuning & search analytics", logoSlug: "googleanalytics" }
    ]
  }
];

export const faqData: { question: string; answer: string }[] = [
  {
    question: "Who is Najil Rahman P M and where is he based?",
    answer: "Najil Rahman P M is a Senior Full-Stack Web Developer from Kozhikode (Calicut), Kerala, India, and currently serves as IT Team Lead & Senior Web Developer at FlumenX in Thiruvananthapuram. He previously engineered high-volume HRMS, ERP, and zero-trust SSO platforms at Luvid Technologies in Kozhikode."
  },
  {
    question: "What makes Najil Rahman stand out among web and full-stack developers in Kozhikode and Kerala?",
    answer: "He combines team leadership (3–5 developers) and full-stack product delivery (Next.js, React, React Native Expo, Node.js, Express, MongoDB, TypeScript) with proven production scale: statutory payroll for 150,000+ employees, live QR event operations for 20,000+ Solar Expo attendees, double-entry accounting ERPs, and production Linux VPS infrastructure (Ubuntu, Nginx, PM2, SSL/TLS)."
  },
  {
    question: "What did Najil Rahman deliver at the Masters Expo & Solar Expo?",
    answer: "At FlumenX, Najil built and operated the Masters Expo and Solar Expo registration and QR badge platform using Next.js and the MERN stack (MongoDB, Express.js, React, Node.js, Socket.IO). He managed on-site software operations across all 3 days of the Solar Expo and coordinated 15+ entry gate staff, scanning and managing over 20,000 attendees."
  },
  {
    question: "Does Najil Rahman also provide Technical SEO, AEO, GEO, and Google Search Console optimization?",
    answer: "Yes. Across production web applications in Kozhikode, Kerala, and India, Najil implements Technical SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) using JSON-LD Schema.org entities, dynamic XML sitemaps, robots.txt, llms.txt manifests, Google Search Console indexing, and Search Analytics."
  },
  {
    question: "How can businesses or recruiters in Kozhikode, Kerala, or India connect with Najil Rahman?",
    answer: "You can contact Najil directly by email at najilrahmanpm@gmail.com, phone/WhatsApp at +91 9048649412, LinkedIn (linkedin.com/in/najilrahmanpm), or via the contact form below for leadership roles, full-stack web/mobile systems, Linux VPS setup, or SEO/AEO/GEO work."
  }
];
