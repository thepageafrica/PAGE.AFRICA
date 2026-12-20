import { articleHref, articles } from './content.js'
import { normalizePath } from './routes.js'

export const siteUrl = 'https://www.thepageafrica.org'
const siteName = 'PAGE Africa'
const defaultImage = '/img/hero/outreach-2.jpg'
const organizationId = siteUrl + '/#organization'

const pages = {
  '': ['Career readiness & mental wellness for African youth', 'PAGE Africa empowers African students through mental wellness support, career guidance, scholarships, and access to global opportunities.'],
  '/about': ['About us', 'Learn about PAGE Africa’s story, mission, vision, and commitment to safeguarding African youth.'],
  '/team': ['Our team', 'Meet the executive team and advisory board behind PAGE Africa.'],
  '/programs': ['Youth programs', 'Explore PAGE Africa’s free career readiness, mental wellness, and student development programs.'],
  '/impact': ['Our impact', 'Discover PAGE Africa’s impact, student stories, education outreaches, and impact reports.'],
  '/get-involved': ['Get involved', 'Join the PAGE Africa Youth Hub, volunteer, partner with us, or start a campus hub.'],
  '/articles': ['Articles and resources', 'Explore scholarship guidance, career readiness, and mental wellness articles for African students.'],
  '/donate': ['Donate', 'Support PAGE Africa’s work in student wellbeing, career readiness, and access to opportunities.'],
  '/contact': ['Contact us', 'Contact PAGE Africa about partnerships, programs, and general enquiries.'],
  '/faq': ['Frequently asked questions', 'Find answers about PAGE Africa programs, free student support, and campus hubs.'],
}

export const seoPaths = [...Object.keys(pages), ...articles.map(article => articleHref(article.slug))]

const organization = {
  '@type': 'NGO',
  '@id': organizationId,
  name: siteName,
  url: siteUrl + '/',
  logo: siteUrl + '/img/pageafrica.png',
  email: 'info@thepageafrica.org',
  sameAs: [
    'https://ng.linkedin.com/company/pageafricainitiative',
    'https://www.instagram.com/thepageafrica/',
    'https://x.com/thepageafrica/',
    'https://www.tiktok.com/@thepageafrica',
  ],
}

export function getSeo(pathname, preview = false) {
  const path = normalizePath(pathname)
  const article = articles.find(entry => articleHref(entry.slug) === path)
  const page = Object.hasOwn(pages, path) ? pages[path] : null
  const title = article?.title ?? page?.[0] ?? 'Page not found'
  const description = article?.summary ?? page?.[1] ?? 'Find career and mental wellness resources on PAGE Africa.'
  const canonical = siteUrl + (path || '/')
  const image = siteUrl + (article?.cover ? '/img/' + article.cover.file : defaultImage)
  const graph = [organization, {
    '@type': 'WebSite',
    '@id': siteUrl + '/#website',
    url: siteUrl + '/',
    name: siteName,
    publisher: { '@id': organizationId },
  }]
  if (path && (article || page)) {
    const items = [{ '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl + '/' }]
    if (article) items.push({ '@type': 'ListItem', position: 2, name: 'Articles', item: siteUrl + '/articles' })
    items.push({ '@type': 'ListItem', position: items.length + 1, name: title, item: canonical })
    graph.push({ '@type': 'BreadcrumbList', itemListElement: items })
  }
  if (article) graph.push({
    '@type': 'Article',
    headline: title,
    description,
    image,
    mainEntityOfPage: canonical,
    publisher: { '@id': organizationId },
    ...(article.author && { author: article.author.split(' & ').map(name => ({ '@type': 'Person', name })) }),
    ...(article.date && { datePublished: article.date }),
  })
  return {
    title: path ? title + ' | ' + siteName : siteName + ' | ' + title,
    description, canonical, image,
    type: article ? 'article' : 'website',
    robots: preview || (!article && !page) ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    schema: { '@context': 'https://schema.org', '@graph': graph },
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character])
}

export function renderSeo(pathname, preview = false) {
  const seo = getSeo(pathname, preview)
  const meta = (attribute, name, value) =>
    '<meta ' + attribute + '="' + name + '" content="' + escapeHtml(value) + '" />'
  return [
    '<title>' + escapeHtml(seo.title) + '</title>',
    meta('name', 'description', seo.description),
    meta('name', 'robots', seo.robots),
    '<link rel="canonical" href="' + escapeHtml(seo.canonical) + '" />',
    meta('property', 'og:site_name', siteName),
    meta('property', 'og:type', seo.type),
    meta('property', 'og:title', seo.title),
    meta('property', 'og:description', seo.description),
    meta('property', 'og:url', seo.canonical),
    meta('property', 'og:image', seo.image),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', seo.title),
    meta('name', 'twitter:description', seo.description),
    meta('name', 'twitter:image', seo.image),
    '<script type="application/ld+json">' + JSON.stringify(seo.schema).replace(/</g, '\\u003c') + '</script>',
  ].join('\n    ')
}
