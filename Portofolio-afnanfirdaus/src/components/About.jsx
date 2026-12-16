import SectionDecorations from './SectionDecorations.jsx'

export default function About({ about, profile, lang }) {
  return (
    <section className="section-padding about-section border-top-thick" id="tentang">
      <SectionDecorations variant="about" />
      <div className="brutal-container">
        <div className="about-grid">
          <div className="brutal-card about-card-visual scroll-reveal">
            <span className="about-shape about-shape-star" aria-hidden="true">✦</span>
            <span className="about-shape about-shape-code mono-text" aria-hidden="true">&lt;/&gt;</span>
            <div className="about-frame">
              <div className="about-profile-head">
                <div className="about-avatar">A</div>
                <div>
                  <h3 style={{ fontSize: '1.15rem' }}>{profile.name}</h3>
                  <span className="mono-text" style={{ fontSize: '0.8rem' }}>
                    {profile.role}
                  </span>
                </div>
              </div>

              <hr className="about-divider" />

              <dl className="about-facts-list">
                {about.quickFacts.map((fact) => (
                  <div className="about-fact-row" key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="about-meta-bottom mono-text">
                <span>
                  <i className="bi bi-geo-alt-fill" aria-hidden="true" /> {profile.location.split(' — ')[0]}
                </span>
                <span className="badge-mini">{lang === 'id' ? 'ID / EN' : 'EN / ID'}</span>
              </div>
            </div>
          </div>

          <div className="scroll-reveal">
            <span className="section-tag tag-purple">{about.kicker}</span>
            <h2 className="section-title">
              {about.heading} <em>{about.headingEm}</em>
            </h2>

            <article className="brutal-card about-paragraph-card">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </article>

            <div className="about-stats-grid">
              {about.stats.map((stat) => (
                <div className="about-check-item" key={stat.label}>
                  <div className="about-stat-val">
                    {stat.value}
                    {stat.suffix}
                  </div>
                  <div className="about-stat-lbl">{stat.label}</div>
                </div>
              ))}
            </div>

            <a className="brutal-btn brutal-btn-dark" href={`mailto:${profile.email}`}>
              {about.link} <i className="bi bi-arrow-up-right" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}