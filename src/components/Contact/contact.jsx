import React, {useRef} from 'react'
import './contact.css'
import Walmart from '../../assets/walmart.png';
import Adobe from '../../assets/adobe.png';
import Microsoft from '../../assets/microsoft.png';
import Facebook from '../../assets/facebook.png';
import FacebookIcon from '../../assets/facebook-icon.png';
import TwitterIcon from '../../assets/twitter.png';
import YoutubeIcon from '../../assets/youtube.png';
import InstagramIcon from '../../assets/instagram.png';
import emailjs from '@emailjs/browser';
const Contact = () => {
  const form = useRef();
    const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_3fw2651', 'template_1dvtq7n', form.current, {
        publicKey: 'wh87BXOqIXmyU8BsN',
      })
      .then(
        (result) => {
          console.log('success...');
          e.target.reset();
          alert('Email sent !')
          },
         (error) => {
          console.log('FAILED...', error.text);
         },
      );
  };
  return (
    <section  className="contactPage">
        <div id="clients">
            <h1 className='contactPageTitle'>My clients</h1>
            <p className='clientDesc'>Here are a few of the companies I've worked with:</p>
               <div className="clientImg">
                <img src={Walmart} alt="client" className='clientImg' />
                <img src={Adobe} alt="client" className='clientImg' />
                <img src={Microsoft} alt="client" className='clientImg' />
                <img src={Facebook} alt="client" className='clientImg' />
               </div>
        </div>

          <div className="contact"></div>
            <h1 className='contactTitle'>Get in touch</h1>
            <p className='contactDesc'>I'm currently available for freelance work. If you have a project that you'd like to discuss, please get in touch!</p>
            <form action="" className="contact" ref={form} onSubmit={sendEmail}>
              <input type="text" className="name" placeholder='Your name' name='user_name' />
              <input type="email" className="email" placeholder='Your email' Email='your_email' />
              <textarea name="message" id="message" cols="20" rows="10" placeholder='Your message' className='message' ></textarea>
              <button className='contactBtn'>Send message</button>
              <div className="links">
                  <img src={FacebookIcon}  alt="" className="link" />
                  <img src={TwitterIcon} alt="" className="link" />
                  <img src={YoutubeIcon} alt="" className="link" />
                   <img src={InstagramIcon} alt="" className="link" />
              </div>
            </form>
    </section>
  )
}

export default Contact;
