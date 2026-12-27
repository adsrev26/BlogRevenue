import { useEffect, useRef } from 'react'
import { loadMonetag } from '../utils/loadMonetag'

export default function NativeMobileBanner({ className = '' }) {
  const mountRef = useRef(null)

  useEffect(() => {
    return loadMonetag(mountRef.current)
  }, [])

  return (
    <div className={`native-banner ${className}`} aria-label="Advertisement">
      <div ref={mountRef} className="native-mobile-banner-mount" data-ad-placement="native-mobile" />
    </div>
  )
}
