export const MONETAG_ZONE = '12581329'
export const MONETAG_SCRIPT_SRC = 'https://al5sm.com/tag.min.js'

export function loadMonetag(container) {
  if (!container) return undefined

  const script = document.createElement('script')
  script.dataset.zone = MONETAG_ZONE
  script.src = MONETAG_SCRIPT_SRC
  container.appendChild(script)

  return () => script.remove()
}
