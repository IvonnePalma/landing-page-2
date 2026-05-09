import { useMousePosition } from '@/hooks/useMousePosition'
export function MouseGlow() {
  const { x, y } = useMousePosition()
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: 0, background: `radial-gradient(600px circle at ${x}px ${y}px, rgba(110,231,247,0.045), transparent 60%)` }} />
  )
}
