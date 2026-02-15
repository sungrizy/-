import React from 'react';
import { StatItem } from '../types';
import AnimatedNumber from './AnimatedNumber';

interface StatsPanelProps {
  stats: StatItem[];
}

const StatIcon = ({ id }: { id: string }) => {
  const [error, setError] = React.useState(false);
  const displayId = id.split('_')[0].toUpperCase();

  if (error) {
    return (
      <div className="w-14 h-14 border-2 border-dashed border-yellow-500/20 flex items-center justify-center bg-yellow-500/5 rounded-lg relative overflow-hidden group-hover:border-yellow-500/50 transition-colors">
        <span className="text-[11px] font-black text-yellow-500/40 tracking-tighter uppercase">{displayId}</span>
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-transparent"></div>
      </div>
    );
  }

  return (
    <div className="w-14 h-14 flex items-center justify-center bg-white/5 rounded-lg border border-white/10 group-hover:border-yellow-500/40 transition-all overflow-hidden shadow-inner">
      <img 
        src={`/icons/${id}.png`} 
        alt={id}
        className="w-11 h-11 object-contain filter drop-shadow-[0_0_8px_rgba(251,191,36,0.4)]"
        onError={() => setError(true)}
      />
    </div>
  );
};

const StatsPanel: React.FC<StatsPanelProps> = ({ stats }) => {
  return (
    <div className="flex flex-col gap-3 w-full h-full p-4 lg:p-6 relative z-20 bg-black/40 backdrop-blur-sm rounded-3xl border border-white/5 mt-4 mb-8">
      <div className="mb-4 flex flex-col items-center">
        <h2 className="text-yellow-500 text-[10px] tracking-[0.5em] uppercase font-black flex items-center gap-3 mb-2">
          <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
          Tactical Monitoring
        </h2>
        <div className="h-[1px] w-full max-w-[150px] bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent"></div>
      </div>

      <div className="space-y-3">
        {stats.map((item) => (
          <div 
            key={item.id} 
            className="flex items-center justify-between group cursor-default transition-all p-3 rounded-xl border border-transparent hover:border-white/10 bg-white/[0.02]"
          >
            <div className="flex items-center gap-4">
              <StatIcon id={item.id} />
              <div className="flex flex-col">
                <span className="font-black tracking-[0.15em] text-lg uppercase transition-colors text-white/80 group-hover:text-yellow-500">
                  {item.label}
                </span>
                <span className="text-[7px] text-white/20 tracking-widest uppercase font-bold"></span>
              </div>
            </div>
            

            <div className="flex items-center gap-4">
              {/* Total Value - Large and White */}
              <div className="text-4xl md:text-5xl font-black italic tracking-tighter text-white tabular-nums drop-shadow-[0_0_10px_rgba(255,255,255,0.1)] leading-none">
                <AnimatedNumber value={item.value} />
              </div>

              {/* Daily Increase - Red and Neon */}
              <div className="min-w-[70px] flex justify-end">
                {item.delta !== undefined && item.delta > 0 && (
                  <span className="text-3xl md:text-4xl font-black text-red-500 animate-pulse drop-shadow-[0_0_15px_rgba(239,68,68,0.8)] neon-red leading-none">
                    +{item.delta}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsPanel;
