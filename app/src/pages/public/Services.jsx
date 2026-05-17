import { Link } from 'react-router-dom';
import Hero from '@/components/sections/Hero';
import SectionHead from '@/components/sections/SectionHead';
import CTABanner from '@/components/sections/CTABanner';
import { SERVICES, PROCESS_STEPS } from '@/data/services';
import { ArrowLeft } from 'lucide-react';
import clsx from 'clsx';

export default function Services() {
  return (
    <>
      <Hero
        eyebrow="خدماتنا"
        title={
          <>
            <span className="block">
              خدمات{' '}
              <span className="text-brand-orange" style={{ textShadow: '3px 4px 0 #65C8D0, 7px 8px 0 #0F0830' }}>
                احترافية
              </span>
            </span>
            <span className="block mt-2">
              تليق بـ{' '}
              <span className="text-brand-teal" style={{ textShadow: '3px 4px 0 #F15A24, 7px 8px 0 #0F0830' }}>
                طموحك
              </span>
            </span>
          </>
        }
        subtitle="باقة متكاملة من الخدمات الرقمية مصمّمة لتدعم حضورك الرقمي بإتقان — من الموقع لأول حملة إعلانية."
        actions={
          <>
            <a href="https://wa.me/201500156690" className="btn-primary">
              اطلب استشارة <ArrowLeft size={16} />
            </a>
            <Link to="/pricing" className="btn-ghost">شوف الأسعار</Link>
          </>
        }
        visual={
          <div className="relative aspect-square max-w-md mx-auto">
            <div className="absolute inset-0 grid grid-cols-2 gap-4 p-8">
              {SERVICES.map((s, i) => (
                <div
                  key={s.id}
                  className={clsx(
                    'rounded-2xl border-[2.5px] border-white flex items-center justify-center text-4xl',
                    'animate-[float_4s_ease-in-out_infinite]',
                    s.color === 'orange' && 'bg-brand-orange shadow-brutal',
                    s.color === 'teal' && 'bg-brand-teal shadow-brutal-orange',
                    s.color === 'purple' && 'bg-brand-purple shadow-brutal-teal',
                    s.color === 'ink' && 'bg-brand-ink shadow-brutal-orange'
                  )}
                  style={{ animationDelay: `${i * 0.5}s` }}
                >
                  {s.icon}
                </div>
              ))}
            </div>
            <style>{`
              @keyframes float {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-10px); }
              }
            `}</style>
          </div>
        }
      />

      {/* SERVICE BLOCKS */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          {SERVICES.map((service, i) => {
            const reverse = i % 2 === 1;
            return (
              <div
                key={service.id}
                className={clsx(
                  'grid lg:grid-cols-2 gap-10 items-center',
                  reverse && 'lg:[direction:ltr]'
                )}
              >
                {/* Content */}
                <div className={reverse ? 'lg:[direction:rtl]' : ''}>
                  <span className="font-mono text-xs tracking-widest opacity-60">{service.tag} · {service.short}</span>
                  <h3 className="font-display font-black text-3xl md:text-4xl mt-3 leading-tight">
                    {service.name}
                  </h3>
                  <p className="opacity-80 mt-4 leading-relaxed">{service.description}</p>

                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.features.slice(0, 6).map((f, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm">
                        <span className="w-5 h-5 rounded-full bg-brand-teal text-brand-purple-deep flex items-center justify-center text-xs font-black border border-white">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.techBadges.map(b => (
                      <span key={b} className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-white/10 border border-white/30">
                        {b}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6">
                    <Link to={`/${service.slug}`} className="btn-primary">
                      تفاصيل + الأسعار <ArrowLeft size={16} />
                    </Link>
                  </div>
                </div>

                {/* Visual placeholder */}
                <div className={clsx(
                  'aspect-square max-w-md mx-auto rounded-3xl border-[2.5px] border-brand-ink flex items-center justify-center text-9xl',
                  service.color === 'orange' && 'bg-brand-orange shadow-brutal-teal',
                  service.color === 'teal' && 'bg-brand-teal shadow-brutal-orange',
                  service.color === 'purple' && 'bg-brand-purple shadow-brutal-orange',
                  service.color === 'ink' && 'bg-brand-ink shadow-brutal-orange'
                )}>
                  {service.icon}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-16 bg-brand-teal text-brand-purple-deep">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHead
            eyebrow="آلية العمل"
            title={
              <>
                من <span className="text-brand-purple">الفكرة</span> للإطلاق
              </>
            }
            desc="منهجية عمل واضحة من 4 مراحل — مفيش مفاجآت، مفيش تأخير."
            light={false}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className="bg-white rounded-2xl border-[2.5px] border-brand-ink p-6 shadow-brutal hover:-translate-x-1 hover:-translate-y-1 transition">
                <div className="font-display font-black text-5xl italic text-brand-orange leading-none" style={{ textShadow: '2px 3px 0 #0F0830' }}>
                  {step.num}
                </div>
                <h4 className="font-display font-black text-lg mt-3">{step.title}</h4>
                <p className="text-sm opacity-80 mt-2">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="عاوز تبدأ؟ خلّينا نسمعك"
        highlight="نسمعك"
        subtitle="احكيلنا عن مشروعك وهنرجعلك في 24 ساعة بعرض مخصص"
        primaryText="ابدأ مشروعك"
      />
    </>
  );
}
