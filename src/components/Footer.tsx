import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import { useRouter, type PageKey } from '@/router';

const navItems: { key: PageKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'services', label: 'Services' },
  { key: 'dentists', label: 'Dentists' },
  { key: 'clinic-info', label: 'Clinic Info' },
  { key: 'ai-receptionist', label: 'AI Receptionist' },
];

export default function Footer() {
  const { navigate } = useRouter();

  return (
    <footer className="bg-brand-900 text-brand-50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center">
                <span className="text-white font-display font-extrabold text-lg">B</span>
              </div>
              <div className="leading-none">
                <span className="block font-display font-extrabold text-lg">BrightSmile</span>
                <span className="block text-[11px] tracking-[0.2em] uppercase text-brand-300">Dental Clinic</span>
              </div>
            </div>
            <p className="text-sm text-brand-100/70 leading-relaxed">
              Providing compassionate, modern dental care for the whole family. Your smile is our priority.
            </p>
            <div className="flex gap-3 mt-5">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-brand-500 flex items-center justify-center transition-colors"
                  aria-label="Social media"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-base mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2.5">
              {navItems.map((item) => (
                <li key={item.key}>
                  <button
                    onClick={() => navigate(item.key)}
                    className="text-sm text-brand-100/70 hover:text-white transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-base mb-4 text-white">Services</h4>
            <ul className="space-y-2.5 text-sm text-brand-100/70">
              <li>General Checkups</li>
              <li>Cosmetic Dentistry</li>
              <li>Orthodontics</li>
              <li>Emergency Care</li>
              <li>Teeth Whitening</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-base mb-4 text-white">Contact</h4>
            <ul className="space-y-3 text-sm text-brand-100/70">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-brand-300 shrink-0" />
                128 Smile Avenue, Springfield, CA 90210
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-300 shrink-0" />
                (800) 555-0199
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-300 shrink-0" />
                hello@brightsmile.com
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 mt-0.5 text-brand-300 shrink-0" />
                Mon–Fri 8am–6pm, Sat 9am–2pm
              </li>
            </ul>
          </div>
        </div>

        <p className="text-center text-xs text-brand-100/50 pt-8">
          &copy; {new Date().getFullYear()} BrightSmile Dental Clinic. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
