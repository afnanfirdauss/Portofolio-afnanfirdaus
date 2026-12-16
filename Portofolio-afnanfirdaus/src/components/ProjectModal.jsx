import { useEffect } from 'react'
import { createPortal } from 'react-dom'

export default function ProjectModal({ project, projectSection, ui, onClose }) {
  useEffect(() => {
    if (!project) return undefined
    const originalOverflow = document.body.style.overflow
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }
    return () => {
      document.body.style.overflow = originalOverflow
      document.body.style.paddingRight = ''
    }
  }, [project])

  if (!project) return null

  return createPortal(
    <div
      className="brutal-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="projectModalTitle"
      onClick={onClose}
    >
      <div className="brutal-modal" onClick={(event) => event.stopPropagation()}>
        <div className="brutal-modal-header bg-yellow">
          <div>
            <span className="mono-text" style={{ fontSize: '0.78rem', fontWeight: 700 }}>
              {project.type} · {project.year}
            </span>
            <h3 id="projectModalTitle">{project.name}</h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Tutup"
            onClick={onClose}
          >
            <i className="bi bi-x-lg" />
          </button>
        </div>

        <div className="brutal-modal-body">
          <p>{project.description}</p>

          <div className="modal-highlight-box">
            <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
              <i className="bi bi-stars" aria-hidden="true" /> {projectSection.labels.highlights}
            </div>
            <ul>
              {project.highlights.map((item) => (
                <li key={item} style={{ fontSize: '0.9rem' }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <dl className="modal-detail-dl">
            {project.detail && (
              <>
                <div>
                  <dt>{projectSection.labels.challenge}</dt>
                  <dd>{project.detail.challenge}</dd>
                </div>
                <div>
                  <dt>{projectSection.labels.solution}</dt>
                  <dd>{project.detail.solution}</dd>
                </div>
                <div>
                  <dt>{projectSection.labels.result}</dt>
                  <dd>{project.detail.result}</dd>
                </div>
              </>
            )}
            <div>
              <dt>{projectSection.labels.role}</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>{projectSection.labels.stack}</dt>
              <dd>{project.tech.join(', ')}</dd>
            </div>
          </dl>

          {project.caseStudy && (
            <section className="modal-case-study">
              <h4 className="modal-case-study-title">
                <i className="bi bi-journal-text" aria-hidden="true" />
                {projectSection.caseStudy.title}
              </h4>

              <div>
                <h5>{projectSection.caseStudy.overview}</h5>
                <p>{project.caseStudy.overview}</p>
              </div>

              <div className="modal-case-grid">
                <div>
                  <h5>{projectSection.caseStudy.goals}</h5>
                  <ul>
                    {project.caseStudy.goals.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h5>{projectSection.caseStudy.impact}</h5>
                  <ul>
                    {project.caseStudy.impact.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h5>{projectSection.caseStudy.process}</h5>
                <ol className="modal-case-process">
                  {project.caseStudy.process.map((step, index) => (
                    <li key={step.title}>
                      <span className="modal-case-step-num" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <strong>{step.title}</strong>
                        <p>{step.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h5>{projectSection.caseStudy.features}</h5>
                <ul className="modal-case-features">
                  {project.caseStudy.features.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-case-lesson">
                <i className="bi bi-lightbulb" aria-hidden="true" />
                <div>
                  <h5>{projectSection.caseStudy.lesson}</h5>
                  <p>{project.caseStudy.lesson}</p>
                </div>
              </div>
            </section>
          )}
        </div>

        <div className="brutal-modal-footer">
          <a
            className="brutal-btn brutal-btn-yellow brutal-btn-sm"
            href={project.github}
            target="_blank"
            rel="noreferrer"
          >
            {projectSection.labels.repository}{' '}
            <i className="bi bi-arrow-up-right" aria-hidden="true" />
          </a>

          <button
            type="button"
            className="brutal-btn brutal-btn-dark brutal-btn-sm"
            onClick={onClose}
          >
            {ui.close}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}