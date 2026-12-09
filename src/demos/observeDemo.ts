const waiting = new WeakMap<Element, () => void>()
let observer: IntersectionObserver | undefined

// All stages in this document use the same viewport and preload distance.
export function observeDemo(target: Element, mount: () => void) {
  if (typeof IntersectionObserver === 'undefined') {
    mount()
    return
  }
  const viewport = observer ??= new IntersectionObserver((entries, viewport) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue
      const ready = waiting.get(target)
      if (!ready) continue
      waiting.delete(target)
      viewport.unobserve(target)
      ready()
    }
  }, { rootMargin: '500px' })

  waiting.set(target, mount)
  viewport.observe(target)
  return () => {
    if (waiting.get(target) !== mount) return
    waiting.delete(target)
    viewport.unobserve(target)
  }
}
