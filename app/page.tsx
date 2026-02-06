import Giveaway from '@/components/Giveaway'
import Hero from '@/components/Hero'
import Navbar from '@/components/Navbar'
import React from 'react'

const page = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Giveaway/>
    </div>
  )
}

export default page
