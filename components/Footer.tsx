export default function Footer() {
  return (
    <footer className="no-print border-t border-line bg-forest-deep">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-gradient-gold font-display text-lg font-semibold">
            Hamail Noor Rashid
          </p>
          <p className="mt-2 text-base text-ink-soft">
            Human Nutrition &amp; Dietetics · Pakistan
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-base text-ink-soft">
         <a
  href="mailto:hamailnoor7@gmail.com?subject=Consultation Request"
  className="transition-colors duration-300 hover:text-coral"
  aria-label="Send an email to Hamail Noor Rashid"
>
  Email
</a>
          <a
            href="https://www.instagram.com/dn__hamail/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram (opens in a new tab)"
            className="transition-colors duration-300 hover:text-coral"
          >
            Instagram
          </a>
          <a
            href="#top"
            className="rounded-full border border-line-strong px-5 py-3 transition-colors duration-300 hover:border-coral hover:bg-coral/10 hover:text-coral"
          >
            Back to top
          </a>
        </div>
      </div>
      <div className="border-t border-line px-6 py-6 text-center font-mono text-xs uppercase tracking-wider text-ink-mute">
        Dietitian Hamail. Empowering healthier lifestyles through evidence-based nutrition. All rights reserved
      </div>
    </footer>
  );
}