import "./MainContent.scss";
import Img from "../../assets/IMG_4523.jpg"

const MainContentBlock = () => {
  return (
    <div className="main">
      <div className="main__content">
        <h2 className="main_header">Versus Cycling Collective</h2>
        <p>{/* {text} */}</p>
      </div>
      <div className="main__image">
        <img src={Img} alt="versus race team group" />
      </div>
    </div>
  );
};

export default MainContentBlock;
