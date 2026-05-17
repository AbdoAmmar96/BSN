import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, ShoppingCart, Palette, TrendingUp } from 'lucide-react';

const SERVICES = [
  { icon: Sparkles, title: 'تصميم وتطوير المواقع', desc: 'من landing page بسيطة لنظام إدارة محتوى متكامل بـ Laravel + Vite', color: 'bg-brand-orange', tag: '01' },
  { icon: ShoppingCart, title: 'المتاجر الإلكترونية', desc: 'متاجر متكاملة مع بوابات دفع محلية، شحن، وتقارير مبيعات', color: 'bg-brand-teal', tag: '02' },
  { icon: Palette, title: 'الهوية البصرية', desc: 'لوجو، دليل هوية، مطبوعات، وموكاب احترافي', color: 'bg-brand-purple', tag: '03' },
  { icon: TrendingUp, title: 'التسويق الرقمي', desc: 'إعلانات ميتا وجوجل، SEO، ومحتوى يجيب عملاء حقيقيين', color: 'bg-brand-ink', tag: '04' },
];

const STATS = [
  { value: '+12', label: 'سنة من الخبرة' },
  { value: '+40', label: 'مشروع منجز' },
  { value: '5', label: 'دول' },
  { value: '97%', label: 'رضا العملاء' },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-1/4 w-96 h-96 rounded-full bg-brand-orange/10 blur-3xl" />
          <div className="absolute bottom-20 left-1/4 w-96 h-96 rounded-full bg-brand-teal/10 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white text-brand-purple px-4 py-1.5 rounded-full border-2 border-brand-ink shadow-brutal-orange mb-6 font-display font-bold text-xs">
              <span className="bg-brand-orange text-white px-2 py-0.5 rounded-full text-[10px]">+12 عاماً</span>
              شريكك الاستراتيجي · للتحول الرقمي
            </div>

            <h1 className="font-display font-black text-5xl lg:text-6xl leading-tight">
              <div>شريكك <span className="text-brand-orange" style={{ textShadow: '3px 4px 0 #65C8D0, 7px 8px 0 #0F0830' }}>الاستراتيجي</span></div>
              <div className="mt-2">للتحول <span className="text-brand-teal" style={{ textShadow: '3px 4px 0 #F15A24, 7px 8px 0 #0F0830' }}>الرقمي</span></div>
            </h1>

            <p className="mt-6 text-lg opacity-85 leading-relaxed max-w-xl">
              حلول تقنية متكاملة تدعم نمو الشركات وتُعزز التحول الرقمي. بنساعد الشركات والمؤسسات على بناء حضور رقمي احترافي.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://wa.me/201500156690" className="btn-primary">
                اطلب استشارة تقنية <ArrowLeft size={16} />
              </a>
              <Link to="/portfolio" className="btn-ghost">شوف أعمالنا</Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              {STATS.slice(0, 3).map(s => (
                <div key={s.label}>
                  <div className="font-display font-black text-3xl text-brand-orange" style={{ fontStyle: 'italic' }}>{s.value}</div>
                  <div className="text-xs opacity-70 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero visual placeholder */}
          <div className="relative aspect-square max-w-md mx-auto">
            <div className="absolute inset-0 border-2 border-dashed border-white/20 rounded-full animate-[spin_40s_linear_infinite]" />
            <div className="absolute inset-12 bg-brand-orange rounded-3xl border-4 border-white shadow-brutal-lg flex items-center justify-center font-display font-black text-7xl italic text-white">
              BSN
            </div>
            <div className="absolute -top-4 -left-4 bg-brand-orange text-white font-bold text-xs px-4 py-2 rounded-xl border-2 border-white shadow-brutal-sm -rotate-12 animate-pulse">
              ★ +12 سنة
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="bg-brand-ink overflow-hidden border-y-2 border-brand-orange py-3">
        <div className="flex gap-12 animate-[scroll_25s_linear_infinite] whitespace-nowrap font-display font-black text-2xl">
          <span>+40 مشروع</span>
          <span className="text-brand-teal">⬢ +12 سنة خبرة</span>
          <span className="text-brand-orange">★ 5 دول · مصر · الخليج</span>
          <span>● 97% رضا العملاء</span>
          <span>+40 مشروع</span>
          <span className="text-brand-teal">⬢ +12 سنة خبرة</span>
        </div>
      </div>

      {/* SERVICES */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="eyebrow text-brand-orange">— خدماتنا</span>
            <h2 className="font-display font-black text-4xl lg:text-5xl mt-3">
              4 تخصصات. <span className="text-brand-orange">فريق واحد.</span>
            </h2>
            <p className="opacity-70 mt-3 max-w-xl mx-auto">
              أربع تخصصات أساسية، فريق واحد، رؤية واحدة. كل خدمة بنشتغلها بنفس الإتقان.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map(({ icon: Icon, title, desc, color, tag }) => (
              <div key={title} className="bg-white text-brand-ink border-[2.5px] border-brand-ink rounded-2xl p-6 shadow-brutal-orange hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutal-lg transition">
                <div className="font-mono text-xs font-bold opacity-60 tracking-widest mb-3">{tag}</div>
                <div className={`w-14 h-14 rounded-xl border-2 border-brand-ink ${color} text-white flex items-center justify-center mb-4 shadow-brutal-sm`}>
                  <Icon size={26} />
                </div>
                <h3 className="font-display font-black text-xl mb-2">{title}</h3>
                <p className="text-sm opacity-75 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-brand-purple">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map(s => (
            <div key={s.label} className="bg-brand-purple-deep border-[2.5px] border-white rounded-2xl p-6 text-right shadow-brutal-orange hover:-translate-x-1 hover:-translate-y-1 transition">
              <div className="font-display font-black text-5xl italic text-brand-orange leading-none" style={{ textShadow: '2px 3px 0 #5C15CC' }}>{s.value}</div>
              <div className="text-xs font-bold mt-3 opacity-90">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-16 bg-brand-orange relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display font-black text-3xl lg:text-5xl">
            جاهز <span style={{ color: '#0F0830', textShadow: '3px 4px 0 #fff' }}>تبدأ</span> رحلتك الرقمية؟
          </h2>
          <p className="mt-4 opacity-95">احكيلنا عن مشروعك وهنرجعلك في 24 ساعة بعرض مخصص</p>
          <div className="mt-6 flex gap-3 justify-center flex-wrap">
            <Link to="/register" className="btn-dark">ابدأ مشروع جديد <ArrowLeft size={16} /></Link>
            <Link to="/contact" className="btn-ghost">تواصل معانا</Link>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(50%); }
        }
      `}</style>
    </>
  );
}
