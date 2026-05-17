import clsx from 'clsx';

/**
 * Section heading — eyebrow + title + optional description.
 */
export default function SectionHead({ eyebrow, title, desc, align = 'center', light = true }) {
  return (
    <div className={clsx('mb-12', align === 'center' && 'text-center')}>
      {eyebrow && (
        <span className={clsx(
          'inline-block font-mono text-xs tracking-widest text-brand-orange',
          light ? 'opacity-70' : 'opacity-90'
        )}>
          — {eyebrow}
        </span>
      )}
      <h2 className="font-display font-black text-3xl md:text-4xl lg:text-5xl mt-3 leading-tight">
        {title}
      </h2>
      {desc && (
        <p className={clsx(
          'mt-4 max-w-2xl leading-relaxed',
          light ? 'opacity-80' : 'opacity-90',
          align === 'center' && 'mx-auto'
        )}>
          {desc}
        </p>
      )}
    </div>
  );
}
