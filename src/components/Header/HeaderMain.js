import React from 'react';
import Logo from '../../VersusLogo1.svg';

const Header = () => (
    <header className='header'>
        <h1 className='image-container'>
            <img src={Logo} className="header-logo" alt="Versus Race Team" />
        </h1>
        <div className='nav-bar'>
            <ul className="nav-list">
                <li>Versus?</li>
                <li>Events</li>
                <li>Clinics</li>
            </ul>
        </div>
    </header>
);

export default Header;