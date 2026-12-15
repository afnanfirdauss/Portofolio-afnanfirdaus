import { useRef } from 'react'
import goWisataThumb from '../assets/screenshots/gowisata.jpg'
import mediQueueThumb from '../assets/screenshots/mediqueue.jpg'
import jelajahThumb from '../assets/screenshots/jelajah-nusantara.png'
import todoListThumb from '../assets/screenshots/a-todolist.png'
import jadwalSholatThumb from '../assets/screenshots/aplikasi-jadwal-sholat.png'
import nuvaThumb from '../assets/screenshots/nuva-marketplace.jpg'
import SectionDecorations from './SectionDecorations.jsx'

const PROJECT_THUMBS = {
  GoWisata: goWisataThumb,
  MediQueue: mediQueueThumb,
  'Jelajah Nusantara': jelajahThumb,
  'A-To-DoList': todoListThumb,
  'Al-Hilal Jadwal Sholat': jadwalSholatThumb,
  'NUVA Marketplace': nuvaThumb,
}

export default function Projects({
  projectSection,
  filteredProjects,
  filter,
  search,
  ui,
  setFilter,
  setSearch,
  setSelectedProject,
}) {
  const trackRef = useRef(null)

  const scrollByCard = (direction) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector('.project-card')
    const cardWidth = card ? card.offsetWidth : 320
    const gap = 24
    track.scrollBy({ left: direction * (cardWidth + gap), behavior: 'smooth' })
  }

  return (
    <section className="section-padding border-top-thick" id="proyek">
      <SectionDecorations variant="projects" />
      <div className="brutal-container">
        <div className="portfolio-header-row scroll-reveal">
          <div>
            <span className="section-tag tag-teal">{projectSection.kicker}</span>
            <h2 className="section-title">
              {projectSection.heading} <em>{projectSection.headingEm}</em>
            </h2>
            <p className="section-desc">{projectSection.description}</p>
          </div>
          <div className="project-slider-nav" aria-label="Geser proyek">
            <button
              type="button"
              className="brutal-btn brutal-btn-white brutal-btn-sm project-nav-btn"
              onClick={() => scrollByCard(-1)}
              aria-label="Proyek sebelumnya"
            >
              <i className="bi bi-arrow-left" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="brutal-btn brutal-btn-yellow brutal-btn-sm project-nav-btn"
              onClick={() => scrollByCard(1)}
              aria-label="Proyek berikutnya"
            >
              <i className="bi bi-arrow-right" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="portfolio-controls">
          <div className="filter-group" role="group" aria-label="Filter proyek">
            {projectSection.filters.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`brutal-filter-btn${filter === item.id ? ' active' : ''}`}
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <label>
            <span className="sr-only">{projectSection.searchPlaceholder}</span>
            <input
              type="search"
              className="brutal-search-input"
              value={search}
              placeholder={projectSection.searchPlaceholder}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
        </div>

        <p className="result-count" aria-live="polite">
          {filteredProjects.length} {ui.projectsShown}
        </p>

        <div className="project-grid" ref={trackRef}>
          {filteredProjects.map((project) => {
            const thumbSrc = PROJECT_THUMBS[project.name]
            return (
              <article
                className="brutal-card project-card scroll-reveal"
                key={project.name}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedProject(project) } }}
                tabIndex={0}
                role="button"
                aria-label={`${projectSection.labels.detail} ${project.name}`}
              >
                <div className={`project-thumb${thumbSrc ? '' : ' thumb-teal'}`}>
                  {thumbSrc ? (
                    <img
                      src={thumbSrc}
                      alt={`Tampilan ${project.name}`}
                      className="project-thumb-img"
                      loading="lazy"
                    />
                  ) : (
                    <div className="project-thumb-fallback">
                      <i className="bi bi-window-stack" aria-hidden="true" />
                      <span>{project.name}</span>
                    </div>
                  )}
                  <span className="project-cat-badge">{project.type}</span>
                </div>

                <div className="project-card-body">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>

                  <div className="mini-tech-list" aria-label="Teknologi yang digunakan">
                    {project.tech.map((tech) => (
                      <span className="mini-tech" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-card-actions">
                    <button
                      type="button"
                      className="brutal-btn brutal-btn-white brutal-btn-sm"
                      onClick={(e) => { e.stopPropagation(); setSelectedProject(project) }}
                    >
                      {projectSection.labels.detail}{' '}
                      <i className="bi bi-eye" aria-hidden="true" />
                    </button>
                    <a
                      className="brutal-btn brutal-btn-yellow brutal-btn-sm"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${projectSection.labels.repository} ${project.name}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      GitHub <i className="bi bi-arrow-up-right" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {filteredProjects.length === 0 && (
          <div className="brutal-card empty-state" style={{ marginTop: '20px' }}>
            {projectSection.empty}
          </div>
        )}
      </div>
    </section>
  )
}
