# FlowMarket - The Open Marketplace for Technical Workflows

FlowMarket is a modern, high-performance web frontend application designed for exploring, publishing, and automating technical workflows. It is built using **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.

---

## 📂 Folder Structure

The application features a production-ready component-based layout and modular directory design, utilizing path aliases (`@/`) to avoid deep nested imports.

```text
frontend/
├── public/                  # Static assets (avatars, icons, logos)
│   ├── favicon.svg
│   ├── sarah.png
│   ├── alex.png
│   ├── marcus.png
│   └── elena.png
├── src/
│   ├── assets/              # Dynamic asset files (logos, login background)
│   │   └── loginbackground.jpg # Custom wave authentication background
│   ├── components/          # Reusable UI component modules
│   │   ├── index.ts         # Master barrel export for all subfolders
│   │   ├── auth/            # Sign In and Sign Up components
│   │   │   ├── index.ts     # Barrel export for auth components
│   │   │   ├── Login.tsx    # Premium login card with social SSO buttons
│   │   │   └── Register.tsx # Registration layout with validation checklist
│   │   ├── common/          # Shared atomic components (e.g., cards, tags, buttons)
│   │   │   ├── index.ts     # Barrel export for common components
│   │   │   ├── Logo.tsx     # Animated SVG logo mark
│   │   │   └── WorkflowCard.tsx # n8n-style cursor spotlight card
│   │   ├── layout/          # Structural shell components
│   │   │   ├── index.ts     # Barrel export for layouts
│   │   │   ├── Header.tsx   # Premium navigation navbar
│   │   │   └── Footer.tsx   # Footer with status pill indicators
│   │   └── sections/        # Responsive page sections
│   │       ├── index.ts     # Barrel export for sections
│   │       ├── Hero.tsx               # Marketplace main banner and search area
│   │       ├── FeaturedWorkflows.tsx  # Grid of curated workflows
│   │       ├── Trending.tsx           # Weekly high-traction items
│   │       ├── PopularCategories.tsx  # Popular catalog shortcuts
│   │       ├── FeaturedCollections.tsx # Curated list of workflow collections
│   │       ├── TopCreators.tsx        # Top-performing creators list
│   │       ├── CreatorCTA.tsx         # Call to action to become a publisher
│   │       ├── WhyChoose.tsx          # Key value propositions for developers
│   │       ├── CreatorBenefits.tsx    # Specific monetization & reach highlights
│   │       ├── Testimonials.tsx       # Creator & engineering team quotes
│   │       ├── WorkflowPreview.tsx    # Live preview visualization demo
│   │       ├── CommunityImpact.tsx    # Powering automation count-up stats
│   │       └── Newsletter.tsx         # Modern email collection form
│   ├── constants/           # Global fixed application constants & mock data
│   │   ├── index.ts
│   │   └── mockData.ts      # Centrally managed, fully typed mock data
│   ├── hooks/               # Custom React hooks
│   │   └── useCountUp.ts    # Custom scroll-triggered number increment counter
│   ├── styles/              # Global stylesheets & typography configuration
│   │   ├── App.css
│   │   └── index.css        # Main Tailwind design tokens & custom keyframes
│   ├── types/               # TypeScript definitions, interfaces, and declarations
│   │   └── index.ts
│   ├── App.tsx              # Application layout root
│   └── main.tsx             # Application entry point
├── .env.example             # Local environmental configuration variables template
├── eslint.config.js         # ESLint configuration
├── package.json             # Project metadata, scripts, and dependencies
├── tsconfig.json            # Base TypeScript configuration
├── tsconfig.app.json        # Frontend application compiler options & path aliases
├── tsconfig.node.json       # Node environment TypeScript configuration
└── vite.config.ts           # Vite Bundler configurations & path resolvers
```

### Path Aliases
To maintain clean imports, path aliasing is configured. You can use the `@/` prefix to resolve imports relative to the `src` folder or import directly from the components barrel:
```tsx
// Deep directory imports via folder barrel files
import { Header, Footer } from '@/components/layout';
import { Login, Register } from '@/components/auth';

// Or unified component imports via the master barrel
import { Header, Footer, Login, Register, Hero } from '@/components';
import type { WorkflowCardProps } from '@/types';
```

---

## ⚡ Key Architecture & Design Highlights

### 1. Centralized Mock Data Configuration
All application state descriptions, testimonials, metrics, and workflows are decoupled from rendering code and centrally declared inside `src/constants/mockData.ts` to support clean modifications and future CMS/API integration.

### 2. Custom useCountUp Hook
Rather than reloading dependencies, the statistics block in `CommunityImpact.tsx` leverages a custom React hook `useCountUp` to smoothly animate count values upon layout entrance using `framer-motion`'s `useInView` triggers.

### 3. Cursor-Following Spotlight Effects
The cards in `WorkflowCard.tsx` employ a custom React pointer hook that tracks mouse position coordinates (`x`, `y`) in real-time. This controls a soft glowing spotlight background and a crisp 1px masked glowing radial border effect.

### 4. Dotted SVG Connected Grids
Features interactive connector lines and keyframe dash offsets (`.animate-dash`) that simulate execution flows running dynamically toward core nodes.

### 5. Premium Glassmorphic Authentication Flows
The Sign In and Sign Up views feature compact, highly rounded structures (`rounded-3xl` cards, `rounded-2xl` inputs/buttons), interactive floating geometric glass shapes, password toggles, caps-lock warning triggers, and custom fading background gradient masks.

---

## 🛠️ Getting Started & How to Run

Follow these instructions to configure and run FlowMarket locally on your development machine.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (version 18+ is recommended).

### 1. Installation
Navigate to the project directory and install the required dependencies:
```bash
npm install
```

### 2. Development Server
Start the local hot-reloading development server:
```bash
npm run dev
```
Once started, open [http://localhost:5173/](http://localhost:5173/) in your browser.

### 3. Production Build
Verify typings and build the optimized production assets:
```bash
npm run build
```
The compiled, minified output will be generated inside the `dist/` directory.

### 4. Local Preview
Preview the production build locally to inspect performance and output:
```bash
npm run preview
```

### 5. Linting
Run static analysis and ESLint code checks:
```bash
npm run lint
```
