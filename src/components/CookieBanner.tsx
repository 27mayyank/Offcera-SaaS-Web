import React, { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';
import { PageRoute } from '../types';

interface CookieBannerProps {
  onNavigate: (route: PageRoute) => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ onNavigate }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('offcera_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => {
        setVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('offcera_cookie_consent', 'accepted');
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('offcera_cookie_consent', 'declined');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 animate-in slide-in-from-bottom-5 duration-300">
      <div className="p-4 rounded-2xl bg-slate-900 text-white border border-slate-800 shadow-2xl flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400 flex-shrink-0 mt-0.5">
            <Cookie className="w-5 h-5" />
          </div>
          <div className="space-y-1 text-xs text-slate-300">
            <p className="font-bold text-white text-sm">We value your privacy</p>
            <p className="leading-relaxed font-normal">
              Offcera uses essential cookies to analyze site traffic and improve performance. No personal tracking data is sold. Read our{' '}
              <button
                onClick={() => {
                  onNavigate('cookie-policy');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-blue-400 underline font-semibold hover:text-blue-300 cursor-pointer"
              >
                Cookie Policy
              </button>.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-1 border-t border-slate-800/80">
          <button
            onClick={handleDecline}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Decline
          </button>
          <button
            onClick={handleAccept}
            className="px-4 py-1.5 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-[#1565D8] to-[#7ED957] hover:opacity-95 transition-opacity cursor-pointer shadow-xs"
          >
            Accept Cookies
          </button>
        </div>
      </div>
    </div>
  );
};
