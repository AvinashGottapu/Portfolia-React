import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Services from './components/services/services'
import Work from './components/Mywork/Mywork'
import Contact from './components/contact/contact'
import Footer from './components/footer/footer' 

const App = () => {
  return (
    <div>
      <Navbar/> 
      <Hero/> 
      <About/>
      <Work/> 
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
