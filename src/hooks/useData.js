import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { todayStr, daysAgo, getStreak } from '../lib/dates'
import { ACHIEVEMENTS } from '../lib/achievements'

// ============================================================
// HABITS HOOK
// ============================================================
export function useHabits() {
  const { user, addXp } = useAuth()
  const [habits, setHabits] = useState([])
  const [completions, setCompletions] = useState({}) // { habitId: [date strings] }
  const [loading, setLoading] = useState(true)

  const fetchHabits = useCallback(async () => {
    if (!user) return
    const { data } = await supabase
      .from('habits')
      .select('*')
      .eq('user_id', user.id)
      .eq('is_active', true)
      .order('created_at', { ascending: true })

    if (data) setHabits(data)
  }, [user])

  const fetchCompletions = useCallback(async () => {
    if (!user) return
    // Fetch last 60 days of completions
    const since = daysAgo(60)
    const { data } = await supabase
      .from('habit_completions')
      .select('habit_id, completed_date')
      .eq('user_id', user.id)
      .gte('completed_date', since)

    if (data) {
      const map = {}
      data.forEach(c => {
        if (!map[c.habit_id]) map[c.habit_id] = []
        map[c.habit_id].push(c.completed_date)
      })
      setCompletions(map)
    }
  }, [user])

  useEffect(() => {
    if (user) {
      Promise.all([fetchHabits(), fetchCompletions()]).then(() => setLoading(false))
    }
  }, [user, fetchHabits, fetchCompletions])

  const addHabit = async (name, emoji) => {
    if (!user) return
    const { data, error } = await supabase
      .from('habits')
      .insert({ user_id: user.id, name, emoji })
      .select()
      .single()

    if (data) {
      setHabits(prev => [...prev, data])
      await addXp(25)
    }
    return { data, error }
  }

  const deleteHabit = async (habitId) => {
    await supabase.from('habits').update({ is_active: false }).eq('id', habitId)
    setHabits(prev => prev.filter(h => h.id !== habitId))
  }

  const toggleCompletion = async (habitId) => {
    if (!user) return
    const today = todayStr()
    const habitCompletions = completions[habitId] || []
    const isCompleted = habitCompletions.includes(today)

    if (isCompleted) {
      // Remove completion
      await supabase
        .from('habit_completions')
        .delete()
        .eq('habit_id', habitId)
        .eq('completed_date', today)

      setCompletions(prev => ({
        ...prev,
        [habitId]: (prev[habitId] || []).filter(d => d !== today),
      }))
      await addXp(-15)
      return { added: false }
    } else {
      // Add completion
      await supabase
        .from('habit_completions')
        .insert({ habit_id: habitId, user_id: user.id, completed_date: today })

      setCompletions(prev => ({
        ...prev,
        [habitId]: [...(prev[habitId] || []), today],
      }))
      await addXp(15)
      return { added: true }
    }
  }

  const getHabitStreak = (habitId) => {
    return getStreak(completions[habitId] || [])
  }

  const isCompletedToday = (habitId) => {
    return (completions[habitId] || []).includes(todayStr())
  }

  const getBestStreak = () => {
    return habits.reduce((max, h) => Math.max(max, getHabitStreak(h.id)), 0)
  }

  return {
    habits,
    completions,
    loading,
    addHabit,
    deleteHabit,
    toggleCompletion,
    getHabitStreak,
    isCompletedToday,
    getBestStreak,
    refresh: () => Promise.all([fetchHabits(), fetchCompletions()]),
  }
}

// ============================================================
// TASKS HOOK
// ============================================================
export function useTasks() {
  const { user, addXp } = useAuth()
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchTasks = useCallback(async () => {
    if (!user) return
    const { data } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', user.id)
      .order('sort_order', { ascending: true })

    if (data) setTasks(data)
    setLoading(false)
  }, [user])

  useEffect(() => {
    if (user) fetchTasks()
  }, [user, fetchTasks])

  const addTask = async (name, priority = 'mid') => {
    if (!user) return
    const { data, error } = await supabase
      .from('tasks')
      .insert({ user_id: user.id, name, priority, column_id: 'todo' })
      .select()
      .single()

    if (data) {
      setTasks(prev => [...prev, data])
      await addXp(10)
    }
    return { data, error }
  }

  const moveTask = async (taskId, newColumn) => {
    const task = tasks.find(t => t.id === taskId)
    if (!task) return

    const wasNotDone = task.column_id !== 'done'
    const nowDone = newColumn === 'done'
    const updates = {
      column_id: newColumn,
      completed_at: nowDone ? new Date().toISOString() : null,
    }

    const { error } = await supabase
      .from('tasks')
      .update(updates)
      .eq('id', taskId)

    if (!error) {
      setTasks(prev => prev.map(t => t.id === taskId ? { ...t, ...updates } : t))
      if (wasNotDone && nowDone) {
        await addXp(30)
        return { completed: true }
      }
    }
    return { completed: false }
  }

  const deleteTask = async (taskId) => {
    await supabase.from('tasks').delete().eq('id', taskId)
    setTasks(prev => prev.filter(t => t.id !== taskId))
  }

  return {
    tasks,
    loading,
    addTask,
    moveTask,
    deleteTask,
    refresh: fetchTasks,
  }
}

// ============================================================
// ACHIEVEMENTS HOOK
// ============================================================
export function useAchievements() {
  const { user, addXp, profile } = useAuth()
  const [unlocked, setUnlocked] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchAchievements = useCallback(async () => {
    if (!user) return
    const { data } = await supabase
      .from('user_achievements')
      .select('achievement_id')
      .eq('user_id', user.id)

    if (data) setUnlocked(data.map(a => a.achievement_id))
    setLoading(false)
  }, [user])

  useEffect(() => {
    if (user) fetchAchievements()
  }, [user, fetchAchievements])

  const checkAndUnlock = async (stats) => {
    if (!user) return []
    const newlyUnlocked = []

    for (const ach of ACHIEVEMENTS) {
      if (!unlocked.includes(ach.id) && ach.check(stats)) {
        const { error } = await supabase
          .from('user_achievements')
          .insert({ user_id: user.id, achievement_id: ach.id })

        if (!error) {
          newlyUnlocked.push(ach)
          await addXp(ach.xp)
        }
      }
    }

    if (newlyUnlocked.length > 0) {
      setUnlocked(prev => [...prev, ...newlyUnlocked.map(a => a.id)])
    }
    return newlyUnlocked
  }

  return {
    unlocked,
    loading,
    checkAndUnlock,
    refresh: fetchAchievements,
  }
}
