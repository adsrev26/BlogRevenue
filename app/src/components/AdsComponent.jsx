import React from 'react'

const loadScript = (parent, attributes) => {
  const script = document.createElement('script')
  Object.entries(attributes).forEach(([name, value]) => script.setAttribute(name, value))
  parent.appendChild(script)
  return script
}

export default function AdsComponent({ placement = 'header' }) {
  const adRef = React.useRef(null)
  const [adLoaded, setAdLoaded] = React.useState(false)

  React.useEffect(() => {
    const container = adRef.current
    if (!container) return undefined

    setAdLoaded(false)
    const detectAd = () => {
      const renderedAd = Array.from(container.children).some(
        (element) => element.tagName !== 'SCRIPT',
      )
      setAdLoaded(renderedAd)
    }
    const observer = placement === 'header'
      ? new MutationObserver(detectAd)
      : null
    observer?.observe(container, { childList: true, subtree: true })

    const scripts = []
    if (placement === 'header') {
      const optionsScript = document.createElement('script')
      optionsScript.textContent = `
        window.atOptions = {
          'key': '81e27406fc344b1c99568808a4caf206',
          'format': 'iframe',
          'height': 250,
          'width': 300,
          'params': {}
        };
      `
      container.appendChild(optionsScript)
      scripts.push(optionsScript)
      scripts.push(loadScript(container, {
        'data-cfasync': 'false',
        src: 'https://bauval.org/22/81e27406fc344b1c99568808a4caf206',
      }))
    } else {
      scripts.push(loadScript(container, {
        'data-cfasync': 'false',
        src: 'https://bauval.org/14/21c97db398eb9661f88780e0be453771',
      }))
    }

    detectAd()
    return () => {
      observer?.disconnect()
      scripts.forEach((script) => script.remove())
    }
  }, [placement])

  if (placement === 'header') {
    return (
      <div className={`site-ad site-ad-header ${adLoaded ? 'ad-loaded' : ''}`} aria-label="Advertisement">
        <div ref={adRef} className="site-ad-content" />
      </div>
    )
  }

  return (
    <footer className="site-ad site-ad-footer" aria-label="Advertisement">
      <div ref={adRef} />
    </footer>
  )
}
