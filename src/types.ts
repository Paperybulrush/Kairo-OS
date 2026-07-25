export type ViewMode = 'dashboard' | 'calendar' | 'timer' | 'meals';

export interface Ingredient {
  name: string;
  amount: string;
  calories: number;
}

export interface MealItem {
  id: string;
  title: string; // e.g. "Meal 1"
  dishName: string; // e.g. "Chicken Rice & Roasted Vegetables"
  calories: number; // e.g. 1110
  protein: number; // in grams
  carbs: number; // in grams
  fat: number; // in grams
  time: string; // e.g. "08:30 AM"
  image: string; // Image URL
  ingredients: Ingredient[];
  notes?: string;
}

export interface ActivityLog {
  id: string;
  date: string; // YYYY-MM-DD
  name: string;
  category: 'fitness' | 'focus' | 'nutrition' | 'rest' | 'mindfulness';
  durationMinutes: number;
  intensity: 1 | 2 | 3 | 4; // for heatmaps
  completed: boolean;
  timeSlot?: string;
}

export type TimerMode = 'timer' | 'stopwatch' | 'alarm';

export interface TimerState {
  mode: TimerMode;
  isRunning: boolean;
  remainingSeconds: number;
  totalSeconds: number;
  stopwatchSeconds: number;
  laps: number[];
  alarmTime: string; // HH:MM
  alarmEnabled: boolean;
}

export interface UpcomingActivity {
  name: string;
  sprite: string; // emoji or icon identifier
  category: string;
  scheduledTime: string;
  countdownMinutes: number;
  location?: string;
  description?: string;
}

export interface QuickButton {
  id: string;
  label: string;
  icon: string;
  actionType: 'start_timer' | 'log_meal' | 'log_activity' | 'open_view' | 'toggle_feature';
  actionPayload?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  unread: boolean;
  type: 'insight' | 'reminder' | 'achievement';
}

export interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  category: 'Meal' | 'Activity' | 'Timer' | 'Shortcut' | 'Command';
  action: () => void;
}
