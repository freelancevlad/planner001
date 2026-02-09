import { useState } from 'react'
import { todayStr, daysAgo } from '../lib/dates'

const EMOJIS = ['💧', '🏋️', '📖', '🧘', '💤', '🍎', '✍️', '🎸', '🚶', '💊']

export default function HabitsTab({ habits, completions, onAdd, onDelete, onToggle, getStreak, isCompletedToday, showToast }) {
  const [newHabit, setNewHabit] = useState('')
  const [selectedEmoji, setSelectedEmoji] = useState('💧')

  const handleAdd = async () => {
    if (!newHabit.trim()) return
    const result = await onAdd(newHabit.trim(), selectedEmoji)
    if (result?.data) {
      setNewHabit('')
      showToast('+25 XP — Новая привычка!')
    }
  }

  const handleToggle = async (habitId) => {
    const result = await onToggle(habitId)
    if (result?.added) {
      showToast('+15 XP — Так держать! 🔥')
    }
  }

  const last7 = Array.from({ length: 7 }, (_, i) => daysAgo(6 - i))

  return (
    <div style={{ padding: '0 4px' }}>
      {/* Emoji picker + input */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', width: '100%', marginBottom: 4 }}>
          {EMOJIS.map(e => (
            <button key={e} onClick={() => setSelectedEmoji(e)} style={{
              width: 34, height: 34, borderRadius: 8,
              border: selectedEmoji === e ? '2px solid #f59e0b' : '2px solid transparent',
              background: selectedEmoji === e ? 'rgba(245, 158, 11, 0.15)' : 'rgba(255,255,255,0.05)',
              fontSize: 16, cursor: 'pointer', transition: 'all 0.2s',
            }}>{e}</button>
          ))}
        </div>
        <input
          value={newHabit}
          onChange={e => setNewHabit(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          placeholder="Новая привычка..."
          style={{
            flex: 1, minWidth: 150, padding: '10px 14px', borderRadius: 10,
            border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.06)',
            color: '#e2e8f0', fontSize: 14, fontFamily: "'Outfit', sans-serif", outline: 'none',
          }}
        />
        <button onClick={handleAdd} style={{
          padding: '10px 18px', borderRadius: 10, border: 'none',
          background: 'linear-gradient(135deg, #f59e0b, #f97316)',
          color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer',
          fontFamily: "'Outfit', sans-serif", whiteSpace: 'nowrap',
        }}>+ Добавить</button>
      </div>

      {habits.length === 0 && (
        <div style={{ textAlign: 'center', color: '#64748b', padding: 40, fontSize: 14 }}>
          Пока нет привычек. Добавь первую! 🌱
        </div>
      )}

      {habits.map(habit => {
        const streak = getStreak(habit.id)
        const todayDone = isCompletedToday(habit.id)
        const habitCompletions = completions[habit.id] || []

        return (
          <div key={habit.id} style={{
            background: todayDone
              ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.12), rgba(34, 197, 94, 0.05))'
              : 'rgba(255,255,255,0.04)',
            borderRadius: 14, padding: '14px 16px', marginBottom: 10,
            border: todayDone ? '1px solid rgba(34, 197, 94, 0.3)' : '1px solid rgba(255,255,255,0.06)',
            transition: 'all 0.3s',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <button onClick={() => handleToggle(habit.id)} style={{
                width: 40, height: 40, borderRadius: 12,
                border: todayDone ? '2px solid #22c55e' : '2px solid rgba(255,255,255,0.15)',
                background: todayDone ? 'rgba(34, 197, 94, 0.2)' : 'transparent',
                fontSize: 20, cursor: 'pointer', transition: 'all 0.3s',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {todayDone ? '✓' : habit.emoji}
              </button>
              <div style={{ flex: 1 }}>
                <div style={{
                  fontWeight: 600, color: todayDone ? '#22c55e' : '#e2e8f0', fontSize: 15,
                }}>{habit.name}</div>
                {streak > 0 && (
                  <div style={{ fontSize: 12, color: '#f59e0b', fontWeight: 600, marginTop: 2 }}>
                    🔥 {streak} {streak === 1 ? 'день' : streak < 5 ? 'дня' : 'дней'} подряд
                  </div>
                )}
              </div>
              <button onClick={() => onDelete(habit.id)} style={{
                background: 'none', border: 'none', color: '#475569',
                cursor: 'pointer', fontSize: 16, padding: 4, opacity: 0.5,
              }}>✕</button>
            </div>
            {/* Mini heatmap */}
            <div style={{ display: 'flex', gap: 3, marginLeft: 50 }}>
              {last7.map(day => {
                const done = habitCompletions.includes(day)
                const isToday = day === todayStr()
                return (
                  <div key={day} style={{
                    width: 24, height: 24, borderRadius: 6,
                    background: done ? '#22c55e' : 'rgba(255,255,255,0.06)',
                    border: isToday ? '2px solid rgba(245, 158, 11, 0.5)' : '1px solid rgba(255,255,255,0.04)',
                    fontSize: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: done ? '#fff' : '#475569', fontWeight: 600,
                  }}>
                    {new Date(day + 'T12:00:00').getDate()}
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
