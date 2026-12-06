import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileCode2,
  GitMerge,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  ScanSearch,
  Users,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/brand-icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { AgentTerminal } from "@/components/fx/agent-terminal";
import { CountUp } from "@/components/fx/count-up";
import { Marquee } from "@/components/fx/marquee";
import { NetworkCanvas } from "@/components/fx/network-canvas";
import { FadeIn, Reveal } from "@/components/fx/reveal";
import { ScrollProgress } from "@/components/fx/scroll-progress";
import { SpotlightCard } from "@/components/fx/spotlight-card";
import { useInView, useReducedMotion } from "@/hooks/use-motion";
import { cn } from "@/lib/utils";
import {
  aiPractices,
  aiTools,
  education,
  experience,
  impact,
  marquee,
  profile,
  stack,
  stats,
  workflow,
} from "@/data/profile";

const nav = [
  { href: "#ai-native", label: "AI-native" },
  { href: "#impact", label: "Impact" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

const practiceIcons = { FileCode2, GitMerge, ScanSearch, Users };

export default function App() {
  return (
    <TooltipProvider>
      <div className="grain relative min-h-screen overflow-x-clip bg-background text-foreground antialiased">
        <SiteHeader />
        <main>
          <Hero />
          <Marquee items={marquee} className="border-y bg-muted/30 py-4" />
          <AiNative />
          <Impact />
          <Experience />
          <Stack />
          <Contact />
        </main>
        <SiteFooter />
      </div>
    </TooltipProvider>
  );
}

/* ---------- Layout ---------- */

function Container({ className, children }) {
  return <div className={cn("mx-auto w-full max-w-5xl px-5 sm:px-6", className)}>{children}</div>;
}

function Section({ id, eyebrow, title, description, background, children }) {
  return (
    <section id={id} className="relative isolate scroll-mt-[57px] py-16 sm:py-28">
      {background === "dots" && (
        <div aria-hidden="true" className="bg-dots mask-radial absolute inset-0 -z-10 opacity-70" />
      )}
      {background === "glow" && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 mx-auto h-72 max-w-3xl rounded-full bg-brand/10 blur-3xl"
        />
      )}
      <Container>
        <Reveal className="mb-8 max-w-2xl sm:mb-12">
          <p className="flex items-center gap-2 font-mono text-xs tracking-wider text-brand uppercase">
            <span className="h-px w-6 bg-gradient-to-r from-brand to-brand-2" />
            {eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
          {description && (
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>
          )}
        </Reveal>
        {children}
      </Container>
    </section>
  );
}

function ExternalLink({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape, and when the screen grows past the breakpoint.
  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setMenuOpen(false);
    const onKey = (e) => e.key === "Escape" && close();
    const onResize = () => desktop.matches && close();
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-300",
        menuOpen
          ? "border-border bg-background"
          : scrolled
            ? "border-border bg-background/75 backdrop-blur-xl"
            : "border-transparent",
      )}
    >
      <Container className="flex h-14 items-center justify-between gap-4">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-2 text-sm font-semibold tracking-tight"
        >
          <span className="grid size-8 place-items-center rounded-md bg-gradient-to-br from-brand to-brand-2 font-mono text-xs text-white shadow-sm shadow-brand/30 transition-transform duration-300 group-hover:rotate-6 sm:size-7">
            FS
          </span>
          <span className="hidden sm:inline">{profile.shortName}</span>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Button key={item.href} variant="ghost" size="sm" asChild>
              <a href={item.href} className="text-muted-foreground">
                {item.label}
              </a>
            </Button>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <ThemeToggle className="size-10 sm:size-8" />
          <Button size="sm" className="h-9 px-3 sm:h-7 sm:px-2.5" asChild>
            <ExternalLink href={profile.links.resume}>
              <Download data-icon="inline-start" />
              Resume
            </ExternalLink>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="size-10 md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </Container>

      {menuOpen && (
        <nav
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b bg-background shadow-lg animate-in fade-in slide-in-from-top-2 duration-200 md:hidden"
        >
          <Container className="py-2">
            <ul>
              {nav.map((item) => (
                <li key={item.href} className="border-b border-border/60 last:border-0">
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex h-12 items-center text-base font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}
      <ScrollProgress />
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t py-8">
      <Container className="flex flex-col items-center justify-between gap-3 text-center text-sm text-muted-foreground sm:flex-row sm:text-left">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="font-mono text-xs">Designed by me. Built with Claude Code.</p>
      </Container>
    </footer>
  );
}

/* ---------- Hero ---------- */

function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="aurora-blob -top-40 -left-32 size-[34rem] bg-brand/25 dark:bg-brand/40" />
      <div
        className="aurora-blob top-10 -right-40 size-[30rem] bg-brand-2/25 dark:bg-brand-2/30"
        style={{ animationDelay: "-6s", animationDuration: "22s" }}
      />
      <div
        className="aurora-blob -bottom-48 left-1/3 size-[26rem] bg-fuchsia-400/15 dark:bg-fuchsia-500/20"
        style={{ animationDelay: "-12s", animationDuration: "26s" }}
      />
      <div className="bg-grid mask-radial absolute inset-0" />
      <NetworkCanvas className="mask-radial absolute inset-0 size-full opacity-50 sm:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate -mt-14 pt-14">
      <HeroBackground />
      <Container className="py-12 sm:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <div className="min-w-0">
            <FadeIn>
              <Badge
                variant="outline"
                className="h-auto min-h-7 gap-2 bg-background/60 px-3 py-1 text-left whitespace-normal text-muted-foreground backdrop-blur"
              >
                <span className="relative flex size-2 shrink-0">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                {profile.availability}
              </Badge>
            </FadeIn>

            <FadeIn delay={30}>
              <h1 className="text-fade mt-6 pb-1 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
                {profile.name}
              </h1>
            </FadeIn>

            <FadeIn delay={60}>
              <p className="mt-4 text-lg font-medium">
                {profile.role}
                <span className="text-muted-foreground"> · Payments & Fintech · PCI DSS · </span>
                <span className="text-gradient">AI-Native Development</span>
              </p>
            </FadeIn>

            <FadeIn delay={90}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
                {profile.summary}
              </p>
            </FadeIn>

            <FadeIn delay={120} className="mt-8 flex flex-wrap items-center gap-2">
              <Button size="lg" className="h-11 flex-auto shadow-lg shadow-brand/20 sm:h-9 sm:flex-none" asChild>
                <a href="#contact">
                  <Mail data-icon="inline-start" />
                  Get in touch
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 flex-auto bg-background/60 backdrop-blur sm:h-9 sm:flex-none"
                asChild
              >
                <ExternalLink href={profile.links.resume}>
                  <Download data-icon="inline-start" />
                  Download Resume
                </ExternalLink>
              </Button>
              <span className="-ml-2 flex items-center sm:ml-0">
                <IconLink href={profile.links.linkedin} label="LinkedIn">
                  <LinkedInIcon className="size-4" />
                </IconLink>
                <IconLink href={profile.links.github} label="GitHub">
                  <GitHubIcon className="size-4" />
                </IconLink>
                <IconLink href={profile.links.whatsapp} label="WhatsApp">
                  <WhatsAppIcon className="size-4" />
                </IconLink>
              </span>
            </FadeIn>

            <FadeIn delay={150}>
              <p className="mt-6 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-4" />
                {profile.location}
              </p>
            </FadeIn>
          </div>

          <FadeIn delay={80} className="min-w-0">
            <AgentTerminal />
          </FadeIn>
        </div>

        <FadeIn delay={150}>
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border/60 shadow-sm sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-background/70 p-4 backdrop-blur-md sm:p-5">
                <dt className="text-xs text-muted-foreground">{stat.label}</dt>
                <dd className="mt-1 text-xl font-semibold tracking-tight sm:text-3xl">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </Container>
    </section>
  );
}

function IconLink({ href, label, children }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button size="icon-lg" variant="ghost" className="size-11 sm:size-9" asChild>
          <ExternalLink href={href} aria-label={label}>
            {children}
          </ExternalLink>
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

/* ---------- AI-native ---------- */

function WorkflowSteps() {
  const [ref, inView] = useInView({ once: false, rootMargin: "0px" });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  // Walk through the steps while the section is on screen, to show the loop.
  useEffect(() => {
    if (!inView || reduced) return;
    const id = setInterval(() => setActive((a) => (a + 1) % workflow.length), 2600);
    return () => clearInterval(id);
  }, [inView, reduced]);

  return (
    <ol
      ref={ref}
      className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 lg:grid-cols-4"
    >
      {workflow.map((item, i) => {
        const on = i === active && !reduced;
        return (
          <li
            key={item.step}
            onPointerEnter={() => setActive(i)}
            className={cn(
              "relative bg-background p-5 transition-colors duration-500",
              on && "bg-muted/60",
            )}
          >
            <span
              className={cn(
                "absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-brand to-brand-2 transition-transform duration-700",
                on ? "scale-x-100" : "scale-x-0",
              )}
            />
            <span
              className={cn(
                "grid size-7 place-items-center rounded-full border font-mono text-xs transition-all duration-500",
                on
                  ? "border-transparent bg-gradient-to-br from-brand to-brand-2 text-white shadow-md shadow-brand/30"
                  : "text-muted-foreground",
              )}
            >
              {item.step}
            </span>
            <h3 className="mt-4 font-medium">{item.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

function AiNative() {
  return (
    <Section
      id="ai-native"
      eyebrow="How I work"
      background="glow"
      title={
        <>
          <span className="text-gradient">AI-native</span> engineering
        </>
      }
      description="Claude Code and Codex write most of my code. I decide the design, give the agent the context it needs to get it right, and review every change before it ships."
    >
      <Reveal>
        <WorkflowSteps />
      </Reveal>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {aiPractices.map((item, i) => {
          const Icon = practiceIcons[item.icon];
          return (
            <Reveal key={item.title} delay={i * 90}>
              <SpotlightCard>
                <CardHeader>
                  <span className="mb-3 grid size-9 place-items-center rounded-lg border bg-brand/10 text-brand">
                    <Icon className="size-4" />
                  </span>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription className="leading-relaxed">{item.description}</CardDescription>
                </CardHeader>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={100} className="mt-8 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm text-muted-foreground">Tools I use daily:</span>
        {aiTools.map((tool) => (
          <Badge
            key={tool}
            variant="secondary"
            className="transition-colors hover:bg-brand/15 hover:text-brand"
          >
            {tool}
          </Badge>
        ))}
      </Reveal>
    </Section>
  );
}

/* ---------- Impact ---------- */

function Impact() {
  return (
    <Section
      id="impact"
      eyebrow="Results"
      background="dots"
      title="Impact at PortPos"
      description="Portonics' payment gateway: around 300M BDT a month across 500+ merchants and 10M+ users."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {impact.map((item, i) => (
          <Reveal key={item.title} delay={i * 90}>
            <SpotlightCard>
              <CardContent>
                <p className="text-3xl font-semibold tracking-tight">
                  <CountUp value={item.value} />
                </p>
                <span className="mt-3 block h-0.5 w-8 rounded-full bg-gradient-to-r from-brand to-brand-2" />
                <p className="mt-3 font-medium">{item.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Experience ---------- */

function Experience() {
  return (
    <Section id="experience" eyebrow="Career" title="Experience">
      <ol className="relative space-y-12 border-l border-border pl-6 sm:space-y-14 sm:pl-8">
        {experience.map((job, index) => (
          <Reveal as="li" key={job.company} className="relative">
            <span className="absolute top-1.5 -left-[29px] flex size-2.5 sm:-left-[37px]">
              {index === 0 && (
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-50" />
              )}
              <span
                className={cn(
                  "relative inline-flex size-2.5 rounded-full ring-4 ring-background",
                  index === 0 ? "bg-brand" : "bg-muted-foreground/40",
                )}
              />
            </span>

            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold tracking-tight">{job.role}</h3>
                <p className="text-sm text-muted-foreground">
                  {job.company} · {job.location}
                </p>
              </div>
              <p className="shrink-0 font-mono text-xs text-muted-foreground">{job.period}</p>
            </div>

            {job.summary && (
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                {job.summary}
              </p>
            )}

            {job.groups && (
              <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-7 md:grid-cols-2">
                {job.groups.map((group) => (
                  <div key={group.title}>
                    <h4 className="text-sm font-medium">{group.title}</h4>
                    <ul className="mt-2 space-y-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="relative pl-4 text-sm leading-relaxed text-muted-foreground before:absolute before:top-2.5 before:left-0 before:size-1 before:rounded-full before:bg-brand/60"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-12 sm:mt-16">
        <h3 className="flex items-center gap-2 text-sm font-medium">
          <GraduationCap className="size-4 text-brand" />
          Education
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {education.map((item) => (
            <SpotlightCard key={item.degree} size="sm">
              <CardHeader>
                <CardTitle>{item.degree}</CardTitle>
                <CardDescription>
                  {item.school} · {item.year}
                </CardDescription>
              </CardHeader>
            </SpotlightCard>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------- Stack ---------- */

function Stack() {
  return (
    <Section id="stack" eyebrow="Toolbox" title="Technical stack" background="dots">
      <Reveal>
        <div className="divide-y overflow-hidden rounded-xl border bg-background/70 backdrop-blur-sm">
          {stack.map((group) => (
            <div
              key={group.title}
              className="group grid grid-cols-1 gap-3 p-4 transition-colors sm:p-5 hover:bg-muted/40 sm:grid-cols-[180px_1fr] sm:items-center"
            >
              <h3 className="flex items-center gap-2 text-sm font-medium">
                <span className="size-1.5 rounded-full bg-muted-foreground/40 transition-colors group-hover:bg-brand" />
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <Badge
                    key={item}
                    variant="outline"
                    className="font-normal transition-colors hover:border-brand/50 hover:text-brand"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------- Contact ---------- */

function Contact() {
  const [copied, setCopied] = useState(false);
  const emailRef = useRef(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: select the address so it can be copied by hand.
      window.getSelection()?.selectAllChildren(emailRef.current);
    }
  };

  const channels = [
    {
      label: "WhatsApp",
      value: profile.phoneDisplay,
      href: profile.links.whatsapp,
      icon: <WhatsAppIcon className="size-4" />,
      tint: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10",
    },
    {
      label: "LinkedIn",
      value: "in/shahriyear",
      href: profile.links.linkedin,
      icon: <LinkedInIcon className="size-4" />,
      tint: "text-sky-600 dark:text-sky-400 bg-sky-500/10",
    },
    {
      label: "GitHub",
      value: "shahriyear",
      href: profile.links.github,
      icon: <GitHubIcon className="size-4" />,
      tint: "text-foreground bg-foreground/5",
    },
    {
      label: "Resume",
      value: "Download Resume (PDF)",
      href: profile.links.resume,
      icon: <Download className="size-4" />,
      tint: "text-brand bg-brand/10",
    },
  ];

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      background="glow"
      title="Let's work together"
      description="Open to full-time remote backend roles in payments and fintech, with EU or US overlap."
    >
      <Reveal className="relative">
        <div
          aria-hidden="true"
          className="absolute -inset-x-4 -inset-y-8 -z-10 rounded-[3rem] sm:-inset-x-10 bg-gradient-to-r from-brand/20 via-fuchsia-400/10 to-brand-2/20 blur-3xl"
        />
        <div className="gradient-ring">
          <div className="gradient-ring-inner relative overflow-hidden">
            <div
              aria-hidden="true"
              className="bg-grid absolute inset-0 opacity-40 [mask-image:linear-gradient(to_right,#000,transparent_60%)]"
            />
            <div className="relative grid grid-cols-1 md:grid-cols-[1.15fr_1fr]">
              {/* Email */}
              <div className="flex min-w-0 flex-col justify-center p-5 sm:p-8">
                <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-2 text-white shadow-md shadow-brand/30">
                  <Mail className="size-5" />
                </span>
                <h3 className="mt-5 text-xl font-semibold tracking-tight">Email is the best way to reach me</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Based in {profile.location} (GMT+6), comfortable with EU and US hours.
                </p>

                <div className="mt-6 flex items-center gap-2 rounded-xl border bg-background/80 p-1.5 pl-4 shadow-sm backdrop-blur transition-colors focus-within:border-brand/50 hover:border-brand/40">
                  <span
                    ref={emailRef}
                    className="min-w-0 flex-1 truncate font-mono text-sm select-all sm:text-base"
                  >
                    {profile.email}
                  </span>
                  <Button
                    type="button"
                    size="sm"
                    variant={copied ? "secondary" : "outline"}
                    onClick={copyEmail}
                    aria-label={copied ? "Email copied" : "Copy email address"}
                    className={cn(
                      "h-9 w-[5.5rem] shrink-0 transition-colors sm:h-7",
                      copied && "text-emerald-600 dark:text-emerald-400",
                    )}
                  >
                    {copied ? (
                      <Check data-icon="inline-start" className="animate-in zoom-in-50" />
                    ) : (
                      <Copy data-icon="inline-start" />
                    )}
                    {copied ? "Copied" : "Copy"}
                  </Button>
                </div>

                <div className="mt-4">
                  <Button size="lg" className="h-11 w-full shadow-lg shadow-brand/20 sm:h-9 sm:w-auto" asChild>
                    <a href={`mailto:${profile.email}`}>
                      Send an email
                      <ArrowUpRight data-icon="inline-end" />
                    </a>
                  </Button>
                </div>
              </div>

              {/* Other channels */}
              <div className="border-t p-3 sm:p-4 md:border-t-0 md:border-l">
                <p className="px-3 pt-3 pb-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                  Or find me on
                </p>
                <ul>
                  {channels.map((c) => (
                    <li key={c.label}>
                      <ExternalLink
                        href={c.href}
                        className="group flex min-h-14 items-center gap-3 rounded-lg p-3 transition-colors hover:bg-muted/60"
                      >
                        <span className={cn("grid size-9 shrink-0 place-items-center rounded-lg", c.tint)}>
                          {c.icon}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium">{c.label}</span>
                          <span className="block text-sm break-words text-muted-foreground">{c.value}</span>
                        </span>
                        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                      </ExternalLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
