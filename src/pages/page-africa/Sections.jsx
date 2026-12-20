import { useId, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft01Icon, ArrowRight01Icon, ArrowUpRight01Icon, Calendar01Icon, Cancel01Icon, Globe02Icon, HeartCheckIcon, PlusSignIcon, UserGroupIcon } from '@hugeicons/core-free-icons'
import Reveal from '../../shared/Reveal'
import { Action, Heading, Icon, Picture } from './UI'
import { about, root, contact, volunteer, partner, newsletter, report, stats, programs, faq, gallery, sponsors, team } from './content'

const ease = [.22, 1, .36, 1]
const statsIcons = [UserGroupIcon, HeartCheckIcon, Calendar01Icon, Globe02Icon]
const mobileHero = '(max-width: 690px)'

const heroPhotos = [
  ['activity/IMG_0757.jpeg', 'Young people gathered at a PAGE Africa activity'],
  ['activity/activity-4.png', 'A PAGE Africa mental health training session'],
  ['activity/activity-8.png', 'Participants at the FUNAAB Youth Hub'],
]

const outreachPhotos = [
  ['hero/outreach-1.jpg', 'Participants at a PAGE Africa activity'],
  ['activity/education-outreach-4.jpg', 'A PAGE Africa community outreach activity'],
  ['hero/outreach-2.jpg', 'A moment from a PAGE Africa activity'],
  ['activity/education-outreach-5.jpg', 'Participants at a PAGE Africa outreach'],
  ['hero/outreach-3.jpg', 'Young people at a PAGE Africa activity'],
  ['activity/education-outreach-6.jpg', 'A moment from a PAGE Africa outreach'],
]
const carouselPhotos = [...heroPhotos, ...outreachPhotos]

