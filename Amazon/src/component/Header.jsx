import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ cartLength }) => (
  <header className="header">
    <Link to="/" className="logo">Amazon Clone</Link>
    <Link to="/cart" className="cart">Cart ({cartLength})</Link>
  </header>
);

export default Header;