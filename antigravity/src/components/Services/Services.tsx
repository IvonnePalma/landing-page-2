import { motion } from 'framer-motion'
import { Users, CheckCircle, GraduationCap, TrendingUp } from 'lucide-react'
import { Reveal } from '@/components/UI/Reveal'
import { Tag } from '@/components/UI/Tag'
import { SERVICES } from '@/data'
import styles from './Services.module.css'

const ICON_MAP: Record<string, React.ReactNode> = {
  Users: <Users size={22} />, CheckCircle: <CheckCircle size={22} />, GraduationCap: <GraduationCap size={22} />, TrendingUp: <TrendingUp size={22} />,
}

export function Services() {
  return (
    <section id="servicios" className={styles.section}>
      <div className={styles.inner}>
        <Reveal><p className="section-label" style={{ textAlign: 'center' }}>// SERVICIOS</p></Reveal>
        <Reveal delay={1}><h2 className={styles.h2}>Áreas de Experiencia</h2></Reveal>
        <div className={styles.grid}>
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={i * 0.5}>
              <motion.div whileHover={{ y: -6, borderColor: 'rgba(110,231,247,0.3)' }} className={styles.card}>
                <div className={styles.iconWrap}>{ICON_MAP[service.iconName]}</div>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDesc}>{service.description}</p>
                <div className={styles.tags}>{service.tags.map((t) => <Tag key={t} label={t} />)}</div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
