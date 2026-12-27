export default function AdsComponent({ placement = 'header' }) {
  if (placement === 'header') {
    return (
      <div className="site-ad site-ad-header" aria-label="Advertisement">
        <div className="site-ad-content" data-ad-placement={placement} />
      </div>
    )
  }

  return (
    <footer className="site-ad site-ad-footer" aria-label="Advertisement">
      <div data-ad-placement={placement} />
    </footer>
  )
}
