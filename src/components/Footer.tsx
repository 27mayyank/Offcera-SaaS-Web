import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { Shield, ArrowUpRight, Lock, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  onRequestDemo: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onRequestDemo }) => {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 pt-16 pb-12 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand & Mission Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo size="lg" className="[&_span]:text-white" />
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Offcera is a unified, enterprise-grade business operations software suite by Codecera (Est. 2022, Flagship Launch 2026). Consolidate CRM, HRMS, ERP, Finance, Support, and Workspace into one cohesive platform.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                TLS 1.3 Bank-Grade Security
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                100% Tailored Architecture
              </span>
            </div>
          </div>

          {/* Core Modules Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Core Modules
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/modules/crm" className="hover:text-blue-400 transition-colors">
                  CRM & Pipeline
                </Link>
              </li>
              <li>
                <Link to="/modules/hrms" className="hover:text-emerald-400 transition-colors">
                  HRMS & Payroll
                </Link>
              </li>
              <li>
                <Link to="/modules/erp" className="hover:text-indigo-400 transition-colors">
                  ERP & Inventory
                </Link>
              </li>
              <li>
                <Link to="/modules/finance-ops" className="hover:text-amber-400 transition-colors">
                  Finance & Accounting
                </Link>
              </li>
              <li>
                <Link to="/modules/support-marketing" className="hover:text-sky-400 transition-colors">
                  Support & Marketing
                </Link>
              </li>
              <li>
                <Link to="/modules/workspace" className="hover:text-purple-400 transition-colors">
                  Workspace Collaboration
                </Link>
              </li>
            </ul>
          </div>

          {/* Product & Solutions Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Solutions & Company
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/modules" className="hover:text-white transition-colors">
                  All Modules Overview
                </Link>
              </li>
              <li>
                <Link to="/customization" className="hover:text-white transition-colors">
                  Standard vs Customized
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us (Company & Why Offcera)
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="hover:text-white transition-colors">
                  Client Case Studies
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  Help & FAQs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact & Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Governance */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Legal & Trust
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-conditions" className="hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/cookie-policy" className="hover:text-white transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link to="/refund-enquiry-policy" className="hover:text-white transition-colors">
                  Refund & Enquiry Policy
                </Link>
              </li>
            </ul>

            <div className="pt-2">
              <button
                onClick={onRequestDemo}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-white px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 transition-colors shadow-sm cursor-pointer"
              >
                <span>Request Enterprise Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span>© 2026 Offcera by Codecera. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline text-slate-400">Parent Company Founded in 2022</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-emerald-500" />
              Offcera Security Architecture
            </span>
            <span>•</span>
            <span>Made with precision for modern enterprises</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
