"use client";

import { useEffect, useRef } from "react";
import Reveal from "@/components/Reveal";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const EXPERIENCE = [
  {
    label: "Practice",
    title: "Clinical Practice",
    description:
      "Actively engaged in creating clinical diet plans for patients — including those managing diabetes — and supporting nutrition awareness programs.",
    dot: "bg-coral",
    labelColor: "text-coral",
  },
  {
    label: "Academics",
    title: "Academic Background",
    description:
      "Currently in the 6th semester of a BSc (Hons) in Human Nutrition & Dietetics, maintaining a high standard of academic rigor.",
    dot: "bg-teal",
    labelColor: "text-teal",
  },
];

export default function Experience() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !wrapRef.current || !fillRef.current) {
      if (fillRef.current) fillRef.current.style.height = "100%";
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(fillRef.current, {
        height: "100%",
        duration: 1.4,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top 75%",
        },
      });
    });

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section id="experience" className="border-b border-line bg-bg">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="max-w-2xl" stagger={0.1}>
          <p className="flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-teal">
            Track record
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-ink md:text-4xl">
            Professional Experience
          </h2>
        </Reveal>

        <div ref={wrapRef} className="relative mt-10 pl-8">
          <div className="absolute bottom-1.5 left-1.5 top-1.5 w-0.5 bg-line-strong">
            <div
              ref={fillRef}
              className="absolute left-0 top-0 h-0 w-full"
              style={{
                background:
                  "linear-gradient(180deg, var(--color-coral), var(--color-teal), var(--color-lavender))",
              }}
            />
          </div>

          <Reveal stagger={0.15}>
            {EXPERIENCE.map((item) => (
              <div key={item.title} className="relative pb-9 last:pb-0">
                <div
                  className={`absolute -left-8 top-1 h-3.5 w-3.5 rounded-full border-[3px] border-bg ${item.dot}`}
                />
                <p className={`font-mono text-xs uppercase tracking-wider ${item.labelColor}`}>
                  {item.label}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-[60ch] text-sm text-ink-soft">
                  {item.description}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}