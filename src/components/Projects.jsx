import React from 'react'
import { data } from '../data'
import styles from './Projects.module.css'

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-label">// 04</div>
      <h2 className="section-title">Projects</h2>
      <div className={styles.grid}>
        {data.projects.map((p, i) => (
          <div key={i} className={styles.card}>
            <div className={styles.num}>{p.num}</div>
            <div className={styles.title}>{p.title}</div>
            <p className={styles.desc}>{p.desc}</p>
            <div className={styles.stack}>
              {p.stack.map((s, j) => (
                <span key={j} className={styles.tag}>{s}</span>
              ))}
            </div>
            <div className={styles.links}>
              {p.github && (
                <a href={p.github} target="_blank" rel="noreferrer" className={styles.link}>
                  [ GitHub ]
                </a>
              )}
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noreferrer" className={styles.link}>
                  [ Demo ]
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
