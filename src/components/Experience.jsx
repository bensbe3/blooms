import styles from './Experience.module.css'

export default function Experience() {
  return (
    <section className={styles.experience} id="experience">
      <div className={styles.dots} aria-hidden="true" />

      <div className={styles.head}>
        <h2 className={styles.title}>THE EXPERIENCE</h2>
      </div>

      <div className={styles.items}>
        <div className={styles.item}>
          <span className={styles.icon}>◎</span>
          <div>
            <h3 className={styles.name}>Visual Screen</h3>
            <p className={styles.desc}>Audiovisuel — Immersive LED visuals synced to every beat</p>
          </div>
        </div>

        <div className={styles.item}>
          <span className={styles.icon}>◈</span>
          <div>
            <h3 className={styles.name}>Sonorisation BIOD</h3>
            <p className={styles.desc}>Premium sound system — Feel the bass in your bones</p>
          </div>
        </div>

        <div className={styles.item}>
          <span className={styles.icon}>◆</span>
          <div>
            <h3 className={styles.name}>Chill Zone</h3>
            <p className={styles.desc}>Coffee Breaks · Clothing Shops · Snacks · Accessories</p>
          </div>
        </div>
      </div>

      <p className={styles.tagline}>
        12 HOURS · ONE NIGHT · INFINITE MEMORIES
      </p>
    </section>
  )
}
