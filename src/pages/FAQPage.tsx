import React, { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  HelpCircle,
  Search,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Layers,
  ShieldCheck,
  CreditCard,
  Sliders,
  LifeBuoy
} from 'lucide-react';
import { FAQ_DATA } from '../data/content';
import { ScrollReveal } from '../components/ScrollReveal';
import { AnimatedBackground } from '../components/AnimatedBackground';

interface OutletContextType {
  onRequestDemo: (moduleName?: string) => void;
}

export const FAQPage: React.FC = () => {
  const { onRequestDemo } = useOutletContext<OutletContextType>();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>('1');

  const categories = [
    { id: 'all', label: 'All FAQs' },
    { id: 'general', label: 'General' },
    { id: 'modules', label: 'Modules & Features' },
    { id: 'customization', label: 'Customization & Tech' },
    { id: 'pricing', label: 'Pricing & Enquiry' },
    { id: 'security', label: 'Security & Data' },
    { id: 'support', label: 'Support & Onboarding' }
  ];

  const filteredFaqs = FAQ_DATA.filter((faq) => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleAccordion = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-16 pb-20 overflow-hidden border-b border-slate-800">
        <AnimatedBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-blue-400 bg-blue-950/80 px-3 py-1.5 rounded-full border border-blue-800">
            <HelpCircle className="w-3.5 h-3.5" />
            Comprehensive Knowledge Base
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white max-w-3xl mx-auto">
            Frequently Asked Questions
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about Offcera's modules, deployment pathways, security architecture, and Codecera's customization engineering.
          </p>

          {/* Search Box */}
          <div className="max-w-xl mx-auto pt-4">
            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search FAQs (e.g., payroll, security, API, pricing)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-800/90 text-white placeholder-slate-400 border border-slate-700/80 focus:outline-hidden focus:border-blue-500 text-sm shadow-xl transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Tabs & Accordion List */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-200 text-slate-500">
              No matching FAQs found for "{searchTerm}". Try a different search term or category.
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'border-blue-500/80 shadow-md ring-2 ring-blue-500/10'
                      : 'border-slate-200 hover:border-slate-300 shadow-xs'
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full p-5 text-left font-bold text-slate-900 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50 transition-colors"
                  >
                    <span className="text-base sm:text-lg flex items-center gap-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100 shrink-0 hidden sm:inline-block">
                        {faq.category}
                      </span>
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-blue-600' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4 animate-in fade-in duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

      </section>

      {/* CTA Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 text-center space-y-4 shadow-xl">
          <h2 className="text-3xl font-black">
            Have a Specific Question Not Listed Here?
          </h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Our solution architects are ready to answer any technical or operational questions about Offcera.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              to="/contact"
              className="text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 px-8 py-3.5 rounded-xl shadow-lg transition-all"
            >
              Contact Solution Architects
            </Link>
            <button
              onClick={() => onRequestDemo()}
              className="text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 px-8 py-3.5 rounded-xl shadow-lg transition-all cursor-pointer"
            >
              Request Live Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
