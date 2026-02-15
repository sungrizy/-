import React, { useState, useEffect, useCallback } from 'react';
import StatsPanel from './components/StatsPanel';
import RadarDisplay from './components/RadarDisplay';
import BrandingPanel from './components/BrandingPanel';
import { INITIAL_STATS, GOOGLE_SCRIPT_URL, SYNC_INTERVAL_MS } from './constants';
import { StatItem } from './types';

interface BaselineData {
  date: string;
  values: Record<string, number>;
}

const App: React.FC = () => {
  const [stats, setStats] = useState<StatItem[]>(INITIAL_STATS);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<string | null>(null);

  // Получаем текущую дату в формате YYYY-MM-DD
  const getTodayKey = () => new Date().toISOString().split('T')[0];

  const getBaseline = (): BaselineData | null => {
    try {
      const stored = localStorage.getItem('dashboard_daily_baseline');
      return stored ? JSON.parse(stored) : null;
    } catch { return null; }
  };

  const saveBaseline = (values: Record<string, number>) => {
    const data: BaselineData = { date: getTodayKey(), values };
    localStorage.setItem('dashboard_daily_baseline', JSON.stringify(data));
    return data;
  };

  const fetchStats = useCallback(async () => {
    if (!GOOGLE_SCRIPT_URL) return;

    setIsSyncing(true);
    try {
      const response = await fetch(`${GOOGLE_SCRIPT_URL}?t=${Date.now()}`, {
        method: 'GET',
        redirect: 'follow'
      });
      
      if (!response.ok) throw new Error('Network error');
      const jsonData = await response.json();
      
      const today = getTodayKey();
      let baseline = getBaseline();

      // ЛОГИКА СУТОЧНОГО ОБНУЛЕНИЯ:
      // Если базы еще нет ИЛИ наступил новый день — фиксируем текущие значения как "стартовые"
      if (!baseline || baseline.date !== today) {
        const currentValues: Record<string, number> = {};
        Object.keys(jsonData).forEach(key => {
          currentValues[key] = Number(jsonData[key]) || 0;
        });
        baseline = saveBaseline(currentValues);
        console.log("Установлена новая база на день:", today);
      }
      
      setStats(prevStats => prevStats.map(stat => {
        const newValue = jsonData[stat.id] !== undefined ? Number(jsonData[stat.id]) : stat.value;
        
        // Берем стартовое значение из сохраненной базы
        const startValue = baseline?.values[stat.id] ?? newValue;
        
        // Дельта — это разница между ТЕКУЩИМ значением и СТАРТОВЫМ на начало дня
        const delta = newValue - startValue;

        return {
          ...stat,
          value: newValue,
          delta: delta > 0 ? delta : 0 // Показываем только если есть прирост
        };
      }));

      setLastSync(new Date().toLocaleTimeString('uk-UA'));
    } catch (err) {
      console.error("Ошибка обновления:", err);
    } finally {
      setIsSyncing(false);
    }
  }, []); 

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, SYNC_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [fetchStats]);

  return (
    <div className="min-h-screen w-full flex flex-col items-center bg-[#050505] text-white">
      <RadarDisplay />
      
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.04] mix-blend-screen" 
           style={{ backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', backgroundSize: '100% 3px, 3px 100%' }}>
      </div>

      <div className="relative z-10 w-full max-w-[650px] flex flex-col px-4 pb-24">
        <BrandingPanel />
        <StatsPanel stats={stats} />
      </div>

      <div className="fixed bottom-0 left-0 w-full p-6 flex justify-between items-center z-40 bg-gradient-to-t from-black via-black/90 to-transparent">
        <div className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full ${isSyncing ? 'bg-yellow-500 animate-ping' : 'bg-green-500 shadow-[0_0_10px_#22c55e]'}`}></div>
          <span className="text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase">
            {isSyncing ? 'Synchronizing...' : 'Live Monitoring'}
          </span>
        </div>
        
        {lastSync && (
          <div className="text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase">
            Updated: <span className="text-yellow-500/80">{lastSync}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;