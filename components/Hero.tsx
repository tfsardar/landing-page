"use client";

import { useEffect, useRef } from "react";
import { ClipboardList, LineChart, FlaskConical } from "lucide-react";
import { gsap } from "@/lib/gsap";

const BADGES = [
  {
    icon: ClipboardList,
    title: "Care Plans",
    sub: "Structured & tracked",
    gradient: "linear-gradient(135deg, var(--color-coral), var(--color-coral-dim))",
  },
  {
    icon: LineChart,
    title: "Progress Metrics",
    sub: "Data-driven results",
    gradient: "linear-gradient(135deg, var(--color-teal), var(--color-teal-dim))",
  },
  {
    icon: FlaskConical,
    title: "Clinical Rigor",
    sub: "Evidence-based",
    gradient: "linear-gradient(135deg, var(--color-lavender), var(--color-lavender-dim))",
  },
];

export default function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(
          ".hero-eyebrow, .hero-role, .hero-tagline, .hero-cta, .hero-badge, .hero-word span",
          { opacity: 1, y: 0, yPercent: 0 }
        );
        return;
      }

      gsap.fromTo(
        ".hero-word span",
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: "power4.out", delay: 0.2 }
      );

      gsap.fromTo(
        ".hero-eyebrow, .hero-role, .hero-tagline, .hero-cta",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, delay: 0.5, ease: "power3.out" }
      );

      gsap.fromTo(
        ".hero-badge",
        { opacity: 0, x: 24 },
        { opacity: 1, x: 0, duration: 0.8, stagger: 0.15, delay: 0.7, ease: "power3.out" }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = rootRef.current;
    const glow = glowRef.current;
    if (!el || !glow) return;
    const rect = el.getBoundingClientRect();
    gsap.to(glow, {
      x: e.clientX - rect.left - 250,
      y: e.clientY - rect.top - 250,
      duration: 0.6,
      ease: "power2.out",
    });
  }

  return (
    <section
      id="top"
      ref={rootRef}
      onMouseMove={handleMouseMove}
      className="relative isolate flex min-h-[92vh] items-center overflow-hidden bg-bg"
    >
      {/* gradient mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 18% 25%, rgba(255,122,87,0.16), transparent 45%), radial-gradient(circle at 82% 20%, rgba(167,139,250,0.14), transparent 50%), radial-gradient(circle at 70% 85%, rgba(31,199,154,0.16), transparent 50%)",
        }}
      />

      {/* cursor-follow glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute z-0 h-[500px] w-[500px] rounded-full blur-xl md:block hidden"
        style={{ background: "radial-gradient(circle, rgba(255,122,87,0.10), transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1.1fr_0.9fr] md:py-28">
        <div>
          <p className="hero-eyebrow flex items-center gap-2 rounded-full border border-teal/20 bg-teal/10 px-3.5 py-1.5 font-mono text-sm uppercase tracking-widest text-teal">
        
            Dietitian &amp; Nutrition Consultant
          </p>

          <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight md:text-6xl">
            {["Dietitan Hamail"].map((word) => (
              <span key={word} className="hero-word inline-block overflow-hidden align-top">
                <span className="text-gradient-hero inline-block">{word}&nbsp;</span>
              </span>
            ))}
          </h1>

          <p className="hero-role mt-4 text-base font-medium text-ink-soft">
            Human Nutrition &amp; Dietetics —{" "}
            <span className="border-b-2 border-gold text-gold">
              PMAS Arid Agriculture University
            </span>
          </p>

          <p className="hero-tagline mt-6 max-w-[46ch] text-base text-ink-soft">
            Evidence-based nutritional guidance to help you optimize your
            health, manage medical conditions through diet, and build a
            lifestyle that actually sticks.
          </p>

          <div className="hero-cta mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="rounded-full px-6 py-3 font-mono text-sm font-semibold text-forest-deep shadow-[0_14px_30px_-10px_rgba(255,122,87,0.4)] transition-transform duration-300 hover:-translate-y-1 active:translate-y-0"
              style={{ background: "linear-gradient(120deg, var(--color-coral), var(--color-gold))" }}
            >
              Book a Consultation
            </a>
            <a
              href="#expertise"
              className="rounded-full border border-line-strong px-6 py-3 font-mono text-sm text-ink transition-colors duration-300 hover:border-teal hover:bg-teal/10 hover:text-teal"
            >
              See My Expertise
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3.5">
          {BADGES.map(({ icon: Icon, title, sub, gradient }) => (
            <div
              key={title}
              className="hero-badge flex items-center gap-3.5 rounded-2xl border border-line bg-surface px-[18px] py-[14px] transition-all duration-300 hover:-translate-x-1 hover:border-line-strong"
            >
              <div
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl"
                style={{ background: gradient }}
              >
                <Icon aria-hidden="true" size={20} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">{title}</p>
                <p className="mt-0.5 text-xs text-ink-mute">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}