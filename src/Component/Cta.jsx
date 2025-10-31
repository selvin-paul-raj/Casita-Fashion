import React from 'react'
import '../Css/Cta.css'

import { FaPercent } from "react-icons/fa";

const Cta = () => {
  const handleShopClick = () => {
    const shopSection = document.getElementById('shop-section');
    if (shopSection) {
      shopSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <div>
         

         <div className='crt-dom'>

         <div className='cta'>

            <FaPercent className='percentage'/>
            <h1 className='crt-line'>Extra 20 <FaPercent/> Off</h1>
            <h2>On First Time App Purchase</h2>
            <button onClick={handleShopClick}>Shop</button>

         </div>

        

         </div>

         
    </div>
  )
}

export default Cta