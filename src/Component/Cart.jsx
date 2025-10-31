import React from "react";
import "../Css/Cart.css"


const Cart = ({ cart, updateQuantity, removeItem }) => {
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
     
    
    <div className="cart">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} className="cart-img" />
            <div>
              <h4>{item.name}</h4>
              <p>₹{item.price} x {item.quantity}</p>
              <div className="cart-actions">
                <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                <button onClick={() => removeItem(item.id)}>Remove</button>
              </div>
            </div>
          </div>
        ))
      )}

      <h3>Total: ₹{subtotal}</h3>
    </div>
  );
};

export default Cart;
