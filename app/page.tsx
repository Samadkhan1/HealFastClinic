import AboutSection from '@/components/Homepage/AboutUsSection'
import ContactSection from '@/components/Homepage/ContactSection'
import DoctorsSection from '@/components/Homepage/DoctorsSection'
import HeroSection from '@/components/Homepage/HeroSection'
import ServicesSection from '@/components/Homepage/ServicesSection'
import TestimonialSection from '@/components/Homepage/Testimonials'
import React from 'react'

const page = () => {
  return (
    <div>
      <HeroSection/>
      <ServicesSection/>
      <AboutSection/>
      <DoctorsSection/>
      <ContactSection/>
      <TestimonialSection/>
    </div>
  )
}

export default page
