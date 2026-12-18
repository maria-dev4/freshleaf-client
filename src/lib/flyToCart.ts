export function flyToCart(source: HTMLElement | null) {
  if (typeof window === 'undefined' || !source) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const target = document.getElementById('nav-cart')
  if (!target) return

  const from = source.getBoundingClientRect()
  const to = target.getBoundingClientRect()
  const flyer = document.createElement('img')
  const image = source as HTMLImageElement
  flyer.src = image.currentSrc || image.src

  Object.assign(flyer.style, {
    position: 'fixed',
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
    objectFit: 'cover',
    borderRadius: '16px',
    zIndex: '9999',
    pointerEvents: 'none',
    boxShadow: '0 10px 30px rgba(64, 91, 53, 0.35)',
  })
  document.body.appendChild(flyer)

  const dx = to.left + to.width / 2 - (from.left + from.width / 2)
  const dy = to.top + to.height / 2 - (from.top + from.height / 2)

  const animation = flyer.animate(
    [
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 70}px) scale(0.55)`, opacity: 0.95, offset: 0.5 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.08)`, opacity: 0.4 },
    ],
    { duration: 800, easing: 'cubic-bezier(0.55, 0, 0.3, 1)' }
  )

  animation.onfinish = () => {
    flyer.remove()
    target.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }],
      { duration: 350 }
    )
  }
}