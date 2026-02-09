import { ACHIEVEMENTS } from '../lib/achievements'

export default function AchievementsTab({ unlocked }) {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 10 }}>
        {ACHIEVEMENTS.map(ach => {
          const isUnlocked = unlocked.includes(ach.id)
          return (
            <div key={ach.id} style={{
              background: isUnlocked
                ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.12), rgba(249, 115, 22, 0.06))'
                : 'rgba(255,255,255,0.03)',
              borderRadius: 14, padding: '14px 16px',
              border: isUnlocked ? '1px solid rgba(245, 158, 11, 0.3)' : '1px solid rgba(255,255,255,0.06)',
              display: 'flex', alignItems: 'center', gap: 12, transition: 'all 0.3s',
              opacity: isUnlocked ? 1 : 0.5,
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: isUnlocked ? 'rgba(245, 158, 11, 0.15)' : 'rgba(255,255,255,0.05)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, filter: isUnlocked ? 'none' : 'grayscale(1)',
              }}>
                {isUnlocked ? ach.icon : '🔒'}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: isUnlocked ? '#f59e0b' : '#64748b' }}>
                  {ach.name}
                </div>
                <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>{ach.desc}</div>
                <div style={{ fontSize: 11, color: isUnlocked ? '#22c55e' : '#475569', fontWeight: 600, marginTop: 3 }}>
                  +{ach.xp} XP
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
