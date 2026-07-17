import AboutHero from '@/components/aboutpage/AboutHeroSection'
import AboutCTA from '@/components/aboutpage/CTASection'
import AboutHospitalInfo from '@/components/aboutpage/HospitalInfoSection'
import DoctorsSection from '@/components/Homepage/DoctorsSection'
import React from 'react'

const page = () => {
  return (
    <div>
      <AboutHero/>
      <AboutHospitalInfo/>
      <DoctorsSection/>
      <AboutCTA/>
    </div>
  )
}

export default page
