import Process from '@/components/Process'
import CTA from '@/components/cta'
import Hero from '@/components/Hero'
import Navbar from '@/components/Navbar'
import Services from '@/components/Services'
import React from 'react'
import CaseStudies from '@/components/CaseStudies'
import Team from '@/components/Team'
import Testimonials from '@/components/Testimonials'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

const Home = () => {
  return (
    <main>
        
      <div className='mx-auto flex h-12  items-center justify-center px-4 py-3 text-sm font-medium'>
      </div>
      <Navbar/>
      <Hero/>
      <Services/>
      <CTA/>
      <CaseStudies/>
      <Process/>
      <Team/>
      <Testimonials/>
      <Contact/>
      <Footer/>
    </main>
  )
}

export default Home