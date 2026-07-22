import React, { useState } from 'react';
import { MODULES_DATA } from '../data/content';
import { ModuleItem } from '../types';
import {
  Users,
  UserCheck,
  Boxes,
  CreditCard,
  Headphones,
  LayoutGrid,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  TrendingUp,
  PieChart,
  ShieldAlert,
  Zap
} from 'lucide-react';

interface ModulesSectionProps {
  onRequestDemo: (module?: string) => void;
}

export const ModulesSection: React.FC<ModulesSectionProps> = ({ onRequestDemo }) => {
  const [activeModuleId, setActiveModuleId] = useState<string>('crm');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return Users;
      case 'UserCheck':
        return UserCheck;
      case 'Boxes':
        return Boxes;
      case 'CreditCard':
        return CreditCard;
      case 'Headphones':
        return Headphones;
      case 'LayoutGrid':
        return LayoutGrid;
      default:
        return Users;
    }
  };

  const activeModule = MODULES_DATA.find((m) => m.id === activeModuleId) || MODULES_DATA[0];
  const ActiveIcon = getIcon(activeModule.iconName);

  return (
    <section id="modules" className="py-20 bg-slate-50/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-blue-700 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            6 Core Operational Modules
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Comprehensive Suite for Every Business Function
          </h2>

          <p className="text-base text-slate-600 leading-relaxed">
            Deploy individually or interconnect all 6 modules. Offcera eliminates data silos and brings every team under one unified digital roof.
          </p>
        </div>

        {/* Interactive Tab/Switcher Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Navigation Buttons (6 Modules) */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 gap-2.5 no-scrollbar">
            {MODULES_DATA.map((module) => {
              const Icon = getIcon(module.iconName);
              const isSelected = activeModuleId === module.id;

              return (
                <button
                  key={module.id}
                  onClick={() => setActiveModuleId(module.id)}
                  className={`flex-shrink-0 lg:flex-shrink w-auto lg:w-full text-left p-4 rounded-2xl border transition-all duration-300 group cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 shadow-xl shadow-slate-900/10'
                      : 'bg-white text-slate-800 border-slate-200/80 hover:border-blue-300 hover:bg-white shadow-2xs'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`p-2.5 rounded-xl transition-all ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#1565D8] to-[#7ED957] text-white shadow-md'
                          : 'bg-slate-100 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm sm:text-base tracking-tight truncate">
                          {module.name}
                        </span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${
                            isSelected
                              ? 'bg-blue-500/20 text-blue-300'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {module.badge}
                        </span>
                      </div>
                      <p
                        className={`text-xs mt-0.5 truncate ${
                          isSelected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {module.shortTagline}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Detailed Content Panel */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xl relative overflow-hidden transition-all duration-300">
            {/* Header of Active Module */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#1565D8] via-[#29ABE2] to-[#7ED957] text-white shadow-md">
                  <ActiveIcon className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    {activeModule.badge}
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                    {activeModule.name} — {activeModule.shortTagline}
                  </h3>
                </div>
              </div>

              {/* Key Outcome Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-bold">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                <span>{activeModule.keyOutcome}</span>
              </div>
            </div>

            {/* Body Description & Capabilities */}
            <div className="mt-6 space-y-6">
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base font-normal">
                {activeModule.description}
              </p>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Core Enterprise Capabilities
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeModule.capabilities.map((cap, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50/80 border border-slate-200/60 hover:bg-slate-100/50 transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-xs font-medium text-slate-800 leading-tight">
                        {cap}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Module Custom Interactive Mockup Widget */}
              <div className="mt-6 p-4 rounded-2xl bg-slate-900 text-white space-y-3">
                <div className="flex items-center justify-between text-xs border-b border-slate-800 pb-2">
                  <span className="font-mono text-blue-400 flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-amber-400" /> Live Module
                    Architecture
                  </span>
                  <span className="text-slate-400">Offcera Core Engine v2026</span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700/60">
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">
                      Integration
                    </div>
                    <div className="font-bold text-white mt-0.5">REST API + Webhooks</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700/60">
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">
                      Security
                    </div>
                    <div className="font-bold text-emerald-400 mt-0.5">Role-Based RBAC</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700/60">
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">
                      Deployment
                    </div>
                    <div className="font-bold text-blue-300 mt-0.5">Standard or Custom</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
                <span className="text-xs text-slate-500 font-medium">
                  Need custom logic for {activeModule.name}? Codecera can build it.
                </span>

                <button
                  onClick={() => onRequestDemo(activeModule.name)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#1565D8] via-[#29ABE2] to-[#7ED957] shadow-md hover:shadow-lg hover:scale-[1.02] transition-all"
                >
                  <Sparkles className="w-4 h-4 text-emerald-200" />
                  <span>Enquire About {activeModule.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
