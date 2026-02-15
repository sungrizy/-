
import React from 'react';

const RadarDisplay: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Blurred Drone Footage Background Simulation */}
      <div className="absolute inset-0 z-[-2] overflow-hidden">
        <div 
          className="absolute inset-[-5%] w-[110%] h-[110%] bg-cover bg-center opacity-30 brightness-[0.2] grayscale-[0.8] blur-[15px]"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000")',
            animation: 'slow-drift 60s linear infinite alternate'
          }}
        ></div>
        {/* Deep Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_30%,black_100%)]"></div>
      </div>

      {/* Hero Background Chevron - Significantly Enlarged */}
      <div className="absolute inset-0 flex items-center justify-center z-[-1]">
        <div className="relative w-[110vh] h-[110vh] flex items-center justify-center transition-all duration-1000">
          <img 
            src="/image_ad8216.png" 
            alt="XCII Battalion Chevron" 
            className="w-full h-full object-contain opacity-[0.12] filter grayscale brightness-150"
          />
        </div>
      </div>

      {/* Background Grid Overlay */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #fbbf24 1px, transparent 1px)', backgroundSize: '80px 80px' }}></div>
      
      {/* Radar HUD Elements */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-[85vh] h-[85vh] opacity-20">
          {/* Radar Circles */}
          <div className="absolute inset-0 border border-yellow-500/20 rounded-full"></div>
          <div className="absolute inset-[20%] border border-yellow-500/15 rounded-full"></div>
          <div className="absolute inset-[40%] border border-yellow-500/10 rounded-full"></div>
          
          {/* Radar Crosshair */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-yellow-500/10"></div>
          <div className="absolute top-0 left-1/2 w-px h-full bg-yellow-500/10"></div>

          {/* Animated Scanning Beam */}
          <div className="absolute inset-0 radar-beam z-10">
            <div className="absolute top-0 left-1/2 w-1/2 h-1/2 bg-gradient-to-tr from-yellow-500/15 to-transparent transform -rotate-90 origin-bottom-left" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}></div>
          </div>

          {/* Tactical Blips */}
          <div className="absolute top-[30%] left-[25%] w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
          <div className="absolute top-[60%] left-[75%] w-2 h-2 bg-red-600 rounded-full animate-pulse shadow-[0_0_15px_rgba(220,38,38,1)]"></div>
          <div className="absolute top-[45%] left-[55%] w-1.5 h-1.5 bg-yellow-400 rounded-full opacity-40"></div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes slow-drift {
          from { transform: scale(1.0) translate(0, 0); }
          to { transform: scale(1.1) translate(-1%, -1%); }
        }
      `}} />
    </div>
  );
};

export default RadarDisplay;