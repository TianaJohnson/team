import "./ContentBlock.scss";
// import worm from "../../assets/IMG_4523.jpg"

const ContentBlock = (props) => {
  return (
    <div className="Content__Block">
      <div className="main__content">
        <h2 className="main_header">Versus Cycling Collective</h2>
        <p>{props.header}</p>
      </div>
    </div>
  );
};

export default ContentBlock;