export function Hero() {
  const reduced = useReducedMotion()
  const photos = useRef(null)
  const drag = useRef(null)
  const resumeAfter = useRef(0)

  useLayoutEffect(() => {
    const mobile = window.matchMedia(mobileHero)
    const hover = window.matchMedia('(any-hover: hover)')
    const strip = photos.current
    let frame
    let lastTime
    let distance = 0

    function advance(now) {
      frame = requestAnimationFrame(advance)
      const elapsed = lastTime === undefined ? 0 : Math.min(now - lastTime, 50)
      lastTime = now
      const bounds = strip.getBoundingClientRect()
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight || drag.current ||
          now < resumeAfter.current || strip.matches(':focus-visible') ||
          (hover.matches && strip.matches(':hover'))) return

      distance += elapsed * .022
      const step = Math.floor(distance)
      if (!step) return
      distance -= step
      const loopWidth = strip.children[carouselPhotos.length].offsetLeft - strip.children[0].offsetLeft
      const next = strip.scrollLeft + step
      const loopStart = strip.children[1].offsetLeft - strip.children[0].offsetLeft
      strip.scrollLeft = next >= loopStart + loopWidth ? next - loopWidth : next
    }

    function configure() {
      cancelAnimationFrame(frame)
      lastTime = undefined
      if (!mobile.matches) return
      const middle = strip.children[1]
      strip.scrollLeft = middle.offsetLeft - (strip.clientWidth - middle.clientWidth) / 2
      if (!reduced) frame = requestAnimationFrame(advance)
    }

    configure()
    mobile.addEventListener('change', configure)
    return () => {
      cancelAnimationFrame(frame)
      mobile.removeEventListener('change', configure)
    }
  }, [reduced])

  function startDrag(event) {
    if (event.pointerType !== 'mouse' || event.button !== 0 || !window.matchMedia(mobileHero).matches) return
    const strip = event.currentTarget
    drag.current = { x: event.clientX, scrollLeft: strip.scrollLeft }
    strip.dataset.dragging = ''
    strip.setPointerCapture(event.pointerId)
  }

  function moveDrag(event) {
    if (!drag.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return
    event.currentTarget.scrollLeft = drag.current.scrollLeft + drag.current.x - event.clientX
  }

  function endDrag(event) {
    drag.current = null
    delete event.currentTarget.dataset.dragging
  }

  return <>
    <section className="pa-hero"><div className="pa-wrap pa-hero-grid">
      <Reveal onLoad className="pa-hero-copy" distance={32}>
        <p className="pa-kicker">For African Youth</p>
        <h1><span>Build Your Career.</span>{' '}<span>Protect Your Mental Health.</span>{' '}<span>Get Real <em>Opportunities.</em></span></h1>
        <p>Join 2,000+ African youths achieving career growth while staying mentally resilient.</p>
        <div className="pa-actions">
          <Action href={root + '/get-involved#youth-hub'}>Join the Youth Hub</Action>
          <a className="pa-report" href={report}>Read our impact report <Icon icon={ArrowUpRight01Icon} size={15} /></a>
        </div>
        <div className="pa-hero-proof">
          <div aria-hidden="true">
            {['IMG_0757.jpeg', 'IMG_0906.jpeg', 'activity-8.png'].map(file => <Picture key={file} file={'activity/' + file} eager />)}
          </div>
          <span><strong>{stats[0][0]}</strong> {stats[0][1].toLowerCase()}</span>
        </div>
        <aside className="pa-hero-note" aria-label="About PAGE Africa">
          <Icon icon={Globe02Icon} size={20} />
          <p><strong>PAGE Africa</strong> is a youth-led non-profit organization bridging mental wellness and career readiness across the African continent.</p>
        </aside>
      </Reveal>
      <div className="pa-hero-photos" ref={photos} role="region" aria-label="Photos from the PAGE Africa community" tabIndex={0}
        data-loop={!reduced}
        onTouchStart={() => { resumeAfter.current = Infinity }}
        onTouchEnd={() => { resumeAfter.current = performance.now() + 1200 }}
        onTouchCancel={() => { resumeAfter.current = performance.now() + 1200 }}
        onPointerDown={startDrag} onPointerMove={moveDrag} onLostPointerCapture={endDrag}>
        {heroPhotos.map(([file, alt], index) => <motion.div key={file} initial={reduced ? false : { opacity: 0, y: 30, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: reduced ? 0 : .8, delay: reduced ? 0 : .13 + index * .09, ease }}>
          <Picture file={file} alt={alt} eager draggable={false} fetchPriority={index === 0 ? 'high' : 'auto'} />
        </motion.div>)}
        {outreachPhotos.map(([file, alt]) => <div className="pa-hero-photo-mobile" key={file}>
          <Picture file={file} alt={alt} draggable={false} />
        </div>)}
        {!reduced && carouselPhotos.map(([file]) => <div className="pa-hero-photo-repeat" aria-hidden="true" key={'repeat-' + file}>
          <Picture file={file} draggable={false} />
        </div>)}
      </div>
    </div></section>
    <div className="pa-stats pa-wrap" aria-label="PAGE Africa in numbers">
      {stats.map(([number, label], index) => <Reveal key={label} delay={index * .06}><Icon icon={statsIcons[index]} size={30} /><strong>{number}</strong><span>{label}</span></Reveal>)}
    </div>
  </>
}

export function AboutPreview() {
  return <section className="pa-section"><div className="pa-wrap pa-about-grid">
    <Reveal direction="right" className="pa-photo-stack">
      <Picture file="activity/activity-1.jpg" alt="PAGE Africa education outreach" />
      <Picture file="activity/IMG_0906.jpeg" alt="PAGE Africa community members" />
    </Reveal>
    <div><Heading label="About us" title={about.tagline}>{about.brandName}</Heading>
      <div className="pa-mission-grid">
        <div><Icon icon={HeartCheckIcon} /><h3>Our mission</h3><p>{about.mission}</p></div>
        <div><Icon icon={Globe02Icon} /><h3>Our vision</h3><p>{about.vision}</p></div>
      </div>
      <Action href={root + '/about'}>Get to know us</Action>
    </div>
  </div></section>
}

export function Programs({ full = false }) {
  return <section className="pa-section"><div className="pa-wrap">
    {!full && <Heading label="Our programs" title="Support for what comes next.">Free core programs for students and recent graduates.</Heading>}
    <div className="pa-program-grid">{programs.map(([title, label, copy, action, href], index) =>
      <Reveal as="article" key={title} id={'program-' + (index + 1)} delay={(index % 2) * .08} className="pa-program pa-program-feature">
        <span className="pa-program-icon"><Icon icon={[Calendar01Icon, HeartCheckIcon, Globe02Icon, UserGroupIcon][index]} /></span><p className="pa-kicker">{label}</p><h3>{title}</h3><p>{copy}</p>
        <a className="pa-text-link" href={full ? href : root + '/programs#program-' + (index + 1)}>{full ? action : 'Explore program'} <Icon icon={ArrowUpRight01Icon} size={16} /></a>
      </Reveal>)}</div>
  </div></section>
}

