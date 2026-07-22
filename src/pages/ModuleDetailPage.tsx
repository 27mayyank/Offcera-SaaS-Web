import React from 'react';
import { useParams, Link, useOutletContext, Navigate } from 'react-router-dom';
import {
  Users,
  UserCheck,
  Boxes,
  CreditCard,
  Headphones,
  LayoutGrid,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ChevronRight,
  Target,
  BarChart3,
  Layers,
  ShieldCheck,
  Building2,
  Clock,
  Zap,
  Kanban,
  UserPlus,
  Calculator,
  ShoppingBag,
  Cpu,
  Receipt,
  Wallet,
  PieChart,
  LifeBuoy,
  Send,
  BookOpen,
  CheckSquare,
  FolderGit2,
  MessageSquare
} from 'lucide-react';
import { MODULES_DATA } from '../data/content';
import { ScrollReveal } from '../components/ScrollReveal';
import { AnimatedBackground } from '../components/AnimatedBackground';

interface OutletContextType {
  onRequestDemo: (moduleName?: string) => void;
}

export const ModuleDetailPage: React.FC = () => {
  const { moduleId } = useParams<{ moduleId: string }>();
  const { onRequestDemo } = useOutletContext<OutletContextType>();

  const module = MODULES_DATA.find(
    (m) => m.slug === moduleId || m.id === moduleId
  );

  if (!module) {
    return <Navigate to="/modules" replace />;
  }

  const getModuleIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users': return <Users className="w-10 h-10 text-blue-600" />;
      case 'UserCheck': return <UserCheck className="w-10 h-10 text-emerald-600" />;
      case 'Boxes': return <Boxes className="w-10 h-10 text-indigo-600" />;
      case 'CreditCard': return <CreditCard className="w-10 h-10 text-amber-600" />;
      case 'Headphones': return <Headphones className="w-10 h-10 text-sky-600" />;
      case 'LayoutGrid': return <LayoutGrid className="w-10 h-10 text-purple-600" />;
      default: return <LayoutGrid className="w-10 h-10 text-blue-600" />;
    }
  };

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'UserCheck': return <UserCheck className="w-5 h-5 text-blue-600" />;
      case 'Kanban': return <Kanban className="w-5 h-5 text-indigo-600" />;
      case 'BarChart3': return <BarChart3 className="w-5 h-5 text-emerald-600" />;
      case 'UserPlus': return <UserPlus className="w-5 h-5 text-teal-600" />;
      case 'Clock': return <Clock className="w-5 h-5 text-amber-600" />;
      case 'Calculator': return <Calculator className="w-5 h-5 text-purple-600" />;
      case 'Boxes': return <Boxes className="w-5 h-5 text-indigo-600" />;
      case 'ShoppingBag': return <ShoppingBag className="w-5 h-5 text-emerald-600" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-rose-600" />;
      case 'Receipt': return <Receipt className="w-5 h-5 text-amber-600" />;
      case 'Wallet': return <Wallet className="w-5 h-5 text-sky-600" />;
      case 'PieChart': return <PieChart className="w-5 h-5 text-emerald-600" />;
      case 'LifeBuoy': return <LifeBuoy className="w-5 h-5 text-blue-600" />;
      case 'Send': return <Send className="w-5 h-5 text-purple-600" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5 text-teal-600" />;
      case 'CheckSquare': return <CheckSquare className="w-5 h-5 text-indigo-600" />;
      case 'FolderGit2': return <FolderGit2 className="w-5 h-5 text-amber-600" />;
      case 'MessageSquare': return <MessageSquare className="w-5 h-5 text-blue-600" />;
      default: return <Zap className="w-5 h-5 text-blue-600" />;
    }
  };

  const relatedModules = MODULES_DATA.filter((m) =>
    module.relatedModuleIds.includes(m.id) || module.relatedModuleIds.includes(m.slug)
  );

  return (
    <div className="space-y-16 pb-20">
      {/* 1. Module Hero Banner */}
      <section className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-16 pb-20 overflow-hidden border-b border-slate-800">
        <AnimatedBackground />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/modules" className="hover:text-white transition-colors">Modules</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-blue-400 font-semibold">{module.name}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-4">
            <div className="space-y-4 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-xs font-bold text-blue-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{module.badge}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
                Offcera {module.name}
              </h1>

              <p className="text-xl font-medium text-slate-300">
                {module.shortTagline}
              </p>

              <p className="text-slate-400 text-base leading-relaxed">
                {module.description}
              </p>
            </div>

            <div className="shrink-0 flex flex-col items-center justify-center p-6 bg-slate-800/90 rounded-2xl border border-slate-700 shadow-xl space-y-3">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700">
                {getModuleIcon(module.iconName)}
              </div>
              <button
                onClick={() => onRequestDemo(module.name)}
                className="w-full text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 px-5 py-2.5 rounded-xl shadow-md transition-colors cursor-pointer"
              >
                Request Demo for {module.name}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. "What it Solves" & Target Audience */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-100 flex items-center gap-1.5 w-max">
                <Zap className="w-3.5 h-3.5" />
                The Problem It Addresses
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                What Offcera {module.name} Solves
              </h2>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                {module.problemSolved}
              </p>
            </div>

            <div className="lg:col-span-5 bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Target className="w-4 h-4 text-blue-600" />
                Target Audience & Teams
              </span>
              <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-normal">
                {module.targetAudience}
              </p>
              <div className="pt-2 border-t border-slate-200 text-xs text-slate-500">
                Fully customizable permissions and workflows for every team tier.
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 3. Detailed Feature Breakdown Grouped into Categories (8-10 Features) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <ScrollReveal direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Deep Feature Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              Engineered for Complete Operational Control
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Every sub-category below delivers granular settings, automated triggers, and exportable audit logs.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {module.featureCategories.map((cat, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1} direction="up">
              <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs hover:shadow-md transition-all space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                  <div className="p-2.5 rounded-xl bg-slate-100">
                    {getCategoryIcon(cat.iconName)}
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {cat.title}
                  </h3>
                </div>

                <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                  {cat.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-2.5">
                      <span className="text-blue-600 font-bold mt-0.5">•</span>
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 4. "How It Works" 4-Step Process */}
      <section className="bg-slate-50 py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <ScrollReveal direction="up">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-white px-3 py-1 rounded-full border border-slate-200">
                Step-by-Step Workflow
              </span>
              <h2 className="text-3xl font-black text-slate-900">
                How Offcera {module.name} Operates
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {module.processSteps.map((step) => (
              <ScrollReveal key={step.step} delay={step.step * 0.1} direction="up">
                <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3 relative h-full">
                  <div className="w-8 h-8 rounded-xl bg-slate-900 text-white font-bold flex items-center justify-center text-xs">
                    {step.step}
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Benefits & Measured ROI */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Proven Measured Impact
            </span>
            <h2 className="text-3xl font-black text-white">
              Expected ROI with Offcera {module.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {module.benefits.map((b, idx) => (
              <div key={idx} className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-2 text-center">
                <div className="text-4xl font-black text-emerald-400">
                  {b.metric}
                </div>
                <div className="text-base font-bold text-white">
                  {b.label}
                </div>
                <p className="text-xs text-slate-300">
                  {b.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Related Modules Cross-Links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h2 className="text-2xl font-bold text-slate-900">
          Works Seamlessly With Other Offcera Modules
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedModules.map((rel) => (
            <Link
              key={rel.id}
              to={`/modules/${rel.slug}`}
              className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs hover:shadow-md hover:border-blue-300 transition-all group flex items-start justify-between"
            >
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  {rel.badge}
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  Offcera {rel.name}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2">
                  {rel.shortTagline}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all shrink-0 ml-2" />
            </Link>
          ))}
        </div>
      </section>

      {/* 7. Bottom CTA Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl">
          <h2 className="text-3xl font-black">
            Ready to Deploy Offcera {module.name}?
          </h2>
          <p className="text-blue-100 text-sm max-w-xl mx-auto">
            Book a live interactive demo with our engineering team to evaluate how {module.name} fits into your current workflow.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              to="/contact"
              className="text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 px-8 py-3.5 rounded-xl shadow-lg transition-all"
            >
              Request Enquiry & Proposal
            </Link>
            <button
              onClick={() => onRequestDemo(module.name)}
              className="text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 px-8 py-3.5 rounded-xl shadow-lg transition-all cursor-pointer"
            >
              Schedule Quick Walkthrough
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
