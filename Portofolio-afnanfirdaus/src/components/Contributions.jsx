import { useEffect, useState } from 'react'

const GITHUB_USERNAME = 'afnanfirdauss'
const PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`
const ENDPOINT = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`
const CACHE_KEY = 'afnan.contributions.v1'
const CACHE_TTL = 30 * 60 * 1000

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed.fetchedAt !== 'number') return null
    if (!Array.isArray(parsed.contributions)) return null
    if (Date.now() - parsed.fetchedAt > CACHE_TTL) return null
    return parsed
  } catch {
    return null
  }
}

function writeCache(data) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data))
  } catch {
    // Storage can be blocked; live data still renders for this session.
  }
}

function buildWeeks(contributions) {
  const leading = new Date(`${contributions[0].date}T00:00:00`).getDay()
  const cells = Array(leading).fill(null).concat(contributions)
  const weeks = []

  for (let index = 0; index < cells.length; index += 7) {
    weeks.push(cells.slice(index, index + 7))
  }

  return weeks
}

export default function Contributions({ copy, lang }) {
  const [state, setState] = useState(() => {
    const cached = readCache()
    return cached
      ? { data: cached, status: 'ready' }
      : { data: null, status: 'loading' }
  })
  const { data, status } = state

  useEffect(() => {
    if (readCache()) return undefined

    let active = true
    const controller = new AbortController()

    const load = async () => {
      try {
        const response = await fetch(ENDPOINT, { signal: controller.signal })
        if (!response.ok) throw new Error('Contribution request failed')

        const payload = await response.json()
        if (!Array.isArray(payload.contributions) || !payload.contributions.length) {
          throw new Error('Contribution payload is empty')
        }

        const sum = payload.contributions.reduce((total, day) => total + (day.count || 0), 0)
        const next = {
          total: Number.isFinite(payload.total?.lastYear) ? payload.total.lastYear : sum,
          contributions: payload.contributions,
          fetchedAt: Date.now(),
        }

        if (!active) return
        writeCache(next)
        setState({ data: next, status: 'ready' })
      } catch (error) {
        if (!active || error.name === 'AbortError') return
        setState((previous) => ({ ...previous, status: 'error' }))
      }
    }

    load()

    return () => {
      active = false
      controller.abort()
    }
  }, [])

  const locale = lang === 'en' ? 'en-US' : 'id-ID'
  const numberFormatter = new Intl.NumberFormat(locale)
  const dateFormatter = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
  const monthFormatter = new Intl.DateTimeFormat(locale, { month: 'short' })
  const weekdayLabels = lang === 'en' ? ['Mon', 'Wed', 'Fri'] : ['Sen', 'Rab', 'Jum']

  const weeks = data ? buildWeeks(data.contributions) : []

  const months = []
  let lastMonth = -1
  weeks.forEach((week, index) => {
    const first = week.find(Boolean)
    if (!first) return
    const date = new Date(`${first.date}T00:00:00`)
    if (date.getMonth() !== lastMonth) {
      months.push({ index, label: monthFormatter.format(date) })
      lastMonth = date.getMonth()
    }
  })

  const describeDay = (day) => {
    const date = dateFormatter.format(new Date(`${day.date}T00:00:00`))
    return (lang === 'en'
      ? day.count > 0
        ? '{count} contributions on {date}'
        : 'No contributions on {date}'
      : day.count > 0
        ? '{count} kontribusi pada {date}'
        : 'Tidak ada kontribusi pada {date}'
    )
      .replace('{count}', numberFormatter.format(day.count))
      .replace('{date}', date)
  }

  return (
    <section className="section-padding contrib-section border-top-thick" id="kontribusi" aria-label={copy.aria}>
      <div className="brutal-container">
        <div className="section-header scroll-reveal">
          <span className="section-tag tag-coral">{copy.kicker}</span>
          <h2 className="section-title">
            {copy.heading} <em>{copy.headingEm}</em>
          </h2>
          <p className="section-desc">{copy.description}</p>
        </div>

        <div className="brutal-card contrib-card scroll-reveal">
          {status === 'ready' && (
            <div className="contrib-scroll">
              <div className="contrib-chart">
                <div className="contrib-corner" aria-hidden="true" />

                <div
                  className="contrib-months"
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
                  aria-hidden="true"
                >
                  {months.map((month) => (
                    <span key={`${month.index}-${month.label}`} style={{ gridColumnStart: month.index + 1 }}>
                      {month.label}
                    </span>
                  ))}
                </div>

                <div className="contrib-weekdays" aria-hidden="true">
                  {weekdayLabels.map((weekday, index) => (
                    <span key={weekday} style={{ gridRow: index * 2 + 2 }}>
                      {weekday}
                    </span>
                  ))}
                </div>

                <div
                  className="contrib-weeks"
                  role="img"
                  aria-label={copy.aria}
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
                >
                  {weeks.map((week, weekIndex) => (
                    <div className="contrib-week" key={weekIndex} aria-hidden="true">
                      {Array.from({ length: 7 }).map((_, dayIndex) => {
                        const day = week[dayIndex]
                        if (!day) {
                          return <span className="contrib-cell is-empty" key={dayIndex} />
                        }

                        const level = Math.min(4, Math.max(0, day.level ?? 0))
                        return (
                          <span
                            className={`contrib-cell level-${level}`}
                            key={dayIndex}
                            title={describeDay(day)}
                          />
                        )
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {status === 'loading' && (
            <div
              className="contrib-weeks contrib-skeleton"
              style={{ gridTemplateColumns: 'repeat(53, minmax(0, 1fr))' }}
              aria-hidden="true"
            >
              {Array.from({ length: 53 }).map((_, weekIndex) => (
                <div className="contrib-week" key={weekIndex}>
                  {Array.from({ length: 7 }).map((_, dayIndex) => (
                    <span className="contrib-cell level-0" key={dayIndex} />
                  ))}
                </div>
              ))}
            </div>
          )}

          {status === 'error' && (
            <a
              className="contrib-error"
              href={PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              aria-label={copy.aria}
            >
              <i className="bi bi-github" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
