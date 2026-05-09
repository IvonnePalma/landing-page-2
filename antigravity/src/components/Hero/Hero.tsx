import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Mail, ChevronDown } from 'lucide-react'
import { HeroCanvas } from './HeroCanvas'
import { MagneticButton } from '@/components/UI/MagneticButton'
import ivonnePhoto from '@/assets/ivonne-palma.png'
import styles from './Hero.module.css'

export function Hero() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 0.4], [0, -120])
  const opacity = useTransform(scrollYProgress, [0, 0.35], [1, 0])

  return (
    <section className={styles.section}>
      <div className={styles.canvasBg}><HeroCanvas /></div>
      <div className={styles.gridBg} />
      <motion.div style={{ y, opacity }} className={styles.content}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className={styles.badge}>
          <span className={styles.badgeDot} />
          <span className={styles.badgeText}>DISPONIBLE PARA PROYECTOS — 2025</span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }} className={styles.h1}>
          Ivonne <span className={styles.h1Accent}>Palma</span>
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 1, delay: 0.5 }}
          className={styles.imageWrapper}
        >
          <div className={styles.imageContainer}>
            <motion.img 
              src={ivonnePhoto} 
              alt="Ivonne Palma" 
              className={styles.profileImage}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          <motion.div 
            className={styles.imageGlow} 
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 15 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.7, delay: 0.7 }}
          className={styles.sloganContainer}
        >
          <h2 className={styles.sloganMain}>Calidad con <span className={styles.h1Accent}>Sentido Humano</span></h2>
          <p className={styles.sloganSub}>"donde los sistemas de calidad y las personas se encuentran"</p>
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.85 }} className={styles.p}>
          Administradora de Empresas, Maestrante en Gerencia del Talento Humano. Experiencia en gestión académica y sistemas de gestión y aseguramiento de la calidad.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.7 }} className={styles.btnGroup}>
          <MagneticButton variant="primary"><ArrowRight size={16} />Ver mi trabajo</MagneticButton>
          <MagneticButton variant="ghost"><Mail size={16} />Hablemos</MagneticButton>
        </motion.div>
      </motion.div>
      <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} className={styles.scrollHint}>
        <ChevronDown size={24} />
      </motion.div>
    </section>
  )
}
