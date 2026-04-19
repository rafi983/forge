# FORGE — Premium Fitness & Training

![FORGE Next.js Template](public/next.svg) <!-- Replace with actual screenshot of the project if available -->

FORGE is a modern, high-performance, and responsive landing page for a premium fitness club, originally designed as an HTML/CSS/JS template and fully refactored into a **Next.js (App Router)** application using purely component-driven React architecture.

## 🚀 Features

- **Component-Driven Architecture:** Entirely modularized with separate React components for maintainability (`Hero`, `Navbar`, `Classes`, `Pricing`, etc.).
- **Smooth Interactive UI:** 
  - Dynamic, scroll-responsive Navbar
  - Custom CSS preloader
  - Monthly/Annual pricing interactive toggle
  - Autoplaying Testimonial carousel slider
- **Next.js Optimized:**
  - Uses `next/font/google` for optimized loading of **Outfit** and **Inter** fonts.
  - `next/image` ready for automated image optimization.
  - Generates static pages for fast load times.
- **Fully Responsive:** Adapts seamlessly across mobile, tablet, and desktop viewports using modern CSS.

## 🛠 Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Library:** [React](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** Custom CSS (Modularized standard from the original template)

## 📁 Project Structure

```text
forge/
├── app/
│   ├── globals.css      # Core global styles (holds design system vars and rules)
│   ├── layout.tsx       # Root layout containing fonts and metadata
│   └── page.tsx         # Main landing page rendering all components
├── components/          # Reusable UI sections
│   ├── Preloader.tsx
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Classes.tsx
│   ├── Trainers.tsx
│   ├── Pricing.tsx
│   ├── Testimonials.tsx
│   ├── CtaBanner.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── public/
│   └── images/          # Static assets (hero backgrounds, trainer photos, etc.)
└── package.json
```

## 💻 Getting Started

First, install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. The page will instantly auto-update as you edit the component files in the `components/` directory.

## 🎨 Customization

To edit the content of the site:
1. **Changing Text/Images:** Open the respective file in the `components/` directory (e.g., `components/Hero.tsx` to alter the main header).
2. **Modifying Styles:** Global theme variables, colors, typography, and core animations are managed inside `app/globals.css`. 
3. **Updating SEO:** Edit the `metadata` object exported from `app/layout.tsx`.

## 🌐 Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

For more detailed deployment steps, check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).
