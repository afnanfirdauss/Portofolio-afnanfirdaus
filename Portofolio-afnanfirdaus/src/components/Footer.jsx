export default function Footer({ profile, footer, copiedEmail, handleCopyEmail }) {
  return (
    <footer className="brutal-footer border-top-thick" id="kontak">
      <div className="brutal-container">
        <div className="brutal-card footer-cta bg-yellow scroll-reveal">
          <div>
            <h2>{footer.ctaTitle}</h2>
            <p>{footer.ctaDesc}</p>
          </div>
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