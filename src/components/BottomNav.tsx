import React from 'react';
import { Home, Calendar, Clock, Utensils, Download, CheckCircle2 } from 'lucide-react';
import { ViewMode } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface BottomNavProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  canInstallPwa?: boolean;
  isPwaInstalled?: boolean;
  onInstallPwa?: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentView,
  onViewChange,
  canInstallPwa,
  isPwaInstalled,
  onInstallPwa,
}) => {
  const { t } = useLanguage();

  const navItems: { id: ViewMode; label: string; icon: React.ReactNode }[] = [
    {
      id: 'dashboard',
      label: t.dashboard,
      icon: <Home className="w-5 h-5 transition-transform duration-200 group-active:scale-95" />,
    },
    {
      id: 'calendar',
      label: t.activity,
      icon: <Calendar className="w-5 h-5 transition-transform duration-200 group-active:scale-95" />,
    },
    {
      id: 'timer',
      label: t.timer,
      icon: <Clock className="w-5 h-5 transition-transform duration-200 group-active:scale-95" />,
    },
    {
      id: 'meals',
      label: t.meals,
      icon: <Utensils className="w-5 h-5 transition-transform duration-200 group-active:scale-95" />,
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none pb-safe">
      <div className="max-w-md mx-auto px-3 pb-3 pt-1 pointer-events-auto">
        <div className="bg-[#0f1015]/95 backdrop-blur-xl border border-[#23252a] rounded-2xl shadow-2xl p-1.5 flex items-center justify-between">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`relative flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all duration-200 group cursor-pointer select-none ${
                  isActive
                    ? 'text-[#f7f8f8] font-bold'
                    : 'text-[#8a8f98] hover:text-[#d0d6e0]'
                }`}
              >
                {/* Active pill indicator background */}
                {isActive && (
                  <div className="absolute inset-0 bg-[#5e6ad2]/20 border border-[#5e6ad2]/40 rounded-xl transition-all duration-300" />
                )}

                <div className={`relative z-10 flex flex-col items-center gap-1 ${isActive ? 'text-[#828fff] scale-105' : ''}`}>
                  {item.icon}
                  <span className="text-[10px] font-mono-code tracking-tight">
                    {item.label}
                  </span>
                </div>

                {/* Spotify-style active bottom glow dot */}
                {isActive && (
                  <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-[#5e6ad2] shadow-[0_0_8px_#5e6ad2]" />
                )}
              </button>
            );
          })}

          {/* Quick PWA Install button inside bottom nav */}
          {!isPwaInstalled ? (
            <button
              onClick={onInstallPwa}
              className="flex flex-col items-center justify-center py-2 px-2.5 ml-1 rounded-xl bg-gradient-to-r from-[#5e6ad2] to-[#828fff] text-white transition-all duration-200 active:scale-95 cursor-pointer shadow-lg animate-pulse shrink-0"
              title={t.installApp}
            >
              <Download className="w-4 h-4" />
              <span className="text-[9px] font-mono-code font-bold uppercase tracking-tight mt-0.5">
                {t.installApp}
              </span>
            </button>
          ) : (
            <div
              className="flex flex-col items-center justify-center py-2 px-2 text-emerald-400 opacity-80 shrink-0"
              title={t.appInstalled}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-[9px] font-mono-code font-bold uppercase tracking-tight mt-0.5">
                PWA
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
