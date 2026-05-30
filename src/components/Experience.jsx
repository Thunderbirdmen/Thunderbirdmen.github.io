import React from 'react'
import { data } from '../data'
import styles from './Experience.module.css'

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-label">// 03</div>
      <h2 className="section-title">Experience</h2>
      <div className={styles.timeline}>
        {data.experience.map((exp, i) => (
          <div key={i} className={styles.item}>
            <div className={styles.role}>{exp.role}</div>
            <div className={styles.company}>{exp.company}</div>
            <div className={styles.date}>{exp.date}</div>
            <ul className={styles.bullets}>
              {exp.bullets.map((b, j) => (
                <li key={j}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
