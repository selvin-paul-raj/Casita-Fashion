import React from 'react'
import Nav from '../Component/Nav'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Cta from '../Component/Cta';
import CartTitle from '../Component/CartTitle';
import Hero from '../Component/HeroPage'
import Shop from '../Component/Shop'
import Testimonials from '../Component/Testimonials'
import ContactFooter from '../Component/ContactFooter'

const Home = ({ cart, addToCart, updateQuantity, removeItem, user, onLogout }) => {
  return (
    <div>
      <Nav cart={cart} user={user} onLogout={onLogout} />
      <Hero/>
      <Cta/>
      <CartTitle/>
      <div id="shop-section">
        <Shop 
          cart={cart}
          addToCart={addToCart}
          updateQuantity={updateQuantity}
          removeItem={removeItem}
        />
      </div>
      <div id="testimonials-section">
        <Testimonials />
      </div>
      <div id="contact-footer">
        <ContactFooter />
      </div>
    </div>
  )
}

export default Home