import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  className?: string;
  onClick?: () => void;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showSubtitle = true,
  className = '',
  onClick
}) => {
  const iconSize = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl font-black' : 'text-xl font-extrabold';
  const bracketSize = size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-sm' : 'text-xs';

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 cursor-pointer select-none group ${className}`}
    >
      {/* Infinity Symbol Container with Code Brackets */}
      <div className={`relative flex items-center justify-center ${iconSize} rounded-xl bg-slate-900 p-0.5 shadow-md shadow-blue-500/10 group-hover:scale-105 transition-transform duration-300`}>
        {/* Gradient Border ring */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#1565D8] via-[#29ABE2] to-[#7ED957] p-[1.5px]">
          <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
            {/* Infinity Loop SVG Path */}
            <svg
              className="w-full h-full p-1"
              viewBox="0 0 64 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="offceraInfinityGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1565D8" />
                  <stop offset="50%" stopColor="#29ABE2" />
                  <stop offset="100%" stopColor="#7ED957" />
                </linearGradient>
              </defs>
              <path
                d="M16 8C9.37258 8 4 11.5817 4 16C4 20.4183 9.37258 24 16 24C22.6274 24 28 19 32 16C36 13 41.3726 8 48 8C54.6274 8 60 11.5817 60 16C60 20.4183 54.6274 24 48 24C41.3726 24 36 19 32 16C28 13 22.6274 8 16 8Z"
                stroke="url(#offceraInfinityGrad)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {/* Code bracket < > center icon */}
            <div className={`absolute inset-0 flex items-center justify-center ${bracketSize} font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 pointer-events-none`}>
              &lt;&gt;
            </div>
          </div>
        </div>
      </div>

      {/* Brand Text */}
      <div className="flex flex-col justify-center leading-tight">
        <span className={`tracking-wider uppercase font-sans ${textSize} text-offcera-gradient`}>
          OFFCERA
        </span>
        {showSubtitle && (
          <span className="text-[10px] font-medium text-slate-500 tracking-tight flex items-center gap-1">
            by <span className="text-slate-700 font-semibold group-hover:text-blue-600 transition-colors">Codecera</span>
          </span>
        )}
      </div>
    </div>
  );
};
