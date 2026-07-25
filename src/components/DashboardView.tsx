import React from 'react';
import { ChevronRight, Flame, MessageSquare, Edit3, Plus, Play, Pause, RotateCcw, Clock, Sparkles } from 'lucide-react';
import { ViewMode, MealItem, ActivityLog, UpcomingActivity, QuickButton, TimerState } from '../types';
import { AnalogClock } from './AnalogClock';
import { useLanguage } from '../context/LanguageContext';

interface DashboardViewProps {
  onNavigate: (view: ViewMode) => void;
  activities: ActivityLog[];
  meals: MealItem[];
  upcomingActivity: UpcomingActivity;
  quickButtons: QuickButton[];
  timerState: TimerState;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onOpenNotificationDrawer: () => void;
  onOpenEditActivityModal: () => void;
  onOpenQuickButtonsModal: () => void;
  onOpenAddMealModal: () => void;
  onSelectMeal: (meal: MealItem) => void;
  onQuickActionTrigger: (qb: QuickButton) => void;
  unreadNotificationsCount: number;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onNavigate,
  activities,
  meals,
  upcomingActivity,
  quickButtons,
  timerState,
  onToggleTimer,
  onResetTimer,
  onOpenNotificationDrawer,
  onOpenEditActivityModal,
  onOpenQuickButtonsModal,
  onOpenAddMealModal,
  onSelectMeal,
  onQuickActionTrigger,
  unreadNotificationsCount,
}) => {
  const { lang, t } = useLanguage();

  // Calculate total calories
  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const targetCalories = 3500;
  const caloriePercent = Math.min(100, Math.round((totalCalories / targetCalories) * 100));

  // Compute 28-day streak
  const completedCount = activities.filter((a) => a.completed).length;

  // Days short labels based on lang
  const daysShortList = lang === 'ko' ? t.daysShortKo : t.daysShort;

  return (
    <div className="space-y-3 sm:space-y-4 animate-fadeIn pb-6">
      {/* Top Grid Layout: Activity Calendar + Meal Tracking (Exact wireframe arrangement) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4">
        
        {/* TOP LEFT: Activity Calendar Heatmap Widget (7x4 grid) */}
        <div 
          onClick={() => onNavigate('calendar')}
          className="lg:col-span-7 bg-[#0f1015] border border-[#23252a] rounded-xl p-3.5 sm:p-4 hover:border-[#5e6ad2]/50 transition-all duration-200 cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#5e6ad2]" />
                <h2 className="text-xs font-mono-code font-bold tracking-wider text-[#d0d6e0] uppercase">
                  {t.activityCalendar}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-mono-code bg-[#1f222a] border border-[#23252a] text-[#5e6ad2]">
                  <Flame className="w-3 h-3 text-orange-400 fill-orange-400" />
                  {completedCount}{t.dayStreak}
                </span>
                <ChevronRight className="w-4 h-4 text-[#8a8f98] group-hover:text-[#f7f8f8] transition-colors" />
              </div>
            </div>

            {/* 7 columns x 4 rows Activity Grid as drawn in Excalidraw */}
            <div className="p-2.5 bg-[#010102] rounded-lg border border-[#23252a] mb-2">
              <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                {daysShortList.map((day, idx) => (
                  <div key={idx} className="text-center text-[10px] font-mono-code text-[#62666d]">
                    {day}
                  </div>
                ))}

                {activities.slice(0, 28).map((act) => {
                  let bgClass = 'bg-[#16181d] border-[#23252a]';
                  if (act.completed) {
                    if (act.intensity === 1) bgClass = 'bg-[#5e6ad2]/20 border-[#5e6ad2]/40';
                    if (act.intensity === 2) bgClass = 'bg-[#5e6ad2]/40 border-[#5e6ad2]/60';
                    if (act.intensity === 3) bgClass = 'bg-[#5e6ad2]/70 border-[#828fff]';
                    if (act.intensity === 4) bgClass = 'bg-[#5e6ad2] border-[#828fff] shadow-xs';
                  }

                  return (
                    <div
                      key={act.id}
                      title={`${act.date}: ${act.name} (${act.durationMinutes}m)`}
                      className={`h-6 sm:h-7 rounded-md border flex items-center justify-center transition-all hover:scale-105 ${bgClass}`}
                    >
                      <span className="text-[10px] font-mono-code text-white/80">
                        {act.date.split('-')[2]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-[#8a8f98] font-mono-code pt-1">
            <span>{t.dayLogsRecorded}</span>
            <span className="text-[#5e6ad2] group-hover:underline">{t.viewFullCalendar} &rarr;</span>
          </div>
        </div>

        {/* TOP RIGHT: Meal Tracking Widget (Meal 1, Meal 2, Meal 3) */}
        <div className="lg:col-span-5 bg-[#0f1015] border border-[#23252a] rounded-xl p-3.5 sm:p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#27a644]" />
                <h2 className="text-xs font-mono-code font-bold tracking-wider text-[#d0d6e0] uppercase">
                  {t.mealTracking}
                </h2>
              </div>
              <button
                onClick={onOpenAddMealModal}
                className="flex items-center gap-1 text-xs font-mono-code text-[#5e6ad2] hover:text-[#828fff] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                {t.addCustomMeal}
              </button>
            </div>

            {/* Total Kcal progress bar */}
            <div className="bg-[#16181d] border border-[#23252a] p-2.5 rounded-lg mb-2">
              <div className="flex items-center justify-between text-[11px] font-mono-code mb-1">
                <span className="text-[#8a8f98]">{t.totalDailyEnergy}</span>
                <span className="text-[#f7f8f8] font-bold">{totalCalories.toLocaleString()} / {targetCalories.toLocaleString()} {t.kcal}</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#1f222a] overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[#27a644] to-[#5e6ad2] transition-all duration-500 rounded-full"
                  style={{ width: `${caloriePercent}%` }}
                />
              </div>
            </div>

            {/* List of Meal Cards directly from Excalidraw Wireframe */}
            <div className="space-y-1.5">
              {meals.map((meal) => (
                <div
                  key={meal.id}
                  onClick={() => {
                    onSelectMeal(meal);
                    onNavigate('meals');
                  }}
                  className="p-2 sm:p-2.5 bg-[#16181d] hover:bg-[#1f222a] border border-[#23252a] hover:border-[#343842] rounded-lg transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <img
                      src={meal.image}
                      alt={meal.dishName}
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-md object-cover border border-[#23252a]"
                    />
                    <div>
                      <div className="text-xs font-mono-code font-bold text-[#f7f8f8] group-hover:text-[#828fff] transition-colors">
                        {meal.title}
                      </div>
                      <div className="text-[11px] text-[#8a8f98] truncate max-w-[140px] sm:max-w-[180px]">
                        {meal.dishName}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="font-mono-code text-[11px] font-bold text-[#f7f8f8] bg-[#1f222a] px-2 py-0.5 rounded border border-[#23252a]">
                      {meal.calories.toLocaleString()} {t.kcal}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div 
            onClick={() => onNavigate('meals')}
            className="mt-2 pt-1.5 border-t border-[#23252a] flex items-center justify-between text-[11px] text-[#8a8f98] font-mono-code cursor-pointer hover:text-[#f7f8f8]"
          >
            <span>{t.macroDetails}</span>
            <span className="text-[#5e6ad2]">{t.viewAllMeals} &rarr;</span>
          </div>
        </div>
      </div>

      {/* BOTTOM ROW GRID: Timer / Clock + Independent Notification Center + Upcoming Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4">
        
        {/* Analog Clock & Timer Widget (Bottom Left in Excalidraw) */}
        <div className="lg:col-span-5 bg-[#0f1015] border border-[#23252a] rounded-xl p-3.5 sm:p-4 flex flex-col items-center justify-between relative overflow-hidden">
          <div className="w-full flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#5e6ad2]" />
              <h2 className="text-xs font-mono-code font-bold tracking-wider text-[#d0d6e0] uppercase">
                {t.timerClock}
              </h2>
            </div>
          </div>

          {/* Analog Clock Component rendering live hands & t - 55 minutes */}
          <div className="my-1">
            <AnalogClock
              remainingSeconds={timerState.remainingSeconds}
              totalSeconds={timerState.totalSeconds}
              isRunning={timerState.isRunning}
              size={150}
              onClick={() => onNavigate('timer')}
            />
          </div>

          {/* Quick controls under clock */}
          <div className="flex items-center gap-2 mt-1 w-full justify-center">
            <button
              onClick={onToggleTimer}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-mono-code font-bold transition-all ${
                timerState.isRunning
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                  : 'bg-[#5e6ad2] text-white hover:bg-[#828fff]'
              }`}
            >
              {timerState.isRunning ? (
                <>
                  <Pause className="w-3.5 h-3.5" /> {t.pause}
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" /> {t.start}
                </>
              )}
            </button>

            <button
              onClick={onResetTimer}
              className="p-1.5 rounded-md bg-[#16181d] border border-[#23252a] text-[#8a8f98] hover:text-[#f7f8f8] hover:border-[#343842] transition-colors"
              title={t.reset}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => onNavigate('timer')}
              className="px-3 py-1.5 rounded-md bg-[#16181d] border border-[#23252a] text-[#d0d6e0] text-xs font-mono-code hover:border-[#5e6ad2] transition-colors"
            >
              {lang === 'ko' ? '확대보기' : 'Expand'} &rarr;
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Independent Bigger Notification Button + UPCOMING ACTIVITY HUD */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          
          {/* INDEPENDENT BIGGER NOTIFICATION BUTTON CARD */}
          <button
            onClick={onOpenNotificationDrawer}
            className="w-full bg-[#0f1015] hover:bg-[#16181d] border-2 border-[#5e6ad2] hover:border-[#828fff] rounded-xl p-3 sm:p-3.5 flex items-center justify-between text-left transition-all active:scale-[0.99] group shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#5e6ad2]/20 border border-[#5e6ad2] flex items-center justify-center text-[#5e6ad2] group-hover:scale-105 transition-transform">
                <MessageSquare className="w-5 h-5 text-[#828fff]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono-code font-extrabold text-[#f7f8f8] uppercase tracking-wider">
                    💬 {t.notificationCenterTitle}
                  </span>
                  {unreadNotificationsCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#5e6ad2] text-white text-[10px] font-mono-code font-black animate-pulse">
                      {unreadNotificationsCount} {t.newBadge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#8a8f98] line-clamp-1 mt-0.5">
                  {t.notificationSubtext}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#5e6ad2] text-white font-mono-code text-xs font-bold group-hover:bg-[#828fff] transition-colors shrink-0">
              <span>{t.open}</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </button>

          {/* UPCOMING ACTIVITY! Heads-up GUI Panel */}
          <div className="flex-1 bg-[#0f1015] border border-[#23252a] rounded-xl p-3.5 sm:p-4 flex flex-col justify-between relative">
            <div>
              <div className="flex items-center justify-between pb-2 border-b border-[#23252a] mb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono-code font-bold tracking-widest text-[#f7f8f8] uppercase">
                    {t.upcomingActivityTitle}
                  </span>
                </div>
                <button
                  onClick={onOpenEditActivityModal}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#16181d] border border-[#23252a] text-xs font-mono-code text-[#8a8f98] hover:text-[#f7f8f8] hover:border-[#5e6ad2] transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5 text-[#5e6ad2]" />
                  <span>••• {t.edit}</span>
                </button>
              </div>

              <div className="bg-[#16181d] border border-[#23252a] rounded-lg p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-[11px] font-mono-code text-[#5e6ad2] uppercase font-bold">
                    [{upcomingActivity.category}] Scheduled: {upcomingActivity.scheduledTime}
                  </div>
                  <h3 className="text-base font-bold text-[#f7f8f8] tracking-tight">
                    [{upcomingActivity.name}]
                  </h3>
                  {upcomingActivity.description && (
                    <p className="text-xs text-[#8a8f98] line-clamp-1">
                      {upcomingActivity.description}
                    </p>
                  )}
                </div>

                {/* Activity Sprite as drawn in Excalidraw */}
                <div className="flex items-center gap-2.5 bg-[#010102] px-3 py-2 rounded-lg border border-[#23252a] shrink-0">
                  <span className="text-xl">{upcomingActivity.sprite}</span>
                  <div className="text-right">
                    <div className="text-[9px] font-mono-code text-[#8a8f98]">{t.countdown}</div>
                    <div className="text-xs font-mono-code font-bold text-emerald-400">
                      T - {upcomingActivity.countdownMinutes}{lang === 'ko' ? '분' : 'm'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Customizable Quick Buttons Row (Bottom Bar in Excalidraw) */}
            <div className="mt-3 pt-3 border-t border-[#23252a]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono-code text-[#8a8f98] uppercase tracking-wider font-bold">
                  {t.customizableQuickButtons}
                </span>
                <button
                  onClick={onOpenQuickButtonsModal}
                  className="text-[10px] font-mono-code text-[#5e6ad2] hover:underline"
                >
                  ⚙️ {t.customize}
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {quickButtons.map((qb) => (
                  <button
                    key={qb.id}
                    onClick={() => onQuickActionTrigger(qb)}
                    className="p-2 sm:p-2.5 rounded-lg bg-[#16181d] hover:bg-[#1f222a] border border-[#23252a] hover:border-[#5e6ad2]/60 text-left transition-all active:scale-95 flex items-center gap-2 group cursor-pointer"
                  >
                    <span className="text-base group-hover:scale-110 transition-transform">{qb.icon}</span>
                    <span className="text-xs font-semibold text-[#f7f8f8] truncate">
                      {qb.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
