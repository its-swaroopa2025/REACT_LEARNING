

const Button = ({ imageUrl }) => {
  return (
    <button title="click"
     style={{ width: "100px", height: "100px" }}>
      <img
        src={imageUrl}
        alt="Left arrow"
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