import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ProductCard from './components/ProductCard';
import './index.css';

export default function App() {
  const products = [
    { id: 1, title: "Laptop", price: 999, image: "https://share.google/images/5PyHyvWdAAiP9VjeD" },
    { id: 2, title: "Phone", price: 499, image: "https://via.placeholder.com/200" },
    { id: 3, title: "Headphones", price: 199, image: "https://via.placeholder.com/200" },
  ];

  return (
    <>
      <Header />
      <main className="products-container">
        {products.map(product => (
          <ProductCard key={product.id} {...product} />
        ))}
      </main>
      <Footer />
    </>
  );
}
