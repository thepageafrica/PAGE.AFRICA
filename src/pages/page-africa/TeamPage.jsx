import { advisory, executiveDirector, team } from './content'
import { People } from './Sections'
import { Heading } from './UI'

export default function TeamPage() {
  return <>
    <section id="team" className="pa-section" aria-labelledby="pa-team-heading"><div className="pa-wrap">
      <Heading title="Executive Team" id="pa-team-heading" />
      <section className="pa-director-profile" aria-label="Executive Director">
        <People members={[executiveDirector]} />
      </section>
      <People members={team} />
    </div></section>
    <section id="advisory-board" className="pa-section pa-soft" aria-labelledby="pa-advisory-heading"><div className="pa-wrap">
      <Heading title="Advisory Board" id="pa-advisory-heading">
        Guiding our governance with years of experience in mental health, finance &amp; compliance, operations, education, programs and global development.
      </Heading>
      <People members={advisory} />
    </div></section>
  </>
}
