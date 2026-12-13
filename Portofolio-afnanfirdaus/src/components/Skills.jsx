import SectionDecorations from './SectionDecorations.jsx'

export default function Skills({ skills }) {
  return (
    <section className="section-padding skills-section border-top-thick" id="keahlian">
      <SectionDecorations variant="skills" />
      <div className="brutal-container">
        <div className="section-header scroll-reveal">
          <span className="section-tag tag-coral">{skills.kicker}</span>
          <h2 className="section-title">
            {skills.heading} <em>{skills.headingEm}</em>
          </h2>
          <p className="section-desc mono-text" style={{ fontSize: '0.85rem', fontWeight: 700 }}>
            {skills.stackLabel}
          </p>
        </div>

        <div className="skills-box scroll-reveal">
          <ul className="skills-list">
            {skills.items.map((skill) => (
              <li className="skill-badge" key={skill.name}>
                <img src={skill.icon} alt="" className="skill-badge-icon" loading="lazy" />
                <span className="skill-badge-name">{skill.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
