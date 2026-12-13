import SectionDecorations from './SectionDecorations.jsx'

export default function Experience({ journey }) {
  return (
    <section className="section-padding journey-section border-top-thick" id="perjalanan">
      <SectionDecorations variant="journey" />
      <div className="brutal-container">
        <div className="section-header scroll-reveal">
          <span className="section-tag tag-teal">{journey.kicker}</span>
          <h2 className="section-title">
            {journey.heading} <em>{journey.headingEm}</em>
          </h2>
          <p className="section-desc">{journey.description}</p>
        </div>

        <div className="journey-timeline-wrap">
          <p className="journey-label mono-text">{journey.timelineLabel}</p>

          <ol className="journey-timeline">
            {journey.items.map((item, index) => (
              <li className="journey-item scroll-reveal" key={`${item.period}-${item.title}`}>
                <span className="journey-marker mono-text" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <article className="brutal-card journey-card">
                  <div className="journey-meta">
                    <span className={`journey-type type-${item.kind}`}>{item.type}</span>
                    <span className="journey-period mono-text">{item.period}</span>
                  </div>

                  <h3>{item.title}</h3>
                  <p className="journey-org">{item.org}</p>
                  <p className="journey-desc">{item.description}</p>

                  <div className="mini-tech-list" aria-label="Tags">
                    {item.tags.map((tag) => (
                      <span className="mini-tech" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
