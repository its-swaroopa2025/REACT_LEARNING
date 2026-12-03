const Button = ({ imageUrl,clickHandler ,children}) => {
  console.log(children)
  return (
    <button  onClick={clickHandler}
     style={{ width: "100px", height: "100px" }}>
      <img
        src={imageUrl} 
        alt={children}
        width="60"
        height="60"
        display="flex"
        padding-right="400px"
        style={{ display: "block" }}
  
     />
     {children}
    
    </button>
    
    
  );
};

export default Button;