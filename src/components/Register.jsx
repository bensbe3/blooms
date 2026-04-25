import { useState, useRef, useCallback, useEffect } from 'react'
import styles from './Register.module.css'

const GAS_URL = import.meta.env.VITE_GAS_ENDPOINT

const RATE_MS = 60_000
const MIN_MS  = 3_000

function sanitize(str) {
  return String(str).replace(/[<>"'`]/g, '').slice(0, 200).trim()
}

function validPhone(p) {
  return /^\+?[\d\s\-().]{7,20}$/.test(p)
}

export default function Register({ cartItems, cartTotal, onClose }) {
  const formRef     = useRef(null)
  const tsRef       = useRef(Date.now())
  const honeypotRef = useRef(null)

  const [fields, setFields] = useState({
    name: '', phone: '', email: '', city: '', instagram: '', promoter: ''
  })
  const [errors, setErrors]     = useState({})
  const [status, setStatus]     = useState('idle')
  const [notice, setNotice]     = useState('')
  const [success, setSuccess]   = useState(false)

  /* Build attendee list: one entry per ticket quantity */
  const buildAttendeeSlots = () => {
    const slots = []
    if (!cartItems) return slots
    cartItems.forEach(item => {
      for (let i = 0; i < item.qty; i++) {
        slots.push({ ticketId: item.id, ticketName: item.name, price: item.price, name: '' })
      }
    })
    return slots
  }

  const [attendees, setAttendees] = useState(buildAttendeeSlots)

  useEffect(() => {
    setAttendees(buildAttendeeSlots())
  }, [cartItems])

  /* lock body scroll when open */
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const update = useCallback((e) => {
    const { name, value } = e.target
    setFields(f => ({ ...f, [name]: value }))
    setErrors(er => ({ ...er, [name]: '' }))
  }, [])

  const updateAttendee = useCallback((index, value) => {
    setAttendees(prev => prev.map((a, i) => i === index ? { ...a, name: value } : a))
  }, [])

  function validate(data) {
    const errs = {}
    if (!data.name)                             errs.name  = 'Required'
    if (!data.phone || !validPhone(data.phone))  errs.phone = 'Enter a valid phone number'
    if (!data.email || !/\S+@\S+\.\S+/.test(data.email)) errs.email = 'Enter a valid email'
    if (!data.instagram)                         errs.instagram = 'Required — we need to verify you'
    return errs
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (honeypotRef.current?.value) { setSuccess(true); return }

    if (Date.now() - tsRef.current < MIN_MS) {
      setNotice('Please take a moment before submitting.')
      return
    }

    const last = parseInt(localStorage.getItem('bloom_last_sub') || '0', 10)
    if (last && Date.now() - last < RATE_MS) {
      const secs = Math.ceil((RATE_MS - (Date.now() - last)) / 1000)
      setNotice(`Please wait ${secs}s before resubmitting.`)
      return
    }

    const errs = validate(fields)
    if (Object.keys(errs).length) { setErrors(errs); return }

    setStatus('sending')
    setNotice('')

    /* Build structured ticket + attendee data */
    const totalQty = cartItems ? cartItems.reduce((s, t) => s + t.qty, 0) : 0

    const ticketBreakdown = cartItems
      ? cartItems.map(item => `${item.name} x${item.qty}`).join(' | ')
      : 'N/A'

    const attendeeDetails = cartItems
      ? cartItems.map(item => {
          const names = attendees
            .filter(a => a.ticketId === item.id)
            .map((a, i) => a.name ? sanitize(a.name) : `Guest ${i + 1}`)
            .join(', ')
          return `${item.name}: ${names}`
        }).join('\n')
      : 'N/A'

    const payload = {
      name:      sanitize(fields.name),
      phone:     sanitize(fields.phone),
      email:     sanitize(fields.email),
      city:      sanitize(fields.city),
      instagram: sanitize(fields.instagram),
      promoter:  sanitize(fields.promoter),
      qty:       totalQty,
      tickets:   ticketBreakdown,
      attendees: attendeeDetails,
      total:     cartTotal ? `${cartTotal} DH` : 'N/A',
    }

    try {
      await fetch(GAS_URL, {
        method:  'POST',
        mode:    'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(payload),
      })
    } catch (_) {
      /* no-cors swallows the response */
    }

    localStorage.setItem('bloom_last_sub', String(Date.now()))
    setStatus('done')
    setSuccess(true)
    setFields({ name: '', phone: '', email: '', city: '', instagram: '', promoter: '' })
    tsRef.current = Date.now()
  }

  /* ── SUCCESS SCREEN ── */
  if (success) {
    return (
      <div className={styles.page}>
        <div className={styles.successWrap}>
          <div className={styles.successBox}>
            <h2 className={styles.successTitle}>YOU'RE IN.</h2>
            <div className={styles.successBody}>
              <p>Your order has been received.</p>
              <div className={styles.successSteps}>
                <div className={styles.successStep}>
                  <span className={styles.successNum}>01</span>
                  <span>Our executives will contact you <strong>ASAP</strong> via WhatsApp or phone to confirm your payment.</span>
                </div>
                <div className={styles.successStep}>
                  <span className={styles.successNum}>02</span>
                  <span>You will receive your <strong>personalized e-ticket</strong> — this is your entry pass.</span>
                </div>
                <div className={styles.successStep}>
                  <span className={styles.successNum}>03</span>
                  <span>Your ticket is <strong>non-transferable & non-resellable</strong>. One person, one ticket.</span>
                </div>
              </div>
              <p className={styles.successVenue}>See you on May 2nd at Complex Ksar Ayam Zaman.</p>
              <p className={styles.successSign}>Welcome to BLOOM. ✦</p>
            </div>
            <button className={styles.successBtn} onClick={onClose}>BACK TO BLOOM →</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageDots} aria-hidden="true" />

      {/* close button */}
      <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
        <span className={styles.closeX}>✕</span>
        <span className={styles.closeTxt}>ESC</span>
      </button>

      {/* top bar */}
      <div className={styles.topBar}>
        <span className={styles.topLabel}>BLOOM FESTIVAL — CHECKOUT</span>
        <span className={styles.topStep}>STEP 2 OF 2</span>
      </div>

      <div className={styles.content}>
        {/* LEFT column — form */}
        <div className={styles.formCol}>
          <div className={styles.formHeader}>
            <h2 className={styles.formTitle}>SECURE<br />YOUR SPOT</h2>
            <p className={styles.formUrgency}>
              Only a few spots remain. Complete this form now — hesitation costs you your place.
            </p>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} noValidate className={styles.form}>
            {/* honeypot */}
            <div className={styles.hp} aria-hidden="true">
              <label htmlFor="website_url">Leave empty</label>
              <input ref={honeypotRef} type="text" id="website_url" name="website_url" tabIndex={-1} autoComplete="off" />
            </div>

            <div className={styles.formSection}>
              <div className={styles.sectionLabel}>YOUR INFORMATION</div>
              <Field label="Full Name *"          name="name"      type="text"  value={fields.name}      onChange={update} error={errors.name}      placeholder="Your full name"           autoComplete="name" />
              <Field label="Phone · WhatsApp *"   name="phone"     type="tel"   value={fields.phone}     onChange={update} error={errors.phone}     placeholder="+212 6XX XXX XXX"         autoComplete="tel" />
              <Field label="Email *"              name="email"     type="email" value={fields.email}     onChange={update} error={errors.email}     placeholder="you@example.com"          autoComplete="email" />
              <Field label="City"                 name="city"      type="text"  value={fields.city}      onChange={update} error={errors.city}      placeholder="Meknès, Rabat…"           autoComplete="address-level2" />
              <Field label="Instagram *"          name="instagram" type="text"  value={fields.instagram} onChange={update} error={errors.instagram} placeholder="@your_handle"             autoComplete="off" />
              <Field label="Promoter Name"        name="promoter"  type="text"  value={fields.promoter}  onChange={update} error={errors.promoter}  placeholder="Who referred you? (optional)" autoComplete="off" />
            </div>

            {/* per-ticket attendee names */}
            {attendees.length > 1 && (
              <div className={styles.formSection}>
                <div className={styles.sectionLabel}>ATTENDEE NAMES — ONE PER TICKET</div>
                <p className={styles.sectionNote}>Each ticket is personal. Enter the full name of each person attending.</p>
                {attendees.map((att, idx) => (
                  <div key={idx} className={styles.attendeeRow}>
                    <span className={styles.attendeeTag}>{att.ticketName} #{idx + 1}</span>
                    <input
                      className={styles.input}
                      type="text"
                      value={att.name}
                      onChange={e => updateAttendee(idx, e.target.value)}
                      placeholder={idx === 0 ? 'Your name (auto-filled)' : 'Friend / partner full name'}
                    />
                  </div>
                ))}
              </div>
            )}

            {notice && <p className={styles.notice} role="alert">{notice}</p>}

            <button type="submit" className={styles.btn} disabled={status === 'sending'}>
              {status === 'sending' ? 'SENDING…' : 'CONFIRM MY ORDER →'}
            </button>
            <p className={styles.btnNote}>
              By submitting, you agree that your ticket is personal and non-resellable.
            </p>
          </form>
        </div>

        {/* RIGHT column — order summary + process */}
        <div className={styles.infoCol}>
          {/* order summary */}
          {cartItems && cartItems.length > 0 && (
            <div className={styles.orderBox}>
              <div className={styles.orderLabel}>YOUR ORDER</div>
              {cartItems.map(item => (
                <div key={item.id} className={styles.orderLine}>
                  <div className={styles.orderItem}>
                    <span className={styles.orderName}>{item.name}</span>
                    <span className={styles.orderQty}>×{item.qty}</span>
                  </div>
                  <span className={styles.orderPrice}>{item.price * item.qty} DH</span>
                </div>
              ))}
              <div className={styles.orderTotal}>
                <span>TOTAL</span>
                <span className={styles.orderTotalNum}>{cartTotal} DH</span>
              </div>
            </div>
          )}

          {/* how it works */}
          <div className={styles.processBox}>
            <h3 className={styles.processTitle}>HOW IT WORKS</h3>
            <div className={styles.step}>
              <span className={styles.stepNum}>01</span>
              <div>
                <strong>Fill in your details</strong>
                <p>Select your tickets and enter info for each attendee.</p>
              </div>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNum}>02</span>
              <div>
                <strong>Our executives contact you</strong>
                <p>You'll receive a WhatsApp or call <strong>ASAP</strong> to confirm and process payment.</p>
              </div>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNum}>03</span>
              <div>
                <strong>Receive your e-ticket</strong>
                <p>A personalized digital ticket sent directly to you — your golden pass.</p>
              </div>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNum}>04</span>
              <div>
                <strong>Show up & bloom</strong>
                <p>Present your e-ticket at the door. 12 hours of pure energy awaits.</p>
              </div>
            </div>
          </div>

          {/* warning */}
          <div className={styles.warningBox}>
            <div className={styles.warningTitle}>⚠ IMPORTANT</div>
            <ul className={styles.warningList}>
              <li>Your ticket is <strong>strictly personal</strong> and linked to your identity.</li>
              <li>Reselling is <strong>forbidden</strong> — resold tickets will be <strong>cancelled without refund</strong>.</li>
              <li>Our team will reach out within <strong>24 hours</strong>.</li>
              <li>No ticket at the door — <strong>online only</strong>.</li>
            </ul>
          </div>

          {/* trust */}
          <div className={styles.trustBox}>
            <div className={styles.trustItem}><span className={styles.trustIcon}>✦</span> Verified & secure checkout</div>
            <div className={styles.trustItem}><span className={styles.trustIcon}>✦</span> Premium production quality</div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── reusable Field ── */
function Field({ label, name, type, value, onChange, error, placeholder, autoComplete }) {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={`f-${name}`}>{label}</label>
      <input
        id={`f-${name}`}
        className={`${styles.input} ${error ? styles.inputErr : ''}`}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-describedby={error ? `err-${name}` : undefined}
        aria-invalid={!!error}
      />
      {error && <span id={`err-${name}`} className={styles.errMsg} role="alert">{error}</span>}
    </div>
  )
}
