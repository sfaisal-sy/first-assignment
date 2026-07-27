import React from 'react'
import './card.css'
import logo from '..//NAVEBAR/logo.svg'
import Buybutton from '../BUTTON/Buybutton'

const Card = () => {
  return (
    <>
       
            
            <div className='card'>
            <h3>Product Card</h3>
            <hr />
            <p>loram loram loram loram loram loram loram loram loram loram</p>
            <img src={logo} className='image' alt='Image'></img>
            
                <Buybutton />
            </div>

       


    
    
    </>
  )
}

export default Card
