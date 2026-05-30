import React from 'react'
import styles from './Navbar.module.css'

const links = ['about', 'skills', 'experience', 'projects', 'contact']

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>TS://</div>
      <div className={styles.links}>
        {links.map((l) => (
          <a key={l} href={`#${l}`}>{l}</a>
        ))}
      </div>
    </nav>
  )
}
