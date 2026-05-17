/**
 * Animated marquee strip — used between sections.
 *
 * Props:
 *  items: Array<{text, variant?: 'default' | 'teal' | 'orange'}>
 */
export default function Marquee({ items }) {
  // Double items for seamless loop
  const repeated = [...items, ...items];

  return (
    <div className="bg-brand-ink overflow-hidden border-y-2 border-brand-orange py-3">
      <div className="flex gap-12 animate-[scroll_25s_linear_infinite] whitespace-nowrap font-display font-black text-xl md:text-2xl">
        {repeated.map((item, i) => (
          <span
            key={i}
            className={
              item.variant === 'teal' ? 'text-brand-teal' :
              item.variant === 'orange' ? 'text-brand-orange' :
              'text-white'
            }
          >
            {item.text}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(50%); }
        }
      `}</style>
    </div>
  );
}