const featuredPhotos = ['activity-1.jpg', 'activity-8.png', 'activity-4.png', 'education-outreach-4.jpg', 'IMG_1012.jpeg']
const galleryFilters = ['All photos', ...new Set(gallery.map(([, label]) => label))]

export function Gallery({ full = false }) {
  const dialog = useRef(null)
  const [selected, setSelected] = useState(0)
  const [expanded, setExpanded] = useState(full)
  const [filter, setFilter] = useState('All photos')
  const editorial = filter === 'All photos' && !expanded
  const shown = editorial
    ? featuredPhotos.map(file => gallery.find(([name]) => name === file))
    : gallery.filter(([, label]) => filter === 'All photos' || filter === label)
  const active = shown[selected] ?? shown[0]
  function move(step) { setSelected(n => (n + step + shown.length) % shown.length) }

  return <section id="gallery" className="pa-section pa-gallery-section"><div className="pa-wrap">
    <Heading label="Our community in action" title="Moments That Matter.">From workshops to wellness sessions - a glimpse into the vibrant world of PAGE Africa.</Heading>
    <div className="pa-gallery-toolbar" role="group" aria-label="Filter photos">
      {galleryFilters.map(label => <button type="button" key={label} aria-pressed={filter === label} onClick={() => { setFilter(label); setSelected(0) }}>{label}</button>)}
    </div>
    <div className={'pa-gallery ' + (editorial ? 'pa-gallery-editorial' : 'pa-gallery-expanded')}>
      {shown.map(([file, label], index) => <Reveal key={file} delay={(index % 3) * .05}>
        <button type="button" aria-label={'View photo ' + (index + 1) + ': ' + label} onClick={() => { setSelected(index); dialog.current.showModal() }}>
          <Picture file={'activity/' + file} />
          <span><span className="pa-photo-caption">{label}</span><span className="pa-photo-arrow"><Icon icon={ArrowUpRight01Icon} size={17} /></span></span>
        </button>
      </Reveal>)}
    </div>
    {editorial && <button className="pa-button pa-gallery-more" type="button" onClick={() => setExpanded(true)}>View all {gallery.length} photos <Icon icon={PlusSignIcon} size={18} /></button>}
    <dialog ref={dialog} className="pa-dialog" aria-label="PAGE Africa photo gallery" onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1) }
    }}>
      <form method="dialog"><button aria-label="Close photo gallery"><Icon icon={Cancel01Icon} /></button></form>
      <Picture file={'activity/' + active[0]} alt={active[1]} eager />
      <div className="pa-dialog-controls">
        <button type="button" aria-label="Previous photo" onClick={() => move(-1)}><Icon icon={ArrowLeft01Icon} /></button>
        <p aria-live="polite">{active[1]} · {selected + 1} / {shown.length}</p>
        <button type="button" aria-label="Next photo" onClick={() => move(1)}><Icon icon={ArrowRight01Icon} /></button>
      </div>
    </dialog>
  </div></section>
}

const waysToHelp = [
  ['Support a program', 'Help make workshops and wellness support available to more young people.', 'activity/activity-4.png', partner],
  ['Volunteer your skills', 'Give your time and experience to a team supporting young people across Africa.', 'activity/IMG_1012.jpeg', volunteer],
  ['Start a campus hub', 'Bring career resources, wellbeing support, and peer connections to your university.', 'activity/activity-8.png', root + '/get-involved#campus-hub'],
]

export function Support() {
  return <section className="pa-section"><div className="pa-wrap">
    <div className="pa-support-intro"><Heading label="How you can help" title="Make a difference with PAGE Africa.">Help more young people find community, career guidance, and mental wellness support.</Heading>
      <Action href={root + '/get-involved'}>Get involved</Action>
    </div>
    <div className="pa-support-grid">{waysToHelp.map(([title, copy, file, href], index) =>
      <Reveal className="pa-support-step" key={title} delay={index * .08}>
        <a href={href}><Picture file={file} /><div><h3>{title}</h3><p>{copy}</p><Icon icon={ArrowUpRight01Icon} size={19} /></div></a>
      </Reveal>)}</div>
  </div></section>
}

