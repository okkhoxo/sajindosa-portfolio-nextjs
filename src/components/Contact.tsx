import Link from 'next/link';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.subtitle}>Contact</span>
          <h2 className={styles.title}>연락처</h2>
          <div className={styles.divider}></div>
        </div>
        <div className={styles.content}>
          <div className={styles.info}>
            <div className={styles.item}>
              <span className={styles.label}>Email</span>
              <a href="mailto:sajindosa@example.com" className={styles.value}>
                sajindosa@example.com
              </a>
            </div>
            <div className={styles.item}>
              <span className={styles.label}>Instagram</span>
              <a href="#" className={styles.value}>
                @sajindosa
              </a>
            </div>
            <div className={styles.item}>
              <span className={styles.label}>Available for</span>
              <span className={styles.value}>
                포트레이트 촬영, 전시 협업, 상업 프로젝트
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
