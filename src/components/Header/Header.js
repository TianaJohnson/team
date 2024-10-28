import React from 'react';
 import Logo from '../../VersusLogo1.svg';
import Nav from '../Nav/NavBar';
import './Header.css';

const Header = () => (
    <div className='header'>
        <div className='image-container'>
            <img src={Logo} className="header-logo" alt="logo" />
        </div>
        <Nav />
    </div>
);

export default Header;