import React from 'react'
import './Footer.css'
import { BiMenuAltRight } from 'react-icons/bi'

const Footer = () => {
  return (
    <section className="f-wrapper">
        <div className="paddings innerWidth flexCenter f-container">

            {/* Left Side */}
            <div className="flexColStart f-left">
                <img src="./logo2.png" width={120} alt="logo" />
                <span className='secondaryText'>
                    Our vision is to make all people<br />
                    the best place to live for them.
                </span>
            </div>

            {/* Right Side */}
            <div className="flexColStart f-right">
                <span className='primaryText'>Information</span>
                <span className='secondaryText'>Nagpur, Maharashtra</span>

                <div className="flexCenter f-menu">
                    <span>Property</span>
                    <span>Services</span>
                    Product<span></span>
                    <span>About Us</span>
                </div>
            </div>    
        </div>
    </section>
   )
}

export default Footer
