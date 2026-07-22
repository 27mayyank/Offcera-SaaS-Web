import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  Users,
  UserCheck,
  Boxes,
  CreditCard,
  Headphones,
  LayoutGrid,
  ArrowRight,
  Shield,
  Zap,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  Award,
  Layers,
  Building2,
  Lock
} from 'lucide-react';
import { Hero } from '../components/Hero';
import { ScrollReveal } from '../components/ScrollReveal';
import { StatCounter } from '../components/StatCounter';
import { MODULES_DATA, STATS_DATA, DIFFERENTIATORS, TESTIMONIALS_DATA } from '../data/content';

interface OutletContextType {
  onRequestDemo: (moduleName?: string) => void;
}

export const HomePage: React.FC = () => {
  const { onRequestDemo } = useOutletContext<OutletContextType>();

  const getModuleIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users': return <Users className="w-6 h-6 text-blue-600" />;
      case 'UserCheck': return <UserCheck className="w-6 h-6 text-emerald-600" />;
      case 'Boxes': return <Boxes className="w-6 h-6 text-indigo-600" />;
      case 'CreditCard': return <CreditCard className="w-6 h-6 text-amber-600" />;
      case 'Headphones': return <Headphones className="w-6 h-6 text-sky-600" />;
      case 'LayoutGrid': return <LayoutGrid className="w-6 h-6 text-purple-600" />;
      default: return <LayoutGrid className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-16 md:space-y-24 pb-16">
      {/* 1. Hero Section */}
      <Hero
        onRequestDemo={(mod) => onRequestDemo(mod)}
        onExploreModules={() => {
          const elem = document.getElementById('modules-preview');
          if (elem) elem.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 2. Stats Bar Section with Animated Count-Up */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" duration={0.6}>
          <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden border border-slate-800">
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {STATS_DATA.map((stat, idx) => (
                <div key={idx} className="space-y-2 border-l-2 border-blue-500/30 pl-4 sm:pl-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-blue-400">
                    {stat.highlight}
                  </div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white flex items-baseline gap-1">
                    <StatCounter
                      value={stat.numericValue || 0}
                      suffix={stat.suffix || ''}
                      prefix={stat.prefix || ''}
                      displayFallback={stat.number}
                    />
                  </div>
                  <div className="text-sm font-semibold text-slate-200">
                    {stat.label}
                  </div>
                  <p className="text-xs text-slate-400 leading-snug">
                    {stat.sublabel}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 3. Modules Compact Preview Section */}
      <section id="modules-preview" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
              <Sparkles className="w-3.5 h-3.5" />
              6 Core Pillars, 1 Platform
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Explore Offcera's Operational Modules
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Every module is engineered as an autonomous powerhouse yet interconnected via Offcera's single unified database—eliminating double data entry forever.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULES_DATA.map((module, index) => (
            <ScrollReveal key={module.id} delay={index * 0.08} direction="up">
              <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-2xl bg-slate-100 group-hover:bg-blue-50 group-hover:scale-110 transition-all duration-300">
                      {getModuleIcon(module.iconName)}
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 group-hover:border-blue-200 group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">
                      {module.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {module.name}
                    </h3>
                    <p className="text-xs font-semibold text-slate-500 mt-0.5">
                      {module.shortTagline}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {module.description}
                  </p>

                  <div className="pt-2 border-t border-slate-100">
                    <div className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100 inline-block">
                      Key Outcome: {module.keyOutcome}
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/modules/${module.slug}`}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 group/btn"
                  >
                    <span>Dedicated Module Page</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                  <button
                    onClick={() => onRequestDemo(module.name)}
                    className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-2 py-1 rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/modules"
            className="inline-flex items-center gap-2 text-sm font-bold text-white bg-slate-900 hover:bg-blue-600 px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 group"
          >
            <span>View Complete Deep-Dive Modules Overview</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* 4. Why Offcera Value Props Teaser */}
      <section className="bg-slate-50 py-16 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-white px-3 py-1 rounded-full border border-slate-200">
                Enterprise Differentiators
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Why Enterprises Choose Offcera Over Generic SaaS
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Generic off-the-shelf software forces your teams to adapt to rigid templates. Offcera brings the strength of a fully integrated suite combined with Codecera's custom engineering.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIFFERENTIATORS.slice(0, 6).map((item, idx) => (
              <ScrollReveal key={item.id} delay={idx * 0.08} direction="up">
                <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md hover:border-blue-200 transition-all duration-300 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.shortDesc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline"
            >
              Learn more about our architecture, security, and support →
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Standard vs Customized Teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-slate-800">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10">
              <div className="space-y-6">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800">
                  Two Deployment Pathways
                </span>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                  Standard Off-the-Shelf or 100% Customized
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Choose <strong>Standard Offcera</strong> for fast 48-hour deployment with pre-configured operational workflows, or choose <strong>Customized Offcera</strong> where Codecera’s engineering team adapts database logic, UI screens, and custom API connectors to your exact requirements.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Link
                    to="/customization"
                    className="text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 px-6 py-3 rounded-xl shadow-lg transition-all duration-200 flex items-center gap-2 group"
                  >
                    <span>Compare Deployment Models</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <button
                    onClick={() => onRequestDemo()}
                    className="text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl shadow-lg transition-all duration-200 cursor-pointer"
                  >
                    Discuss Custom Scope
                  </button>
                </div>
              </div>

              <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 border border-slate-700/80 space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  How Customization Works
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                  <div className="flex items-start gap-3 p-2.5 rounded-lg bg-slate-900/60">
                    <span className="font-bold text-blue-400 text-xs px-2 py-0.5 rounded bg-blue-950">1</span>
                    <span><strong>Discovery:</strong> Map your existing departmental tools & workflows.</span>
                  </div>
                  <div className="flex items-start gap-3 p-2.5 rounded-lg bg-slate-900/60">
                    <span className="font-bold text-blue-400 text-xs px-2 py-0.5 rounded bg-blue-950">2</span>
                    <span><strong>Scoping:</strong> Technical blueprint for custom DB schemas & APIs.</span>
                  </div>
                  <div className="flex items-start gap-3 p-2.5 rounded-lg bg-slate-900/60">
                    <span className="font-bold text-blue-400 text-xs px-2 py-0.5 rounded bg-blue-950">3</span>
                    <span><strong>Bespoke Build:</strong> Codecera developers craft custom fields & screens.</span>
                  </div>
                  <div className="flex items-start gap-3 p-2.5 rounded-lg bg-slate-900/60">
                    <span className="font-bold text-blue-400 text-xs px-2 py-0.5 rounded bg-blue-950">4</span>
                    <span><strong>Onboarding:</strong> Guided staff training and SLA maintenance.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 6. Testimonials Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
              Client Success Proof
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Trusted by 10+ Client Enterprises
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Read how organizations across logistics, manufacturing, and tech services replaced fragmented software with Offcera.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.slice(0, 3).map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 0.1} direction="up">
              <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-amber-400">
                    {'★'.repeat(5)}
                  </div>
                  <p className="text-sm text-slate-700 italic leading-relaxed">
                    "{item.quote}"
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <div className="font-bold text-sm text-slate-900">{item.company}</div>
                  <div className="text-xs text-slate-500">{item.role} • {item.industry}</div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/testimonials"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline"
          >
            Read all 6 detailed client case study breakdowns →
          </Link>
        </div>
      </section>

      {/* 7. Final Call to Action Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-14 text-center space-y-6 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-sky-500/10 to-emerald-500/20 pointer-events-none" />
            <div className="max-w-2xl mx-auto space-y-4 relative z-10">
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Ready to Streamline Your Business Operations?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Schedule a personalized demo with our solution architects today. See how Offcera can replace your fragmented software subscriptions in days.
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <Link
                  to="/contact"
                  className="text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 px-8 py-3.5 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-200"
                >
                  Schedule Live Walkthrough
                </Link>
                <button
                  onClick={() => onRequestDemo()}
                  className="text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 px-8 py-3.5 rounded-xl shadow-xl transition-all duration-200 cursor-pointer"
                >
                  Quick Demo Request
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
