// Achievement definitions used across the app
export const ACHIEVEMENTS = [
  {
    id: 'first_habit',
    name: 'Новичок',
    desc: 'Создай первую привычку',
    icon: '🌱',
    xp: 50,
    check: (d) => d.habitsCount >= 1,
  },
  {
    id: 'first_task',
    name: 'Деятель',
    desc: 'Создай первую задачу',
    icon: '📋',
    xp: 50,
    check: (d) => d.tasksCount >= 1,
  },
  {
    id: 'first_complete',
    name: 'Первая кровь',
    desc: 'Отметь привычку выполненной',
    icon: '⚔️',
    xp: 75,
    check: (d) => d.completionsCount > 0,
  },
  {
    id: 'streak_3',
    name: 'На разогреве',
    desc: 'Стрик 3 дня подряд',
    icon: '🔥',
    xp: 150,
    check: (d) => d.bestStreak >= 3,
  },
  {
    id: 'streak_7',
    name: 'Неделя силы',
    desc: 'Стрик 7 дней подряд',
    icon: '💪',
    xp: 300,
    check: (d) => d.bestStreak >= 7,
  },
  {
    id: 'streak_14',
    name: 'Двухнедельный марафон',
    desc: 'Стрик 14 дней',
    icon: '🏃',
    xp: 500,
    check: (d) => d.bestStreak >= 14,
  },
  {
    id: 'streak_30',
    name: 'Железная воля',
    desc: 'Стрик 30 дней подряд',
    icon: '🛡️',
    xp: 1000,
    check: (d) => d.bestStreak >= 30,
  },
  {
    id: 'five_habits',
    name: 'Мультитаскер',
    desc: '5 активных привычек',
    icon: '🎯',
    xp: 200,
    check: (d) => d.habitsCount >= 5,
  },
  {
    id: 'task_done',
    name: 'Задача решена',
    desc: 'Заверши первую задачу',
    icon: '✅',
    xp: 100,
    check: (d) => d.tasksDoneCount >= 1,
  },
  {
    id: 'ten_tasks',
    name: 'Машина',
    desc: 'Заверши 10 задач',
    icon: '⚡',
    xp: 400,
    check: (d) => d.tasksDoneCount >= 10,
  },
  {
    id: 'level_5',
    name: 'Подмастерье',
    desc: 'Достигни 5 уровня',
    icon: '⭐',
    xp: 250,
    check: (d) => d.level >= 5,
  },
  {
    id: 'level_10',
    name: 'Мастер',
    desc: 'Достигни 10 уровня',
    icon: '👑',
    xp: 500,
    check: (d) => d.level >= 10,
  },
]

// XP / Level helpers
export const getLevel = (xp) => Math.floor(xp / 200) + 1
export const getXpForLevel = (level) => (level - 1) * 200
export const getXpProgress = (xp) => {
  const level = getLevel(xp)
  const current = getXpForLevel(level)
  const next = getXpForLevel(level + 1)
  return (xp - current) / (next - current)
}

// Title based on level
export const getTitle = (level) => {
  const titles = [
    'Новичок', 'Послушник', 'Ученик', 'Путник', 'Воин',
    'Рыцарь', 'Чемпион', 'Мастер', 'Грандмастер', 'Легенда',
  ]
  return titles[Math.min(Math.floor((level - 1) / 2), titles.length - 1)]
}
