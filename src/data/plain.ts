// Plain (icon-free) service + work data so client components can
// import it without pulling resume.tsx + the icon set into the
// initial bundle. Content mirrors resume.tsx / shifat.pro.bd.
export interface ServicePlain {
  name: string;
  description: string;
  icon: "globe" | "bot" | "workflow" | "blocks" | "dashboard" | "megaphone";
}

export const SERVICES: ServicePlain[] = [
  {
    name: "Business Websites",
    icon: "globe",
    description:
      "A fast, clear website that explains what you do and makes it easy for customers to contact you. Works well on phones.",
  },
  {
    name: "Custom AI Agents",
    icon: "bot",
    description:
      "An AI assistant built for your business that handles repetitive work on its own — answering common customer questions, sorting messages, and preparing replies for you to approve. Your customers get faster responses, without hiring more staff.",
  },
  {
    name: "Workflow Automation",
    icon: "workflow",
    description:
      "Your everyday manual tasks — copying data, sending follow-ups, updating records — connected into one automatic flow. Work that took hours of clicking happens by itself, the same way every time.",
  },
  {
    name: "AI Integration",
    icon: "blocks",
    description:
      "AI added to the tools you already use, instead of replacing everything. Your existing website, inbox, or business system gets smarter features, so your team keeps working the way it already does.",
  },
  {
    name: "Internal Dashboards",
    icon: "dashboard",
    description:
      "One clear screen that shows how your business is doing — orders, customers, and daily activity in one place. No more digging through chats and spreadsheets to find out where things stand.",
  },
  {
    name: "Digital Marketing",
    icon: "megaphone",
    description:
      "Brand, content, and demand generation that brings the right people to your business. The systems I build get put in front of the customers who need them.",
  },
];

export interface WorkPlain {
  company: string;
  title: string;
  logoUrl: string;
  logoDark?: boolean;
  start: string;
  end: string;
  description: string;
}

export const WORK: WorkPlain[] = [
  {
    company: "NPC Automators",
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
    title: "Web Developer",
    logoUrl: "/work/freelance-icon.svg",
    start: "2020",
    end: "Present",
    description:
      "Build and ship websites and web apps for clients, from landing pages to full product frontends. Work across the stack with HTML, CSS, JavaScript, TypeScript, React, and Next.js. Handle projects end to end — scoping, implementation, and deployment to Vercel and GitHub Pages.",
  },
];
