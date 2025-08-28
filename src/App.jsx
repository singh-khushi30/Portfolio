import React from 'react'
import Hero from './sessions/Hero'
import About from './sessions/About'
import TechStack from './sessions/TechStack'
import Projects from './sessions/Projects'
import Contact from './sessions/Contact'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <Hero/>
      <About/>
      <TechStack/>
      <Projects/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App