# SMART RECYCLE — AI & IoT Smart Recycling & Incentive System

A digital landing page for the **AI and IoT Based Smart Recycling and Incentive System**, engineered with Next.js App Router, TypeScript, Tailwind CSS, and Motion for React (Framer Motion).

---

## 🌟 Overview

The platform is designed to make recycling smarter and more engaging through:
- **Smart Waste Recognition**: Real-time multi-class identification (plastic, metal, paper, general waste).
- **IoT Smart Bin Telemetry**: Continuous ultrasonic depth and fill-capacity monitoring.
- **Precision Weight Measurement**: Calibrated mass logging for authentic deposits.
- **Incentive Protocol**: Proportional reward points credited to users for sustainable actions.
- **Administrative Oversight**: Intelligent aggregated analytics for logistics and route optimization.

---

## 🎨 Visual Identity

- **Foundation**: Black (`#0A0A0A` / `#111111`) and Crisp White (`#FFFFFF`)
- **Accent**: Environmental Vivid Green (`#22C55E`)
- **Motion**: Staggered text reveals, interactive hardware simulators, connected step workflows, and bento-grid layouts with full `prefers-reduced-motion` compliance.

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (tested on Node.js 20+ and 24+)
- npm, yarn, or pnpm

### Installation

```bash
npm install
```

### Development Mode

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

---

## 🏗️ Project Architecture

```
├── app/
│   ├── globals.css          # Design system variables, grid patterns, reduced-motion rules
│   ├── layout.tsx           # Global typography, international SEO metadata, and viewport config
│   └── page.tsx             # Modular landing page assembly
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Sticky glassmorphism nav with mobile drawer & dashboard CTA
│   │   └── Footer.tsx       # Minimalist brand footer with back-to-top interaction
│   └── landing/
│       ├── Hero.tsx         # Full-viewport hero with 3D-styled smart bin simulation console
│       ├── About.tsx        # Asymmetrical editorial layout with interactive capability pillars
│       ├── Problem.tsx      # High-contrast 4-challenge editorial matrix
│       ├── HowItWorks.tsx   # Connected 4-step recycling journey with live step simulators
│       ├── Features.tsx     # 6-card asymmetrical bento grid with custom visual details
│       ├── Impact.tsx       # Full-width emotional sustainability highlight
│       └── FinalCTA.tsx     # Oversized closing call-to-action
├── lib/
│   ├── routes.ts            # Centralized route registry (/dashboard, /login, anchors)
│   └── utils.ts             # Tailwind class merging utility
├── tailwind.config.ts       # Custom palette, typography, and animation tokens
└── tsconfig.json            # Strict TypeScript configuration
```

---

## 🔌 Future Dashboard & Backend Integration

The landing page is designed to remain independent while ready for future backend services:
- **Central Route Registry**: In `lib/routes.ts`, all "Recycle Studio" buttons target `/dashboard`.
- **Database Ready**: Reserved for future Supabase with PostgreSQL connection.
- **Hardware Integration**: ESP32 REST/WebSocket telemetry payload schemas aligned with front-end mockups.
- **Authentication**: Reserved route `/login` for user and administrator access.

