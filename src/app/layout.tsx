import { ContributionGrid } from "@/components/magicui/contribution-grid";
import Navbar from "@/components/navbar";
import Interactions from "@/components/interactions";
import { DATA } from "@/data/resume";
import type { Metadata, Viewport } from "next";
import "./globals.css";

const TITLE = "Muhammad Shifat | Websites & AI Automation, Bangladesh";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: TITLE,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.metaDescription,
  authors: [{ name: DATA.name, url: DATA.url }],
  creator: DATA.name,
  publisher: DATA.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32" },
      {
        url: "/favicon-light.png",
        type: "image/png",
        sizes: "32x32",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/favicon-dark.png",
        type: "image/png",
        sizes: "32x32",
        media: "(prefers-color-scheme: dark)",
      },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    shortcut: ["/favicon.ico"],
  },
  openGraph: {
    title: TITLE,
    description: DATA.metaDescription,
    url: DATA.url,
    siteName: DATA.name,
    locale: "en_US",
    type: "profile",
    firstName: "Muhammad",
    lastName: "Shifat",
    username: "muhammadshifat99",
    images: [
      { url: "/og.png", width: 1200, height: 630, alt: DATA.name },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: TITLE,
    description: DATA.metaDescription,
    card: "summary_large_image",
    creator: "@ShifatNPC",
    images: ["/og.png"],
  },
};

// Structured data for search + answer engines (SEO/AEO/GEO): who he
// is, what he offers, and the same Q&A the Ask AI section answers —
// all facts taken from this portfolio, nothing invented.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${DATA.url}/#person`,
      name: DATA.name,
      alternateName: "Shifat NPC",
      url: DATA.url,
      image: `${DATA.url}/avatar.jpg`,
      email: `mailto:${DATA.contact.email}`,
      jobTitle: "Chief Marketing Officer (CMO)",
      description: DATA.metaDescription,
      address: { "@type": "PostalAddress", addressCountry: "BD" },
      worksFor: {
        "@type": "Organization",
        name: "NPC Automators",
        url: "https://www.npcautomators.com",
        slogan: "The A to Z Tech Guardian for Businesses",
      },
      makesOffer: [
        "Business websites",
        "Custom AI Agents",
        "Workflow Automation",
        "AI Integration",
        "Internal Dashboards",
        "Digital Marketing",
      ].map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
      knowsAbout: [
        "Business websites",
        "AI agents",
        "Workflow automation",
        "AI integration",
        "Internal dashboards",
        "Digital marketing",
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "Python",
        "WordPress",
        "PostgreSQL",
        "Supabase",
      ],
      sameAs: [
        DATA.contact.social.LinkedIn.url,
        DATA.contact.social.GitHub.url,
        DATA.contact.social.X.url,
        DATA.contact.social.Instagram.url,
        DATA.contact.social.Facebook.url,
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${DATA.url}/#website`,
      url: DATA.url,
      name: DATA.name,
      description: DATA.metaDescription,
      inLanguage: "en",
      publisher: { "@id": `${DATA.url}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${DATA.url}/#profilepage`,
      url: DATA.url,
      name: TITLE,
      isPartOf: { "@id": `${DATA.url}/#website` },
      about: { "@id": `${DATA.url}/#person` },
      mainEntity: { "@id": `${DATA.url}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "FAQPage",
      "@id": `${DATA.url}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Who is Muhammad Shifat?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Muhammad Shifat (Shifat NPC) is the Chief Marketing Officer at NPC Automators, an AI automation agency based in Bangladesh. A digital marketing enthusiast and full-stack developer, he works primarily in TypeScript, React, and Next.js — building AI agents and automation systems, and running the marketing that drives business growth.",
          },
        },
        {
          "@type": "Question",
          name: "What services does Muhammad Shifat offer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Business Websites, Custom AI Agents, Workflow Automation, AI Integration, Internal Dashboards, and Digital Marketing — helping business owners and founders replace repetitive manual work with AI-driven systems.",
          },
        },
        {
          "@type": "Question",
          name: "What is NPC Automators?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "NPC Automators is an AI automation agency based in Bangladesh — The A to Z Tech Guardian for Businesses. It builds AI agents, workflow automation, AI integrations, custom automation systems, and internal dashboards for business owners, founders, and SMEs. Muhammad Shifat is its Chief Marketing Officer (CMO).",
          },
        },
        {
          "@type": "Question",
          name: "What technologies does Muhammad Shifat use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "He works primarily with TypeScript, React, and Next.js. His listed stack has 65 technologies across languages, frontend, mobile and desktop, backend, database, cloud and hosting, DevOps and tools, AI, and design.",
          },
        },
        {
          "@type": "Question",
          name: "Where is Muhammad Shifat based?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Muhammad Shifat is based in Bangladesh and works remotely with clients.",
          },
        },
        {
          "@type": "Question",
          name: "How can I contact Muhammad Shifat?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Email ${DATA.contact.email}, connect on LinkedIn (${DATA.contact.social.LinkedIn.url}), or find him on GitHub (${DATA.contact.social.GitHub.url}).`,
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* LCP image: start fetching with the document */}
        <link
          rel="preload"
          as="image"
          href="/avatar-128.webp"
          imageSrcSet="/avatar-96.webp 96w, /avatar-128.webp 128w, /avatar-192.webp 192w, /avatar.webp 256w"
          imageSizes="(min-width: 768px) 128px, 96px"
          type="image/webp"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        {/* Theme init before paint: stored choice wins, otherwise
            follow the device's prefers-color-scheme. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');" +
              "if(t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches))" +
              "{document.documentElement.classList.add('dark');" +
              "document.documentElement.style.colorScheme='dark'}}catch(e){}",
          }}
        />
        {/* Enable scroll-reveal hidden state only when JS runs, with a
            failsafe that reveals everything if hydration never happens. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js-reveal');" +
              "window.__revealFailsafe=setTimeout(function(){" +
              "document.documentElement.classList.add('reveal-all')},3500);",
          }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased relative">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
          >
            Skip to content
          </a>
          {/* Animated GitHub-contribution-style dot grid behind the hero,
              both modes; feathered fade before the text below. */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 z-0 h-[170px] overflow-hidden sm:h-[230px]"
          >
            <ContributionGrid
              className="h-full w-full"
              cellSize={5}
              gap={4}
              maxOpacity={0.72}
              fadeStart={0.42}
              fadeEnd={0.96}
            />
          </div>
          <div id="main-content" tabIndex={-1} className="relative z-10 max-w-2xl mx-auto py-12 pb-24 sm:py-24 px-6 outline-none">
            {children}
          </div>
          <Navbar />
          <Interactions />
      </body>
    </html>
  );
}
