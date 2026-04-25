import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>

      {/* ── VIDEO BACKGROUND ── */}
      <div className={styles.videoBg} aria-hidden="true">
        <video
          className={styles.video}
          autoPlay
          muted
          loop
          playsInline
          poster="/hero-poster.jpg"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className={styles.videoOverlay} />
        <div className={styles.videoDots} />
      </div>

      {/* ── ARABIC GHOST ── */}
      <div className={styles.arGhost} aria-hidden="true">بلوم</div>

      {/* ── TOP BAR ── */}
      <header className={styles.bar}>
        <span className={styles.vol}>BLOOM FESTIVAL</span>
        <span className={styles.tag}>12H OF MUSIC</span>
      </header>

      {/* ── MAIN CONTENT ── */}
      <div className={styles.body}>
        <div className={styles.stack}>
          <div className={styles.misPrint} aria-hidden="true">BLOOM</div>
          <div className={styles.misPrint2} aria-hidden="true">BLOOM</div>
          <h1 className={styles.title}>BLOOM</h1>
        </div>

        <p className={styles.subtitle}>FESTIVAL</p>
        <p className={styles.subtitleAlt}>12 HOURS OF MUSIC</p>

        <div className={styles.pills}>
          <span className={styles.pill}>TECHNO</span>
          <span className={styles.pill}>AFRO</span>
          <span className={styles.pill}>MINIMAL HOUSE</span>
        </div>

        <div className={styles.info}>
          <span>2 MAI 2026</span>
          <span className={styles.infoDot}>·</span>
          <span>COMPLEX KSAR AYAM ZAMAN</span>
        </div>

        {/* ── CTA BUTTON ── */}
        <a href="#tickets" className={styles.cta}>
          GET YOUR TICKET →
        </a>
      </div>

      {/* ── MARQUEE STRIP ── */}
      <div className={styles.marquee}>
        <div className={styles.marqueeInner}>
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className={styles.marqueeItem}>
              TECHNO ✦ AFRO ✦ MINIMAL HOUSE ✦ 12H ✦ 2 MAI ✦ KSAR AYAM ZAMAN ✦
            </span>
          ))}
        </div>
      </div>

    </section>
  )
}
