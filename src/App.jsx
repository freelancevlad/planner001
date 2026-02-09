import { useState, useEffect } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import { useHabits, useTasks, useAchievements } from './hooks/useData'
import { getLevel, getXpProgress } from './lib/achievements'
import { Toast, useToast } from './components/Toast'
import AuthPage from './pages/AuthPage'
import HabitsTab from './components/HabitsTab'
import KanbanTab from './components/KanbanTab'
import AchievementsTab from './components/AchievementsTab'
import ProfileTab from './components/ProfileTab'

const TABS = ['habits', 'board', 'achievements', 'profile']
const TAB_ICONS = { habits: '🎯', board: '📋', achievements: '🏆', profile: '👤' }
const TAB_NAMES = { habits: 'Привычки', board: 'Доска', achievements: 'Ачивки', profile: 'Профиль' }

function Dashboard() {
  const { profile, refreshProfile } = useAuth()
  const habitsData = useHabits()
  const tasksData = useTasks()
  const achievementsData = useAchievements()
  const { toast, showToast } = useToast()
  const [activeTab, setActiveTab] = useState('habits')

  // Check achievements when data changes
  useEffect(() => {
    if (!profile || habitsData.loading || tasksData.loading || achievementsData.loading) return

    const stats = {
      habitsCount: habitsData.habits.length,
      tasksCount: tasksData.tasks.length,
      completionsCount: Object.values(habitsData.completions).flat().length,
      bestStreak: habitsData.getBestStreak(),
      tasksDoneCount: tasksData.tasks.filter(t => t.column_id === 'done').length,
      level: getLevel(profile.xp),
    }

    achievementsData.checkAndUnlock(stats).then(newlyUnlocked => {
      newlyUnlocked.forEach(ach => {
        showToast(`🏆 Ачивка: ${ach.name}! +${ach.xp} XP`)
      })
      if (newlyUnlocked.length > 0) refreshProfile()
    })
  }, [
    habitsData.habits.length,
    tasksData.tasks.length,
    Object.keys(habitsData.completions).length,
    profile?.xp,
  ])

  if (!profile) return null

  const level = getLevel(profile.xp)
  const progress = getXpProgress(profile.xp)

  // Wrap handlers to refresh profile after XP changes
  const wrappedHabitToggle = async (habitId) => {
    const result = await habitsData.toggleCompletion(habitId)
    await refreshProfile()
    return result
  }
  const wrappedHabitAdd = async (name, emoji) => {
    const result = await habitsData.addHabit(name, emoji)
    await refreshProfile()
    return result
  }
  const wrappedTaskAdd = async (name, priority) => {
    const result = await tasksData.addTask(name, priority)
    await refreshProfile()
    return result
  }
  const wrappedTaskMove = async (taskId, col) => {
    const result = await tasksData.moveTask(taskId, col)
    await refreshProfile()
    return result
  }

  return (
    <div style={{
      minHeight: '100vh', background: '#0c0f1a', color: '#e2e8f0',
      fontFamily: "'Outfit', sans-serif", maxWidth: 640, margin: '0 auto',
      position: 'relative', paddingBottom: 80,
    }}>
      <Toast message={toast.message} visible={toast.visible} />

      {/* Header */}
      <div style={{
        padding: '20px 20px 14px',
        background: 'linear-gradient(180deg, rgba(99, 102, 241, 0.08), transparent)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: '-0.02em' }}>⚔️ Quest Board</div>
            <div style={{ fontSize: 12, color: '#64748b', fontWeight: 600 }}>
              Уровень {level} • {profile.xp} XP
            </div>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: 10,
          }}>
            <span style={{ fontSize: 13, fontWeight: 700 }}>{profile.username}</span>
            <div style={{
              width: 30, height: 30, borderRadius: 8,
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
            }}>
              {level < 5 ? '🗡️' : level < 10 ? '⚔️' : '👑'}
            </div>
          </div>
        </div>
        {/* XP bar */}
        <div style={{ height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
          <div style={{
            width: `${progress * 100}%`, height: '100%',
            background: 'linear-gradient(90deg, #f59e0b, #f97316)',
            borderRadius: 2, transition: 'width 0.5s ease',
          }} />
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '10px 16px 20px' }}>
        {activeTab === 'habits' && (
          <HabitsTab
            habits={habitsData.habits}
            completions={habitsData.completions}
            onAdd={wrappedHabitAdd}
            onDelete={habitsData.deleteHabit}
            onToggle={wrappedHabitToggle}
            getStreak={habitsData.getHabitStreak}
            isCompletedToday={habitsData.isCompletedToday}
            showToast={showToast}
          />
        )}
        {activeTab === 'board' && (
          <KanbanTab
            tasks={tasksData.tasks}
            onAdd={wrappedTaskAdd}
            onMove={wrappedTaskMove}
            onDelete={tasksData.deleteTask}
            showToast={showToast}
          />
        )}
        {activeTab === 'achievements' && (
          <AchievementsTab unlocked={achievementsData.unlocked} />
        )}
        {activeTab === 'profile' && (
          <ProfileTab
            habitsCount={habitsData.habits.length}
            completionsCount={Object.values(habitsData.completions).flat().length}
            tasksDoneCount={tasksData.tasks.filter(t => t.column_id === 'done').length}
            bestStreak={habitsData.getBestStreak()}
            unlockedCount={achievementsData.unlocked.length}
          />
        )}
      </div>

      {/* Bottom nav */}
      <div style={{
        position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
        width: '100%', maxWidth: 640, background: 'rgba(12, 15, 26, 0.95)',
        backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', justifyContent: 'space-around', padding: '8px 0 12px', zIndex: 100,
      }}>
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
              padding: '4px 12px', opacity: activeTab === tab ? 1 : 0.4, transition: 'opacity 0.2s',
            }}
          >
            <span style={{ fontSize: 20 }}>{TAB_ICONS[tab]}</span>
            <span style={{
              fontSize: 10, fontWeight: 700,
              color: activeTab === tab ? '#f59e0b' : '#64748b',
              fontFamily: "'Outfit', sans-serif",
            }}>{TAB_NAMES[tab]}</span>
            {activeTab === tab && (
              <div style={{
                width: 4, height: 4, borderRadius: 2, background: '#f59e0b', marginTop: 1,
              }} />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: '#0c0f1a', color: '#64748b', fontFamily: "'Outfit', sans-serif",
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>⚔️</div>
          <div>Загрузка...</div>
        </div>
      </div>
    )
  }

  return user ? <Dashboard /> : <AuthPage />
}
