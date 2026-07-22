import React, { useState } from 'react';
import { EnquiryFormData } from '../types';
import { Sparkles, CheckCircle, Send, AlertCircle, Building2, User, Mail, Phone, MessageSquare, Layers } from 'lucide-react';

interface CTAFormProps {
  initialModule?: string;
  initialVersion?: string;
}

export const CTAForm: React.FC<CTAFormProps> = ({ initialModule, initialVersion }) => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    fullName: '',
    workEmail: '',
    phone: '',
    companyName: '',
    companySize: '11-50 employees',
    selectedVersion: initialVersion?.toLowerCase().includes('custom')
      ? 'customized'
      : initialVersion?.toLowerCase().includes('standard')
      ? 'standard'
      : 'undecided',
    selectedModules: initialModule ? [initialModule] : ['CRM', 'HRMS'],
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const availableModules = [
    'CRM',
    'HRMS',
    'ERP',
    'Finance & Ops',
    'Support & Marketing',
    'Workspace',
    'Full All-in-One Suite',
  ];

  const handleModuleToggle = (mod: string) => {
    if (mod === 'Full All-in-One Suite') {
      if (formData.selectedModules.includes('Full All-in-One Suite')) {
        setFormData({ ...formData, selectedModules: [] });
      } else {
        setFormData({ ...formData, selectedModules: [...availableModules] });
      }
      return;
    }

    const current = [...formData.selectedModules];
    const index = current.indexOf(mod);
    if (index > -1) {
      current.splice(index, 1);
    } else {
      current.push(mod);
    }
    setFormData({ ...formData, selectedModules: current });
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required';
    if (!formData.workEmail.trim()) {
      errs.workEmail = 'Work email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.workEmail)) {
      errs.workEmail = 'Please enter a valid work email address';
    }
    if (!formData.companyName.trim()) errs.companyName = 'Company name is required';
    if (!formData.phone.trim()) errs.phone = 'Phone number is required';
    if (formData.selectedModules.length === 0) {
      errs.selectedModules = 'Select at least one module of interest';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden bg-slate-900 text-white">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-600/20 via-emerald-600/20 to-transparent blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-blue-500/20 to-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Start Your Operational Transformation
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.15]">
              Ready to Transform Your Business Operations?
            </h2>

            <p className="text-slate-300 leading-relaxed text-sm sm:text-base font-normal">
              Schedule a personalized demonstration or request a tailored scope proposal. Our enterprise solutions team at <strong className="text-white">Codecera</strong> will review your operational requirements and deliver a customized walkthrough within 24 hours.
            </p>

            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300 font-medium">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Zero obligation, pure technical & operational discovery</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300 font-medium">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Choose between Standard or 100% Customized build</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300 font-medium">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Direct consultation with Codecera solution architects</span>
              </div>
            </div>
          </div>

          {/* Right Form Card Column */}
          <div className="lg:col-span-7 bg-white text-slate-900 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
            {isSuccess ? (
              <div className="text-center py-12 space-y-6 animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl mx-auto flex items-center justify-center shadow-md">
                  <CheckCircle className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-slate-900">Enquiry Submitted Successfully!</h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you, <strong className="text-slate-900">{formData.fullName}</strong>. Our Codecera enterprise team has received your enquiry for <strong className="text-blue-600">{formData.companyName}</strong>.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 max-w-md mx-auto text-left space-y-1">
                  <div><strong>Selected Version:</strong> {formData.selectedVersion.toUpperCase()}</div>
                  <div><strong>Modules Selected:</strong> {formData.selectedModules.join(', ')}</div>
                  <div><strong>Response Time:</strong> Within 24 business hours</div>
                </div>

                <button
                  onClick={() => {
                    setIsSuccess(false);
                    setFormData({
                      fullName: '',
                      workEmail: '',
                      phone: '',
                      companyName: '',
                      companySize: '11-50 employees',
                      selectedVersion: 'undecided',
                      selectedModules: ['CRM', 'HRMS'],
                      message: '',
                    });
                  }}
                  className="px-6 py-2.5 rounded-full text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-2">
                  <h3 className="text-lg font-extrabold text-slate-900">Enterprise Enquiry & Demo Request</h3>
                  <span className="text-[11px] font-semibold text-slate-400">Response within 24h</span>
                </div>

                {/* Form Inputs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="e.g. Sarah Jenkins"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className={`w-full pl-9 pr-3 py-2.5 rounded-xl border text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                          errors.fullName ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200 bg-slate-50'
                        }`}
                      />
                    </div>
                    {errors.fullName && <p className="text-[10px] text-rose-500 font-medium mt-1">{errors.fullName}</p>}
                  </div>

                  {/* Work Email */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Work Email <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        placeholder="s.jenkins@company.com"
                        value={formData.workEmail}
                        onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                        className={`w-full pl-9 pr-3 py-2.5 rounded-xl border text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                          errors.workEmail ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200 bg-slate-50'
                        }`}
                      />
                    </div>
                    {errors.workEmail && <p className="text-[10px] text-rose-500 font-medium mt-1">{errors.workEmail}</p>}
                  </div>

                  {/* Company Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Company Name <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="e.g. Apex Global Solutions"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        className={`w-full pl-9 pr-3 py-2.5 rounded-xl border text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                          errors.companyName ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200 bg-slate-50'
                        }`}
                      />
                    </div>
                    {errors.companyName && <p className="text-[10px] text-rose-500 font-medium mt-1">{errors.companyName}</p>}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        placeholder="+1 (555) 019-2834"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={`w-full pl-9 pr-3 py-2.5 rounded-xl border text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                          errors.phone ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200 bg-slate-50'
                        }`}
                      />
                    </div>
                    {errors.phone && <p className="text-[10px] text-rose-500 font-medium mt-1">{errors.phone}</p>}
                  </div>
                </div>

                {/* Preferred Version Radio Selection */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Which Offcera Version Fits Your Needs?
                  </label>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    {[
                      { id: 'standard', label: 'Standard' },
                      { id: 'customized', label: '100% Customized' },
                      { id: 'undecided', label: 'Help Me Choose' },
                    ].map((v) => (
                      <button
                        type="button"
                        key={v.id}
                        onClick={() => setFormData({ ...formData, selectedVersion: v.id as any })}
                        className={`py-2 px-3 rounded-xl border font-semibold text-center transition-all cursor-pointer ${
                          formData.selectedVersion === v.id
                            ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Modules Checklist */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Which Modules Are You Interested In? <span className="text-rose-500">*</span>
                  </label>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {availableModules.map((mod) => {
                      const isChecked = formData.selectedModules.includes(mod);
                      return (
                        <button
                          type="button"
                          key={mod}
                          onClick={() => handleModuleToggle(mod)}
                          className={`p-2 rounded-xl border text-[11px] font-semibold text-left transition-all flex items-center gap-2 cursor-pointer ${
                            isChecked
                              ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-2xs'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <div
                            className={`w-3.5 h-3.5 rounded flex items-center justify-center text-[9px] font-bold ${
                              isChecked ? 'bg-blue-600 text-white' : 'border border-slate-300'
                            }`}
                          >
                            {isChecked && '✓'}
                          </div>
                          <span className="truncate">{mod}</span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.selectedModules && (
                    <p className="text-[10px] text-rose-500 font-medium mt-1">{errors.selectedModules}</p>
                  )}
                </div>

                {/* Additional Message */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Specific Business Requirements / Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Tell us about your current software tools, employee count, or specific customization goals..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-[#1565D8] via-[#29ABE2] to-[#7ED957] shadow-lg shadow-blue-500/20 hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing Enquiry...
                    </span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Enquiry</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
