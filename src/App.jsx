import { useState } from 'react'
import './App.css'
import products from './components/Product'
import ProductList from "./components/ProductList";


function App() {
  return (
    <>
    <div className='mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8'>
      <h1 className='text-center text-5xl my-5' >Product Store</h1>
      <ProductList products={products} />
    </div>
    </>
  );
}

export default App;
