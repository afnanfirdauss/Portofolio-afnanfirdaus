import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import sertifikatImg from '../assets/sertifikat/sertifikat.jpeg'
import revouCertImg from '../assets/sertifikat/revou-coding-camp.png'
import SectionDecorations from './SectionDecorations.jsx'

const CERT_IMAGES = {
  python: sertifikatImg,
  revou: revouCertImg,
}

export default function Certificates({ certificates }) {
  const [selectedImage, setSelectedImage] = useState(null)

  useEffect(() => {
    if (!selectedImage) return undefined
    const originalOverflow = document.body.style.overflow
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedImage(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = originalOverflow
      document.body.style.paddingRight = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedImage])

  const gridClass =
    certificates.items.length === 1
      ? 'certificates-grid certificates-grid-single'
      : certificates.items.length === 2
        ? 'certificates-grid certificates-grid-two'
        : 'certificates-grid'

  return (
    <section className="section-padding border-top-thick" id="sertifikat">
      <SectionDecorations variant="certificates" />
      <div className="brutal-container">
        <div className="section-header section-header-center scroll-reveal">
          <span className="section-tag tag-purple">{certificates.kicker}</span>
          <h2 className="section-title">
            {certificates.heading} <em>{certificates.headingEm}</em>
          </h2>
          <p className="section-desc">{certificates.description}</p>
        </div>

        <div className={gridClass}>
          {certificates.items.map((cert) => {
            const imageSrc = CERT_IMAGES[cert.fileKey] || cert.image || sertifikatImg
            return (
              <button
                type="button"
                className="brutal-card certificate-card certificate-card-button scroll-reveal"
                key={cert.fileKey}
                onClick={() => setSelectedImage({ src: imageSrc, title: cert.title })}
              >
                <div className="certificate-image-wrap">
                  <img
                    src={imageSrc}
                    alt={cert.title}
                    className="certificate-image"
                    loading="lazy"
                  />
                  <span className="certificate-view-hint">
                    <i className="bi bi-zoom-in" aria-hidden="true" /> {certificates.view}
                  </span>
                </div>
                <div className="certificate-body">
                  <p className="certificate-issuer mono-text">
                    {cert.issuer} · {cert.year}
                  </p>
                  <h3>{cert.title}</h3>
                  <p className="certificate-credential">{cert.credential}</p>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {selectedImage &&
        createPortal(
          <div
            className="brutal-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.title}
            onClick={() => setSelectedImage(null)}
          >
            <div className="certificate-lightbox" onClick={(event) => event.stopPropagation()}>
              <button
                type="button"
                className="modal-close-btn certificate-lightbox-close"
                aria-label="Tutup"
                onClick={() => setSelectedImage(null)}
              >
                <i className="bi bi-x-lg" />
              </button>
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="certificate-lightbox-image"
              />
            </div>
          </div>,
          document.body,
        )}
    </section>
  )
}
