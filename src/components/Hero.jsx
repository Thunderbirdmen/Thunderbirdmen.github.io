import React, { useState, useEffect } from 'react'
import { data } from '../data'
import styles from './Hero.module.css'

export default function Hero() {
  const [text, setText] = useState('')
  const [roleIdx, setRoleIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = data.roles[roleIdx]
    let timeout

    if (!deleting) {
      timeout = setTimeout(() => {
        setText(current.slice(0, charIdx + 1))
        setCharIdx((c) => c + 1)
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), 2000)
        }
      }, 75)
    } else {
      timeout = setTimeout(() => {
        setText(current.slice(0, charIdx - 1))
        setCharIdx((c) => c - 1)
        if (charIdx - 1 === 0) {
          setDeleting(false)
          setRoleIdx((r) => (r + 1) % data.roles.length)
        }
      }, 35)
    }
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, roleIdx])

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.eyebrow}>&gt; PORTFOLIO — TANISHQ SAHU</div>
      <h1 className={styles.name}>
        Tanishq<br />Sahu
      </h1>
      <div className={styles.role}>
        <span>{text}</span>
        <span className={styles.cursor} />
      </div>
      <p className={styles.desc}>{data.heroDesc}</p>
      <div className={styles.cta}>
        <a href="#projects" className="btn btn-primary">View Projects</a>
        <a href="#contact" className="btn btn-outline">Get In Touch</a>
      </div>
      <div className={styles.badges}>
        <span className={`${styles.badge} ${styles.gold}`}>
          🏆 SUPRA SAE 2025 — 3rd Overall · Design 1st
        </span>
        <span className={`${styles.badge} ${styles.blue}`}>
          ⚡ Formula Bharat 2026 — Top 10
        </span>
      </div>
      <div className={styles.grid} aria-hidden="true" />
    </section>
  )
}
