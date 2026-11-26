const Button = ({ imageUrl,buttonName,clickHandler }) => {
  return (
    <button title={buttonName} onClick={clickHandler}
     style={{ width: "100px", height: "100px" }}>
      <img
        src={imageUrl}
        alt={buttonName}
        width="60"
        height="60"
        display="flex"
        padding-right="400px"
        style={{ display: "block" }}

      />
    </button>
    
    
  );
};

export default Button;