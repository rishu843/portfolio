import React from 'react'
import './intro.css'
import{Link} from 'react-scroll'
import btnImg from '../../assets/hireme.png' // Hire me button image
// import bg from '../../assets/image.png' // Portfolio fiirst image pic 
import First from '../../assets/Front.png'
const Intro = () => {
  return (
    <section className='Intro' id='intro'>
        <div className="intro-content">
           <span className="hello">Hello,</span>
           <span className="introText">I'm <span className="introname">Rishabh</span><br/>Mern Developer</span>
           <p className='introPara'>I am a skilled and passionate Mern developer with experience in creating visually appealing and user-friendly applications.</p>
           <Link ><button className='btn'><img src={btnImg} alt="Hire me button" />Hire me</button></Link>
        </div>
        <img src={First} alt=" profile" />
    </section>
  )
}

export default Intro;
