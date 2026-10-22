import { GraduationCap, Award, Star, ArrowRight, Quote } from 'lucide-react';
import { useRouter } from '@/router';

const dentists = [
  {
    name: 'Dr. Sarah Mitchell',
    role: 'Lead Dentist & Founder',
    img: 'https://images.pexels.com/photos/5355860/pexels-photo-5355860.jpeg?auto=compress&cs=tinysrgb&w=800',
    bio: 'With over 20 years of experience, Dr. Mitchell specializes in cosmetic dentistry and full-mouth rehabilitation, combining artistry with precision.',
    credentials: ['DDS, Harvard School of Dental Medicine', 'Fellow, American Academy of Cosmetic Dentistry'],
    tags: ['Cosmetic', 'Veneers', 'Smile Design'],
  },
  {
    name: 'Dr. James Chen',
    role: 'Orthodontist',
    img: 'https://images.pexels.com/photos/37458046/pexels-photo-37458046.jpeg?auto=compress&cs=tinysrgb&w=800',
    bio: 'Dr. Chen is an Invisalign Diamond Provider who has helped over 3,000 patients achieve straighter smiles with clear aligners and braces.',
    credentials: ['DMD, University of Pennsylvania', 'Invisalign Diamond Provider'],
    tags: ['Invisalign', 'Braces', 'Orthodontics'],
  },
  {
    name: 'Dr. Emily Rodriguez',
    role: 'Pediatric Dentist',
    img: 'https://images.pexels.com/photos/20596941/pexels-photo-20596941.jpeg?auto=compress&cs=tinysrgb&w=800',
    bio: 'Dr. Rodriguez creates a warm, fun environment that helps children feel safe and excited about dental visits, building healthy habits early.',
    credentials: ['DDS, UCLA School of Dentistry', 'Board-Certified Pediatric Dentist'],
    tags: ['Pediatric', 'Preventive', 'Family Care'],
  },
];

export default function DentistsPage() {
  const { navigate } = useRouter();

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-gradient-to-br from-brand-800 to-brand-600 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 text-center">
          <span className="text-sm font-semibold text-brand-200 uppercase tracking-wider">Meet the Team</span>
          <h1 className="mt-3 font-display font-extrabold text-4xl md:text-5xl text-white">Our Expert Dentists</h1>
          <p className="mt-5 text-brand-50/80 max-w-2xl mx-auto text-lg">
            A team of highly trained specialists dedicated to providing you with exceptional, personalized dental care.
          </p>
        </div>
      </section>

      {/* Dentist cards */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {dentists.map((d, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-brand-500/5 transition-all group"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={d.img}
                    alt={d.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-900/40 to-transparent" />
                  <div className="absolute bottom-3 left-4 flex flex-wrap gap-2">
                    {d.tags.map((t, j) => (
                      <span key={j} className="text-xs font-medium bg-white/90 text-brand-700 px-2.5 py-1 rounded-full backdrop-blur">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-lg text-brand-900">{d.name}</h3>
                  <p className="text-sm text-brand-500 font-medium mt-0.5">{d.role}</p>
                  <p className="mt-3 text-sm text-slate-500 leading-relaxed">{d.bio}</p>
                  <div className="mt-4 space-y-2">
                    {d.credentials.map((c, j) => (
                      <div key={j} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <GraduationCap className="w-4 h-4 text-brand-500 mt-0.5 shrink-0" />
                        {c}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-28 bg-brand-50/50">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-sm font-semibold text-brand-500 uppercase tracking-wider">Patient Stories</span>
            <h2 className="mt-3 font-display font-extrabold text-3xl md:text-4xl text-brand-900">What our patients say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {[
              { text: 'I used to dread the dentist, but the team at BrightSmile completely changed that. Dr. Mitchell gave me a smile I finally feel confident about.', name: 'Jessica T.', role: 'Veneers Patient' },
              { text: 'My kids actually ask to go to the dentist now! Dr. Rodriguez is amazing with children and the office is so welcoming.', name: 'Marcus L.', role: 'Parent of 3' },
              { text: 'After my implant surgery with Dr. Okafor, I can eat normally again for the first time in years. Truly life-changing care.', name: 'Patricia R.', role: 'Implant Patient' },
            ].map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
                <Quote className="w-8 h-8 text-brand-200" />
                <p className="mt-4 text-slate-600 leading-relaxed">{t.text}</p>
                <div className="mt-6 flex items-center gap-1">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-accent-400 fill-accent-400" />
                  ))}
                </div>
                <div className="mt-3">
                  <div className="font-display font-bold text-brand-900">{t.name}</div>
                  <div className="text-xs text-slate-400">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-brand-900 rounded-3xl p-10 md:p-14">
            <div>
              <h2 className="font-display font-extrabold text-2xl md:text-3xl text-white">Meet your dentist today</h2>
              <p className="mt-3 text-brand-50/70">Schedule a visit with one of our specialists.</p>
            </div>
            <button
              onClick={() => navigate('ai-receptionist')}
              className="flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-accent-500/30 transition-all hover:scale-105 whitespace-nowrap"
            >
              Book an Appointment
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
