import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import clsx from 'clsx';

/**
 * Final CTA banner — orange background, big text, action button.
 *
 * Props:
 *  title:       string  - "جاهز تبدأ مشروعك؟"
 *  highlight:   string  - the word inside <span class="ko">
 *  subtitle:    string
 *  primaryText: string  (default "اطلب عرض مخصص")
 *  primaryHref: string
 *  compact:     boolean (default false)
 */
export default function CTABanner({
  title,
  highlight,
  subtitle,
  primaryText = 'اطلب عرض مخصص',
  primaryHref = '/contact',
  compact = false,
}) {
  // Split title around highlight word
  const parts = highlight ? title.split(highlight) : [title];

  return (
    <section className={clsx(
      'bg-brand-orange relative overflow-hidden',
      compact ? 'py-12' : 'py-16'
    )}>
      {/* Decorative cubes */}
      <div className="absolute inset-0 pointer-events-none opacity-15">
        <div className="absolute top-6 right-10 w-16 h-16 bg-white/20 rounded-xl rotate-12" />
        <div className="absolute bottom-6 left-10 w-12 h-12 bg-white/20 rounded-xl -rotate-12" />
        <div className="absolute top-1/2 left-1/4 w-10 h-10 bg-white/20 rounded-xl rotate-45" />
      </div>

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <h2 className={clsx(
          'font-display font-black leading-tight',
          compact ? 'text-2xl md:text-4xl' : 'text-3xl md:text-5xl'
        )}>
          {parts[0]}
          {highlight && (
            <span
              className="inline-block mx-1"
              style={{ color: '#0F0830', textShadow: '3px 4px 0 #fff' }}
            >
              {highlight}
            </span>
          )}
          {parts[1]}
        </h2>

        {subtitle && (
          <p className={clsx('opacity-95 mt-4', compact ? 'text-sm' : 'text-base')}>
            {subtitle}
          </p>
        )}

        <div className="mt-6 flex gap-3 justify-center flex-wrap">
          {primaryHref.startsWith('http') ? (
            <a href={primaryHref} className="btn-dark">
              {primaryText} <ArrowLeft size={16} />
            </a>
          ) : (
            <Link to={primaryHref} className="btn-dark">
              {primaryText} <ArrowLeft size={16} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
