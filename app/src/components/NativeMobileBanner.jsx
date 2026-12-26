import React from 'react'

const NATIVE_SCRIPT_SRC = 'https://bauval.org/21/290a74b18d3a038ad764721c149fb608'
const NATIVE_CONTAINER_ID = 'container-290a74b18d3a038ad764721c149fb608'

export default function NativeMobileBanner({ className = '' }) {
  const mountRef = React.useRef(null)

  React.useEffect(() => {
    const mount = mountRef.current
    if (!mount) return undefined

    const mobileMedia = window.matchMedia('(max-width: 767px)')
    let script = null
    let container = null

    const syncBanner = () => {
      if (mobileMedia.matches && !script) {
        script = document.createElement('script')
        script.async = true
        script.setAttribute('fetchpriority', 'high')
        script.setAttribute('data-cfasync', 'false')
        script.src = NATIVE_SCRIPT_SRC
        container = document.createElement('div')
        container.id = NATIVE_CONTAINER_ID
        mount.appendChild(script)
        mount.appendChild(container)
      } else if (!mobileMedia.matches && script) {
        script.remove()
        container?.remove()
        script = null
        container = null
      }
    }

    syncBanner()
    mobileMedia.addEventListener('change', syncBanner)

    return () => {
      mobileMedia.removeEventListener('change', syncBanner)
      script?.remove()
      container?.remove()
    }
  }, [])

  return (
    <div className={`native-mobile-banner ${className}`} aria-label="Advertisement">
      <div ref={mountRef} className="native-mobile-banner-mount" />
    </div>
  )
}
