import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Authentication from "./Authentication.js";
import Home from "./Home.js";
import Product from "./Product.js";
import Sign from "./Sign.js";
import Category from "./Category.js";
import Search from "./Search.js";
import Description from "./Description.js";
import { CartProvider } from "./ CartContext.js";
import Cart from "./Cart.js";


function App() {

  return (
    <>
    <CartProvider>
    <BrowserRouter>
      <Routes>
      <Route path="/" element={<Authentication />} />
      <Route path="/sign-up" element={<Sign/>} />
        <Route path="/home/:name" element={<Home />} />
        <Route path="/category/:category" element={<Category />} />
        <Route path="/search/:query" element={<Search />} />
        <Route path="/description/:number" element={<Description />} />
        <Route path="/cart" element={<Cart />} />

      </Routes>
    </BrowserRouter>
    </CartProvider>
    </>
  );
}

export default App;
