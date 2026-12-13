import { useEffect, useMemo, useRef, useState } from 'react'
import { content, skillMarquee } from '../content.js'
import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import TechMarquee from '../components/TechMarquee.jsx'
import Services from '../components/Services.jsx'
import About from '../components/About.jsx'
import Skills from '../components/Skills.jsx'
import Certificates from '../components/Certificates.jsx'
import Projects from '../components/Projects.jsx'
import Footer from '../components/Footer.jsx'
import ProjectModal from '../components/ProjectModal.jsx'
import CustomCursor from '../components/CustomCursor.jsx'

export default function Home() {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [activeNav, setActiveNav] = useState('#beranda')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('afnan.lang') === 'en' ? 'en' : 'id'
    } catch {
      return 'id'
    }
  })
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('afnan.theme') === 'light' ? 'light' : 'dark'
    } catch {
      return 'dark'
    }
  })

  const t = content[lang]
  const { profile, navigation, hero, about, services, skills, certificates, projectSection, projects, footer, ui } = t

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    try {
      localStorage.setItem('afnan.theme', theme)
    } catch {}
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'id'
    try {
      localStorage.setItem('afnan.lang', lang)
    } catch {}
  }, [lang])

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((index) => (index + 1) % hero.rotatingWords.length)
    }, 2400)

    return () => clearInterval(interval)
  }, [hero.rotatingWords.length])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const scrollDirRef = useRef('down')
  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (y !== lastY) {
        scrollDirRef.current = y > lastY ? 'down' : 'up'
        lastY = y
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    const elements = document.querySelectorAll('.scroll-reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target
          if (entry.isIntersecting) {
            el.classList.remove('is-visible', 'dir-up', 'dir-down')
            const dir = scrollDirRef.current === 'down' ? 'dir-down' : 'dir-up'
            el.classList.add(dir)
            requestAnimationFrame(() => {
              el.classList.add('is-visible')
            })
          } else {
            el.classList.remove('is-visible', 'dir-up', 'dir-down')
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    elements.forEach((el) => observer.observe(el))
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [lang])

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase()

    return projects.filter((project) => {
      const matchesCategory = filter === 'all' || project.category === filter
      const matchesSearch =
        !query ||
        [project.name, project.type, project.description, ...project.tech]
          .join(' ')
          .toLowerCase()
          .includes(query)

      return matchesCategory && matchesSearch
    })
  }, [filter, search, projects])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <div className="portfolio">
      <CustomCursor />
      <Navbar
        profile={profile}
        navigation={navigation}
        ui={ui}
        lang={lang}
        theme={theme}
        activeNav={activeNav}
        mobileMenuOpen={mobileMenuOpen}
        setLang={setLang}
        setTheme={setTheme}
        setActiveNav={setActiveNav}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <main>
        <Hero hero={hero} profile={profile} wordIndex={wordIndex} />
        <TechMarquee items={skillMarquee} />
        <About about={about} profile={profile} lang={lang} />
        <Services services={services} />
        <Skills skills={skills} />
        <Certificates certificates={certificates} />
        <Projects
          projectSection={projectSection}
          filteredProjects={filteredProjects}
          filter={filter}
          search={search}
          ui={ui}
          setFilter={setFilter}
          setSearch={setSearch}
          setSelectedProject={setSelectedProject}
        />
      </main>

      <Footer
        profile={profile}
        footer={footer}
        lang={lang}
        copiedEmail={copiedEmail}
        handleCopyEmail={handleCopyEmail}
      />

      <ProjectModal
        project={selectedProject}
        projectSection={projectSection}
        ui={ui}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}