import { useState, useEffect } from 'react'
export function useMousePosition() {
  const [position, setPosition] = useState({ x: -400, y: -400 })
  useEffect(() => {
    const handleMove = (e: MouseEvent) => setPosition({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])
  return position
}
