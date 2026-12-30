import React from 'react'
import { Hero } from '../../components/Hero/Hero'
import { ProjectShowcase } from '../../components/ProjectShowcase/ProjectShowcase'
import { About } from '../../components/About/About'
import { Process } from '../../components/Process/Process'
import { Contact } from '../../components/Contact/Contact'

interface HomeProps {
  ready: boolean
}

export const Home: React.FC<HomeProps> = ({ ready }) => {
  return (
    <main>
      <Hero ready={ready} />
      <ProjectShowcase />
      <About />
      <Process />
      <Contact />
    </main>
  )
}
