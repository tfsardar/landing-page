"use client";

import { useRef } from "react";
import { ClipboardList, LineChart, FlaskConical, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import { gsap } from "@/lib/gsap";

type Competency = {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
};

const COMPETENCIES: Competency[] = [
  {
    icon: ClipboardList,
    title: "Specialized Diet Protocols",
    description:
      "Designing and managing therapeutic diets — carbohydrate counting, liquid diets, and tailored nutritional therapy for a range of medical conditions.",
    gradient: "linear-gradient(135deg, var(--color-coral), var(--color-coral-dim))",
  },
  {
    icon: LineChart,
    title: "Clinical Diet Modeling",
    description:
      "Structured, personalized meal plans built around specific health goals and the realities of an individual's lifestyle.",
    gradient: "linear-gradient(135deg, var(--color-teal), var(--color-teal-dim))",
  },
  {
    icon: FlaskConical,
    title: "Evidence-Based Nutrition",
    description:
      "Academic grounding in human nutrition, including research on amino acid synthesis and the nutritional value of traditional remedies.",
    gradient: "linear-gradient(135deg, var(--color-lavender), var(--color-lavender-dim))",
  },
];

function TiltCard({ competency }: { competency: Competency }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = competency.icon;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(card, {
      rotateY: x * 6,
      rotateX: -y * 6,
      duration: 0.4,
      ease: "power2.out",
      transformPerspective: 600,
    });
  }

  function handleMouseLeave() {
    const card = cardRef.current;
    if (!card) return;
    gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.5, ease: "power3.out" });
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="rounded-2xl border border-line bg-surface p-7 transition-colors duration-300 hover:border-line-strong"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div
        className="flex h-12 w-12 items-center justify-center rounded-[13px]"
        style={{ background: competency.gradient }}
      >
        <Icon aria-hidden="true" size={24} className="text-white" />
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-ink">
        {competency.title}
      </h3>
      <p className="mt-2 text-sm text-ink-soft">{competency.description}</p>
    </div>
  );
}

export default function Expertise() {
  return (
    <section id="expertise" className="border-b border-line bg-surface-2">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="max-w-2xl" stagger={0.1}>
          <p className="flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-teal">
            What I bring to the table
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-ink md:text-4xl">
            Clinical Competencies &amp; Expertise
          </h2>
        </Reveal>

        <Reveal className="mt-8 grid gap-6 md:grid-cols-3" stagger={0.15}>
          {COMPETENCIES.map((competency) => (
            <TiltCard key={competency.title} competency={competency} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}