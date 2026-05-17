import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'الرئيسية' },
  { to: '/services', label: 'خدماتنا' },
  { to: '/pricing', label: 'الأسعار' },
  { to: '/portfolio', label: 'أعمالنا' },
  { to: '/about', label: 'من نحن' },
  { to: '/contact', label: 'تواصل' },
];

export default function PublicLayout() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

  const dashboardPath = user?.role === 'admin' ? '/admin' : user?.role === 'developer' ? '/dev' : '/dashboard';

  return (
    <div className="min-h-screen bg-brand-purple-deep text-white flex flex-col">
      {/* TICKER */}
      <div className="bg-brand-ink overflow-hidden border-b-2 border-brand-orange">
        <div className="flex gap-12 animate-[scroll_30s_linear_infinite] whitespace-nowrap py-2 px-4 text-xs font-bold font-mono">
          <span>● شريك الأعمال · BUSINESS PARTNER · للتحول الرقمي</span>
          <span className="text-brand-teal">⬢ DESIGN · DEVELOP · DELIVER</span>
          <span className="text-brand-orange">★ +12 سنة خبرة · CAIRO × RIYADH × DUBAI</span>
          <span>● WEB · E-COMMERCE · BRANDING · MARKETING · SEO</span>
        </div>
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-brand-purple-deep/90 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="font-display font-black text-2xl">
              <span className="opacity-80">شريك الأعمال</span>{' '}
              <span className="text-brand-orange italic">BSN</span>
            </div>
          </Link>

          {/* Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `font-bold transition px-3 py-1.5 rounded-full ${
                    isActive
                      ? 'bg-white text-brand-purple'
                      : 'hover:text-brand-orange'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-2">
            {user ? (
              <Link to={dashboardPath} className="btn-primary text-sm">
                لوحة التحكم <span>←</span>
              </Link>
            ) : (
              <>
                <Link to="/login" className="hidden md:inline-flex btn-ghost text-sm">
                  دخول
                </Link>
                <Link to="/register" className="btn-primary text-sm">
                  ابدأ مشروعك <span>←</span>
                </Link>
              </>
            )}
            <button className="lg:hidden p-2 text-white" onClick={() => setOpen(s => !s)} aria-label="القائمة">
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {open && (
          <div className="lg:hidden border-t border-white/10 bg-brand-purple-deep">
            <nav className="px-4 py-3 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg font-bold ${isActive ? 'bg-white/10 text-brand-orange' : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* CONTENT */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer className="bg-brand-ink border-t-2 border-brand-orange py-12">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="font-display font-black text-2xl mb-3">
              <span className="text-brand-orange italic">BSN</span>
            </div>
            <p className="opacity-70 leading-relaxed">
              شريكك الاستراتيجي للتحول الرقمي. +12 سنة خبرة في خدمة الشركات في مصر والخليج.
            </p>
          </div>

          <div>
            <h4 className="font-display font-black mb-3 text-brand-teal">تواصل</h4>
            <ul className="space-y-2 opacity-80">
              <li>📞 المبيعات: +20 150 015 6690</li>
              <li>🛠 الدعم: +20 106 875 8847</li>
              <li>✉ hello@bp-eg.com</li>
              <li>📍 المنوفية — مول الجابري — الدور 2</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-black mb-3 text-brand-teal">روابط</h4>
            <ul className="space-y-2 opacity-80">
              <li><Link to="/services">خدماتنا</Link></li>
              <li><Link to="/pricing">الأسعار</Link></li>
              <li><Link to="/portfolio">أعمالنا</Link></li>
              <li><Link to="/about">من نحن</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-white/10 text-center text-xs opacity-60 font-mono">
          © {new Date().getFullYear()} شركة شريك الأعمال لتقنية المعلومات — كل الحقوق محفوظة
        </div>
      </footer>

      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(50%); }
        }
      `}</style>
    </div>
  );
}
