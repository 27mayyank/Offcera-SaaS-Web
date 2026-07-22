import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  Sliders,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
  Code2,
  Clock,
  ShieldCheck,
  Building2,
  Briefcase,
  Factory,
  Store,
  Palette,
  FileCode2,
  Layers
} from 'lucide-react';
import { COMPARISON_DATA, CUSTOMIZATION_WORKFLOW, INDUSTRY_USE_CASES } from '../data/content';
import { ScrollReveal } from '../components/ScrollReveal';
import { AnimatedBackground } from '../components/AnimatedBackground';

interface OutletContextType {
  onRequestDemo: (moduleName?: string) => void;
}

export const CustomizationPage: React.FC = () => {
  const { onRequestDemo } = useOutletContext<OutletContextType>();

  const getIndustryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Briefcase': return <Briefcase className="w-6 h-6 text-blue-600" />;
      case 'Factory': return <Factory className="w-6 h-6 text-indigo-600" />;
      case 'Store': return <Store className="w-6 h-6 text-emerald-600" />;
      case 'Palette': return <Palette className="w-6 h-6 text-purple-600" />;
      default: return <Building2 className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-16 pb-20 overflow-hidden border-b border-slate-800">
        <AnimatedBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-emerald-400 bg-emerald-950/80 px-3 py-1.5 rounded-full border border-emerald-800">
            <Sliders className="w-3.5 h-3.5" />
            Tailored Enterprise Architecture
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white max-w-3xl mx-auto">
            Standard Offcera vs. Customized Offcera
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Software shouldn't force your business to compromise its real-world workflows. Choose instant standard deployment or let Codecera tailor the codebase to your exact specifications.
          </p>
        </div>
      </section>

      {/* Comparison Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Standard Offcera Card */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                    {COMPARISON_DATA.standard.badge}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                    <Clock className="w-3.5 h-3.5 text-blue-600" />
                    {COMPARISON_DATA.standard.timeline}
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-slate-900">
                    {COMPARISON_DATA.standard.title}
                  </h2>
                  <p className="text-xs font-semibold text-slate-500 mt-1">
                    {COMPARISON_DATA.standard.subtitle}
                  </p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                  {COMPARISON_DATA.standard.target}
                </p>

                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                    What's Included:
                  </h3>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                    {COMPARISON_DATA.standard.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={() => onRequestDemo('Standard Offcera')}
                  className="w-full py-3.5 px-6 font-bold text-sm text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
                >
                  Enquire for Standard Deployment
                </button>
              </div>
            </div>

            {/* Customized Offcera Card */}
            <div className="bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-2xl flex flex-col justify-between space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800 flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5" />
                    {COMPARISON_DATA.customized.badge}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-semibold text-slate-300 bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700">
                    <Clock className="w-3.5 h-3.5 text-emerald-400" />
                    {COMPARISON_DATA.customized.timeline}
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-white">
                    {COMPARISON_DATA.customized.title}
                  </h2>
                  <p className="text-xs font-semibold text-emerald-400 mt-1">
                    {COMPARISON_DATA.customized.subtitle}
                  </p>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed bg-slate-800/80 p-4 rounded-xl border border-slate-700/80">
                  {COMPARISON_DATA.customized.target}
                </p>

                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                    Engineered Custom Capabilities:
                  </h3>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                    {COMPARISON_DATA.customized.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 relative z-10">
                <button
                  onClick={() => onRequestDemo('Customized Offcera')}
                  className="w-full py-3.5 px-6 font-bold text-sm text-slate-900 bg-white hover:bg-slate-100 rounded-xl transition-colors shadow-lg cursor-pointer"
                >
                  Request Bespoke Scope Consultation
                </button>
              </div>
            </div>

          </div>
        </ScrollReveal>
      </section>

      {/* 4-Step How Customization Works Process */}
      <section className="bg-slate-50 py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <ScrollReveal direction="up">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-white px-3 py-1 rounded-full border border-slate-200">
                Engineering Timeline
              </span>
              <h2 className="text-3xl font-black text-slate-900">
                The Codecera Customization Methodology
              </h2>
              <p className="text-slate-600 text-sm">
                From initial discovery to final staff onboarding, here is how Codecera engineers custom builds.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CUSTOMIZATION_WORKFLOW.map((wf) => (
              <ScrollReveal key={wf.step} delay={parseInt(wf.step) * 0.1} direction="up">
                <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs space-y-3 h-full relative">
                  <div className="text-2xl font-black text-blue-600 font-mono">
                    {wf.step}
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {wf.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {wf.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Use-Cases */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <ScrollReveal direction="up">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
              Industry Tailoring
            </span>
            <h2 className="text-3xl font-black text-slate-900">
              Bespoke Workflows by Industry Sector
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {INDUSTRY_USE_CASES.map((useCase) => (
            <ScrollReveal key={useCase.id} direction="up">
              <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs hover:shadow-md transition-all space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-slate-100">
                    {getIndustryIcon(useCase.iconName)}
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {useCase.industry}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">
                      {useCase.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {useCase.description}
                </p>

                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Custom Built Workflows:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {useCase.keyWorkflows.map((wf, wfIdx) => (
                      <span key={wfIdx} className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                        {wf}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-xl">
          <h2 className="text-3xl font-black">
            Have Unique Business Rules or Legacy Data?
          </h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Book a consultation with a Codecera solution architect to review your technical requirements.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 px-8 py-3.5 rounded-xl shadow-lg transition-all"
            >
              <span>Schedule Technical Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
