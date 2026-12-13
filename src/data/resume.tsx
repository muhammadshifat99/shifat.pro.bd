import { Icons } from "@/components/icons";
import { Python } from "@/components/ui/svgs/python";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { FolderKanban, HomeIcon } from "lucide-react";
import {
  Globe,
  Bot,
  Workflow,
  Blocks,
  LayoutDashboard,
  Megaphone,
} from "lucide-react";

// All content below is taken from https://shifat.pro.bd (Muhammad Shifat)
// fetched 2026-12-13 — home, /work, /skills, /playground + sitemap.
// Fields with no data on
// shifat.pro.bd are left empty on purpose — no demo/fake data.
// See DATA_INVENTORY.md.
export const DATA = {
  name: "Muhammad Shifat",
  displayName: "Muhammad Shifat",
  initials: "MS",
  url: "https://shifat.pro.bd",
  location: "Bangladesh",
  locationLink: "",
  description: "Helping businesses grow with websites, AI & automation",
  metaDescription:
    "I build websites and automate repetitive work for small businesses. Based in Bangladesh, working remotely. Email me about your project.",
  summary:
    "Muhammad Shifat (Shifat NPC) is the Chief Marketing Officer at NPC Automators, an AI automation agency based in Bangladesh. A digital marketing enthusiast and full-stack developer, he works primarily in TypeScript, React, and Next.js — building AI agents and automation systems, and running the marketing that drives business growth.\n\nI started as a full-stack developer in the React and Next.js ecosystem, then moved into AI automation — and into digital marketing, which turned out to be the same job from the other end. Now I split my time between turning repetitive business processes into \"invisible employees\" and getting those systems in front of the people who need them.\n\nNPC Automators works with business owners, founders, and SMEs who want to cut operational overhead through automation rather than hiring more staff.",
  avatarUrl: "/avatar.webp",
  skills: [
    // "What I do" — from "What I Do — AI Automation & Workflow Systems"
    // Descriptions are plain-language versions of his own site lines:
    // "I help business owners and founders replace repetitive manual work
    // with AI-driven systems." No claims/stats beyond shifat.pro.bd.
    {
      name: "Business Websites",
      icon: Globe,
      group: "services",
      description:
        "A fast, clear website that explains what you do and makes it easy for customers to contact you. Works well on phones.",
    },
    {
      name: "Custom AI Agents",
      icon: Bot,
      group: "services",
      description:
        "An AI assistant built for your business that handles repetitive work on its own — answering common customer questions, sorting messages, and preparing replies for you to approve. Your customers get faster responses, without hiring more staff.",
    },
    {
      name: "Workflow Automation",
      icon: Workflow,
      group: "services",
      description:
        "Your everyday manual tasks — copying data, sending follow-ups, updating records — connected into one automatic flow. Work that took hours of clicking happens by itself, the same way every time.",
    },
    {
      name: "AI Integration",
      icon: Blocks,
      group: "services",
      description:
        "AI added to the tools you already use, instead of replacing everything. Your existing website, inbox, or business system gets smarter features, so your team keeps working the way it already does.",
    },
    {
      name: "Internal Dashboards",
      icon: LayoutDashboard,
      group: "services",
      description:
        "One clear screen that shows how your business is doing — orders, customers, and daily activity in one place. No more digging through chats and spreadsheets to find out where things stand.",
    },
    {
      name: "Digital Marketing",
      icon: Megaphone,
      group: "services",
      description:
        "Brand, content, and demand generation that brings the right people to your business. The systems I build get put in front of the customers who need them.",
    },
    // Technologies — full stack list from https://shifat.pro.bd/skills
    { name: "HTML", icon: null, group: "technologies", category: "Languages" },
    { name: "CSS", icon: null, group: "technologies", category: "Languages" },
    { name: "JavaScript", icon: null, group: "technologies", category: "Languages" },
    { name: "TypeScript", icon: Icons.typescript, group: "technologies", category: "Languages" },
    { name: "Python", icon: Python, group: "technologies", category: "Languages" },
    { name: "PHP", icon: null, group: "technologies", category: "Languages" },
    { name: "Rust", icon: null, group: "technologies", category: "Languages" },
    { name: "React", icon: Icons.react, group: "technologies", category: "Frontend" },
    { name: "Next.js", icon: Icons.nextjs, group: "technologies", category: "Frontend" },
    { name: "Vue.js", icon: null, group: "technologies", category: "Frontend" },
    { name: "Nuxt", icon: null, group: "technologies", category: "Frontend" },
    { name: "Vite", icon: null, group: "technologies", category: "Frontend" },
    { name: "Tailwind CSS", icon: Icons.tailwindcss, group: "technologies", category: "Frontend" },
    { name: "Bootstrap", icon: null, group: "technologies", category: "Frontend" },
    { name: "DaisyUI", icon: null, group: "technologies", category: "Frontend" },
    { name: "Radix UI", icon: null, group: "technologies", category: "Frontend" },
    { name: "Base UI", icon: null, group: "technologies", category: "Frontend" },
    { name: "Motion", icon: Icons.framermotion, group: "technologies", category: "Frontend" },
    { name: "jQuery", icon: null, group: "technologies", category: "Frontend" },
    { name: "React Router", icon: null, group: "technologies", category: "Frontend" },
    { name: "React Query", icon: null, group: "technologies", category: "Frontend" },
    { name: "React Hook Form", icon: null, group: "technologies", category: "Frontend" },
    { name: "React Native", icon: null, group: "technologies", category: "Mobile & Desktop" },
    { name: "Flutter", icon: null, group: "technologies", category: "Mobile & Desktop" },
    { name: "Expo", icon: null, group: "technologies", category: "Mobile & Desktop" },
    { name: "Tauri", icon: null, group: "technologies", category: "Mobile & Desktop" },
    { name: "Node.js", icon: Nodejs, group: "technologies", category: "Backend" },
    { name: "Express", icon: null, group: "technologies", category: "Backend" },
    { name: "NestJS", icon: null, group: "technologies", category: "Backend" },
    { name: "Django", icon: null, group: "technologies", category: "Backend" },
    { name: "FastAPI", icon: null, group: "technologies", category: "Backend" },
    { name: "Strapi", icon: null, group: "technologies", category: "Backend" },
    { name: "WordPress", icon: null, group: "technologies", category: "Backend" },
    { name: "JWT", icon: null, group: "technologies", category: "Backend" },
    { name: "MongoDB", icon: null, group: "technologies", category: "Database" },
    { name: "PostgreSQL", icon: null, group: "technologies", category: "Database" },
    { name: "MySQL", icon: null, group: "technologies", category: "Database" },
    { name: "MariaDB", icon: null, group: "technologies", category: "Database" },
    { name: "SQLite", icon: null, group: "technologies", category: "Database" },
    { name: "Redis", icon: null, group: "technologies", category: "Database" },
    { name: "Supabase", icon: null, group: "technologies", category: "Database" },
    { name: "SQL Server", icon: null, group: "technologies", category: "Database" },
    { name: "Vercel", icon: null, group: "technologies", category: "Cloud & Hosting" },
    { name: "AWS", icon: null, group: "technologies", category: "Cloud & Hosting" },
    { name: "Google Cloud", icon: null, group: "technologies", category: "Cloud & Hosting" },
    { name: "Cloudflare", icon: null, group: "technologies", category: "Cloud & Hosting" },
    { name: "Firebase", icon: null, group: "technologies", category: "Cloud & Hosting" },
    { name: "Netlify", icon: null, group: "technologies", category: "Cloud & Hosting" },
    { name: "Render", icon: null, group: "technologies", category: "Cloud & Hosting" },
    { name: "Git", icon: null, group: "technologies", category: "DevOps & Tools" },
    { name: "GitHub", icon: Icons.github, group: "technologies", category: "DevOps & Tools" },
    { name: "GitHub Actions", icon: null, group: "technologies", category: "DevOps & Tools" },
    { name: "Docker", icon: null, group: "technologies", category: "DevOps & Tools" },
    { name: "npm", icon: null, group: "technologies", category: "DevOps & Tools" },
    { name: "Postman", icon: null, group: "technologies", category: "DevOps & Tools" },
    { name: "Puppeteer", icon: null, group: "technologies", category: "DevOps & Tools" },
    { name: "VS Code", icon: null, group: "technologies", category: "DevOps & Tools" },
    { name: "Cursor", icon: null, group: "technologies", category: "DevOps & Tools" },
    { name: "Claude", icon: null, group: "technologies", category: "AI" },
    { name: "ChatGPT", icon: Icons.openai, group: "technologies", category: "AI" },
    { name: "Gemini", icon: null, group: "technologies", category: "AI" },
    { name: "Figma", icon: null, group: "technologies", category: "Design" },
    { name: "Photoshop", icon: null, group: "technologies", category: "Design" },
    { name: "Illustrator", icon: null, group: "technologies", category: "Design" },
    { name: "Canva", icon: null, group: "technologies", category: "Design" },
  ] as Array<{
    name: string;
    icon: React.ComponentType<{ className?: string }> | null;
    group: string;
    category?: string;
    description?: string;
  }>,
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/#projects", icon: FolderKanban, label: "Portfolio" },
  ],
  contact: {
    email: "muhammadshifat@yahoo.com",
    social: {
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/muhammadshifat99",
        icon: Icons.linkedin,
        navbar: true,
      },
      GitHub: {
        name: "GitHub",
        url: "https://github.com/muhammadshifat99",
        icon: Icons.github,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/ShifatNPC",
        icon: Icons.x,
        navbar: false,
      },
      Instagram: {
        name: "Instagram",
        url: "https://instagram.com/muhammadshifat99",
        icon: Icons.instagram,
        navbar: false,
      },
      Facebook: {
        name: "Facebook",
        url: "https://facebook.com/ShifatAlHindi",
        icon: Icons.globe,
        navbar: false,
      },
      Discord: {
        name: "Discord",
        url: "https://discord.gg/muhammadshifat99",
        icon: Icons.globe,
        navbar: false,
      },
      Email: {
        name: "Email",
        url: "mailto:muhammadshifat@yahoo.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [

    {
      company: "NPC Automators",
      href: "https://www.npcautomators.com",
      badges: ["Full Time"],
      location: "Bangladesh",
      title: "Chief Marketing Officer (CMO)",
      logoUrl: "/work/npc-automators-logo.png",
      logoDark: true,
      start: "2026",
      end: "Present",
      description:
        "Lead marketing for an AI automation startup — The A to Z Tech Guardian for Businesses. Own brand, content, and demand generation across LinkedIn, Facebook, Instagram, X, Reddit, and Pinterest. Built the customer acquisition engine — organic content marketing, cold outreach, newsletters, and referral programs. Work alongside the CEO and CTO to take the agency from Bangladesh into international markets.",
    },
    {
      company: "Freelance",
      href: "",
      badges: ["Freelance"],
      location: "Bangladesh (Remote)",
      title: "Web Developer",
      logoUrl: "/work/freelance-icon.svg",
      start: "2020",
      end: "Present",
      description:
        "Build and ship websites and web apps for clients, from landing pages to full product frontends. Work across the stack with HTML, CSS, JavaScript, TypeScript, React, and Next.js. Handle projects end to end — scoping, implementation, and deployment to Vercel and GitHub Pages.",
    },
  ] as Array<{
    company: string;
    href: string;
    badges: string[];
    location: string;
    title: string;
    logoUrl: string;
    logoDark?: boolean;
    start: string;
    end: string;
    description: string;
  }>,
  education: [],
  projects: [
    {
      title: "NPC Automators",
      href: "https://www.npcautomators.com",
      dates: "2026",
      active: true,
      description:
        "Custom software, websites, and AI automation for startups and businesses — The A to Z Tech Guardian for Businesses.",
      technologies: ["AI Automation", "Marketing", "Brand Strategy", "Content", "Growth"],
      links: [
        {
          type: "Website",
          href: "https://www.npcautomators.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/npcautomators.webp",
      video: "",
    },
    {
      title: "Poro Webzine",
      href: "https://porowebzine.vercel.app",
      dates: "2026",
      active: true,
      description: "Bengali literary webzine — সুরভিত ঐতিহ্যের সন্ধানে.",
      technologies: [],
      links: [
        {
          type: "Website",
          href: "https://porowebzine.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/poro-placeholder.webp",
      video: "",
    },
    {
      title: "Health Beauty Line",
      href: "https://healthbeautyline.xyz",
      dates: "Live",
      active: true,
      description:
        "Science-backed skincare & wellness — evidence-informed guides to sleep, gut health, clean skincare, and calm home design.",
      technologies: ["Health", "Beauty", "Wellness"],
      links: [
        {
          type: "Website",
          href: "https://healthbeautyline.xyz",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/health-beauty-line.webp",
      video: "",
    },
    {
      title: "This Website",
      href: "https://github.com/muhammadshifat99/shifat.pro.bd",
      dates: "2026",
      active: true,
      description: "shifat.pro.bd — Next.js static site.",
      technologies: ["Next.js"],
      links: [
        {
          type: "Source",
          href: "https://github.com/muhammadshifat99/shifat.pro.bd",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Certificate Generator",
      href: "https://github.com/muhammadshifat99/certificate-generator",
      dates: "2026",
      active: true,
      description: "Certificate generator web app.",
      technologies: [],
      links: [
        {
          type: "Source",
          href: "https://github.com/muhammadshifat99/certificate-generator",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Audio Library",
      href: "https://github.com/muhammadshifat99/audio-library",
      dates: "2026",
      active: true,
      description: "Audio library web app.",
      technologies: [],
      links: [
        {
          type: "Source",
          href: "https://github.com/muhammadshifat99/audio-library",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Tuktak",
      href: "https://github.com/muhammadshifat99/tuktak",
      dates: "2026",
      active: true,
      description: "Tech shop storefront.",
      technologies: [],
      links: [
        {
          type: "Source",
          href: "https://github.com/muhammadshifat99/tuktak",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
  whyMe: [
    "I help business owners and founders replace repetitive manual work with AI-driven systems.",
    "Designing and deploying custom AI agents",
    "Building workflow automation pipelines",
    "Integrating AI tools into existing business systems",
    "Developing internal dashboards for operational visibility",
    "Running the digital marketing — brand, content, and demand generation",
  ] as string[],
  hackathons: [],
} as const;
