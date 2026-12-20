import { motion, useReducedMotion } from 'framer-motion'

const elements = {
  div: motion.div,
  article: motion.article,
  figure: motion.figure,
  h1: motion.h1,
  p: motion.p,
}

const enter = { opacity: 1, x: 0, y: 0 }

export default function Reveal({ as = 'div', delay = 0, onLoad = false, direction = 'up', distance = 24, ...props }) {
  const Component = elements[as]
  const reducedMotion = useReducedMotion()
  const start = direction === 'right' ? { opacity: 0, x: -distance } : { opacity: 0, y: distance }

  return (
    <Component
      initial={reducedMotion ? false : start}
      animate={reducedMotion || onLoad ? enter : undefined}
      whileInView={reducedMotion || onLoad ? undefined : enter}
      viewport={{ once: true, amount: 0.18 }}
      transition={reducedMotion ? { duration: 0 } : { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    />
  )
}
