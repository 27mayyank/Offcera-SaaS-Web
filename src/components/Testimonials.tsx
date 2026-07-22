import React from 'react';
import { TESTIMONIALS_DATA } from '../data/content';
import { Quote, Building, Info, Star } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50/60 border-y border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-blue-700 uppercase tracking-wider">
            Social Proof & Client Stories
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Trusted by Early Adopter Enterprises
          </h2>

          <p className="text-base text-slate-600 leading-relaxed">
            See how Offcera’s unified operations engine is elevating productivity for leaders across industries.
          </p>

          {/* Explicit Developer Notice Label as requested */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-amber-50 border border-amber-200 text-[11px] font-semibold text-amber-800">
            <Info className="w-3.5 h-3.5 text-amber-600" />
            <span>Sample client feedback representation from Offcera&apos;s 10+ early enterprise deployments</span>
          </div>
        </div>

        {/* 3 Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((t, index) => (
            <div
              key={index}
              className="p-8 rounded-3xl bg-white border border-slate-200/90 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between relative"
            >
              <div className="space-y-4">
                {/* Rating Stars & Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-slate-200" />
                </div>

                {/* Quote Text */}
                <p className="text-sm text-slate-700 leading-relaxed italic font-normal">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Modules Used Tag Pill */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {t.modulesUsed.map((m) => (
                    <span
                      key={m}
                      className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              {/* Author & Company Profile */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-slate-900">{t.author}</div>
                  <div className="text-xs text-slate-500 font-medium">{t.role}</div>
                  <div className="text-xs font-semibold text-blue-600 mt-0.5 flex items-center gap-1">
                    <Building className="w-3 h-3" />
                    {t.company}
                  </div>
                </div>

                <div className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-md border border-slate-200">
                  {t.industry}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
