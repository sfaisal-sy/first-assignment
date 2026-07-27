import React from 'react'
import logo from './logo.svg';


import './navbar.css'


const Navbar = () => {
  return (
   
    <>
    <header>
        <nav>
            <img src={logo} className="App-logo" alt="logo" />
            <ul>
                <li><a href='home.js'>Home</a></li>
                <li><a href='home.js'>About Us</a></li>
                <li><a href='home.js'>Contact Us</a></li>
                {/* <li><a href='home.js'>Home</a></li> */}
            </ul>
                {/* <button type='button'>LOGIN / REGISTER</button> */}
        </nav>
    </header>
    
    
    
    
    
    
    </>
      
    
  )
}

export default Navbar
