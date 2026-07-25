import { MealItem, ActivityLog, UpcomingActivity, QuickButton, NotificationItem } from '../types';

export const INITIAL_MEALS: MealItem[] = [
  {
    id: 'meal-1',
    title: 'Meal 1',
    dishName: 'Chicken Rice & Steamed Veggies',
    calories: 1110,
    protein: 82,
    carbs: 110,
    fat: 28,
    time: '08:30 AM',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    ingredients: [
      { name: 'Organic Chicken Breast', amount: '350g', calories: 575 },
      { name: 'Jasmine Rice (Cooked)', amount: '300g', calories: 390 },
      { name: 'Extra Virgin Olive Oil', amount: '12ml', calories: 105 },
      { name: 'Steamed Broccoli & Carrots', amount: '150g', calories: 40 },
    ],
    notes: 'Pre-workout heavy meal with balanced macros and high protein.',
  },
  {
    id: 'meal-2',
    title: 'Meal 2',
    dishName: 'Salmon Quinoa Bowl & Avocado',
    calories: 1443,
    protein: 95,
    carbs: 125,
    fat: 52,
    time: '01:15 PM',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    ingredients: [
      { name: 'Atlantic Salmon Fillet', amount: '320g', calories: 665 },
      { name: 'Tri-color Quinoa', amount: '250g', calories: 300 },
      { name: 'Hass Avocado', amount: '1 whole', calories: 240 },
      { name: 'Sesame Ginger Dressing', amount: '30ml', calories: 150 },
      { name: 'Edamame & Microgreens', amount: '100g', calories: 88 },
    ],
    notes: 'Post-training recovery feast rich in Omega-3 fatty acids.',
  },
  {
    id: 'meal-3',
    title: 'Meal 3',
    dishName: 'Protein Smoothie & Poached Eggs',
    calories: 922,
    protein: 68,
    carbs: 85,
    fat: 31,
    time: '07:00 PM',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    ingredients: [
      { name: 'Whey Isolate Protein', amount: '2 scoops (60g)', calories: 240 },
      { name: 'Almond Butter', amount: '32g', calories: 190 },
      { name: 'Whole Pasture Eggs (Poached)', amount: '3 eggs', calories: 215 },
      { name: 'Organic Banana & Berry Mix', amount: '200g', calories: 180 },
      { name: 'Unsweetened Almond Milk', amount: '350ml', calories: 97 },
    ],
    notes: 'Light evening meal optimized for muscle synthesis during sleep.',
  }
];

export const INITIAL_UPCOMING_ACTIVITY: UpcomingActivity = {
  name: 'Evening High-Intensity Mobility & Sprint',
  sprite: '⚡🏃‍♂️',
  category: 'Fitness',
  scheduledTime: '06:30 PM Today',
  countdownMinutes: 55,
  location: 'Main Track Field',
  description: '45-min interval sprints followed by 10-min lower body mobility routine.'
};

export const INITIAL_QUICK_BUTTONS: QuickButton[] = [
  {
    id: 'qb-1',
    label: '+500ml Water',
    icon: '💧',
    actionType: 'toggle_feature',
    actionPayload: 'Hydration logged (+500ml)'
  },
  {
    id: 'qb-2',
    label: 'Log Workout',
    icon: '🏋️',
    actionType: 'open_view',
    actionPayload: 'calendar'
  },
  {
    id: 'qb-3',
    label: 'Snap Meal',
    icon: '🥗',
    actionType: 'open_view',
    actionPayload: 'meals'
  },
  {
    id: 'qb-4',
    label: '25m Focus',
    icon: '⏱️',
    actionType: 'start_timer',
    actionPayload: '1500' // 25 min in seconds
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Macro Target 92% Achieved',
    message: 'You are on track to hit today\'s 3,475 Kcal target. Remaining: 88g protein for maximum recovery.',
    timestamp: '10 mins ago',
    unread: true,
    type: 'insight'
  },
  {
    id: 'notif-2',
    title: 'Upcoming Sprint Session',
    message: 'Your mobility & sprint workout starts in 55 minutes. Remember to hydrate!',
    timestamp: '25 mins ago',
    unread: false,
    type: 'reminder'
  }
];

// Generate 28 days (4 weeks) of activity calendar logs
export const generateInitialCalendarLogs = (): ActivityLog[] => {
  const logs: ActivityLog[] = [];
  const today = new Date();
  
  const activitiesList = [
    { name: 'Heavy Squat & Core', cat: 'fitness', intensity: 4 },
    { name: 'Zone 2 Cardio Run', cat: 'fitness', intensity: 3 },
    { name: 'Deep Focus Coding', cat: 'focus', intensity: 4 },
    { name: 'Mindfulness & Sauna', cat: 'rest', intensity: 2 },
    { name: 'Macro Planning & Meal Prep', cat: 'nutrition', intensity: 2 },
    { name: 'Mobility & Stretching', cat: 'mindfulness', intensity: 1 },
    { name: 'HIIT Sprints', cat: 'fitness', intensity: 4 },
  ] as const;

  for (let i = 27; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    
    // Seed consistent activity entries
    const item = activitiesList[i % activitiesList.length];
    const isCompleted = i !== 0; // today is ongoing

    logs.push({
      id: `act-${dateStr}`,
      date: dateStr,
      name: item.name,
      category: item.cat,
      durationMinutes: 45 + (i * 5) % 45,
      intensity: item.intensity as 1|2|3|4,
      completed: isCompleted,
      timeSlot: `${14 + (i % 5)}:00`
    });
  }

  return logs;
};
