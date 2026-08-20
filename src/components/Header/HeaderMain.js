import Logo from "../../assets/letterhead.svg";
import "./HeaderMain.scss";

const Header = () => (
  <header className="header">
    <img
      src={Logo}
      alt="Versus Race Team"
      decoding="async"
      loading="lazy"
    />
  </header>
);

export default Header;