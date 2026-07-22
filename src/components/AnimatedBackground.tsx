import React from 'react';

export const AnimatedBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Soft moving ambient gradient blob 1 */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-400/10 blur-[120px] animate-pulse-glow" />
      {/* Soft moving ambient gradient blob 2 */}
      <div className="absolute top-[20%] right-[-5%] w-[450px] h-[450px] rounded-full bg-emerald-400/10 blur-[130px] animate-float-slow" />
      {/* Soft moving ambient gradient blob 3 */}
      <div className="absolute bottom-[-10%] left-[20%] w-[500px] h-[500px] rounded-full bg-sky-400/10 blur-[120px] animate-float-delay" />
      
      {/* Subtle grid pattern background overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{
          backgroundImage: `radial-gradient(#0F172A 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />
    </div>
  );
};
