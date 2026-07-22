import React, { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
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
  Sliders,
  Check
} from 'lucide-react';
import { MODULES_DATA } from '../data/content';
import { ScrollReveal } from '../components/ScrollReveal';
import { AnimatedBackground } from '../components/AnimatedBackground';

interface OutletContextType {
  onRequestDemo: (moduleName?: string) => void;
}

export const ModulesPage: React.FC = () => {
  const { onRequestDemo } = useOutletContext<OutletContextType>();
  const [activeModuleSlug, setActiveModuleSlug] = useState<string>('crm');
  const [viewMode, setViewMode] = useState<'focused' | 'all'>('focused');

  const getModuleCategory = (slug: string) => {
    switch (slug) {
      case 'crm': return 'Sales & Pipeline';
      case 'hrms': return 'People & Payroll';
      case 'erp': return 'Inventory & SCM';
      case 'finance-ops': return 'Accounting & Invoicing';
      case 'support-marketing': return 'Helpdesk & Campaigns';
      case 'workspace': return 'Docs & Collaboration';
      default: return 'Core Operations';
    }
  };

  const getModuleIcon = (iconName: string, size = 'md') => {
    const iconClasses = size === 'sm' ? 'w-5 h-5' : 'w-7 h-7';
    switch (iconName) {
      case 'Users': return <Users className={`${iconClasses} text-blue-600`} />;
      case 'UserCheck': return <UserCheck className={`${iconClasses} text-emerald-600`} />;
      case 'Boxes': return <Boxes className={`${iconClasses} text-indigo-600`} />;
      case 'CreditCard': return <CreditCard className={`${iconClasses} text-amber-600`} />;
      case 'Headphones': return <Headphones className={`${iconClasses} text-sky-600`} />;
      case 'LayoutGrid': return <LayoutGrid className={`${iconClasses} text-purple-600`} />;
      default: return <LayoutGrid className={`${iconClasses} text-blue-600`} />;
    }
  };

  const activeModule = MODULES_DATA.find(m => m.slug === activeModuleSlug) || MODULES_DATA[0];

  const renderModuleMockup = (type: string) => {
    return (
      <div className="bg-slate-900 rounded-2xl p-4 sm:p-6 text-slate-100 shadow-2xl border border-slate-800 space-y-4">
        {/* Mockup Window Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-xs text-slate-400 font-mono ml-2">
              offcera.app/modules/{type}
            </span>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-900/60 text-blue-300 border border-blue-700/50">
            Live Stream
          </span>
        </div>

        {/* Dynamic Mockup Content visual */}
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/50">
              <div className="text-[10px] text-slate-400 font-medium">Primary Status</div>
              <div className="text-base sm:text-lg font-bold text-emerald-400 mt-1">99.8% Optimal</div>
            </div>
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/50">
              <div className="text-[10px] text-slate-400 font-medium">Active Logs</div>
              <div className="text-base sm:text-lg font-bold text-sky-400 mt-1">1,420 Items</div>
            </div>
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/50">
              <div className="text-[10px] text-slate-400 font-medium">Auto Workflows</div>
              <div className="text-base sm:text-lg font-bold text-amber-400 mt-1">Active</div>
            </div>
          </div>

          <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/40 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-semibold">Real-Time Activity Stream</span>
              <span className="text-slate-500 text-[10px]">Just now</span>
            </div>
            <div className="space-y-1.5 font-mono text-[11px] text-slate-300">
              <div className="p-2 rounded bg-slate-900/80 border border-slate-800 flex justify-between">
                <span>[Auto-Sync] Data updated across CRM & HRMS</span>
                <span className="text-emerald-400">Success</span>
              </div>
              <div className="p-2 rounded bg-slate-900/80 border border-slate-800 flex justify-between">
                <span>[Trigger] Invoice draft created in Finance</span>
                <span className="text-blue-400">Processed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderModuleCard = (module: typeof MODULES_DATA[0], index: number) => (
    <section
      key={module.id}
      id={module.slug}
      className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 space-y-8 animate-in fade-in duration-300"
    >
      {/* Header / Intro */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-8 border-b border-slate-200/80">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-100 border border-slate-200">
              {getModuleIcon(module.iconName)}
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Module {index + 1} of 6 • {getModuleCategory(module.slug)}
              </span>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">
                {module.name}
              </h2>
            </div>
          </div>

          <p className="text-lg font-semibold text-slate-700">
            {module.shortTagline}
          </p>

          <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
            {module.description}
          </p>

          {/* Who it's for line */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-blue-600" />
              Who It's Built For:
            </span>
            <p className="text-xs sm:text-sm font-medium text-slate-800">
              {module.targetAudience}
            </p>
          </div>
        </div>

        {/* Mockup Graphic */}
        <div className="lg:col-span-5">
          {renderModuleMockup(module.mockupType)}
        </div>
      </div>

      {/* What it solves & Key Outcome */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-6 rounded-2xl border border-slate-200/80">
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-rose-600 flex items-center gap-1.5">
            <Zap className="w-4 h-4" />
            The Operational Friction It Solves:
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {module.problemSolved}
          </p>
        </div>

        <div className="space-y-2 border-t md:border-t-0 md:border-l border-slate-200/80 pt-4 md:pt-0 md:pl-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-600 flex items-center gap-1.5">
            <BarChart3 className="w-4 h-4" />
            Primary Business Outcome:
          </h3>
          <p className="text-base font-bold text-slate-900">
            {module.keyOutcome}
          </p>
          <p className="text-xs text-slate-500">
            Measured across client deployments using integrated Offcera workflow automation.
          </p>
        </div>
      </div>

      {/* 6-8 Detailed Feature Bullets */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-blue-600" />
          Comprehensive Capability Breakdown ({module.capabilities.length + 3} Key Features):
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {module.capabilities.map((cap, capIdx) => (
            <div
              key={capIdx}
              className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs hover:border-blue-300 transition-colors flex items-start gap-3"
            >
              <div className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                ✓
              </div>
              <span className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                {cap}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Section Link */}
      <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          to={`/modules/${module.slug}`}
          className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1.5 group"
        >
          <span>Read Standalone Feature Page for {module.name}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>

        <button
          onClick={() => onRequestDemo(module.name)}
          className="text-xs font-bold text-white bg-slate-900 hover:bg-blue-600 px-5 py-2.5 rounded-xl shadow-xs transition-colors cursor-pointer"
        >
          Enquire for {module.name}
        </button>
      </div>
    </section>
  );

  return (
    <div className="space-y-12 pb-20 relative">
      {/* Page Hero Banner */}
      <section className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-16 pb-20 overflow-hidden border-b border-slate-800">
        <AnimatedBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-blue-400 bg-blue-950/80 px-3 py-1.5 rounded-full border border-blue-800">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            Product Suite Deep-Dive
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white max-w-3xl mx-auto">
            The 6 Pillars of Offcera
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Explore the complete feature breakdown for each core module. Deploy all 6 together for a fully unified business operating system, or pick specific modules as needed.
          </p>
        </div>
      </section>

      {/* Main Layout Container with Option A Vertical Sidebar on Desktop & Responsive Grid on Mobile */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Mobile / Tablet Responsive Module Selector Grid (no horizontal scrollbar) */}
        <div className="lg:hidden mb-8 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Select Module to Inspect:
            </span>
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg text-xs font-semibold">
              <button
                onClick={() => setViewMode('focused')}
                className={`px-2.5 py-1 rounded-md transition-all ${
                  viewMode === 'focused' ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                Focused
              </button>
              <button
                onClick={() => setViewMode('all')}
                className={`px-2.5 py-1 rounded-md transition-all ${
                  viewMode === 'all' ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                View All 6
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {MODULES_DATA.map((module) => {
              const isSelected = activeModuleSlug === module.slug;
              return (
                <button
                  key={module.id}
                  onClick={() => {
                    setActiveModuleSlug(module.slug);
                    if (viewMode === 'all') {
                      const elem = document.getElementById(module.slug);
                      if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                    isSelected
                      ? 'bg-slate-900 text-white border-blue-500 shadow-md ring-2 ring-blue-500/20'
                      : 'bg-white text-slate-800 border-slate-200/90 hover:bg-slate-50'
                  }`}
                >
                  <div className={`p-2 rounded-xl shrink-0 ${isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100'}`}>
                    {getModuleIcon(module.iconName, 'sm')}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">{module.name}</div>
                    <div className={`text-[10px] truncate ${isSelected ? 'text-blue-300' : 'text-slate-500'}`}>
                      {getModuleCategory(module.slug)}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Desktop Option A: Vertical Sidebar Navigation List */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-28 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-md space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Core Operational Suite
                  </h3>
                  <div className="text-base font-black text-slate-900">
                    6 Integrated Modules
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-1 bg-blue-50 text-blue-600 rounded-lg border border-blue-100">
                  Select to View
                </span>
              </div>

              {/* Module Buttons Vertical Sidebar Stack */}
              <div className="space-y-2">
                {MODULES_DATA.map((module) => {
                  const isSelected = activeModuleSlug === module.slug;
                  return (
                    <button
                      key={module.id}
                      onClick={() => {
                        setActiveModuleSlug(module.slug);
                        if (viewMode === 'all') {
                          const elem = document.getElementById(module.slug);
                          if (elem) {
                            elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }
                        }
                      }}
                      className={`w-full p-3.5 rounded-2xl text-left border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer group ${
                        isSelected
                          ? 'bg-slate-900 text-white border-blue-500 shadow-lg ring-2 ring-blue-500/20 translate-x-1'
                          : 'bg-white text-slate-800 border-slate-200/80 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`p-2.5 rounded-xl shrink-0 transition-transform group-hover:scale-105 ${
                          isSelected ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {getModuleIcon(module.iconName, 'sm')}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className={`text-sm font-bold truncate ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                              {module.name}
                            </span>
                            <span className={`text-[9px] font-extrabold px-1.5 py-0.2 rounded uppercase ${
                              isSelected ? 'bg-blue-500/30 text-blue-200' : 'bg-slate-100 text-slate-600'
                            }`}>
                              {module.badge}
                            </span>
                          </div>
                          <p className={`text-xs truncate ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                            {getModuleCategory(module.slug)}
                          </p>
                        </div>
                      </div>

                      <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${
                        isSelected ? 'text-blue-400 translate-x-0.5' : 'text-slate-300 group-hover:text-slate-500'
                      }`} />
                    </button>
                  );
                })}
              </div>

              {/* View mode toggle button */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>View Display Mode:</span>
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg font-semibold">
                  <button
                    onClick={() => setViewMode('focused')}
                    className={`px-2.5 py-1 rounded-md transition-all ${
                      viewMode === 'focused' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Focused
                  </button>
                  <button
                    onClick={() => setViewMode('all')}
                    className={`px-2.5 py-1 rounded-md transition-all ${
                      viewMode === 'all' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    View All 6
                  </button>
                </div>
              </div>
            </div>

            {/* Customization Callout Box in Sidebar */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 text-white border border-slate-800 space-y-3 shadow-lg">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 bg-blue-950/80 px-2.5 py-1 rounded-md border border-blue-800">
                Custom Tailored
              </span>
              <h4 className="text-base font-bold text-white">
                Need Custom Workflows or Connectors?
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Codecera builds fully bespoke versions of Offcera with custom business logic and ERP/legacy API bridges.
              </p>
              <Link
                to="/customization"
                className="inline-flex items-center gap-1 text-xs font-bold text-blue-400 hover:text-blue-300 group pt-1"
              >
                <span>Learn about Customized Builds</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </aside>

          {/* Right Main Content Panel */}
          <main className="lg:col-span-8 space-y-12">
            {viewMode === 'focused' ? (
              <div>
                {renderModuleCard(activeModule, MODULES_DATA.findIndex(m => m.slug === activeModule.slug))}
              </div>
            ) : (
              <div className="space-y-16">
                {MODULES_DATA.map((mod, idx) => renderModuleCard(mod, idx))}
              </div>
            )}
          </main>

        </div>
      </div>

      {/* Bottom CTA Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 text-center space-y-4 shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-black">
            Want All 6 Modules Integrated for Your Organization?
          </h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Schedule a customized demo to see how data flows seamlessly between CRM, HRMS, ERP, Finance, Support, and Workspace.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 px-6 py-3 rounded-xl shadow-md transition-all"
            >
              <span>Contact Solution Architect</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
