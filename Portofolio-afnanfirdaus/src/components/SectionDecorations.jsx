export default function SectionDecorations({ variant = 'default' }) {
  return (
    <div className={`section-decor-layer decor-${variant}`} aria-hidden="true">
      {variant === 'hero' && (
        <>
          <svg className="decor-shape decor-star-tl" viewBox="0 0 64 64" fill="none">
            <path
              d="M32 4L39.5 24.5L60 32L39.5 39.5L32 60L24.5 39.5L4 32L24.5 24.5L32 4Z"
              fill="#FFDE59"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </svg>
          <span className="decor-badge decor-code-bl mono-text">&lt;/&gt;</span>
          <svg className="decor-shape decor-squiggle-br" viewBox="0 0 120 36" fill="none">
            <path
              d="M4 18C14 4 24 4 34 18C44 32 54 32 64 18C74 4 84 4 94 18C104 32 110 26 116 18"
              stroke="#7C5CFF"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
        </>
      )}

      {variant === 'services' && (
        <>
          <span className="decor-block decor-block-teal" />
          <svg className="decor-shape decor-star-tr" viewBox="0 0 64 64" fill="none">
            <path
              d="M32 4L39.5 24.5L60 32L39.5 39.5L32 60L24.5 39.5L4 32L24.5 24.5L32 4Z"
              fill="#FF6B6B"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </svg>
        </>
      )}

      {variant === 'about' && (
        <>
          <span className="decor-badge decor-tag-tr mono-text">UI + DEV</span>
          <svg className="decor-shape decor-dots-bl" viewBox="0 0 68 68" fill="none">
            <circle cx="10" cy="10" r="5" fill="#7C5CFF" />
            <circle cx="34" cy="10" r="5" fill="#7C5CFF" />
            <circle cx="58" cy="10" r="5" fill="#7C5CFF" />
            <circle cx="10" cy="34" r="5" fill="#FFDE59" />
            <circle cx="34" cy="34" r="5" fill="#FFDE59" />
            <circle cx="58" cy="34" r="5" fill="#FFDE59" />
            <circle cx="10" cy="58" r="5" fill="#4ECDC4" />
            <circle cx="34" cy="58" r="5" fill="#4ECDC4" />
            <circle cx="58" cy="58" r="5" fill="#4ECDC4" />
          </svg>
        </>
      )}

      {variant === 'skills' && (
        <>
          <span className="decor-badge decor-code-tr mono-text">{'{ }'}</span>
          <span className="decor-block decor-block-yellow" />
        </>
      )}

      {variant === 'certificates' && (
        <>
          <svg className="decor-shape decor-star-tl" viewBox="0 0 64 64" fill="none">
            <path
              d="M32 4L39.5 24.5L60 32L39.5 39.5L32 60L24.5 39.5L4 32L24.5 24.5L32 4Z"
              fill="#4ECDC4"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </svg>
          <span className="decor-badge decor-tag-br mono-text">100% VERIFIED</span>
        </>
      )}

      {variant === 'journey' && (
        <>
          <svg className="decor-shape decor-star-tl" viewBox="0 0 64 64" fill="none">
            <path
              d="M32 4L39.5 24.5L60 32L39.5 39.5L32 60L24.5 39.5L4 32L24.5 24.5L32 4Z"
              fill="#7C5CFF"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </svg>
          <span className="decor-badge decor-tag-br mono-text">LEARN / BUILD</span>
        </>
      )}

      {variant === 'projects' && (
        <>
          <svg className="decor-shape decor-squiggle-tr" viewBox="0 0 120 36" fill="none">
            <path
              d="M4 18C14 4 24 4 34 18C44 32 54 32 64 18C74 4 84 4 94 18C104 32 110 26 116 18"
              stroke="#FF6B6B"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
          <span className="decor-block decor-block-purple" />
        </>
      )}
    </div>
  )
}
