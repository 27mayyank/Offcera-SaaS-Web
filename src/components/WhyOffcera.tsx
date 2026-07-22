import React from 'react';
import { DIFFERENTIATORS } from '../data/content';
import { Layers, Sliders, Code2, TrendingUp, Zap, ShieldCheck } from 'lucide-react';

export const WhyOffcera: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layers':
        return Layers;
      case 'Sliders':
        return Sliders;
      case 'Code2':
        return Code2;
      case 'TrendingUp':
        return TrendingUp;
      case 'Zap':
        return Zap;
      case 'ShieldCheck':
        return ShieldCheck;
      default:
        return Layers;
    }
  };

  return (
    <section id="why-offcera" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 uppercase tracking-wider">
            Key Differentiators
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Modern Enterprises Choose Offcera
          </h2>

          <p className="text-base text-slate-600 leading-relaxed">
            Engineered from the ground up by Codecera to fix what traditional, rigid SaaS vendors get wrong.
          </p>
        </div>

        {/* 6 Value Props Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DIFFERENTIATORS.map((diff, index) => {
            const Icon = getIcon(diff.icon);
            return (
              <div
                key={diff.title}
                className="group p-8 rounded-2xl bg-slate-50/80 hover:bg-white border border-slate-200/80 hover:border-blue-300 shadow-2xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-[#1565D8] via-[#29ABE2] to-[#7ED957] p-0.5 shadow-md group-hover:scale-110 transition-transform">
                      <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center text-blue-600">
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>
                    <span className="text-2xl font-black text-slate-200 group-hover:text-blue-100 transition-colors">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-2 group-hover:text-blue-600 transition-colors">
                    {diff.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    {diff.shortDesc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center text-xs font-bold text-slate-400 group-hover:text-blue-600 transition-colors">
                  <span>Enterprise Grade</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
