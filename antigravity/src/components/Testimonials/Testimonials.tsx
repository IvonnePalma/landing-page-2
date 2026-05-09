import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { Reveal } from '@/components/UI/Reveal'
import { TESTIMONIALS } from '@/data'
import styles from './Testimonials.module.css'

export function Testimonials() {
  return (
    <section id="testimonios" className={styles.section}>
      <div className={styles.inner}>
        <Reveal><p className="section-label" style={{ textAlign: 'center' }}>// TESTIMONIOS</p></Reveal>
        <Reveal delay={1}><h2 className={styles.h2}>Lo que dicen</h2></Reveal>
        <div className={styles.grid}>
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.4}>
              <motion.div whileHover={{ y: -4 }} className={styles.card}>
                <div className={styles.stars}>{Array.from({ length: t.rating }).map((_, j) => <Star key={j} size={14} className={styles.star} />)}</div>
                <p className={styles.quote}>"{t.text}"</p>
                <div className={styles.name}>{t.name}</div>
                <div className={styles.role}>{t.role} @ {t.company}</div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
