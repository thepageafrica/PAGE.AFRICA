import { BalanceScaleIcon, Camera01Icon, Globe02Icon, HeartCheckIcon, Message01Icon, Shield01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import Reveal from '../../shared/Reveal'
import { Heading, Icon } from './UI'
import { about } from './content'

export const aboutLinks = [
  ['Our story', 'story'], ['Why our work matters', 'challenge'],
  ['Safeguarding', 'safeguarding'],
]

const challengeStats = [
  {
    figure: '40%+',
    label: 'Skills Mismatch',
    description: 'Over 40% of young Africans entering the workforce annually lack the practical, digital, and workplace skills employers demand (UNESCO).',
    response: 'Career Discourse, Practical Toolkits & Workshops that translate theory into real-world execution.',
  },
  {
    figure: '1 in 5',
    label: 'Youth Affected',
    description: 'Nearly 37 million African adolescents (ages 10–19) experience mental health conditions yet fewer than 10% access care due to stigma and a shortage of fewer than 1 mental health worker per 100,000 people (UNICEF & WHO, 2021)',
    response: 'The Student Wellness Hub, connecting students directly to vetted, stigma-free counseling.',
  },
  {
    figure: '2:1 to 9:1',
    label: 'Return on Care',
    description: 'Scaling youth-centered mental health support costs as little as $0.50–$2.50 per young person while returning up to 9x in social and economic value (BMJ Global Health, 2026).',
    response: 'Grassroots Campus Hubs & Mini-Grants that empower students to solve local challenges.',
  },
]

const principles = [
  [Shield01Icon, 'Youth Welfare First', 'The physical, emotional, and mental safety of our community members (primarily ages 15-30) always takes priority over any research or programmatic objectives.'],
  [BalanceScaleIcon, 'Equal rights to protection', 'Young people in the Youth Hub, campus networks, and other programs have the same right to participate safely, regardless of gender, background, or financial circumstances.'],
  [Message01Icon, 'Professional communications', 'PAGE Africa conducts official communications through verified organizational channels and prohibits the use of personal numbers for those interactions.'],
  [Camera01Icon, 'Dignity in media', 'PAGE Africa requires informed written consent before recording, keeping, or sharing participants’ images, videos, or exact words and follows applicable data protection requirements.'],
  [HeartCheckIcon, 'Clinical support and referrals', 'PAGE Africa provides short-term psychosocial support, peer learning in action circles, and immediate help with emotional stabilization. Its secure referral network connects participants in acute crises with licensed clinical psychologists and psychiatric partners for care, including long-term treatment outside the organization.'],
]

const audiences = [
  'Undergraduate students across the African continent',
  'Recent graduates navigating the transition into the workforce',
  'Early-career professionals committed to personal development',
  'Educators passionate about holistic student support',
  'Youths not in education, employment or training',
]

export default function AboutPage() {
  return <>
    <nav className="pa-wrap pa-inner-nav" aria-label="On this page">
      {aboutLinks.map(([label, id]) => <a key={id} href={'#' + id}>{label}</a>)}
    </nav>
    <section id="story" className="pa-section"><div className="pa-wrap pa-story-layout">
      <div>
        <Heading label="About PAGE Africa" title="Our Story" />
        <Reveal className="pa-reading">
          <p>PAGE Africa Initiative (formerly It's PAGE) was established in 2023 and registered as PAGE Youth Development Initiative was born out of an observation that African youths were failing due to unaddressed mental health pressures and a lack of structure support.</p>
          <p>Our Founder, Comfort Daniel, a clinical psychologist and youth advocate, saw this gap firsthand and decided to act. She built PAGE Africa around a simple but radical belief: mental wellness is not separate from academic and career success. It is the foundation of it.</p>
          <p>Today, PAGE Africa provides the human infrastructure that helps students stay whole while they chase their dreams — across campuses, communities, and careers throughout the continent.</p>
        </Reveal>
        <Reveal className="pa-mission-grid" delay={.08}>
          <div><Icon icon={Globe02Icon} /><h3>Our Vision</h3><p>{about.vision}</p></div>
          <div><Icon icon={HeartCheckIcon} /><h3>Our Mission</h3><p>{about.mission}</p></div>
        </Reveal>
      </div>
    </div></section>
    <section className="pa-section pa-soft"><div className="pa-wrap pa-inner-columns">
      <Reveal className="pa-inner-panel"><h2>Who We Serve</h2><ul className="pa-audience-list" role="list">{audiences.map(audience => <li key={audience}>
        <span className="pa-audience-marker"><Icon icon={Tick02Icon} size={16} /></span>
        <span>{audience}</span>
      </li>)}</ul></Reveal>
      <Reveal className="pa-inner-panel" delay={.08}><h2>Funding &amp; Transparency</h2><p>PAGE Africa is supported through a combination of local and global grants, strategic partnerships, and community-led contributions. We maintain strict financial transparency to ensure all resources are directed toward scaling our impact across the continent.</p></Reveal>
    </div></section>
    <section id="challenge" className="pa-section"><div className="pa-wrap">
      <Heading label="Why Our Work Matters" title="Bridging the Gap Between Classroom Theory, Career Readiness, and Mental Well-being.">
        Across Sub-Saharan Africa, brilliant young people are navigating high-stakes educational and career transitions without a safety net. PAGE Africa exists to equip young Africans in underserved communities with the career guidance, mental resilience, and hands-on opportunities required to thrive in the workforce and lead sustainable community change.
      </Heading>
      <div className="pa-challenge-grid">
        {challengeStats.map(({ figure, label, description, response }) => <Reveal as="article" className="pa-inner-panel pa-challenge-stat" key={figure}>
          <h3><span>{figure}</span>{' '}{label}</h3>
          <p>{description}</p>
          <p className="pa-challenge-response"><strong>Our Response:</strong> {response}</p>
        </Reveal>)}
      </div>
    </div></section>
    <section id="safeguarding" className="pa-section"><div className="pa-wrap">
      <Heading label="Trust & Safety" title="Our Commitment to Safeguarding & Community Trust" />
      <Reveal className="pa-reading">
        <p>At PAGE Africa Initiative, the safety, dignity, and psychological well-being of every young person we serve are foundational to our mission. We believe that true career readiness and social transformation can only happen within a secure, respectful, and protective environment.</p>
        <p>We maintain a policy of absolute zero-tolerance for any form of harm, abuse, neglect, exploitation, or boundary violation by our staff, volunteers, consultants, or third-party partners. Adherence to our strict ethical guidelines is a mandatory condition for everyone who represents our brand.</p>
      </Reveal>
      <Reveal className="pa-safeguarding-divider"><h3 className="pa-group-label">Our Core Safeguarding Principles</h3></Reveal>
      <div className="pa-inner-columns">{principles.map(([icon, title, copy], index) => <Reveal as="article" className="pa-inner-panel" key={title} delay={(index % 2) * .08}>
        <div className="pa-principle-heading"><Icon icon={icon} size={19} /><h4>{title}</h4></div>
        <p>{copy}</p>
      </Reveal>)}</div>
      <Reveal className="pa-inner-panel pa-report-panel">
        <p className="pa-kicker">Action Center</p>
        <h3>How to Report a Concern</h3>
        <p>If you are a student, volunteer, or partner participating in any PAGE Africa program and you experience or witness any behavior that makes you feel uncomfortable, unsafe, or violates our code of conduct, please report it immediately.</p>
        <p><strong>Confidential Hotline &amp; Email</strong><br /><a className="pa-text-link" href="mailto:safeguarding@thepageafrica.org">safeguarding@thepageafrica.org</a></p>
        <p>All reports are strictly confidential and reviewed directly by our safeguarding committee.</p>
      </Reveal>
    </div></section>
  </>
}
