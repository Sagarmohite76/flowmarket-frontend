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
│   ├── assets/              # Dynamic asset files
│   ├── components/          # Reusable UI component modules
│   │   ├── common/          # Shared atomic components (e.g., cards, tags, buttons)
│   │   │   ├── index.ts     # Barrel export for common components
│   │   │   └── WorkflowCard.tsx
│   │   ├── layout/          # Structural shell components (e.g., Header, Navigation, Footer)
│   │   │   ├── index.ts     # Barrel export for layouts
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   └── sections/        # High-level responsive page sections
│   │       ├── index.ts     # Barrel export for sections
│   │       ├── Hero.tsx               # Marketplace main banner and search area
│   │       ├── FeaturedWorkflows.tsx  # Grid of curated workflows
│   │       ├── Trending.tsx           # Weekly high-traction items
│   │       ├── PopularCategories.tsx  # Popular catalog shortcuts
│   │       ├── TopCreators.tsx        # Top-performing creators list
│   │       └── CreatorCTA.tsx         # Call to action to become a publisher
│   ├── styles/              # Global stylesheets & typography configuration
│   │   ├── App.css
│   │   └── index.css        # Main Tailwind design tokens & imports
│   ├── types/               # TypeScript definitions, interfaces, and declarations
│   │   └── index.ts
│   ├── App.tsx              # Application layout root
│   └── main.tsx             # Application entry point
├── eslint.config.js         # ESLint configuration
├── package.json             # Project metadata, scripts, and dependencies
├── tsconfig.json            # Base TypeScript configuration
├── tsconfig.app.json        # Frontend application compiler options & path aliases
├── tsconfig.node.json       # Node environment TypeScript configuration
└── vite.config.ts           # Vite Bundler configurations & path resolvers
```

### Path Aliases
To maintain clean imports, path aliasing is configured. You can use the `@/` prefix to resolve imports relative to the `src` folder:
```tsx
import { Header, Footer } from '@/components/layout';
import type { WorkflowCardProps } from '@/types';
```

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
