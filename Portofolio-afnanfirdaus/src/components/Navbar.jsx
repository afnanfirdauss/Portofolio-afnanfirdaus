export default function Navbar({
  profile,
  navigation,
  ui,
  lang,
  theme,
  activeNav,
  mobileMenuOpen,
  setLang,
  setTheme,
  setActiveNav,
  setMobileMenuOpen,
}) {
  return (
    <nav className="brutal-navbar">
      <div className="brutal-container">
        <div className="navbar-inner">
          <a className="brutal-brand" href="#beranda">
            <span className="brand-box">A</span>
            <span>
              {profile.brand}
              <span className="brand-dot">{profile.brandSuffix}</span>
            </span>
          </a>

          <ul className="navbar-links" aria-label="Navigasi utama">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  className={`nav-link${activeNav === item.href ? ' active' : ''}`}
                  href={item.href}
                  onClick={() => setActiveNav(item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            <button
              type="button"
              className="brutal-btn brutal-btn-white brutal-btn-sm nav-control-btn"
              onClick={() => setLang((l) => (l === 'id' ? 'en' : 'id'))}
              aria-label={lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
              title={lang === 'id' ? 'English' : 'Bahasa Indonesia'}
            >
              {lang === 'id' ? 'EN' : 'ID'}
            </button>
            <button
              type="button"
              className="brutal-btn brutal-btn-white brutal-btn-sm nav-control-btn"
              onClick={() => setTheme((m) => (m === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              <i className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill'}`} aria-hidden="true" />
            </button>
            <a
              className="brutal-btn brutal-btn-yellow navbar-cta-desktop"
              href={`mailto:${profile.email}`}
            >
              {ui.talk} <i className="bi bi-arrow-up-right" aria-hidden="true" />
            </a>
            <button
              type="button"
              className="brutal-toggler"
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <i className={`bi ${mobileMenuOpen ? 'bi-x-lg' : 'bi-list'}`} />
            </button>
          </div>
        </div>

        <div className={`navbar-mobile-panel${mobileMenuOpen ? ' open' : ''}`}>
          {navigation.map((item) => (
            <a
              key={item.href}
              className={`nav-link${activeNav === item.href ? ' active' : ''}`}
              href={item.href}
              onClick={() => {
                setActiveNav(item.href)
                setMobileMenuOpen(false)
              }}
            >
              {item.label}
            </a>
          ))}
          <div className="navbar-mobile-controls">
            <button
              type="button"
              className="brutal-btn brutal-btn-white brutal-btn-sm nav-control-btn"
              onClick={() => setLang((l) => (l === 'id' ? 'en' : 'id'))}
            >
              {lang === 'id' ? 'EN' : 'ID'}
            </button>
            <button
              type="button"
              className="brutal-btn brutal-btn-white brutal-btn-sm nav-control-btn"
              onClick={() => setTheme((m) => (m === 'dark' ? 'light' : 'dark'))}
            >
              <i className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill'}`} aria-hidden="true" />
            </button>
          </div>
          <a
            className="brutal-btn brutal-btn-yellow"
            href={`mailto:${profile.email}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            {ui.talk} <i className="bi bi-arrow-up-right" aria-hidden="true" />
          </a>
        </div>
      </div>
    </nav>
  )
}