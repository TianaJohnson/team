import Logo from "../../VersusLogo1.svg";
import Social from "../../components/Social/Socials"
import Nav from "../../components/Nav/Nav"
import "./Footer.scss";

const Footer = () => {
  return (
    <footer>
      <div className="footer_container">
        <div className="footer-logo">
          <img src={Logo} alt="Versus Race Team" />
        </div>
        <div className="footer-info">
         <Nav/>
          <p> Versus Cycling Collective is a 5o1c3 Registered in the State of Minnesota</p>
        </div>
        <div>
          <Social />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
