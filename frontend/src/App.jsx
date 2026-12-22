import ScrollProgressBar from './components/ui/ScrollProgressBar'
import Navbar from './components/sections/Navbar'
import HeroSection from './components/sections/HeroSection'
import ServicesSection from './components/sections/ServicesSection'
import WhyChooseSection from './components/sections/WhyChooseSection'
import AboutSection from './components/sections/AboutSection'
import TestimonialsSection from './components/sections/TestimonialsSection'
import FooterSection from './components/sections/FooterSection'

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B1B3B]">
      <ScrollProgressBar />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyChooseSection />
        <AboutSection />
        <TestimonialsSection />
      </main>
      <FooterSection />
    </div>
  )
}
