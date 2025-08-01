import React from 'react';
import Product from './Product';

const sampleProducts = [
  { id: 1, title: 'iPhone 15', price: 999, image: 'https://via.placeholder.com/150' },
  { id: 2, title: 'Smart TV', price: 699, image: 'https://via.placeholder.com/150' },
  { id: 3, title: 'Shoes', price: 199, image: 'https://via.placeholder.com/150' }
];

const Home = ({ addToCart }) => (
  <div className="home">
    {sampleProducts.map(product => (
      <Product key={product.id} product={product} addToCart={addToCart} />
    ))}
  </div>
);

export default Home;