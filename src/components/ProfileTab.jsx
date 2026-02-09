import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getLevel, getXpProgress, getXpForLevel, getTitle } from '../lib/achievements'
import { ACHIEVEMENTS } from '../lib/achievements'

export default function ProfileTab({ habitsCount, completionsCount, tasksDoneCount, bestStreak, unlockedCount }) {
  const { profile, updateProfile, signOut } = useAuth()
  const [editingName, setEditingName] = useState(false)
  const [nameInput, setNameInput] = useState(profile?.username || 'Герой')

  if (!profile) return null

  const level = getLevel(profile.xp)
  const progress = getXpProgress(profile.xp)
  const nextLevelXp = getXpForLevel(level + 1)
  const title = getTitle(level)

  const saveName = async () => {
    const name = nameInput.trim() || 'Герой'
    await updateProfile({ username: name })
    setEditingName(false)
  }

  return (
    <div style={{ maxWidth: 400, margin: '0 auto' }}>
      {/* Avatar area */}
      <div style={{
        textAlign: 'center', marginBottom: 24, padding: 24,
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.12), rgba(139, 92, 246, 0.08))',
        borderRadius: 20, border: '1px solid rgba(99, 102, 241, 0.2)',
      }}>
        <div style={{
          width: 72, height: 72, borderRadius: 20,
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 32, boxShadow: '0 8px 30px rgba(99, 102, 241, 0.3)',
        }}>
          {level < 5 ? '🗡️' : level < 10 ? '⚔️' : '👑'}
        </div>

        {editingName ? (
          <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 6 }}>
            <input
              value={nameInput}
              onChange={e => setNameInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && saveName()}
              style={{
                padding: '6px 12px', borderRadius: 8,
                border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.2)',
                color: '#e2e8f0', fontSize: 16, fontFamily: "'Outfit', sans-serif",
                textAlign: 'center', width: 160, outline: 'none',
              }}
              autoFocus
            />
            <button onClick={saveName} style={{
              padding: '6px 12px', borderRadius: 8, border: 'none',
              background: '#22c55e', color: '#fff', cursor: 'pointer',
              fontWeight: 700, fontFamily: "'Outfit', sans-serif",
            }}>✓</button>
          </div>
        ) : (
          <div
            onClick={() => { setEditingName(true); setNameInput(profile.username) }}
            style={{ fontSize: 22, fontWeight: 800, color: '#e2e8f0', cursor: 'pointer', marginBottom: 4 }}
          >{profile.username}</div>
        )}

        <div style={{ fontSize: 13, color: '#a78bfa', fontWeight: 600 }}>
          {title} — Уровень {level}
        </div>

        {/* XP bar */}
        <div style={{
          marginTop: 14, height: 10, borderRadius: 5,
          background: 'rgba(255,255,255,0.1)', overflow: 'hidden',
        }}>
          <div style={{
            width: `${progress * 100}%`, height: '100%',
            background: 'linear-gradient(90deg, #6366f1, #a78bfa)',
            borderRadius: 5, transition: 'width 0.5s ease',
          }} />
        </div>
        <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 6 }}>
          {profile.xp} / {nextLevelXp} XP
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
        {[
          { label: 'Привычек выполнено', value: completionsCount, icon: '✅' },
          { label: 'Задач закрыто', value: tasksDoneCount, icon: '📋' },
          { label: 'Лучший стрик', value: `${bestStreak} дн.`, icon: '🔥' },
          { label: 'Ачивок открыто', value: `${unlockedCount}/${ACHIEVEMENTS.length}`, icon: '🏆' },
        ].map(stat => (
          <div key={stat.label} style={{
            background: 'rgba(255,255,255,0.04)', borderRadius: 14, padding: '14px 16px',
            border: '1px solid rgba(255,255,255,0.06)', textAlign: 'center',
          }}>
            <div style={{ fontSize: 22, marginBottom: 4 }}>{stat.icon}</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#e2e8f0' }}>{stat.value}</div>
            <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Sign out */}
      <button onClick={signOut} style={{
        width: '100%', padding: '12px 0', borderRadius: 12,
        border: '1px solid rgba(239, 68, 68, 0.3)', background: 'rgba(239, 68, 68, 0.08)',
        color: '#f87171', fontWeight: 600, fontSize: 14, cursor: 'pointer',
        fontFamily: "'Outfit', sans-serif",
      }}>
        Выйти из аккаунта
      </button>
    </div>
  )
}
