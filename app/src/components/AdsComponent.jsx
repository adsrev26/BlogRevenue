import { useEffect, useRef } from 'react'
import { loadMonetag } from '../utils/loadMonetag'

export default function AdsComponent({ placement = 'header' }) {
  const mountRef = useRef(null)

  useEffect(() => {
    return loadMonetag(mountRef.current)
  }, [placement])

  if (placement === 'header') {
    return (
      <div className="site-ad site-ad-header" aria-label="Advertisement">
        <div ref={mountRef} className="site-ad-content" data-ad-placement={placement} />
      </div>
    )
  }

  return (
    <footer className="site-ad site-ad-footer" aria-label="Advertisement">
      <div ref={mountRef} data-ad-placement={placement} />
    </footer>
  )
}
