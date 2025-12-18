import React from 'react'
import './Hero.css'
import profile_img from '../../assets/profile_img.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll';
import photo from "../../assets/abhiprofile2.jpg";

const Hero = () => {
  return (
      <div id='home' className='hero'> 
          <img src={photo} alt='' /> 
          <h1> <span> I'm Avinash Gottapu, </span> Full Stack Developer based in India.  </h1>  
          <p> A driven Full Stack Developer and undergraduate student at NIT Rourkela, where I am specializing in Electronics and Communication Engineering. I am passionately building my technical foundation in India.
             </p> 
          <div className="hero-action">  
              <div className="hero-connect"> 
                <AnchorLink href='#contact' className='anchor-link' >  Contact With Me </AnchorLink> </div>
              <div className="hero-resume"> My Resume </div>
          </div>
      </div>
  )
}

export default Hero