export function People({ members = team.slice(0, 3) }) {
  const dialog = useRef(null)
  const bioTitle = useId()
  const [selected, setSelected] = useState(null)

  return <>
    <div className="pa-people">{members.map((member, index) => {
      const [name, role, file, bio] = member
      return <Reveal as="article" className="pa-person" key={name} delay={(index % 3) * .08}>
        <Picture file={'team/' + file} alt={name} />
        <div>
          <h3>{name}</h3><p>{role}</p>
          {bio && <button type="button" className="pa-text-link pa-bio-trigger" aria-label={'Read bio of ' + name}
            aria-haspopup="dialog" onClick={() => { setSelected(member); dialog.current.showModal() }}>Read bio <Icon icon={ArrowUpRight01Icon} size={16} /></button>}
        </div>
      </Reveal>
    })}</div>
    {members.some(([, , , bio]) => bio) && <dialog ref={dialog} className="pa-bio-dialog" aria-labelledby={bioTitle}>
      <form method="dialog">
        <button className="pa-bio-close" aria-label="Close bio"><Icon icon={Cancel01Icon} size={15} /></button>
      </form>
      <div className="pa-bio-profile">
        {selected && <Picture file={'team/' + selected[2]} eager />}
        <div>
          <h2 id={bioTitle}>{selected?.[0]}</h2>
          <p className="pa-bio-role">{selected?.[1]}</p>
        </div>
      </div>
      <p>{selected?.[3]}</p>
    </dialog>}
  </>
}

export function ImpactReport() {
  return <section id="impact-report" className="pa-section"><div className="pa-wrap">
    <div className="pa-report-feature">
      <Reveal className="pa-report-mosaic">
        {[
          ['activity-1.jpg', 'PAGE Africa education outreach'],
          ['activity-4.png', 'A mental health training session'],
          ['activity-8.png', 'Participants at the FUNAAB Youth Hub'],
          ['IMG_1012.jpeg', 'Members of the PAGE Africa community'],
        ].map(([file, alt]) => <Picture key={file} file={'activity/' + file} alt={alt} />)}
      </Reveal>
      <div>
        <Heading label="Impact report" title="The impact we make together." id="pa-report-title">
          See how PAGE Africa supports African students through career guidance, mental wellness programs, and access to opportunities.
        </Heading>
        <Reveal className="pa-report-actions">
          <Action href={report}>Read the impact report</Action>
        </Reveal>
      </div>
    </div>
  </div></section>
}

export function Newsletter() {
  return <section id="newsletter" className="pa-newsletter" aria-labelledby="pa-newsletter-title"><div className="pa-wrap">
    <div className="pa-newsletter-panel">
      <Picture className="pa-newsletter-photo" file="activity/activity-2.jpg" alt="PAGE Africa education outreach" />
      <div className="pa-newsletter-copy">
        <Heading label="Newsletter" title="Subscribe to the PAGE Africa newsletter." id="pa-newsletter-title">
          Get new articles, program updates, and student opportunities in your inbox.
        </Heading>
        <Reveal><Action href={newsletter}>Subscribe on Substack</Action></Reveal>
      </div>
    </div>
  </div></section>
}

export function Sponsors() {
  return <section className="pa-section pa-soft pa-sponsors"><div className="pa-wrap">
    <Heading label="Partners & sponsors" title="Working together for African youth." center />
    {sponsors.map(([name, folder, files, labels]) => <div key={name} className="pa-sponsor-group"><h3>{name}</h3><div>{files.map(file => <Picture key={file} file={folder + '/' + file} alt={labels?.[file] ?? (name === 'Trusted partners' ? 'Partner organization logo' : 'Supporting organization logo')} />)}</div></div>)}
  </div></section>
}

export function Questions({ full = false }) {
  return <section className="pa-section"><div className="pa-wrap pa-faq-grid">
    <div><Heading label="FAQ" title={full ? 'Membership and support' : 'A few things you might be wondering.'}>Have another question? Get in touch with our team.</Heading><Action href={contact}>Contact us</Action></div>
    <div className="pa-faq">{faq.map(([question, answer], index) => <Reveal key={question} delay={(index % 3) * .06}><details id={full ? 'question-' + (index + 1) : undefined} name="page-africa-faq">
      <summary>{question}<Icon icon={PlusSignIcon} size={20} /></summary><p>{answer}</p>
    </details></Reveal>)}</div>
  </div></section>
}
