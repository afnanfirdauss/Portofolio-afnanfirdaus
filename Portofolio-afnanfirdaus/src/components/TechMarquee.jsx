export default function TechMarquee({ items }) {
  return (
    <section className="tech-marquee-section border-top-thick" aria-label="Teknologi yang digunakan">
      <div className="skills-marquee">
        <div className="skills-track">
          {items.map((skill) => (
            <div className="skill-card" key={skill.name}>
              <img src={skill.icon} alt="" className="skill-icon" loading="lazy" />
              <span className="skill-name">{skill.name}</span>
            </div>
          ))}
          {items.map((skill) => (
            <div className="skill-card" key={`${skill.name}-dup`} aria-hidden="true">
              <img src={skill.icon} alt="" className="skill-icon" loading="lazy" />
              <span className="skill-name">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}