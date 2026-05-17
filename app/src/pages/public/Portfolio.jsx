import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Hero from '@/components/sections/Hero';
import SectionHead from '@/components/sections/SectionHead';
import CTABanner from '@/components/sections/CTABanner';
import { PROJECTS, PROJECT_CATEGORIES, TONE_CLASSES } from '@/data/projects';
import { TESTIMONIALS } from '@/data/testimonials';
import { ArrowLeft, ExternalLink, Quote, Star } from 'lucide-react';
import clsx from 'clsx';

export default function Portfolio() {
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() =>
    filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === filter),
    [filter]
  );

  return (
    <>
      <Hero
        eyebrow="أعمالنا"
        title={
          <>
            <span className="block">
              قصص{' '}
              <span className="text-brand-orange" style={{ textShadow: '3px 4px 0 #65C8D0, 7px 8px 0 #0F0830' }}>
                نجاح
              </span>
              {' '}حقيقية
            </span>
            <span className="block mt-2">
              ساهمنا في{' '}
              <span className="text-brand-teal" style={{ textShadow: '3px 4px 0 #F15A24, 7px 8px 0 #0F0830' }}>
                كتابتها
              </span>
            </span>
          </>
        }
        subtitle="مجموعة مختارة من المشاريع اللي اشتغلنا عليها — من مواقع شركات، لمتاجر إلكترونية، لهويات بصرية متكاملة في قطاعات مختلفة."
        stats={[
          { value: '+40', label: 'مشروع منجز' },
          { value: '+12', label: 'سنة خبرة' },
          { value: '5', label: 'دول' },
        ]}
        visual={
          <div className="relative aspect-square max-w-md mx-auto">
            {/* Stacked work cards mock */}
            <div className="absolute inset-0 grid grid-cols-3 gap-3 p-6">
              {PROJECTS.slice(0, 9).map((p, i) => {
                const tone = TONE_CLASSES[p.tone];
                return (
                  <div
                    key={i}
                    className={clsx(
                      'rounded-xl border-2 flex items-center justify-center font-display font-black text-xs p-2 text-center',
                      tone.bg, tone.text, tone.border
                    )}
                  >
                    {p.label}
                  </div>
                );
              })}
            </div>
          </div>
        }
      />

      {/* FILTERS + GRID */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          {/* Filter chips */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {PROJECT_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={clsx(
                  'px-4 py-2 rounded-full font-bold text-sm border-2 transition',
                  filter === cat.id
                    ? 'bg-brand-orange text-white border-brand-ink shadow-brutal-sm'
                    : 'bg-white/5 border-white/20 hover:border-white/50'
                )}
              >
                {cat.label} · {cat.count}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((p, i) => {
              const tone = TONE_CLASSES[p.tone];
              return (
                <a
                  key={i}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-white text-brand-ink rounded-2xl border-[2.5px] border-brand-ink overflow-hidden shadow-brutal hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutal-lg transition"
                >
                  <div className={clsx(
                    'aspect-[16/10] flex items-center justify-center font-display font-black text-3xl border-b-[2.5px]',
                    tone.bg, tone.text, tone.border
                  )}>
                    {p.label}
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] tracking-widest opacity-60 mb-1 uppercase">
                        {p.category === 'web' ? 'WEB' : 'E-COMMERCE'}
                      </div>
                      <div className="font-bold text-sm truncate">{p.tag}</div>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-brand-ink text-white flex items-center justify-center group-hover:bg-brand-orange transition flex-shrink-0">
                      <ExternalLink size={14} />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Behance link */}
          <div className="mt-12 text-center">
            <a
              href="https://behance.net/businespartner"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 btn-ghost"
            >
              شوف باقي الأعمال على Behance <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHead
            eyebrow="آراء عملائنا"
            title="قالوا عنا"
            desc="كلام العملاء بيتكلم عن نفسه. ده اللي بنفتخر بيه."
          />

          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => {
              const colors = ['shadow-brutal-orange', 'shadow-brutal-teal', 'shadow-brutal-purple'];
              return (
                <div
                  key={i}
                  className={clsx(
                    'bg-white text-brand-ink rounded-2xl border-[2.5px] border-brand-ink p-6 transition hover:-translate-y-1 hover:-translate-x-1',
                    colors[i % colors.length]
                  )}
                >
                  <Quote className="text-brand-orange mb-3" size={32} />
                  <p className="text-sm leading-relaxed mb-5">"{t.quote}"</p>
                  <div className="flex items-center gap-1 text-brand-orange mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <div className="pt-3 border-t border-brand-ink/10">
                    <div className="font-display font-black">{t.name}</div>
                    <div className="text-xs opacity-70 mt-0.5">{t.company}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTABanner
        title="عاوز مشروعك يكون التالي في القائمة؟"
        highlight="التالي"
        subtitle="نفس الجودة، نفس الإتقان، نفس الالتزام. احكيلنا عن مشروعك."
        primaryText="ابدأ مشروعك"
      />
    </>
  );
}
