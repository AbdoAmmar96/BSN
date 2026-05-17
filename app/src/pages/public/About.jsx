import Hero from '@/components/sections/Hero';
import SectionHead from '@/components/sections/SectionHead';
import CTABanner from '@/components/sections/CTABanner';
import StatsBlock from '@/components/sections/StatsBlock';
import { FOUNDERS, VALUES, TIMELINE, STATS } from '@/data/team';
import { WHY_US, COUNTRIES } from '@/data/services';
import clsx from 'clsx';

export default function About() {
  return (
    <>
      <Hero
        eyebrow="من نحن"
        title={
          <>
            <span className="block">
              قصة{' '}
              <span className="text-brand-orange" style={{ textShadow: '3px 4px 0 #65C8D0, 7px 8px 0 #0F0830' }}>
                ريادة
              </span>
            </span>
            <span className="block mt-2">
              ورؤية{' '}
              <span className="text-brand-teal" style={{ textShadow: '3px 4px 0 #F15A24, 7px 8px 0 #0F0830' }}>
                للمستقبل
              </span>
            </span>
          </>
        }
        subtitle="شركة حلول تقنية متكاملة، نجمع بين الخبرة الهندسية والفكر الاستراتيجي لتمكين الشركات من قيادة التحول الرقمي."
        visual={
          <div className="relative h-[480px] max-w-md mx-auto">
            {/* Stack of pills */}
            <div className="absolute top-0 right-8 bg-brand-orange text-white px-5 py-3 rounded-2xl border-[2.5px] border-white shadow-brutal flex flex-col gap-1 -rotate-3">
              <div className="font-display font-black text-2xl">+12</div>
              <div className="text-xs font-mono opacity-90">سنة خبرة</div>
            </div>
            <div className="absolute top-[70px] right-40 bg-brand-teal text-brand-purple-deep px-5 py-3 rounded-2xl border-[2.5px] border-brand-ink shadow-brutal flex flex-col gap-1 rotate-2">
              <div className="font-display font-black text-2xl">+40</div>
              <div className="text-xs font-mono opacity-80">مشروع</div>
            </div>
            <div className="absolute top-[170px] right-2 bg-brand-purple-deep text-white px-5 py-3 rounded-2xl border-[2.5px] border-white shadow-brutal-orange flex flex-col gap-1 -rotate-2">
              <div className="font-display font-black text-2xl">5</div>
              <div className="text-xs font-mono opacity-80">دول</div>
            </div>
            <div className="absolute top-[240px] right-44 bg-white text-brand-ink px-5 py-3 rounded-2xl border-[2.5px] border-brand-ink shadow-brutal flex flex-col gap-1 rotate-3">
              <div className="font-display font-black text-2xl">2</div>
              <div className="text-xs font-mono opacity-70">مؤسسين</div>
            </div>
            {/* Quote */}
            <div className="absolute bottom-0 inset-x-0 bg-brand-ink text-white px-5 py-4 rounded-2xl border-[2.5px] border-white shadow-brutal-orange">
              <div className="text-sm leading-relaxed opacity-90 mb-2">
                <span className="text-brand-orange text-xl">"</span>
                نعمل على تمكين الكيانات التجارية من بناء تواجد رقمي قوي واحترافي.
              </div>
              <div className="text-xs font-mono opacity-60">— م. وليد شلبي + م. عمرو شلبي</div>
            </div>
          </div>
        }
      />

      {/* VISION / MISSION */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-5">
            <div className="bg-white text-brand-ink rounded-3xl border-[2.5px] border-brand-ink p-8 shadow-brutal-orange">
              <span className="font-mono text-xs tracking-widest opacity-60">— رؤيتنا</span>
              <h3 className="font-display font-black text-2xl mt-2">أن نكون <span className="text-brand-orange">الشريك التقني الأول</span></h3>
              <p className="mt-4 opacity-80 leading-relaxed">
                أن نكون الشريك التقني الأول للشركات في المنطقة، ونقود التحول الرقمي المؤسسي.
              </p>
            </div>
            <div className="bg-brand-teal text-brand-purple-deep rounded-3xl border-[2.5px] border-brand-ink p-8 shadow-brutal">
              <span className="font-mono text-xs tracking-widest opacity-60">— رسالتنا</span>
              <h3 className="font-display font-black text-2xl mt-2">تمكين الشركات من <span className="text-brand-purple">قيادة التحول</span></h3>
              <p className="mt-4 opacity-90 leading-relaxed">
                تقديم حلول تقنية تمكّن الشركات من تعزيز تواجدها وتحقيق أهدافها بكفاءة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHead
            eyebrow="ليه تختارنا"
            title={<>أكثر من شركة — <span className="text-brand-orange" style={{ textShadow: '3px 4px 0 #65C8D0' }}>شريك</span> رقمي</>}
            desc="6 أسباب بتخلّي شركاتنا تختارنا — ومستمرة معانا."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_US.map((item, i) => (
              <div key={i} className="bg-white text-brand-ink rounded-2xl border-[2.5px] border-brand-ink p-6 shadow-brutal-orange hover:-translate-y-1 hover:-translate-x-1 transition">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h4 className="font-display font-black text-lg">{item.title}</h4>
                <p className="text-sm opacity-80 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDERS */}
      <section className="py-16 bg-brand-purple">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHead
            eyebrow="القيادة"
            title="فريق <span class='text-brand-orange'>القيادة</span>"
            desc="مؤسسان مهندسان بخبرة متراكمة، يقودان فريقاً متخصصاً."
          />

          <div className="grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">
            {FOUNDERS.map((f, i) => (
              <div
                key={i}
                className={clsx(
                  'bg-brand-purple-deep border-[2.5px] border-white rounded-2xl p-7 text-center',
                  i === 0 ? 'shadow-brutal-orange' : 'shadow-brutal-teal'
                )}
              >
                <div className={clsx(
                  'w-24 h-24 mx-auto rounded-full border-[2.5px] border-white shadow-brutal-sm flex items-center justify-center font-display font-black text-4xl text-white mb-4',
                  i === 0 ? 'bg-brand-orange' : 'bg-brand-teal text-brand-purple'
                )}>
                  {f.initial}
                </div>
                <h4 className="font-display font-black text-xl">{f.name}</h4>
                <div className="font-mono text-xs opacity-70 tracking-widest mt-1">{f.role}</div>
                <p className="text-sm opacity-85 mt-4 leading-relaxed">{f.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHead
            eyebrow="رحلتنا"
            title={<>+12 سنة من <span className="text-brand-orange">النمو</span></>}
          />

          <div className="relative">
            <div className="absolute right-6 top-0 bottom-0 w-1 bg-brand-orange/30" />
            <div className="space-y-6">
              {TIMELINE.map((step, i) => (
                <div key={i} className="relative flex gap-6">
                  <div className="relative flex-shrink-0 w-12 h-12 rounded-full bg-brand-orange border-[3px] border-white shadow-brutal-sm flex items-center justify-center font-display font-black text-white text-sm">
                    {i + 1}
                  </div>
                  <div className="flex-1 bg-white text-brand-ink rounded-2xl border-[2.5px] border-brand-ink p-5 shadow-brutal-teal -translate-y-1">
                    <div className="font-mono text-xs tracking-widest text-brand-orange">{step.year}</div>
                    <h4 className="font-display font-black text-lg mt-1">{step.title}</h4>
                    <p className="text-sm opacity-80 mt-1">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-16 bg-brand-teal text-brand-purple-deep">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHead
            eyebrow="قيمنا"
            title={<>اللي بنشتغل بيه <span className="text-brand-purple">كل يوم</span></>}
            light={false}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {VALUES.map(v => (
              <div key={v.num} className="bg-white border-[2.5px] border-brand-ink rounded-2xl p-6 shadow-brutal hover:-translate-y-1 hover:-translate-x-1 transition">
                <div className="font-display font-black italic text-5xl text-brand-orange leading-none" style={{ textShadow: '2px 3px 0 #5C15CC' }}>
                  {v.num}
                </div>
                <h4 className="font-display font-black text-lg mt-3">{v.title}</h4>
                <p className="text-sm opacity-80 mt-2 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COUNTRIES */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHead
            eyebrow="تواجدنا"
            title={<>5 دول — <span className="text-brand-orange">قصة واحدة</span></>}
          />
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {COUNTRIES.map((c, i) => (
              <div key={i} className="bg-white text-brand-ink rounded-xl border-[2.5px] border-brand-ink p-4 text-center shadow-brutal-orange hover:-translate-y-1 hover:-translate-x-1 transition">
                <div className="text-4xl mb-2">{c.flag}</div>
                <div className="font-display font-black text-sm">{c.name}</div>
                <div className="text-[10px] font-mono opacity-60 mt-0.5">{c.city}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsBlock stats={STATS} />

      <CTABanner
        title="عاوز تتعرّف علينا أكتر؟"
        highlight="علينا"
        subtitle="اتواصل معانا، احكيلنا عن مشروعك، وخلّينا نشتغل سوا"
        primaryText="تواصل معانا"
      />
    </>
  );
}
