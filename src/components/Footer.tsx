import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.content}>
          <p className={styles.text}>
            &copy; 2024 유창근 (sajindosa). All rights reserved.
          </p>
          <Link href="/admin/login" className={styles.adminLink}>
            관리자
          </Link>
        </div>
      </div>
    </footer>
  );
}
