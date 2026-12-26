import React from 'react'
import { BrowserRouter, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'

const HomePage = React.lazy(() => import('./pages/HomePage'))
const McqHome = React.lazy(() => import('./pages/McqHome'))
const Cpp = React.lazy(() => import('./pages/mcq/Cpp'))
const Networking = React.lazy(() => import('./pages/mcq/Networking'))
const Warehousing = React.lazy(() => import('./pages/mcq/Warehousing'))
const EbooksPage = React.lazy(() => import('./pages/EbooksPage'))
const Downloading = React.lazy(() => import('./pages/Downloading'))
const AttendenceHelper = React.lazy(() => import('./pages/AttendenceHelper'))
const BlogPage = React.lazy(() => import('./pages/BlogPage'))
const WeakPasswordHabits = React.lazy(() => import('./pages/blogs/WeakPasswordHabits'))
const OneBugOneLog = React.lazy(() => import('./pages/blogs/OneBugOneLog'))
const ZeroTrustPolicy = React.lazy(() => import('./pages/blogs/ZeroTrustPolicy'))
const GoodDocumentation = React.lazy(() => import('./pages/blogs/GoodDocumentation'))
const AiCodingAssistants = React.lazy(() => import('./pages/blogs/AiCodingAssistants'))
const PlatformEngineering = React.lazy(() => import('./pages/blogs/PlatformEngineering'))
const PasskeysAfterPassword = React.lazy(() => import('./pages/blogs/PasskeysAfterPassword'))
const ApiOutage = React.lazy(() => import('./pages/blogs/ApiOutage'))

export function SiteHeader({ dark = false }) {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  return (
    <header className={`site-header ${dark ? 'dark' : ''}` }>
      <NavLink className="brand" to="/" aria-label="Hustle learning platform home">
        <img src="https://cdn3d.iconscout.com/3d/premium/thumb/ai-brain-3d-icon-png-download-7232810.png?f=webp" alt="" style={{height:'45px'}}/>
      </NavLink>
      <button
        className={`menu-toggle ${open ? 'open' : ''}`}
        type="button"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <span />
        <span />
        <span />
      </button>
      {open && (
        <button
          type="button"
          className="mobile-menu-backdrop"
          aria-label="Close navigation menu"
          onClick={() => setOpen(false)}
        />
      )}
      <nav className={open ? 'open' : ''} aria-label="Main navigation">
        <p className="mobile-menu-heading">Navigate</p>
        <NavLink to="/mcq" onClick={() => setOpen(false)}>MCQ</NavLink>
        <NavLink to="/ebooks" onClick={() => setOpen(false)}>E-books</NavLink>
        <NavLink to="/attendence" onClick={() => setOpen(false)}>Attendance</NavLink>
        <NavLink to="/blog" onClick={() => setOpen(false)}>Blog</NavLink>
      </nav>
    </header>
  )
}

function ResponsiveAdLayout({ children }) {
  const { pathname } = useLocation()
  const layoutRef = React.useRef(null)
  const contentRef = React.useRef(null)
  const topAdRef = React.useRef(null)
  const bottomAdRef = React.useRef(null)
  const showAds = ['/mcq', '/ebooks', '/downloading', '/blog', '/attendence'].some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  )

  React.useEffect(() => {
    if (!showAds) return
    const mobileMedia = window.matchMedia('(max-width: 767px)')
    let observer

    const positionMobileAds = () => {
      if (!layoutRef.current || !contentRef.current || !topAdRef.current || !bottomAdRef.current) return

      if (!mobileMedia.matches) {
        layoutRef.current.insertBefore(topAdRef.current, contentRef.current)
        if (layoutRef.current.lastElementChild !== bottomAdRef.current) {
          layoutRef.current.appendChild(bottomAdRef.current)
        }
        return
      }

      const content = contentRef.current
      const header = content.querySelector(
        '.site-header, .hero-panel, .quiz-header, .inner-hero, .blog-hero, .blog-detail header',
      )
      if (header && header.nextElementSibling !== topAdRef.current) {
        header.insertAdjacentElement('afterend', topAdRef.current)
      } else if (!header && layoutRef.current.firstElementChild !== topAdRef.current) {
        layoutRef.current.insertBefore(topAdRef.current, content)
      }

      if (content.lastElementChild !== bottomAdRef.current) {
        content.appendChild(bottomAdRef.current)
      }
    }

    positionMobileAds()
    observer = new MutationObserver(positionMobileAds)
    observer.observe(contentRef.current, { childList: true, subtree: true })
    mobileMedia.addEventListener('change', positionMobileAds)

    return () => {
      observer?.disconnect()
      mobileMedia.removeEventListener('change', positionMobileAds)
    }
  }, [pathname, showAds])

  if (!showAds) return children

  return (
    <div ref={layoutRef} className="responsive-ad-layout">
      <aside ref={topAdRef} className="mobile-ad mobile-ad-top" aria-label="Advertisement">
        <div className="ad-slot ad-slot-horizontal">Advertisement</div>
      </aside>
      <div ref={contentRef} className="responsive-ad-content">{children}</div>
      <aside className="desktop-ad-rail" aria-label="Advertisements">
        <div className="ad-slot ad-slot-vertical">Advertisement</div>
        <div className="ad-slot ad-slot-vertical">Advertisement</div>
      </aside>
      <aside ref={bottomAdRef} className="mobile-ad mobile-ad-bottom" aria-label="Advertisement">
        <div className="ad-slot ad-slot-horizontal">Advertisement</div>
      </aside>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <React.Suspense fallback={null}>
        <ResponsiveAdLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/mcq" element={<McqHome />} />
            <Route path="/mcq/c++" element={<Cpp />} />
            <Route path="/mcq/warehousing" element={<Warehousing />} />
            <Route path="/mcq/networking" element={<Networking />} />
            <Route path="/ebooks" element={<EbooksPage />} />
            <Route path="/downloading" element={<Downloading />} />
            <Route path="/downloading/*" element={<Downloading />} />
            <Route path="/attendence/*" element={<AttendenceHelper />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/weak-password-habits" element={<WeakPasswordHabits />} />
            <Route path="/blog/one-bug-one-log" element={<OneBugOneLog />} />
            <Route path="/blog/zero-trust-policy" element={<ZeroTrustPolicy />} />
            <Route path="/blog/good-documentation" element={<GoodDocumentation />} />
            <Route path="/blog/ai-coding-assistants" element={<AiCodingAssistants />} />
            <Route path="/blog/platform-engineering" element={<PlatformEngineering />} />
            <Route path="/blog/passkeys-after-password" element={<PasskeysAfterPassword />} />
            <Route path="/blog/api-outage" element={<ApiOutage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ResponsiveAdLayout>
      </React.Suspense>
    </BrowserRouter>
  )
}
