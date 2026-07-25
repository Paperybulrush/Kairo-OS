/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ViewMode, MealItem, ActivityLog, UpcomingActivity, QuickButton, NotificationItem, TimerState } from './types';
import {
  INITIAL_MEALS,
  INITIAL_UPCOMING_ACTIVITY,
  INITIAL_QUICK_BUTTONS,
  INITIAL_NOTIFICATIONS,
  generateInitialCalendarLogs,
} from './data/initialData';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { CalendarView } from './components/CalendarView';
import { TimerView } from './components/TimerView';
import { MealView } from './components/MealView';
import { BottomNav } from './components/BottomNav';
import { NotificationDrawer } from './components/NotificationDrawer';
import { EditActivityModal } from './components/EditActivityModal';
import { QuickButtonsModal } from './components/QuickButtonsModal';
import { AddMealModal } from './components/AddMealModal';
import { PwaInstallModal } from './components/PwaInstallModal';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <MainApp />
    </LanguageProvider>
  );
}

function MainApp() {
  const [currentView, setCurrentView] = useState<ViewMode>('dashboard');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // PWA Installation Hook State
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isPwaInstalled, setIsPwaInstalled] = useState<boolean>(false);
  const [isPwaModalOpen, setIsPwaModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      setIsPwaInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsPwaInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallPwa = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        showToast('kairOS PWA Installed Successfully!');
      }
      setDeferredPrompt(null);
    } else {
      setIsPwaModalOpen(true);
    }
  };

  // Core Data States
  const [meals, setMeals] = useState<MealItem[]>(INITIAL_MEALS);
  const [selectedMeal, setSelectedMeal] = useState<MealItem | null>(null);
  const [activities, setActivities] = useState<ActivityLog[]>(generateInitialCalendarLogs);
  const [upcomingActivity, setUpcomingActivity] = useState<UpcomingActivity>(INITIAL_UPCOMING_ACTIVITY);
  const [quickButtons, setQuickButtons] = useState<QuickButton[]>(INITIAL_QUICK_BUTTONS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  // Timer state default to 55 minutes (3300 seconds) as drawn in Excalidraw `t - 55 minutes`
  const [timerState, setTimerState] = useState<TimerState>({
    mode: 'timer',
    isRunning: true,
    totalSeconds: 3300,
    remainingSeconds: 3300,
    stopwatchSeconds: 0,
    laps: [],
    alarmTime: '18:30',
    alarmEnabled: true,
  });

  // Toast alert state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modal open states
  const [isNotificationDrawerOpen, setIsNotificationDrawerOpen] = useState(false);
  const [isEditActivityOpen, setIsEditActivityOpen] = useState(false);
  const [isQuickButtonsOpen, setIsQuickButtonsOpen] = useState(false);
  const [isAddMealOpen, setIsAddMealOpen] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Timer Actions
  const handleToggleTimer = () => {
    setTimerState((prev) => ({
      ...prev,
      isRunning: !prev.isRunning,
    }));
  };

  const handleResetTimer = () => {
    setTimerState((prev) => ({
      ...prev,
      isRunning: false,
      remainingSeconds: prev.totalSeconds,
      stopwatchSeconds: 0,
      laps: [],
    }));
  };

  const handleStartTimerPreset = (secs: number) => {
    setTimerState((prev) => ({
      ...prev,
      mode: 'timer',
      totalSeconds: secs,
      remainingSeconds: secs,
      isRunning: true,
    }));
    showToast(`Timer started for ${Math.round(secs / 60)} minutes.`);
  };

  // Meal Actions
  const handleAddMeal = (newMeal: MealItem) => {
    setMeals((prev) => [newMeal, ...prev]);
    showToast(`Meal "${newMeal.dishName}" logged successfully!`);
  };

  const handleDeleteMeal = (id: string) => {
    setMeals((prev) => prev.filter((m) => m.id !== id));
    showToast('Meal removed.');
  };

  // Activity Actions
  const handleToggleActivity = (id: string) => {
    setActivities((prev) =>
      prev.map((a) => (a.id === id ? { ...a, completed: !a.completed } : a))
    );
  };

  const handleAddActivity = (actData: Omit<ActivityLog, 'id'>) => {
    const newAct: ActivityLog = {
      ...actData,
      id: `act-${Date.now()}`,
    };
    setActivities((prev) => [newAct, ...prev]);
    showToast(`Activity "${newAct.name}" recorded!`);
  };

  // Quick Action Handler
  const handleQuickActionTrigger = (qb: QuickButton) => {
    if (qb.actionType === 'open_view' && qb.actionPayload) {
      setCurrentView(qb.actionPayload as ViewMode);
      showToast(`Switched view to ${qb.actionPayload}`);
    } else if (qb.actionType === 'start_timer' && qb.actionPayload) {
      const secs = parseInt(qb.actionPayload, 10) || 1500;
      handleStartTimerPreset(secs);
      setCurrentView('timer');
    } else if (qb.actionType === 'toggle_feature') {
      showToast(qb.actionPayload || `${qb.label} triggered!`);
    } else {
      showToast(`${qb.label} action executed`);
    }
  };

  const unreadNotificationsCount = notifications.filter((n) => n.unread).length;

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <div className="min-h-screen bg-[#010102] text-[#f7f8f8] selection:bg-[#5e6ad2] selection:text-white flex flex-col font-sans">
      {/* Toast Banner Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-[#5e6ad2] text-white text-xs font-mono-code font-semibold shadow-2xl flex items-center gap-2 border border-[#828fff] animate-bounce">
          <span>⚡</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header with Semantic Search Bar */}
      <Header
        currentView={currentView}
        onViewChange={setCurrentView}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        unreadNotificationsCount={unreadNotificationsCount}
        onToggleNotifications={() => setIsNotificationDrawerOpen(true)}
        meals={meals}
        activities={activities}
        quickButtons={quickButtons}
        onSelectMeal={(m) => {
          setSelectedMeal(m);
          setCurrentView('meals');
        }}
        onSelectActivity={(act) => {
          setCurrentView('calendar');
        }}
        onStartTimerPreset={handleStartTimerPreset}
        canInstallPwa={Boolean(deferredPrompt)}
        isPwaInstalled={isPwaInstalled}
        onInstallPwa={handleInstallPwa}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 pt-6 pb-28">
        {currentView === 'dashboard' && (
          <DashboardView
            onNavigate={setCurrentView}
            activities={activities}
            meals={meals}
            upcomingActivity={upcomingActivity}
            quickButtons={quickButtons}
            timerState={timerState}
            onToggleTimer={handleToggleTimer}
            onResetTimer={handleResetTimer}
            onOpenNotificationDrawer={() => setIsNotificationDrawerOpen(true)}
            onOpenEditActivityModal={() => setIsEditActivityOpen(true)}
            onOpenQuickButtonsModal={() => setIsQuickButtonsOpen(true)}
            onOpenAddMealModal={() => setIsAddMealOpen(true)}
            onSelectMeal={setSelectedMeal}
            onQuickActionTrigger={handleQuickActionTrigger}
            unreadNotificationsCount={unreadNotificationsCount}
          />
        )}

        {currentView === 'calendar' && (
          <CalendarView
            activities={activities}
            onToggleActivity={handleToggleActivity}
            onAddActivity={handleAddActivity}
            onBackToDashboard={() => setCurrentView('dashboard')}
          />
        )}

        {currentView === 'timer' && (
          <TimerView
            timerState={timerState}
            onUpdateTimerState={setTimerState}
            onBackToDashboard={() => setCurrentView('dashboard')}
          />
        )}

        {currentView === 'meals' && (
          <MealView
            meals={meals}
            selectedMeal={selectedMeal}
            onSelectMeal={setSelectedMeal}
            onAddMealModalOpen={() => setIsAddMealOpen(true)}
            onDeleteMeal={handleDeleteMeal}
            onBackToDashboard={() => setCurrentView('dashboard')}
          />
        )}
      </main>

      {/* Spotify-style Floating Bottom Navigation Bar */}
      <BottomNav
        currentView={currentView}
        onViewChange={setCurrentView}
        canInstallPwa={Boolean(deferredPrompt)}
        isPwaInstalled={isPwaInstalled}
        onInstallPwa={handleInstallPwa}
      />

      {/* Modals & Slide-over Drawers */}
      <NotificationDrawer
        isOpen={isNotificationDrawerOpen}
        onClose={() => setIsNotificationDrawerOpen(false)}
        notifications={notifications}
        onMarkAllAsRead={handleMarkAllNotificationsRead}
      />

      <EditActivityModal
        isOpen={isEditActivityOpen}
        onClose={() => setIsEditActivityOpen(false)}
        activity={upcomingActivity}
        onSave={(updated) => {
          setUpcomingActivity(updated);
          showToast('Upcoming activity updated!');
        }}
      />

      <QuickButtonsModal
        isOpen={isQuickButtonsOpen}
        onClose={() => setIsQuickButtonsOpen(false)}
        buttons={quickButtons}
        onSave={(updated) => {
          setQuickButtons(updated);
          showToast('Quick action buttons updated!');
        }}
      />

      <AddMealModal
        isOpen={isAddMealOpen}
        onClose={() => setIsAddMealOpen(false)}
        onAddMeal={handleAddMeal}
        existingMealsCount={meals.length}
      />

      <PwaInstallModal
        isOpen={isPwaModalOpen}
        onClose={() => setIsPwaModalOpen(false)}
        onInstallNative={handleInstallPwa}
        canInstallNative={Boolean(deferredPrompt)}
        isPwaInstalled={isPwaInstalled}
      />
    </div>
  );
}
