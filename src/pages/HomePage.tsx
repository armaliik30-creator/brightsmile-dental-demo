import {
  ShieldCheck,
  Sparkles,
  HeartPulse,
  Clock3,
  Star,
  ArrowRight,
  Phone,
  CalendarCheck,
  Smile,
  Stethoscope,
  Baby,
  Syringe,
} from 'lucide-react';
import { useRouter } from '@/router';

const heroImg = 'https://images.pexels.com/photos/305567/pexels-photo-305567.jpeg?auto=compress&cs=tinysrgb&w=1600';
const checkupImg = 'https://images.pexels.com/photos/5622270/pexels-photo-5622270.jpeg?auto=compress&cs=tinysrgb&w=1200';

const features = [
  { icon: ShieldCheck, title: 'Pain-Free Care', desc: 'Gentle techniques and sedation options for a comfortable experience.' },
  { icon: Sparkles, title: 'Modern Technology', desc: 'Digital scanning and 3D imaging for precise, efficient treatment.' },
  { icon: HeartPulse, title: 'Family Friendly', desc: 'Welcoming environment for patients of every age, from toddlers to seniors.' },
  { icon: Clock3, title: 'Flexible Hours', desc: 'Evening and Saturday appointments to fit your busy schedule.' },
];

const services = [
  { icon: Stethoscope, title: 'General Dentistry', desc: 'Routine exams, cleanings, and preventive care.' },
  { icon: Smile, title: 'Cosmetic Dentistry', desc: 'Veneers, bonding, and full smile makeovers.' },
  { icon: Baby, title: 'Pediatric Dentistry', desc: 'Gentle, kid-friendly dental care in a fun setting.' },
  { icon: Syringe, title: 'Emergency Care', desc: 'Same-day appointments for urgent dental needs.' },
];

const stats = [
  { value: '25+', label: 'Years of Care' },
  { value: '15k+', label: 'Happy Patients' },
  { value: '4.9', label: 'Average Rating' },
  { value: '3', label: 'Expert Dentists' },
];

export default function HomePage() {
  const { navigate } = useRouter();

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Modern dental clinic" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-900/95 via-brand-800/85 to-brand-700/50" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-20 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6 animate-fadeUp">
              <Star className="w-4 h-4 text-accent-400 fill-accent-400" />
              <span className="text-sm text-white font-medium">Rated 4.9/5 by 2,000+ patients</span>
            </div>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] animate-fadeUp" style={{ animationDelay: '0.1s' }}>
              Your brightest smile starts here
            </h1>
            <p className="mt-6 text-lg text-brand-50/80 leading-relaxed max-w-xl animate-fadeUp" style={{ animationDelay: '0.2s' }}>
              Experience gentle, state-of-the-art dental care in a calm and welcoming space.
              From routine checkups to complete smile transformations, we're here for your whole family.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 animate-fadeUp" style={{ animationDelay: '0.3s' }}>
              <button
                onClick={() => navigate('ai-receptionist')}
                className="flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white font-semibold px-7 py-3.5 rounded-xl shadow-xl shadow-accent-500/30 transition-all hover:scale-105"
              >
                <CalendarCheck className="w-5 h-5" />
                Book an Appointment
              </button>
              <button
                onClick={() => navigate('services')}
                className="flex items-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-xl border border-white/20 transition-all"
              >
                Explore Services
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-slate-100">
            {stats.map((s, i) => (
              <div key={i} className="text-center py-8 px-4">
                <div className="font-display font-extrabold text-3xl md:text-4xl text-brand-600">{s.value}</div>
                <div className="text-sm text-slate-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-sm font-semibold text-brand-500 uppercase tracking-wider">Why Choose Us</span>
              <h2 className="mt-3 font-display font-extrabold text-3xl md:text-4xl text-brand-900 leading-tight">
                Care that puts you at ease
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                We combine advanced dental technology with a genuinely caring team. Every visit is designed
                to be calm, comfortable, and tailored to what you need.
              </p>
              <div className="mt-8 grid sm:grid-cols-2 gap-6">
                {features.map((f, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                      <f.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-brand-900">{f.title}</h3>
                      <p className="text-sm text-slate-500 mt-1 leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src={checkupImg}
                alt="Dentist examining a patient"
                className="rounded-2xl shadow-2xl shadow-brand-900/10 w-full object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 max-w-[220px] hidden md:block animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-accent-100 text-accent-600 flex items-center justify-center">
                    <Smile className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-brand-900">98% Satisfaction</div>
                    <div className="text-xs text-slate-500">From patient surveys</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="py-20 lg:py-28 bg-brand-50/50">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-sm font-semibold text-brand-500 uppercase tracking-wider">Our Services</span>
            <h2 className="mt-3 font-display font-extrabold text-3xl md:text-4xl text-brand-900">Comprehensive dental care</h2>
            <p className="mt-4 text-slate-600">
              From preventive checkups to advanced cosmetic procedures, we cover every aspect of your oral health.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-7 border border-slate-100 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-500/5 transition-all group"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center group-hover:bg-brand-500 group-hover:text-white transition-colors">
                  <s.icon className="w-7 h-7" />
                </div>
                <h3 className="mt-5 font-display font-bold text-lg text-brand-900">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button
              onClick={() => navigate('services')}
              className="inline-flex items-center gap-2 text-brand-600 font-semibold hover:gap-3 transition-all"
            >
              View all services
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 overflow-hidden p-10 md:p-16 text-center">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-accent-400 blur-3xl" />
            </div>
            <div className="relative">
              <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white">Ready for a healthier smile?</h2>
              <p className="mt-4 text-brand-50/80 max-w-xl mx-auto">
                Book your appointment today and take the first step toward confident, lasting oral health.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => navigate('ai-receptionist')}
                  className="flex items-center gap-2 bg-white text-brand-700 font-semibold px-7 py-3.5 rounded-xl shadow-lg hover:scale-105 transition-transform"
                >
                  <CalendarCheck className="w-5 h-5" />
                  Book an Appointment
                </button>
                <a
                  href="tel:+18005550199"
                  className="flex items-center gap-2 bg-white/10 backdrop-blur text-white font-semibold px-7 py-3.5 rounded-xl border border-white/20 hover:bg-white/20 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Call Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
