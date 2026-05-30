import React from 'react'
import { data } from '../data'
import styles from './Contact.module.css'

export default function Contact() {
  return (
    <section id="contact">
      <div className="section-label">// 05</div>
      <h2 className="section-title">Get In Touch</h2>
      <div className={styles.grid}>
        <div>
          <p className={styles.desc}>{data.contactDesc}</p>
          <a href={`mailto:${data.email}`} className="btn btn-primary">
            Send Email
          </a>
        </div>
        <div className={styles.items}>
          <a href={`mailto:${data.email}`} className={styles.item}>
            <span className={styles.icon}>✉</span>
            {data.email}
          </a>
          <a href={data.github} target="_blank" rel="noreferrer" className={styles.item}>
            <span className={styles.icon}>◈</span>
            {data.github.replace('https://', '')}
          </a>
          <a href={data.linkedin} target="_blank" rel="noreferrer" className={styles.item}>
            <span className={styles.icon}>◉</span>
            {data.linkedin.replace('https://', '')}
          </a>
          <a href={`tel:${data.phone.replace(/\s/g, '')}`} className={styles.item}>
            <span className={styles.icon}>☏</span>
            {data.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
