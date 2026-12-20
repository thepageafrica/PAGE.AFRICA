import { useEffect } from 'react'
import '@fontsource-variable/montserrat'
import Reveal from '../../shared/Reveal'
import AboutPage from './AboutPage'
import TeamPage from './TeamPage'
import { ArticlePage, ArticlesPage, ArticlesPreview } from './Articles'
import { ContactPage, DonatePage } from './ContactPages'
import ImpactPreview from './ImpactPreview'
import { Action, Footer, Header, Heading } from './UI'
import { AboutPreview, Gallery, Hero, ImpactReport, Newsletter, Programs, Questions, Sponsors, Support } from './Sections'
import { articleHref, articles, involvement, involvementAnchors, report, root } from './content'
import PageIntro from './PageIntro'
import { normalizePath } from './routes.js'
import './styles.css'

const pages = {
  '/team': ['Our Team', 'Meet the people behind PAGE Africa.'],
  '/contact': ['Contact Us', 'Get in touch with PAGE Africa.'],
  '/donate': ['Donate to PAGE Africa', 'Support career readiness and mental wellness for African students.'],
  '/about': ['Who We Are & What We Stand For.', 'About PAGE Africa'],
  '/programs': ['Holistic Support for the African Youth.', '100% Free for Students & Recent Graduates'],
  '/get-involved': ['Be a Part of the African Resilience Movement.', 'Get involved as a student, volunteer, professional, campus champion, or partner.'],
  '/impact': ['Our impact', 'See what the PAGE Africa community has made possible.'],
  '/articles': ['Articles', 'Career readiness, mental wellness, and opportunities for African students.'],
  '/faq': ['Frequently asked questions', 'Find out who can join, how campus hubs work, and what support is available.'],
}

function InvolvePage() {
  return <section className="pa-section"><div className="pa-wrap pa-program-grid">
    {involvement.map(([label, title, copy, action, href], index) => <Reveal as="article" delay={(index % 2) * .08} id={involvementAnchors[index]} key={title} className="pa-program pa-involve-card">
      <p className="pa-kicker">{label}</p><h2>{title}</h2><p>{copy}</p><Action href={href}>{action}</Action>
    </Reveal>)}
  </div></section>
}

function ImpactPage() {
  const statistics = [['700+', 'Students empowered'], ['12+', 'Universities reached'], ['300+', 'Verified opportunities shared'], ['10+', 'Confirmed job placements'], ['7+', 'Workshops held']]
  return <><section className="pa-section pa-soft"><div className="pa-wrap"><Heading label="Impact in numbers" title="Our reach" />
    <div className="pa-impact-stats">{statistics.map(([number, label], index) => <Reveal key={label} delay={index * .05}><strong>{number}</strong><span>{label}</span></Reveal>)}</div>
    <Reveal><Action href={report}>Read the impact report</Action></Reveal></div></section><ImpactPreview /><Gallery full /></>
}

const views = {
  '/team': TeamPage,
  '/contact': ContactPage,
  '/donate': DonatePage,
  '/about': AboutPage,
  '/programs': () => <Programs full />,
  '/get-involved': InvolvePage,
  '/impact': ImpactPage,
  '/articles': ArticlesPage,
  '/faq': () => <Questions full />,
}

export default function PageAfrica() {
  const path = normalizePath(window.location.pathname)
  const page = Object.hasOwn(pages, path) ? pages[path] : null
  const article = articles.find(entry => articleHref(entry.slug) === root + path)
  const View = Object.hasOwn(views, path) ? views[path] : null
  useEffect(() => {
    function revealAnchor() {
      const target = document.getElementById(location.hash.slice(1))
      if (target instanceof HTMLDetailsElement) target.open = true
      target?.scrollIntoView({ behavior: 'instant' })
    }
    revealAnchor()
    window.addEventListener('hashchange', revealAnchor)
    return () => {
      window.removeEventListener('hashchange', revealAnchor)
    }
  }, [])

  return <div className="pa-page">
    <PageIntro />
    <Header path={article ? '/articles' : path} />
    <main>
      {path === '' ? <><Hero /><AboutPreview /><Programs /><ImpactReport /><Gallery /><Support /><ArticlesPreview /><Sponsors /><Newsletter /></> :
        article ? <ArticlePage article={article} /> : page ? <><section className="pa-inner-hero"><div className="pa-wrap"><Reveal onLoad distance={18}><a href={root || '/'}>Home</a></Reveal><Reveal as="h1" onLoad delay={.08}>{page[0]}</Reveal><Reveal as="p" onLoad delay={.14}>{page[1]}</Reveal></div></section><View />{!['/about', '/team', '/contact', '/donate'].includes(path) && <Sponsors />}</> :
          <section className="pa-section pa-wrap"><h1>Page not found</h1><Action href={root || '/'}>Back to PAGE Africa</Action></section>}
    </main>
    <Footer />
  </div>
}
