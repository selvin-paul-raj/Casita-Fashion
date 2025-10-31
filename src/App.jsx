import './App.css'
import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CartPage from './pages/CartPage'
import Login from './Component/Login'
import ProfilePage from './pages/ProfilePage'

const App = () => {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);
    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, amount) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + amount } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Router>
      <div>
        <Routes>
          <Route 
            path="/" 
            element={
              <Home 
                cart={cart}
                addToCart={addToCart}
                updateQuantity={updateQuantity}
                removeItem={removeItem}
                user={user}
                onLogout={handleLogout}
              />
            } 
          />
          <Route 
            path="/cart" 
            element={
              <CartPage 
                cart={cart}
                updateQuantity={updateQuantity}
                removeItem={removeItem}
              />
            } 
          />
          <Route 
            path="/login" 
            element={
              <Login 
                onLogin={handleLogin}
              />
            } 
          />
          <Route 
            path="/profile" 
            element={
              <ProfilePage 
                user={user}
                onLogout={handleLogout}
              />
            } 
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App


