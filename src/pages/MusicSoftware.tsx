import { ArrowLeft } from 'lucide-react'
import SmoothScroll from '../components/SmoothScroll'
import Nav from '../components/Nav'
import RevealLines from '../components/motion/RevealLines'
import RollText from '../components/motion/RollText'
import Button from '../components/ui/Button'
import ProjectList from '../components/ui/ProjectList'
import { musicSoftware } from '../data/musicSoftware'

/** /music-software/: the hobby side of the engineering, linked from the Music section. */
export default function MusicSoftware() {
  return (
    <SmoothScroll>
      <Nav section="#music" />
      <main className="px-6 md:px-10 pt-32 md:pt-44 pb-10">
        <div className="max-w-7xl mx-auto w-full">
          <a
            href="/#music"
            className="group inline-flex items-center gap-2 mb-8 py-1 font-display text-xs font-semibold uppercase tracking-[0.16em] text-muted hover:text-ink transition-colors duration-500"
          >
            <ArrowLeft size={14} strokeWidth={2.5} aria-hidden="true" />
            <RollText text="Back to Music" />
          </a>
          <RevealLines as="h1" className="display section-title mb-6" lines={['Music', 'software.']} />
          <p className="max-w-2xl text-lg md:text-xl leading-relaxed text-ink-soft mb-14 md:mb-16">
            What I build on the side as a music software developer: plugins, instruments and tools for making and
            studying music, from Max/MSP patches to web apps and game audio.
          </p>

          <ProjectList items={musicSoftware} heading="h2" />

          <div className="mt-14 pt-10 border-t border-line-strong flex flex-wrap gap-3">
            <Button href="/#work">See my AI work</Button>
            <Button href="/#contact" variant="outline">Get in touch</Button>
          </div>
          <p className="mt-16 text-xs text-faint font-display uppercase tracking-wider">
            © {new Date().getFullYear()} Yilong Tang
          </p>
        </div>
      </main>
    </SmoothScroll>
  )
}
