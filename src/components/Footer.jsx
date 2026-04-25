import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.dots} aria-hidden="true" />

      {/* ── TOP — brand + event info ── */}
      <div className={styles.top}>
        <div className={styles.brand}>
          <span className={styles.brandGhost} aria-hidden="true">BLOOM</span>
          <span className={styles.brandMain}>BLOOM</span>
          <span className={styles.brandTag}>FESTIVAL</span>
        </div>

        <div className={styles.infoGrid}>
          <div className={styles.infoBlock}>
            <span className={styles.infoLabel}>DATE</span>
            <span className={styles.infoValue}>2 MAI 2026</span>
          </div>
          <div className={styles.infoBlock}>
            <span className={styles.infoLabel}>LIEU</span>
            <span className={styles.infoValue}>COMPLEX KSAR AYAM ZAMAN</span>
          </div>
          <div className={styles.infoBlock}>
            <span className={styles.infoLabel}>DURATION</span>
            <span className={styles.infoValue}>12 HOURS</span>
          </div>
          <div className={styles.infoBlock}>
            <span className={styles.infoLabel}>GENRES</span>
            <span className={styles.infoValue}>TECHNO · AFRO · MINIMAL HOUSE</span>
          </div>
        </div>
      </div>

      {/* ── MIDDLE — what's included ── */}
      <div className={styles.middle}>
        <div className={styles.feats}>
          <span className={styles.feat}>✦ 6 DJs</span>
          <span className={styles.feat}>✦ Visual Screen Audiovisuel</span>
          <span className={styles.feat}>✦ Sonorisation BIOD</span>
          <span className={styles.feat}>✦ Coffee Breaks</span>
          <span className={styles.feat}>✦ Clothing Shops</span>
          <span className={styles.feat}>✦ Snacks & Accessories</span>
        </div>
        <a href="#tickets" className={styles.cta}>GET YOUR TICKET →</a>
      </div>

      {/* ── FUN LINE ── */}
      <div className={styles.funLine}>
        SEE YOU ON THE DANCEFLOOR. BRING YOUR ENERGY. LEAVE YOUR EGO.
      </div>

      {/* ── BOTTOM BAR ── */}
      <div className={styles.bottom}>
        <span className={styles.copy}>BLOOM FESTIVAL © 2026 · BY SENSUS</span>
      </div>

      {/* ── BENSBE3 CREDIT ── */}
      <div className={styles.creditBlock}>
        <div className={styles.creditRule} aria-hidden="true" />
        <span className={styles.creditLabel}>designed & built by</span>
        <span className={styles.creditName}>Bensbe3</span>
      </div>
    </footer>
  )
}
