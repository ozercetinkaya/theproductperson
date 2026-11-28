'use client'

import Image from 'next/image'
import { useSiteMotion } from './SiteMotion'

const logos = [
  <Image key="emlakjet" src="/emlakjet-logo.svg" alt="EmlakJet" width={511} height={136} />,
  <Image key="endeksa" src="/endeksa-logo.svg" alt="Endeksa" width={1201} height={284} />,
  <span key="kbox" className="kbox-wordmark">kbox<span>.</span></span>,
  <Image key="userspots" src="/userspots-logo.svg" alt="Userspots" width={2017} height={410} />,
  <span key="intema" className="intema-wordmark">İNTEMA</span>,
  <Image key="fizzhall" src="/fizzhall-logo.webp" alt="Fizzhall" width={584} height={178} />,
]

export default function ExperienceStrip() {
  const { paused } = useSiteMotion()

  return (
    <section className="experience-strip" aria-label="Previous experience" data-paused={paused}>
      <div className="site-shell experience-logos">
        <ul className="experience-logo-group">
          {logos.map(logo => <li key={logo.key}>{logo}</li>)}
        </ul>
        <ul className="experience-logo-group" aria-hidden="true">
          {logos.map(logo => <li key={logo.key}>{logo}</li>)}
        </ul>
      </div>
    </section>
  )
}
