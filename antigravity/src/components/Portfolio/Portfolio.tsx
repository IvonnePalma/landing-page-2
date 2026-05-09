import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { Reveal } from '@/components/UI/Reveal'
import { PROJECTS } from '@/data'
import styles from './Portfolio.module.css'

export function Portfolio() {
  return (
    <section id="portfolio" className={styles.section}>
      <Reveal>
        <p className="section-label">// PORTFOLIO</p>
        <div className={styles.header}>
          <h2 className={styles.h2}>Proyectos seleccionados</h2>
          <a href="#" className={styles.viewAll}>Ver todos <ExternalLink size={14} /></a>
        </div>
      </Reveal>
      <div className={styles.list}>
        {PROJECTS.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.3}>
            <div className={styles.item}>
              <div>
                <div className={styles.titleRow}>
                  <span className={styles.itemTitle}>{project.title}</span>
                  <span className={styles.statusBadge}>{project.status}</span>
                </div>
                <p className={styles.desc}>{project.description}</p>
                <div className={styles.tech}>{project.tech.map((t) => <span key={t} className={styles.techItem}>{t}</span>)}</div>
              </div>
              <div>
                <div className={styles.year}>{project.year}</div>
                <ExternalLink size={16} style={{ color: 'rgba(110,231,247,0.3)' }} />
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
