import { useState } from 'react'
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons'
import Reveal from '../../shared/Reveal'
import { Heading, Icon, Picture } from './UI'
import { stories } from './content'

export default function ImpactPreview() {
  const [selected, setSelected] = useState(0)
  const [hovered, setHovered] = useState(null)
  const active = hovered ?? selected

  return (
    <section id="stories" className="pa-section pa-impact-preview">
      <div className="pa-wrap">
        <Heading label="Real Stories" title="Our Impact." center>
          Stories from students and graduates in the PAGE Africa community.
        </Heading>
        <Reveal className="pa-testimonials" onPointerLeave={() => setHovered(null)}>
          {stories.map(([title, byline, copy, photo], index) => {
            const [name, affiliation] = byline.split(' · ')
            const expanded = index === active

            return (
              <article className="pa-testimonial" data-active={expanded} key={title}
                onPointerEnter={event => {
                  if (event.pointerType === 'mouse') {
                    setHovered(index)
                  }
                }}>
                <Picture className="pa-testimonial-image" file={'activity/' + photo} />
                <div className="pa-testimonial-body">
                  <span className="pa-testimonial-mark" aria-hidden="true">“</span>
                  <div className="pa-testimonial-story" id={'pa-testimonial-' + index}>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                  <div className="pa-testimonial-person"><strong>{name}</strong><span>{affiliation}</span></div>
                  <button type="button" className="pa-testimonial-control" aria-label={'Read the story of ' + name}
                    aria-controls={'pa-testimonial-' + index} aria-expanded={expanded}
                    onClick={() => { setSelected(index); setHovered(null) }}>
                    <Icon icon={ArrowUpRight01Icon} size={17} />
                  </button>
                </div>
              </article>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
