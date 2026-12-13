/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { DATA } from "@/data/resume";
import AskAiLazy from "@/components/section/ask-ai-lazy";
import ContactSection from "@/components/section/contact-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import {
  AboutExpandable,
  ServicesAccordion,
} from "@/components/section/expandable-sections";
import { CoreStack } from "@/components/section/tech-stack";
import TechStackShell from "@/components/section/tech-stack-shell";
import Reveal from "@/components/reveal";
import StatRow from "@/components/stat-row";
import AvailableIsland from "@/components/available-island";
import { ArrowDown, Copy, Mail } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-2 flex flex-col order-2 md:order-1">
              <BlurFadeText
                as="h1"
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={`Hi, I'm ${DATA.displayName}`}
              />
              <BlurFadeText
                className="text-muted-foreground max-w-[600px] md:text-lg lg:text-xl"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
                highlight="grow"
              />
            </div>
            <BlurFade
              delay={BLUR_FADE_DELAY}
              className="relative isolate order-1 md:order-2"
            >
              <div className="relative z-10 w-fit">
                <img
                  src={DATA.avatarUrl}
                  srcSet="/avatar-96.webp 96w, /avatar-128.webp 128w, /avatar-192.webp 192w, /avatar.webp 256w"
                  sizes="(min-width: 768px) 128px, 96px"
                  alt={`Portrait of ${DATA.name}`}
                  width={256}
                  height={256}
                  fetchPriority="high"
                  decoding="async"
                  className="size-24 md:size-32 rounded-full border object-cover shadow-lg ring-4 ring-muted"
                />
                <AvailableIsland />
              </div>
            </BlurFade>
          </div>
          <BlurFade delay={BLUR_FADE_DELAY * 2} yOffset={8}>
              <div
                data-hero-cta
                className="flex flex-wrap items-center gap-x-3 gap-y-2"
              >
                <a
                  href={`mailto:${DATA.contact.email}?subject=Project%20enquiry`}
                  className="pressable-primary inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Mail className="size-4" aria-hidden />
                  Email me about your project
                </a>
                <a
                  href="#projects"
                  data-smooth-scroll="projects"
                  className="pressable inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background/60 px-5 text-sm font-semibold text-foreground transition hover:border-primary/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  See my work
                  <ArrowDown className="size-4" aria-hidden />
                </a>
                <button
                  type="button"
                  data-copy-email={DATA.contact.email}
                  aria-label={`Copy email address ${DATA.contact.email}`}
                  className="pressable inline-flex min-h-11 min-w-[7.5rem] items-center justify-center gap-1.5 rounded-full px-3 text-sm text-muted-foreground transition hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Copy className="size-3.5" aria-hidden />
                  <span data-copy-label aria-live="polite">
                    Copy email
                  </span>
                </button>
              </div>
          </BlurFade>
          <StatRow />
        </div>
      </section>
      <section id="about" className="cv-auto-sm">
        <div className="flex min-h-0 flex-col gap-y-4">
          <h2 className="text-xl font-bold">About</h2>
          <AboutExpandable summary={DATA.summary} />
        </div>
      </section>
      <section id="why-me" className="cv-auto-sm">
        <div className="flex min-h-0 flex-col gap-y-4">
          <Reveal>
            <h2 className="text-xl font-bold">Why Work With Me</h2>
          </Reveal>
          <div className="grid gap-3">
            {DATA.whyMe.map((paragraph, id) => (
              <Reveal key={paragraph.slice(0, 24)} delay={id * 70}>
                <div className="border bg-background border-border ring-2 ring-border/20 rounded-xl p-4">
                  <p className="text-sm text-muted-foreground">{paragraph}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="work" className="cv-auto-sm">
        <div className="flex min-h-0 flex-col gap-y-6">
          <Reveal>
            <h2 className="text-xl font-bold">Work Experience</h2>
          </Reveal>
          <Reveal delay={80}>
            <WorkSection />
          </Reveal>
        </div>
      </section>
      <section id="skills" className="cv-auto">
        <div className="flex min-h-0 flex-col gap-y-5">
          <Reveal>
            <h2 className="text-xl font-bold">Skills</h2>
          </Reveal>

          {/* What I do — services */}
          <div className="flex min-h-0 flex-col gap-y-3">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                What I do
              </p>
            </Reveal>
            <ServicesAccordion />
          </div>

          {/* Technologies — core-stack highlights, expandable to full stack */}
          <div className="flex min-h-0 flex-col gap-y-3">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Technologies
              </p>
            </Reveal>
            <div id="tech-stack" data-expanded="false" className="flex flex-col gap-y-3">
              <div className="core-stack-wrap">
                <CoreStack />
              </div>
              <TechStackShell />
            </div>
          </div>
        </div>
      </section>
      <section id="projects" className="cv-auto-lg">
        <ProjectsSection />
      </section>
      <section id="ask-ai" className="cv-auto">
        <Reveal>
          <AskAiLazy />
        </Reveal>
      </section>
      <section id="contact" className="cv-auto pt-5">
        <Reveal>
          <ContactSection />
        </Reveal>
      </section>
      <Reveal>
        <div className="flex flex-col items-center gap-3">
          {/* His signature wordmark from shifat.pro.bd (black/white) */}
          <img
            src="/signature-black.webp"
            alt="Muhammad Shifat signature"
            width={360}
            height={177}
            loading="lazy"
            decoding="async"
            className="h-12 w-auto translate-x-[9.2%] dark:hidden"
          />
          <img
            src="/signature-white.webp"
            alt=""
            aria-hidden
            width={360}
            height={177}
            loading="lazy"
            decoding="async"
            className="hidden h-12 w-auto translate-x-[9.2%] dark:block"
          />
          <footer className="text-center text-sm text-muted-foreground">
            © <span data-year>2026</span> Muhammad Shifat
          </footer>
        </div>
      </Reveal>
    </main>
  );
}
