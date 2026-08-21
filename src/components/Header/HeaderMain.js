import Logo from "../../assets/letterhead.svg";
import Nav from "../Nav/Nav";
import "./HeaderMain.scss";

const Header = () => (
  <header className="header">
    <img
      src={Logo}
      alt="Versus Race Team"
      decoding="async"
      loading="lazy"
    />
    <Nav />
  </header>
);

export default Header;