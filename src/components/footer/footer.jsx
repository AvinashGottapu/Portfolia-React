import React , {useState} from 'react'
import './footer.css'
import logo from '../../assets/AvinasH-logo2.png';
import user_icon from '../../assets/user_icon.svg'

const Footer = () => { 
    // const [email, setEmail] = useState('');
    
    // const handleSubscribe = () => {
    //     setEmail(''); 
    // };

    return (
        <div className='footer'>
            {/* <div className="footer-top">  
                <div className="footer-top-left"> 
                    <img src={logo} alt="Avinash Logo" />
                    <p> I'm a Full Stack Developer based in India, with strong skills in React, Node, and JavaScript. My work is built on an excellent foundation in C++ and DSA </p>
                </div> 
                <div className="footer-top-right"> 
                    <div className="footer-email-input"> 
                        <img src={user_icon} alt="Email Icon" />
                        <input 
                            type='email' 
                            placeholder='Enter Your Email'  
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                        /> 
                    </div> 
                    <div className="footer-subscribe" onClick={handleSubscribe}> 
                        Subscribe 
                    </div>
                    
                </div>
            </div>   */}
            <hr/> 
            <div className="footer-bottom"> 
                <div className="footer-bottom-left"> 
                    <p>© 2025 Avinash Gottapu. All rights reserved.</p>
                </div> 
                <div className="footer-bottom-right"> 
                    <p> Terms of Services </p>
                    <p> Privacy Policy </p>
                    <p> Connect With Me </p>
                </div>
            </div>
        </div>
    )
}

export default Footer;