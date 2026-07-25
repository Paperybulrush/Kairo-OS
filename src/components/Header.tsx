import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, Sparkles, X, ChevronRight, Clock, Utensils, Calendar, Zap, Home, Globe, Download, CheckCircle2 } from 'lucide-react';
import { ViewMode, SearchResult, MealItem, ActivityLog, QuickButton } from '../types';
import { useLanguage } from '../context/LanguageContext';
import logoImg from '../assets/images/kairos_macos_logo_1784946858542.jpg';

interface HeaderProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  unreadNotificationsCount: number;
  onToggleNotifications: () => void;
  meals: MealItem[];
  activities: ActivityLog[];
  quickButtons: QuickButton[];
  onSelectMeal: (meal: MealItem) => void;
  onSelectActivity: (act: ActivityLog) => void;
  onStartTimerPreset: (secs: number) => void;
  canInstallPwa?: boolean;
  isPwaInstalled?: boolean;
  onInstallPwa?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onViewChange,
  searchQuery,
  onSearchChange,
  unreadNotificationsCount,
  onToggleNotifications,
  meals,
  activities,
  quickButtons,
  onSelectMeal,
  onSelectActivity,
  onStartTimerPreset,
  canInstallPwa,
  isPwaInstalled,
  onInstallPwa,
}) => {
  const { lang, toggleLang, t } = useLanguage();
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut '/' to focus search bar
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape') {
        setIsSearchFocused(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Compute live search results across all data entities
  const getSearchResults = (): SearchResult[] => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    const results: SearchResult[] = [];

    // Search Meals
    meals.forEach((meal) => {
      if (
        meal.title.toLowerCase().includes(q) ||
        meal.dishName.toLowerCase().includes(q) ||
        meal.calories.toString().includes(q) ||
        meal.ingredients.some((ing) => ing.name.toLowerCase().includes(q))
      ) {
        results.push({
          id: `sr-${meal.id}`,
          title: `${meal.title}: ${meal.dishName}`,
          subtitle: `${meal.calories} Kcal • ${meal.time}`,
          category: 'Meal',
          action: () => {
            onViewChange('meals');
            onSelectMeal(meal);
            setIsSearchFocused(false);
          },
        });
      }
    });

    // Search Activities
    activities.forEach((act) => {
      if (
        act.name.toLowerCase().includes(q) ||
        act.category.toLowerCase().includes(q) ||
        act.date.includes(q)
      ) {
        results.push({
          id: `sr-${act.id}`,
          title: act.name,
          subtitle: `${act.category.toUpperCase()} • ${act.durationMinutes} mins • Intensity ${act.intensity}`,
          category: 'Activity',
          action: () => {
            onViewChange('calendar');
            onSelectActivity(act);
            setIsSearchFocused(false);
          },
        });
      }
    });

    // Search Quick Buttons & Actions
    quickButtons.forEach((qb) => {
      if (qb.label.toLowerCase().includes(q) || qb.actionType.includes(q)) {
        results.push({
          id: `sr-${qb.id}`,
          title: `Shortcut: ${qb.label}`,
          subtitle: `Quick Action (${qb.icon})`,
          category: 'Shortcut',
          action: () => {
            if (qb.actionType === 'open_view' && qb.actionPayload) {
              onViewChange(qb.actionPayload as ViewMode);
            } else if (qb.actionType === 'start_timer' && qb.actionPayload) {
              onStartTimerPreset(parseInt(qb.actionPayload, 10));
              onViewChange('timer');
            }
            setIsSearchFocused(false);
          },
        });
      }
    });

    // System commands
    if ('timer stopwatch alarm clock countdown'.includes(q)) {
      results.push({
        id: 'sr-cmd-timer',
        title: 'Open Timer & Clock Tools',
        subtitle: 'Analog clock, Stopwatch, Pomodoro presets',
        category: 'Command',
        action: () => {
          onViewChange('timer');
          setIsSearchFocused(false);
        },
      });
    }

    if ('calendar activity heatmap stats streak'.includes(q)) {
      results.push({
        id: 'sr-cmd-cal',
        title: 'Open Activity Calendar & Heatmap',
        subtitle: '28-day streak analysis and daily log inspector',
        category: 'Command',
        action: () => {
          onViewChange('calendar');
          setIsSearchFocused(false);
        },
      });
    }

    return results;
  };

  const searchResults = getSearchResults();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#010102]/90 backdrop-blur-md border-b border-[#23252a] px-4 md:px-8 py-3 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand & Title + Top-Left Korean Language Toggle Button */}
        <div className="flex items-center justify-between w-full md:w-auto gap-3">
          <div className="flex items-center gap-3">
            <div 
              onClick={() => onViewChange('dashboard')}
              className="flex items-center gap-2.5 cursor-pointer group select-none"
            >
              <img
                src={logoImg}
                alt="kairOS Logo"
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-xl object-cover border border-[#5e6ad2]/50 shadow-md group-hover:scale-105 transition-all duration-200"
              />
              <div className="flex items-baseline gap-1.5">
                <span className="font-bold text-lg tracking-tight text-[#f7f8f8] group-hover:text-[#828fff] transition-colors">
                  kair<span className="text-[#828fff] font-extrabold italic">OS</span>
                </span>
                <span className="text-[10px] font-mono-code text-[#8a8f98] px-1.5 py-0.5 rounded bg-[#16181d] border border-[#23252a]">
                  v2.4
                </span>
              </div>
            </div>

            {/* TOP-LEFT LANGUAGE TOGGLE BUTTON */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0f1015] border border-[#5e6ad2] hover:border-[#828fff] hover:bg-[#16181d] text-[#f7f8f8] font-mono-code text-xs font-bold transition-all active:scale-95 cursor-pointer shadow-sm"
              title={lang === 'en' ? '한국어로 번역 (Translate to Korean)' : 'Translate to English'}
            >
              <Globe className="w-3.5 h-3.5 text-[#5e6ad2]" />
              <span>{lang === 'en' ? '🇰🇷 KO' : '🇺🇸 EN'}</span>
            </button>
          </div>

          {/* Mobile view switcher / notification button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onToggleNotifications}
              className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0f1015] border border-[#5e6ad2] text-[#f7f8f8] font-mono-code text-xs font-bold active:scale-95 transition-all shadow-sm"
              title={t.openNotifications}
            >
              <Bell className="w-3.5 h-3.5 text-[#5e6ad2]" />
              <span>💬 {unreadNotificationsCount}</span>
            </button>
          </div>
        </div>

        {/* Semantic Search Bar (Excalidraw Center Header Element) */}
        <div className="relative w-full md:max-w-md">
          <div
            className={`relative flex items-center w-full rounded-xl bg-[#0f1015] border transition-all ${
              isSearchFocused
                ? 'border-[#5e6ad2] ring-2 ring-[#5e69d1]/30 shadow-lg bg-[#16181d]'
                : 'border-[#23252a] hover:border-[#343842]'
            }`}
          >
            <Search className="w-4 h-4 text-[#8a8f98] ml-3.5 shrink-0" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              placeholder={t.searchPlaceholder}
              className="w-full bg-transparent px-3 py-2 text-sm text-[#f7f8f8] placeholder-[#62666d] focus:outline-none"
            />
            {searchQuery ? (
              <button
                onClick={() => {
                  onSearchChange('');
                  searchInputRef.current?.focus();
                }}
                className="p-1 mr-2 text-[#8a8f98] hover:text-[#f7f8f8]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <kbd className="hidden sm:inline-block mr-3 px-1.5 py-0.5 text-[10px] font-mono-code text-[#8a8f98] bg-[#1f222a] border border-[#23252a] rounded">
                /
              </kbd>
            )}
          </div>

          {/* Search Dropdown Modal / Live Overlay */}
          {isSearchFocused && searchQuery.trim() !== '' && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-[#0f1015] border border-[#343842] rounded-xl shadow-2xl overflow-hidden z-50 max-h-96 overflow-y-auto">
              <div className="p-2 border-b border-[#23252a] flex items-center justify-between text-xs text-[#8a8f98] font-mono-code px-3">
                <span>RESULTS FOR "{searchQuery}"</span>
                <span>{searchResults.length} FOUND</span>
              </div>

              {searchResults.length > 0 ? (
                <div className="divide-y divide-[#23252a]">
                  {searchResults.map((res) => (
                    <div
                      key={res.id}
                      onClick={res.action}
                      className="p-3 hover:bg-[#16181d] cursor-pointer flex items-center justify-between group transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-[#1f222a] text-[#5e6ad2]">
                          {res.category === 'Meal' && <Utensils className="w-4 h-4" />}
                          {res.category === 'Activity' && <Calendar className="w-4 h-4" />}
                          {res.category === 'Timer' && <Clock className="w-4 h-4" />}
                          {res.category === 'Shortcut' && <Zap className="w-4 h-4" />}
                          {res.category === 'Command' && <Sparkles className="w-4 h-4" />}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-[#f7f8f8] group-hover:text-[#828fff] transition-colors">
                            {res.title}
                          </div>
                          <div className="text-xs text-[#8a8f98]">{res.subtitle}</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#62666d] group-hover:text-[#f7f8f8] transition-colors" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center text-sm text-[#8a8f98]">
                  No matching meals, activities, or timer settings found.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Actions Section: PWA Install + Notifications */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-end overflow-x-auto py-1">
          {/* PWA Install Button in Header */}
          {!isPwaInstalled && (
            <button
              onClick={onInstallPwa}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#5e6ad2] to-[#828fff] text-white font-mono-code text-xs font-bold transition-all active:scale-95 cursor-pointer shadow-md animate-pulse"
              title={t.installApp}
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.installApp}</span>
            </button>
          )}

          {/* Desktop Notification Bell / Assistant Badge */}
          <button
            onClick={onToggleNotifications}
            className="flex relative items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0f1015] border border-[#5e6ad2]/80 hover:border-[#828fff] text-[#f7f8f8] hover:bg-[#16181d] transition-all shadow-sm active:scale-95 cursor-pointer"
            title={t.openNotifications}
          >
            <Bell className="w-4 h-4 text-[#5e6ad2]" />
            <span className="text-xs font-mono-code font-bold">💬 {t.alerts}</span>
            {unreadNotificationsCount > 0 && (
              <span className="px-1.5 py-0.2 text-[10px] font-mono-code font-extrabold rounded-full bg-[#5e6ad2] text-white">
                {unreadNotificationsCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
