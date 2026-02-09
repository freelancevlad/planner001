import { useState, useCallback, useRef } from 'react'

export function useToast() {
  const [toast, setToast] = useState({ message: '', visible: false })
  const timerRef = useRef(null)

  const showToast = useCallback((message) => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setToast({ message, visible: true })
    timerRef.current = setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }))
    }, 2500)
  }, [])

  return { toast, showToast }
}

export function Toast({ message, visible }) {
  return (
    <div style={{
      position: 'fixed',
      top: 20,
      left: '50%',
      transform: `translateX(-50%) translateY(${visible ? 0 : -80}px)`,
      opacity: visible ? 1 : 0,
      transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
      background: 'linear-gradient(135deg, #f59e0b, #f97316)',
      color: '#fff',
      padding: '10px 20px',
      borderRadius: 12,
      fontWeight: 700,
      fontSize: 14,
      zIndex: 9999,
      boxShadow: '0 8px 30px rgba(245, 158, 11, 0.4)',
      pointerEvents: 'none',
      fontFamily: "'Outfit', sans-serif",
    }}>
      {message}
    </div>
  )
}
