import { about, articleHref, articles, explore, faq, gallery, involvement, involvementAnchors, navigation, newsletter, programs, report, root, stories } from './content.js'

const results = [
  ...navigation.map(([title, path]) => [title, 'Page', root + path || '/', explore.find(([, href]) => href === path)?.[2] ?? (path ? 'PAGE Africa ' + title : 'PAGE Africa home')]),
  ['Our story, mission and vision', 'About', root + '/about#story', ['Founder Comfort Daniel', ...Object.values(about)].join(' ')],
  ['Why Our Work Matters', 'About', root + '/about#challenge', 'Skills mismatch, career readiness, youth mental well-being and return on care.'],
  ['Advisory Board', 'Our Team', root + '/team#advisory-board', 'Leadership, governance, and advisory board members.'],
  ['Executive Team', 'Our Team', root + '/team#team', 'Leadership, executive team, and staff.'],
  ['Safeguarding and community trust', 'About', root + '/about#safeguarding', 'Safeguarding policy, reporting a concern, referrals and consent.'],
  ...programs.map(([title, category, copy, action], index) => [title, 'Program', root + '/programs#program-' + (index + 1), category + ' · ' + copy + ' ' + action]),
  ...involvement.map(([label, title, copy, action], index) => [
    title, 'Get involved', root + '/get-involved#' + involvementAnchors[index],
    label + ' · ' + copy + ' ' + action,
  ]),
  ...faq.map(([question, answer], index) => [question, 'FAQ', root + '/faq#question-' + (index + 1), answer]),
  ['Real Stories', 'Impact', root + '/impact#stories', stories.map(([title, person, copy]) => [title, person, copy].join(' ')).join(' ')],
  ['Community photo gallery', 'Gallery', root + '/impact#gallery', [...new Set(gallery.map(([, label]) => label))].join(' · ')],
  ['Impact report', 'Resource', report, 'PAGE Africa’s published impact report.'],
  ['PAGE Africa newsletter', 'Resource', newsletter, 'Updates, stories and announcements on Substack.'],
]

function normalize(value) {
  return value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
}

export const suggestedSearches = ['Youth Hub', 'Mental health', 'Volunteer', 'Impact report']

export function createResourceSearch(publishedArticles) {
  const entries = [
    ...results,
    ...publishedArticles.map(({ title, href, slug, summary, tags = [] }) => [
      title, 'Article', href ?? articleHref(slug), [summary, ...tags].join(' '),
    ]),
  ]
  const index = entries.map(([title, category, href, description]) => ({
    title, category, href, titleText: normalize(title), searchable: normalize([title, category, description].join(' ')),
  }))

  return function searchResources(query) {
    const phrase = normalize(query)
    if (!phrase) return []
    const terms = phrase.split(' ')

    return index.flatMap(result => {
      if (!terms.every(term => result.searchable.includes(term))) return []
      const score = Number(result.titleText === phrase) * 4 +
        Number(result.titleText.includes(phrase)) * 2 +
        terms.filter(term => result.titleText.includes(term)).length
      return [{ ...result, score }]
    }).sort((a, b) => b.score - a.score)
  }
}

export const searchResources = createResourceSearch(articles)
