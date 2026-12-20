import { useState } from 'react'
import { Picture } from './UI'

const introKey = 'page-africa-intro-seen'

export default function PageIntro() {
  const [visible, setVisible] = useState(() => {
    if (window.location.hash || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    try {
      return !sessionStorage.getItem(introKey)
    } catch {
      return true
    }
  })

  if (!visible) return null

  return (
    <div className="pa-page-intro" aria-hidden="true" onAnimationEnd={event => {
      if (event.target !== event.currentTarget) return
      try { sessionStorage.setItem(introKey, '1') } catch { /* Storage can be unavailable. */ }
      setVisible(false)
    }}>
      <div><Picture file="pageafrica.png" eager /><span /></div>
    </div>
  )
}
