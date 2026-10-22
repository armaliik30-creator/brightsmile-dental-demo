import {
  Stethoscope,
  Smile,
  Baby,
  Syringe,
  Sparkles,
  ScanLine,
  Bone,
  Brush,
  ArrowRight,
  Check,
} from 'lucide-react';
import { useRouter } from '@/router';

const services = [
  {
    icon: Stethoscope,
    title: 'General Dentistry',
    desc: 'Comprehensive exams, professional cleanings, fillings, and preventive care to keep your teeth and gums healthy.',
    items: ['Routine checkups', 'Professional cleanings', 'Tooth fillings', 'Gum disease treatment'],
    price: 'From $89',
  },
  {
    icon: Smile,
    title: 'Cosmetic Dentistry',
    desc: 'Transform your smile with veneers, composite bonding, and full smile makeovers tailored to your goals.',
    items: ['Porcelain veneers', 'Composite bonding', 'Smile makeovers', 'Gum contouring'],
    price: 'From $350',
  },
  {
    icon: Sparkles,
    title: 'Teeth Whitening',
    desc: 'Professional in-office and take-home whitening systems that deliver dramatic, long-lasting results safely.',
    items: ['In-office whitening', 'Custom take-home trays', 'Stain removal', 'Sensitivity-safe formulas'],
    price: 'From $250',
  },
  {
    icon: ScanLine,
    title: 'Orthodontics & Invisalign',
    desc: 'Straighten your teeth discreetly with clear aligners or traditional braces for children, teens, and adults.',
    items: ['Invisalign clear aligners', 'Traditional braces', 'Retainers', 'Bite correction'],
    price: 'From $3,500',
  },
  {
    icon: Bone,
    title: 'Dental Implants',
    desc: 'Replace missing teeth with natural-looking, permanent implants that restore full chewing function.',
    items: ['Single tooth implants', 'Implant bridges', 'All-on-4 implants', 'Bone grafting'],
    price: 'From $1,800',
  },
  {
    icon: Baby,
    title: 'Pediatric Dentistry',
    desc: 'Kid-friendly dental care in a fun, comforting environment that builds positive habits from an early age.',
    items: ['Gentle checkups', 'Fluoride treatments', 'Sealants', 'Cavity prevention'],
    price: 'From $69',
  },
  {
    icon: Syringe,
    title: 'Emergency Dentistry',
    desc: 'Same-day appointments for toothaches, broken teeth, and other urgent dental issues when you need us most.',
    items: ['Same-day appointments', 'Toothache relief', 'Broken tooth repair', 'Abscess treatment'],
    price: 'From $120',
  },
  {
    icon: Brush,
    title: 'Periodontal Care',
    desc: 'Specialized treatment for gum disease, from deep cleanings to advanced periodontal therapy.',
    items: ['Deep cleanings (SRP)', 'Pocket reduction', 'Soft tissue grafting', 'Maintenance programs'],
    price: 'From $200',
  },
];

export default function ServicesPage() {
  const { navigate } = useRouter();

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-gradient-to-br from-brand-800 to-brand-600 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 text-center">
          <span className="text-sm font-semibold text-brand-200 uppercase tracking-wider">What We Offer</span>
          <h1 className="mt-3 font-display font-extrabold text-4xl md:text-5xl text-white">Our Dental Services</h1>
          <p className="mt-5 text-brand-50/80 max-w-2xl mx-auto text-lg">
            From routine cleanings to advanced restorative care, we provide a full range of dental services
            designed to keep your smile healthy and bright.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((s, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-100 p-8 hover:shadow-2xl hover:shadow-brand-500/5 hover:border-brand-200 transition-all group"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center group-hover:bg-brand-500 group-hover:text-white transition-colors">
                    <s.icon className="w-7 h-7" />
                  </div>
                  <span className="text-sm font-semibold text-brand-500 bg-brand-50 px-3 py-1 rounded-full">
                    {s.price}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-brand-900">{s.title}</h3>
                <p className="mt-3 text-sm text-slate-500 leading-relaxed">{s.desc}</p>
                <ul className="mt-5 space-y-2">
                  {s.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-2.5 text-sm text-slate-600">
                      <Check className="w-4 h-4 text-brand-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <div className="rounded-3xl bg-brand-50 border border-brand-100 p-10 md:p-14 text-center">
            <h2 className="font-display font-extrabold text-2xl md:text-3xl text-brand-900">
              Not sure which treatment you need?
            </h2>
            <p className="mt-4 text-slate-600 max-w-xl mx-auto">
              Book a consultation and our dentists will guide you to the right plan for your smile.
            </p>
            <button
              onClick={() => navigate('ai-receptionist')}
              className="mt-7 inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-brand-500/25 transition-all hover:scale-105"
            >
              Book a Consultation
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
