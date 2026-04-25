import { useState } from 'react'
import styles from './Lineup.module.css'

const ACTS = [
  { num: '01', name: 'N3DEK', tag: 'MINIMAL' },
  { num: '02', name: 'ASTRACTUS', tag: 'MINIMAL' },
  { num: '03', name: 'RAMI(live set)', tag: 'MINIMAL' },
  { num: '04', name: '1SAL', tag: 'MINIMAL' },
  { num: '05', name: 'LE BEIGE', tag: 'TECHHOUSE' },
  { num: '06', name: 'RHLIB MED', tag: 'TECHHOUSE' },
  { num: '07', name: 'SEKNA', tag: 'TECHHOUSE' },
  { num: '08', name: 'SOULTANE', tag: 'TECHHOUSE' },

]

export default function Lineup() {
  const [open, setOpen] = useState(false)

  return (
    <section className={styles.lineup} id="lineup">
      <div className={styles.dots} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />

      {/* ── HEADER — always visible ── */}
      <div className={styles.head}>
        <div>
          <h2 className={styles.title}>LINE UP</h2>
          <p className={styles.sub}>8 of your favourite DJs</p>
        </div>
        <button className={styles.toggle} onClick={() => setOpen(o => !o)}>
          {open ? 'CLOSE ✕' : 'REVEAL LINEUP →'}
        </button>
      </div>

      {/* ── CONTENT — only visible when open ── */}
      {open && (
        <div className={styles.content}>
          <div className={styles.genreBar}>
            <span className={styles.genre}>TECHNO</span>
            <span className={styles.genreX}>×</span>
            <span className={styles.genre}>AFRO</span>
            <span className={styles.genreX}>×</span>
            <span className={styles.genre}>MINIMAL HOUSE</span>
          </div>

          <div className={styles.grid}>
            {ACTS.map(act => (
              <article key={act.num} className={styles.card}>
                <div className={styles.cardInner}>
                  <span className={styles.cardNum} aria-hidden="true">{act.num}</span>
                  <h3 className={styles.cardName}>{act.name}</h3>
                  <span className={styles.cardTag}>{act.tag}</span>
                </div>
              </article>
            ))}
          </div>

          <p className={styles.hype}>12 HOURS · 8 ARTISTS · 1 NIGHT</p>
          <p className={styles.hypeSub}>Names will blow. Trust the process.</p>
        </div>
      )}
    </section>
  )
}
