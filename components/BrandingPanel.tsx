
import React from 'react';

const BrandingPanel: React.FC = () => {
  return (
    <div className="flex flex-col w-full pt-8 pb-6 relative z-20">
      {/* Top Header Row: 92 (XCII) on the left, Chevron on the right */}
      <div className="flex justify-between items-start w-full mb-6 px-2">
        <div className="flex flex-col">
          <div className="flex items-baseline gap-2">
            <h1 className="text-7xl md:text-9xl font-black italic tracking-tighter text-transparent border-text stroke-yellow-500 neon-text leading-none" 
                style={{ WebkitTextStroke: '2px #fbbf24' }}>
              XCII
            </h1>
          </div>
          <div className="h-[2px] w-full bg-gradient-to-r from-yellow-500 to-transparent mt-2 shadow-[0_0_10px_rgba(251,191,36,0.5)] opacity-60"></div>
          <span className="text-[10px] text-yellow-500/40 tracking-[0.3em] font-bold mt-1"></span>
        </div>

        <div className="relative mt-2">
          <img 
            src="/image_ad8216.png" 
            alt="XCII Chevron" 
            className="w-32 h-32 md:w-52 md:h-52 object-contain relative z-10 filter drop-shadow-[0_0_15px_rgba(251,191,36,0.3)] transition-transform duration-500 hover:scale-105"
          />
          {/* Subtle glow behind the larger chevron */}
          <div className="absolute inset-0 bg-yellow-500/5 blur-3xl rounded-full scale-150 -z-0"></div>
        </div>
      </div>

      {/* Description and Button centered below the header row */}
      <div className="flex flex-col items-center w-full mt-4">
        <div className="relative mb-10 w-full flex flex-col items-center">
          <p className="text-yellow-500 text-xs md:text-sm tracking-[0.5em] uppercase font-black text-center relative z-10 px-4">
            Батальйон Безпілотних Систем
          </p>
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-yellow-500/10 -z-0"></div>
        </div>

        <a 
          href="https://t.me/+tR2n7jBlRU4xNzRi" 
          target="_blank" 
          rel="noopener noreferrer"
          className="group relative px-14 py-5 bg-yellow-500 text-black font-black uppercase tracking-[0.2em] text-sm skew-x-[-15deg] transition-all hover:bg-white hover:shadow-[0_0_60px_rgba(251,191,36,0.5)] glitch-hover overflow-hidden"
        >
          <div className="absolute inset-0 w-full h-full bg-white/30 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-[15deg]"></div>
          <span className="relative block skew-x-[15deg] flex items-center gap-3">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.11.02-1.93 1.23-5.46 3.62-.51.35-.98.52-1.4.51-.46-.01-1.35-.26-2.01-.48-.81-.27-1.45-.42-1.39-.88.03-.24.37-.48 1.02-.73 3.98-1.73 6.64-2.88 7.99-3.45 3.8-1.61 4.59-1.89 5.1-.1z"/></svg>
            Приєднуйся до Telegram
          </span>
        </a>
      </div>
    </div>
  );
};

export default BrandingPanel;