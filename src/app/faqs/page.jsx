import React from 'react'
import FAQHero from '../components/faqs/FaqHero'
import FAQAccordionSection from '../components/faqs/FaqAccordian'
import CTASection from '../components/faqs/FaqHowWeWork'
import CommercialSection from '../components/faqs/CommercialSection'
         
const Faqs = () => {
  return (
    <div>
      <FAQHero />
      <FAQAccordionSection/>
      <CTASection/>
      <CommercialSection/>
    </div>
  )
}

export default Faqs
