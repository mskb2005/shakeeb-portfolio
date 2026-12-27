export type ProjectCategory = "all" | "web-ai" | "systems";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: "web-ai" | "systems";
  tech: string[];
  liveUrl?: string;
  githubUrl: string;
  image?: string;
  highlight: string;
  problem: string;
  solution: string[];
  outcomes: string[];
}

export const profile = {
  name: "Muhammad Shakeeb",
  handle: "@mskb2005",
  role: "Full-Stack & AI Developer",
  tagline:
    "Building AI-powered Next.js web apps and reliable C11 systems while studying Computer Science at the Open University of Sri Lanka.",
  location: "Sri Lanka",
  timezone: "Asia/Colombo",
  status: "Open to Software & AI Internships",
  email: "mgmshakeeb2005@gmail.com",
  github: "https://github.com/mskb2005",
  linkedin: "https://www.linkedin.com/in/mskb2005",
  avatar: "/images/shakeeb.jpg",
};

export const projects: Project[] = [
  {
    slug: "story-magic",
    title: "Story Magic",
    tagline:
      "Customizable AI storytelling web app for kids built with Next.js, Gemini API, and deployed on Vercel.",
    category: "web-ai",
    tech: ["Next.js", "TypeScript", "Gemini API", "Tailwind CSS", "Vercel"],
    liveUrl: "https://kids-story-app-nu.vercel.app",
    githubUrl: "https://github.com/mskb2005/kids-story-app",
    image: "/images/story-magic.png",
    highlight: "Live AI Web App",
    problem:
      "Parents and teachers often want personalized, age-safe bedtime stories tailored to a child's name and interests without paying for bloated subscription apps.",
    solution: [
      "Built a responsive Next.js App Router frontend where users pick characters, themes, and story length.",
      "Connected the Gemini API securely through a server-side route so API keys stay hidden in Vercel environment variables.",
      "Styled a clean, distraction-free reading layout that works smoothly on phones and laptops.",
    ],
    outcomes: [
      "Shipped live to production on Vercel with automatic GitHub deployments.",
      "Proved end-to-end AI integration from prompt design to production hosting.",
    ],
  },
  {
    slug: "easing-playground",
    title: "Easing Playground",
    tagline:
      "Interactive web playground for testing and comparing CSS animation easing curves and motion timing in real time.",
    category: "web-ai",
    tech: ["HTML", "CSS Animations", "JavaScript", "GitHub Pages"],
    liveUrl: "https://mskb2005.github.io/easing-playground/",
    githubUrl: "https://github.com/mskb2005/easing-playground",
    image: "/images/easing-playground.png",
    highlight: "Interactive Motion Tool",
    problem:
      "Reading raw cubic-bezier numbers makes it hard for frontend developers to feel how an animation will actually move on screen.",
    solution: [
      "Built an interactive browser playground to preview and compare easing curves side by side.",
      "Designed instant visual feedback so developers can test animation feel before writing CSS.",
      "Deployed publicly on GitHub Pages for zero-friction access.",
    ],
    outcomes: [
      "Live interactive developer tool hosted on GitHub Pages.",
      "Demonstrates strong UI motion fundamentals and interactive frontend engineering.",
    ],
  },
  {
    slug: "shakeeb-portfolio",
    title: "AI Developer Portfolio",
    tagline:
      "This site: a Dark Bento-Grid Next.js 16 portfolio with a live GitHub-synced Gemini AI assistant, Ctrl+K menu, and dynamic case studies.",
    category: "web-ai",
    tech: ["Next.js 16", "TypeScript", "Framer Motion", "Gemini API", "Vercel"],
    liveUrl: "https://shakeeb-portfolio-azure.vercel.app",
    githubUrl: "https://github.com/mskb2005/shakeeb-portfolio",
    image: "/images/portfolio-v2.png",
    highlight: "Live AI + GitHub Sync",
    problem:
      "Static HTML starter portfolios go stale fast and force recruiters to dig through multiple links just to learn what a developer actually built.",
    solution: [
      "Engineered a Next.js App Router Bento grid with cursor-spotlight cards, Framer Motion filters, and a Ctrl+K command palette.",
      "Built cached server routes (/api/github and /api/chat) so both the repo grid and the Gemini AI assistant stay synced with live GitHub repositories automatically.",
      "Pre-rendered dynamic /projects/[slug] case studies for instant page loads on Vercel.",
    ],
    outcomes: [
      "Auto-updates whenever repositories are added or removed on GitHub.",
      "Live production deployment on Vercel with multi-mode Gemini AI chat.",
    ],
  },
  {
    slug: "swynex-c11-suite",
    title: "SWYNEX ISO C11 Systems Suite",
    tagline:
      "Four modular C11 engineering repos covering invoice totals, persistent inventory records, input validation, and 27 passing automated edge-case tests.",
    category: "systems",
    tech: ["ISO C11", "File I/O", "Automated Testing", "Git"],
    githubUrl: "https://github.com/mskb2005",
    image: "/images/swynex-c11.png",
    highlight: "27/27 Edge Tests Passing",
    problem:
      "Many beginner C programs crash on bad user input, lose data when closed, or fail boundary values like empty files and extreme numbers.",
    solution: [
      "Split the system into four clean ISO C11 repositories: invoice calculations, persistent inventory storage, interactive menu validation, and an edge-case test suite.",
      "Used strict input parsing and safe file I/O so invalid entries never corrupt saved inventory records.",
      "Wrote 27 automated edge-case checks to verify every boundary condition reproducibly.",
    ],
    outcomes: [
      "All 27 automated edge-case checks pass cleanly.",
      "Earned verified SWYNEX Technologies C Programming Internship certificate (SWX-CERT-2026-001296).",
    ],
  },
  {
    slug: "progree-task-dashboard",
    title: "Progree Task Dashboard",
    tagline:
      "Responsive workflow and task management dashboard built during the Progree web development internship.",
    category: "web-ai",
    tech: ["HTML", "CSS", "JavaScript", "Responsive UI"],
    githubUrl: "https://github.com/mskb2005/progree-task-dashboard",
    image: "/images/progree-dashboard.png",
    highlight: "Internship Project",
    problem:
      "Students and small teams need a fast, clutter-free board to track daily tasks and status changes without heavy setup.",
    solution: [
      "Built an interactive dashboard UI with clear task grouping, status updates, and clean visual hierarchy.",
      "Focused on mobile-first layout structure so panels adapt cleanly on smaller screens.",
    ],
    outcomes: [
      "Delivered on schedule as part of the Progree web development internship.",
      "Strengthened core DOM manipulation and responsive layout fundamentals.",
    ],
  },
  {
    slug: "progree-ecommerce",
    title: "Progree E-Commerce",
    tagline:
      "Clean online storefront interface with product cards, filtering, and cart interactions.",
    category: "web-ai",
    tech: ["JavaScript", "CSS", "UI Design"],
    githubUrl: "https://github.com/mskb2005/progree-ecommerce",
    image: "/images/progree-ecommerce.png",
    highlight: "Frontend Storefront",
    problem:
      "Online shoppers leave slow or confusing store pages when browsing products and updating their cart takes too many clicks.",
    solution: [
      "Designed a clean storefront grid with clear pricing, quick category filtering, and instant cart state updates.",
      "Structured reusable card styles for consistent spacing across desktop and mobile.",
    ],
    outcomes: [
      "Completed and published as part of the Progree web development internship portfolio.",
      "Demonstrated practical state handling and e-commerce UI patterns.",
    ],
  },
];

export const internships = [
  {
    company: "SWYNEX Technologies",
    role: "C Programming Intern",
    period: "Dec 2026 - Jan 2027",
    note: "Verified Certificate: SWX-CERT-2026-001296",
  },
  {
    company: "Progree",
    role: "Web Development Intern",
    period: "Dec 2026 - Jan 2027",
    note: "Shipped 3 live web apps",
  },
  {
    company: "Nexlvr",
    role: "Software Intern",
    period: "Dec 2026 - Jan 2027",
    note: "Active cohort",
  },
];

export const credentials = [
  "Microsoft Student Ambassadors (Community Influencer)",
  "Microsoft Learn Applied Skills: C#",
  "Google Developer Groups (GDG) & GEAR AI Agents",
  "Diploma in Information Technology (CASED)",
];

export const techStack = [
  "Next.js",
  "TypeScript",
  "React",
  "Tailwind CSS",
  "ISO C11",
  "Java",
  "C#",
  "Flutter",
  "Gemini API",
  "Git & GitHub",
  "Vercel",
];