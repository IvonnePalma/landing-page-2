import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useScrolled } from '@/hooks/useScrolled'
import { MagneticButton } from '@/components/UI/MagneticButton'
import { navVariants } from '@/animations/variants'
import styles from './Navbar.module.css'

const NAV_LINKS = ['Sobre mí', 'Servicios', 'Portfolio', 'Testimonios', 'Contacto']

export function Navbar() {
  const scrolled = useScrolled(50)
  return (
    <motion.nav variants={navVariants} initial="hidden" animate="visible" className={`${styles.nav} ${scrolled ? styles.navScrolled : ''}`}>
      <motion.div whileHover={{ scale: 1.04 }}>
        <span className={styles.logo}>IVONNE <span className={styles.logoAccent}>PALMA</span></span>
      </motion.div>
      <div className={styles.links}>
        {NAV_LINKS.map((link) => (
          <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} className={styles.link}>{link}</a>
        ))}
      </div>
      <MagneticButton variant="primary"><ArrowRight size={14} />Iniciar Proyecto</MagneticButton>
    </motion.nav>
  )
}
