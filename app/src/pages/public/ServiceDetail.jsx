import { Link, useParams, Navigate } from 'react-router-dom';
import Hero from '@/components/sections/Hero';
import SectionHead from '@/components/sections/SectionHead';
import CTABanner from '@/components/sections/CTABanner';
import { SERVICES } from '@/data/services';
import { Check, Star, ArrowLeft } from 'lucide-react';
import clsx from 'clsx';

const HIGHLIGHT_BY_ID = {
  web:       { kicker: 'الويب', highlight: 'احترافية',  ctaHl: 'موقعك' },
  ecommerce: { kicker: 'البيع', highlight: 'للبيع',     ctaHl: 'تبيع' },
  branding:  { kicker: 'الهوية', highlight: 'عنك',      ctaHl: 'بناء' },
  marketing: { kicker: 'النمو', highlight: 'مبيعات',   ctaHl: 'تنمو' },
};

export default function ServiceDetail({ serviceId }) {
  const params = useParams();
  const id = serviceId || params.serviceId;
  const service = SERVICES.find(s => s.id === id);

  if (!service) return <Navigate to="/services" replace />;

  const h = HIGHLIGHT_BY_ID[id] || {};

  return (
    <>
      <Hero
        eyebrow={`${service.tag} · ${service.name}`}
        title={
          <>
            <span className="block">
              {service.name.split(' ').slice(0, 1)}{' '}
              <span className="text-brand-orange" style={{ textShadow: '3px 4px 0 #65C8D0, 7px 8px 0 #0F0830' }}>
                {h.highlight || service.name.split(' ').slice(-1)[0]}
              </span>
            </span>
            <span className="block mt-2 text-2xl md:text-3xl opacity-90">{service.short}</span>
          </>
        }
        subtitle={service.description}
        actions={
          <>
            <a href="https://wa.me/201500156690" className="btn-primary">
              اطلب استشارة <ArrowLeft size={16} />
            </a>
            <Link to="/pricing" className="btn-ghost">شوف الباقات</Link>
          </>
        }
        visual={
          <div className={clsx(
            'aspect-square max-w-md mx-auto rounded-3xl border-[2.5px] border-brand-ink shadow-brutal-orange flex items-center justify-center text-[10rem]',
            service.color === 'orange' && 'bg-brand-orange',
            service.color === 'teal' && 'bg-brand-teal',
            service.color === 'purple' && 'bg-brand-purple',
            service.color === 'ink' && 'bg-brand-ink'
          )}>
            {service.icon}
          </div>
        }
      />

      {/* FEATURES */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHead
            eyebrow="إيه اللي بنقدمه"
            title={<>كل اللي محتاجه — <span className="text-brand-orange">في باقة واحدة</span></>}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {service.features.map((f, i) => (
              <div key={i} className="bg-white text-brand-ink rounded-2xl border-[2.5px] border-brand-ink p-5 shadow-brutal hover:-translate-y-1 hover:-translate-x-1 transition">
                <div className="w-10 h-10 rounded-xl bg-brand-teal border-2 border-brand-ink flex items-center justify-center mb-3">
                  <Check className="text-brand-purple-deep" size={18} strokeWidth={3} />
                </div>
                <div className="font-bold text-sm">{f}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2 justify-center">
            <span className="font-mono text-xs tracking-widest opacity-60 me-2">— التقنيات اللي بنستخدمها</span>
            {service.techBadges.map(b => (
              <span key={b} className="px-3 py-1.5 rounded-full text-xs font-mono font-bold bg-white/10 border border-white/30">
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING TIERS */}
      <section className="py-16 bg-brand-teal text-brand-purple-deep">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHead
            eyebrow="الباقات"
            title={<>اختار اللي <span className="text-brand-purple">يناسبك</span></>}
            light={false}
          />

          <div className="grid md:grid-cols-3 gap-6">
            {service.tiers.map(tier => (
              <div
                key={tier.tier}
                className={clsx(
                  'relative bg-white rounded-3xl border-[2.5px] border-brand-ink p-7 transition',
                  tier.highlight
                    ? 'shadow-brutal-orange lg:-translate-y-3 ring-4 ring-brand-orange/20'
                    : 'shadow-brutal hover:-translate-y-1',
                )}
              >
                {tier.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-orange text-white text-xs font-display font-black px-4 py-1.5 rounded-full border-2 border-brand-ink shadow-brutal-sm flex items-center gap-1">
                    <Star size={12} fill="white" /> الأكتر طلباً
                  </div>
                )}

                <h3 className="font-display font-black text-2xl">{tier.label}</h3>

                <div className="mt-3 pb-5 border-b-2 border-dashed border-brand-ink/15">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-display font-black italic text-5xl text-brand-orange" style={{ textShadow: '2px 3px 0 #0F0830' }}>
                      {tier.price}
                    </span>
                    <span className="font-mono text-sm opacity-70">{tier.priceNote}</span>
                  </div>
                  <span className="text-xs font-mono opacity-60">{tier.period}</span>
                </div>

                <ul className="space-y-3 mt-5 mb-6">
                  {tier.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="w-5 h-5 rounded-full bg-brand-teal text-brand-purple-deep flex items-center justify-center flex-shrink-0 mt-0.5 border border-brand-ink">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className={clsx(
                    'btn-brutal w-full justify-center text-sm',
                    tier.highlight ? 'bg-brand-orange text-white' : 'bg-brand-ink text-white border-white'
                  )}
                >
                  اطلب دلوقتي <ArrowLeft size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title={`جاهز ${h.ctaHl || 'تبدأ'} ${id === 'marketing' ? 'أونلاين' : 'مشروعك'}؟`}
        highlight={h.ctaHl || 'تبدأ'}
        subtitle="احكيلنا التفاصيل وهنرجعلك بعرض مخصص في 24 ساعة"
        primaryText="ابدأ دلوقتي"
      />
    </>
  );
}
