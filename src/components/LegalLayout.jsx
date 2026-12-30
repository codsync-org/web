import { Reveal } from './MotionPrimitives';

export default function LegalLayout({ badge = 'Legal', title, subtitle, toc, children }) {
  return (
    <main>
      <section className="border-b border-line-soft bg-gradient-to-b from-brand/[0.06] to-transparent py-12">
        <Reveal className="mx-auto max-w-6xl px-4 sm:px-6" y={18}>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-brand-soft px-3.5 py-1.5 text-xs font-semibold tracking-wide text-brand-strong">
            {badge}
          </span>
          <h1 className="mt-3.5 mb-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
          <p className="text-sm text-muted sm:text-[15px]">{subtitle}</p>
        </Reveal>
      </section>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[240px_1fr] lg:items-start">
        <aside
          aria-label="Sections"
          className="hidden flex-col gap-1.5 rounded-2xl border border-line bg-surface p-3.5 lg:sticky lg:top-20 lg:flex"
        >
          <strong className="px-2 py-1 text-[11px] font-bold tracking-wider text-muted uppercase">
            On this page
          </strong>
          {toc.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-lg px-2.5 py-2 text-[13px] font-medium text-muted transition hover:bg-elevated hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </aside>

        <Reveal className="min-w-0" delay={0.08} y={16}>
          {children}
        </Reveal>
      </div>
    </main>
  );
}
