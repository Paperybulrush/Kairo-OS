import React, { useState } from 'react';
import { Calendar, Plus, Check, Flame, Trophy, Activity, Filter, ArrowLeft } from 'lucide-react';
import { ActivityLog } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface CalendarViewProps {
  activities: ActivityLog[];
  onToggleActivity: (id: string) => void;
  onAddActivity: (act: Omit<ActivityLog, 'id'>) => void;
  onBackToDashboard: () => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  activities,
  onToggleActivity,
  onAddActivity,
  onBackToDashboard,
}) => {
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<'fitness' | 'focus' | 'nutrition' | 'rest' | 'mindfulness'>('fitness');
  const [newDuration, setNewDuration] = useState('45');
  const [newIntensity, setNewIntensity] = useState<1 | 2 | 3 | 4>(3);

  const filteredActivities = activities.filter((act) => {
    if (selectedCategory === 'all') return true;
    return act.category === selectedCategory;
  });

  const completedCount = activities.filter((a) => a.completed).length;
  const completionRate = Math.round((completedCount / activities.length) * 100);
  const totalMinutes = activities.filter((a) => a.completed).reduce((sum, a) => sum + a.durationMinutes, 0);

  const handleCreateActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    onAddActivity({
      date: new Date().toISOString().split('T')[0],
      name: newName,
      category: newCategory,
      durationMinutes: parseInt(newDuration, 10) || 30,
      intensity: newIntensity,
      completed: true,
      timeSlot: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    setNewName('');
    setIsAddingNew(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Header Controls */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-[#23252a]">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToDashboard}
            className="p-2 rounded-lg bg-[#0f1015] border border-[#23252a] text-[#8a8f98] hover:text-[#f7f8f8] hover:border-[#343842] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#f7f8f8] flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#5e6ad2]" />
              {t.activityCalendarHeader}
            </h1>
            <p className="text-xs text-[#8a8f98]">
              {t.dayLogsRecorded}
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsAddingNew(!isAddingNew)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#5e6ad2] hover:bg-[#828fff] text-white text-xs font-mono-code font-medium shadow-md transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {t.logActivity}
        </button>
      </div>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-[#0f1015] border border-[#23252a]">
          <div className="flex items-center gap-2 text-xs font-mono-code text-[#8a8f98] mb-1">
            <Flame className="w-4 h-4 text-orange-400" /> {t.dayStreak.toUpperCase()}
          </div>
          <div className="text-2xl font-bold font-mono-code text-[#f7f8f8]">{completedCount} {lang === 'ko' ? '일' : 'Days'}</div>
          <div className="text-xs text-[#27a644] mt-1">{t.completedStats}</div>
        </div>

        <div className="p-4 rounded-xl bg-[#0f1015] border border-[#23252a]">
          <div className="flex items-center gap-2 text-xs font-mono-code text-[#8a8f98] mb-1">
            <Trophy className="w-4 h-4 text-amber-400" /> {t.completedStats.toUpperCase()} RATE
          </div>
          <div className="text-2xl font-bold font-mono-code text-[#f7f8f8]">{completionRate}%</div>
          <div className="text-xs text-[#8a8f98] mt-1">{completedCount} / {activities.length} {t.completedStats}</div>
        </div>

        <div className="p-4 rounded-xl bg-[#0f1015] border border-[#23252a]">
          <div className="flex items-center gap-2 text-xs font-mono-code text-[#8a8f98] mb-1">
            <Activity className="w-4 h-4 text-[#5e6ad2]" /> {t.totalDuration.toUpperCase()}
          </div>
          <div className="text-2xl font-bold font-mono-code text-[#f7f8f8]">{Math.round(totalMinutes / 60)} {t.hrs}</div>
          <div className="text-xs text-[#8a8f98] mt-1">{totalMinutes} mins</div>
        </div>
      </div>

      {/* Add New Activity Collapsible Form */}
      {isAddingNew && (
        <form onSubmit={handleCreateActivity} className="p-5 rounded-xl bg-[#0f1015] border border-[#5e6ad2] space-y-4">
          <h3 className="text-sm font-mono-code font-bold text-[#f7f8f8] uppercase">
            Log New Activity
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs text-[#8a8f98] mb-1">Activity Name</label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Zone 2 Run or Deep Work"
                className="w-full bg-[#16181d] border border-[#23252a] rounded-lg px-3 py-1.5 text-xs text-[#f7f8f8] focus:border-[#5e6ad2] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs text-[#8a8f98] mb-1">Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as any)}
                className="w-full bg-[#16181d] border border-[#23252a] rounded-lg px-3 py-1.5 text-xs text-[#f7f8f8] focus:border-[#5e6ad2] focus:outline-none"
              >
                <option value="fitness">Fitness</option>
                <option value="focus">Focus Work</option>
                <option value="nutrition">Nutrition</option>
                <option value="rest">Rest & Sauna</option>
                <option value="mindfulness">Mindfulness</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-[#8a8f98] mb-1">Duration (Mins)</label>
              <input
                type="number"
                value={newDuration}
                onChange={(e) => setNewDuration(e.target.value)}
                className="w-full bg-[#16181d] border border-[#23252a] rounded-lg px-3 py-1.5 text-xs text-[#f7f8f8] focus:border-[#5e6ad2] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-[#8a8f98] mb-1">Intensity Level (1-4)</label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setNewIntensity(lvl as any)}
                    className={`flex-1 py-1 text-xs font-mono-code rounded border ${
                      newIntensity === lvl
                        ? 'bg-[#5e6ad2] text-white border-[#828fff]'
                        : 'bg-[#16181d] text-[#8a8f98] border-[#23252a]'
                    }`}
                  >
                    L{lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsAddingNew(false)}
              className="px-3 py-1.5 rounded-lg bg-[#16181d] border border-[#23252a] text-xs text-[#8a8f98] hover:text-[#f7f8f8]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg bg-[#5e6ad2] text-xs text-white font-medium hover:bg-[#828fff]"
            >
              Save Activity
            </button>
          </div>
        </form>
      )}

      {/* Category Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <Filter className="w-3.5 h-3.5 text-[#8a8f98] shrink-0" />
        {['all', 'fitness', 'focus', 'nutrition', 'rest', 'mindfulness'].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1 text-xs font-mono-code rounded-full border transition-all ${
              selectedCategory === cat
                ? 'bg-[#5e6ad2] text-white border-[#828fff]'
                : 'bg-[#0f1015] text-[#8a8f98] border-[#23252a] hover:text-[#f7f8f8]'
            }`}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Expanded Full Page Grid View as drawn in Excalidraw Wireframe Screen 2 */}
      <div className="bg-[#0f1015] border border-[#23252a] rounded-xl p-6">
        <h3 className="text-xs font-mono-code text-[#8a8f98] uppercase mb-4">
          Interactive Activity Logs ({filteredActivities.length} Records)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredActivities.map((act) => (
            <div
              key={act.id}
              onClick={() => onToggleActivity(act.id)}
              className={`p-4 rounded-xl border transition-all cursor-pointer ${
                act.completed
                  ? 'bg-[#16181d] border-[#5e6ad2]/50 hover:border-[#5e6ad2]'
                  : 'bg-[#010102] border-[#23252a] opacity-60 hover:opacity-100'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[10px] font-mono-code text-[#5e6ad2] uppercase">
                    {act.date} • {act.category}
                  </div>
                  <h4 className="text-sm font-semibold text-[#f7f8f8] mt-0.5">
                    {act.name}
                  </h4>
                </div>

                <div
                  className={`w-6 h-6 rounded-md flex items-center justify-center border ${
                    act.completed
                      ? 'bg-[#5e6ad2] border-[#828fff] text-white'
                      : 'border-[#343842] bg-[#0f1015]'
                  }`}
                >
                  {act.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-[#23252a] flex items-center justify-between text-xs font-mono-code text-[#8a8f98]">
                <span>⏱️ {act.durationMinutes} mins</span>
                <span className="px-2 py-0.5 rounded bg-[#1f222a] border border-[#23252a]">
                  INTENSITY {act.intensity}/4
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
