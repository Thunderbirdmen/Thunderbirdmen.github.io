import React from 'react'
import { data } from '../data'
import styles from './Skills.module.css'

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-label">// 02</div>
      <h2 className="section-title">Technical Skills</h2>
      <div className={styles.grid}>
        {data.skills.map((cat, i) => (
          <div key={i} className={styles.cat}>
            <div className={styles.catTitle}>{cat.category}</div>
            <div className={styles.tags}>
              {cat.tags.map((tag, j) => (
                <span key={j} className={styles.tag}>{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
