import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-bg">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-70"
        style={{ background: "radial-gradient(circle, rgba(255,122,87,0.12), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-4xl px-6 py-24 lg:px-8 lg:py-28">
        <Reveal stagger={0.1}>
          <p className="flex items-center gap-3 font-mono text-sm uppercase tracking-widest text-teal">
            Get in touch
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-ink md:text-4xl">
            Let&rsquo;s build a plan that fits your life.
          </h2>
          <p className="mt-6 max-w-[56ch] text-base text-ink-soft">
            Share a few details below and Hamail will personally follow up to
            schedule your consultation.
          </p>
        </Reveal>

        <Reveal className="mt-12" y={20} stagger={0}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}