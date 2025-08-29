import React from 'react';
import "./App.css";
import Home from "./Pages/Home/Home"
import Products from "./Pages/Products/Products"
import ProductDetails from "./Pages/ProductDetails/ProductDetails"
import Cart from "./Pages/Cart/Cart"
import { BrowserRouter,Routes,Route } from 'react-router-dom';
const App = () => {
  return (
    <div>
      <BrowserRouter>

      <Routes>
        <Route path='/' element={<Home/>}/> 
        <Route path='/products' element={<Products/>}/> 
        <Route path='/Product/:id' element={<ProductDetails/>}/> 
        <Route path='/Cart' element={<Cart/>}/> 
      </Routes>

      </BrowserRouter>

    </div>
  )
}

export default App