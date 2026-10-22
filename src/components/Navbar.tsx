import { useEffect, useState } from 'react';
import { Menu, X, Phone, CalendarCheck } from 'lucide-react';
import { useRouter, type PageKey } from '@/router';

const navItems: { key: PageKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'services', label: 'Services' },
  { key: 'dentists', label: 'Dentists' },
  { key: 'clinic-info', label: 'Clinic Info' },
  { key: 'ai-receptionist', label: 'AI Receptionist' },
];

export default function Navbar() {
  const { page, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (key: PageKey) => {
    navigate(key);
    setOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between h-18 py-4">
          <button onClick={() => go('home')} className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center shadow-lg shadow-brand-500/30 group-hover:scale-105 transition-transform">
              <span className="text-white font-display font-extrabold text-lg">B</span>
            </div>
            <div className="text-left leading-none">
              <span className="block font-display font-extrabold text-lg text-brand-800">BrightSmile</span>
              <span className="block text-[11px] tracking-[0.2em] uppercase text-brand-500 font-medium">Dental Clinic</span>
            </div>
          </button>

          <ul className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.key}>
                <button
                  onClick={() => go(item.key)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    page === item.key
                      ? 'text-brand-700 bg-brand-50'
                      : 'text-slate-600 hover:text-brand-600 hover:bg-brand-50/60'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+18005550199"
              className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
            >
              <Phone className="w-4 h-4" />
              (800) 555-0199
            </a>
            <button
              onClick={() => go('ai-receptionist')}
              className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-medium text-sm px-5 py-2.5 rounded-lg shadow-lg shadow-brand-500/25 transition-all hover:scale-105"
            >
              <CalendarCheck className="w-4 h-4" />
              Book Now
            </button>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-brand-800"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-lg">
          <ul className="px-5 py-4 space-y-1">
            {navItems.map((item) => (
              <li key={item.key}>
                <button
                  onClick={() => go(item.key)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    page === item.key ? 'text-brand-700 bg-brand-50' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li className="pt-2">
              <button
                onClick={() => go('ai-receptionist')}
                className="w-full flex items-center justify-center gap-2 bg-brand-500 text-white font-medium text-sm px-5 py-3 rounded-lg"
              >
                <CalendarCheck className="w-4 h-4" />
                Book an Appointment
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
