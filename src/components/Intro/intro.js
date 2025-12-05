import "./intro.scss";
import TeamPhoto from "../../assets/crppedacfteamphoto.jpg"


const intro = () => {
  return (
    <div className="intro">
      <div className="intro__content">
        <h2 className="intro_header">Versus Cycling Collective</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
          culpa qui officia deserunt mollit anim id est laborum.
        </p>
      </div>
      <div className="intro__image">
        <div className="main__image">
          <img src={TeamPhoto} alt="versus race team group" />
        </div>
      </div>
    </div>
  );
};

export default intro;
