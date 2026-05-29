import React from 'react'
import AboutHero from '../components/AboutSections/AboutHero'
import AboutIntro from '../components/AboutSections/AboutIntro'
import StatsSection from '../components/AboutSections/StatsSections'
import MissionSection from '../components/AboutSections/MissionSection'
import VisionSection from '../components/AboutSections/VisionSection' 
const About = () => {
  return (
    <div>
      <AboutHero />
      <AboutIntro />
    
      <StatsSection/>
        <MissionSection />
        <VisionSection />
    </div>
  )
}

export default About
