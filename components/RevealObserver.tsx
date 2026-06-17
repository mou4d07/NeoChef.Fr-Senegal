'use client'

import { useEffect } from 'react'

export default function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const reveals = document.querySelectorAll<HTMLElement>('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            ;(entry.target as HTMLElement).classList.add('seen')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.06, rootMargin: '0px 0px -4% 0px' }
    )

    reveals.forEach((el, i) => {
      el.style.setProperty('--rd', `${(i % 4) * 70}ms`)
      io.observe(el)
    })

    return () => io.disconnect()
  }, [])

  return null
}
