import { Shader, ChromaFlow, Swirl } from "@/components/shader-components";
import { CustomCursor } from "@/components/custom-cursor";
import { GrainOverlay } from "@/components/grain-overlay";
import { MagneticButton } from "@/components/magnetic-button";
import { ApplicationForm } from "@/components/application-form";
import { roleCache } from "@/lib/role-cache";
import { useRef, useEffect, useState } from "react";
import { useLocation } from "wouter";

export default function Home() {
  const [, navigate] = useLocation();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [currentSection, setCurrentSection] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeBenefitTab, setActiveBenefitTab] = useState(0);
  const shaderContainerRef = useRef<HTMLDivElement>(null);
  const scrollThrottleRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 300);

    const hash = window.location.hash;
    if (hash === "#apply") {
      setTimeout(() => scrollToSection(4), 500);
    }

    return () => {
      clearTimeout(timer);
    };
  }, []);

  const scrollToSection = (index: number) => {
    const container = scrollContainerRef.current;
    if (container) {
      const sections = container.querySelectorAll("section");
      const section = sections[index] as HTMLElement;
      if (section) {
        container.scrollTo({
          top: section.offsetTop,
          behavior: "smooth",
        });
        setCurrentSection(index);
      }
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (scrollThrottleRef.current) return;

      scrollThrottleRef.current = requestAnimationFrame(() => {
        if (!scrollContainerRef.current) {
          scrollThrottleRef.current = undefined;
          return;
        }

        const sectionHeight = scrollContainerRef.current.offsetHeight;
        const scrollTop = scrollContainerRef.current.scrollTop;
        const newSection = Math.round(scrollTop / sectionHeight);

        if (
          newSection !== currentSection &&
          newSection >= 0 &&
          newSection <= 4
        ) {
          setCurrentSection(newSection);
        }

        scrollThrottleRef.current = undefined;
      });
    };

    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll, { passive: true });
    }

    return () => {
      if (container) {
        container.removeEventListener("scroll", handleScroll);
      }
      if (scrollThrottleRef.current) {
        cancelAnimationFrame(scrollThrottleRef.current);
      }
    };
  }, [currentSection]);

  const roles = [
    {
      title: "Digital Marketing",
      description: "Master organic growth & hybrid strategies",
    },
    {
      title: "Script Writing",
      description: "Craft compelling narratives & content",
    },
    {
      title: "Blogging",
      description: "Create engaging blog content & articles",
    },
    {
      title: "Video Editing",
      description: "Edit and produce stunning video content",
    },
    {
      title: "2D & 3D Rendering",
      description: "Design visual assets & animations",
    },
    {
      title: "Photo & Videography",
      description: "Capture and create visual stories",
    },
  ];

  useEffect(() => {
    roleCache.preloadRoles(roles);
  }, []);

  return (
    <main className="relative h-screen w-full overflow-hidden bg-background">
      <CustomCursor />

      <div
        ref={shaderContainerRef}
        className={`fixed inset-0 z-0 transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"}`}
        style={{ contain: "strict" }}
      >
        <Shader className="h-full w-full">
          <ChromaFlow intensity={0.5} opacity={0.4} />
          <Swirl speed={0.4} opacity={0.2} />
        </Shader>
        <GrainOverlay opacity={0.03} />
      </div>

      <nav
        className={`fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-6 py-6 transition-opacity duration-700 md:px-12 ${isLoaded ? "opacity-100" : "opacity-0"}`}
      >
        <button
          onClick={() => scrollToSection(0)}
          className="flex items-center gap-2 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground rounded-sm"
          aria-label="Close MA Home"
        >
          <span className="font-sans text-lg font-semibold tracking-tight text-foreground">
            Close MA
          </span>
        </button>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Main navigation"
        >
          {["Home", "Roles", "About Us", "Benefits", "Apply"].map(
            (item, index) => (
              <button
                key={item}
                onClick={() => scrollToSection(index)}
                aria-current={currentSection === index ? "page" : undefined}
                className={`group relative font-mono text-xs font-light transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground rounded-sm ${currentSection === index ? "text-foreground" : "text-foreground/60 hover:text-foreground/80"}`}
              >
                {item}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-foreground transition-all duration-300 ${currentSection === index ? "w-full" : "w-0 group-hover:w-full"}`}
                />
              </button>
            ),
          )}
        </nav>

        <MagneticButton
          variant="secondary"
          size="default"
          onClick={() => scrollToSection(4)}
        >
          Apply
        </MagneticButton>
      </nav>

      <div
        ref={scrollContainerRef}
        data-scroll-container
        className={`relative z-10 h-screen overflow-y-auto overflow-x-hidden snap-y snap-proximity scroll-pt-24 transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"}`}
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {/* Hero Section */}
        <section className="relative flex h-screen min-h-[600px] w-full shrink-0 snap-start flex-col justify-center px-6 pb-16 pt-24 md:justify-end md:px-12 md:pb-24 md:pt-40 lg:px-16">
          <div className="max-w-5xl">
            <h5 className="mb-4 animate-in fade-in slide-in-from-bottom-8 font-sans text-5xl font-light leading-[1.05] tracking-tight text-foreground duration-1000 sm:text-6xl md:text-8xl lg:text-9xl">
              At Close MA, <br className="hidden md:block" />
              We Are Hiring.
            </h5>
            <p className="mb-10 max-w-xl animate-in fade-in slide-in-from-bottom-4 font-sans text-sm text-foreground/40 duration-1000 delay-200 sm:text-base md:text-lg">
              Join Close MA's internship program and grow alongside a team of
              like-minded creatives. Work with us on real projects, learn from
              industry professionals, and build your creative portfolio.
            </p>
            <div className="flex animate-in fade-in slide-in-from-bottom-4 flex-col gap-3 duration-1000 delay-300 sm:flex-row sm:items-center">
              <MagneticButton
                variant="primary"
                onClick={() => scrollToSection(4)}
                aria-label="Apply Now - Open application section"
              >
                Apply Now
              </MagneticButton>
              <MagneticButton
                variant="ghost"
                onClick={() => scrollToSection(1)}
                aria-label="Explore Roles - View available internship positions"
              >
                Explore Roles
              </MagneticButton>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-in fade-in duration-1000 delay-500 hidden md:block">
            <div className="flex flex-col items-center gap-2">
              <p className="font-mono text-xs text-foreground/50">
                Scroll / Swipe
              </p>
              <div className="h-8 w-px bg-foreground/20" />
            </div>
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-in fade-in duration-1000 delay-500 md:hidden">
            <div className="flex flex-col items-center gap-2">
              <p className="font-mono text-xs text-foreground/50">
                Swipe to explore
              </p>
              <div className="flex gap-2">
                <div className="h-1 w-1 rounded-full bg-foreground/40" />
                <div className="h-1 w-1 rounded-full bg-foreground/20" />
                <div className="h-1 w-1 rounded-full bg-foreground/20" />
              </div>
            </div>
          </div>
        </section>

        {/* Roles Section */}
        <section className="flex min-h-screen w-full shrink-0 snap-start flex-col items-center justify-start md:justify-center px-6 pb-16 pt-24 md:pb-24 md:pt-40 md:px-12 lg:px-16">
          <div className="flex w-full flex-col">
            <div className="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700 sm:mb-14 md:mb-20">
              <h2 className="mb-2 font-sans text-4xl font-light tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
                Find Your Fit
              </h2>
              <p className="font-mono text-xs text-foreground/60 md:text-sm">
                / Click to explore each role in detail
              </p>
            </div>

            <div className="grid w-full max-w-5xl grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 md:gap-8">
              {roles.map((role, idx) => (
                <button
                  key={idx}
                  onClick={() =>
                    navigate(
                      `/roles/${role.title
                        .toLowerCase()
                        .replace(/\s+&\s+/g, "-")
                        .replace(/\s+/g, "-")}`,
                    )
                  }
                  className="animate-in fade-in slide-in-from-bottom-4 group relative flex flex-col items-start justify-between rounded-xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-500 hover:border-white/30 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white sm:p-8 text-left"
                  style={{ animationDelay: `${idx * 150}ms` }}
                  aria-label={`View ${role.title} role details`}
                >
                  <div>
                    <h3 className="mb-2 text-left font-sans text-lg font-light text-foreground transition-transform duration-300 group-hover:translate-x-1 sm:text-xl md:text-2xl lg:text-3xl">
                      {role.title}
                    </h3>
                    <p className="text-left font-mono text-xs text-foreground/50 sm:text-xs md:text-sm">
                      {role.description}
                    </p>
                  </div>
                  <div className="mt-5 self-end font-mono text-xs text-foreground/40 transition-opacity duration-300 group-hover:text-foreground/70">
                    Learn more →
                  </div>
                </button>
              ))}
            </div>

            <p className="mt-12 font-mono text-xs text-foreground/40 sm:text-xs md:mt-16 md:text-sm">
              Not sure which role is for you? / Apply anyway—tell us what
              excites you
            </p>
          </div>
        </section>

        {/* About Section */}
        <section className="flex min-h-screen w-full shrink-0 snap-start items-start md:items-center px-6 pb-16 pt-24 md:pb-24 md:pt-40 md:px-12 lg:px-16">
          <div className="mx-auto w-full max-w-4xl">
            <div className="mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <h2 className="mb-4 font-sans text-4xl font-light tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
                Who We Are
              </h2>
              <p className="font-mono text-sm text-foreground/40 md:text-base">
                / The Close MA Philosophy
              </p>
            </div>

            <div className="space-y-10 md:space-y-12">
              <div className="animate-in fade-in slide-in-from-bottom-4 max-w-3xl font-sans text-sm leading-relaxed text-foreground/75 duration-700 delay-150 sm:text-base md:text-lg md:leading-relaxed">
                <p className="mb-6">
                  Close MA was built around a simple frustration:
                </p>
                <p className="mb-6">
                  A lot of genuinely creative people never really get the space
                  to understand how good they could become.
                </p>
                <p className="mb-6">
                  Too often, creative work becomes repetitive. Somewhere in
                  between, the person behind the work slowly stops
                  experimenting, growing, or thinking beyond execution.
                </p>
                <p>We wanted to build something that feels different.</p>
              </div>
              <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
                  <h4 className="mb-4 font-sans text-xl font-light text-foreground sm:text-2xl md:text-3xl">
                    Impact
                  </h4>
                  <div className="font-sans text-sm leading-relaxed text-foreground/60 sm:text-base">
                    <p className="mb-4">
                      We care about making work that actually matters.
                    </p>
                    <p className="mb-4">
                      Not content for the sake of staying busy.
                    </p>
                    <p className="mb-4">
                      We care about ideas that feel culturally relevant,
                      visually thoughtful, and something that tells a story.
                      That also means trusting people early.
                    </p>
                    <p>
                      The best creative work usually happens when people are
                      given enough ownership to contribute, experiment, and
                      shape outcomes instead of simply following instructions.
                    </p>
                  </div>
                </div>
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-450">
                  <h4 className="mb-4 font-sans text-xl font-light text-foreground sm:text-2xl md:text-3xl">
                    Career Growth
                  </h4>
                  <div className="font-sans text-sm leading-relaxed text-foreground/60 sm:text-base">
                    <p className="mb-4">
                      Creative work changes quickly. The people who grow in this
                      field are usually the ones who stay curious, adapt fast,
                      and build strong creative instincts over time.
                    </p>
                    <p>
                      Understanding why something works, how ideas evolve, how
                      creative decisions get made, and how to navigate
                      fast-moving projects without losing your taste or
                      perspective.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Studio Life (Benefits) Section */}
        <section className="flex min-h-screen w-full shrink-0 snap-start flex-col items-center justify-start md:justify-center px-6 pb-16 pt-24 md:pb-24 md:pt-40 md:px-12 lg:px-16">
          <div className="mx-auto w-full max-w-5xl">
            <div className="mb-20 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <h2 className="mb-4 font-sans text-5xl font-light tracking-tight text-foreground sm:text-7xl md:text-8xl lg:text-9xl">
                Studio Life
              </h2>
              <p className="font-mono text-sm uppercase tracking-widest text-foreground/30">
                / Life at Close MA
              </p>
            </div>

            <div className="flex flex-col gap-12">
              <div className="flex flex-row flex-wrap justify-start gap-4 md:gap-12 border-b border-foreground/5 pb-8">
                {[
                  { title: "Work & Experience", number: "01" },
                  { title: "Portfolio Work & Networking", number: "02" },
                  { title: "Financial Upside", number: "03" },
                ].map((tab, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveBenefitTab(idx)}
                    className={`group relative flex items-center gap-3 py-2 transition-all duration-500 focus-visible:outline-none ${activeBenefitTab === idx ? "opacity-100" : "opacity-30 hover:opacity-60"}`}
                  >
                    <span className="font-mono text-[10px] text-foreground/40">
                      {tab.number}
                    </span>
                    <span
                      className={`font-sans text-base md:text-lg tracking-tight transition-all ${activeBenefitTab === idx ? "font-normal" : "font-light"}`}
                    >
                      {tab.title}
                    </span>
                    <div
                      className={`absolute -bottom-8 left-0 h-0.5 bg-foreground transition-all duration-700 ${activeBenefitTab === idx ? "w-full" : "w-0"}`}
                    />
                  </button>
                ))}
              </div>

              <div className="relative min-h-[550px] mt-8 md:min-h-[400px]">
                {[
                  {
                    title: "Work & Experience",
                    description:
                      "You'll see what most internships never show you: how things actually get built behind the scenes. How campaigns are structured. (i) How clients are pitched. (ii) How a distributed creative team operates. (iii) How ideas move from messy conversations into shipped work. The goal isn't to make you feel comfortable. It's to make you meaningfully better.",
                  },
                  {
                    title: "Portfolio Work & Networking",
                    description:
                      'The campaigns you help shape, the edits you ship, the writing you publish, the creative work you touch — it becomes part of a portfolio you can actually show people. Not "assisted with marketing." Actual work, Clients, Creators, Collaborators, Investors, Operators.',
                  },
                  {
                    title: "Financial Upside",
                    description:
                      "We're building this with long-term people in mind. When we close our seed round, we'll be transparent about where things stand. The founding cohort gets first preference for paid full-time roles at above-market rates. Beyond base pay, performance bonuses are tied to things you can actually influence: Content that performs. Campaigns that outperform expectations. Work that helps close clients. Ideas that genuinely move things forward. That's a much fairer system for creative people.",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className={`transition-all duration-700 ${
                      activeBenefitTab === idx
                        ? "opacity-100 translate-y-0 relative z-10"
                        : "opacity-0 translate-y-8 absolute inset-0 z-0 pointer-events-none"
                    }`}
                  >
                    <article className="max-w-3xl">
                      <h3 className="mb-8 font-sans text-3xl font-light text-foreground sm:text-5xl md:text-6xl tracking-tight leading-tight">
                        {item.title}
                      </h3>
                      <p className="font-sans text-base leading-relaxed text-foreground/60 sm:text-xl md:text-2xl lg:leading-relaxed">
                        {item.description}
                      </p>
                    </article>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 border-t border-foreground/10 pt-12 md:mt-24 md:pt-16">
              <div className="max-w-2xl">
                <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/30">
                  Behind the scenes
                </p>
                <p className="text-sm italic leading-relaxed text-foreground/40">
                  We built this platform in a rush for urgent hiring. There
                  might be some rough edges, but we're focused on talent over
                  perfect pixels. If you spot anything broken, let us know—we
                  ship fast and fix faster.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Application Section */}
        <section
          id="apply"
          className="flex min-h-screen w-full shrink-0 snap-start flex-col items-center justify-start md:justify-center px-6 pb-16 pt-24 md:pb-24 md:pt-40 md:px-12 lg:px-16"
        >
          <div className="mx-auto w-full max-w-5xl">
            <div className="mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <h2 className="mb-6 font-sans text-5xl font-light tracking-tighter text-foreground sm:text-7xl md:text-8xl lg:text-9xl">
                Apply Now
              </h2>
              <p className="max-w-xl font-sans text-base text-foreground/50 md:text-lg">
                Join a team where your work actually ships. Tell us what drives
                you and why you're the right fit for Close MA.
              </p>
            </div>

            <div className="mx-auto max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
              <div className="rounded-3xl border border-foreground/5 bg-foreground/[0.02] p-8 backdrop-blur-xl sm:p-10 md:p-12 lg:p-16 ring-1 ring-white/5 shadow-2xl">
                <ApplicationForm />
              </div>
            </div>

            <div className="mt-12 border-t border-foreground/5 pt-12 flex flex-col items-center gap-6 text-center md:mt-24">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-foreground/30">
                Direct Contact
              </p>
              <div className="flex flex-col items-center gap-2">
                <a
                  href="mailto:closema.info@gmail.com"
                  className="group relative font-sans text-xl font-light text-foreground transition-colors hover:text-primary md:text-3xl"
                >
                  closema.info@gmail.com
                  <span className="absolute -bottom-2 left-0 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <section className="flex w-full shrink-0 snap-start flex-col items-center justify-center border-t border-foreground/10 px-6 py-12 md:px-12 lg:px-16">
          <div className="flex w-full flex-col items-center justify-between gap-8 md:flex-row">
            <div className="text-center md:text-left">
              <h3 className="mb-1 font-sans text-lg font-light text-foreground md:text-xl">
                Close MA
              </h3>
              <p className="font-mono text-xs text-foreground/50">
                Revolutionizing organic marketing
              </p>
            </div>
            <div className="flex flex-col items-center gap-4 md:flex-row md:gap-8">
              <a
                href="mailto:closema.info@gmail.com"
                className="font-mono text-xs text-foreground/70 transition-colors hover:text-foreground md:text-sm"
                aria-label="Email Close MA"
              >
                closema.info@gmail.com
              </a>
              <span className="hidden text-foreground/20 md:block">•</span>
              <a
                href="https://instagram.com/closema.needsintern"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-foreground/70 transition-colors hover:text-foreground md:text-sm"
                aria-label="Follow Close MA on Instagram"
              >
                @closema.needsintern
              </a>
            </div>
            <p className="font-mono text-[10px] text-foreground/30 md:text-xs">
              © {new Date().getFullYear()} Close MA. All rights reserved.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
