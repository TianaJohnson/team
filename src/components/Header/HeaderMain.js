import React from "react";
import Logo from "../../letterhead.svg";
// import Logo2 from "../../../public/logowhiteshadow.svg";
import "./HeaderMain.scss";

const Header = () => (
  <header className="header">
    <div className="header__wrapper">
      {/* <img src={Logo} className="header-logo" alt="Versus Race Team" /> */}
      <img src={Logo} className="header-logo-alt" alt="Versus Race Team" />
    </div>
    <div className="nav-bar">
      <ul className="nav-list">
        <li>Versus?</li>
        <li>Events</li>
        <li>Clinics</li>
      </ul>
    </div>
  </header>
);

export default Header;
