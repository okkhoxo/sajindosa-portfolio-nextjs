import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.imageSection}>
            <div className={styles.frame}>
              <div className={styles.placeholder}>
                <span>프로필 사진</span>
              </div>
            </div>
          </div>
          <div className={styles.content}>
            <span className={styles.subtitle}>About</span>
            <h2 className={styles.title}>유창근</h2>
            <div className={styles.divider}></div>
            <p className={styles.text}>
              sajindosa라는 닉네임으로 활동하는 사진작가입니다.
            </p>
            <p className={styles.text}>
              일상 속 찰나의 순간들을 포착하여,<br />
              시간을 초월한 이야기를 담아내는 것을 추구합니다.<br />
              빈티지한 감성과 현대적 시각의 조화를 통해<br />
              깊이 있는 작품세계를 표현합니다.
            </p>
            <div className={styles.details}>
              <div className={styles.detailItem}>
                <span className={styles.label}>Based in</span>
                <span className={styles.value}>Seoul, Korea</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.label}>Specialty</span>
                <span className={styles.value}>Portrait & Film Photography</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
