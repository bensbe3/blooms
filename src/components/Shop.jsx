import styles from './Shop.module.css'

const TICKET_URL = 'https://events.patt.club/pass/69cbd347d9af6a7a36394ace?handle=Sensus'

const TICKETS = [
  {
    id: 'blind',
    name: 'BLIND PASS',
    price: 170,
    tag: 'EARLY BIRD',
    desc: 'Limited blind tickets — no lineup, pure trust. The cheapest way in.',
    urgency: 'SOLD OUT',
    hot: false,
    locked: true,
    soldOut: true,
  },
  {
    id: 'phase1',
    name: '1ST PHASE',
    price: 200,
    tag: 'PHASE 1',
    desc: 'First wave pricing. Lock your spot before prices climb.',
    urgency: 'SOLD OUT',
    hot: false,
    locked: true,
    soldOut: true,

  },
  {
    id: 'phase2',
    name: '2ND PHASE',
    price: 250,
    tag: 'PHASE 2',
    desc: 'Second wave. Still a deal — but not for long.',
    urgency: 'AVAILABLE NOW',
    hot: true,
    locked: false,
  },
  {
    id: 'backstage',
    name: 'BACKSTAGE EXP',
    price: 400,
    tag: 'VIP',
    desc: 'Backstage access. Meet the artists. Premium experience. Exclusive perks.',
    urgency: 'ONLY 10 LEFT',
    hot: true,
    locked: false,
  },
]

export default function Shop() {
  return (
    <section className={styles.shop} id="tickets">

      <div className={styles.head}>
        <div>
          <h2 className={styles.title}>
            GET YOUR<br />TICKETS
          </h2>
          <div className={styles.titleGhost} aria-hidden="true">
            GET YOUR<br />TICKETS
          </div>
          <p className={styles.headSub}>PRICES GO UP. SPOTS GO DOWN. ACT NOW.</p>
        </div>
        <div className={styles.countdown}>
          <span className={styles.countdownLabel}>BLOOM FESTIVAL</span>
          <span className={styles.countdownDate}>2 MAI 2026</span>
        </div>
      </div>

      {/* ── SCARCITY BANNER ── */}
      <div className={styles.scarcity}>
        <span className={styles.scarcityDot}>●</span>
        TICKETS ARE LIMITED — ONCE THEY'RE GONE, THEY'RE GONE. NO EXCEPTIONS.
      </div>

      {/* ── TICKET CARDS ── */}
      <div className={styles.grid}>
        {TICKETS.map(t => (
          <div
            key={t.id}
            className={`${styles.card} ${t.hot ? styles.cardHot : ''} ${t.locked ? styles.cardLocked : ''}`}
          >
            <div className={styles.cardMisprint} aria-hidden="true" />

            {t.urgency && (
              <div className={styles.urgencyTag}>
                <span className={styles.urgencyDot}>●</span> {t.urgency}
              </div>
            )}

            {t.locked && (
              <div className={styles.lockedOverlay}>
                <div className={styles.lockedStripes} />
                <div className={styles.lockedContent}>
                  <span className={styles.lockedIcon}>{t.soldOut ? '🚫' : '🔒'}</span>
                  <span className={styles.lockedText}>{t.soldOut ? 'SOLD OUT' : 'COMING SOON'}</span>
                </div>
              </div>
            )}

            <div className={styles.cardTag}>{t.tag}</div>
            <h3 className={styles.cardName}>{t.name}</h3>
            <p className={styles.cardDesc}>{t.desc}</p>

            <div className={styles.cardPrice}>
              <span className={styles.priceNum}>{t.price}</span>
              <span className={styles.priceGhost} aria-hidden="true">{t.price}</span>
              <span className={styles.priceCur}>DH</span>
            </div>

            {!t.locked && (
              <a
                href={TICKET_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.cardBtn}
              >
                BUY NOW →
              </a>
            )}
          </div>
        ))}
      </div>

      {/* ── MAIN CTA ── */}
      <div className={styles.mainCta}>
        <a
          href={TICKET_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.mainBtn}
        >
          SECURE YOUR TICKET →
        </a>
        <p className={styles.mainSub}>Fast checkout · Instant e-ticket · Non-transferable</p>
      </div>

    </section>
  )
}
