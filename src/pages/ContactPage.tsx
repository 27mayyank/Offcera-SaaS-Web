import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Send,
  Building2,
  Mail,
  Phone,
  Clock,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Sparkles
} from 'lucide-react';
import { MODULES_DATA } from '../data/content';
import { EnquiryFormData } from '../types';
import { AnimatedBackground } from '../components/AnimatedBackground';

export const ContactPage: React.FC = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialModule = searchParams.get('module') || undefined;
  const initialVersion = (searchParams.get('version') as any) || 'undecided';

  const [formData, setFormData] = useState<EnquiryFormData>({
    fullName: '',
    workEmail: '',
    phone: '',
    companyName: '',
    companySize: '20-50',
    selectedVersion: initialVersion,
    selectedModules: initialModule ? [initialModule] : [],
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const toggleModuleSelection = (moduleName: string) => {
    setFormData((prev) => {
      const exists = prev.selectedModules.includes(moduleName);
      if (exists) {
        return {
          ...prev,
          selectedModules: prev.selectedModules.filter((m) => m !== moduleName)
        };
      } else {
        return {
          ...prev,
          selectedModules: [...prev.selectedModules, moduleName]
        };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-16 pb-20 overflow-hidden border-b border-slate-800">
        <AnimatedBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-blue-400 bg-blue-950/80 px-3 py-1.5 rounded-full border border-blue-800">
            <Mail className="w-3.5 h-3.5" />
            Direct Solution Architect Access
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white max-w-3xl mx-auto">
            Contact & Enquiry
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Submit an enquiry or request a live demo. Our solution architects analyze your requirements and respond within 24 hours.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-xl">
            {submitted ? (
              <div className="text-center py-12 space-y-6 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-black text-slate-900">
                    Enquiry Received Successfully!
                  </h2>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formData.fullName}</strong>. A Codecera solution consultant will review your specifications for <strong>{formData.companyName}</strong> and send a custom proposal to <strong>{formData.workEmail}</strong> within 24 hours.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      fullName: '',
                      workEmail: '',
                      phone: '',
                      companyName: '',
                      companySize: '20-50',
                      selectedVersion: 'undecided',
                      selectedModules: [],
                      message: ''
                    });
                  }}
                  className="text-xs font-bold text-blue-600 hover:underline pt-4 block mx-auto cursor-pointer"
                >
                  Submit Another Enquiry →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">
                    Schedule a Demo or Request Proposal
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Fill out the fields below. Select interested modules and your preferred deployment version.
                  </p>
                </div>

                {/* Personal & Work Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Sarah Jenkins"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-hidden focus:border-blue-500 focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g., s.jenkins@company.com"
                      value={formData.workEmail}
                      onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-hidden focus:border-blue-500 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-hidden focus:border-blue-500 focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Apex Global Solutions"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-hidden focus:border-blue-500 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* Company Size & Version Preference */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Company Size
                    </label>
                    <select
                      value={formData.companySize}
                      onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-hidden focus:border-blue-500 focus:bg-white transition-all"
                    >
                      <option value="1-15">1 - 15 Employees</option>
                      <option value="20-50">20 - 50 Employees</option>
                      <option value="50-200">50 - 200 Employees</option>
                      <option value="200-500">200 - 500 Employees</option>
                      <option value="500+">500+ Enterprise Employees</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Preferred Deployment
                    </label>
                    <select
                      value={formData.selectedVersion}
                      onChange={(e) => setFormData({ ...formData, selectedVersion: e.target.value as any })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-hidden focus:border-blue-500 focus:bg-white transition-all"
                    >
                      <option value="standard">Standard Offcera (Ready in 48h)</option>
                      <option value="customized">Customized Offcera (Bespoke DB/APIs)</option>
                      <option value="undecided">Undecided / Request Guidance</option>
                    </select>
                  </div>
                </div>

                {/* Modules Interested In */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Modules Interested In (Select all that apply)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {MODULES_DATA.map((mod) => {
                      const isSelected = formData.selectedModules.includes(mod.name);
                      return (
                        <button
                          type="button"
                          key={mod.id}
                          onClick={() => toggleModuleSelection(mod.name)}
                          className={`px-3 py-2 rounded-xl text-xs font-bold transition-all border text-left flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-xs'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <span>{mod.name}</span>
                          <span className={`text-[10px] ${isSelected ? 'text-blue-600' : 'text-slate-400'}`}>
                            {isSelected ? '✓' : '+'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Project Notes & Operational Context
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe your current software stack, pain points, or custom API requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-hidden focus:border-blue-500 focus:bg-white transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 px-6 rounded-xl bg-slate-900 hover:bg-blue-600 text-white font-bold text-sm shadow-xl hover:shadow-2xl active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submitting ? (
                    <span>Processing Submission...</span>
                  ) : (
                    <>
                      <span>Submit Enterprise Enquiry</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Corporate Info & Mini FAQ */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Corporate Info Block */}
            <div className="bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-xl space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400">
                <Building2 className="w-4 h-4" />
                Corporate Details
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Guaranteed Response SLA</div>
                    <p className="text-slate-400 text-xs mt-0.5">
                      All inbound enquiries are reviewed within 24 hours by a senior Codecera technical account manager.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Direct Email Contact</div>
                    <p className="text-slate-400 text-xs font-mono mt-0.5">
                      enquiry@offcera.com / contact@codecera.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Corporate Enterprise Desk</div>
                    <p className="text-slate-400 text-xs font-mono mt-0.5">
                      +1 (800) 555-OFFCERA <span className="text-[10px] text-slate-500">(Sample Line)</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Parent Engineering Firm</div>
                    <p className="text-slate-400 text-xs mt-0.5">
                      Codecera Technologies • Global Cloud Infrastructure
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 text-xs text-slate-400 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>NDA & Confidentiality Assured</span>
              </div>
            </div>

            {/* Mini FAQ Section ("Before you reach out...") */}
            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200/90 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-blue-600" />
                  Before You Reach Out...
                </h3>
                <Link
                  to="/faq"
                  className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
                >
                  View All FAQs →
                </Link>
              </div>

              <div className="space-y-3 text-xs text-slate-600">
                <div className="p-3 bg-white rounded-xl border border-slate-200/80 space-y-1">
                  <div className="font-bold text-slate-900">How long does a standard deployment take?</div>
                  <p>Standard Offcera environments are configured and ready in 48-72 hours.</p>
                </div>

                <div className="p-3 bg-white rounded-xl border border-slate-200/80 space-y-1">
                  <div className="font-bold text-slate-900">Is data migration assistance included?</div>
                  <p>Yes! Our onboarding team assists with CSV data cleaning and ingestion.</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
};
