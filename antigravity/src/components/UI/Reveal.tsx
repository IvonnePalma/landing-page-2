import { motion } from 'framer-motion'
import { fadeUp } from '@/animations/variants'
import { ReactNode } from 'react'

interface RevealProps { children: ReactNode; delay?: number; className?: string }

export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} custom={delay} className={className}>
      {children}
    </motion.div>
  )
}
