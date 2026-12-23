import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import RollText from '../motion/RollText'
import { ArrowSwap } from './Button'
import { EASE_OUT_EXPO } from '../../lib/motion'

export type ProjectLink = { label: string; href: string }

export type ProjectRow = {
  title: string
  /** Small line above the title: the kind of work. */
  kicker: string
  blurb: string
  tags: string[]
  links?: ProjectLink[]
}

function TextLink({ href, label }: ProjectLink) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className="group inline-flex items-center gap-2 font-display font-semibold text-xs uppercase tracking-wider"
    >
      <RollText text={label} />
      <ArrowSwap up />
    </a>
  )
}

/** Compact hairline rows: title on the left, blurb and tags, then links. Used by Work, Academia and /music-software/. */
export default function ProjectList({ items, heading: Heading = 'h3' }: { items: ProjectRow[]; heading?: 'h2' | 'h3' }) {
  const ref = useRef<HTMLUListElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })

  return (
    <ul ref={ref} className="border-t border-line-strong">
      {items.map((p, i) => (
        <motion.li
          key={p.title}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: i * 0.08 }}
          className="grid md:grid-cols-12 gap-3 md:gap-6 py-7 border-b border-line-strong last:border-b-0"
        >
          <div className="md:col-span-4">
            <p className="text-xs font-display font-semibold uppercase tracking-[0.18em] text-faint mb-1.5">{p.kicker}</p>
            <Heading className="font-display font-semibold text-lg md:text-xl">{p.title}</Heading>
          </div>
          <div className={p.links?.length ? 'md:col-span-6' : 'md:col-span-8'}>
            <p className="text-muted leading-relaxed">{p.blurb}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {p.tags.map(t => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </div>
          {!!p.links?.length && (
            <div className="md:col-span-2 flex md:flex-col md:items-end gap-x-6 gap-y-3 pt-1">
              {p.links.map(l => (
                <TextLink key={l.label} {...l} />
              ))}
            </div>
          )}
        </motion.li>
      ))}
    </ul>
  )
}
