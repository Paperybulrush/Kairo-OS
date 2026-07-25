import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Clock, ArrowLeft, Plus, Bell, ShieldAlert } from 'lucide-react';
import { TimerState, TimerMode } from '../types';
import { AnalogClock } from './AnalogClock';
import { useLanguage } from '../context/LanguageContext';

interface TimerViewProps {
  timerState: TimerState;
  onUpdateTimerState: (updater: (prev: TimerState) => TimerState) => void;
  onBackToDashboard: () => void;
}

export const TimerView: React.FC<TimerViewProps> = ({
  timerState,
  onUpdateTimerState,
  onBackToDashboard,
}) => {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<TimerMode>(timerState.mode);
  const [customMinsInput, setCustomMinsInput] = useState('25');

  // Handle live ticking for Timer & Stopwatch
  useEffect(() => {
    let interval: any = null;

    if (timerState.isRunning) {
      interval = setInterval(() => {
        onUpdateTimerState((prev) => {
          if (prev.mode === 'timer') {
            if (prev.remainingSeconds <= 1) {
              // Timer alarm finished!
              return {
                ...prev,
                remainingSeconds: 0,
                isRunning: false,
              };
            }
            return {
              ...prev,
              remainingSeconds: prev.remainingSeconds - 1,
            };
          } else if (prev.mode === 'stopwatch') {
            return {
              ...prev,
              stopwatchSeconds: prev.stopwatchSeconds + 1,
            };
          }
          return prev;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerState.isRunning, timerState.mode]);

  const handleStartPause = () => {
    onUpdateTimerState((prev) => ({
      ...prev,
      mode: activeTab,
      isRunning: !prev.isRunning,
    }));
  };

  const handleReset = () => {
    onUpdateTimerState((prev) => ({
      ...prev,
      isRunning: false,
      remainingSeconds: prev.totalSeconds,
      stopwatchSeconds: 0,
      laps: [],
    }));
  };

  const handleSetPreset = (minutes: number) => {
    const totalSecs = minutes * 60;
    onUpdateTimerState((prev) => ({
      ...prev,
      mode: 'timer',
      totalSeconds: totalSecs,
      remainingSeconds: totalSecs,
      isRunning: true,
    }));
  };

  const handleAddLap = () => {
    if (activeTab === 'stopwatch') {
      onUpdateTimerState((prev) => ({
        ...prev,
        laps: [prev.stopwatchSeconds, ...prev.laps],
      }));
    }
  };

  const formatSecondsToTime = (totalSecs: number) => {
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#23252a]">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToDashboard}
            className="p-2 rounded-lg bg-[#0f1015] border border-[#23252a] text-[#8a8f98] hover:text-[#f7f8f8] hover:border-[#343842] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#f7f8f8] flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#5e6ad2]" />
              {t.timerStopwatchAlarm}
            </h1>
            <p className="text-xs text-[#8a8f98]">
              {t.timerClock}
            </p>
          </div>
        </div>

        {/* Mode Tab Switcher */}
        <div className="flex items-center gap-1 bg-[#0f1015] p-1 rounded-full border border-[#23252a]">
          {(['timer', 'stopwatch', 'alarm'] as TimerMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => {
                setActiveTab(mode);
                onUpdateTimerState((prev) => ({ ...prev, mode }));
              }}
              className={`px-3 py-1.5 text-xs font-mono-code rounded-full transition-all cursor-pointer ${
                activeTab === mode
                  ? 'bg-[#5e6ad2] text-white shadow-xs'
                  : 'text-[#8a8f98] hover:text-[#f7f8f8]'
              }`}
            >
              {mode === 'timer' ? t.timer : mode === 'stopwatch' ? t.stopwatch : t.alarm}
            </button>
          ))}
        </div>
      </div>

      {/* Main Analog Clock Focus Display */}
      <div className="bg-[#0f1015] border border-[#23252a] rounded-2xl p-8 flex flex-col items-center justify-center space-y-6 relative overflow-hidden">
        
        {/* Analog Clock centered on dark canvas */}
        <div className="relative my-4">
          <AnalogClock
            remainingSeconds={
              activeTab === 'timer'
                ? timerState.remainingSeconds
                : timerState.stopwatchSeconds
            }
            totalSeconds={
              activeTab === 'timer' ? timerState.totalSeconds : 3600
            }
            isRunning={timerState.isRunning}
            size={280}
            interactive={false}
          />
        </div>

        {/* Digital Time Reading */}
        <div className="text-center font-mono-code">
          <div className="text-4xl md:text-5xl font-bold tracking-tight text-[#f7f8f8]">
            {activeTab === 'timer'
              ? formatSecondsToTime(timerState.remainingSeconds)
              : activeTab === 'stopwatch'
              ? formatSecondsToTime(timerState.stopwatchSeconds)
              : timerState.alarmTime}
          </div>
          <div className="text-xs text-[#8a8f98] mt-1 uppercase tracking-widest">
            {activeTab === 'timer'
              ? timerState.remainingSeconds === 0
                ? '🔔 TIMER FINISHED!'
                : 'COUNTDOWN ACTIVE'
              : activeTab === 'stopwatch'
              ? 'ELAPSED STOPWATCH TIME'
              : 'NEXT SCHEDULED ALARM'}
          </div>
        </div>

        {/* Play / Pause / Reset Main Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleStartPause}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-mono-code font-bold text-sm transition-all shadow-md active:scale-95 ${
              timerState.isRunning
                ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                : 'bg-[#5e6ad2] text-white hover:bg-[#828fff]'
            }`}
          >
            {timerState.isRunning ? (
              <>
                <Pause className="w-5 h-5" /> PAUSE
              </>
            ) : (
              <>
                <Play className="w-5 h-5" /> START
              </>
            )}
          </button>

          {activeTab === 'stopwatch' && timerState.isRunning && (
            <button
              onClick={handleAddLap}
              className="px-4 py-3 rounded-xl bg-[#1f222a] border border-[#23252a] text-[#f7f8f8] text-sm font-mono-code hover:border-[#5e6ad2] transition-colors"
            >
              LAP
            </button>
          )}

          <button
            onClick={handleReset}
            className="p-3 rounded-xl bg-[#16181d] border border-[#23252a] text-[#8a8f98] hover:text-[#f7f8f8] hover:border-[#343842] transition-colors"
            title="Reset"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Presets for Countdown Timer */}
        {activeTab === 'timer' && (
          <div className="w-full max-w-md pt-6 border-t border-[#23252a]">
            <div className="text-xs font-mono-code text-[#8a8f98] mb-3 text-center uppercase">
              Quick Focus Presets
            </div>
            <div className="grid grid-cols-5 gap-2">
              {[5, 15, 25, 45, 60].map((mins) => (
                <button
                  key={mins}
                  onClick={() => handleSetPreset(mins)}
                  className="p-2.5 rounded-lg bg-[#16181d] hover:bg-[#1f222a] border border-[#23252a] hover:border-[#5e6ad2] text-xs font-mono-code font-medium text-[#f7f8f8] transition-colors"
                >
                  {mins}m
                </button>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2">
              <input
                type="number"
                value={customMinsInput}
                onChange={(e) => setCustomMinsInput(e.target.value)}
                placeholder="Custom Mins"
                className="w-full bg-[#16181d] border border-[#23252a] rounded-lg px-3 py-2 text-xs font-mono-code text-[#f7f8f8] focus:border-[#5e6ad2] focus:outline-none"
              />
              <button
                onClick={() => {
                  const m = parseInt(customMinsInput, 10);
                  if (m > 0) handleSetPreset(m);
                }}
                className="px-4 py-2 rounded-lg bg-[#1f222a] border border-[#23252a] text-xs font-mono-code text-[#f7f8f8] hover:border-[#5e6ad2] transition-colors shrink-0"
              >
                Set Custom
              </button>
            </div>
          </div>
        )}

        {/* Stopwatch Laps list */}
        {activeTab === 'stopwatch' && timerState.laps.length > 0 && (
          <div className="w-full max-w-md pt-4 border-t border-[#23252a] space-y-2">
            <div className="text-xs font-mono-code text-[#8a8f98] uppercase">
              Recorded Laps ({timerState.laps.length})
            </div>
            <div className="max-h-40 overflow-y-auto divide-y divide-[#23252a]">
              {timerState.laps.map((lapSecs, idx) => (
                <div
                  key={idx}
                  className="py-1.5 flex items-center justify-between text-xs font-mono-code text-[#d0d6e0]"
                >
                  <span>Lap {timerState.laps.length - idx}</span>
                  <span>{formatSecondsToTime(lapSecs)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Alarm Settings */}
        {activeTab === 'alarm' && (
          <div className="w-full max-w-md pt-4 border-t border-[#23252a] space-y-4">
            <div className="flex items-center justify-between p-4 bg-[#16181d] rounded-xl border border-[#23252a]">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-[#5e6ad2]" />
                <div>
                  <div className="text-sm font-bold text-[#f7f8f8] font-mono-code">
                    Daily Focus Alert ({timerState.alarmTime})
                  </div>
                  <div className="text-xs text-[#8a8f98]">
                    Vibrates and triggers audio alert
                  </div>
                </div>
              </div>

              <input
                type="time"
                value={timerState.alarmTime}
                onChange={(e) =>
                  onUpdateTimerState((prev) => ({
                    ...prev,
                    alarmTime: e.target.value,
                  }))
                }
                className="bg-[#0f1015] border border-[#343842] rounded-lg px-2.5 py-1 text-xs font-mono-code text-[#f7f8f8]"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
