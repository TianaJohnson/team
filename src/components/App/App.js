import "./App.scss";
import Header from "../Header/HeaderMain";
// import Nav from "../Nav/Nav";
import Sponsors from "../Sponsors/sponsors";
import Block from "../Block/Block";
import Footer from "../Footer/Footer";
import Marquee from "../Marquee/Marquee";
import TeamPhoto from "../../assets/versusteamride.svg";
import RiderImage from "../../assets/juliaupdated.svg";

function App() {
  return (
    <div className="App">
      <Marquee/>
      <Header />
      {/* <Nav /> */}
      <Block
        header="What we are about"
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        image={TeamPhoto}
        alt="team photo"
        color="purple"
        order="left"
      />
      <Block
        header="Get involved"
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        image={RiderImage}
        alt="team photo"
        color="pink"
        order="right"
        id="about"
      />
      <Sponsors/>
      <Footer />
    </div>
  );
}

export default App;
