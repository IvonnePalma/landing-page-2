import { Mail, Linkedin, Instagram, Twitter } from 'lucide-react'
import { Reveal } from '@/components/UI/Reveal'
import { MagneticButton } from '@/components/UI/MagneticButton'
import { SOCIAL_LINKS } from '@/data'
import styles from './CTA.module.css'

export function CTA() {
  return (
    <section id="contacto" className={styles.section}>
      <Reveal><p className={styles.label}>// SIGUIENTE PASO</p></Reveal>
      <Reveal delay={1}>
        <h2 className={styles.h2}>Conectemos y <span className={styles.accent}>elevemos la gestión</span></h2>
      </Reveal>
      <Reveal delay={2}><p className={styles.p}>¿Buscas transformar la cultura y la calidad en tu organización? Hablemos y diseñemos una estrategia con sentido humano.</p></Reveal>
      <Reveal delay={3}>
        <div className={styles.btnGroup}>
          <MagneticButton variant="primary" onClick={() => window.location.href = 'mailto:ivonneangelisp@gmail.com'}><Mail size={16} />Enviar mensaje</MagneticButton>
        </div>
        <div className={styles.socials}>
          {SOCIAL_LINKS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label={s.label}>
              {s.icon === 'Linkedin' && <Linkedin size={20} />}
              {s.icon === 'Instagram' && <Instagram size={20} />}
              {s.icon === 'Twitter' && <Twitter size={20} />}
              <span>{s.label}</span>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
