import React from 'react';
import { TIMELINE_EVENTS } from '../data/content';
import { Building2, Rocket, Award, ShieldCheck, CheckCircle, ArrowUpRight } from 'lucide-react';

export const AboutCodecera: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Brand Story */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-blue-700 uppercase tracking-wider">
              Engineering Excellence
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Backed by <span className="text-offcera-gradient">Codecera</span> — Founded in 2022
            </h2>

            <p className="text-slate-600 leading-relaxed text-sm sm:text-base font-normal">
              Codecera was established in 2022 with a clear mission: to build robust, scalable, and intuitive software solutions for modern enterprises. After years of designing custom web architectures and backend systems for international clients, Codecera launched <strong className="text-slate-900 font-semibold">Offcera</strong> in 2026.
            </p>

            <p className="text-slate-600 leading-relaxed text-sm sm:text-base font-normal">
              Offcera represents the culmination of Codecera’s engineering rigor — combining CRM, HRMS, ERP, Finance, Support, and Workspace into a single, cohesive operating system that has already transformed business operations for 10+ enterprise clients.
            </p>

            <div className="pt-2 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-2xl font-black text-slate-900">2022</div>
                <div className="text-xs font-semibold text-slate-600 mt-1">Codecera Established</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Custom Software Engineering</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-2xl font-black text-blue-600">10+</div>
                <div className="text-xs font-semibold text-slate-600 mt-1">Companies Onboarded</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Active Enterprise Users</div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Vertical Timeline Component */}
          <div className="lg:col-span-6 bg-slate-50/80 rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xl relative">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight mb-6 flex items-center justify-between">
              <span>The Evolution of Offcera</span>
              <span className="text-xs font-mono text-slate-400">2022 — Present</span>
            </h3>

            <div className="relative border-l-2 border-blue-200/80 ml-3 space-y-8 pl-6 my-2">
              {TIMELINE_EVENTS.map((event, index) => (
                <div key={event.year} className="relative group">
                  {/* Timeline Dot Badge */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-blue-600 group-hover:scale-125 group-hover:border-emerald-500 transition-all" />

                  <div className="space-y-1">
                    <span className="inline-block text-xs font-extrabold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-100">
                      {event.year}
                    </span>

                    <h4 className="text-base font-bold text-slate-900 tracking-tight">
                      {event.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
