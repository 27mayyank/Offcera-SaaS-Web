import React, { useState } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Users, UserCheck, Boxes, CreditCard, Headphones, LayoutGrid, CheckCircle2, TrendingUp, Activity, BarChart3, ChevronRight } from 'lucide-react';

interface HeroProps {
  onRequestDemo: (module?: string) => void;
  onExploreModules: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onRequestDemo, onExploreModules }) => {
  const [activeHeroTab, setActiveHeroTab] = useState<'crm' | 'hrms' | 'erp' | 'finance'>('crm');

  const floatingModules = [
    { id: 'crm', label: 'CRM', icon: Users, color: 'from-blue-500 to-cyan-400', stat: '$1.4M Pipeline' },
    { id: 'hrms', label: 'HRMS', icon: UserCheck, color: 'from-emerald-500 to-teal-400', stat: '148 Active Staff' },
    { id: 'erp', label: 'ERP', icon: Boxes, color: 'from-indigo-500 to-blue-400', stat: '99.8% In-Stock' },
    { id: 'finance', label: 'Finance', icon: CreditCard, color: 'from-teal-500 to-emerald-400', stat: '+$340k Revenue' },
  ];

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-slate-50/60 via-white to-slate-50/30">
      {/* Abstract Background Accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-blue-100/40 via-emerald-100/30 to-blue-50/20 blur-3xl rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100/80 border border-slate-200/80 text-xs font-semibold text-slate-700 shadow-xs backdrop-blur-xs">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-slate-500">New Release</span>
            <span className="text-slate-300">|</span>
            <span className="text-offcera-gradient font-bold">Offcera Enterprise Suite 2026</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
            One Platform. Every Department.{' '}
            <span className="text-offcera-gradient block mt-1">Zero Compromise.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-2xl mx-auto">
            The complete, all-in-one business operations suite engineered by <strong className="text-slate-800 font-semibold">Codecera</strong>. Unifying CRM, HRMS, ERP, Finance & Ops, Support, and Workspace into a single, seamless ecosystem — available ready-to-use or 100% customized.
          </p>

          {/* Call To Actions */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => onRequestDemo()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-bold text-white rounded-full bg-gradient-to-r from-[#1565D8] via-[#29ABE2] to-[#7ED957] shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Sparkles className="w-4 h-4 text-emerald-200" />
              <span>Request a Demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onExploreModules}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-slate-700 hover:text-slate-900 rounded-full bg-white border border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300 transition-all"
            >
              <span>Explore 6 Core Modules</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          {/* Micro Trust Indicators */}
          <div className="pt-2 flex items-center justify-center gap-6 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              100% Customizable Build
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-blue-500" />
              Zero Public Pricing Hidden
            </span>
          </div>
        </div>

        {/* Hero Interactive Visual Dashboard Mockup Container */}
        <div className="mt-12 lg:mt-16 max-w-5xl mx-auto space-y-6">
          {/* Stat Cards - Positioned cleanly in normal flow above the dashboard mockup */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {floatingModules.map((item) => {
              const Icon = item.icon;
              const isSelected = activeHeroTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveHeroTab(item.id as any)}
                  className={`p-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 text-white border-blue-500/50 shadow-xl ring-2 ring-blue-500/30 scale-[1.02]'
                      : 'bg-white text-slate-800 border-slate-200/90 shadow-sm hover:shadow-md hover:border-slate-300 hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className={`p-2 rounded-xl bg-gradient-to-r ${item.color} text-white shrink-0`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                      isSelected ? 'bg-blue-500/20 text-blue-300 border border-blue-400/30' : 'bg-slate-100 text-slate-600 border border-slate-200'
                    }`}>
                      {item.label}
                    </span>
                  </div>
                  <div className="mt-3">
                    <div className="text-[11px] font-medium opacity-75">Active Metric</div>
                    <div className="text-sm sm:text-base font-extrabold tracking-tight mt-0.5">{item.stat}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Main Frame Container for Dashboard Mockup */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 sm:p-6 shadow-2xl shadow-slate-900/10 relative overflow-hidden">
            {/* Window Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4 px-2">
              <div className="flex items-center space-x-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>

              {/* Tab Selector Inside Mockup */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg text-xs font-semibold">
                {floatingModules.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveHeroTab(tab.id as any)}
                    className={`px-2.5 py-1 rounded-md transition-all ${
                      activeHeroTab === tab.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="text-[11px] font-mono text-slate-400 hidden sm:block">
                app.offcera.com/live-demo
              </div>
            </div>

            {/* Mockup Dashboard Content Body */}
            <div className="bg-slate-50/80 rounded-xl p-4 sm:p-6 border border-slate-200/60 min-h-[300px]">
              {activeHeroTab === 'crm' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/60 pb-3">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                        <Users className="w-4 h-4 text-blue-600" />
                        CRM Lead Pipeline & Deal Velocity
                      </h3>
                      <p className="text-xs text-slate-500">Live deal stages and active customer activity</p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                      <TrendingUp className="w-3 h-3" /> +24% Deals Closed This Month
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-2xs">
                      <div className="text-[11px] text-slate-500">New Inquiries</div>
                      <div className="text-lg font-extrabold text-slate-900">42 Leads</div>
                      <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
                        <div className="bg-blue-500 h-full w-[70%]" />
                      </div>
                    </div>
                    <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-2xs">
                      <div className="text-[11px] text-slate-500">Proposal Stage</div>
                      <div className="text-lg font-extrabold text-slate-900">$840,000</div>
                      <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
                        <div className="bg-cyan-500 h-full w-[85%]" />
                      </div>
                    </div>
                    <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-2xs">
                      <div className="text-[11px] text-slate-500">Won Accounts</div>
                      <div className="text-lg font-extrabold text-slate-900">18 Clients</div>
                      <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
                        <div className="bg-emerald-500 h-full w-[92%]" />
                      </div>
                    </div>
                  </div>

                  {/* Simulated Table */}
                  <div className="bg-white rounded-lg border border-slate-200 overflow-hidden text-xs">
                    <div className="bg-slate-100/70 px-3 py-2 font-bold text-slate-600 grid grid-cols-4">
                      <span>Account Name</span>
                      <span>Deal Value</span>
                      <span>Module Needed</span>
                      <span>Status</span>
                    </div>
                    <div className="divide-y divide-slate-100">
                      <div className="px-3 py-2 grid grid-cols-4 items-center">
                        <span className="font-semibold text-slate-800">Apex Tech Corp</span>
                        <span>$120,000</span>
                        <span className="text-blue-600 font-medium">CRM + HRMS</span>
                        <span className="text-emerald-600 font-bold">Contract Sent</span>
                      </div>
                      <div className="px-3 py-2 grid grid-cols-4 items-center">
                        <span className="font-semibold text-slate-800">Global Logistics Ltd</span>
                        <span>$240,000</span>
                        <span className="text-blue-600 font-medium">Full Enterprise</span>
                        <span className="text-amber-600 font-bold">Demo Completed</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeHeroTab === 'hrms' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="flex items-center justify-between border-b border-slate-200/60 pb-3">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                        <UserCheck className="w-4 h-4 text-emerald-600" />
                        HRMS Workforce & Attendance Overview
                      </h3>
                      <p className="text-xs text-slate-500">Live attendance, leave balances, and automated payroll status</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                      Payroll Ready
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3 bg-white rounded-lg border border-slate-200">
                      <div className="text-[11px] text-slate-500">Clocked In Today</div>
                      <div className="text-lg font-extrabold text-slate-900">142 / 148</div>
                      <div className="text-[10px] text-emerald-600 font-medium mt-1">96% Attendance Rate</div>
                    </div>
                    <div className="p-3 bg-white rounded-lg border border-slate-200">
                      <div className="text-[11px] text-slate-500">Pending Leave Requests</div>
                      <div className="text-lg font-extrabold text-slate-900">3 Approval</div>
                      <div className="text-[10px] text-blue-600 font-medium mt-1">Automated Workflow Active</div>
                    </div>
                    <div className="p-3 bg-white rounded-lg border border-slate-200">
                      <div className="text-[11px] text-slate-500">Onboarding New Hires</div>
                      <div className="text-lg font-extrabold text-slate-900">5 Staff</div>
                      <div className="text-[10px] text-purple-600 font-medium mt-1">Document Vault Synced</div>
                    </div>
                  </div>
                </div>
              )}

              {activeHeroTab === 'erp' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="flex items-center justify-between border-b border-slate-200/60 pb-3">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                        <Boxes className="w-4 h-4 text-indigo-600" />
                        ERP Inventory & Supplier Procurement
                      </h3>
                      <p className="text-xs text-slate-500">Multi-warehouse inventory levels and vendor work orders</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800">
                      Auto-Replenish Active
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3 bg-white rounded-lg border border-slate-200">
                      <div className="text-[11px] text-slate-500">Total SKU Inventory</div>
                      <div className="text-lg font-extrabold text-slate-900">1,240 Units</div>
                      <div className="text-[10px] text-emerald-600 font-medium mt-1">0 Low-stock Warnings</div>
                    </div>
                    <div className="p-3 bg-white rounded-lg border border-slate-200">
                      <div className="text-[11px] text-slate-500">Active Work Orders</div>
                      <div className="text-lg font-extrabold text-slate-900">14 Orders</div>
                      <div className="text-[10px] text-blue-600 font-medium mt-1">Cross-Dept Synced</div>
                    </div>
                    <div className="p-3 bg-white rounded-lg border border-slate-200">
                      <div className="text-[11px] text-slate-500">Supplier On-Time Rate</div>
                      <div className="text-lg font-extrabold text-slate-900">99.4%</div>
                      <div className="text-[10px] text-indigo-600 font-medium mt-1">PO Automation Enabled</div>
                    </div>
                  </div>
                </div>
              )}

              {activeHeroTab === 'finance' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="flex items-center justify-between border-b border-slate-200/60 pb-3">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-emerald-600" />
                        Finance & Operational Expense Dashboard
                      </h3>
                      <p className="text-xs text-slate-500">Invoicing, budget allocations, and real-time P&L summaries</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                      Audit Compliant
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3 bg-white rounded-lg border border-slate-200">
                      <div className="text-[11px] text-slate-500">Monthly Revenue</div>
                      <div className="text-lg font-extrabold text-slate-900">$348,200</div>
                      <div className="text-[10px] text-emerald-600 font-medium mt-1">+18.5% MoM</div>
                    </div>
                    <div className="p-3 bg-white rounded-lg border border-slate-200">
                      <div className="text-[11px] text-slate-500">Outstanding Invoices</div>
                      <div className="text-lg font-extrabold text-slate-900">$12,400</div>
                      <div className="text-[10px] text-amber-600 font-medium mt-1">Auto-Reminders Active</div>
                    </div>
                    <div className="p-3 bg-white rounded-lg border border-slate-200">
                      <div className="text-[11px] text-slate-500">Operating Expenses</div>
                      <div className="text-lg font-extrabold text-slate-900">$84,100</div>
                      <div className="text-[10px] text-blue-600 font-medium mt-1">Within Budget Target</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Small Trust Strip below hero */}
        <div className="mt-16 pt-8 border-t border-slate-200/60 max-w-5xl mx-auto text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Trusted by 10+ growing enterprises & industry leaders across logistics, tech, & manufacturing
          </p>

          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-75 grayscale hover:grayscale-0 transition-all duration-300">
            <div className="flex items-center gap-2 font-bold text-slate-700 text-sm tracking-tight">
              <div className="w-6 h-6 rounded-md bg-blue-600 text-white flex items-center justify-center text-xs font-black">A</div>
              APEX GLOBAL
            </div>
            <div className="flex items-center gap-2 font-bold text-slate-700 text-sm tracking-tight">
              <div className="w-6 h-6 rounded-md bg-emerald-600 text-white flex items-center justify-center text-xs font-black">V</div>
              VANGUARD PRECISION
            </div>
            <div className="flex items-center gap-2 font-bold text-slate-700 text-sm tracking-tight">
              <div className="w-6 h-6 rounded-md bg-indigo-600 text-white flex items-center justify-center text-xs font-black">N</div>
              NEXUS TECH
            </div>
            <div className="flex items-center gap-2 font-bold text-slate-700 text-sm tracking-tight">
              <div className="w-6 h-6 rounded-md bg-teal-600 text-white flex items-center justify-center text-xs font-black">O</div>
              ORION RETAIL
            </div>
            <div className="flex items-center gap-2 font-bold text-slate-700 text-sm tracking-tight">
              <div className="w-6 h-6 rounded-md bg-slate-800 text-white flex items-center justify-center text-xs font-black">C</div>
              CODECERA LABS
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
