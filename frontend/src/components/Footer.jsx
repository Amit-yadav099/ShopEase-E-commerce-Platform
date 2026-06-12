import React from 'react';
import {Link} from 'react-router-dom';

const Footer = ()=>{
    return(
       <footer className="footer">
          <div>
          <Link to="/about">About Us</Link>
          <Link to="/return">Return Policy</Link>
          <Link to="/disclaimer">Disclaimer</Link>
        </div>
        </footer>
    )
};


export default Footer;
