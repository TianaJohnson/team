import Logo from "../../letterhead.svg";
import "./HeaderMain.scss";

const Header = () => (
  <header className="header">
    <div className="header__wrapper">
      <img src={Logo} className="header-logo-alt" alt="Versus Race Team" />
    </div>
  </header>
);

export default Header;
