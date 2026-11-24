import React from 'react';
import Button from './Button';
import LeftArrow from 'url:../assets/images/left-arrow.svg';
import RightArrow from 'url:../assets/images/right-arrow.svg'
import AppleBasket from './AppleBasket';
const AppleCounter = () => {
  return (
    <section style={
      {
        display:"flex",
        justifyContent:"space-between"

      }
    }>
      
<span><AppleBasket appleCount={10} basketName="basket 1"/></span>      


      <Button imageUrl={LeftArrow} />
      <Button imageUrl={RightArrow} />
      <span><AppleBasket appleCount={0} basketName="basket 2"/>          
</span>

    </section>

  );
  
};


export default AppleCounter;
