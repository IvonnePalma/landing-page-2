import { useRef, useState, ReactNode } from 'react'
import { motion, useSpring } from 'framer-motion'
import styles from './MagneticButton.module.css'

interface Props { children: ReactNode; onClick?: () => void; variant?: 'primary' | 'ghost'; className?: string }

export function MagneticButton({ children, onClick, variant = 'primary', className = '' }: Props) {
  const ref = useRef<HTMLButtonElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const springX = useSpring(pos.x, { stiffness: 200, damping: 20 })
  const springY = useSpring(pos.y, { stiffness: 200, damping: 20 })
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    setPos({ x: (e.clientX - rect.left - rect.width / 2) * 0.25, y: (e.clientY - rect.top - rect.height / 2) * 0.25 })
  }
  return (
    <motion.button ref={ref} style={{ x: springX, y: springY }} onMouseMove={handleMouseMove} onMouseLeave={() => setPos({ x: 0, y: 0 })} onClick={onClick} whileTap={{ scale: 0.96 }} className={`${styles.btn} ${variant === 'ghost' ? styles.ghost : styles.primary} ${className}`}>
      {children}
    </motion.button>
  )
}
