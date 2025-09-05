import React from 'react'
import './skill.css'
import UIDesign from '../../assets/ui-design.png';
import WebDesign from '../../assets/website-design.png';
import AppDesign from '../../assets/app-design.png';
const Skills = () => {
  return (
    <section id='skills'>
       <span className="skillTitle">What I do</span>
          <span className="skillDesc">I am a passionate MERN stack developer with hands-on experience in building responsive, user-friendly, and scalable web applications. My projects range from AI-powered chatbots and real-time cricket league management systems to personal portfolio websites. I focus on writing clean code, optimizing performance, and creating modern UI/UX that enhances user engagement.</span>
          <div className="skillBars">
            <div className="skillBar">
              <img src={UIDesign} alt="" className="skillBarImg" />
              <div className="skillBarText">
                <h2>UI/UX Design</h2>
                <p>I craft intuitive UI/UX designs and build engaging applications with a focus on simplicity, performance, and user satisfaction, ensuring seamless experiences across web and mobile platforms.</p>
              </div>
            </div>
          </div>

          <div className="skillBars">
            <div className="skillBar">
              <img src={WebDesign} alt="" className="skillBarImg" />
              <div className="skillBarText">
                <h2>Website Design</h2>
                <p>I design and develop modern, responsive, and user-friendly websites using the MERN stack. My focus is on clean code, performance optimization, and delivering visually appealing designs that enhance user experience across devices. </p>
              </div>
            </div>
          </div>

          <div className="skillBars">
            <div className="skillBar">
              <img src={AppDesign} alt="" className="skillBarImg" />
              <div className="skillBarText">
                <h2>App Design</h2>
                <p>I specialize in app design that blends functionality with aesthetics, creating responsive, user-friendly, and visually appealing applications tailored to deliver seamless performance and engaging experiences across all devices.</p>
              </div>
            </div>
          </div>
    </section>
  )
}

export default Skills;
