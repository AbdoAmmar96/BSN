import { Link } from 'react-router-dom';
import { useState } from 'react';
import Hero from '@/components/sections/Hero';
import SectionHead from '@/components/sections/SectionHead';
import CTABanner from '@/components/sections/CTABanner';
import { SERVICES } from '@/data/services';
import { ArrowLeft, Check, Star } from 'lucide-react';
import clsx from 'clsx';

export default function Pricing() {
  const [activeService, setActiveService] = useState('web');
  const service = SERVICES.find(s => s.id === activeService);

  return (
    <>
      <Hero
        eyebrow="الأسعار"
        title={
          <>
            <span className="block">
              أسعار{' '}
              <span className="text-brand-orange" style={{ textShadow: '3px 4px 0 #65C8D0, 7px 8px 0 #0F0830' }}>
                شفّافة
              </span>
            </span>
            <span className="block mt-2">
              من غير{' '}
              <span className="text-brand-teal" style={{ textShadow: '3px 4px 0 #F15A24, 7px 8px 0 #0F0830' }}>
                مفاجآت
              </span>
            </span>
          </>
        }
        subtitle="باقات واضحة لكل خدمة. كل سعر بيشمل اللي مكتوب — مفيش رسوم خفية، مفيش surprises."
      />

      {/* SERVICE TABS */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {SERVICES.map(s => (
              <button
                key={s.id}
                onClick={() => setActiveService(s.id)}
                className={clsx(
                  'px-4 py-2 rounded-full font-bold text-sm border-2 transition',
                  activeService === s.id
                    ? 'bg-brand-orange text-white border-brand-ink shadow-brutal-sm'
                    : 'bg-white/5 border-white/20 hover:border-white/50'
                )}
              >
                {s.tag} · {s.name}
              </button>
            ))}
          </div>

          {/* PRICING CARDS */}
          <div className="grid md:grid-cols-3 gap-6">
            {service.tiers.map((tier) => (
              <div
                key={tier.tier}
                className={clsx(
                  'relative bg-white text-brand-ink rounded-3xl border-[2.5px] border-brand-ink p-7 transition',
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

                <div className="mb-5">
                  <span className="font-mono text-xs tracking-widest opacity-60">{service.tag} · {service.name}</span>
                  <h3 className="font-display font-black text-2xl mt-1">{tier.label}</h3>
                </div>

                <div className="mb-6 pb-6 border-b-2 border-dashed border-brand-ink/15">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-display font-black italic text-5xl text-brand-orange" style={{ textShadow: '2px 3px 0 #0F0830' }}>
                      {tier.price}
                    </span>
                    <span className="font-mono text-sm opacity-70">{tier.priceNote}</span>
                  </div>
                  <span className="text-xs font-mono opacity-60">{tier.period}</span>
                </div>

                <ul className="space-y-3 mb-6">
                  {tier.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="w-5 h-5 rounded-full bg-brand-teal text-brand-purple-deep flex items-center justify-center text-xs font-black flex-shrink-0 mt-0.5 border border-brand-ink">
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

      {/* FAQ */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHead
            eyebrow="الأسئلة الشائعة"
            title="حاجات بنتسأل عليها دايماً"
          />

          <div className="space-y-3">
            {FAQ.map((q, i) => (
              <details key={i} className="bg-white text-brand-ink rounded-xl border-[2.5px] border-brand-ink p-5 cursor-pointer group">
                <summary className="font-display font-bold flex items-center justify-between list-none">
                  <span>{q.q}</span>
                  <span className="text-brand-orange text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 opacity-80 text-sm leading-relaxed">{q.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="مش لاقي باقتك؟"
        highlight="باقتك"
        subtitle="كل مشروع فريد. لو محتاج باقة مخصصة، احكيلنا التفاصيل وهنعمللك عرض سعر في 24 ساعة."
        primaryText="اطلب عرض مخصص"
        compact
      />
    </>
  );
}

const FAQ = [
  { q: 'الأسعار شاملة كل حاجة؟', a: 'الأسعار المعلنة شاملة التصميم والتطوير والتسليم النهائي. الاستضافة + الدومين للسنة الأولى مشمولين في باقات الـ Pro و الـ Enterprise. أي خدمة إضافية بنحطها واضحة قبل ما نبدأ.' },
  { q: 'إيه طريقة الدفع؟', a: '40% مقدم لتأمين البدء، 30% بعد الموافقة على التصميم، 30% عند التسليم النهائي. نستقبل دفع عبر فوري، Paymob (بطاقات + محافظ)، Kashier، أو تحويل بنكي مباشر.' },
  { q: 'فيه إمكانية تقسيط؟', a: 'أيوه — متاح التقسيط من خلال Souhoola و ValU عبر Paymob للمشاريع +20,000 جنيه. اضغط "اطلب دلوقتي" وكلمنا للتفاصيل.' },
  { q: 'كام يوم بياخد المشروع؟', a: 'Landing Page: 7 أيام · Multi-page: 14-21 يوم · E-commerce: 21-30 يوم · Enterprise: حسب الـ Scope. كل مشروع بنحدّد له timeline واضح من البداية.' },
  { q: 'إيه اللي بيحصل بعد التسليم؟', a: 'بنديك شهر دعم فني مجاني (تعديلات بسيطة، حل مشاكل، استشارات). بعد كده ممكن نتفق على خطة دعم شهرية أو تتواصل معانا لما تحتاج.' },
  { q: 'الكود ملك مين؟', a: 'الكود ملكك 100%. بنسلّمك كل ملفات المشروع + access كامل + توثيق. لو حبيت تنقل المشروع بعدين، عندك كل اللي محتاجه.' },
];
