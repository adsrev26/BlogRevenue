import React from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { SiteHeader } from '../App'
import { books } from './EbooksPage'
import NativeMobileBanner from '../components/NativeMobileBanner'
import './Downloading.css'

const DOWNLOAD_SECONDS = 30

function fileNameFromUrl(title, url) {
  const cleanTitle = title.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase()
  try {
    const pathname = new URL(url).pathname
    const originalName = pathname.split('/').pop()
    if (originalName && originalName.includes('.')) return originalName
  } catch {
    // Use the readable fallback name below.
  }
  return `${cleanTitle || 'ebook'}.pdf`
}

export default function Downloading() {
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const titleParam = searchParams.get('book')
  const book = location.state?.book || books.find((item) => item.title === titleParam) || books[0]
  const [seconds, setSeconds] = React.useState(DOWNLOAD_SECONDS)

  React.useEffect(() => {
    document.title = `Download ${book.title} PDF`
    let robots = document.querySelector('meta[name="robots"]')
    if (!robots) {
      robots = document.createElement('meta')
      robots.setAttribute('name', 'robots')
      document.head.appendChild(robots)
    }
    robots.setAttribute('content', 'noindex, nofollow')

    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute(
      'content',
      `Open the download page for ${book.title}, review the resource details, and download the available PDF after the waiting period.`,
    )
  }, [book.title])

  React.useEffect(() => {
    if (seconds === 0) return undefined
    const timer = window.setInterval(() => {
      setSeconds((current) => Math.max(0, current - 1))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [seconds === 0])

  const isReady = seconds === 0
  const progress = isReady ? 100 : (seconds / DOWNLOAD_SECONDS) * 100
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = isReady ? 0 : circumference * (1 - progress / 100)

  async function downloadBook() {
    const fileName = fileNameFromUrl(book.title, book.file)
    try {
      const response = await fetch(book.file)
      if (!response.ok) throw new Error('Download request failed')
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = fileName
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch {
      const link = document.createElement('a')
      link.href = book.file
      link.target = '_blank'
      link.rel = 'noreferrer'
      document.body.appendChild(link)
      link.click()
      link.remove()
    }
  }

  return (
    <div className="inner-page downloading-page">
      <SiteHeader dark />

      <main className="download-main">
        <Link className="back-link" to="/ebooks">
          <span aria-hidden="true">←</span> Back to e-books
        </Link>

        <section className={`download-panel ${isReady ? 'is-ready' : ''}`}>
          <div className="download-kicker-wrap">
            <span className={`download-kicker ${isReady ? 'ready' : ''}`}>
              <span className="status-dot" aria-hidden="true" />
              {isReady ? 'Resource ready' : 'Preparing resource details'}
            </span>
          </div>

          <h1 className="download-title">{book.title}</h1>
          <p className="download-subtitle">
            <span>{book.category}</span>
            <span className="dot-sep" aria-hidden="true">•</span>
            <span>{book.subtitle}</span>
          </p>

          <div
            className={`download-clock ${isReady ? 'is-complete' : ''}`}
            aria-label={isReady ? 'Download ready' : `${seconds} seconds remaining`}
          >
            <svg className="download-clock-svg" viewBox="0 0 120 120" role="img" aria-hidden="true">
              <circle className="download-clock-track" cx="60" cy="60" r={radius} />
              <circle
                className="download-clock-progress"
                cx="60"
                cy="60"
                r={radius}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
              />
            </svg>

            <div className="download-clock-center">
              {isReady ? (
                <div className="success-badge">
                  <img style={{background:'cover'}} src="https://uxwing.com/wp-content/themes/uxwing/download/checkmark-cross/confirm-icon.png"  alt="" />
                </div>
              ) : (
                <>
                  <strong className="countdown-number">{seconds}</strong>
                  <span className="countdown-label">seconds</span>
                </>
              )}
            </div>
          </div>

          <p className="download-status">
            {isReady
              ? 'The download control is available. Choose it to open or save the resource.'
              : 'The download control will become available after the short waiting period.'}
          </p>

          <button
            className={`download-ready-button ${isReady ? 'is-enabled' : ''}`}
            type="button"
            disabled={!isReady}
            onClick={downloadBook}
          >
            {isReady ? (
              <>
                <span>Download book</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3v12" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M5 21h14" />
                </svg>
              </>
            ) : (
              `Download available in ${seconds}s`
            )}
          </button>
        </section>
      </main>
      <footer className="downloading-mobile-ad-footer">
        <NativeMobileBanner />
      </footer>
    </div>
  )
}