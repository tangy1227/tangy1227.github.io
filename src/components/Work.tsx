import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import RevealLines from './motion/RevealLines'
import SectionLabel from './ui/SectionLabel'
import ProjectList, { type ProjectRow } from './ui/ProjectList'
import { EASE_OUT_EXPO } from '../lib/motion'

const role = {
  title: 'AI Engineer · Satelytics',
  where: 'Perrysburg, OH',
  when: 'Jul 2024 – present',
}

const intro =
  'I take AI from research to production. At Satelytics, I build and scale end-to-end machine learning systems that turn satellite imagery into actionable insights for the energy industry and beyond.'

// A pitch, not a task list: broad strengths, one sentence each. No client
// names, internal model names or unpublished results. This repo is public.
const highlights: ProjectRow[] = [
  {
    title: 'Computer vision & geospatial AI',
    kicker: 'Applied AI',
    blurb: 'Deep learning that detects and measures environmental risks, such as methane emissions, from space.',
    tags: ['Computer Vision', 'Deep Learning', 'Remote Sensing'],
  },
  {
    title: 'End-to-end ML pipelines',
    kicker: 'MLOps',
    blurb: 'Production-ready pipelines that take models from training and evaluation through to automated deployment.',
    tags: ['PyTorch', 'TensorFlow', 'Model Evaluation'],
  },
  {
    title: 'Synthetic data at scale',
    kicker: 'Data-centric AI',
    blurb: 'Large-scale synthetic datasets and data-driven experimentation that lift model performance.',
    tags: ['Synthetic Data', 'Data Engineering', 'Experimentation'],
  },
  {
    title: 'Scalable cloud inference',
    kicker: 'Cloud & performance',
    blurb: 'GPU-accelerated, automated cloud workflows that deliver results faster and with less manual work.',
    tags: ['AWS', 'GPU Acceleration', 'Automation'],
  },
]

export default function Work() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })

  return (
    <section id="work" className="section px-6 md:px-10 py-24 md:py-32 border-t border-line">
      <div className="max-w-7xl mx-auto w-full">
        <SectionLabel n={2} text="Work" className="mb-6" />
        <RevealLines className="display section-title mb-10 md:mb-14" lines={['AI built', 'to ship.']} />

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
          className="grid md:grid-cols-12 gap-6 mb-14 md:mb-16"
        >
          <div className="md:col-span-4">
            <p className="font-display font-semibold text-lg md:text-xl">{role.title}</p>
            <p className="text-muted">{role.where}</p>
            <p className="mt-2 font-display text-xs font-semibold uppercase tracking-[0.16em] text-faint tabular-nums">
              {role.when}
            </p>
          </div>
          <p className="md:col-span-8 max-w-2xl text-lg md:text-xl leading-relaxed text-ink-soft">{intro}</p>
        </motion.div>

        <ProjectList items={highlights} />
      </div>
    </section>
  )
}
