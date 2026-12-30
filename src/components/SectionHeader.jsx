import { Reveal } from './MotionPrimitives';

export default function SectionHeader({ index, eyebrow, title, accent, titleEnd = '', accentTone = 'brand', description, meta }) {
  const accentColor = accentTone === 'success' ? 'text-success' : 'text-brand';
  const dotColor = accentTone === 'success' ? 'bg-success' : 'bg-brand';

  return (
    <Reveal className="mb-10 border-b border-line-soft pb-7 sm:mb-12 sm:pb-8">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-7">
          <div className="mb-3 inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.14em] text-muted uppercase">
            <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
            <span className="tnum text-ink">{index}</span>
            <span className="text-line">/</span>
            <span>{eyebrow}</span>
          </div>

          <h2 className="text-3xl font-extrabold leading-[1.1] tracking-[-0.8px] sm:text-[40px]">
            {title}{' '}
            <span className={`inline-block pr-1 italic ${accentColor}`}>{accent}</span>
            {titleEnd ? ` ${titleEnd}` : ''}
          </h2>
        </div>

        <div className="flex flex-col justify-end gap-3 lg:col-span-5 lg:border-l lg:border-line-soft lg:pl-7">
          <p className="text-sm leading-relaxed text-muted sm:text-[15px]">{description}</p>
          {meta && <div className="flex flex-wrap items-center gap-2">{meta}</div>}
        </div>
      </div>
    </Reveal>
  );
}
