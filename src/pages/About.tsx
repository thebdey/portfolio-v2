import { useEffect } from 'react'
import { BehindTheCamera } from '../components/about/BehindTheCamera'
import { HowIWork } from '../components/about/HowIWork'
import { Intro } from '../components/about/Intro'
import { RoadSoFar } from '../components/about/RoadSoFar'
import { WhatIUse } from '../components/about/WhatIUse'

/** About page: five editorial sections plus the existing hanging ID card. */
export function About() {
  useEffect(() => {
    document.title = 'About — thebdey'
  }, [])

  return (
    <div className="relative isolate">
      <Intro />
      <HowIWork />
      <RoadSoFar />
      <WhatIUse />
      <BehindTheCamera />
    </div>
  )
}
