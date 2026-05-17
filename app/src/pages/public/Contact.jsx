import { useState } from 'react';
import { useForm } from 'react-hook-form';
import Hero from '@/components/sections/Hero';
import SectionHead from '@/components/sections/SectionHead';
import { CONTACT } from '@/data/team';
import { MessageCircle, Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

const SERVICES_OPTIONS = [
  { id: 'web',       label: 'تصميم وتطوير موقع' },
  { id: 'ecommerce', label: 'متجر إلكتروني' },
  { id: 'branding',  label: 'هوية بصرية' },
  { id: 'marketing', label: 'تسويق رقمي' },
  { id: 'other',     label: 'حاجة تانية' },
];

const BUDGETS = [
  '5,000 — 15,000',
  '15,000 — 35,000',
  '35,000 — 75,000',
  '+75,000',
  'مش عارف لسه',
];

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (data) => {
    // TODO Phase 6: send to backend or external service
    await new Promise(r => setTimeout(r, 800));
    console.log('Form data:', data);
    setSubmitted(true);
    reset();
    toast.success('وصلت رسالتك! هنرجعلك خلال 24 ساعة.');
  };

  return (
    <>
      <Hero
        eyebrow="تواصل"
        title={
          <span>
            خلّينا{' '}
            <span className="text-brand-orange" style={{ textShadow: '3px 4px 0 #65C8D0, 7px 8px 0 #0F0830' }}>
              نسمعك
            </span>
          </span>
        }
        subtitle="احكيلنا عن مشروعك، استفسارك، أو حتى مجرد فكرة. هنرد عليك بسرعة، وبصراحة."
        variant="compact"
      >
        <div className="mt-8 flex flex-wrap gap-3 max-w-2xl">
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#25D366] text-white font-bold border-[2.5px] border-brand-ink shadow-brutal-sm hover:-translate-y-1 hover:-translate-x-1 transition"
          >
            <MessageCircle size={18} />
            واتساب: {CONTACT.salesPhone}
          </a>
          <a
            href={`tel:${CONTACT.techPhoneRaw}`}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-brand-purple text-white font-bold border-[2.5px] border-white shadow-brutal hover:-translate-y-1 hover:-translate-x-1 transition"
          >
            <Phone size={18} />
            دعم فني: {CONTACT.techPhone}
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-brand-ink font-bold border-[2.5px] border-brand-ink shadow-brutal-teal hover:-translate-y-1 hover:-translate-x-1 transition"
          >
            <Mail size={18} />
            {CONTACT.email}
          </a>
        </div>
      </Hero>

      {/* FORM + CONTACT INFO */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-6">
          {/* FORM */}
          <div className="lg:col-span-2 bg-white text-brand-ink rounded-3xl border-[2.5px] border-brand-ink p-7 shadow-brutal-orange">
            {submitted ? (
              <div className="text-center py-8">
                <CheckCircle2 className="mx-auto text-brand-teal mb-4" size={48} />
                <h3 className="font-display font-black text-2xl mb-2">وصلت رسالتك!</h3>
                <p className="opacity-70">هنرجعلك في خلال 24 ساعة.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-5 btn-primary"
                >
                  ابعت رسالة تانية
                </button>
              </div>
            ) : (
              <>
                <span className="font-mono text-xs tracking-widest opacity-60">— احكيلنا</span>
                <h3 className="font-display font-black text-2xl mt-1 mb-5">عن مشروعك</h3>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="label">الاسم *</label>
                      <input className="field" placeholder="محمد أحمد"
                        {...register('name', { required: 'الاسم مطلوب' })} />
                      {errors.name && <p className="text-brand-orange text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="label">الموبايل / واتساب *</label>
                      <input className="field text-left" dir="ltr" placeholder="01000000000"
                        {...register('phone', { required: 'الموبايل مطلوب' })} />
                      {errors.phone && <p className="text-brand-orange text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="label">البريد</label>
                      <input className="field text-left" dir="ltr" placeholder="you@example.com"
                        {...register('email')} />
                    </div>
                    <div>
                      <label className="label">اسم الشركة</label>
                      <input className="field" placeholder="اسم الشركة (اختياري)"
                        {...register('company')} />
                    </div>
                  </div>

                  <div>
                    <label className="label">إيه الخدمة اللي محتاجها؟ *</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {SERVICES_OPTIONS.map(s => (
                        <label key={s.id} className="cursor-pointer">
                          <input
                            type="radio"
                            value={s.id}
                            className="peer sr-only"
                            {...register('service', { required: 'اختار خدمة' })}
                          />
                          <div className="px-3 py-2 rounded-xl border-2 border-brand-ink text-sm font-bold text-center peer-checked:bg-brand-orange peer-checked:text-white peer-checked:shadow-brutal-sm transition">
                            {s.label}
                          </div>
                        </label>
                      ))}
                    </div>
                    {errors.service && <p className="text-brand-orange text-xs mt-1">{errors.service.message}</p>}
                  </div>

                  <div>
                    <label className="label">الميزانية التقديرية</label>
                    <select className="field" {...register('budget')}>
                      <option value="">اختار الميزانية</option>
                      {BUDGETS.map(b => <option key={b} value={b}>{b} EGP</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="label">احكيلنا أكتر عن مشروعك *</label>
                    <textarea
                      className="field"
                      rows={5}
                      placeholder="فكرة المشروع، الأهداف، أي تفاصيل بتساعدنا نفهم..."
                      {...register('message', { required: 'محتاجين تفاصيل أكتر', minLength: { value: 20, message: 'تفاصيل قصيرة جداً' } })}
                    />
                    {errors.message && <p className="text-brand-orange text-xs mt-1">{errors.message.message}</p>}
                  </div>

                  <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center disabled:opacity-60">
                    {isSubmitting ? 'جاري الإرسال...' : 'ابعت الرسالة'}
                    <Send size={16} />
                  </button>

                  <p className="text-xs opacity-60 text-center font-mono">
                    هنرجعلك خلال 24 ساعة. بنحترم خصوصيتك ومش بنشارك بياناتك.
                  </p>
                </form>
              </>
            )}
          </div>

          {/* CONTACT INFO */}
          <div className="space-y-4">
            <div className="bg-brand-purple-deep border-[2.5px] border-white rounded-2xl p-5 shadow-brutal-orange">
              <Phone className="text-brand-orange mb-3" size={22} />
              <div className="font-display font-black text-sm mb-2">المبيعات والاستفسارات</div>
              <a href={`tel:${CONTACT.salesPhoneRaw}`} className="block font-mono text-lg hover:text-brand-orange transition">
                {CONTACT.salesPhone}
              </a>
              <div className="font-display font-black text-sm mt-4 mb-2">الدعم الفني</div>
              <a href={`tel:${CONTACT.techPhoneRaw}`} className="block font-mono text-lg hover:text-brand-orange transition">
                {CONTACT.techPhone}
              </a>
            </div>

            <div className="bg-brand-purple-deep border-[2.5px] border-white rounded-2xl p-5 shadow-brutal-teal">
              <Mail className="text-brand-teal mb-3" size={22} />
              <div className="font-display font-black text-sm mb-2">البريد</div>
              <a href={`mailto:${CONTACT.email}`} className="block font-mono text-sm hover:text-brand-teal transition break-all">
                {CONTACT.email}
              </a>
            </div>

            <div className="bg-brand-purple-deep border-[2.5px] border-white rounded-2xl p-5 shadow-brutal">
              <Clock className="text-brand-orange mb-3" size={22} />
              <div className="font-display font-black text-sm mb-2">ساعات العمل</div>
              <div className="text-sm opacity-90">{CONTACT.workingHours.weekdays}</div>
              <div className="text-sm opacity-90 mt-1">{CONTACT.workingHours.friday}</div>
            </div>
          </div>
        </div>
      </section>

      {/* MAP + ADDRESS */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white text-brand-ink rounded-3xl border-[2.5px] border-brand-ink overflow-hidden shadow-brutal-orange">
            <div className="p-5 border-b-2 border-brand-ink/10 flex items-start gap-3">
              <div className="w-12 h-12 rounded-xl bg-brand-orange text-white border-2 border-brand-ink flex items-center justify-center flex-shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <div className="font-display font-black">المقر الرئيسي</div>
                <div className="text-sm opacity-80 mt-1">{CONTACT.address}</div>
              </div>
            </div>
            <iframe
              src={CONTACT.mapUrl}
              className="w-full h-80 border-0"
              loading="lazy"
              title="موقعنا على الخريطة"
            />
          </div>
        </div>
      </section>
    </>
  );
}
