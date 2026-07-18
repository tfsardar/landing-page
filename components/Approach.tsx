import { Activity, BrainCog, Repeat, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";

type Pillar = {
  icon: LucideIcon;
  title: string;
  description: string;
  border: string;
  gradient: string;
};

const PILLARS: Pillar[] = [
  {
    icon: Activity,
    title: "Metabolic Support",
    description:
      "Mitigating the effects of prolonged sitting through strategic, targeted nutrition.",
    border: "border-t-coral",
    gradient: "linear-gradient(135deg, var(--color-coral), var(--color-coral-dim))",
  },
  {
    icon: BrainCog,
    title: "Cognitive Performance",
    description:
      "Dietary interventions that support focus and energy through long work hours.",
    border: "border-t-teal",
    gradient: "linear-gradient(135deg, var(--color-teal), var(--color-teal-dim))",
  },
  {
    icon: Repeat,
    title: "Sustainable Habits",
    description:
      "Plans that are realistic, manageable, and actually fit a busy professional schedule.",
    border: "border-t-lavender",
    gradient: "linear-gradient(135deg, var(--color-lavender), var(--color-lavender-dim))",
  },
];

export default function Approach() {
  return (
    <section id="approach" className="border-b border-line bg-surface-2">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="max-w-2xl" stagger={0.1}>
          <p className="flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-teal">
            Philosophy
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-ink md:text-4xl">
            Approach to Client Care
          </h2>
          <p className="mt-6 max-w-[64ch] text-base text-ink-soft">
            A holistic approach that bridges clinical science and daily
            routine — built especially for professionals with sedentary,
            high-screen-time lifestyles.
          </p>
        </Reveal>

        <Reveal className="mt-12 grid gap-6 md:grid-cols-3" stagger={0.15}>
          {PILLARS.map(({ icon: Icon, title, description, border, gradient }) => (
            <div
              key={title}
              className={`rounded-xl border border-line border-t-[3px] ${border} bg-surface p-6 transition-transform duration-300 hover:-translate-y-1`}
            >
              <div
                className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px]"
                style={{ background: gradient }}
              >
                <Icon aria-hidden="true" size={19} className="text-white" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                {title}
              </h3>
              <p className="mt-2 text-sm text-ink-soft">{description}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}