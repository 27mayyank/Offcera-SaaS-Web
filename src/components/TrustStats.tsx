import React from 'react';
import { STATS_DATA } from '../data/content';
import { Calendar, Rocket, Building2, Sliders } from 'lucide-react';

export const TrustStats: React.FC = () => {
  const icons = [Calendar, Rocket, Building2, Sliders];

  return (
    <section className="py-12 bg-white border-y border-slate-200/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS_DATA.map((stat, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={stat.label}
                className="group relative p-6 rounded-2xl bg-slate-50/70 hover:bg-white border border-slate-200/80 hover:border-blue-300 shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Top Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-700 group-hover:border-blue-200 transition-colors">
                    {stat.highlight}
                  </span>
                  <div className="p-2 rounded-xl bg-gradient-to-r from-[#1565D8]/10 to-[#7ED957]/10 text-blue-600 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Big Number */}
                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight group-hover:text-offcera-gradient transition-colors">
                    {stat.number}
                  </div>
                  <div className="text-sm font-bold text-slate-800">
                    {stat.label}
                  </div>
                </div>

                {/* Subtext */}
                <p className="mt-3 text-xs text-slate-500 leading-relaxed font-normal">
                  {stat.sublabel}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
