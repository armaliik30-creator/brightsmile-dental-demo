import { Bot, ArrowRight } from 'lucide-react';
import { useRouter } from '@/router';

export default function AIReceptionistPage() {
  const { navigate } = useRouter();

  return (
    <div className="pt-16 min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-50 via-white to-brand-50/30">
      <div className="max-w-2xl mx-auto px-5 lg:px-8 text-center py-20">
        <div className="w-24 h-24 mx-auto rounded-3xl bg-brand-100 text-brand-600 flex items-center justify-center mb-8 animate-float">
          <Bot className="w-12 h-12" />
        </div>

        <span className="text-sm font-semibold text-brand-500 uppercase tracking-wider">Coming Soon</span>
        <h1 className="mt-3 font-display font-extrabold text-4xl md:text-5xl text-brand-900">AI Receptionist</h1>
        <p className="mt-5 text-slate-600 text-lg leading-relaxed max-w-xl mx-auto">
          Our AI Receptionist will be available here soon to help you book appointments, answer questions,
          and guide you to the right care — any time of day.
        </p>

        <div className="mt-8 inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full px-5 py-2.5 shadow-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-accent-400 animate-pulse" />
          <span className="text-sm font-medium text-slate-600">This page is under construction</span>
        </div>

        <div className="mt-10">
          <button
            onClick={() => navigate('home')}
            className="inline-flex items-center gap-2 text-brand-600 font-semibold hover:gap-3 transition-all"
          >
            Back to Home
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
