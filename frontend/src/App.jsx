// App.js
import React from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import axios from 'axios';

import Login from './components/Login';
import Signup from './components/Signup';
import Navbar from './components/Navbar';
import Cart from './components/Cart';
import Profile from './components/Profile';
import Payment from './components/Payment';
import Home from './components/Home';
import Admin from './components/Admin';
import AddProduct from './components/AddProduct';
import ViewProduct from './components/ViewProduct';

const App = () => {
  // ✅ Function to add a product to the backend cart
  const addToCart = (product) => {
    axios
      .post('http://localhost:3004/cart', {
        ProductName: product.name,
        Price: product.price,
        Description: product.description,
        Image: product.image,
      })
      .then(() => alert(`${product.name} added to cart`))
      .catch((err) => console.error('Error adding to cart:', err));
  };

  return (
    <div>
      {/* Optional: Add <Navbar /> here if you want it globally */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/lgn" element={<Signup />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/home" element={<Home addToCart={addToCart} />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/aproduct" element={<AddProduct />} />
        <Route path="/vproduct" element={<ViewProduct />} />
      </Routes>
    </div>
  );
};

export default App;
