import Hero from '../components/home/Hero.jsx'
import FeaturedProperties from '../components/home/FeaturedProperties.jsx'
import WhyChooseUs from '../components/home/WhyChooseUs.jsx'
import FeaturedLocations from '../components/home/FeaturedLocations.jsx'
import Testimonials from '../components/home/Testimonials.jsx'
import FinalCTA from '../components/home/FinalCTA.jsx'
import PropertyCategories from '../components/home/PropertyCategories.jsx'
import HowItWorks from '../components/home/HowItWorks.jsx'

// Homepage: composes sections only, per CLAUDE.md section 8 order.
// Each section owns its own data/markup — this file stays thin.
function Home() {
  return (
    <>
      <Hero />
      <FeaturedProperties />
      <WhyChooseUs />
      <PropertyCategories />
      <FeaturedLocations />
      <HowItWorks />
      <Testimonials />
      <FinalCTA />
    </>
  )
}

export default Home
