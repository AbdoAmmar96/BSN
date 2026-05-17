import clsx from 'clsx';

/**
 * Reusable hero for non-home pages.
 *
 * Props:
 *  eyebrow:    string  - small label above title
 *  title:      ReactNode - main headline (can include highlights via <span>)
 *  subtitle:   string  - description below title
 *  visual:     ReactNode - optional right-side visual element
 *  actions:    ReactNode - buttons row
 *  stats:      Array<{value, label}> - optional mini stats row
 *  variant:    'default' | 'compact'
 */
export default function Hero({
  eyebrow,
  title,
  subtitle,
  visual,
  actions,
  stats,
  variant = 'default',
  children,
}) {
  return (
    <section className={clsx(
      'relative overflow-hidden',
      variant === 'compact' ? 'py-16 lg:py-20' : 'py-20 lg:py-28'
    )}>
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-1/4 w-96 h-96 rounded-full bg-brand-orange/10 blur-3xl" />
        <div className="absolute bottom-20 left-1/4 w-96 h-96 rounded-full bg-brand-teal/10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className={clsx(
          'grid gap-12 items-center',
          visual ? 'lg:grid-cols-2' : 'lg:grid-cols-1'
        )}>
          {/* Content */}
          <div className={visual ? '' : 'max-w-3xl mx-auto text-center'}>
            {eyebrow && (
              <span className="inline-block font-mono text-xs tracking-widest opacity-70 text-brand-orange mb-3">
                — {eyebrow}
              </span>
            )}

            <h1 className="font-display font-black text-4xl lg:text-6xl leading-[1.25]">
              {title}
            </h1>

            {subtitle && (
              <p className="mt-6 text-lg opacity-85 leading-relaxed max-w-xl">
                {subtitle}
              </p>
            )}

            {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}

            {stats && stats.length > 0 && (
              <div className="mt-10 flex flex-wrap gap-8">
                {stats.map((s, i) => (
                  <div key={i}>
                    <div className="font-display font-black text-3xl text-brand-orange italic">
                      {s.value}
                    </div>
                    <div className="text-xs opacity-70 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            )}

            {children}
          </div>

          {visual && <div className="relative">{visual}</div>}
        </div>
      </div>
    </section>
  );
}
