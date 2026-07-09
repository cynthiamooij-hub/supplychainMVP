import Hero from './components/Hero.jsx'
import WhySection from './components/WhySection.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import DecisionTree from './components/DecisionTree.jsx'
import Timeline from './components/Timeline.jsx'
import ResourcesFooter from './components/ResourcesFooter.jsx'

export default function App() {
  return (
    <div>
      <Hero />
      <WhySection />
      <HowItWorks />
      <DecisionTree />
      <Timeline />
      <ResourcesFooter />
    </div>
  )
}
