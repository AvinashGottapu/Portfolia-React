import React , { useState } from 'react'
import './contact.css'
import theme_pattern from "../../assets/theme_pattern.svg";
import mail_icon from "../../assets/mail_icon.svg"
import location_icon from  "../../assets/location_icon.svg"
import call_icon from '../../assets/call_icon.svg'


const contact = () => { 
    const [result, setResult] = useState("");
    const Submit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "263d78bf-fc78-4653-bdea-83ec05b2bfeb");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully"); 
      alert("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
      alert(result);
    }
  }; 

  return (
    <div className='contact' id='contact'>
        <div className="contact-title"> 
          <h1> Get in touch </h1> 
          <img src={theme_pattern} alt="" />
        </div> 
        <div className="contact-section"> 
          <div className="contact-left"> 
            <h1>   Let's talk  </h1> 
            <p> Currently available for collaboration, I am eager to discuss your project ideas and encourage you to contact me at your earliest convenience. </p> 
            <div className="contact-details"> 
              <div className="contact-detail">
                   <img src={mail_icon} alt="" /> <p> avinashgottapu22@gmail.com </p>
              </div> 
              <div className="contact-detail"> 
                  <img src={call_icon} alt="" /> <p> +972-672-143 </p>
              </div>
              <div className="contact-detail">
                  <img src={location_icon} alt="" /> <p> Visakhapatnam </p>
                 </div>
            </div>
          </div> 
          <form onSubmit={Submit} className='contact-right'> 
              <label htmlFor=''> Your Name </label> 
              <input type='text' placeholder='Enter Your Name' name='name' /> 
               <label htmlFor=''> Your Email </label> 
              <input type='text' placeholder='Enter Your Email' name='email' /> 
               <label htmlFor=''> Right Your Message Here </label> 
              <textarea name='message' rows="8" placeholder='Enter Your Message'/> 
              <button className="contact-submit" type='submit'>  
                Submit now
                </button> 
          </form>
        </div>
    </div>
  )
}

export default contact
