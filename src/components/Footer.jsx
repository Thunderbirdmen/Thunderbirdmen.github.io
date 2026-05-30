import React from 'react'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        Tanishq Sahu &nbsp;·&nbsp; B.E. Computer Engineering, TIET &nbsp;·&nbsp;{' '}
        <span className={styles.accent}>open to opportunities</span>
      </p>
    </footer>
  )
}
