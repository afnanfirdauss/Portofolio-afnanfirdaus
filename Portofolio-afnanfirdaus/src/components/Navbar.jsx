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
  const contactLabel = lang === 'en' ? 'Contact' : 'Kontak'
  const navItems = [...navigation, { label: contactLabel, href: '#kontak' }]

  return (
    <nav className="brutal-navbar" aria-label="Navigasi utama">
      <div className="navbar-pill-wrap">
        <div className="navbar-top-row">
          <a
            className="brutal-brand navbar-left-brand"
            href="#beranda"
            onClick={() => setActiveNav('#beranda')}
          >
            <span className="brand-box">A</span>
            <span>
              {profile.brand}
              <span className="brand-dot">{profile.brandSuffix}</span>
            </span>
          </a>
        </div>
      </div>

      <div className="navbar-floating-center">
        <div className="navbar-pill">
          <a
            className="navbar-pill-brand"
            href="#beranda"
            aria-label={`${profile.brand}${profile.brandSuffix}`}
            onClick={() => setActiveNav('#beranda')}
          >
            <span className="brand-circle">A</span>
          </a>

          <ul className="navbar-links">
            {navItems.map((item) => (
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
              className="nav-pill-icon-btn"
              onClick={() => setLang((l) => (l === 'id' ? 'en' : 'id'))}
              aria-label={lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
              title={lang === 'id' ? 'English' : 'Bahasa Indonesia'}
            >
              {lang === 'id' ? 'EN' : 'ID'}
            </button>
            <button
              type="button"
              className="nav-pill-icon-btn"
              onClick={() => setTheme((m) => (m === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              <i
                className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill'}`}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              className={`brutal-toggler${mobileMenuOpen ? ' is-open' : ''}`}
              aria-label={mobileMenuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
              aria-expanded={mobileMenuOpen}
              aria-controls="navbar-mobile-panel"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <span className="toggler-icon" aria-hidden="true">
                <span className="toggler-bar" />
                <span className="toggler-bar" />
                <span className="toggler-bar" />
              </span>
            </button>
          </div>
        </div>

        <div
          id="navbar-mobile-panel"
          className={`navbar-mobile-panel${mobileMenuOpen ? ' open' : ''}`}
          aria-hidden={!mobileMenuOpen}
        >
          {navItems.map((item) => (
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
              <i
                className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill'}`}
                aria-hidden="true"
              />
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
