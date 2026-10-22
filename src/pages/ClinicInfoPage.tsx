import { MapPin, Phone, Mail, Clock, Car, HeartHandshake, ShieldPlus, Wifi } from 'lucide-react';
import { useRouter } from '@/router';

const hours = [
  { day: 'Monday', time: '8:00 AM – 6:00 PM' },
  { day: 'Tuesday', time: '8:00 AM – 6:00 PM' },
  { day: 'Wednesday', time: '8:00 AM – 6:00 PM' },
  { day: 'Thursday', time: '8:00 AM – 8:00 PM' },
  { day: 'Friday', time: '8:00 AM – 6:00 PM' },
  { day: 'Saturday', time: '9:00 AM – 2:00 PM' },
  { day: 'Sunday', time: 'Closed' },
];

const amenities = [
  { icon: Car, title: 'Free Parking', desc: 'On-site parking for all patients' },
  { icon: Wifi, title: 'Free Wi-Fi', desc: 'Stay connected in the waiting room' },
  { icon: HeartHandshake, title: 'Comfort First', desc: 'Blankets, pillows, and noise-cancelling headphones' },
  { icon: ShieldPlus, title: 'Strict Sterilization', desc: 'Hospital-grade hygiene on all equipment' },
];

const clinicImg = 'https://images.pexels.com/photos/4269268/pexels-photo-4269268.jpeg?auto=compress&cs=tinysrgb&w=1200';

export default function ClinicInfoPage() {
  const { navigate } = useRouter();

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-gradient-to-br from-brand-800 to-brand-600 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 text-center">
          <span className="text-sm font-semibold text-brand-200 uppercase tracking-wider">Visit Us</span>
          <h1 className="mt-3 font-display font-extrabold text-4xl md:text-5xl text-white">Clinic Information</h1>
          <p className="mt-5 text-brand-50/80 max-w-2xl mx-auto text-lg">
            Everything you need to know about our location, hours, and the amenities we offer to make your visit comfortable.
          </p>
        </div>
      </section>

      {/* Location & hours */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-display font-extrabold text-3xl text-brand-900">Find us</h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                We're conveniently located in the heart of Springfield, with easy access and free parking right outside our door.
              </p>

              <div className="mt-8 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <iframe
                  title="Clinic location"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-118.4%2C34.0%2C-118.3%2C34.1&layer=mapnik&marker=34.05%2C-118.35"
                  className="w-full h-72"
                  loading="lazy"
                />
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-brand-900">Address</h3>
                    <p className="text-slate-500 text-sm mt-0.5">128 Smile Avenue, Springfield, CA 90210</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-brand-900">Phone</h3>
                    <a href="tel:+18005550199" className="text-slate-500 text-sm mt-0.5 hover:text-brand-600 transition-colors">(800) 555-0199</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-brand-900">Email</h3>
                    <a href="mailto:hello@brightsmile.com" className="text-slate-500 text-sm mt-0.5 hover:text-brand-600 transition-colors">hello@brightsmile.com</a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-display font-extrabold text-3xl text-brand-900">Opening hours</h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                We offer extended evening hours on Thursdays and Saturday appointments for busy families.
              </p>
              <div className="mt-8 bg-white rounded-2xl border border-slate-100 overflow-hidden">
                <ul className="divide-y divide-slate-50">
                  {hours.map((h, i) => (
                    <li key={i} className="flex items-center justify-between px-6 py-4">
                      <span className="flex items-center gap-3 text-slate-700 font-medium">
                        <Clock className="w-4 h-4 text-brand-400" />
                        {h.day}
                      </span>
                      <span className={`text-sm ${h.time === 'Closed' ? 'text-red-400' : 'text-slate-600'}`}>
                        {h.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 rounded-2xl bg-accent-50 border border-accent-100 p-6">
                <h3 className="font-display font-bold text-accent-800 flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Dental Emergency?
                </h3>
                <p className="mt-2 text-sm text-accent-700/80">
                  We reserve same-day slots for urgent cases. Call us right away at (800) 555-0199.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-20 lg:py-28 bg-brand-50/50">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <img src={clinicImg} alt="Modern dental clinic interior" className="rounded-2xl shadow-xl w-full object-cover" />
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-sm font-semibold text-brand-500 uppercase tracking-wider">Patient Comfort</span>
              <h2 className="mt-3 font-display font-extrabold text-3xl md:text-4xl text-brand-900">Designed for your comfort</h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Our clinic was built from the ground up to feel calm and welcoming. From the moment you walk in,
                every detail is designed to make your visit as relaxing as possible.
              </p>
              <div className="mt-8 grid sm:grid-cols-2 gap-5">
                {amenities.map((a, i) => (
                  <div key={i} className="bg-white rounded-xl p-5 border border-slate-100">
                    <div className="w-10 h-10 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center mb-3">
                      <a.icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-sm text-brand-900">{a.title}</h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{a.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 text-center">
          <h2 className="font-display font-extrabold text-2xl md:text-3xl text-brand-900">Come visit us</h2>
          <p className="mt-4 text-slate-600 max-w-xl mx-auto">
            We'd love to welcome you to BrightSmile. Book your first appointment today.
          </p>
          <button
            onClick={() => navigate('ai-receptionist')}
            className="mt-7 inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-brand-500/25 transition-all hover:scale-105"
          >
            Book an Appointment
          </button>
        </div>
      </section>
    </div>
  );
}
