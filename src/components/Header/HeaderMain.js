import Logo from "../../assets/letterhead.webp";
import Nav from "../Nav/Nav";
import "./HeaderMain.scss";

const Header = () => (
  <header className="header">
    <img
      src={Logo}
      alt="Versus Race Team"
      decoding="async"
    />
    <Nav />
  </header>
);

export default Header;