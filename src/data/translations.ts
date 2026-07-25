export type Language = 'en' | 'ko';

export const translations = {
  en: {
    // App Brand & Header
    brandName: 'KAIROS',
    dashboard: 'Dashboard',
    activity: 'Activity',
    timer: 'Timer',
    meals: 'Meals',
    searchPlaceholder: 'Search meals, activities, timers...',
    searchResultsFor: 'RESULTS FOR',
    found: 'FOUND',
    noResults: 'No matching meals, activities, or timer settings found.',
    shortcut: 'Shortcut',
    command: 'Command',
    alerts: 'Alerts',
    openNotifications: 'Open KAIROS Notification Center',

    // Dashboard View
    activityCalendar: 'Activity Calendar',
    dayStreak: 'Day Streak',
    dayLogsRecorded: '28-day activity logs recorded',
    viewFullCalendar: 'View full calendar',
    
    mealTracking: 'Meal Tracking',
    totalDailyEnergy: 'TOTAL DAILY ENERGY',
    kcal: 'Kcal',
    macroDetails: 'Macro details & ingredients',
    viewAllMeals: 'View all meals',

    timerClock: 'Timer / Clock',
    start: 'Start',
    pause: 'Pause',
    reset: 'Reset',
    lap: 'Lap',
    mode: 'Mode',

    notificationCenterTitle: 'KAIROS Notification Center',
    notificationSubtext: 'Macro targets 92% achieved • Upcoming Sprint in 55 mins',
    open: 'Open',
    newBadge: 'NEW',

    upcomingActivityTitle: 'UPCOMING ACTIVITY!',
    edit: 'edit',
    countdown: 'COUNTDOWN',
    customizableQuickButtons: 'Customizable Quick Buttons',
    customize: 'Customize',

    // Calendar View
    activityCalendarHeader: 'Activity & Fitness Heatmap',
    logActivity: '+ Log Activity',
    completedStats: 'Completed',
    totalDuration: 'Total Duration',
    hrs: 'hrs',
    avgIntensity: 'Avg Intensity',
    calendarMonth: 'JULY 2026',
    filterCategory: 'Filter Category',
    allCategories: 'All Categories',
    fitness: 'Fitness',
    focus: 'Focus',
    nutrition: 'Nutrition',
    rest: 'Rest',
    mindfulness: 'Mindfulness',
    recentActivityLogs: 'Recent Activity Logs',
    clickToToggle: 'Click to toggle completion status',
    completed: 'Completed',
    pending: 'Pending',

    // Timer View
    timerStopwatchAlarm: 'Timer / Stopwatch / Alarm',
    stopwatch: 'Stopwatch',
    alarm: 'Alarm',
    minutesTimer: 'Minutes Timer',
    presets: 'Quick Presets',
    alarmTime: 'Alarm Time',
    alarmStatus: 'Alarm Status',
    enabled: 'Enabled',
    disabled: 'Disabled',
    lapsRecorded: 'Laps Recorded',

    // Meal View
    mealPlanner: 'Meal Planner & Macro Logs',
    addCustomMeal: '+ Add Custom Meal',
    target: 'Target',
    protein: 'Protein',
    carbs: 'Carbs',
    fat: 'Fat',
    ingredients: 'Ingredients',
    notes: 'Notes',
    g: 'g',

    // Modals
    cancel: 'Cancel',
    save: 'Save',
    saveMeal: 'Save Meal',
    dishName: 'Dish Name',
    calories: 'Calories (Kcal)',
    mealTitle: 'Meal Identifier (e.g. Meal 1)',
    timeLabel: 'Meal Time (e.g. 08:30 AM)',
    addIngredient: '+ Add Ingredient',
    ingredientName: 'Ingredient name',
    amount: 'Amount (e.g. 150g)',

    editUpcomingActivityModalTitle: 'Edit Upcoming Activity',
    activityName: 'Activity Name',
    category: 'Category',
    scheduledTime: 'Scheduled Time',
    countdownMinutes: 'Countdown Minutes',
    descriptionLabel: 'Description',
    iconSprite: 'Icon / Emoji',
    saveActivity: 'Save Activity',

    customizeQuickButtonsTitle: 'Customize Quick Buttons',
    quickButtonLabel: 'Button Label',
    quickButtonIcon: 'Emoji / Icon',
    quickButtonAction: 'Action Type',
    saveButtons: 'Save Buttons',

    // Notification Drawer
    notificationsHeader: 'KAIROS Notification Center [💬]',
    clearAll: 'Clear All',
    noNotifications: 'No unread notifications at this time.',
    markRead: 'Mark as read',

    // Quick Action button labels
    start10mTimer: '10m Focus Timer',
    logWaterMeal: 'Log 500ml Water',
    viewCalendar: 'View Calendar',
    quickWorkout: 'Log Quick Workout',

    // PWA & Navigation
    installApp: 'Install App',
    appInstalled: 'App Installed',

    // Days of week
    daysShort: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    daysShortKo: ['월', '화', '수', '목', '금', '토', '일'],
  },
  ko: {
    // App Brand & Header
    brandName: 'KAIROS',
    dashboard: '대시보드',
    activity: '활동 기록',
    timer: '타이머',
    meals: '식단 관리',
    searchPlaceholder: '식단, 활동, 타이머 검색...',
    searchResultsFor: '검색 결과:',
    found: '건 발견',
    noResults: '일치하는 식단, 활동, 타이머 설정이 없습니다.',
    shortcut: '바로가기',
    command: '명령어',
    alerts: '알림',
    openNotifications: 'KAIROS 알림 센터 열기',

    // Dashboard View
    activityCalendar: '활동 캘린더',
    dayStreak: '일 연속 달성',
    dayLogsRecorded: '28일간의 활동 기록 저장됨',
    viewFullCalendar: '전체 캘린더 보기',
    
    mealTracking: '식단 tracking',
    totalDailyEnergy: '일일 총 에너지 소비량',
    kcal: 'Kcal',
    macroDetails: '영양소 및 재료 상세',
    viewAllMeals: '모든 식단 보기',

    timerClock: '타이머 / 시계',
    start: '시작',
    pause: '일시정지',
    reset: '초기화',
    lap: '랩 기록',
    mode: '모드',

    notificationCenterTitle: 'KAIROS 알림 센터',
    notificationSubtext: '목표 영양소 92% 달성 • 55분 후 스프린트 시작',
    open: '열기',
    newBadge: '신규',

    upcomingActivityTitle: '다음 예정 활동!',
    edit: '편집',
    countdown: '카운트다운',
    customizableQuickButtons: '사용자 지정 퀵 버튼',
    customize: '설정',

    // Calendar View
    activityCalendarHeader: '활동 & 피트니스 히트맵',
    logActivity: '+ 활동 추가',
    completedStats: '완료됨',
    totalDuration: '총 시간',
    hrs: '시간',
    avgIntensity: '평균 강도',
    calendarMonth: '2026년 7월',
    filterCategory: '카테고리 필터',
    allCategories: '전체 카테고리',
    fitness: '피트니스',
    focus: '집중',
    nutrition: '영양',
    rest: '휴식',
    mindfulness: '마인드풀니스',
    recentActivityLogs: '최근 활동 기록 목록',
    clickToToggle: '클릭하여 완료 상태 변경',
    completed: '완료',
    pending: '진행 중',

    // Timer View
    timerStopwatchAlarm: '타이머 / 스톱워치 / 알람',
    stopwatch: '스톱워치',
    alarm: '알람',
    minutesTimer: '분 타이머',
    presets: '빠른 프리셋',
    alarmTime: '알람 시간',
    alarmStatus: '알람 상태',
    enabled: '활성화',
    disabled: '비활성화',
    lapsRecorded: '랩 기록 목록',

    // Meal View
    mealPlanner: '식단 플래너 & 영양 기록',
    addCustomMeal: '+ 맞춤 식사 추가',
    target: '목표',
    protein: '단백질',
    carbs: '탄수화물',
    fat: '지방',
    ingredients: '재료',
    notes: '메모',
    g: 'g',

    // Modals
    cancel: '취소',
    save: '저장',
    saveMeal: '식사 저장',
    dishName: '요리명',
    calories: '칼로리 (Kcal)',
    mealTitle: '식사 이름 (예: 식사 1)',
    timeLabel: '식사 시간 (예: 오전 08:30)',
    addIngredient: '+ 재료 추가',
    ingredientName: '재료명',
    amount: '양 (예: 150g)',

    editUpcomingActivityModalTitle: '다음 예정 활동 편집',
    activityName: '활동 이름',
    category: '카테고리',
    scheduledTime: '예정 시간',
    countdownMinutes: '카운트다운 (분)',
    descriptionLabel: '설명',
    iconSprite: '아이콘 / 이모지',
    saveActivity: '활동 저장',

    customizeQuickButtonsTitle: '퀵 버튼 맞춤설정',
    quickButtonLabel: '버튼 라벨',
    quickButtonIcon: '이모지 / 아이콘',
    quickButtonAction: '동작 유형',
    saveButtons: '버튼 저장',

    // Notification Drawer
    notificationsHeader: 'KAIROS 알림 센터 [💬]',
    clearAll: '모두 지우기',
    noNotifications: '현재 읽지 않은 알림이 없습니다.',
    markRead: '읽음으로 표시',

    // Quick Action button labels
    start10mTimer: '10분 집중 타이머',
    logWaterMeal: '물 500ml 기록',
    viewCalendar: '캘린더 보기',
    quickWorkout: '운동 기록하기',

    // PWA & Navigation
    installApp: '앱 설치',
    appInstalled: '앱 설치됨',

    // Days of week
    daysShort: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    daysShortKo: ['월', '화', '수', '목', '금', '토', '일'],
  },
};
