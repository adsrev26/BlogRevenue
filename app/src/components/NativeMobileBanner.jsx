export default function NativeMobileBanner({ className = '' }) {
  return (
    <div className={`native-banner ${className}`} aria-label="Advertisement">
      <div className="native-mobile-banner-mount" data-ad-placement="native-mobile" />
    </div>
  )
}
