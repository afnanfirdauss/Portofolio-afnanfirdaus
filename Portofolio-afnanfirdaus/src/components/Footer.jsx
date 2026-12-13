import { useState } from 'react'

const FORM_COPY = {
  id: {
    formTitle: 'Kirim Pesan Langsung',
    nameLabel: 'Nama',
    namePlaceholder: 'Nama lengkap Anda',
    emailLabel: 'Email',
    emailPlaceholder: 'nama@email.com',
    messageLabel: 'Pesan',
    messagePlaceholder: 'Ceritakan ide, proyek, atau pertanyaan Anda...',
    submit: 'Kirim Pesan',
    submitting: 'Mengirim...',
    success: 'Pesan berhasil terkirim ke email! Terima kasih sudah menghubungi.',
    error: 'Gagal mengirim pesan. Silakan coba lagi atau salin email di samping.',
    missingKey:
      'Access Key Web3Forms belum diisi. Tambahkan VITE_WEB3FORMS_KEY di file .env terlebih dahulu.',
  },
  en: {
    formTitle: 'Send a Direct Message',
    nameLabel: 'Name',
    namePlaceholder: 'Your full name',
    emailLabel: 'Email',
    emailPlaceholder: 'name@email.com',
    messageLabel: 'Message',
    messagePlaceholder: 'Tell me about your idea, project, or question...',
    submit: 'Send Message',
    submitting: 'Sending...',
    success: 'Message sent to my email! Thank you for reaching out.',
    error: 'Failed to send message. Please try again or copy my email.',
    missingKey:
      'Web3Forms Access Key is not set. Add VITE_WEB3FORMS_KEY to your .env file first.',
  },
}

export default function Footer({ profile, footer, lang = 'id', copiedEmail, handleCopyEmail }) {
  const copy = FORM_COPY[lang === 'en' ? 'en' : 'id']
  const [formData, setFormData] = useState({ name: '', email: '', message: '', botcheck: '' })
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (formData.botcheck) return

    const accessKey = (import.meta.env.VITE_WEB3FORMS_KEY || '').trim()
    if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      setStatus('error')
      setFeedback(copy.missingKey)
      return
    }

    setStatus('submitting')
    setFeedback('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Pesan Portofolio dari ${formData.name}`,
          from_name: profile.name,
        }),
      })

      const result = await response.json()
      if (response.ok && result.success) {
        setStatus('success')
        setFeedback(copy.success)
        setFormData({ name: '', email: '', message: '', botcheck: '' })
      } else {
        setStatus('error')
        setFeedback(result.message || copy.error)
      }
    } catch {
      setStatus('error')
      setFeedback(copy.error)
    }
  }

  return (
    <footer className="brutal-footer border-top-thick" id="kontak">
      <div className="brutal-container">
        <div className="brutal-card footer-cta footer-cta-with-form bg-yellow scroll-reveal">
          <div className="footer-cta-intro">
            <h2>{footer.ctaTitle}</h2>
            <p>{footer.ctaDesc}</p>
            <div className="footer-cta-actions">
              <button
                type="button"
                className="brutal-btn brutal-btn-dark brutal-btn-lg"
                onClick={handleCopyEmail}
              >
                <i className={`bi ${copiedEmail ? 'bi-check2' : 'bi-clipboard'}`} aria-hidden="true" />
                <span>{copiedEmail ? footer.ctaCopied : footer.ctaCopy}</span>
              </button>
            </div>
          </div>

          <form className="footer-contact-form" onSubmit={handleSubmit}>
            <div className="footer-form-head">
              <h3>{copy.formTitle}</h3>
            </div>

            <input
              type="checkbox"
              name="botcheck"
              checked={Boolean(formData.botcheck)}
              onChange={(e) => setFormData((prev) => ({ ...prev, botcheck: e.target.checked ? '1' : '' }))}
              className="sr-only"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="footer-form-row">
              <label className="footer-form-field">
                <span>{copy.nameLabel}</span>
                <input
                  type="text"
                  name="name"
                  required
                  className="brutal-input"
                  placeholder={copy.namePlaceholder}
                  value={formData.name}
                  onChange={handleChange}
                />
              </label>

              <label className="footer-form-field">
                <span>{copy.emailLabel}</span>
                <input
                  type="email"
                  name="email"
                  required
                  className="brutal-input"
                  placeholder={copy.emailPlaceholder}
                  value={formData.email}
                  onChange={handleChange}
                />
              </label>
            </div>

            <label className="footer-form-field">
              <span>{copy.messageLabel}</span>
              <textarea
                name="message"
                required
                rows={3}
                className="brutal-input brutal-textarea"
                placeholder={copy.messagePlaceholder}
                value={formData.message}
                onChange={handleChange}
              />
            </label>

            {feedback && (
              <p
                className={`form-feedback mono-text ${status === 'success' ? 'is-success' : 'is-error'}`}
                role="status"
                aria-live="polite"
              >
                {feedback}
              </p>
            )}

            <button
              type="submit"
              className="brutal-btn brutal-btn-purple footer-submit-btn"
              disabled={status === 'submitting'}
            >
              <i className="bi bi-send-fill" aria-hidden="true" />
              <span>{status === 'submitting' ? copy.submitting : copy.submit}</span>
            </button>
          </form>
        </div>

        <div className="footer-main">
          <div>
            <a className="brutal-brand brutal-brand-white" href="#beranda">
              <span className="brand-box">A</span>
              <span>
                {profile.brand}
                <span className="brand-dot-yellow">{profile.brandSuffix}</span>
              </span>
            </a>
            <p className="footer-tagline">{footer.tagline}</p>
          </div>

          <div className="footer-contact-col">
            <h3 className="footer-contact-title">{footer.contactTitle}</h3>
            <div className="footer-socials">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="social-box"
                aria-label="GitHub"
              >
                <i className="bi bi-github" aria-hidden="true" />
              </a>
              <a href={`mailto:${profile.email}`} className="social-box" aria-label="Email">
                <i className="bi bi-envelope-fill" aria-hidden="true" />
              </a>
            </div>
            <p className="footer-muted">Email: {profile.email}</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-muted">
            © {new Date().getFullYear()} {profile.name} — {footer.built}
          </p>
          <a href="#beranda" className="brutal-btn brutal-btn-yellow brutal-btn-sm">
            {footer.backToTop} <i className="bi bi-arrow-up" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
