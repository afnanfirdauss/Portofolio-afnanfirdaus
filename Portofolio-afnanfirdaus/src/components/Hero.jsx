import profilePhoto from '../assets/anang.jpeg'
import SectionDecorations from './SectionDecorations.jsx'

const PILL_VARIANTS = ['pill-yellow', 'pill-purple', 'pill-teal', 'pill-coral']

export default function Hero({ hero, profile, wordIndex }) {
  return (
    <header className="hero-section" id="beranda">
      <SectionDecorations variant="hero" />
      <div className="brutal-container">
        <div className="hero-grid">
          <div>
            <div className="hero-badge">
              <span className="status-dot" aria-hidden="true" />
              <span>{hero.availability}</span>
            </div>

            <h1 className="hero-title">
              {hero.title[0]}{' '}
              <span className="highlight-yellow">{hero.title[1]}</span>{' '}
              <span className="highlight-purple">{hero.title[2]}</span>
            </h1>

            <p className="hero-subtitle">{hero.intro}</p>

            <p className="hero-rotating" aria-live="polite">
              {hero.rotatingPrefix}{' '}
              <strong>{hero.rotatingWords[wordIndex]}</strong>
            </p>

            <div className="hero-actions">
              <a className="brutal-btn brutal-btn-purple brutal-btn-lg" href="#proyek">
                {hero.primaryCta} <i className="bi bi-grid-fill" aria-hidden="true" />
              </a>
              <a
                className="brutal-btn brutal-btn-white brutal-btn-lg"
                href={`mailto:${profile.email}`}
              >
                {hero.secondaryCta} <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </a>
            </div>

            <div className="hero-metrics">
              {hero.stats.map((stat, idx) => (
                <div key={stat.label} style={{ display: 'contents' }}>
                  {idx > 0 && <div className="metric-divider" aria-hidden="true" />}
                  <div>
                    <div className="metric-number">
                      {stat.value}
                      {stat.suffix}
                    </div>
                    <div className="metric-label">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual-wrapper">
            <div className="brutal-card hero-window">
              <div className="window-topbar">
                <div className="window-dots" aria-hidden="true">
                  <span className="win-dot win-red" />
                  <span className="win-dot win-yellow" />
                  <span className="win-dot win-green" />
                </div>
                <span className="mono-text" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                  {profile.role}
                </span>
              </div>

              <div className="hero-window-body">
                <div className="hero-photo-frame">
                  <img
                    src={profilePhoto}
                    className="hero-profile-photo"
                    alt={`Foto profil ${profile.name}`}
                  />
                  <span className="hero-photo-caption mono-text">afnan.dev / profil</span>
                </div>

                <div className="tech-pills-wrap" aria-label="Teknologi utama">
                  {hero.tags.map((tag, index) => (
                    <span
                      key={tag}
                      className={`tech-pill ${PILL_VARIANTS[index % PILL_VARIANTS.length]}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="floating-sticker sticker-top">
              <i className="bi bi-lightning-charge-fill" aria-hidden="true" /> Fast &amp; Clean
            </div>
            <div className="floating-sticker sticker-bottom">
              <i className="bi bi-palette-fill" aria-hidden="true" /> UI/UX First
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}