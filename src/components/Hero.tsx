'use client';

import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.content}>
        <div className={styles.text}>
          <p className={styles.subtitle}>Capturing Timeless Moments</p>
          <h2 className={styles.title}>
            시간을 담는<br />렌즈
          </h2>
          <div className={styles.divider}></div>
          <p className={styles.description}>
            찰나 속에 담긴 영원,<br />그 빛을 기억합니다
          </p>
        </div>
      </div>
      <div className={styles.scrollIndicator}>
        <span>Scroll</span>
        <div className={styles.scrollLine}></div>
      </div>
    </section>
  );
}
