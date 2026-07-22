import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  Users,
  UserCheck,
  Boxes,
  CreditCard,
  Headphones,
  LayoutGrid,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { MODULES_DATA } from '../data/content';

interface NavbarProps {
  onRequestDemo: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onRequestDemo }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modulesDropdownOpen, setModulesDropdownOpen] = useState(false);
  const [mobileModulesOpen, setMobileModulesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setModulesDropdownOpen(false);
  }, [location.pathname]);

  const getModuleIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users': return <Users className="w-5 h-5 text-blue-600" />;
      case 'UserCheck': return <UserCheck className="w-5 h-5 text-emerald-600" />;
      case 'Boxes': return <Boxes className="w-5 h-5 text-indigo-600" />;
      case 'CreditCard': return <CreditCard className="w-5 h-5 text-amber-600" />;
      case 'Headphones': return <Headphones className="w-5 h-5 text-sky-600" />;
      case 'LayoutGrid': return <LayoutGrid className="w-5 h-5 text-purple-600" />;
      default: return <LayoutGrid className="w-5 h-5 text-blue-600" />;
    }
  };

  const navLinkStyle = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-all duration-200 py-2 px-3 rounded-lg flex items-center gap-1 ${
      isActive
        ? 'text-blue-600 bg-blue-50/80 font-semibold shadow-xs'
        : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100/60'
    }`;

  const isModuleActive = location.pathname.startsWith('/modules');

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'glass-nav border-b border-slate-200/80 shadow-xs py-3'
          : 'bg-white/90 backdrop-blur-md py-4 border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="focus:outline-hidden">
          <BrandLogo size="md" />
        </Link>

        {/* Desktop Main Navigation Links (5 Items Only) */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {/* 1. Modules Dropdown Menu */}
          <div
            className="relative"
            onMouseEnter={() => setModulesDropdownOpen(true)}
            onMouseLeave={() => setModulesDropdownOpen(false)}
          >
            <Link
              to="/modules"
              className={`text-sm font-medium transition-all duration-200 py-2 px-3.5 rounded-lg flex items-center gap-1.5 ${
                isModuleActive
                  ? 'text-blue-600 bg-blue-50/80 font-semibold shadow-xs'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100/60'
              }`}
            >
              <span>Modules</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  modulesDropdownOpen ? 'rotate-180 text-blue-600' : 'text-slate-400'
                }`}
              />
            </Link>

            {/* Mega Dropdown Menu */}
            {modulesDropdownOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[720px] bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-5 grid grid-cols-2 gap-3 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="col-span-2 pb-2 mb-1 border-b border-slate-100 flex items-center justify-between px-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    Offcera Core Operational Suite
                  </span>
                  <Link
                    to="/modules"
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 group"
                  >
                    View All Modules
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>

                {MODULES_DATA.map((module) => (
                  <Link
                    key={module.id}
                    to={`/modules/${module.slug}`}
                    className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/60 transition-all duration-200 group"
                  >
                    <div className="p-2.5 rounded-xl bg-slate-100 group-hover:bg-blue-50 group-hover:scale-105 transition-all">
                      {getModuleIcon(module.iconName)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {module.name}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                          {module.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                        {module.shortTagline}
                      </p>
                    </div>
                  </Link>
                ))}

                <div className="col-span-2 mt-2 pt-3 border-t border-slate-100 bg-slate-50/80 -mx-5 -mb-5 p-4 rounded-b-2xl flex items-center justify-between">
                  <div className="text-xs text-slate-600">
                    Need custom workflows or API integrations?
                  </div>
                  <Link
                    to="/customization"
                    className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
                  >
                    Explore Customized Offcera →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 2. Customization */}
          <NavLink to="/customization" className={navLinkStyle}>
            Customization
          </NavLink>

          {/* 3. About Us */}
          <NavLink to="/about" className={navLinkStyle}>
            About Us
          </NavLink>

          {/* 4. Case Studies */}
          <NavLink to="/testimonials" className={navLinkStyle}>
            Case Studies
          </NavLink>

          {/* 5. FAQ */}
          <NavLink to="/faq" className={navLinkStyle}>
            FAQ
          </NavLink>
        </nav>

        {/* Right Action Button */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={onRequestDemo}
            className="text-sm font-bold text-white px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 shadow-md shadow-slate-900/10 hover:shadow-blue-500/20 active:scale-95 transition-all duration-200 flex items-center gap-2 group cursor-pointer"
          >
            <span>Request a Demo</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={onRequestDemo}
            className="text-xs font-bold text-white px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 transition-colors"
          >
            Demo
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 focus:outline-hidden transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white/95 backdrop-blur-xl px-4 pt-4 pb-6 mt-3 space-y-3 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <NavLink
            to="/"
            end
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-xl text-base font-medium ${
                isActive ? 'bg-blue-50 text-blue-600 font-bold' : 'text-slate-800 hover:bg-slate-50'
              }`
            }
          >
            Home
          </NavLink>

          {/* Mobile Accordion for Product / Modules */}
          <div className="border-y border-slate-100 py-1">
            <button
              onClick={() => setMobileModulesOpen(!mobileModulesOpen)}
              className="w-full flex items-center justify-between px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50 rounded-xl"
            >
              <span>Product / Modules</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  mobileModulesOpen ? 'rotate-180 text-blue-600' : 'text-slate-400'
                }`}
              />
            </button>

            {mobileModulesOpen && (
              <div className="pl-3 pr-1 py-2 space-y-1 bg-slate-50/80 rounded-xl mt-1">
                <Link
                  to="/modules"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-xs font-bold text-blue-600 uppercase tracking-wider hover:bg-blue-50 rounded-lg"
                >
                  → All Modules Overview
                </Link>
                {MODULES_DATA.map((module) => (
                  <Link
                    key={module.id}
                    to={`/modules/${module.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 text-sm text-slate-700 hover:text-blue-600 hover:bg-white rounded-lg transition-colors"
                  >
                    {getModuleIcon(module.iconName)}
                    <span className="font-medium">{module.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink
            to="/customization"
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-xl text-base font-medium ${
                isActive ? 'bg-blue-50 text-blue-600 font-bold' : 'text-slate-800 hover:bg-slate-50'
              }`
            }
          >
            Customization
          </NavLink>

          <NavLink
            to="/about"
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-xl text-base font-medium ${
                isActive ? 'bg-blue-50 text-blue-600 font-bold' : 'text-slate-800 hover:bg-slate-50'
              }`
            }
          >
            About Us
          </NavLink>

          <NavLink
            to="/testimonials"
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-xl text-base font-medium ${
                isActive ? 'bg-blue-50 text-blue-600 font-bold' : 'text-slate-800 hover:bg-slate-50'
              }`
            }
          >
            Case Studies
          </NavLink>

          <NavLink
            to="/faq"
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-xl text-base font-medium ${
                isActive ? 'bg-blue-50 text-blue-600 font-bold' : 'text-slate-800 hover:bg-slate-50'
              }`
            }
          >
            FAQ
          </NavLink>

          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onRequestDemo();
              }}
              className="w-full py-3 px-4 text-center font-bold text-white bg-slate-900 rounded-xl shadow-md hover:bg-blue-600 transition-colors"
            >
              Request a Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
