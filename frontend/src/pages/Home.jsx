import React from 'react';
import {Link} from 'react-router-dom';

const Home = () => {
return (
      <div className="hero">
        <h1>Welcome to ShopEase</h1>
        <p>Discover the best products at unbeatable prices.</p>
        <Link to='/shop' className='btn'>Start Shopping</Link>
      </div>
      )
    };

export default Home;