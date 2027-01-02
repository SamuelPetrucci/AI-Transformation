'use client'

import { useEffect } from 'react'
import { openCalendlyPopup } from '@/lib/calendly-popup'

/** Sections that used to live on the homepage, so shared links keep working. */
const moved: Record<string, string> = {
  voice: '/receptionist',
  construction: '/construction',
  'lead-data': '/growth#lead-data',
  'social-ads': '/content#social-ads',
  drone: '/content/drone',
  work: '/work',
  demos: '/work#demos',
  products: '/products',
  pricing: '/pricing#pricing',
  'how-it-works': '/pricing#how-it-works',
}

export default function HashNavigation() {
  useEffect(() => {
    const handleHashNavigation = () => {
      if (typeof window === 'undefined' || !window.location.hash) return
      const hash = window.location.hash.substring(1)

      // Booking deep links open Calendly in-place instead of only scrolling
      if (hash === 'booking') {
        window.setTimeout(() => {
          void openCalendlyPopup()
        }, 150)
        return
      }

      const element = document.getElementById(hash)
      if (!element && window.location.pathname === '/' && moved[hash]) {
        window.location.replace(moved[hash])
        return
      }
      if (element) {
        window.setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 100)
      }
    }

    handleHashNavigation()
    window.addEventListener('hashchange', handleHashNavigation)
    return () => window.removeEventListener('hashchange', handleHashNavigation)
  }, [])

  return null
}
