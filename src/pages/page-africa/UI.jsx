import { useRef } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUpRight01Icon, Menu01Icon } from '@hugeicons/core-free-icons'
import Reveal from '../../shared/Reveal'
import SiteSearch from './SiteSearch'
import { root, media, navigation, contact, newsletter } from './content'

export function Icon({ icon, size = 24 }) {
  return <HugeiconsIcon icon={icon} size={size} aria-hidden="true" />
}

export function Action({ href, children, kind = '', arrow = true }) {
  return <a className={'pa-button ' + kind} href={href}>{children}{arrow && <Icon icon={ArrowUpRight01Icon} size={18} />}</a>
}

export function Picture({ file, alt = '', eager = false, ...props }) {
  return <img src={media + file} alt={alt} loading={eager ? 'eager' : 'lazy'} {...props} />
}

export function Heading({ label, title, children, id, center = false }) {
  return <Reveal className={'pa-heading' + (center ? ' pa-centered' : '')}>
    {label && <p className="pa-kicker">{label}</p>}<h2 id={id}>{title}</h2>
    {children && <p className="pa-intro">{children}</p>}
  </Reveal>
}

export function Header({ path }) {
  const menu = useRef(null)
  function links() {
    return navigation.map(([name, href]) => <a key={href} href={root + href || '/'} aria-current={href === path ? 'page' : undefined}>{name}</a>)
  }
  return <header className="pa-header"><div className="pa-wrap pa-navigation">
    <a className="pa-brand" href={root || '/'} aria-label="PAGE Africa home"><Picture file="pageafrica.png" eager /></a>
    <nav className="pa-desktop-nav" aria-label="Main navigation">{links()}</nav>
    <div className="pa-nav-actions">
    <SiteSearch onOpen={() => { menu.current.open = false }} />
    <div className="pa-desktop-cta"><Action href={root + '/get-involved'} arrow={false}>Get involved</Action></div>
    <details className="pa-mobile-nav" ref={menu} onKeyDown={event => {
      if (event.key === 'Escape' && menu.current.open) {
        menu.current.open = false
        menu.current.querySelector('summary').focus()
      }
    }}><summary aria-label="Toggle navigation"><Icon icon={Menu01Icon} /></summary><nav aria-label="Mobile navigation">{links()}</nav></details>
    </div>
  </div></header>
}

export function Footer() {
  return <footer className="pa-footer"><div className="pa-wrap">
    <div className="pa-footer-grid">
      <div><a className="pa-brand pa-brand-footer" href={root || '/'} aria-label="PAGE Africa home"><Picture file="pageafrica.png" /></a>
        <p>Career readiness and mental wellness for African youth.</p></div>
      <nav aria-label="Footer navigation">{navigation.slice(1).map(([label, href]) => <a key={href} href={root + href || '/'}>{label}</a>)}</nav>
      <div><a href={contact}>info@thepageafrica.org</a><a href={newsletter}>Subscribe to our newsletter ↗</a><a href={root + '/about#safeguarding'}>Safeguarding</a></div>
    </div>
    <nav className="pa-social" aria-label="Social media">
      <a href="https://ng.linkedin.com/company/pageafricainitiative">LinkedIn</a>
      <a href="https://www.instagram.com/thepageafrica/">Instagram</a>
      <a href="https://www.facebook.com/p/PAGE-Africa-Initiative-61590581536752/">Facebook</a>
      <a href="https://x.com/thepageafrica/">X</a>
      <a href="https://www.tiktok.com/@thepageafrica">TikTok</a>
    </nav>
    <div className="pa-footer-note"><span>© PAGE Youth Development Initiative</span><span>Registered with the Corporate Affairs Commission</span></div>
  </div></footer>
}
