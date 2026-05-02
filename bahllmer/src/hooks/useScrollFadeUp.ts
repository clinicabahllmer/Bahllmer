import { useEffect, useRef } from 'react'

export function useScrollFadeUp() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -28px 0px' }
    )

    const elements = ref.current?.querySelectorAll('.fade-up') ?? []
    elements.forEach((el, i) => {
      ;(el as HTMLElement).style.transitionDelay = `${(i % 4) * 0.06}s`
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return ref
}
