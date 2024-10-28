import React from 'react';
 import Logo from '../../logowhiteshadow.svg';
import Nav from '../Nav/NavBar';

const Header = () => (
    <div className='header'>
        <div className='image-container'>
            <img src={Logo} className="header-logo" alt="logo" />
        </div>
        <Nav />
    </div>
);

export default Header;