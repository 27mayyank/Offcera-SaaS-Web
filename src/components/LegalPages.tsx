import React from 'react';
import { PageRoute } from '../types';
import { ArrowLeft, ShieldCheck, FileText, Cookie, CreditCard, Printer } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface LegalPagesProps {
  route: PageRoute;
  onNavigateHome: () => void;
}

export const LegalPages: React.FC<LegalPagesProps> = ({ route, onNavigateHome }) => {
  const handlePrint = () => {
    window.print();
  };

  const getPageHeader = () => {
    switch (route) {
      case 'privacy':
        return {
          title: 'Privacy Policy',
          subtitle: 'How Codecera and Offcera collect, protect, and process enterprise data.',
          icon: ShieldCheck,
          lastUpdated: 'January 15, 2026',
        };
      case 'terms':
        return {
          title: 'Terms & Conditions',
          subtitle: 'Legal framework governing the usage of Offcera SaaS and Codecera services.',
          icon: FileText,
          lastUpdated: 'January 15, 2026',
        };
      case 'cookie-policy':
        return {
          title: 'Cookie Policy',
          subtitle: 'Detailed disclosure of essential and analytical cookies utilized on Offcera.',
          icon: Cookie,
          lastUpdated: 'January 15, 2026',
        };
      case 'refund-policy':
        return {
          title: 'Refund & Enquiry Policy',
          subtitle: 'Financial and engagement guidelines for Offcera standard and bespoke deployments.',
          icon: CreditCard,
          lastUpdated: 'January 15, 2026',
        };
      default:
        return {
          title: 'Legal Document',
          subtitle: 'Official Codecera & Offcera Governance Document',
          icon: FileText,
          lastUpdated: '2026',
        };
    }
  };

  const header = getPageHeader();
  const HeaderIcon = header.icon;

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      {/* Top Header Bar */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-8">
        <div className="flex items-center justify-between pb-6 border-b border-slate-200">
          <button
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-blue-600 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-2xs hover:shadow-xs transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Offcera Home</span>
          </button>

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 bg-white px-3 py-1.5 rounded-lg border border-slate-200 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Document</span>
          </button>
        </div>

        <div className="mt-8 space-y-3">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-slate-900 text-white shadow-md">
              <HeaderIcon className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Official Legal Policy
              </div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">{header.title}</h1>
            </div>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed font-normal">{header.subtitle}</p>
          <div className="text-[11px] font-mono text-slate-400">Effective Date: {header.lastUpdated} | Codecera Legal Dept.</div>
        </div>
      </div>

      {/* Main Document Content Card */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-slate-200/90 p-8 sm:p-12 shadow-xl space-y-8 text-slate-700 text-sm leading-relaxed font-normal">
          {/* Privacy Policy */}
          {route === 'privacy' && (
            <>
              <section className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">1. Overview & Data Controller</h2>
                <p>
                  Offcera is a business operations software platform engineered and operated by <strong className="text-slate-900">Codecera</strong> (founded in 2022). Codecera is committed to safeguarding the personal and organizational data of our website visitors, clients, and software users. This Privacy Policy outlines how we collect, process, store, and protect information submitted via our enquiry forms, application modules, and digital interactions.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">2. Information We Collect</h2>
                <p>We collect information through direct user submissions and automated system logging:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Enquiry & Demo Submissions:</strong> Full name, work email address, phone number, company name, team size, selected module interest, and customization notes.</li>
                  <li><strong>Client Account Data:</strong> User login credentials, department role permissions, and administrative preferences configured during system onboarding.</li>
                  <li><strong>Usage & Technical Analytics:</strong> Anonymized IP addresses, browser types, session durations, and device identifiers collected strictly for platform performance optimization.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">3. How We Use Your Information</h2>
                <p>Codecera processes collected data solely for legitimate business operations:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Responding to demo requests and delivering custom software proposals within 24 hours.</li>
                  <li>Provisioning and maintaining customized Offcera CRM, HRMS, ERP, Finance, Support, and Workspace environments.</li>
                  <li>Providing security updates, system maintenance alerts, and dedicated technical account support.</li>
                  <li>Ensuring compliance with international legal, tax, and audit regulations.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">4. Data Storage, Isolation & Security</h2>
                <p>
                  Security is central to Offcera’s engineering philosophy. Client data stored in Offcera modules is protected using TLS 1.3 encryption in transit and AES-256 encryption at rest. Enterprise deployments utilize multi-tenant isolation or dedicated database instances (for Customized Offcera builds). Codecera strictly enforces Role-Based Access Control (RBAC).
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">5. Data Retention & User Rights</h2>
                <p>
                  Inquiry form data is retained for as long as necessary to fulfill discovery discussions or until a client requests deletion. You retain the right to inspect, correct, export, or delete your personal data by contacting Codecera Data Protection Officers at <span className="text-blue-600 font-medium">privacy@codecera.com</span>.
                </p>
              </section>
            </>
          )}

          {/* Terms & Conditions */}
          {route === 'terms' && (
            <>
              <section className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">1. Acceptance of Terms</h2>
                <p>
                  By accessing the Offcera website, submitting demo enquiry forms, or subscribing to Offcera software services, you agree to be bound by these Terms & Conditions. Offcera is owned, developed, and maintained by <strong className="text-slate-900">Codecera</strong> (established 2022).
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">2. Engagement Model & Demonstration</h2>
                <p>
                  Offcera operates on an enquiry-based B2B model rather than self-serve consumer subscriptions. Submitting an enquiry or requesting a demo does not constitute a binding financial transaction or contract. Official software licensing and customized engineering agreements begin upon mutual execution of a Master Services Agreement (MSA) or Statement of Work (SOW) with Codecera.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">3. Intellectual Property Rights</h2>
                <p>
                  All proprietary algorithms, source code, user interface designs, logos, and trademarks (including Offcera and Codecera branding) are the exclusive intellectual property of Codecera. Clients subscribing to Standard Offcera receive a non-exclusive, non-transferable license to utilize the platform during the active service period. Customized software modules built for specific clients will be governed by the IP assignment clauses defined in the executed SOW.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">4. Acceptable Use Policy</h2>
                <p>
                  Users shall not reverse engineer, decompile, or attempt to extract source code from Offcera modules, nor introduce malicious scripts, perform unauthorized vulnerability scanning, or utilize the platform for unlawful activities.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">5. Limitation of Liability</h2>
                <p>
                  Codecera shall not be liable for indirect, incidental, or consequential damages resulting from operational interruptions, network outages, or third-party hardware failures outside of guaranteed Service Level Agreement (SLA) specifications.
                </p>
              </section>
            </>
          )}

          {/* Cookie Policy */}
          {route === 'cookie-policy' && (
            <>
              <section className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">1. What Are Cookies?</h2>
                <p>
                  Cookies are small text files stored on your browser or device when you visit web applications. Offcera utilizes cookies to ensure proper website navigation, maintain session security, and analyze anonymous visitor interactions to improve platform performance.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">2. Types of Cookies We Use</h2>
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <h3 className="font-bold text-slate-900">Essential Technical Cookies</h3>
                    <p className="text-xs text-slate-600 mt-1">Strictly required for core website features, such as preserving cookie preference settings, form validation states, and secure login navigation.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <h3 className="font-bold text-slate-900">Performance & Analytics Cookies</h3>
                    <p className="text-xs text-slate-600 mt-1">Help Codecera understand how visitors interact with our module switcher, FAQ accordions, and demo requests, enabling us to enhance speed and usability.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <h3 className="font-bold text-slate-900">Preference Cookies</h3>
                    <p className="text-xs text-slate-600 mt-1">Remember user selections such as preselected modules or view preferences during active browsing sessions.</p>
                  </div>
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">3. Managing & Disabling Cookies</h2>
                <p>
                  You can accept or decline non-essential cookies via the Cookie Banner at the bottom of our site. Furthermore, you can modify your web browser settings to block or delete cookies entirely. Note that disabling essential cookies may impact certain interactive form states.
                </p>
              </section>
            </>
          )}

          {/* Refund & Enquiry Policy */}
          {route === 'refund-policy' && (
            <>
              <section className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">1. Enquiry-Based Engagement Structure</h2>
                <p>
                  Offcera does not process instant credit card payments or automatic recurring charges directly on this website. All client onboarding begins with a formal enquiry, discovery demonstration, technical scope assessment, and mutual agreement between <strong className="text-slate-900">Codecera</strong> and the client enterprise.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">2. Standard Offcera Deployments</h2>
                <p>
                  For Standard Offcera deployments, billing cycles and trial terms (if applicable) are outlined in the customized quotation agreement. If a client is dissatisfied within the initial evaluation window defined in their contract, refund terms will be processed according to the specific termination clause in the executed service agreement.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">3. Customized Offcera Builds</h2>
                <p>
                  Customized Offcera implementations involve bespoke software development, custom database engineering, API integrations, and dedicated engineering hours provided by Codecera. Payments for custom development work are tied to milestone deliverables specified in the Statement of Work (SOW). Completed milestone sign-offs are non-refundable once custom engineering code has been delivered and accepted by the client.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">4. Support & Dispute Resolution</h2>
                <p>
                  Codecera is committed to 100% client satisfaction. In the event of operational disputes or technical discrepancies, clients are encouraged to contact their dedicated Codecera Account Manager or reach our billing support team at <span className="text-blue-600 font-medium">billing@codecera.com</span>.
                </p>
              </section>
            </>
          )}

          {/* Footer Back Button */}
          <div className="pt-8 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={onNavigateHome}
              className="inline-flex items-center gap-2 text-xs font-bold text-white bg-slate-900 px-6 py-3 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Offcera Main Site</span>
            </button>

            <span className="text-xs text-slate-400">Offcera &copy; 2026 by Codecera</span>
          </div>
        </div>
      </div>
    </div>
  );
};
