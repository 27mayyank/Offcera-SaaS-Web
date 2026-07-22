import React, { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Building2,
  TrendingUp,
  Shield,
  Layers,
  Filter
} from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/content';
import { ScrollReveal } from '../components/ScrollReveal';
import { AnimatedBackground } from '../components/AnimatedBackground';

interface OutletContextType {
  onRequestDemo: (moduleName?: string) => void;
}

export const TestimonialsPage: React.FC = () => {
  const { onRequestDemo } = useOutletContext<OutletContextType>();
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');

  const industries = ['All', ...Array.from(new Set(TESTIMONIALS_DATA.map((t) => t.industry)))];

  const filteredTestimonials = selectedIndustry === 'All'
    ? TESTIMONIALS_DATA
    : TESTIMONIALS_DATA.filter((t) => t.industry === selectedIndustry);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-16 pb-20 overflow-hidden border-b border-slate-800">
        <AnimatedBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-emerald-400 bg-emerald-950/80 px-3 py-1.5 rounded-full border border-emerald-800">
            <Award className="w-3.5 h-3.5" />
            Client Case Studies & Proof
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white max-w-3xl mx-auto">
            Real Enterprise Success Profiles
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            See how organizations across logistics, manufacturing, retail, tech services, and creative industries transformed their operational efficiency with Offcera.
          </p>
          <div className="text-xs text-slate-400 font-mono pt-2">
            * Representative client profiles and illustrative outcome statements.
          </div>
        </div>
      </section>

      {/* Filter Tabs & Case Studies List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Industry Filter Bar */}
        <div className="flex items-center justify-between flex-wrap gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
            <Filter className="w-4 h-4 text-blue-600" />
            Filter by Industry:
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {industries.map((ind) => (
              <button
                key={ind}
                onClick={() => setSelectedIndustry(ind)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedIndustry === ind
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {ind}
              </button>
            ))}
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredTestimonials.map((item) => (
            <ScrollReveal key={item.id} direction="up">
              <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  
                  {/* Header info */}
                  <div className="flex items-center justify-between flex-wrap gap-2 pb-4 border-b border-slate-100">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">
                        {item.company}
                      </h2>
                      <p className="text-xs font-semibold text-slate-500 mt-0.5">
                        {item.role} • <span className="text-blue-600">{item.industry}</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {item.modulesUsed.map((mod, modIdx) => (
                        <span key={modIdx} className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                          {mod}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Quote */}
                  <p className="text-sm text-slate-700 italic leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    "{item.quote}"
                  </p>

                  {/* Challenge -> Solution -> Outcome Breakdown */}
                  <div className="space-y-3 pt-2 text-xs sm:text-sm">
                    <div className="space-y-1">
                      <span className="font-bold text-rose-600 uppercase text-[11px] tracking-wider block">
                        The Operational Challenge:
                      </span>
                      <p className="text-slate-600 leading-snug">{item.challenge}</p>
                    </div>

                    <div className="space-y-1">
                      <span className="font-bold text-blue-600 uppercase text-[11px] tracking-wider block">
                        The Offcera Solution:
                      </span>
                      <p className="text-slate-600 leading-snug">{item.solution}</p>
                    </div>

                    <div className="space-y-1 p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                      <span className="font-bold text-emerald-700 uppercase text-[11px] tracking-wider block flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5" />
                        Measured Impact Outcome:
                      </span>
                      <p className="text-emerald-900 font-semibold leading-snug">{item.outcome}</p>
                    </div>
                  </div>

                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    Deployment: {item.modulesUsed.join(', ')}
                  </span>
                  <button
                    onClick={() => onRequestDemo(item.company)}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Request Similar Setup</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 text-center space-y-4 shadow-xl">
          <h2 className="text-3xl font-black">
            Want to Write Your Own Success Story?
          </h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Schedule a personalized live demo to evaluate Offcera for your team.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 px-8 py-3.5 rounded-xl shadow-lg transition-all"
            >
              <span>Schedule Live Walkthrough</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
