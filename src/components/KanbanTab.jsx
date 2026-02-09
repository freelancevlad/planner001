import { useState } from 'react'

const COLUMNS = [
  { id: 'todo', name: '📥 To Do', color: '#6366f1' },
  { id: 'progress', name: '⚡ В работе', color: '#f59e0b' },
  { id: 'done', name: '✅ Готово', color: '#22c55e' },
]

const PRIORITIES = [
  { id: 'low', name: 'Низкий', color: '#64748b' },
  { id: 'mid', name: 'Средний', color: '#f59e0b' },
  { id: 'high', name: 'Высокий', color: '#ef4444' },
]

export default function KanbanTab({ tasks, onAdd, onMove, onDelete, showToast }) {
  const [newTask, setNewTask] = useState('')
  const [newPriority, setNewPriority] = useState('mid')
  const [draggedTask, setDraggedTask] = useState(null)

  const handleAdd = async () => {
    if (!newTask.trim()) return
    const result = await onAdd(newTask.trim(), newPriority)
    if (result?.data) {
      setNewTask('')
      showToast('+10 XP — Задача создана!')
    }
  }

  const handleMove = async (taskId, newColumn) => {
    const result = await onMove(taskId, newColumn)
    if (result?.completed) {
      showToast('+30 XP — Задача выполнена! 🎉')
    }
  }

  return (
    <div>
      {/* Add task */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        <input
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          placeholder="Новая задача..."
          style={{
            flex: 1, minWidth: 140, padding: '10px 14px', borderRadius: 10,
            border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.06)',
            color: '#e2e8f0', fontSize: 14, fontFamily: "'Outfit', sans-serif", outline: 'none',
          }}
        />
        <select value={newPriority} onChange={e => setNewPriority(e.target.value)} style={{
          padding: '10px 12px', borderRadius: 10,
          border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.06)',
          color: '#e2e8f0', fontSize: 13, fontFamily: "'Outfit', sans-serif", outline: 'none',
        }}>
          {PRIORITIES.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <button onClick={handleAdd} style={{
          padding: '10px 18px', borderRadius: 10, border: 'none',
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer',
          fontFamily: "'Outfit', sans-serif", whiteSpace: 'nowrap',
        }}>+ Задача</button>
      </div>

      {/* Columns */}
      <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 10 }}>
        {COLUMNS.map(col => {
          const colTasks = tasks.filter(t => t.column_id === col.id)
          return (
            <div
              key={col.id}
              onDragOver={e => e.preventDefault()}
              onDrop={() => {
                if (draggedTask) {
                  handleMove(draggedTask, col.id)
                  setDraggedTask(null)
                }
              }}
              style={{
                flex: 1, minWidth: 180, background: 'rgba(255,255,255,0.03)',
                borderRadius: 14, padding: 12, border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div style={{
                fontSize: 13, fontWeight: 700, color: col.color, marginBottom: 10,
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}>
                <span>{col.name}</span>
                <span style={{
                  background: `${col.color}20`, padding: '2px 8px', borderRadius: 6, fontSize: 11,
                }}>{colTasks.length}</span>
              </div>
              {colTasks.map(task => {
                const pri = PRIORITIES.find(p => p.id === task.priority) || PRIORITIES[1]
                return (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={() => setDraggedTask(task.id)}
                    style={{
                      background: 'rgba(255,255,255,0.06)', borderRadius: 10,
                      padding: '10px 12px', marginBottom: 8, cursor: 'grab',
                      borderLeft: `3px solid ${pri.color}`, transition: 'all 0.2s',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6 }}>
                      <span style={{
                        fontSize: 13,
                        color: col.id === 'done' ? '#64748b' : '#e2e8f0',
                        textDecoration: col.id === 'done' ? 'line-through' : 'none',
                        flex: 1, lineHeight: 1.4,
                      }}>{task.name}</span>
                      <button onClick={() => onDelete(task.id)} style={{
                        background: 'none', border: 'none', color: '#475569',
                        cursor: 'pointer', fontSize: 12, padding: 0, opacity: 0.4, flexShrink: 0,
                      }}>✕</button>
                    </div>
                    <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
                      {COLUMNS.filter(c => c.id !== col.id).map(c => (
                        <button key={c.id} onClick={() => handleMove(task.id, c.id)} style={{
                          fontSize: 10, padding: '3px 8px', borderRadius: 6,
                          border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)',
                          color: c.color, cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontWeight: 600,
                        }}>→ {c.name.split(' ')[1]}</button>
                      ))}
                    </div>
                  </div>
                )
              })}
              {colTasks.length === 0 && (
                <div style={{ fontSize: 12, color: '#475569', textAlign: 'center', padding: 20 }}>Пусто</div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
