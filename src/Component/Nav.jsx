import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../Css/Nav.css'
import { IoMdSearch } from "react-icons/io";
import { FaShoppingCart , FaHeart } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { MdOutlineMenu } from "react-icons/md";
import { FiMenu, FiX } from "react-icons/fi";

const Nav = ({ cart = [], user, onLogout }) => {
  const navigate = useNavigate();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCartClick = () => {
    navigate('/cart');
  };

  const handleProfileClick = () => {
    if (user) {
      navigate('/profile');
    } else {
      navigate('/login');
    }
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const handleLogoClick = () => {
    // Scroll to the top of the page smoothly
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleOurProductsClick = () => {
    scrollToSection('shop-section');
  };

  const handleTestimonialsClick = () => {
    scrollToSection('testimonials-section');
  };

  const handleContactClick = () => {
    scrollToSection('contact-footer');
  };

  return (
    <div>
        <header className='Header'>

            <h1 className='Logo' onClick={handleLogoClick} style={{ cursor: 'pointer' }}> Casita Fashion </h1>

             {/* Navigation Links */}

                  <nav className="NavLinks">

                       <ul>
                  
                          <li>
                          <a href="#" onClick={handleOurProductsClick}> Our Products</a>
                         </li>
                          <li>
                          <a href="#" onClick={handleTestimonialsClick}> Testimonials</a>
                         </li>
                         <li>
                          <a href="#" onClick={handleContactClick}>Contact</a>
                         </li>
                          
                       </ul>

                  </nav>
                   

            <div  className='SearchBar'>
                 <IoMdSearch  className='SearchSvg'/>
                <input type="text" placeholder='Search'  className='Input'/>
            </div>

            <div className='Carts'>
              <div className="cart-icon-container" onClick={handleCartClick}>
                <FaShoppingCart className="cart-icon" />
                {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
              </div>
              <FaHeart />
              <div className="profile-icon-container" onClick={handleProfileClick}>
                <CgProfile className="profile-icon" />
                {user && <span className="profile-indicator">●</span>}
              </div>

            </div>

             
        </header>
    </div>
  )
}

export default Nav