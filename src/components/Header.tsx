'use client';

import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.content}>
          <Link href="/" className={styles.logo}>
            <h1 className={styles.name}>유창근</h1>
            <p className={styles.subtitle}>sajindosa</p>
          </Link>
          <nav className={styles.nav}>
            <a href="#home" className={styles.navLink}>Home</a>
            <a href="#portfolio" className={styles.navLink}>Portfolio</a>
            <a href="#about" className={styles.navLink}>About</a>
            <a href="#contact" className={styles.navLink}>Contact</a>
          </nav>
        </div>
      </div>
    </header>
  );
}
