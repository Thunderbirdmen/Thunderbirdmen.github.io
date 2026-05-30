import React from 'react'
import { data } from '../data'
import styles from './About.module.css'

export default function About() {
  return (
    <section id="about">
      <div className="section-label">// 01</div>
      <h2 className="section-title">About Me</h2>
      <div className={styles.grid}>
        <div>
          <div className={styles.text}>
            <p>
              I'm a Computer Engineering student at Thapar Institute of Engineering &amp; Technology
              (CGPA 7.8), specializing in embedded systems and cybersecurity. My work spans from
              writing FreeRTOS firmware on STM32 to executing real-world attack simulations on EV
              communication interfaces.
            </p>
            <p>
              Currently a Research Intern at C3iHub, IIT Kanpur, where I work on EV cybersecurity —
              conducting WPA2 attacks, GPS spoofing, BLE sniffing, and CAN Bus fault injection to
              build benchmark datasets for the industry.
            </p>
          </div>
          <div className={styles.achievements}>
            {data.achievements.map((a, i) => (
              <div key={i} className={styles.achItem}>
                <strong>{a.title}</strong> — {a.desc}
              </div>
            ))}
          </div>
        </div>
        <div className={styles.stats}>
          {data.stats.map((s, i) => (
            <div key={i} className={styles.statCard}>
              <div className={styles.statNum}>{s.num}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
