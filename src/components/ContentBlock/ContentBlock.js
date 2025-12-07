import "./ContentBlock.scss";


const ContentBlock = (props) => {
  return (
    <div className={`Content__Block background--${props.color}`}>
      <div className="text_container">
        <h2 className="main_header luckiest-guy-regular">{props.header}</h2>
        <p>{props.text}</p>
      </div>
      <div className={`image-container ${props.order}`}>
        <img src={props.image} alt="alt"/>
      </div>
    </div>
  );
};

export default ContentBlock;
