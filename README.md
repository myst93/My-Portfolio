<div align="center">

  # ⚡ Parth Oberai — Full-Stack Developer Portfolio

  <p align="center">
    <b>A modern, high-performance developer portfolio built with React 18, TypeScript, Vite, Tailwind CSS, and Framer Motion.</b>
  </p>

  <p align="center">
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18"></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"></a>
    <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"></a>
    <a href="https://www.framer.com/motion/"><img src="https://img.shields.io/badge/Framer_Motion-12.0-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion"></a>
  </p>

  ---

</div>

## 🌟 Overview

Welcome to my personal developer portfolio! Designed with a sleek **dark luxury aesthetic**, smooth typography, and micro-interactions, this web application highlights my full-stack software development projects, technical skills, industry experience, and direct resume access.

- **GitHub Repository**: [myst93/My-Portfolio](https://github.com/myst93/My-Portfolio)
- **Live Demo**: [parth3d.com]([https://leetcode.com/parthoberai/](https://my-portfolio-kappa-eight-zivvomfq1u.vercel.app/)) 

---

## ✨ Key Features

- **🎨 Modern Dark Aesthetic**: Custom-styled UI with high-contrast typography (`Kanit` font), glassmorphism, and sleek gradients.
- **💻 Interactive Skills Showcase**: Categorized technical competencies (*Languages, Frontend, Backend & APIs, Databases & Cloud, Tools & Practices*) with quick filter pills.
- **📄 Instant Resume Access**: Reusable `<ResumeButton />` component linking directly to Google Drive / PDF downloads across the Hero, About, Skills, and Contact sections.
- **🎴 Stacked Project Cards**: Smooth scroll-linked scaling animations using Framer Motion (`useScroll`, `useTransform`).
- **🧲 Magnetic UI Interactions**: Physics-based magnetic hover effects (`Magnet.tsx`) for interactive element engagement.
- **📱 Fully Responsive**: Flawlessly optimized across mobile, tablet, and ultra-wide displays.
- **⚡ Blazing Fast**: Powered by Vite for instant HMR and optimized production bundling under 100KB gzipped.

---

## 🛠️ Tech Stack

| Domain | Technologies Used |
| :--- | :--- |
| **Frontend Core** | React 18, TypeScript, HTML5 |
| **Styling & Design** | Tailwind CSS, PostCSS, Vanilla CSS |
| **Animations** | Framer Motion (Scroll animations, physics interactions, layout transitions) |
| **Icons & Media** | Lucide React, Custom SVG Brand Components (LeetCode, GitHub, LinkedIn) |
| **Build Tooling** | Vite, TypeScript Compiler (`tsc`), Autoprefixer |

---

## 📁 Directory Structure

```text
parth-portfolio/
├── public/                  # Static assets & project preview images
│   ├── ppimage.png          # Hero portrait image
│   └── P1-1.png ...         # Project screenshot previews
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── AnimatedText.tsx # Character-by-character reveal animation
│   │   ├── ContactButton.tsx# Gradient contact button with smooth scrolling
│   │   ├── FadeIn.tsx       # Scroll-triggered entrance animations
│   │   ├── Magnet.tsx       # Magnetic hover effect wrapper
│   │   └── ResumeButton.tsx # Configurable resume download component
│   ├── data/                # Data files for easy content updates
│   │   ├── experience.ts    # Internship & work experience timeline
│   │   ├── projects.ts      # Projects & full-stack services list
│   │   └── skills.ts        # Skills matrix & RESUME_URL configuration
│   ├── sections/            # Portfolio page sections
│   │   ├── HeroSection.tsx  # Landing view with navigation & portrait
│   │   ├── AboutSection.tsx # Bio summary & key background
│   │   ├── SkillsSection.tsx# Categorized skills matrix with filter pills
│   │   ├── ExperienceSection.tsx # Work experience timeline
│   │   ├── ServicesSection.tsx  # Full-stack developer offerings
│   │   ├── ProjectsSection.tsx  # Stacked interactive project showcase
│   │   └── ContactSection.tsx   # Contact form, email link & social handles
│   ├── App.tsx              # Main layout container
│   ├── main.tsx             # React DOM entrypoint
│   └── index.css            # Global CSS, Tailwind directives & custom scroll
├── package.json             # Project dependencies & scripts
├── vite.config.ts           # Vite configuration
└── README.md                # Project documentation
```

---

## 🚀 Getting Started

Follow these instructions to run the portfolio locally on your machine.

### Prerequisites

Ensure you have **Node.js** (v18.0.0 or higher) and **npm** installed:
```bash
node -v
npm -v
```

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/myst93/My-Portfolio.git
   cd My-Portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

---

## ⚙️ Customization Guide

### Updating Your Resume Link
Open [`src/data/skills.ts`](file:///home/oberai/Projects/portfolio/parth-portfolio/src/data/skills.ts) and edit `RESUME_URL`:
```typescript
export const RESUME_URL = 'https://drive.google.com/file/d/YOUR_FILE_ID/view?usp=sharing';
```

### Modifying Projects & Services
Open [`src/data/projects.ts`](file:///home/oberai/Projects/portfolio/parth-portfolio/src/data/projects.ts) to update project details, images, or service offerings.

### Editing Technical Skills
Open [`src/data/skills.ts`](file:///home/oberai/Projects/portfolio/parth-portfolio/src/data/skills.ts) to add or edit skills under each category.

---

## 📜 Build & Deployment

To generate a production-ready build:

```bash
npm run build
```

Preview the production build locally:
```bash
npm run preview
```

---

## 📬 Contact & Connect

- **Email**: [parthoberai93@gmail.com](mailto:parthoberai93@gmail.com)
- **LeetCode**: [leetcode.com/parthoberai](https://leetcode.com/parthoberai/)
- **LinkedIn**: [linkedin.com/in/parthoberai](https://linkedin.com)
- **GitHub**: [github.com/myst93](https://github.com/myst93)

---

<div align="center">
  <sub>Built with care & code by <b>Parth Oberai</b>.</sub>
</div>
