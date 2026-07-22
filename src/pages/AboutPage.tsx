import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  Building2,
  ShieldCheck,
  Code2,
  Award,
  Layers,
  ArrowRight,
  Cpu,
  Sliders,
  CheckCircle2,
  Sparkles,
  Users,
  Target,
  Compass,
  TrendingUp,
  Zap,
  Lock,
  Headphones,
  Check,
  Server,
  Briefcase,
  Store,
  Truck,
  HeartPulse,
  Factory,
  Globe,
  DollarSign
} from 'lucide-react';
import { TIMELINE_EVENTS } from '../data/content';
import { ScrollReveal } from '../components/ScrollReveal';
import { AnimatedBackground } from '../components/AnimatedBackground';

interface OutletContextType {
  onRequestDemo: (moduleName?: string) => void;
}

export const AboutPage: React.FC = () => {
  const { onRequestDemo } = useOutletContext<OutletContextType>();

  const coreValues = [
    {
      id: 'reliability',
      title: 'Enterprise Security & Reliability',
      icon: ShieldCheck,
      color: 'from-blue-600 to-cyan-500',
      description: 'We treat enterprise business data with absolute reverence. Every module in Offcera is built with bank-grade TLS 1.3 encryption, isolated cloud database tenancy, and automated real-time backups. Our systems are engineered to maintain 99.99% uptime so your business never misses a beat.'
    },
    {
      id: 'innovation',
      title: 'Continuous Modular Innovation',
      icon: Cpu,
      color: 'from-indigo-600 to-purple-500',
      description: 'Business software should evolve faster than business friction. Codecera continuously updates Offcera with intelligent automation, predictive workflow triggers, and optimized mobile interfaces—giving our clients competitive technology advantages without requiring manual upgrades.'
    },
    {
      id: 'partnership',
      title: 'Customer-Centric Partnership',
      icon: Users,
      color: 'from-emerald-600 to-teal-500',
      description: 'We reject standard transactional SaaS vendor relationships. From initial process discovery through bespoke customization and post-deployment support, Codecera acts as an extension of your technical team, ensuring Offcera adapts perfectly to your operational realities.'
    },
    {
      id: 'integrity',
      title: 'Uncompromised Integrity & Transparency',
      icon: Lock,
      color: 'from-amber-600 to-rose-500',
      description: 'We operate with zero hidden costs, clear deployment timelines, and transparent data ownership policies. Your data belongs exclusively to your company, and our pricing for standard or customized deployments is always upfront and predictable.'
    }
  ];

  const whyChooseReasons = [
    {
      id: 'all-in-one',
      title: 'All-in-One Unified Operating System',
      icon: Layers,
      color: 'text-blue-600 bg-blue-50 border-blue-200',
      paragraphs: [
        'Instead of forcing your staff to manage six disconnected software subscriptions—each with its own logins, billing cycles, and separate database silos—Offcera unifies CRM, HRMS, ERP, Finance, Support, and Workspace under one roof.',
        'This single-platform model ensures that when a sales rep wins a deal in CRM, an invoice is automatically drafted in Finance, inventory is adjusted in ERP, and HR onboarding workflows trigger seamlessly without any manual data re-entry.'
      ]
    },
    {
      id: 'customizable',
      title: '100% Fully Customizable Workflows',
      icon: Sliders,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
      paragraphs: [
        'Rigid off-the-shelf software often forces growing enterprises to alter their proven business processes to fit the software’s limitations. Offcera offers both a ready-to-use Standard version and a fully Customized build service.',
        'Codecera’s engineering team can modify field structures, create custom approval logic, build specialized report calculations, and integrate directly with legacy hardware or specialized third-party APIs.'
      ]
    },
    {
      id: 'experienced-team',
      title: 'Built by Experienced Systems Engineers (Codecera)',
      icon: Code2,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
      paragraphs: [
        'Offcera was born out of Codecera’s rich technical heritage in enterprise software development, distributed cloud infrastructure, and backend engineering since 2022.',
        'You are not buying software built by a marketing company; you are partnering with senior software architects who understand data integrity, high-concurrency systems, and scalable enterprise architecture.'
      ]
    },
    {
      id: 'scalable',
      title: 'Scalable for Any Business Size',
      icon: TrendingUp,
      color: 'text-amber-600 bg-amber-50 border-amber-200',
      paragraphs: [
        'Whether you are a 15-person specialized service agency or a multi-location enterprise with hundreds of personnel across logistics and manufacturing, Offcera scales effortlessly with your volume.',
        'You can start by deploying 1 or 2 core modules (such as CRM + HRMS) and seamlessly activate ERP, Finance, or Support modules as your operational complexity grows, with zero data migration friction.'
      ]
    },
    {
      id: 'integration',
      title: 'Seamless Inter-Module Integration',
      icon: Zap,
      color: 'text-purple-600 bg-purple-50 border-purple-200',
      paragraphs: [
        'Traditional SaaS integrations rely on fragile third-party connectors (like Zapier or custom webhooks) that frequently break when APIs update. Offcera’s modules share a native unified core data layer.',
        'Information updated in one department reflects across the entire organization in real time with bank-grade permission guards, giving leadership instant cross-department visibility.'
      ]
    },
    {
      id: 'support',
      title: 'Dedicated Onboarding & Ongoing SLA Support',
      icon: Headphones,
      color: 'text-sky-600 bg-sky-50 border-sky-200',
      paragraphs: [
        'Deploying new enterprise software can feel daunting without proper guidance. Codecera assigns a dedicated Technical Account Manager and Solution Architect to every client implementation.',
        'We handle initial data import, configure role-based access rules, train your department heads, and provide responsive, direct-access technical SLA support post-launch.'
      ]
    },
    {
      id: 'security',
      title: 'Bank-Grade Security & Data Reliability',
      icon: ShieldCheck,
      color: 'text-rose-600 bg-rose-50 border-rose-200',
      paragraphs: [
        'Security is built into every layer of the Offcera architecture. From TLS 1.3 encrypted data transit to AES-256 storage encryption and automated daily database snapshots.',
        'Our multi-tenant isolation ensures strict data privacy, SOC-2 readiness, and total compliance with regional data protection frameworks.'
      ]
    }
  ];

  const targetIndustries = [
    { title: 'Retail & eCommerce', icon: Store, desc: 'Omnichannel inventory tracking, multi-store POS sync, and customer loyalty management.' },
    { title: 'Logistics & Supply Chain', icon: Truck, desc: 'Fleet management, warehouse stock levels, PO automation, and vendor tracking.' },
    { title: 'Healthcare & Life Sciences', icon: HeartPulse, desc: 'Staff shift scheduling, compliance tracking, patient records, and medical inventory.' },
    { title: 'Financial & Legal Services', icon: DollarSign, desc: 'Client portal, document vault, time billing, and statutory financial reporting.' },
    { title: 'Tech & SaaS Companies', icon: Server, desc: 'Lead velocity pipelines, developer onboarding, sprint tracking, and subscription billing.' },
    { title: 'Manufacturing & Plants', icon: Factory, desc: 'Work order generation, raw material procurement, and floor staff attendance.' },
    { title: 'Professional Services', icon: Briefcase, desc: 'Project resource management, milestone invoicing, and client communication.' },
    { title: 'Agencies & Media', icon: Globe, desc: 'Campaign performance, creative team utilization, retainer tracking, and helpdesk.' }
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Page Hero Banner */}
      <section className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-16 pb-20 overflow-hidden border-b border-slate-800">
        <AnimatedBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-blue-400 bg-blue-950/80 px-3.5 py-1.5 rounded-full border border-blue-800 shadow-sm">
            <Building2 className="w-3.5 h-3.5 text-blue-400" />
            Corporate Overview & Platform Vision
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white max-w-4xl mx-auto">
            About Us: Codecera & Offcera
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed font-normal">
            Discover the engineering story behind Codecera (Est. 2022) and Offcera (Launched 2026)—the all-in-one enterprise business suite built to eliminate operational silos forever.
          </p>
        </div>
      </section>

      {/* SECTION 1: OUR STORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-md space-y-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                  Section 01
                </span>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-2">
                  Our Story: From Codecera to Offcera
                </h2>
              </div>
              <div className="hidden sm:block text-right">
                <span className="text-2xl font-black text-slate-200">2022 — 2026</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-5 text-slate-700 text-base leading-relaxed">
                <p className="font-medium text-slate-900 text-lg">
                  Founded in <strong>2022</strong>, Codecera began as an enterprise technical software engineering firm specializing in high-concurrency cloud systems, mobile application architectures, and custom enterprise data infrastructure.
                </p>

                <p>
                  Over four years of advising growing companies across logistics, retail, tech, and manufacturing, Codecera’s founding engineers identified a critical structural flaw in modern business operations: companies were forced to stitch together 6+ disconnected SaaS tools (a CRM for sales, an HR app for attendance, an inventory tool for stock, accounting software for invoices, a helpdesk for tickets, and a project management tool for staff).
                </p>

                <p>
                  This multi-tool maze created massive operational friction: duplicate data entry between departments, broken Zapier integrations, security compliance headaches, and exorbitant recurring subscription fees that grew exponentially with headcount.
                </p>

                <p>
                  In <strong>2026</strong>, after two years of intensive platform engineering, Codecera officially launched <strong>Offcera</strong>—a unified, modular business operating system. Offcera brings CRM, HRMS, ERP, Finance & Ops, Support & Marketing, and Workspace Collaboration together under a single database architecture, available either ready-to-use (Standard) or 100% custom-tailored to a client’s exact workflows.
                </p>
              </div>

              {/* Fast Facts Card */}
              <div className="lg:col-span-4 bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-blue-400 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> Offcera at a Glance
                </h3>

                <div className="space-y-3 divide-y divide-slate-800 text-xs">
                  <div className="pt-2 flex justify-between">
                    <span className="text-slate-400">Parent Company:</span>
                    <span className="font-bold text-white">Codecera (Est. 2022)</span>
                  </div>
                  <div className="pt-2 flex justify-between">
                    <span className="text-slate-400">Flagship Launch:</span>
                    <span className="font-bold text-blue-400">Offcera (2026)</span>
                  </div>
                  <div className="pt-2 flex justify-between">
                    <span className="text-slate-400">Enterprise Clients:</span>
                    <span className="font-bold text-emerald-400">10+ Onboarded</span>
                  </div>
                  <div className="pt-2 flex justify-between">
                    <span className="text-slate-400">Core Modules:</span>
                    <span className="font-bold text-white">6 Integrated Modules</span>
                  </div>
                  <div className="pt-2 flex justify-between">
                    <span className="text-slate-400">Deployment Options:</span>
                    <span className="font-bold text-amber-400">Standard + 100% Custom</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => onRequestDemo()}
                    className="w-full py-2.5 px-4 text-center text-xs font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                  >
                    Request Enterprise Demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* SECTION 2: OUR MISSION & VISION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Mission Box */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 text-white rounded-3xl p-8 sm:p-10 border border-slate-800 shadow-xl space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-950 px-3 py-1 rounded-full border border-blue-800">
                <Target className="w-4 h-4 text-blue-400" />
                Our Corporate Mission
              </div>
              <h3 className="text-2xl font-bold text-white">
                Empowering Businesses through Operational Harmony
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Our mission is to empower organizations globally with a single, elegant business operating system that eliminates operational friction, unifies cross-departmental data, and adapts flexibly to every company’s unique workflows—without forcing rigid SaaS limitations or exorbitant costs.
              </p>
            </div>

            {/* Vision Box */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-md space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                <Compass className="w-4 h-4 text-emerald-600" />
                Our Long-Term Vision
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                A World Without Disconnected Software Silos
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                We envision a future where business software serves human productivity rather than restricting it—where information flows effortlessly between sales, HR, inventory, finance, support, and leadership in real time, empowering teams to make smarter, faster decisions.
              </p>
            </div>

          </div>
        </ScrollReveal>
      </section>

      {/* SECTION 3: OUR MILESTONES */}
      <section className="bg-slate-50 py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <ScrollReveal direction="up">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-2xs">
                Section 03
              </span>
              <h2 className="text-3xl font-black text-slate-900">
                Our Growth Journey & Key Milestones
              </h2>
              <p className="text-sm text-slate-600">
                Tracing Codecera’s evolution into Offcera’s launch and current enterprise expansion.
              </p>
            </div>
          </ScrollReveal>

          <div className="relative border-l-2 border-blue-500/30 ml-4 md:ml-32 space-y-10 pl-6 md:pl-10">
            {TIMELINE_EVENTS.map((event, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1} direction="left">
                <div className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[31px] md:-left-[47px] top-1 w-5 h-5 rounded-full bg-blue-600 border-4 border-white shadow-md group-hover:scale-125 transition-transform" />

                  <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all space-y-2 max-w-2xl">
                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100 font-mono">
                      {event.year}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">
                      {event.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR CORE VALUES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <ScrollReveal direction="up">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-600 bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
              Section 04
            </span>
            <h2 className="text-3xl font-black text-slate-900">
              Our Core Guiding Values
            </h2>
            <p className="text-sm text-slate-600">
              The foundational principles that dictate every architectural and customer service decision at Codecera.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {coreValues.map((val) => {
            const Icon = val.icon;
            return (
              <ScrollReveal key={val.id} direction="up">
                <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-xs hover:shadow-lg hover:border-blue-300 transition-all space-y-4 h-full flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-2xl bg-slate-100 w-max border border-slate-200 text-blue-600">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {val.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-100 flex items-center text-xs font-bold text-slate-400">
                    <span>Codecera Cultural Standard</span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* SECTION 5: WHY BUSINESSES CHOOSE OFFCERA (INTEGRATED SECTION) */}
      <section className="bg-slate-900 text-white py-20 border-y border-slate-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950 px-3.5 py-1.5 rounded-full border border-emerald-800">
              Section 05 • Platform Differentiators
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Why Businesses Choose Offcera
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Engineered by Codecera to solve what legacy, rigid SaaS software vendors get wrong. Explore the 7 core technical and business reasons organizations trust Offcera.
            </p>
          </div>

          {/* Detailed 7 Reasons Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseReasons.map((reason, idx) => {
              const Icon = reason.icon;
              return (
                <div
                  key={reason.id}
                  className="bg-slate-800/80 rounded-2xl p-7 border border-slate-700/80 hover:border-blue-500/60 shadow-xl space-y-4 flex flex-col justify-between group hover:-translate-y-1 transition-all"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-700 text-blue-400">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-500 group-hover:text-blue-400 transition-colors">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                      {reason.title}
                    </h3>

                    <div className="space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                      {reason.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-700/60 flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Verified Enterprise Advantage</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sub-section: Industries We Serve */}
          <div className="pt-12 border-t border-slate-800 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                Industry Versatility
              </span>
              <h3 className="text-2xl font-bold text-white">
                Industries Transformed by Offcera
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Tailored data structures and specialized module configurations for diverse commercial sectors.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {targetIndustries.map((ind, indIdx) => {
                const Icon = ind.icon;
                return (
                  <div
                    key={indIdx}
                    className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 hover:bg-slate-800 transition-colors space-y-2"
                  >
                    <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
                      <Icon className="w-4 h-4 text-blue-400 shrink-0" />
                      <span>{ind.title}</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-snug">
                      {ind.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 6: CTA BAND */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl border border-slate-800">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-blue-400 bg-blue-950 px-3 py-1.5 rounded-full border border-blue-800">
              <Sparkles className="w-3.5 h-3.5" />
              Take the Next Step
            </span>
            
            <h2 className="text-3xl sm:text-4xl font-black text-white max-w-2xl mx-auto">
              Ready to See Offcera in Action for Your Organization?
            </h2>

            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Connect directly with Codecera’s enterprise solutions team. We will walk you through a personalized live demo or map out a customized build strategy.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => onRequestDemo()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 px-8 py-3.5 rounded-xl shadow-lg transition-all cursor-pointer"
              >
                <span>Request a Custom Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-bold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 px-8 py-3.5 rounded-xl transition-all"
              >
                <span>Contact Solution Architect</span>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
