import React from 'react'

const NATIVE_SCRIPT_SRC = 'https://bauval.org/21/290a74b18d3a038ad764721c149fb608'
const NATIVE_CONTAINER_ID = 'container-290a74b18d3a038ad764721c149fb608'

export default function NativeMobileBanner({ className = '' }) {
  const mountRef = React.useRef(null)
  const [suppressed, setSuppressed] = React.useState(false)

  React.useEffect(() => {
    const suppress = () => setSuppressed(true)
    const restore = () => setSuppressed(false)
    window.addEventListener('attendance-ad-popup-open', suppress)
    window.addEventListener('attendance-ad-popup-close', restore)
    return () => {
      window.removeEventListener('attendance-ad-popup-open', suppress)
      window.removeEventListener('attendance-ad-popup-close', restore)
    }
  }, [])

  React.useEffect(() => {
    const mount = mountRef.current
    if (!mount || suppressed) return undefined

    const script = document.createElement('script')
    script.async = true
    script.setAttribute('fetchpriority', 'high')
    script.setAttribute('data-cfasync', 'false')
    script.src = NATIVE_SCRIPT_SRC
    const container = document.createElement('div')
    container.id = NATIVE_CONTAINER_ID
    mount.appendChild(script)
    mount.appendChild(container)

    return () => {
      script.remove()
      container.remove()
    }
  }, [suppressed])

  return (
    <div className={`native-banner ${className}`} aria-label="Advertisement">
      <div ref={mountRef} className="native-mobile-banner-mount" />
    </div>
  )
}
