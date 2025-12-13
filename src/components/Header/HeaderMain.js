import Logo from "../../assets/letterhead.svg";
import "./HeaderMain.scss";
import Nav from "../Nav/Nav";

const Header = () => (
  <header className="header">
    <div className="header__wrapper">
      <img src={Logo} className="header-logo-alt" alt="Versus Race Team" />
    </div>
    <Nav/>
  </header>
);

export default Header;
