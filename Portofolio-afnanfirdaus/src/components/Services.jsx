import SectionDecorations from './SectionDecorations.jsx'

const SERVICE_ICON_CLASSES = [
  { bg: 'icon-yellow', icon: 'bi-brush-fill' },
  { bg: 'icon-purple', icon: 'bi-phone-fill' },
  { bg: 'icon-teal', icon: 'bi-palette-fill' },
  { bg: 'icon-coral', icon: 'bi-code-slash' },
]

export default function Services({ services }) {
  return (
    <section className="section-padding border-top-thick" id="layanan">
      <SectionDecorations variant="services" />
      <div className="brutal-container">
        <div className="section-header section-header-center scroll-reveal">
          <span className="section-tag tag-yellow">{services.kicker}</span>
          <h2 className="section-title">{services.heading}</h2>
          <p className="section-desc">{services.description}</p>
        </div>

        <div className="services-grid">
          {services.items.map((service, index) => {
            const iconMeta = SERVICE_ICON_CLASSES[index % SERVICE_ICON_CLASSES.length]
            return (
              <article className="brutal-card feature-card scroll-reveal" key={service.title}>
                <div className="feature-card-top">
                  <div className={`feature-icon ${iconMeta.bg}`}>
                    <i className={`bi ${iconMeta.icon}`} aria-hidden="true" />
                  </div>
                  <span className="feature-num">{service.number}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}