import { Reveal } from '@/components/UI/Reveal'
import { STATS } from '@/data'
import styles from './About.module.css'

export function About() {
  return (
    <section id="sobre-mí" className={styles.section}>
      <div className={styles.grid}>
        <div>
          <Reveal><p className={styles.label}>// SOBRE MÍ</p></Reveal>
          <Reveal delay={1}><h2 className={styles.h2}>Gestión con <span className={styles.accent}>sentido</span> humano</h2></Reveal>
          <Reveal delay={2}>
            <p className={styles.p}>Administradora de Empresas y Maestrante en Gerencia del Talento Humano. Me especializo en la intersección entre la gestión organizacional y el desarrollo humano.</p>
            <p className={styles.p} style={{ color: 'rgba(226,248,252,0.4)' }}>Experta en gestión académica y sistemas de aseguramiento de la calidad, enfocada en crear procesos eficientes que potencien el talento y la excelencia institucional.</p>
          </Reveal>
        </div>
        <div className={styles.statsGrid}>
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.5}>
              <div className={styles.statCard}>
                <div className={styles.statValue}>{stat.value}</div>
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
