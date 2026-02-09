// Date helpers
export const todayStr = () => new Date().toISOString().slice(0, 10)

export const dateStr = (d) => d.toISOString().slice(0, 10)

export const daysAgo = (n) => {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return dateStr(d)
}

// Calculate streak for a habit given its completions (array of date strings)
export function getStreak(completionDates) {
  if (!completionDates || completionDates.length === 0) return 0

  const sorted = [...completionDates].sort((a, b) => b.localeCompare(a))
  const today = todayStr()
  const yesterday = daysAgo(1)

  // Check if most recent completion is today or yesterday
  if (sorted[0] !== today && sorted[0] !== yesterday) return 0

  let streak = 1
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1])
    const curr = new Date(sorted[i])
    const diff = (prev - curr) / (1000 * 60 * 60 * 24)
    if (diff === 1) {
      streak++
    } else {
      break
    }
  }
  return streak
}
