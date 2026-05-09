import { motion } from 'framer-motion'
import { Twitter, Linkedin, Instagram } from 'lucide-react'
import { SOCIAL_LINKS } from '@/data'
import styles from './Footer.module.css'

const ICON_MAP: Record<string, React.ReactNode> = {
  Twitter: <Twitter size={18} />, Linkedin: <Linkedin size={18} />, Instagram: <Instagram size={18} />,
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.logo}>IVONNE <span className={styles.logoAccent}>PALMA</span></span>
      <p className={styles.copy}>© 2025 Ivonne Palma. Todos los derechos reservados.</p>
      <div className={styles.socials}>
        {SOCIAL_LINKS.map((s) => (
          <motion.a key={s.label} href={s.href} whileHover={{ y: -2 }} aria-label={s.label} className={styles.socialLink}>
            {ICON_MAP[s.icon]}
          </motion.a>
        ))}
      </div>
    </footer>
  )
}
