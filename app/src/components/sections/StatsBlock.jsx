import clsx from 'clsx';

/**
 * Stats block — 4 cells with rich hover effects.
 */
export default function StatsBlock({ stats }) {
  return (
    <section className="py-12 bg-brand-purple">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => {
            const isTeal = i % 2 === 1;
            const isInk = i >= 2;
            return (
              <div
                key={i}
                className={clsx(
                  'group relative overflow-hidden text-right rounded-2xl border-[2.5px] border-white p-6 transition-all duration-300',
                  isInk ? 'bg-brand-purple-deep' : 'bg-brand-purple-deep',
                  isTeal ? 'shadow-brutal-teal hover:shadow-[12px_12px_0_#65C8D0]' : 'shadow-brutal-orange hover:shadow-[12px_12px_0_#F15A24]',
                  'hover:-translate-x-1 hover:-translate-y-1 cursor-pointer'
                )}
              >
                {/* Shine sweep */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-l from-transparent via-white/10 to-transparent" />

                <div
                  className={clsx(
                    'relative font-display font-black italic text-4xl lg:text-5xl leading-none',
                    isTeal ? 'text-brand-teal' : 'text-brand-orange'
                  )}
                  style={{
                    textShadow: isTeal ? '2px 3px 0 #0F0830' : '2px 3px 0 #5C15CC',
                  }}
                >
                  {s.value}{s.suffix}
                </div>
                <div className="relative text-xs font-bold mt-3 opacity-90 group-hover:text-brand-orange transition">
                  {s.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
