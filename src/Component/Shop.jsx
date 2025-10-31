import React from "react";
import { useNavigate } from "react-router-dom";
import "../Css/Shop.css";

import lipstickImg from "../assets/LipsStick.svg";
import creamImg from "../assets/Lotion.svg";
import scrum from "../assets/GlowScrum.svg";


const products = [
  { id: 1, name: "Lipstick", price: 500, image: lipstickImg },
  { id: 2, name: "Face Cream", price: 1200, image: creamImg },
  { id: 3, name: "Skin lotion", price: 2000, image: scrum },
];

const Shop = ({ cart, addToCart, updateQuantity }) => {
  const navigate = useNavigate();

  const handleViewCart = () => {
    navigate('/cart');
  };

  return (
    
    <div className="shop-container">
     
     

      <div className="product-list">
        {products.map((p) => {
          const cartItem = cart.find((item) => item.id === p.id);
          return (
            <div key={p.id} className="product-card">
              <img src={p.image} alt={p.name} className="product-img" />
              <h3>{p.name}</h3>
              <p>₹{p.price}</p>

              {!cartItem ? (
                <button onClick={() => addToCart(p)}>Add to Cart</button>
              ) : (
                <div className="cart-actions">
                  <button onClick={() => updateQuantity(p.id, -1)}>-</button>
                  <span>{cartItem.quantity}</span>
                  <button onClick={() => updateQuantity(p.id, 1)}>+</button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Show Cart Button only when cart has items */}
      {cart.length > 0 && (
        <button className="cart-btn" onClick={handleViewCart}>
           View Cart ({cart.length})
        </button>
      )}
    </div>
  );
};

export default Shop;
