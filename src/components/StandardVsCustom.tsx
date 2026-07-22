import React from 'react';
import { COMPARISON_DATA } from '../data/content';
import { CheckCircle2, Sparkles, ArrowRight, Clock, ShieldCheck, Cpu } from 'lucide-react';

interface StandardVsCustomProps {
  onRequestDemo: (version?: string) => void;
}

export const StandardVsCustom: React.FC<StandardVsCustomProps> = ({ onRequestDemo }) => {
  return (
    <section id="standard-vs-custom" className="py-20 bg-slate-50/70 border-y border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-blue-700 uppercase tracking-wider">
            Flexible Deployment Options
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Standard or 100% Customized. You Decide.
          </h2>

          <p className="text-base text-slate-600 leading-relaxed">
            Unlike inflexible SaaS products that force you into rigid boxes, Offcera is available as a ready-to-deploy standard suite or a bespoke build customized by Codecera engineers.
          </p>
        </div>

        {/* Two Main Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: Standard Offcera */}
          <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-blue-600" />
                  {COMPARISON_DATA.standard.timeline}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Ready-to-Deploy
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                  {COMPARISON_DATA.standard.title}
                </h3>
                <p className="text-sm font-semibold text-blue-600 mt-1">
                  {COMPARISON_DATA.standard.subtitle}
                </p>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {COMPARISON_DATA.standard.target}
              </p>

              <div className="pt-4 border-t border-slate-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                  What&apos;s Included in Standard
                </h4>

                <ul className="space-y-3">
                  {COMPARISON_DATA.standard.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom CTA Button */}
            <div className="mt-8 pt-6 border-t border-slate-100">
              <button
                onClick={() => onRequestDemo('Standard Offcera')}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl text-sm font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200/80 transition-all cursor-pointer"
              >
                <span>Enquire About Standard Version</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card 2: Customized Offcera (Highlighted Premium) */}
          <div className="rounded-3xl bg-slate-900 text-white border border-slate-800 p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between">
            {/* Top Accent Gradient Border */}
            <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-[#1565D8] via-[#29ABE2] to-[#7ED957]" />

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-blue-500/20 to-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                  Codecera Engineered
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  100% Tailored
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-black text-white tracking-tight">
                  {COMPARISON_DATA.customized.title}
                </h3>
                <p className="text-sm font-semibold text-emerald-400 mt-1">
                  {COMPARISON_DATA.customized.subtitle}
                </p>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {COMPARISON_DATA.customized.target}
              </p>

              <div className="pt-4 border-t border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                  Bespoke Enterprise Capabilities
                </h4>

                <ul className="space-y-3">
                  {COMPARISON_DATA.customized.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-200 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom CTA Button */}
            <div className="mt-8 pt-6 border-t border-slate-800">
              <button
                onClick={() => onRequestDemo('Customized Offcera')}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-[#1565D8] via-[#29ABE2] to-[#7ED957] shadow-lg shadow-blue-500/20 hover:shadow-xl hover:scale-[1.01] transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-emerald-200" />
                <span>Enquire About Custom Build</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
